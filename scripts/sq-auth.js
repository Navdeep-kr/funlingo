/* ==========================================================================
   SPEAKQUEST MULTI-ACCOUNT AUTHENTICATION, VAULT ISOLATION & RICH PROFILE
   Works 100% offline in Android WebView (file:///) & Vercel PWA (HTTPS)
   ========================================================================== */
(function initSpeakQuestAuthEngine() {
  const REGISTRY_KEY = 'sq_accounts_registry';
  const ACTIVE_ID_KEY = 'sq_active_account_id';
  const GUEST_VAULT_KEY = 'sq_guest_vault';

  const PROGRESS_KEYS = [
    'sq_user_name', 'sq_user_handle', 'sq_user_bio', 'sq_native_lang', 'sq_target_focus', 'sq_target_langs',
    'sq_user_avatar', 'sq_user_level', 'sq_user_goal', 'sq_daily_xp_goal',
    'sq_user_xp', 'sq_user_gems', 'sq_user_streak', 'sq_last_active_date',
    'sq_xp_history', 'sq_activity_log', 'sq_vocab_mastered', 'sq_vocab_bookmarks',
    'sq_course_bookmarks', 'sq_grammar_completed', 'sq_conv_completed',
    'sq_course_modules_done', 'sq_tracks_completed', 'sq_track_mastery_badges',
    'sq_lesson_quiz_done', 'sq_review_queue', 'sq_quest2_claimed', 'sq_challenge_claimed',
    'sq_progress_acc_state', 'sq_video_notes', 'sq_purchases', 'sq_pro_tier'
  ];

  const SEC_QUESTIONS = {
    school: 'What is the name of your first school?',
    city: 'Which city were you born in?',
    pet: 'What was your favorite childhood nickname/pet?'
  };

  function escapeHtml(s) {
    return String(s == null ? '' : s)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function getJson(key, fallback) {
    try {
      const raw = localStorage.getItem(key);
      return raw ? JSON.parse(raw) : fallback;
    } catch (e) {
      return fallback;
    }
  }

  function setJson(key, val) {
    try { localStorage.setItem(key, JSON.stringify(val)); } catch (e) {}
  }

  function randomSalt() {
    return Math.random().toString(36).slice(2, 10) + Date.now().toString(36);
  }

  function fallbackHash(str) {
    let h1 = 0x811c9dc5;
    let h2 = 0x9e3779b9;
    for (let i = 0; i < str.length; i++) {
      const c = str.charCodeAt(i);
      h1 ^= c;
      h1 = Math.imul(h1, 0x01000193);
      h2 ^= (c + i);
      h2 = Math.imul(h2, 0x85ebca6b);
    }
    return 'sqh:' + (h1 >>> 0).toString(16).padStart(8, '0') + (h2 >>> 0).toString(16).padStart(8, '0');
  }

  async function hashWithAlgorithm(algo, secret, salt) {
    const payload = `${salt}::${secret}::speakquest`;
    if (algo === 'sha256' && window.crypto && window.crypto.subtle && window.isSecureContext) {
      try {
        const bytes = new TextEncoder().encode(payload);
        const digest = await window.crypto.subtle.digest('SHA-256', bytes);
        const hex = Array.from(new Uint8Array(digest)).map(b => b.toString(16).padStart(2, '0')).join('');
        return 'sha256:' + hex;
      } catch (e) {}
    }
    return fallbackHash(payload);
  }

  async function hashSecret(secret, salt) {
    const useSha = !!(window.crypto && window.crypto.subtle && window.isSecureContext);
    return hashWithAlgorithm(useSha ? 'sha256' : 'sqh', secret, salt);
  }

  async function verifySecret(secret, salt, storedHash) {
    if (!storedHash) return false;
    const algo = storedHash.startsWith('sha256:') ? 'sha256' : 'sqh';
    const computed = await hashWithAlgorithm(algo, secret, salt);
    return computed === storedHash;
  }

  function sanitizeHandle(raw) {
    return String(raw || '').trim().replace(/^@+/, '').toLowerCase().replace(/[^a-z0-9_]/g, '').slice(0, 20);
  }

  function snapshotProgress() {
    const snap = {};
    PROGRESS_KEYS.forEach(k => {
      const val = localStorage.getItem(k);
      if (val !== null) snap[k] = val;
    });
    return snap;
  }

  function clearProgressKeys() {
    PROGRESS_KEYS.forEach(k => {
      try { localStorage.removeItem(k); } catch (e) {}
    });
  }

  function restoreProgress(snap) {
    clearProgressKeys();
    if (snap && typeof snap === 'object') {
      Object.entries(snap).forEach(([k, v]) => {
        if (PROGRESS_KEYS.includes(k) && typeof v === 'string') {
          try { localStorage.setItem(k, v); } catch (e) {}
        }
      });
    }
  }

  function refreshAllAppViews() {
    if (typeof window.syncProfileIdentityUI === 'function') window.syncProfileIdentityUI();
    if (typeof window.syncHomeGoalAndStreak === 'function') window.syncHomeGoalAndStreak();
    if (typeof window.refreshMultiLevelLessons === 'function') window.refreshMultiLevelLessons();
    if (typeof window.refreshStep3Courses === 'function') window.refreshStep3Courses();
    if (typeof window.syncProgressAnalytics === 'function') window.syncProgressAnalytics();
    if (window.SpeakQuestProgressEngine) window.SpeakQuestProgressEngine.sync();
    if (window.SpeakQuestReviewAndLeague) window.SpeakQuestReviewAndLeague.refreshUI();
    AuthEngine.refreshProfileUI();
    if (typeof AuthEngine.syncGuestLocksUI === 'function') AuthEngine.syncGuestLocksUI();
  }

  function formatMemberSince(ts) {
    try {
      const d = new Date(ts || Date.now());
      return 'Member ' + d.toLocaleDateString([], { month: 'short', year: 'numeric' });
    } catch (e) {
      return 'Member';
    }
  }

  function calcUnlockedBadgesCount() {
    const xp = parseInt(localStorage.getItem('sq_user_xp') || '0', 10);
    const streak = parseInt(localStorage.getItem('sq_user_streak') || '1', 10);
    const words = Object.keys(getJson('sq_vocab_mastered', {})).filter(Boolean).length;
    const grammar = Object.keys(getJson('sq_grammar_completed', {})).filter(Boolean).length;
    const conv = Object.keys(getJson('sq_conv_completed', {})).filter(Boolean).length;
    let c = 0;
    if (xp >= 10 || conv >= 1) c++;
    if (words >= 5) c++;
    if (grammar >= 3) c++;
    if (streak >= 3) c++;
    if (xp >= 100) c++;
    if (xp >= 500) c++;
    return c;
  }

  const AuthEngine = {
    getRegistry() {
      const reg = getJson(REGISTRY_KEY, {});
      return reg && typeof reg === 'object' ? reg : {};
    },
    getActiveAccountId() {
      return localStorage.getItem(ACTIVE_ID_KEY) || '';
    },
    getCurrentAccount() {
      const id = this.getActiveAccountId();
      if (!id) return null;
      return this.getRegistry()[id] || null;
    },
    persistActiveVault() {
      const snap = snapshotProgress();
      const id = this.getActiveAccountId();
      if (id) {
        const reg = this.getRegistry();
        if (reg[id]) {
          reg[id].progress = snap;
          reg[id].name = localStorage.getItem('sq_user_name') || reg[id].name;
          reg[id].handle = localStorage.getItem('sq_user_handle') || reg[id].handle;
          reg[id].bio = localStorage.getItem('sq_user_bio') || reg[id].bio;
          reg[id].nativeLang = localStorage.getItem('sq_native_lang') || reg[id].nativeLang;
          reg[id].targetFocus = localStorage.getItem('sq_target_focus') || reg[id].targetFocus;
          reg[id].avatar = localStorage.getItem('sq_user_avatar') || reg[id].avatar;
          reg[id].level = localStorage.getItem('sq_user_level') || reg[id].level;
          reg[id].xp = parseInt(localStorage.getItem('sq_user_xp') || '0', 10);
          reg[id].updatedAt = Date.now();
          setJson(REGISTRY_KEY, reg);
        }
      } else {
        setJson(GUEST_VAULT_KEY, snap);
      }
    },

    async signUp({ name, handle, email, password, secQ, secA, migrateGuest, provider, stayInOnboarding }) {
      const cleanName = String(name || '').trim();
      const cleanHandle = sanitizeHandle(handle);
      const cleanEmail = String(email || '').trim().toLowerCase();
      const pass = String(password || '');
      const answer = String(secA || '').trim().toLowerCase();

      if (cleanName.length < 2) return { ok: false, error: 'Please enter your full name (2+ chars).' };
      if (cleanHandle.length < 3) return { ok: false, error: 'Username must be 3–20 letters, numbers, or _.' };
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleanEmail)) return { ok: false, error: 'Please enter a valid email address.' };
      if (pass.length < 6) return { ok: false, error: 'Password must be at least 6 characters.' };
      if (answer.length < 2) return { ok: false, error: 'Please enter a recovery answer (2+ chars).' };

      const reg = this.getRegistry();
      const dupEmail = Object.values(reg).find(a => a.email === cleanEmail);
      if (dupEmail) return { ok: false, error: 'An account with this email already exists. Log in instead!' };
      const dupHandle = Object.values(reg).find(a => a.handle === cleanHandle);
      if (dupHandle) return { ok: false, error: `@${cleanHandle} is already taken on this device.` };

      // Preserve current active vault before creating new account
      const curId = this.getActiveAccountId();
      if (curId && reg[curId]) {
        reg[curId].progress = snapshotProgress();
      }

      const salt = randomSalt();
      const passHash = await hashSecret(pass, salt);
      const secHash = await hashSecret(answer, salt);
      const newId = 'acct_' + Date.now().toString(36) + '_' + Math.random().toString(36).slice(2, 6);

      let startingProgress = {};
      if (!curId && migrateGuest) {
        startingProgress = snapshotProgress();
        setJson(GUEST_VAULT_KEY, {});
      } else {
        startingProgress = {
          sq_user_xp: '0',
          sq_user_gems: '10',
          sq_user_streak: '1',
          sq_user_level: 'beginner',
          sq_daily_xp_goal: '50'
        };
      }

      startingProgress.sq_user_name = cleanName;
      startingProgress.sq_user_handle = cleanHandle;
      startingProgress.sq_user_bio = startingProgress.sq_user_bio || 'Practicing spoken English every day on SpeakQuest.';
      startingProgress.sq_native_lang = startingProgress.sq_native_lang || 'English';
      startingProgress.sq_target_focus = startingProgress.sq_target_focus || 'Spoken English';

      reg[newId] = {
        id: newId,
        name: cleanName,
        handle: cleanHandle,
        email: cleanEmail,
        salt,
        passHash,
        secQ: secQ || 'school',
        secHash,
        bio: startingProgress.sq_user_bio,
        nativeLang: startingProgress.sq_native_lang,
        targetFocus: startingProgress.sq_target_focus,
        avatar: startingProgress.sq_user_avatar || '',
        provider: provider || 'email',
        level: startingProgress.sq_user_level || 'beginner',
        xp: parseInt(startingProgress.sq_user_xp || '0', 10),
        createdAt: Date.now(),
        updatedAt: Date.now(),
        progress: startingProgress
      };

      setJson(REGISTRY_KEY, reg);
      try {
        localStorage.setItem(ACTIVE_ID_KEY, newId);
        localStorage.removeItem('sq_guest_mode');
        localStorage.removeItem('sq_guest_games_played');
        localStorage.removeItem('sq_guest_rp_turns');
        if (!stayInOnboarding) {
          localStorage.setItem('funlingo_has_onboarded', 'true');
          localStorage.setItem('sq_onboarding_done', 'true');
        }
      } catch (e) {}

      restoreProgress(startingProgress);
      refreshAllAppViews();
      this.closeAuthModal();
      const ob = document.getElementById('onboardingOverlay');
      if (ob && !stayInOnboarding) ob.classList.remove('active');
      if (typeof showToast === 'function') showToast(`Welcome, ${cleanName}! Account created 🎉`);
      return { ok: true, account: reg[newId] };
    },

    async logIn({ ident, password }) {
      const q = String(ident || '').trim().toLowerCase().replace(/^@+/, '');
      const pass = String(password || '');
      if (!q || !pass) return { ok: false, error: 'Enter your email/@username and password.' };

      const reg = this.getRegistry();
      const match = Object.values(reg).find(a => a.email === q || a.handle === q);
      if (!match) return { ok: false, error: 'Account not found. Check your email/@username or Create Account.' };

      const ok = await verifySecret(pass, match.salt, match.passHash);
      if (!ok) return { ok: false, error: 'Incorrect password. Try again or use Forgot Password.' };

      // Save outgoing session
      this.persistActiveVault();

      try {
        localStorage.setItem(ACTIVE_ID_KEY, match.id);
        localStorage.removeItem('sq_guest_mode');
        localStorage.removeItem('sq_guest_games_played');
        localStorage.removeItem('sq_guest_rp_turns');
        localStorage.setItem('funlingo_has_onboarded', 'true');
        localStorage.setItem('sq_onboarding_done', 'true');
      } catch (e) {}

      restoreProgress(match.progress || {});
      refreshAllAppViews();
      this.closeAuthModal();
      const ob = document.getElementById('onboardingOverlay');
      if (ob) ob.classList.remove('active');
      if (typeof showToast === 'function') showToast(`Welcome back, ${match.name}! ✨`);
      return { ok: true, account: match };
    },

    findAccountForReset(ident) {
      const q = String(ident || '').trim().toLowerCase().replace(/^@+/, '');
      const reg = this.getRegistry();
      const match = Object.values(reg).find(a => a.email === q || a.handle === q);
      if (!match) return { ok: false, error: 'No account matches that email or username.' };
      return { ok: true, question: SEC_QUESTIONS[match.secQ] || SEC_QUESTIONS.school, accountId: match.id };
    },

    async resetPassword({ ident, answer, newPassword }) {
      const q = String(ident || '').trim().toLowerCase().replace(/^@+/, '');
      const ans = String(answer || '').trim().toLowerCase();
      const nextPass = String(newPassword || '');
      if (nextPass.length < 6) return { ok: false, error: 'New password must be at least 6 characters.' };

      const reg = this.getRegistry();
      const match = Object.values(reg).find(a => a.email === q || a.handle === q);
      if (!match) return { ok: false, error: 'Account not found.' };

      const validAns = await verifySecret(ans, match.salt, match.secHash);
      if (!validAns) return { ok: false, error: 'Recovery answer did not match.' };

      match.passHash = await hashSecret(nextPass, match.salt);
      match.updatedAt = Date.now();
      setJson(REGISTRY_KEY, reg);

      return this.logIn({ ident: match.email, password: nextPass });
    },

    async changePassword(oldPass, newPass) {
      const acct = this.getCurrentAccount();
      if (!acct) return { ok: false, error: 'Not signed into an account.' };
      if (String(newPass || '').length < 6) return { ok: false, error: 'New password must be at least 6 characters.' };

      const valid = await verifySecret(String(oldPass || ''), acct.salt, acct.passHash);
      if (!valid) return { ok: false, error: 'Current password is incorrect.' };

      const reg = this.getRegistry();
      reg[acct.id].passHash = await hashSecret(String(newPass), acct.salt);
      reg[acct.id].updatedAt = Date.now();
      setJson(REGISTRY_KEY, reg);
      return { ok: true };
    },

    switchAccount(targetId) {
      const reg = this.getRegistry();
      const next = reg[targetId];
      if (!next) return { ok: false, error: 'Account not found.' };

      this.persistActiveVault();
      try { localStorage.setItem(ACTIVE_ID_KEY, targetId); } catch (e) {}
      restoreProgress(next.progress || {});
      refreshAllAppViews();
      if (typeof showToast === 'function') showToast(`Switched to ${next.name} (@${next.handle})`, '👥');
      return { ok: true };
    },

    logout(openModal = true) {
      this.persistActiveVault();
      try { localStorage.removeItem(ACTIVE_ID_KEY); } catch (e) {}
      const guestSnap = getJson(GUEST_VAULT_KEY, {
        sq_user_name: 'SpeakQuest Learner',
        sq_user_xp: '0',
        sq_user_streak: '1',
        sq_user_level: 'beginner'
      });
      restoreProgress(guestSnap);
      refreshAllAppViews();
      if (typeof showToast === 'function') showToast('Signed out cleanly. Switched to Guest mode.', '👋');
      if (openModal) this.openAuthModal('login');
    },

    async deleteAccount(password) {
      const acct = this.getCurrentAccount();
      if (!acct) return { ok: false, error: 'No signed-in account to delete.' };
      const valid = await verifySecret(String(password || ''), acct.salt, acct.passHash);
      if (!valid) return { ok: false, error: 'Password confirmation failed.' };

      const reg = this.getRegistry();
      delete reg[acct.id];
      setJson(REGISTRY_KEY, reg);
      try { localStorage.removeItem(ACTIVE_ID_KEY); } catch (e) {}
      restoreProgress({ sq_user_name: 'SpeakQuest Learner', sq_user_xp: '0', sq_user_streak: '1', sq_user_level: 'beginner' });
      refreshAllAppViews();
      return { ok: true };
    },

    refreshProfileUI() {
      const acct = this.getCurrentAccount();
      const xp = parseInt(localStorage.getItem('sq_user_xp') || '0', 10);
      const streak = parseInt(localStorage.getItem('sq_user_streak') || '1', 10);
      const words = Object.keys(getJson('sq_vocab_mastered', {})).filter(Boolean).length;
      const badges = calcUnlockedBadgesCount();
      const acctCount = Object.keys(this.getRegistry()).length;
      const bio = localStorage.getItem('sq_user_bio') || acct?.bio || 'Practicing spoken English every day on SpeakQuest.';
      const nativeLang = localStorage.getItem('sq_native_lang') || acct?.nativeLang || 'English';
      const targetFocus = localStorage.getItem('sq_target_focus') || acct?.targetFocus || 'Spoken English';
      const sig = `${acct?.id || 'guest'}|${xp}|${streak}|${words}|${badges}|${acctCount}|${bio}|${nativeLang}|${targetFocus}`;
      if (this._lastProfileSig === sig) return;
      this._lastProfileSig = sig;

      const badge = document.getElementById('profileAccountBadge');
      const handleEl = document.getElementById('profileHandleDisplay');
      const bioEl = document.getElementById('profileBioDisplay');
      const langEl = document.getElementById('profileLangPairDisplay');
      const guestBanner = document.getElementById('profileGuestBanner');
      const logoutLbl = document.getElementById('menuRowLogoutLabel');
      const switchLbl = document.getElementById('menuRowSwitchAcctLabel');

      const guestGate = document.getElementById('profileGuestOnlyGate');
      const memberContent = document.getElementById('profileMemberContent');
      if (guestGate) guestGate.style.display = acct ? 'none' : 'block';
      if (memberContent) memberContent.style.display = acct ? 'block' : 'none';

      if (acct) {
        if (badge) { badge.textContent = '✓ Verified Member'; badge.classList.add('verified'); }
        if (handleEl) handleEl.textContent = `@${acct.handle} • ${formatMemberSince(acct.createdAt)}`;
        if (guestBanner) guestBanner.style.display = 'none';
        if (logoutLbl) logoutLbl.textContent = `Log Out (@${acct.handle})`;
      } else {
        if (badge) { badge.textContent = 'Guest'; badge.classList.remove('verified'); }
        if (handleEl) handleEl.textContent = '@guest • Progress stored locally only';
        if (guestBanner) guestBanner.style.display = 'flex';
        if (logoutLbl) logoutLbl.textContent = 'Sign In / Create Account';
      }

      if (switchLbl) {
        switchLbl.textContent = acctCount > 0 ? `Accounts & Switch Profile (${acctCount})` : 'Accounts & Switch Profile';
      }

      if (bioEl) bioEl.textContent = bio;
      if (langEl) {
        const sl = window.SpeakQuestI18n?.getStudyLanguages ? window.SpeakQuestI18n.getStudyLanguages() : [targetFocus];
        langEl.textContent = `🌐 ${nativeLang} ➔ ${sl.join(', ')}`;
      }

      const sXp = document.getElementById('profileStatXp');
      const sSt = document.getElementById('profileStatStreak');
      const sWd = document.getElementById('profileStatWords');
      const sBg = document.getElementById('profileStatBadges');
      if (sXp) sXp.textContent = xp.toLocaleString();
      if (sSt) sSt.textContent = `${streak}d`;
      if (sWd) sWd.textContent = String(words);
      if (sBg) sBg.textContent = `${badges}/6`;
    },

    openWelcomeLanding(force = false) {
      const ov = document.getElementById('onboardingOverlay');
      if (!ov) return;
      if (!force && ov.classList.contains('active')) {
        const cur = ov.querySelector('.onboarding-step-body.active');
        if (cur && cur.id !== 'obStepWelcome') return;
      }
      document.querySelectorAll('.onboarding-step-body').forEach(b => b.classList.remove('active'));
      const w = document.getElementById('obStepWelcome');
      if (w) w.classList.add('active');
      ov.classList.add('active');
    },

    closeWelcomeLanding() {
      const ov = document.getElementById('onboardingOverlay');
      if (ov && document.getElementById('obStepLevel')?.classList.contains('active')) {
        ov.classList.remove('active');
      }
    },

    async socialQuickSignIn(provider, opts = {}) {
      const prov = provider === 'apple' ? 'apple' : 'google';
      const cleanName = String(opts.name || '').trim();
      const cleanEmail = String(opts.email || '').trim().toLowerCase();
      const reg = this.getRegistry();

      // If no user details supplied, check for an existing saved profile for this provider;
      // otherwise open the user-entered quick-connect form (no hardcoded demo account).
      if (!cleanName || !cleanEmail) {
        const savedForProvider = Object.values(reg).find(a => a.provider === prov);
        if (!savedForProvider) {
          this.openSocialAuthModal(prov, opts.onSuccess);
          return null;
        }
        try {
          localStorage.setItem(ACTIVE_ID_KEY, savedForProvider.id);
          localStorage.removeItem('sq_guest_mode');
        } catch (e) {}
        restoreProgress(savedForProvider.progress || {});
        refreshAllAppViews();
        if (typeof showToast === 'function') showToast(`Signed in as ${savedForProvider.name} ✓`);
        return savedForProvider;
      }

      if (cleanName.length < 2) return { ok: false, error: 'Please enter your full name (2+ characters).' };
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleanEmail)) return { ok: false, error: 'Please enter a valid email address.' };

      const existing = Object.values(reg).find(a => a.email === cleanEmail);
      if (existing) {
        this.persistActiveVault();
        try {
          localStorage.setItem(ACTIVE_ID_KEY, existing.id);
          localStorage.removeItem('sq_guest_mode');
          if (!opts.stayInOnboarding) {
            localStorage.setItem('funlingo_has_onboarded', 'true');
            localStorage.setItem('sq_onboarding_done', 'true');
          }
        } catch (e) {}
        restoreProgress(existing.progress || {});
        refreshAllAppViews();
        this.closeAuthModal();
        if (typeof showToast === 'function') showToast(`Signed in as ${existing.name} ✓`);
        return existing;
      }

      let baseHandle = sanitizeHandle(cleanName) || 'learner';
      if (baseHandle.length < 3) baseHandle = (baseHandle + '_sq').slice(0, 20);
      let candidateHandle = baseHandle;
      let suffix = 2;
      while (Object.values(reg).some(a => a.handle === candidateHandle)) {
        candidateHandle = `${baseHandle.slice(0, 16)}${suffix++}`;
      }

      const res = await this.signUp({
        name: cleanName,
        handle: candidateHandle,
        email: cleanEmail,
        password: randomSalt() + '_spq',
        secQ: 'school',
        secA: randomSalt(),
        migrateGuest: true,
        provider: prov,
        stayInOnboarding: !!opts.stayInOnboarding
      });
      if (!res.ok) return res;
      return res.account || null;
    },

    openSocialAuthModal(provider, onSuccess) {
      const prov = provider === 'apple' ? 'apple' : 'google';
      this._pendingSocialProvider = prov;
      this._pendingSocialOnSuccess = typeof onSuccess === 'function' ? onSuccess : null;
      this.closeWelcomeLanding();
      const modal = document.getElementById('sqAuthModal');
      if (!modal) return;
      this.setAuthTab('social');

      const titleEl = document.getElementById('authSocialProviderTitle');
      const subEl = document.getElementById('authSocialProviderSub');
      const emailEl = document.getElementById('authSocialEmail');
      const nameEl = document.getElementById('authSocialName');
      const errEl = document.getElementById('authSocialError');
      const savedWrap = document.getElementById('authSocialSavedWrap');

      if (titleEl) titleEl.textContent = prov === 'apple' ? 'Continue with Apple' : 'Continue with Google';
      if (subEl) subEl.textContent = 'Enter your name & email to create or load your personal profile on this device.';
      if (emailEl) {
        emailEl.value = '';
        emailEl.placeholder = prov === 'apple' ? 'you@icloud.com' : 'you@gmail.com';
      }
      if (nameEl) nameEl.value = localStorage.getItem('sq_user_name') || '';
      if (errEl) { errEl.style.display = 'none'; errEl.textContent = ''; }

      if (savedWrap) {
        const accounts = Object.values(this.getRegistry());
        if (accounts.length) {
          savedWrap.style.display = 'flex';
          savedWrap.innerHTML = accounts.slice(0, 3).map(a => `
            <button type="button" class="sq-social-auth-btn" data-quick-acct="${a.id}" style="padding:10px 12px; font-size:0.86rem; justify-content:space-between;">
              <span>👤 ${escapeHtml(a.name)} (@${escapeHtml(a.handle)})</span>
              <span style="color:#6D28D9; font-weight:900;">Use ➔</span>
            </button>
          `).join('');
          savedWrap.querySelectorAll('[data-quick-acct]').forEach(btn => {
            btn.onclick = () => {
              this.switchAccount(btn.dataset.quickAcct);
              this.closeAuthModal();
              const cb = this._pendingSocialOnSuccess;
              this._pendingSocialOnSuccess = null;
              if (cb) cb();
            };
          });
        } else {
          savedWrap.style.display = 'none';
          savedWrap.innerHTML = '';
        }
      }

      modal.classList.add('active');
      if (window.sounds?.playBubble) window.sounds.playBubble();
    },

    openAuthModal(initialTab = 'signup') {
      this.closeWelcomeLanding();
      const modal = document.getElementById('sqAuthModal');
      if (!modal) return;
      this.setAuthTab(initialTab);
      const guestXp = parseInt(localStorage.getItem('sq_user_xp') || '0', 10);
      const migWrap = document.getElementById('authMigrateGuestWrap');
      if (migWrap) {
        migWrap.style.display = !this.getActiveAccountId() && guestXp > 0 ? 'flex' : 'none';
      }
      modal.classList.add('active');
      if (window.sounds?.playBubble) window.sounds.playBubble();
    },

    closeAuthModal() {
      this.closeWelcomeLanding();
      const modal = document.getElementById('sqAuthModal');
      if (modal) modal.classList.remove('active');
    },

    setAuthTab(tab) {
      const signUpF = document.getElementById('sqSignUpForm');
      const loginF = document.getElementById('sqLoginForm');
      const forgotF = document.getElementById('sqForgotForm');
      const socialF = document.getElementById('sqSocialForm');
      const tabsBar = document.getElementById('sqAuthTabs');
      ['authSignUpError', 'authLoginError', 'authForgotError', 'authSocialError'].forEach(id => {
        const el = document.getElementById(id);
        if (el) { el.style.display = 'none'; el.textContent = ''; }
      });

      if (tab === 'social') {
        if (tabsBar) tabsBar.style.display = 'none';
        if (signUpF) signUpF.style.display = 'none';
        if (loginF) loginF.style.display = 'none';
        if (forgotF) forgotF.style.display = 'none';
        if (socialF) socialF.style.display = 'flex';
        return;
      }
      if (socialF) socialF.style.display = 'none';

      if (tab === 'forgot') {
        if (tabsBar) tabsBar.style.display = 'none';
        if (signUpF) signUpF.style.display = 'none';
        if (loginF) loginF.style.display = 'none';
        if (forgotF) forgotF.style.display = 'flex';
        const step2 = document.getElementById('authForgotStep2');
        if (step2) step2.style.display = 'none';
        return;
      }

      if (tabsBar) tabsBar.style.display = 'grid';
      if (forgotF) forgotF.style.display = 'none';
      document.querySelectorAll('#sqAuthTabs .sq-auth-tab').forEach(b => {
        b.classList.toggle('active', b.dataset.authTab === tab);
      });
      if (signUpF) signUpF.style.display = tab === 'signup' ? 'flex' : 'none';
      if (loginF) loginF.style.display = tab === 'login' ? 'flex' : 'none';
    },

    openSwitchAccountSheet() {
      const titleEl = document.getElementById('sqSheetTitle');
      const bodyEl = document.getElementById('sqSheetBody');
      const overlay = document.getElementById('sqSheetOverlay');
      if (!titleEl || !bodyEl || !overlay) return;

      this.persistActiveVault();
      const reg = this.getRegistry();
      const activeId = this.getActiveAccountId();
      const accounts = Object.values(reg);

      const sess = window.SpeakQuestCloudSync?.getSession ? window.SpeakQuestCloudSync.getSession() : null;
      titleEl.textContent = 'Accounts & Cloud Sync ☁️';
      bodyEl.innerHTML = `
        <div class="sq-sheet-row" style="background:#F5F3FF; border-color:#DDD6FE; flex-direction:column; align-items:stretch; gap:8px; margin-bottom:10px;">
          <div style="display:flex; justify-content:space-between; align-items:center; gap:8px;">
            <div>
              <p class="sq-sheet-row-title">${sess?.email ? `☁️ Google Cloud Synced` : '📱 On-Device Cloud-Ready Backup'}</p>
              <p class="sq-sheet-row-sub">${sess?.email ? escapeHtml(sess.email) : 'Connect Google Sign-In to auto-sync streaks, notes &amp; purchases across devices.'}</p>
            </div>
          </div>
          <div style="display:flex; gap:6px; flex-wrap:wrap;">
            ${sess?.email
              ? `<button type="button" class="sq-master-toggle-btn completed" id="sheetCloudPushBtn" style="flex:1; padding:8px;">⬆️ Backup Now</button>
                 <button type="button" class="sq-master-toggle-btn" id="sheetCloudPullBtn" style="flex:1; padding:8px;">⬇️ Restore</button>`
              : `<button type="button" class="sq-master-toggle-btn completed" id="sheetGoogleOAuthBtn" style="flex:1; padding:8px;">Connect Google Sync</button>`}
            <button type="button" class="sq-master-toggle-btn" id="sheetCopySyncCodeBtn" style="padding:8px 10px;">📋 Sync Code</button>
          </div>
        </div>
        ${accounts.length === 0 ? `<p class="sq-sheet-row-sub" style="margin-bottom:10px;">No saved accounts on this device yet. Create a free account to isolate and track your personal XP &amp; streak!</p>` : accounts.map(a => `
          <div class="sq-sheet-row" style="${a.id === activeId ? 'border-color:#7C3AED; background:#F4EFFE;' : ''}">
            <div>
              <p class="sq-sheet-row-title">${escapeHtml(a.name)} <small style="color:#7C3AED;">@${escapeHtml(a.handle)}</small></p>
              <p class="sq-sheet-row-sub">⭐ ${(a.xp || 0).toLocaleString()} XP • ${escapeHtml(a.level || 'beginner')}</p>
            </div>
            ${a.id === activeId
              ? `<span class="sq-acct-status-pill verified">Active</span>`
              : `<button type="button" class="sq-master-toggle-btn completed" data-switch-acct="${escapeHtml(a.id)}">Switch</button>`}
          </div>
        `).join('')}
        <div style="display:flex; gap:8px; margin-top:12px;">
          <button type="button" class="sq-master-toggle-btn completed" id="sheetAddAccountBtn" style="flex:1; padding:10px;">+ Create Account</button>
          <button type="button" class="sq-master-toggle-btn" id="sheetLoginAccountBtn" style="flex:1; padding:10px; border-color:#7C3AED; color:#7C3AED;">🔑 Log In</button>
        </div>
      `;

      document.getElementById('sheetGoogleOAuthBtn')?.addEventListener('click', async () => {
        if (!window.SpeakQuestCloudSync) return;
        const res = await window.SpeakQuestCloudSync.startGoogleOAuth();
        if (!res.configured) {
          if (typeof showToast === 'function') showToast('Add SUPABASE_URL & SUPABASE_ANON_KEY on Vercel to enable live Google OAuth — Sync Code works offline!', '☁️');
        }
      });
      document.getElementById('sheetCloudPushBtn')?.addEventListener('click', async () => {
        const res = await window.SpeakQuestCloudSync?.pushBackup();
        if (typeof showToast === 'function') showToast(res?.ok ? 'Cloud backup saved! ☁️' : (res?.error || 'Backup failed'), res?.ok ? '✅' : '⚠️');
      });
      document.getElementById('sheetCloudPullBtn')?.addEventListener('click', async () => {
        const res = await window.SpeakQuestCloudSync?.pullBackup();
        if (typeof showToast === 'function') showToast(res?.ok && res?.found ? 'Restored latest cloud backup! ☁️' : (res?.error || 'No cloud backup found yet'), res?.ok ? '✅' : '⚠️');
      });
      document.getElementById('sheetCopySyncCodeBtn')?.addEventListener('click', () => {
        const code = window.SpeakQuestSyncEngine?.exportCode ? window.SpeakQuestSyncEngine.exportCode() : '';
        if (code && navigator.clipboard?.writeText) navigator.clipboard.writeText(code).catch(() => {});
        if (typeof showToast === 'function') showToast('Portable SQ1 Sync Code copied! 📋', '✅');
      });

      bodyEl.querySelectorAll('[data-switch-acct]').forEach(btn => {
        btn.onclick = () => {
          this.switchAccount(btn.dataset.switchAcct);
          overlay.classList.remove('active');
        };
      });
      document.getElementById('sheetAddAccountBtn')?.addEventListener('click', () => {
        overlay.classList.remove('active');
        this.openAuthModal('signup');
      });
      document.getElementById('sheetLoginAccountBtn')?.addEventListener('click', () => {
        overlay.classList.remove('active');
        this.openAuthModal('login');
      });

      overlay.classList.add('active');
      if (window.sounds?.playBubble) window.sounds.playBubble();
    },

    openSecuritySheet() {
      const titleEl = document.getElementById('sqSheetTitle');
      const bodyEl = document.getElementById('sqSheetBody');
      const overlay = document.getElementById('sqSheetOverlay');
      if (!titleEl || !bodyEl || !overlay) return;

      const acct = this.getCurrentAccount();
      titleEl.textContent = 'Password & Security 🔐';

      if (!acct) {
        bodyEl.innerHTML = `
          <p class="sq-sheet-row-sub" style="margin-bottom:12px;">You are currently using Guest Mode. Sign up or log in to protect your profile with a password and recovery question.</p>
          <div style="display:flex; gap:8px;">
            <button type="button" class="sq-master-toggle-btn completed" id="secSheetSignupBtn" style="flex:1; padding:11px;">Create Account</button>
            <button type="button" class="sq-master-toggle-btn" id="secSheetLoginBtn" style="flex:1; padding:11px;">Log In</button>
          </div>
        `;
        document.getElementById('secSheetSignupBtn')?.addEventListener('click', () => {
          overlay.classList.remove('active');
          this.openAuthModal('signup');
        });
        document.getElementById('secSheetLoginBtn')?.addEventListener('click', () => {
          overlay.classList.remove('active');
          this.openAuthModal('login');
        });
        overlay.classList.add('active');
        return;
      }

      bodyEl.innerHTML = `
        <div class="sq-sheet-row" style="flex-direction:column; align-items:stretch; gap:8px;">
          <p class="sq-sheet-row-title">Signed in as ${escapeHtml(acct.name)} (@${escapeHtml(acct.handle)})</p>
          <p class="sq-sheet-row-sub">${escapeHtml(acct.email)}</p>
        </div>
        <div style="margin:12px 0;">
          <p class="sq-sheet-row-title" style="margin-bottom:6px;">Change Password</p>
          <input type="password" id="secOldPass" class="sq-input-field" placeholder="Current password" style="margin-bottom:8px;">
          <input type="password" id="secNewPass" class="sq-input-field" placeholder="New password (min 6 chars)" style="margin-bottom:8px;">
          <button type="button" class="sq-master-toggle-btn completed" id="secSavePassBtn" style="width:100%; padding:10px;">Update Password ✓</button>
        </div>
        <div style="border-top:1px solid #FEE2E2; padding-top:12px; margin-top:12px;">
          <p class="sq-sheet-row-title" style="color:#DC2626; margin-bottom:6px;">Delete This Account</p>
          <input type="password" id="secDeletePass" class="sq-input-field" placeholder="Confirm password to delete account" style="margin-bottom:8px;">
          <button type="button" class="sq-master-toggle-btn" id="secDeleteAcctBtn" style="width:100%; padding:10px; border-color:#FCA5A5; color:#DC2626;">🗑️ Delete Account Permanently</button>
        </div>
      `;

      document.getElementById('secSavePassBtn')?.addEventListener('click', async () => {
        const res = await this.changePassword(
          document.getElementById('secOldPass')?.value,
          document.getElementById('secNewPass')?.value
        );
        if (res.ok) {
          overlay.classList.remove('active');
          if (typeof showToast === 'function') showToast('Password updated cleanly! 🔐');
        } else if (typeof showToast === 'function') {
          showToast(res.error || 'Could not update password', '⚠️');
        }
      });

      document.getElementById('secDeleteAcctBtn')?.addEventListener('click', async () => {
        const res = await this.deleteAccount(document.getElementById('secDeletePass')?.value);
        if (res.ok) {
          overlay.classList.remove('active');
          if (typeof showToast === 'function') showToast('Account deleted cleanly.', '🗑️');
        } else if (typeof showToast === 'function') {
          showToast(res.error || 'Password confirmation failed', '⚠️');
        }
      });

      overlay.classList.add('active');
      if (window.sounds?.playBubble) window.sounds.playBubble();
    },

    // ------------------------------------------------------------------------
    // GUEST 2-LEVEL TRIAL ENFORCEMENT
    // ------------------------------------------------------------------------
    isGuestTrial() {
      return !this.getActiveAccountId();
    },
    canAccessLevel(lvl) {
      if (!this.isGuestTrial()) return true;
      return lvl === 'beginner';
    },
    canAccessIndex(idx) {
      if (!this.isGuestTrial()) return true;
      return idx < 2;
    },
    getGuestGamesPlayed() {
      return parseInt(localStorage.getItem('sq_guest_games_played') || '0', 10) || 0;
    },
    canPlayGuestGame() {
      if (!this.isGuestTrial()) return true;
      return this.getGuestGamesPlayed() < 2;
    },
    recordGuestGameRound() {
      if (!this.isGuestTrial()) return;
      const next = this.getGuestGamesPlayed() + 1;
      try { localStorage.setItem('sq_guest_games_played', String(next)); } catch (e) {}
    },
    enterGuestTrial() {
      try {
        localStorage.setItem('sq_guest_mode', 'true');
        if (!this.getActiveAccountId()) {
          localStorage.setItem('sq_user_level', 'beginner');
        }
      } catch (e) {}
      this.closeAuthModal();
      this.syncGuestLocksUI();
      if (typeof window.refreshMultiLevelLessons === 'function') window.refreshMultiLevelLessons();
      if (typeof window.refreshStep3Courses === 'function') window.refreshStep3Courses();
      if (typeof showToast === 'function') {
        showToast('Guest Preview: Beginner + 2 modules & 2 games unlocked!', '🎮');
      }
    },
    promptUpgrade(reason) {
      const note = document.getElementById('authTrialBanner');
      if (note && reason) {
        note.innerHTML = `🔒 <strong>${reason}</strong>`;
      }
      this.openAuthModal('signup');
    },
    syncGuestLocksUI() {
      const isGuest = this.isGuestTrial();
      const baseLabels = {
        beginner: '🌱 Beginner',
        intermediate: '🚀 Intermediate',
        advanced: '👑 Advanced'
      };
      document.querySelectorAll('.sq-level-btn, .games-level-btn').forEach(btn => {
        const lvl = btn.dataset.level;
        if (!lvl || !baseLabels[lvl]) return;
        const locked = isGuest && lvl !== 'beginner';
        btn.classList.toggle('sq-guest-locked', locked);
        btn.textContent = locked ? `${baseLabels[lvl]} 🔒` : baseLabels[lvl];
      });
    }
  };
  window.SpeakQuestAuthEngine = AuthEngine;

  function wireAuthUI() {
    // Load active user's name if signed in & keep vault fresh
    const acct = AuthEngine.getCurrentAccount();
    if (acct && !localStorage.getItem('sq_user_name')) {
      try { localStorage.setItem('sq_user_name', acct.name); } catch (e) {}
    }

    AuthEngine.refreshProfileUI();
    AuthEngine.syncGuestLocksUI();

    // First-launch / unauthenticated installer prompt: Exact Onboarding Flow (Screens 2-7)
    if (!AuthEngine.getActiveAccountId() && localStorage.getItem('funlingo_has_onboarded') !== 'true') {
      AuthEngine.openWelcomeLanding();
    }

    document.querySelectorAll('#sqAuthTabs .sq-auth-tab').forEach(btn => {
      btn.onclick = () => AuthEngine.setAuthTab(btn.dataset.authTab);
    });

    document.querySelectorAll('[data-toggle-pass]').forEach(btn => {
      btn.onclick = () => {
        const inp = document.getElementById(btn.dataset.togglePass);
        if (!inp) return;
        inp.type = inp.type === 'password' ? 'text' : 'password';
        btn.textContent = inp.type === 'password' ? '👁️' : '🙈';
      };
    });

    // Auto-suggest @handle from full name & update password strength bar
    const nameInp = document.getElementById('authSignUpName');
    const handleInp = document.getElementById('authSignUpHandle');
    let manualHandleEdited = false;
    if (handleInp) {
      handleInp.addEventListener('input', () => { manualHandleEdited = true; });
    }
    if (nameInp && handleInp) {
      nameInp.addEventListener('input', () => {
        if (!manualHandleEdited) {
          handleInp.value = sanitizeHandle(nameInp.value);
        }
      });
    }

    const passInp = document.getElementById('authSignUpPassword');
    const strengthBar = document.getElementById('authSignUpStrengthBar');
    const strengthLbl = document.getElementById('authSignUpStrengthLabel');
    if (passInp && strengthBar && strengthLbl) {
      passInp.addEventListener('input', () => {
        const v = passInp.value || '';
        let score = 0;
        if (v.length >= 6) score++;
        if (v.length >= 10) score++;
        if (/[0-9]/.test(v) && /[a-zA-Z]/.test(v)) score++;
        if (/[^a-zA-Z0-9]/.test(v)) score++;
        const widths = ['0%', '30%', '55%', '80%', '100%'];
        const colors = ['#EF4444', '#F59E0B', '#EAB308', '#10B981', '#059669'];
        const texts = ['Enter 6+ characters', 'Weak password', 'Fair password', 'Strong password', 'Very strong password'];
        strengthBar.style.width = widths[score];
        strengthBar.style.background = colors[score];
        strengthLbl.textContent = texts[score];
      });
    }

    // Social Quick Profile submit (Google / Apple user-entered profile)
    document.getElementById('sqSocialForm')?.addEventListener('submit', async (e) => {
      e.preventDefault();
      const errEl = document.getElementById('authSocialError');
      const inOb = !!document.getElementById('onboardingOverlay')?.classList.contains('active');
      const prov = AuthEngine._pendingSocialProvider || 'google';
      const out = await AuthEngine.socialQuickSignIn(prov, {
        name: document.getElementById('authSocialName')?.value,
        email: document.getElementById('authSocialEmail')?.value,
        stayInOnboarding: inOb
      });
      if (out && out.ok === false && out.error) {
        if (errEl) { errEl.textContent = out.error; errEl.style.display = 'block'; }
        return;
      }
      const cb = AuthEngine._pendingSocialOnSuccess;
      AuthEngine._pendingSocialOnSuccess = null;
      if (cb) cb();
    });
    document.getElementById('authSocialBackBtn')?.addEventListener('click', () => {
      if (document.getElementById('onboardingOverlay')?.classList.contains('active')) {
        AuthEngine.closeAuthModal();
      } else {
        AuthEngine.setAuthTab('signup');
      }
    });

    // Sign Up submit
    document.getElementById('sqSignUpForm')?.addEventListener('submit', async (e) => {
      e.preventDefault();
      const errEl = document.getElementById('authSignUpError');
      const onObAccount = !!document.getElementById('onboardingOverlay')?.classList.contains('active')
        && !!document.getElementById('obStepAccount')?.classList.contains('active');
      const res = await AuthEngine.signUp({
        name: document.getElementById('authSignUpName')?.value,
        handle: document.getElementById('authSignUpHandle')?.value,
        email: document.getElementById('authSignUpEmail')?.value,
        password: document.getElementById('authSignUpPassword')?.value,
        secQ: document.getElementById('authSignUpSecQ')?.value,
        secA: document.getElementById('authSignUpSecA')?.value,
        migrateGuest: !!document.getElementById('authMigrateGuestChk')?.checked,
        stayInOnboarding: onObAccount
      });
      if (!res.ok && errEl) {
        errEl.textContent = res.error;
        errEl.style.display = 'block';
        return;
      }
      if (res.ok && onObAccount) {
        document.querySelectorAll('#onboardingOverlay .onboarding-step-body').forEach(b => b.classList.remove('active'));
        document.getElementById('obStepGoal')?.classList.add('active');
      }
    });

    // Log In submit
    document.getElementById('sqLoginForm')?.addEventListener('submit', async (e) => {
      e.preventDefault();
      const errEl = document.getElementById('authLoginError');
      const res = await AuthEngine.logIn({
        ident: document.getElementById('authLoginIdent')?.value,
        password: document.getElementById('authLoginPassword')?.value
      });
      if (!res.ok && errEl) {
        errEl.textContent = res.error;
        errEl.style.display = 'block';
      }
    });

    // Forgot Password flow
    document.getElementById('authGoForgotBtn')?.addEventListener('click', () => AuthEngine.setAuthTab('forgot'));
    document.getElementById('authBackToLoginBtn')?.addEventListener('click', () => AuthEngine.setAuthTab('login'));

    document.getElementById('authForgotLookupBtn')?.addEventListener('click', () => {
      const errEl = document.getElementById('authForgotError');
      const res = AuthEngine.findAccountForReset(document.getElementById('authForgotIdent')?.value);
      if (!res.ok) {
        if (errEl) { errEl.textContent = res.error; errEl.style.display = 'block'; }
        return;
      }
      if (errEl) errEl.style.display = 'none';
      const lbl = document.getElementById('authForgotQLabel');
      const s2 = document.getElementById('authForgotStep2');
      if (lbl) lbl.textContent = res.question;
      if (s2) s2.style.display = 'block';
    });

    document.getElementById('sqForgotForm')?.addEventListener('submit', async (e) => {
      e.preventDefault();
      const errEl = document.getElementById('authForgotError');
      const res = await AuthEngine.resetPassword({
        ident: document.getElementById('authForgotIdent')?.value,
        answer: document.getElementById('authForgotAnswer')?.value,
        newPassword: document.getElementById('authForgotNewPass')?.value
      });
      if (!res.ok && errEl) {
        errEl.textContent = res.error;
        errEl.style.display = 'block';
      }
    });

    // Close modal cleanly without entering guest trial
    document.getElementById('sqAuthCloseBtn')?.addEventListener('click', () => {
      AuthEngine.closeAuthModal();
    });
    document.getElementById('sqAuthModal')?.addEventListener('click', (e) => {
      if (e.target && e.target.id === 'sqAuthModal') {
        AuthEngine.closeAuthModal();
      }
    });

    // Onboarding & Profile Auth Triggers
    document.getElementById('obOpenSignUpBtn')?.addEventListener('click', () => AuthEngine.openAuthModal('signup'));
    document.getElementById('obOpenLoginBtn')?.addEventListener('click', () => AuthEngine.openAuthModal('login'));
    document.getElementById('profileOpenSignupBtn')?.addEventListener('click', () => AuthEngine.openAuthModal('signup'));
    document.getElementById('profileOpenLoginBtn')?.addEventListener('click', () => AuthEngine.openAuthModal('login'));
    document.getElementById('profileGateSignUpBtn')?.addEventListener('click', () => AuthEngine.openAuthModal('signup'));
    document.getElementById('profileGateLoginBtn')?.addEventListener('click', () => AuthEngine.openAuthModal('login'));
    document.getElementById('profileGateSettingsBtn')?.addEventListener('click', () => document.getElementById('menuRowSettings')?.click());
    document.getElementById('profileGateHelpBtn')?.addEventListener('click', () => document.getElementById('menuRowHelp')?.click());
    document.getElementById('profileGatePrivacyBtn')?.addEventListener('click', () => document.getElementById('menuRowPrivacy')?.click());
    document.getElementById('menuRowSwitchAccount')?.addEventListener('click', () => AuthEngine.openSwitchAccountSheet());
    document.getElementById('menuRowSecurity')?.addEventListener('click', () => AuthEngine.openSecuritySheet());
    document.getElementById('menuRowLogout')?.addEventListener('click', () => {
      if (AuthEngine.getCurrentAccount()) {
        AuthEngine.logout(true);
      } else {
        AuthEngine.openAuthModal('login');
      }
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', wireAuthUI);
  } else {
    wireAuthUI();
  }
})();
