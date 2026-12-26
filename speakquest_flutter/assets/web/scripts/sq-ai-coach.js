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
  const REVIEW_SPACED_KEY = 'sq_review_spaced_schedule';
  const ReviewEngine = {
    getAll() {
      this.resurfaceDueItems();
      const list = getJson(REVIEW_KEY, []);
      return Array.isArray(list) ? list : [];
    },
    resurfaceDueItems() {
      const spaced = getJson(REVIEW_SPACED_KEY, []);
      if (!Array.isArray(spaced) || !spaced.length) return;
      const now = Date.now();
      const stillScheduled = [];
      let active = getJson(REVIEW_KEY, []);
      if (!Array.isArray(active)) active = [];
      let changed = false;
      spaced.forEach(item => {
        if (item && item.nextReviewAt && item.nextReviewAt <= now) {
          if (!active.some(x => x.id === item.id)) {
            active.unshift({ ...item, dueNow: true, updatedAt: now });
          }
          changed = true;
        } else if (item) {
          stillScheduled.push(item);
        }
      });
      if (changed) {
        setJson(REVIEW_SPACED_KEY, stillScheduled);
        setJson(REVIEW_KEY, active.slice(0, 40));
      }
    },
    getScheduledCount() {
      const spaced = getJson(REVIEW_SPACED_KEY, []);
      return Array.isArray(spaced) ? spaced.length : 0;
    },
    enqueue(item) {
      if (!item || !item.id || !item.title) return;
      const list = this.getAll();
      const existing = list.find(x => x.id === item.id);
      if (existing) {
        existing.mistakes = (existing.mistakes || 1) + 1;
        existing.intervalDays = 1;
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
          reps: 0,
          intervalDays: 1,
          updatedAt: Date.now()
        });
      }
      setJson(REVIEW_KEY, list.slice(0, 40));
      this.refreshUI();
    },
    markDone(id) {
      const all = this.getAll();
      const target = all.find(x => x.id === id);
      const next = all.filter(x => x.id !== id);
      setJson(REVIEW_KEY, next);
      if (target) {
        const nextReps = (target.reps || 0) + 1;
        const nextInterval = nextReps === 1 ? 1 : (nextReps === 2 ? 3 : 7);
        const spaced = getJson(REVIEW_SPACED_KEY, []);
        const filteredSpaced = (Array.isArray(spaced) ? spaced : []).filter(x => x.id !== id);
        filteredSpaced.push({
          ...target,
          reps: nextReps,
          intervalDays: nextInterval,
          nextReviewAt: Date.now() + nextInterval * 86400000
        });
        setJson(REVIEW_SPACED_KEY, filteredSpaced.slice(-40));
      }
      addXpDirect(10);
      if (window.sounds?.playCorrect) window.sounds.playCorrect();
      if (typeof showToast === 'function') showToast('Weak item mastered! Scheduled for spaced review (+10 XP)', '🎉');
      this.refreshUI();
      if (typeof window.syncProgressAnalytics === 'function') window.syncProgressAnalytics();
    },
    refreshUI() {
      const list = this.getAll();
      const scheduled = this.getScheduledCount();
      const badge = document.getElementById('vocabReviewBadgeCount');
      const summary = document.getElementById('progressReviewSummaryText');
      const dueBadge = document.getElementById('progressDueBadge');
      if (badge) badge.textContent = String(list.length);
      if (dueBadge) dueBadge.textContent = `${list.length} Due • ${scheduled} Memory`;
      if (summary) {
        summary.textContent = list.length === 0
          ? (scheduled > 0 ? `All caught up! ${scheduled} word${scheduled > 1 ? 's' : ''} scheduled in spaced memory.` : 'All caught up! Missed words & grammar items appear here automatically.')
          : `${list.length} item${list.length === 1 ? '' : 's'} due now for targeted review`;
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
      const sqKeys = [
        'sq_user_name', 'sq_user_handle', 'sq_user_bio', 'sq_user_avatar', 'sq_user_level',
        'sq_user_goal', 'sq_native_lang', 'sq_target_focus', 'sq_target_langs',
        'sq_daily_xp_goal', 'sq_user_xp', 'sq_user_gems', 'sq_user_streak',
        'sq_streak_days_map', 'sq_xp_history', 'sq_activity_log', 'sq_vocab_mastered',
        'sq_vocab_bookmarks', 'sq_course_bookmarks', 'sq_grammar_completed', 'sq_conv_completed',
        'sq_course_modules_done', 'sq_review_queue', 'sq_review_spaced_schedule',
        'sq_listen_clips_done', 'sq_daily_quest_steps', 'sq_video_notes',
        'sq_purchases', 'sq_pro_tier', 'sq_theme'
      ];
      const data = {};
      sqKeys.forEach(k => {
        const v = localStorage.getItem(k);
        if (v !== null) data[k] = v;
      });
      const json = JSON.stringify({ v: 1, d: data });
      const b64 = btoa(unescape(encodeURIComponent(json)));
      return 'SQ1:' + b64;
    },
    async pushToCloud(cloudUrl, apiKey, syncId) {
      const base = String(cloudUrl || '').trim().replace(/\/+$/, '');
      const key = String(apiKey || '').trim();
      const id = String(syncId || '').trim().toLowerCase();
      if (!base || !key || !id) return { ok: false, error: 'Enter Cloud URL, API Key & Sync Handle.' };
      const code = this.exportCode();
      try {
        const res = await fetch(`${base}/rest/v1/speakquest_sync?on_conflict=sync_id`, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            apikey: key,
            Authorization: `Bearer ${key}`,
            Prefer: 'resolution=merge-duplicates'
          },
          body: JSON.stringify({ sync_id: id, payload: code, updated_at: new Date().toISOString() })
        });
        if (!res.ok) return { ok: false, error: `Cloud server returned ${res.status}` };
        try { localStorage.setItem('sq_cloud_last_sync', new Date().toISOString()); } catch (e) {}
        return { ok: true };
      } catch (err) {
        return { ok: false, error: 'Network error reaching cloud endpoint.' };
      }
    },
    async pullFromCloud(cloudUrl, apiKey, syncId) {
      const base = String(cloudUrl || '').trim().replace(/\/+$/, '');
      const key = String(apiKey || '').trim();
      const id = String(syncId || '').trim().toLowerCase();
      if (!base || !key || !id) return { ok: false, error: 'Enter Cloud URL, API Key & Sync Handle.' };
      try {
        const res = await fetch(`${base}/rest/v1/speakquest_sync?sync_id=eq.${encodeURIComponent(id)}&select=payload`, {
          headers: { apikey: key, Authorization: `Bearer ${key}` }
        });
        if (!res.ok) return { ok: false, error: `Cloud server returned ${res.status}` };
        const rows = await res.json();
        if (!Array.isArray(rows) || !rows[0] || !rows[0].payload) {
          return { ok: false, error: 'No cloud backup found for this Sync Handle.' };
        }
        return this.importCode(rows[0].payload);
      } catch (err) {
        return { ok: false, error: 'Network error reaching cloud endpoint.' };
      }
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
      title: 'Tea Stall & Café',
      openers: {
        beginner: 'Namaste! Welcome in. Would you like hot masala tea, coffee, or a quick snack today?',
        intermediate: 'Good morning! What can I get for you—less-sugar tea, black coffee, or something packed to go?',
        advanced: 'Good morning! We just made fresh ginger tea and hot samosas. Would you like it here or packed to take away?'
      },
      followups: [
        'Got it! Would you prefer less sugar, normal sweetness, or sugar on the side?',
        'Sure thing! Would you like to eat here or should I pack it nicely as a takeaway parcel?',
        'Your order is ready—you can scan our UPI QR code on the desk or pay cash. Will you need a small carry bag?',
        'Thank you so much! Enjoy your tea and have a wonderful rest of your day!'
      ]
    },
    delivery: {
      title: 'Delivery Rider Call',
      openers: {
        beginner: 'Hello! I am outside the petrol pump with your food parcel. Which gate is your building?',
        intermediate: 'Hi! I am calling from your delivery app near Sector Twelve—how do I reach your apartment gate cleanly?',
        advanced: 'Good afternoon! I have arrived at your street with two parcels, one requiring your 4-digit PIN. Where should I park?'
      },
      followups: [
        'Okay, I see the green gate right beside the chemist shop! Should I bring it to your door or hand it to the guard?',
        'Got it! Could you please read out your 4-digit delivery PIN slowly so I can close the order?',
        'Verified! Thank you for guiding me clearly—your parcel is delivered. Have a great day!'
      ]
    },
    bank: {
      title: 'Bank & UPI Counter',
      openers: {
        beginner: 'Good morning! How can I help you at Counter Three today—passbook update, cash, or UPI help?',
        intermediate: 'Hello! Welcome to the customer help desk. Are you here for a KYC update or a failed UPI transaction?',
        advanced: 'Good morning! Please share your request clearly—was your account debited for a failed payment, or do you need a formal letter?'
      },
      followups: [
        'Sure, I can check that immediately. Do you have your registered phone number and one valid ID card with you?',
        'Let me verify the transaction reference number—usually failed UPI debits reverse automatically within 48 hours. Would you like a printed complaint slip?',
        'All set! Here is your acknowledgement slip—please keep this reference number safe until the refund reflects.'
      ]
    },
    clinic: {
      title: 'Clinic & Medical Store',
      openers: {
        beginner: 'Hello! Have a seat. How are you feeling today, and since when did the trouble start?',
        intermediate: 'Good morning! Please tell me your main symptoms—fever, cold, body ache, or stomach upset—and since which day?',
        advanced: 'Good afternoon! Walk me through what you have noticed over the last few days, and mention if you have any allergies.'
      },
      followups: [
        'Thank you for explaining clearly! Have you already taken any medicine for this since yesterday?',
        'I will write two simple tablets for three days. Remember to take the fever pill only after meals, never on an empty stomach—okay?',
        'Take plenty of warm water and rest for two days. Come back for a quick follow-up if fever stays past Friday!'
      ]
    },
    market: {
      title: 'Market & Exchange',
      openers: {
        beginner: 'Welcome! Are you looking for fresh shirts, school bags, or daily groceries today?',
        intermediate: 'Hello! Looking to buy something fresh or exchange an item you bought earlier?',
        advanced: 'Good afternoon! Let me know your size or budget—I will show you our best cotton collection or help check your receipt.'
      },
      followups: [
        'This pure cotton piece is very durable for summer. What size or color would suit you best?',
        'If you already bought this yesterday with the original bill, we can gladly swap sizes for you right here! Do you have the bill?',
        'Here is your fresh bag and updated receipt—thank you for shopping with us calmly!'
      ]
    },
    airport: {
      title: 'Train & Airport Check-In',
      openers: {
        beginner: 'Hello! Welcome to the travel desk. May I see your ticket and ID card please?',
        intermediate: 'Good afternoon! May I check your ID proof and booking code? Do you prefer a window or aisle seat?',
        advanced: 'Good afternoon! Let us get your luggage weighed and checked right through. Are you connecting to another route today?'
      },
      followups: [
        'Thank you! Are you carrying one main suitcase plus a small handbag today?',
        'Everything is verified. Platform or Gate twelve starts boarding in thirty minutes—do you know the way from here?',
        'Here is your pass! Wishing you a safe, smooth, and comfortable journey!'
      ]
    },
    interview: {
      title: 'First Job / HR Interview',
      openers: {
        beginner: 'Welcome! Thanks for coming in today. Could you tell me your name, education, and why you want this job?',
        intermediate: 'Thanks for joining us! Please tell me briefly about your background, skills, and what keeps you reliable.',
        advanced: 'Great to meet you! Walk me through a busy day you handled well in school, work, or family business.'
      },
      followups: [
        'That sounds very genuine! What strengths make customers or teammates trust you easily?',
        'Good answer! If a customer is upset about a delayed delivery or wrong bill, how would you speak with them calmly?',
        'Thank you—you spoke clearly and politely without rushing! Do you have any questions about shift hours or training?'
      ]
    },
    directions: {
      title: 'Auto & Metro Directions',
      openers: {
        beginner: 'Hi! Need help finding a metro gate, bus stand, or clinic nearby? Where do you want to go?',
        intermediate: 'Excuse me—are you looking for the metro station or the main railway stop nearby?',
        advanced: 'Hello! Looking for an address around Sector Twelve? Tell me the landmark on your message and I will guide you cleanly.'
      },
      followups: [
        'Easy! Walk straight past the chemist shop for two minutes, then turn left right after the petrol pump. Does that make sense?',
        'You will see the big blue metro board right above the footbridge—an auto usually takes 30 rupees from here too!',
        'You are very welcome! Safe travels today!'
      ]
    },
    free: {
      title: 'Open Daily Talk',
      openers: {
        beginner: 'Hello friend! How has your day been so far? Tell me one thing you did this morning.',
        intermediate: 'Hey! Let us chat in relaxed everyday English. What busy errand or hobby is on your plan this week?',
        advanced: 'Welcome to Open Daily Talk! Share anything on your mind—work, family plans, travel, or an everyday challenge.'
      },
      followups: [
        'That sounds relatable! How did that go, or what do you enjoy most about it?',
        'I like how clearly you explained that in full sentences! What would you like to feel more confident speaking about next?',
        'Great conversational flow—ten minutes of speaking like this every day builds real fluency fast!'
      ]
    }
  };

  const SUGGESTED_REPLIES = {
    cafe: [
      'Hi! May I have a cappuccino with less sugar, please?',
      'Yes, could you please pack two croissants to take away?',
      'Sure, I will pay by UPI. Could I have the bill?'
    ],
    interview: [
      'Thank you for the opportunity. I am a dedicated learner with strong teamwork skills.',
      'In my previous work, I handled customer queries and met daily deadlines on time.',
      'Yes, when can I expect an update on the next round?'
    ],
    doctor: [
      'Good morning, Doctor. I have had a mild fever and sore throat since yesterday.',
      'Thank you. Should I take this medicine after breakfast or dinner?',
      'Got it, I will rest well and drink warm water.'
    ],
    airport: [
      'Hello, here is my passport and booking confirmation. Is my flight on time?',
      'Yes, I am checking in one suitcase and carrying a small backpack.',
      'Thank you! Could you tell me which direction Gate 12 is?'
    ],
    directions: [
      'Excuse me, could you tell me the quickest way to the metro station?',
      'Got it—go straight past the pharmacy and turn left. Thank you!',
      'About how many minutes does it take on foot?'
    ],
    free: [
      'This morning I had tea, reviewed my schedule, and practiced English for 10 minutes.',
      'I enjoy learning practical phrases that help me speak smoothly at work and shops.',
      'I want to sound more natural when asking polite questions on the phone.'
    ]
  };

  function buildContextualReply(scenarioId, userText, turn) {
    const clean = String(userText || '').trim().toLowerCase();
    const sc = SCENARIOS[scenarioId] || SCENARIOS.cafe;
    if (scenarioId === 'cafe') {
      if (/\b(coffee|tea|latte|cappuccino|chai|mocha)\b/.test(clean)) return 'Great choice! Would you like it hot or iced, and should I add sugar?';
      if (/\b(bill|pay|upi|card|cash|total)\b/.test(clean)) return 'Of course—your total comes to ₹180. You can scan the UPI QR code right here.';
    } else if (scenarioId === 'interview') {
      if (/\b(experience|project|skill|worked|graduate|college)\b/.test(clean)) return 'That sounds solid! Tell me about one situation where you solved a problem under pressure.';
      if (/\b(salary|joining|notice|location|role)\b/.test(clean)) return 'Very clear question. Our team offers flexible onboarding and mentorship in the first month.';
    } else if (scenarioId === 'doctor') {
      if (/\b(fever|cold|cough|pain|headache|throat|stomach)\b/.test(clean)) return 'I see—have you checked your temperature, and how long have you had these symptoms?';
      if (/\b(medicine|tablet|dose|after food|water)\b/.test(clean)) return 'Take one tablet twice a day after meals for three days, and stay well hydrated.';
    } else if (scenarioId === 'airport') {
      if (/\b(window|aisle|seat|bag|luggage|suitcase)\b/.test(clean)) return 'Done! I have reserved an aisle seat near the front and tagged your bag through to your destination.';
      if (/\b(gate|boarding|delay|time)\b/.test(clean)) return 'Your flight is right on schedule—boarding begins at Gate 12 in 35 minutes.';
    } else if (scenarioId === 'directions') {
      if (/\b(metro|station|bus|auto|far|minutes)\b/.test(clean)) return 'It is roughly a 6-minute walk straight ahead—turn left at the traffic signal and you will spot the sign.';
    }
    return sc.followups[turn % sc.followups.length];
  }

  function evaluateReplyCoach(userText) {
    const clean = String(userText || '').trim();
    const words = clean.split(/\s+/).filter(Boolean);
    const tips = [];
    let slipFix = null;
    if (words.length <= 2) {
      tips.push('Try expanding into a short full sentence (5+ words) for stronger speaking flow.');
    }
    if (/^\s*myself\b/i.test(clean) || /\bmyself\s+[a-z]{2,}/i.test(clean)) {
      slipFix = { id: 'rp_myself', answer: 'I am [Name]', exp: 'Use "I am [Name]" instead of "Myself [Name]".' };
      tips.push('Everyday fix: Say "I am [Name]" instead of "Myself [Name]".');
    }
    if (/\brevert\s+back\b/i.test(clean)) {
      slipFix = { id: 'rp_revert', answer: 'Please reply soon', exp: 'Use "reply" or "get back to me" instead of redundant "revert back".' };
      tips.push('Everyday fix: Say "reply" or "get back to me" instead of "revert back".');
    }
    if (/\bgood\s+name\b/i.test(clean)) {
      slipFix = { id: 'rp_goodname', answer: 'May I ask your name?', exp: 'Say "May I ask your name?" instead of "What is your good name?".' };
      tips.push('Polite phrasing: Ask "May I ask your name?" instead of "What is your good name?".');
    }
    if (/\bdiscuss\s+about\b/i.test(clean)) {
      slipFix = { id: 'rp_discuss', answer: 'Let us discuss the plan', exp: 'Drop "about" after "discuss".' };
      tips.push('Grammar tip: Drop "about" after discuss — say "discuss the plan".');
    }
    if (/\bi\s+am\s+having\s+(a\s+)?(cold|fever|headache|cough|tension)\b/i.test(clean)) {
      slipFix = { id: 'rp_having', answer: 'I have a fever / cold', exp: 'Say "I have a fever" instead of "I am having fever".' };
      tips.push('Natural phrasing: Say "I have a cold/fever" (avoid "I am having...").');
    }
    if (/\bpassed\s+out\b/i.test(clean) && /\b(college|school|20\d{2}|degree|year)\b/i.test(clean)) {
      slipFix = { id: 'rp_passedout', answer: 'I graduated in 2024', exp: '"Passed out" means fainted; use "graduated" for education.' };
      tips.push('Interview tip: Say "graduated" or "completed my degree" instead of "passed out" (which means fainted!).');
    }
    if (/\bdid\s+(not\s+)?went\b/i.test(clean)) {
      slipFix = { id: 'rp_didwent', answer: 'I did not go', exp: 'Always use the base verb after "did" (did not go).' };
      tips.push('Grammar fix: Use base verb after "did" — say "did not go" instead of "did not went".');
    }
    if (/\bi\s+wants\b/i.test(clean) || /\bi\s+want\b/i.test(clean)) {
      tips.push('Polite upgrade: Try "I would like..." or "Could I get..." instead of "I want".');
    }
    if (/\byesterday\b/i.test(clean) && /\bgo\b/i.test(clean)) {
      slipFix = { id: 'rp_yestgo', answer: 'I went there yesterday', exp: 'Use past tense "went" with "yesterday".' };
      tips.push('Tense tip: With "yesterday", use the past tense "went" instead of "go".');
    }
    if (slipFix && window.SpeakQuestReviewEngine?.enqueue) {
      window.SpeakQuestReviewEngine.enqueue({
        id: slipFix.id,
        type: 'roleplay-grammar',
        title: `Roleplay slip: "${clean}"`,
        answer: slipFix.answer,
        explain: slipFix.exp
      });
    }
    if (!tips.length) {
      tips.push(`Nice natural phrasing! (${words.length} words • Clear & relatable English)`);
    }
    return tips[0];
  }

  function getScenarioData(id) {
    const proMap = (window.SpeakQuestProScenarios && window.SpeakQuestProScenarios.SCENARIOS) || {};
    return proMap[id] || SCENARIOS[id] || SCENARIOS.cafe;
  }

  const RoleplayEngine = {
    scenario: 'cafe',
    turn: 0,
    messages: [],
    isListening: false,
    open(defaultScenario) {
      const modal = document.getElementById('sqRoleplayModal');
      if (!modal) return;
      if (defaultScenario && (SCENARIOS[defaultScenario] || window.SpeakQuestProScenarios?.SCENARIOS?.[defaultScenario])) {
        this.scenario = defaultScenario;
      }
      const sel = document.getElementById('rpScenarioSelect');
      if (sel) sel.value = this.scenario;

      const lvl = localStorage.getItem('sq_user_level') || 'beginner';
      const lvlChip = document.getElementById('rpLevelBadge');
      if (lvlChip) lvlChip.textContent = lvl;

      const hasCloudKey = !!(localStorage.getItem('sq_ai_api_key') || '').trim();
      const modeBadge = document.getElementById('rpEngineModeBadge');
      if (modeBadge) {
        const langNow = localStorage.getItem('sq_native_lang') || 'English';
        modeBadge.textContent = hasCloudKey ? 'Live Cloud AI + Native Coach' : `Smart Voice Tutor (${langNow})`;
      }
      if (window.SpeakQuestCloudSync?.getConfig && modeBadge) {
        window.SpeakQuestCloudSync.getConfig().then(cfg => {
          if (cfg?.aiConfigured) modeBadge.textContent = '✨ Unlimited Live AI Voice Tutor';
        }).catch(() => {});
      }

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
      const sc = getScenarioData(this.scenario);
      const opener = sc.openers[lvl] || sc.openers.beginner;
      this.messages = [{ role: 'coach', text: opener }];
      const tipStrip = document.getElementById('rpCoachTipStrip');
      if (tipStrip) tipStrip.style.display = 'none';
      const natStrip = document.getElementById('rpNativeTipStrip');
      if (natStrip) natStrip.style.display = 'none';
      const bandCard = document.getElementById('rpIeltsBandCard');
      if (bandCard) bandCard.style.display = 'none';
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

      const natStrip = document.getElementById('rpNativeTipStrip');
      const bandCard = document.getElementById('rpIeltsBandCard');
      const proMod = window.SpeakQuestProScenarios;
      const sc = getScenarioData(this.scenario);
      const lvl = localStorage.getItem('sq_user_level') || 'beginner';

      let reply = null;
      let nativeExplain = '';
      let correction = '';
      let ieltsScores = null;

      // 1. Optional BYO API Key (if user configured one)
      const apiKey = (localStorage.getItem('sq_ai_api_key') || '').trim();
      const endpoint = (localStorage.getItem('sq_ai_endpoint') || 'https://api.openai.com/v1/chat/completions').trim();
      if (apiKey && navigator.onLine) {
        try {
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

      // 2. Managed Vercel /api/ai-tutor + Native-Language Explainer + Exam Simulator
      if (proMod?.TutorClient) {
        const res = await proMod.TutorClient.requestReply({
          scenario: this.scenario,
          scenarioTitle: sc.title,
          level: lvl,
          history: this.messages.slice(-8),
          userText: clean,
          turn: this.turn
        });
        if (!reply && res.reply) reply = res.reply;
        if (res.tip && tipStrip) tipStrip.textContent = `💡 Coach Tip: ${res.tip}`;
        correction = res.correction || '';
        nativeExplain = res.nativeExplanation || '';
        ieltsScores = res.ieltsScores || null;
        if (res.source === 'live-server') {
          const modeBadge = document.getElementById('rpEngineModeBadge');
          if (modeBadge) modeBadge.textContent = '✨ Live AI Voice Tutor';
        }
      }

      if (!reply) {
        if (proMod?.SCENARIOS?.[this.scenario]) {
          reply = proMod.SCENARIOS[this.scenario].followups[this.turn % proMod.SCENARIOS[this.scenario].followups.length];
        } else {
          reply = buildContextualReply(this.scenario, clean, this.turn);
        }
      }
      this.turn++;

      if (natStrip) {
        const uiLang = localStorage.getItem('sq_native_lang') || 'English';
        const parts = [];
        if (correction) parts.push(`✨ Better phrasing: "${correction}"`);
        if (nativeExplain) parts.push(`🌐 ${uiLang}: ${nativeExplain}`);
        if (parts.length) {
          natStrip.style.display = 'block';
          natStrip.innerHTML = parts.map(p => `<div>${escapeHtml(p)}</div>`).join('');
        } else {
          natStrip.style.display = 'none';
        }
      }

      if (bandCard) {
        if (ieltsScores) {
          bandCard.style.display = 'block';
          bandCard.innerHTML = `
            <div class="sq-rp-ielts-top">
              <span>🎓 Live Interview / IELTS Estimate</span>
              <span>Band ${ieltsScores.overall}</span>
            </div>
            <div class="sq-rp-ielts-grid">
              <div><strong>${ieltsScores.fluency}</strong>Fluency</div>
              <div><strong>${ieltsScores.lexical}</strong>Lexical</div>
              <div><strong>${ieltsScores.grammar}</strong>Grammar</div>
              <div><strong>${ieltsScores.pronunciation}</strong>Clarity</div>
            </div>
          `;
        } else {
          bandCard.style.display = 'none';
        }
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
    const rpSuggest = document.getElementById('rpSuggestBtn');
    if (rpSuggest) {
      rpSuggest.onclick = () => {
        const proSug = window.SpeakQuestProScenarios?.SCENARIOS?.[RoleplayEngine.scenario]?.suggestions;
        const list = proSug || SUGGESTED_REPLIES[RoleplayEngine.scenario] || SUGGESTED_REPLIES.free;
        const idx = RoleplayEngine.turn % list.length;
        const suggestion = list[idx];
        if (rpInput) {
          rpInput.value = suggestion;
          rpInput.focus();
        }
        const tipStrip = document.getElementById('rpCoachTipStrip');
        if (tipStrip) {
          tipStrip.style.display = 'block';
          tipStrip.textContent = `💡 Suggested Reply: "${suggestion}" (Edit or tap Send!)`;
        }
        speakText(suggestion);
      };
    }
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
    wireCoachUI();
  }
})();
