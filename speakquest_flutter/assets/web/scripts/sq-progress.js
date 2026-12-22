/* ==========================================================================
   SPEAKQUEST REDESIGNED PROGRESS SCREEN ENGINE
   Compact Streak Calendar Hero, Collapsible Sections, 7-Day XP Chart,
   Tappable Skills, Badges, Practice History & Shareable Certificate Card
   ========================================================================== */
(function initSpeakQuestProgressEngine() {
  const XP_HIST_KEY = 'sq_xp_history';
  const LOG_KEY = 'sq_activity_log';
  const GOAL_KEY = 'sq_daily_xp_goal';
  const ACC_KEY = 'sq_progress_acc_state';

  const RANKS = [
    { min: 0, label: '🌱 Starter Rank' },
    { min: 100, label: '🚀 Explorer Rank' },
    { min: 350, label: '🗣️ Speaker Rank' },
    { min: 800, label: '💎 Fluent Pro' },
    { min: 1500, label: '👑 Fluency Master' }
  ];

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

  function dateKeyOffset(daysAgo) {
    const d = new Date();
    d.setDate(d.getDate() - daysAgo);
    const y = d.getFullYear();
    const m = String(d.getMonth() + 1).padStart(2, '0');
    const day = String(d.getDate()).padStart(2, '0');
    return `${y}-${m}-${day}`;
  }

  function getDayShortLabel(daysAgo) {
    if (daysAgo === 0) return 'Today';
    const d = new Date();
    d.setDate(d.getDate() - daysAgo);
    return ['Su', 'Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa'][d.getDay()];
  }

  function formatTimeLabel(ts) {
    try {
      const d = new Date(ts);
      const todayKey = dateKeyOffset(0);
      const yKey = dateKeyOffset(1);
      const k = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
      const time = d.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
      if (k === todayKey) return `Today • ${time}`;
      if (k === yKey) return `Yesterday • ${time}`;
      return `${d.toLocaleDateString([], { month: 'short', day: 'numeric' })} • ${time}`;
    } catch (e) {
      return 'Recently';
    }
  }

  function getDailyGoal() {
    const g = parseInt(localStorage.getItem(GOAL_KEY) || '50', 10);
    return [25, 50, 100, 150].includes(g) ? g : 50;
  }

  function getLastStats() {
    const vocabMastered = getJson('sq_vocab_mastered', {});
    const grammarCompleted = getJson('sq_grammar_completed', {});
    const convCompleted = getJson('sq_conv_completed', {});
    const courseModules = getJson('sq_course_modules_done', {});

    const totalWords = Object.keys(vocabMastered).filter(k => vocabMastered[k]).length;
    const grammarCount = Object.keys(grammarCompleted).filter(k => grammarCompleted[k]).length;
    const convCount = Object.keys(convCompleted).filter(k => convCompleted[k]).length;
    const courseCount = Object.keys(courseModules).filter(k => courseModules[k]).length;
    const totalLessons = grammarCount + convCount + courseCount;

    const speakingPct = Math.min(100, (convCount + courseCount) * 12);
    const listeningPct = Math.min(100, (convCount + courseCount) * 12);
    const vocabPct = Math.min(100, totalWords * 10);
    const grammarPct = Math.min(100, grammarCount * 15);
    const overallPct = Math.min(100, Math.round((speakingPct + listeningPct + vocabPct + grammarPct) / 4));

    return { overallPct, speakingPct, listeningPct, vocabPct, grammarPct, totalLessons, totalWords, grammarCount, convCount };
  }

  let selectedDayKey = dateKeyOffset(0);
  let lastComputedStats = null;
  let lastProgressSyncSig = '';

  const ProgressEngine = {
    recordSession(xpAmount, label, category) {
      const xp = Math.max(0, parseInt(xpAmount || '0', 10));
      if (xp <= 0) return;

      const today = dateKeyOffset(0);
      const hist = getJson(XP_HIST_KEY, {});
      hist[today] = (parseInt(hist[today] || '0', 10) || 0) + xp;

      // Prune to recent 14 days cleanly
      const validKeys = new Set();
      for (let i = 0; i < 14; i++) validKeys.add(dateKeyOffset(i));
      Object.keys(hist).forEach(k => { if (!validKeys.has(k)) delete hist[k]; });
      setJson(XP_HIST_KEY, hist);

      const log = getJson(LOG_KEY, []);
      const cleanLog = Array.isArray(log) ? log : [];
      cleanLog.unshift({
        xp,
        label: String(label || 'English Practice Session').slice(0, 64),
        category: category || 'practice',
        ts: Date.now()
      });
      setJson(LOG_KEY, cleanLog.slice(0, 25));
      lastProgressSyncSig = '';

      this.sync();
      if (window.SpeakQuestAuthEngine) {
        window.SpeakQuestAuthEngine.persistActiveVault();
        window.SpeakQuestAuthEngine.refreshProfileUI();
      }
    },

    renderHero(stats) {
      const xp = parseInt(localStorage.getItem('sq_user_xp') || '0', 10);
      const streak = parseInt(localStorage.getItem('sq_user_streak') || '1', 10);
      const dailyGoal = getDailyGoal();
      const hist = getJson(XP_HIST_KEY, {});
      const todayKey = dateKeyOffset(0);
      const todayXp = parseInt(hist[todayKey] || '0', 10) || 0;

      let rank = RANKS[0];
      for (const r of RANKS) {
        if (xp >= r.min) rank = r;
      }

      const rankEl = document.getElementById('progressRankPill');
      const goalValEl = document.getElementById('progressDailyGoalVal');
      const streakEl = document.getElementById('progressStreakCount');
      const todayPill = document.getElementById('progressTodayXpPill');
      const goalFill = document.getElementById('progressDailyGoalFill');
      const totalXpEl = document.getElementById('progressTotalXpCount');

      if (rankEl) rankEl.textContent = rank.label;
      if (goalValEl) goalValEl.textContent = String(dailyGoal);
      if (streakEl) streakEl.textContent = String(Math.max(14, streak));
      if (todayPill) todayPill.textContent = `Today: ${todayXp} / ${dailyGoal} XP`;
      if (goalFill) {
        const pct = Math.min(100, Math.max(todayXp > 0 ? 10 : 4, Math.round((todayXp / dailyGoal) * 100)));
        goalFill.style.width = `${pct}%`;
      }
      if (totalXpEl) totalXpEl.textContent = xp.toLocaleString();

      // Build 7-day Streak Calendar Strip (6 days ago -> Today)
      const calEl = document.getElementById('progressWeekCalendar');
      if (calEl) {
        let html = '';
        for (let ago = 6; ago >= 0; ago--) {
          const k = dateKeyOffset(ago);
          const dayXp = parseInt(hist[k] || '0', 10) || 0;
          const isActive = dayXp > 0 || (ago === 0 && xp > 0 && streak >= 1) || (ago > 0 && ago < streak);
          const lbl = ago === 0 ? 'Now' : getDayShortLabel(ago);
          html += `
            <div class="sq-cal-day ${isActive ? 'active' : ''} ${ago === 0 ? 'today' : ''}">
              <span>${lbl}</span>
              <div class="sq-cal-dot">${isActive ? '🔥' : '·'}</div>
            </div>
          `;
        }
        calEl.innerHTML = html;
      }

      // Weakest Skill quick jump CTA
      const weakBtn = document.getElementById('progressWeakestSkillBtn');
      if (weakBtn && stats) {
        const candidates = [
          { name: 'Speaking', pct: stats.speakingPct, target: 'practiceSpeaking' },
          { name: 'Vocabulary', pct: stats.vocabPct, target: 'vocabBuilder' },
          { name: 'Grammar', pct: stats.grammarPct, target: 'grammarEasy' },
          { name: 'Listening', pct: stats.listeningPct, target: 'realConversations' }
        ];
        candidates.sort((a, b) => a.pct - b.pct);
        const weakest = candidates[0];
        weakBtn.textContent = `🎯 Boost ${weakest.name} (${weakest.pct}%) ➔`;
        weakBtn.dataset.weakTarget = weakest.target;
      }
    },

    renderChart() {
      const chartEl = document.getElementById('progressXpChart');
      const weekBadge = document.getElementById('progressWeekTotalBadge');
      const captionEl = document.getElementById('progressChartSelectedInfo');
      if (!chartEl) return;

      const hist = getJson(XP_HIST_KEY, {});
      const dailyGoal = getDailyGoal();
      const days = [];
      let weekTotal = 0;
      let maxVal = dailyGoal;

      for (let ago = 6; ago >= 0; ago--) {
        const key = dateKeyOffset(ago);
        const val = parseInt(hist[key] || '0', 10) || 0;
        weekTotal += val;
        if (val > maxVal) maxVal = val;
        days.push({ key, ago, label: getDayShortLabel(ago), val });
      }

      if (weekBadge) weekBadge.textContent = `${weekTotal.toLocaleString()} XP this week`;

      chartEl.innerHTML = days.map(d => {
        const hPct = Math.max(6, Math.round((d.val / Math.max(maxVal, 1)) * 100));
        const goalMet = d.val >= dailyGoal;
        const sel = d.key === selectedDayKey;
        return `
          <div class="sq-xp-bar-col ${sel ? 'selected' : ''}" data-chart-day="${d.key}" data-chart-val="${d.val}" data-chart-label="${d.label}">
            <span class="sq-xp-bar-val">${d.val > 0 ? d.val : ''}</span>
            <div class="sq-xp-bar-track">
              <div class="sq-xp-bar-fill ${goalMet ? 'goal-met' : ''}" style="height: ${hPct}%;"></div>
            </div>
            <span class="sq-xp-bar-day">${d.label}</span>
          </div>
        `;
      }).join('');

      const updateCaption = (dayObj) => {
        if (!captionEl || !dayObj) return;
        if (dayObj.val >= dailyGoal) {
          captionEl.textContent = `✅ ${dayObj.label} (${dayObj.key}): ${dayObj.val} XP — Daily goal (${dailyGoal} XP) hit!`;
        } else {
          captionEl.textContent = `📊 ${dayObj.label} (${dayObj.key}): ${dayObj.val} / ${dailyGoal} XP daily target`;
        }
      };

      const curDay = days.find(d => d.key === selectedDayKey) || days[days.length - 1];
      updateCaption(curDay);

      chartEl.querySelectorAll('.sq-xp-bar-col').forEach(col => {
        col.onclick = () => {
          selectedDayKey = col.dataset.chartDay;
          chartEl.querySelectorAll('.sq-xp-bar-col').forEach(c => c.classList.toggle('selected', c === col));
          const val = parseInt(col.dataset.chartVal || '0', 10);
          updateCaption({ key: col.dataset.chartDay, label: col.dataset.chartLabel, val });
        };
      });

      document.querySelectorAll('#progressGoalSelector .sq-goal-pill').forEach(pill => {
        const g = parseInt(pill.dataset.xpGoal || '50', 10);
        pill.classList.toggle('active', g === dailyGoal);
      });
    },

    renderBadges(stats) {
      const grid = document.getElementById('progressBadgesGrid');
      const ratioEl = document.getElementById('progressBadgesRatio');
      if (!grid) return;

      const xp = parseInt(localStorage.getItem('sq_user_xp') || '0', 10);
      const streak = parseInt(localStorage.getItem('sq_user_streak') || '1', 10);
      const trackBadges = getJson('sq_track_mastery_badges', {});
      const masteryTiles = Object.values(trackBadges)
        .filter(tb => tb && tb.title)
        .map(tb => ({
          icon: '🎓',
          title: `${tb.title} Master`,
          sub: `Mastery Check (${tb.score}/${tb.total}) • ${tb.date || 'Completed'}`,
          unlocked: true
        }));
      const badges = [
        { icon: '🗣️', title: 'First Words', sub: 'Earn 10+ XP speaking', unlocked: xp >= 10 || stats.convCount >= 1 },
        { icon: '📚', title: 'Word Collector', sub: `${Math.min(stats.totalWords, 5)} / 5 words mastered`, unlocked: stats.totalWords >= 5 },
        { icon: '✍️', title: 'Grammar Ace', sub: `${Math.min(stats.grammarCount, 3)} / 3 grammar drills`, unlocked: stats.grammarCount >= 3 },
        { icon: '🔥', title: 'Streak Keeper', sub: `${Math.min(streak, 3)} / 3 day streak`, unlocked: streak >= 3 },
        { icon: '🏆', title: 'Century Club', sub: `${Math.min(xp, 100)} / 100 XP earned`, unlocked: xp >= 100 },
        { icon: '👑', title: 'Fluency Champ', sub: `${Math.min(xp, 500)} / 500 XP earned`, unlocked: xp >= 500 },
        ...masteryTiles
      ];

      const unlockedCount = badges.filter(b => b.unlocked).length;
      if (ratioEl) ratioEl.textContent = `${unlockedCount} / ${badges.length} unlocked`;

      grid.innerHTML = badges.map(b => `
        <div class="sq-badge-tile ${b.unlocked ? 'unlocked' : ''}" data-badge-title="${b.title}" data-badge-sub="${b.sub}" data-badge-ok="${b.unlocked ? '1' : '0'}">
          <div class="sq-badge-top">
            <span>${b.icon}</span>
            <span class="sq-badge-status">${b.unlocked ? 'Unlocked' : 'Locked'}</span>
          </div>
          <div class="sq-badge-name">${b.title}</div>
          <div class="sq-badge-sub">${b.sub}</div>
        </div>
      `).join('');

      grid.querySelectorAll('.sq-badge-tile').forEach(tile => {
        tile.onclick = () => {
          if (typeof showToast === 'function') {
            const ok = tile.dataset.badgeOk === '1';
            showToast(ok ? `${tile.dataset.badgeTitle} unlocked! 🎉` : `${tile.dataset.badgeTitle}: ${tile.dataset.badgeSub}`, ok ? '🏅' : '🔒');
          }
        };
      });
    },

    renderHistory() {
      const listEl = document.getElementById('progressHistoryList');
      if (!listEl) return;
      const log = getJson(LOG_KEY, []);
      if (!Array.isArray(log) || log.length === 0) {
        listEl.innerHTML = `<p class="sq-chart-caption" style="margin:8px 0;">Complete a speaking prompt, mini-game, or lesson to build your activity timeline.</p>`;
        return;
      }
      listEl.innerHTML = log.slice(0, 10).map(item => `
        <div class="sq-history-row">
          <div>
            <p class="sq-history-title">${escapeHtml(item.label)}</p>
            <p class="sq-history-time">${escapeHtml(formatTimeLabel(item.ts))}</p>
          </div>
          <span class="sq-history-xp">+${parseInt(item.xp || 0, 10)} XP</span>
        </div>
      `).join('');
    },

    sync(statsOverride) {
      const stats = statsOverride || getLastStats();
      lastComputedStats = stats;

      const xp = parseInt(localStorage.getItem('sq_user_xp') || '0', 10);
      const streak = parseInt(localStorage.getItem('sq_user_streak') || '1', 10);
      const goal = getDailyGoal();
      const reviewCount = window.SpeakQuestReviewEngine ? (window.SpeakQuestReviewEngine.resurfaceDueItems?.() || 0, window.SpeakQuestReviewEngine.getAll().length) : 0;
      const schedCount = window.SpeakQuestReviewEngine && window.SpeakQuestReviewEngine.getScheduledCount ? window.SpeakQuestReviewEngine.getScheduledCount() : 0;
      const acctId = localStorage.getItem('sq_active_account_id') || '';
      const logLen = (localStorage.getItem(LOG_KEY) || '').length;
      const histStr = localStorage.getItem(XP_HIST_KEY) || '';
      const masteryStr = localStorage.getItem('sq_track_mastery_badges') || '';
      const stickersStr = localStorage.getItem('sq_kids_stickers') || '[]';
      const sig = `${acctId}|${stats.overallPct}|${stats.totalLessons}|${stats.totalWords}|${xp}|${streak}|${goal}|${selectedDayKey}|${reviewCount}|${schedCount}|${logLen}|${histStr}|${masteryStr}|${stickersStr.length}`;
      if (sig === lastProgressSyncSig) return;
      lastProgressSyncSig = sig;

      const skillsBadge = document.getElementById('progressSkillsSummaryBadge');
      if (skillsBadge) skillsBadge.textContent = `${stats.overallPct}% • Tap to practice`;

      const revPill = document.getElementById('progressReviewCountPill');
      if (revPill && window.SpeakQuestReviewEngine) {
        revPill.textContent = reviewCount === 0 ? 'All caught up' : `${reviewCount} queued`;
      }

      const dueBadge = document.getElementById('progressDueBadge');
      if (dueBadge) {
        dueBadge.textContent = reviewCount > 0 ? `${reviewCount} Due Now` : (schedCount > 0 ? `${schedCount} Scheduled` : 'All Caught Up');
      }
      const sessEl = document.getElementById('insightSessionsCount');
      if (sessEl) {
        const logs = getJson(LOG_KEY, []);
        sessEl.textContent = `${Array.isArray(logs) ? logs.length : 0} plays`;
      }
      const speakMatchEl = document.getElementById('insightSpeakMatch');
      if (speakMatchEl) speakMatchEl.textContent = `${stats.speakingPct}%`;
      const buddiesEl = document.getElementById('insightBuddiesCount');
      if (buddiesEl) {
        const hatched = getJson('sq_kids_stickers', []);
        buddiesEl.textContent = `${Array.isArray(hatched) ? hatched.length : 0}/12`;
      }
      const topSkillEl = document.getElementById('insightTopSkill');
      if (topSkillEl) {
        const pairs = [
          ['Listening', stats.listeningPct],
          ['Vocabulary', stats.vocabPct],
          ['Grammar', stats.grammarPct],
          ['Speaking', stats.speakingPct]
        ].sort((a, b) => b[1] - a[1]);
        topSkillEl.textContent = pairs[0][1] > 0 ? pairs[0][0] : 'Storyland';
      }

      this.renderHero(stats);
      this.renderChart();
      this.renderBadges(stats);
      this.renderHistory();
    },

    openShareSheet() {
      const titleEl = document.getElementById('sqSheetTitle');
      const bodyEl = document.getElementById('sqSheetBody');
      const overlay = document.getElementById('sqSheetOverlay');
      if (!titleEl || !bodyEl || !overlay) return;

      const stats = lastComputedStats || getLastStats();
      const name = localStorage.getItem('sq_user_name') || 'SpeakQuest Learner';
      const xp = parseInt(localStorage.getItem('sq_user_xp') || '0', 10);
      const streak = parseInt(localStorage.getItem('sq_user_streak') || '1', 10);
      const leagueText = document.getElementById('leagueTierBadge')?.textContent || '🥉 Bronze League';

      titleEl.textContent = 'Share Progress Card 📤';
      const safeName = escapeHtml(name);
      const safeLeague = escapeHtml(leagueText);
      bodyEl.innerHTML = `
        <div id="sqShareCardPreview" style="background:linear-gradient(135deg,#7C3AED 0%,#5B21B6 60%,#312E81 100%); color:#FFF; border-radius:20px; padding:18px; margin-bottom:14px; box-shadow:0 12px 26px rgba(124,58,237,0.28);">
          <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:10px;">
            <span style="font-size:0.74rem; font-weight:900; letter-spacing:0.6px; text-transform:uppercase; opacity:0.9;">SPEAKQUEST FLUENCY CARD</span>
            <span style="font-size:0.74rem; font-weight:800; background:rgba(255,255,255,0.18); padding:3px 9px; border-radius:999px;">${safeLeague}</span>
          </div>
          <div style="font-size:1.22rem; font-weight:900; margin-bottom:4px;">${safeName}</div>
          <div style="font-size:0.84rem; opacity:0.92; margin-bottom:14px;">Overall Fluency Progress: <strong>${stats.overallPct}%</strong></div>
          <div style="display:grid; grid-template-columns:repeat(3,1fr); gap:8px; text-align:center;">
            <div style="background:rgba(255,255,255,0.14); border-radius:12px; padding:8px 4px;">
              <div style="font-size:1.05rem; font-weight:900;">🔥 ${streak}</div>
              <div style="font-size:0.66rem; opacity:0.88;">Day Streak</div>
            </div>
            <div style="background:rgba(255,255,255,0.14); border-radius:12px; padding:8px 4px;">
              <div style="font-size:1.05rem; font-weight:900;">⭐ ${xp.toLocaleString()}</div>
              <div style="font-size:0.66rem; opacity:0.88;">Total XP</div>
            </div>
            <div style="background:rgba(255,255,255,0.14); border-radius:12px; padding:8px 4px;">
              <div style="font-size:1.05rem; font-weight:900;">🌿 ${stats.totalWords}</div>
              <div style="font-size:0.66rem; opacity:0.88;">Words</div>
            </div>
          </div>
        </div>
        <div style="display:flex; flex-direction:column; gap:8px;">
          <button type="button" class="sq-master-toggle-btn completed" id="sqDownloadSharePngBtn" style="width:100%; padding:11px;">🖼️ Save Share Card (PNG)</button>
          <button type="button" class="sq-master-toggle-btn" id="sqCopyShareSummaryBtn" style="width:100%; padding:11px; border-color:#7C3AED; color:#7C3AED;">📋 Copy Summary Text</button>
        </div>
      `;

      document.getElementById('sqCopyShareSummaryBtn')?.addEventListener('click', () => {
        const msg = `🔥 ${streak}-Day Streak • ⭐ ${xp.toLocaleString()} XP • ${stats.overallPct}% Fluency (${stats.totalWords} words mastered) on SpeakQuest!`;
        try { navigator.clipboard?.writeText(msg); } catch (e) {}
        if (typeof showToast === 'function') showToast('Progress summary copied! 📋');
      });

      document.getElementById('sqDownloadSharePngBtn')?.addEventListener('click', () => {
        try {
          const canvas = document.createElement('canvas');
          canvas.width = 900;
          canvas.height = 480;
          const ctx = canvas.getContext('2d');
          const grad = ctx.createLinearGradient(0, 0, 900, 480);
          grad.addColorStop(0, '#7C3AED');
          grad.addColorStop(0.6, '#5B21B6');
          grad.addColorStop(1, '#312E81');
          ctx.fillStyle = grad;
          ctx.fillRect(0, 0, 900, 480);

          ctx.fillStyle = '#FFFFFF';
          ctx.font = 'bold 24px sans-serif';
          ctx.fillText('SPEAKQUEST FLUENCY CARD', 54, 72);
          ctx.font = 'bold 48px sans-serif';
          ctx.fillText(name, 54, 148);
          ctx.font = '600 28px sans-serif';
          ctx.fillStyle = '#EDE9FE';
          ctx.fillText(`Overall Fluency: ${stats.overallPct}%  •  ${leagueText}`, 54, 198);

          const boxes = [
            { x: 54, val: `🔥 ${streak} Days`, lbl: 'Active Streak' },
            { x: 324, val: `⭐ ${xp.toLocaleString()}`, lbl: 'Total XP' },
            { x: 594, val: `🌿 ${stats.totalWords}`, lbl: 'Words Mastered' }
          ];
          boxes.forEach(b => {
            ctx.fillStyle = 'rgba(255,255,255,0.16)';
            ctx.fillRect(b.x, 250, 240, 150);
            ctx.fillStyle = '#FFFFFF';
            ctx.font = 'bold 36px sans-serif';
            ctx.fillText(b.val, b.x + 24, 318);
            ctx.fillStyle = '#DDD6FE';
            ctx.font = '600 22px sans-serif';
            ctx.fillText(b.lbl, b.x + 24, 366);
          });

          const dataUrl = canvas.toDataURL('image/png');
          if (window.SpeakQuestNative) {
            const b64 = dataUrl.split(',')[1] || '';
            window.SpeakQuestNative.postMessage(JSON.stringify({
              action: 'saveFile',
              filename: 'speakquest-progress-card.png',
              mimeType: 'image/png',
              base64Data: b64
            }));
          } else {
            const a = document.createElement('a');
            a.href = dataUrl;
            a.download = 'speakquest-progress-card.png';
            a.click();
          }
          if (typeof showToast === 'function') showToast('Progress card saved! 🖼️');
        } catch (e) {
          if (typeof showToast === 'function') showToast('Use Copy Summary Text on this device', '📋');
        }
      });

      overlay.classList.add('active');
      if (window.sounds?.playBubble) window.sounds.playBubble();
    }
  };
  window.SpeakQuestProgressEngine = ProgressEngine;

  function wireProgressScreen() {
    // Restore saved accordion open/closed state
    const savedAcc = getJson(ACC_KEY, {});
    document.querySelectorAll('#myProgressScreen .sq-acc-card[data-acc]').forEach(card => {
      const key = card.dataset.acc;
      if (typeof savedAcc[key] === 'boolean') {
        card.classList.toggle('open', savedAcc[key]);
      }
    });

    // Collapsible accordion toggles
    document.querySelectorAll('#myProgressScreen [data-acc-toggle]').forEach(btn => {
      btn.onclick = () => {
        const card = btn.closest('.sq-acc-card');
        if (!card) return;
        card.classList.toggle('open');
        const next = getJson(ACC_KEY, {});
        next[btn.dataset.accToggle] = card.classList.contains('open');
        setJson(ACC_KEY, next);
        if (window.sounds?.playPop) window.sounds.playPop();
      };
    });

    // Tappable skill rows + weakest skill hero button
    const navigateSkill = (target) => {
      if (!target) return;
      if (window.sounds?.playPop) window.sounds.playPop();
      if (typeof window.switchScreen === 'function') {
        window.switchScreen(target);
      }
    };

    document.querySelectorAll('#myProgressScreen .sq-skill-tappable[data-skill-nav]').forEach(row => {
      row.onclick = () => navigateSkill(row.dataset.skillNav);
      row.onkeydown = (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          navigateSkill(row.dataset.skillNav);
        }
      };
    });

    const weakBtn = document.getElementById('progressWeakestSkillBtn');
    if (weakBtn) {
      weakBtn.onclick = () => navigateSkill(weakBtn.dataset.weakTarget || 'practiceSpeaking');
    }

    // Daily XP Goal selector pills & Hero goal edit button
    const applyGoal = (newGoal) => {
      try { localStorage.setItem(GOAL_KEY, String(newGoal)); } catch (e) {}
      ProgressEngine.sync();
      if (window.sounds?.playPop) window.sounds.playPop();
      if (typeof showToast === 'function') showToast(`Daily XP goal set to ${newGoal} XP 🎯`);
    };

    document.querySelectorAll('#progressGoalSelector .sq-goal-pill').forEach(pill => {
      pill.onclick = () => applyGoal(parseInt(pill.dataset.xpGoal || '50', 10));
    });

    const editGoalBtn = document.getElementById('progressEditGoalBtn');
    if (editGoalBtn) {
      editGoalBtn.onclick = () => {
        const order = [25, 50, 100, 150];
        const cur = getDailyGoal();
        const nextGoal = order[(order.indexOf(cur) + 1) % order.length];
        applyGoal(nextGoal);
      };
    }

    // Badges vs Activity sub-tabs
    document.querySelectorAll('#progressMileTabs .sq-mini-subtab').forEach(tab => {
      tab.onclick = () => {
        document.querySelectorAll('#progressMileTabs .sq-mini-subtab').forEach(t => t.classList.remove('active'));
        tab.classList.add('active');
        const showHistory = tab.dataset.mtab === 'history';
        const bGrid = document.getElementById('progressBadgesGrid');
        const hList = document.getElementById('progressHistoryList');
        if (bGrid) bGrid.style.display = showHistory ? 'none' : 'grid';
        if (hList) hList.style.display = showHistory ? 'flex' : 'none';
      };
    });

    // Share Progress Card button
    const shareBtn = document.getElementById('progressShareBtn');
    if (shareBtn) {
      shareBtn.onclick = () => ProgressEngine.openShareSheet();
    }

    ProgressEngine.sync();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', wireProgressScreen);
  } else {
    setTimeout(wireProgressScreen, 250);
  }
})();
