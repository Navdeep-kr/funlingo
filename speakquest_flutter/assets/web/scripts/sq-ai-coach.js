/* ==========================================================================
   SPEAKQUEST ADAPTIVE COACH, SMART MISTAKES REVIEW, LEAGUE & PORTABLE SYNC
   Works 100% offline in WebView/PWA with optional Bring-Your-Own Cloud AI Key
   ========================================================================== */
(function initSpeakQuestCoachPack() {
  const REVIEW_KEY = 'sq_review_queue';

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

  function speakText(text) {
    if (!text || !('speechSynthesis' in window)) return;
    if (window.appState && window.appState.soundEnabled === false) return;
    try {
      window.speechSynthesis.cancel();
      const u = new SpeechSynthesisUtterance(String(text));
      u.lang = localStorage.getItem('sq_voice_accent') || 'en-US';
      u.rate = parseFloat(localStorage.getItem('sq_speech_speed') || '1.0') || 1.0;
      window.speechSynthesis.speak(u);
    } catch (e) {}
  }

  function addXpDirect(pts) {
    const cur = parseInt(localStorage.getItem('sq_user_xp') || '0', 10) + pts;
    try { localStorage.setItem('sq_user_xp', String(cur)); } catch (e) {}
    const xpEl = document.getElementById('gamesArenaXpVal');
    if (xpEl) xpEl.textContent = cur.toLocaleString();
    if (window.SpeakQuestProgressEngine) {
      window.SpeakQuestProgressEngine.recordSession(pts, 'AI Roleplay & Smart Review', 'coach');
    }
    if (window.SpeakQuestAuthEngine) {
      window.SpeakQuestAuthEngine.persistActiveVault();
      window.SpeakQuestAuthEngine.refreshProfileUI();
    }
    if (typeof window.syncHomeGoalAndStreak === 'function') window.syncHomeGoalAndStreak();
  }

  // --------------------------------------------------------------------------
  // 1. SMART MISTAKES REVIEW QUEUE (SPACED REPETITION)
  // --------------------------------------------------------------------------
  const ReviewEngine = {
    getAll() {
      const list = getJson(REVIEW_KEY, []);
      return Array.isArray(list) ? list : [];
    },
    enqueue(item) {
      if (!item || !item.id || !item.title) return;
      const list = this.getAll();
      const existing = list.find(x => x.id === item.id);
      if (existing) {
        existing.mistakes = (existing.mistakes || 1) + 1;
        existing.updatedAt = Date.now();
        if (item.explain) existing.explain = item.explain;
        if (item.answer) existing.answer = item.answer;
      } else {
        list.unshift({
          id: item.id,
          type: item.type || 'phrase',
          title: item.title,
          answer: item.answer || item.title,
          explain: item.explain || 'Practice saying this slowly and clearly aloud.',
          mistakes: 1,
          updatedAt: Date.now()
        });
      }
      setJson(REVIEW_KEY, list.slice(0, 40));
      this.refreshUI();
    },
    markDone(id) {
      const next = this.getAll().filter(x => x.id !== id);
      setJson(REVIEW_KEY, next);
      addXpDirect(10);
      if (window.sounds?.playCorrect) window.sounds.playCorrect();
      if (typeof showToast === 'function') showToast('Weak item mastered! (+10 XP)', '🎉');
      this.refreshUI();
      if (typeof window.syncProgressAnalytics === 'function') window.syncProgressAnalytics();
    },
    refreshUI() {
      const list = this.getAll();
      const badge = document.getElementById('vocabReviewBadgeCount');
      const summary = document.getElementById('progressReviewSummaryText');
      if (badge) badge.textContent = String(list.length);
      if (summary) {
        summary.textContent = list.length === 0
          ? 'All caught up! Missed words & grammar items appear here automatically.'
          : `${list.length} item${list.length === 1 ? '' : 's'} ready for targeted review`;
      }
    },
    openSheet() {
      const titleEl = document.getElementById('sqSheetTitle');
      const bodyEl = document.getElementById('sqSheetBody');
      const overlay = document.getElementById('sqSheetOverlay');
      if (!titleEl || !bodyEl || !overlay) return;

      const render = () => {
        const list = this.getAll();
        titleEl.textContent = `Smart Mistakes Review (${list.length}) 🔁`;
        if (list.length === 0) {
          bodyEl.innerHTML = `
            <div style="text-align:center; padding:20px 10px;">
              <div style="font-size:2.4rem; margin-bottom:8px;">🌟</div>
              <p class="sq-sheet-row-title">Zero Weak Items Queued!</p>
              <p class="sq-sheet-row-sub">Whenever you miss a Grammar Rush question, Word Blitz match, or speaking phrase, it is saved here for spaced review.</p>
            </div>
          `;
          return;
        }
        bodyEl.innerHTML = list.map(item => `
          <div class="sq-sheet-row" style="flex-direction:column; align-items:stretch; gap:8px;">
            <div style="display:flex; justify-content:space-between; align-items:flex-start; gap:8px;">
              <div>
                <span style="font-size:0.68rem; font-weight:900; text-transform:uppercase; color:#7C3AED;">${escapeHtml(item.type)} • ${parseInt(item.mistakes || 1, 10)}x missed</span>
                <p class="sq-sheet-row-title" style="margin-top:2px;">${escapeHtml(item.title)}</p>
                <p class="sq-sheet-row-sub" style="margin-top:3px;"><strong>Target:</strong> ${escapeHtml(item.answer)}</p>
                <p class="sq-sheet-row-sub" style="margin-top:3px;">💡 ${escapeHtml(item.explain)}</p>
              </div>
              <button type="button" class="vocab-mini-icon-btn" data-rev-say="${escapeHtml(item.answer)}" title="Listen">🔊</button>
            </div>
            <div style="display:flex; justify-content:flex-end;">
              <button type="button" class="sq-master-toggle-btn completed" data-rev-done="${escapeHtml(item.id)}">✓ Got It (+10 XP)</button>
            </div>
          </div>
        `).join('');

        bodyEl.querySelectorAll('[data-rev-say]').forEach(b => {
          b.onclick = () => speakText(b.dataset.revSay);
        });
        bodyEl.querySelectorAll('[data-rev-done]').forEach(b => {
          b.onclick = () => {
            this.markDone(b.dataset.revDone);
            render();
          };
        });
      };

      render();
      overlay.classList.add('active');
      if (window.sounds?.playBubble) window.sounds.playBubble();
    }
  };
  window.SpeakQuestReviewEngine = ReviewEngine;

  // --------------------------------------------------------------------------
  // 2. DYNAMIC WEEKLY SPOKEN LEAGUE (UPDATES LIVE WITH USER XP)
  // --------------------------------------------------------------------------
  const LeagueEngine = {
    tiers: [
      { min: 0, label: '🥉 Bronze League', base: 40 },
      { min: 100, label: '🥈 Silver League', base: 140 },
      { min: 300, label: '🥇 Gold League', base: 340 },
      { min: 700, label: '💎 Sapphire League', base: 740 },
      { min: 1200, label: '👑 Diamond League', base: 1240 }
    ],
    refreshUI() {
      const badge = document.getElementById('leagueTierBadge');
      const listEl = document.getElementById('leagueStandingsList');
      if (!badge && !listEl) return;

      const userXp = parseInt(localStorage.getItem('sq_user_xp') || '0', 10);
      const userName = localStorage.getItem('sq_user_name') || 'SpeakQuest Learner';
      let tier = this.tiers[0];
      for (const t of this.tiers) {
        if (userXp >= t.min) tier = t;
      }
      if (badge) badge.textContent = tier.label;

      if (listEl) {
        const peers = [
          { name: 'Aarav S.', xp: tier.base + 85, me: false },
          { name: 'Elena M.', xp: tier.base + 45, me: false },
          { name: `${userName} (You)`, xp: userXp, me: true },
          { name: 'Rohan K.', xp: Math.max(0, tier.base - 15), me: false },
          { name: 'Sofia T.', xp: Math.max(0, tier.base - 35), me: false }
        ].sort((a, b) => b.xp - a.xp);

        listEl.innerHTML = peers.map((p, idx) => `
          <div class="sq-league-row ${p.me ? 'me' : ''}">
            <span>#${idx + 1} ${escapeHtml(p.name)}</span>
            <span>⭐ ${p.xp.toLocaleString()} XP</span>
          </div>
        `).join('');
      }
    }
  };
  window.SpeakQuestLeagueEngine = LeagueEngine;

  window.SpeakQuestReviewAndLeague = {
    refreshUI() {
      ReviewEngine.refreshUI();
      LeagueEngine.refreshUI();
    }
  };

  // --------------------------------------------------------------------------
  // 3. PORTABLE CROSS-DEVICE SYNC CODE (NO ACCOUNT WALL REQUIRED)
  // --------------------------------------------------------------------------
  const SyncEngine = {
    exportCode() {
      const sqKeys = ['sq_user_name', 'sq_user_avatar', 'sq_user_level', 'sq_user_goal', 'sq_daily_xp_goal', 'sq_user_xp', 'sq_user_gems', 'sq_user_streak', 'sq_xp_history', 'sq_activity_log', 'sq_vocab_mastered', 'sq_vocab_bookmarks', 'sq_course_bookmarks', 'sq_grammar_completed', 'sq_conv_completed', 'sq_course_modules_done', 'sq_review_queue'];
      const data = {};
      sqKeys.forEach(k => {
        const v = localStorage.getItem(k);
        if (v !== null) data[k] = v;
      });
      const json = JSON.stringify({ v: 1, d: data });
      const b64 = btoa(unescape(encodeURIComponent(json)));
      return 'SQ1:' + b64;
    },
    importCode(raw) {
      try {
        const txt = String(raw || '').trim();
        if (!txt.startsWith('SQ1:')) return { ok: false, error: 'Code must start with SQ1:' };
        const json = decodeURIComponent(escape(atob(txt.slice(4))));
        const parsed = JSON.parse(json);
        if (!parsed || typeof parsed.d !== 'object') return { ok: false, error: 'Invalid sync payload' };
        Object.entries(parsed.d).forEach(([k, v]) => {
          if (k.startsWith('sq_') && typeof v === 'string') {
            localStorage.setItem(k, v);
          }
        });
        localStorage.setItem('funlingo_has_onboarded', 'true');
        if (typeof window.syncProfileIdentityUI === 'function') window.syncProfileIdentityUI();
        if (typeof window.syncHomeGoalAndStreak === 'function') window.syncHomeGoalAndStreak();
        if (typeof window.syncProgressAnalytics === 'function') window.syncProgressAnalytics();
        if (typeof window.refreshMultiLevelLessons === 'function') window.refreshMultiLevelLessons();
        if (typeof window.refreshStep3Courses === 'function') window.refreshStep3Courses();
        ReviewEngine.refreshUI();
        LeagueEngine.refreshUI();
        return { ok: true };
      } catch (e) {
        return { ok: false, error: 'Invalid or corrupted sync code' };
      }
    }
  };
  window.SpeakQuestSyncEngine = SyncEngine;

  // --------------------------------------------------------------------------
  // 4. ADAPTIVE AI CONVERSATION ROLEPLAY TUTOR
  // --------------------------------------------------------------------------
  const SCENARIOS = {
    cafe: {
      title: 'Café Ordering',
      openers: {
        beginner: 'Hi there! Welcome to SpeakQuest Café. What would you like to drink today?',
        intermediate: 'Good morning! Welcome in. Would you like our house espresso or something iced today?',
        advanced: 'Good morning! We just pulled a fresh single-origin roast. What can I craft for you today?'
      },
      followups: [
        'Great choice! Would you prefer regular milk, oat milk, or black?',
        'Got it! Would you like anything to eat with that, like a warm muffin or croissant?',
        'Perfect—your order will be ready at the counter in two minutes. Will you be paying by card or cash?',
        'Awesome chatting with you! Have a wonderful rest of your day!'
      ]
    },
    airport: {
      title: 'Airport Check-In',
      openers: {
        beginner: 'Hello! Welcome to the check-in desk. Where are you flying today?',
        intermediate: 'Good afternoon! May I see your passport and booking confirmation, please?',
        advanced: 'Good afternoon! Let us get your luggage checked right through. Do you prefer a window or aisle seat?'
      },
      followups: [
        'Thank you! Are you checking in any heavy suitcases today, or just carry-on?',
        'Everything looks great. Gate twelve starts boarding in thirty minutes—do you need directions to security?',
        'Here is your boarding pass! Have a smooth and pleasant flight!'
      ]
    },
    interview: {
      title: 'Job Interview',
      openers: {
        beginner: 'Thanks for coming today! Could you tell me your name and what work you enjoy?',
        intermediate: 'Thanks for joining us! Can you tell me a little about your background and strengths?',
        advanced: 'Great to meet you! Walk me through a challenging project you led and what impact it achieved.'
      },
      followups: [
        'That sounds very promising! What motivates you most when working with a team?',
        'Good answer! How do you usually handle tight deadlines when priorities shift?',
        'Thank you for sharing—you expressed yourself clearly! Do you have any questions for our team?'
      ]
    },
    directions: {
      title: 'Street Directions',
      openers: {
        beginner: 'Hi! You look like you are searching for a place. Where do you want to go?',
        intermediate: 'Excuse me—are you trying to find the metro station or the city museum nearby?',
        advanced: 'Hello! Looking for somewhere in the neighborhood? I would be happy to point you in the right direction.'
      },
      followups: [
        'Easy! Walk straight for two blocks, then turn left at the traffic signal. Does that sound clear?',
        'You will see the big glass entrance right next to a coffee shop. Do you need to catch a specific bus?',
        'You are very welcome! Enjoy exploring the city!'
      ]
    },
    free: {
      title: 'Open Conversation',
      openers: {
        beginner: 'Hello friend! How has your day been so far? Tell me one thing you did today.',
        intermediate: 'Hey! Let us chat naturally in English. What topic or hobby are you excited about lately?',
        advanced: 'Welcome to Open Fluency Talk! What is an interesting idea, book, or goal on your mind this week?'
      },
      followups: [
        'That is really interesting! Why do you enjoy that, or how did you get started?',
        'I like how you explained that! What would you like to achieve next with your English?',
        'Great conversational flow—keep practicing every day and watch your confidence soar!'
      ]
    }
  };

  function evaluateReplyCoach(userText) {
    const clean = String(userText || '').trim();
    const words = clean.split(/\s+/).filter(Boolean);
    const tips = [];
    if (words.length <= 2) {
      tips.push('Try expanding into a full sentence (5+ words) for stronger speaking flow.');
    }
    if (/\bi\s+wants\b/i.test(clean) || /\bi\s+want\b/i.test(clean)) {
      tips.push('Polite upgrade: Try "I would like..." or "Could I get..." instead of "I want".');
    }
    if (/\byesterday\b/i.test(clean) && /\bgo\b/i.test(clean)) {
      tips.push('Tense tip: With "yesterday", use the past tense "went" instead of "go".');
    }
    if (!tips.length) {
      tips.push(`Nice natural phrasing! (${words.length} words • Clear & polite response)`);
    }
    return tips[0];
  }

  const RoleplayEngine = {
    scenario: 'cafe',
    turn: 0,
    messages: [],
    isListening: false,
    open(defaultScenario) {
      const modal = document.getElementById('sqRoleplayModal');
      if (!modal) return;
      if (defaultScenario && SCENARIOS[defaultScenario]) {
        this.scenario = defaultScenario;
      }
      const sel = document.getElementById('rpScenarioSelect');
      if (sel) sel.value = this.scenario;

      const lvl = localStorage.getItem('sq_user_level') || 'beginner';
      const lvlChip = document.getElementById('rpLevelBadge');
      if (lvlChip) lvlChip.textContent = lvl;

      const hasCloudKey = !!(localStorage.getItem('sq_ai_api_key') || '').trim();
      const modeBadge = document.getElementById('rpEngineModeBadge');
      if (modeBadge) modeBadge.textContent = hasCloudKey ? 'Live Cloud AI + Offline Fallback' : 'Offline Smart Roleplay Coach';

      this.resetConversation();
      modal.classList.add('active');
      if (window.sounds?.playBubble) window.sounds.playBubble();
    },
    close() {
      const modal = document.getElementById('sqRoleplayModal');
      if (modal) modal.classList.remove('active');
      if (window.SpeakQuestSpeechEngine) window.SpeakQuestSpeechEngine.stop();
      this.isListening = false;
      const micBtn = document.getElementById('rpMicBtn');
      if (micBtn) micBtn.classList.remove('listening');
    },
    resetConversation() {
      this.turn = 0;
      const lvl = localStorage.getItem('sq_user_level') || 'beginner';
      const sc = SCENARIOS[this.scenario] || SCENARIOS.cafe;
      const opener = sc.openers[lvl] || sc.openers.beginner;
      this.messages = [{ role: 'coach', text: opener }];
      const tipStrip = document.getElementById('rpCoachTipStrip');
      if (tipStrip) tipStrip.style.display = 'none';
      this.renderMessages();
      speakText(opener);
    },
    renderMessages() {
      const log = document.getElementById('rpChatLog');
      if (!log) return;
      log.innerHTML = this.messages.map(m => `
        <div class="sq-rp-msg ${m.role === 'user' ? 'user' : 'coach'}" ${m.role === 'coach' ? `data-rp-say="${escapeHtml(m.text)}" title="Tap to listen"` : ''}>
          ${escapeHtml(m.text)}
        </div>
      `).join('');
      log.querySelectorAll('[data-rp-say]').forEach(el => {
        el.onclick = () => speakText(el.dataset.rpSay);
      });
      log.scrollTop = log.scrollHeight;
    },
    async handleUserReply(text) {
      const clean = String(text || '').trim();
      if (!clean) return;
      if (window.SpeakQuestAuthEngine && window.SpeakQuestAuthEngine.isGuestTrial()) {
        const used = parseInt(localStorage.getItem('sq_guest_rp_turns') || '0', 10) || 0;
        if (used >= 2) {
          this.close();
          window.SpeakQuestAuthEngine.promptUpgrade('Guest preview includes 2 AI Roleplay replies. Create a free account for unlimited coaching!');
          return;
        }
        try { localStorage.setItem('sq_guest_rp_turns', String(used + 1)); } catch (e) {}
      }
      this.messages.push({ role: 'user', text: clean });
      this.renderMessages();
      addXpDirect(10);

      const tip = evaluateReplyCoach(clean);
      const tipStrip = document.getElementById('rpCoachTipStrip');
      if (tipStrip) {
        tipStrip.style.display = 'block';
        tipStrip.textContent = `💡 Coach Tip: ${tip}`;
      }

      const apiKey = (localStorage.getItem('sq_ai_api_key') || '').trim();
      const endpoint = (localStorage.getItem('sq_ai_endpoint') || 'https://api.openai.com/v1/chat/completions').trim();
      let reply = null;

      if (apiKey && navigator.onLine) {
        try {
          const lvl = localStorage.getItem('sq_user_level') || 'beginner';
          const sc = SCENARIOS[this.scenario] || SCENARIOS.cafe;
          const resp = await fetch(endpoint, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json', 'Authorization': `Bearer ${apiKey}` },
            body: JSON.stringify({
              model: localStorage.getItem('sq_ai_model') || 'gpt-4o-mini',
              max_tokens: 90,
              messages: [
                { role: 'system', content: `You are a warm English roleplay partner in scenario "${sc.title}" for a ${lvl} learner. Reply naturally in 1-2 short sentences.` },
                ...this.messages.slice(-6).map(m => ({ role: m.role === 'coach' ? 'assistant' : 'user', content: m.text }))
              ]
            })
          });
          if (resp.ok) {
            const json = await resp.json();
            reply = json?.choices?.[0]?.message?.content?.trim() || null;
          }
        } catch (e) {}
      }

      if (!reply) {
        const sc = SCENARIOS[this.scenario] || SCENARIOS.cafe;
        reply = sc.followups[this.turn % sc.followups.length];
        this.turn++;
      }

      this.messages.push({ role: 'coach', text: reply });
      this.renderMessages();
      speakText(reply);
    }
  };
  window.SpeakQuestRoleplayEngine = RoleplayEngine;

  // Wire all new UI buttons cleanly on DOM ready
  function wireCoachUI() {
    ReviewEngine.refreshUI();
    LeagueEngine.refreshUI();

    const vocabRevBtn = document.getElementById('vocabOpenReviewBtn');
    if (vocabRevBtn) vocabRevBtn.onclick = () => ReviewEngine.openSheet();

    const progRevBtn = document.getElementById('progressStartReviewBtn');
    if (progRevBtn) progRevBtn.onclick = () => ReviewEngine.openSheet();

    const rpSpeakBtn = document.getElementById('openRoleplayFromSpeakBtn');
    if (rpSpeakBtn) rpSpeakBtn.onclick = () => RoleplayEngine.open('free');

    const rpConvBtn = document.getElementById('openRoleplayFromConvBtn');
    if (rpConvBtn) {
      rpConvBtn.onclick = () => {
        const activeCat = document.querySelector('.scenario-filter-pill.active')?.dataset.cat || 'cafe';
        const map = { travel: 'airport', shopping: 'cafe', work: 'interview', daily: 'directions' };
        RoleplayEngine.open(map[activeCat] || 'cafe');
      };
    }

    const rpClose = document.getElementById('sqRoleplayCloseBtn');
    if (rpClose) rpClose.onclick = () => RoleplayEngine.close();

    const rpModal = document.getElementById('sqRoleplayModal');
    if (rpModal) {
      rpModal.onclick = (e) => {
        if (e.target === rpModal) RoleplayEngine.close();
      };
    }

    const rpSel = document.getElementById('rpScenarioSelect');
    if (rpSel) {
      rpSel.onchange = () => {
        RoleplayEngine.scenario = rpSel.value;
        RoleplayEngine.resetConversation();
      };
    }

    const rpInput = document.getElementById('rpTextInput');
    const rpSend = document.getElementById('rpSendBtn');
    const submitInput = () => {
      if (!rpInput) return;
      const val = rpInput.value.trim();
      if (!val) return;
      rpInput.value = '';
      RoleplayEngine.handleUserReply(val);
    };
    if (rpSend) rpSend.onclick = submitInput;
    if (rpInput) {
      rpInput.onkeydown = (e) => {
        if (e.key === 'Enter') { e.preventDefault(); submitInput(); }
      };
    }

    const rpMic = document.getElementById('rpMicBtn');
    if (rpMic) {
      rpMic.onclick = () => {
        if (!window.SpeakQuestSpeechEngine) return;
        RoleplayEngine.isListening = !RoleplayEngine.isListening;
        rpMic.classList.toggle('listening', RoleplayEngine.isListening);
        if (!RoleplayEngine.isListening) {
          window.SpeakQuestSpeechEngine.stop();
          return;
        }
        window.SpeakQuestSpeechEngine.capture('Hello how are you doing today', {
          onInterim: (txt) => { if (rpInput) rpInput.value = txt; },
          onResult: (res) => {
            RoleplayEngine.isListening = false;
            rpMic.classList.remove('listening');
            if (res && res.spokenText) RoleplayEngine.handleUserReply(res.spokenText);
          },
          onFallback: () => {
            RoleplayEngine.isListening = false;
            rpMic.classList.remove('listening');
            if (typeof showToast === 'function') showToast('Type your reply or tap Mic again', '🎤');
          }
        });
      };
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', wireCoachUI);
  } else {
    setTimeout(wireCoachUI, 300);
  }
})();
