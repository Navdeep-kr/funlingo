/* ==========================================================================
       SPEAKQUEST MASTER CARD INTERACTIONS & VOICE CALL SIMULATOR LOGIC
       ========================================================================== */
    (function initSpeakQuestInteractiveBridge() {
      // 1. Live Call Timer & Audio Simulation
      let callTimerInterval = null;
      let callSeconds = 0;
      let isSpeakerMuted = false;

      function startCallTimer() {
        callSeconds = 0;
        const timerEl = document.getElementById('aiCallTimer');
        if (timerEl) timerEl.textContent = '00:00';
        clearInterval(callTimerInterval);
        callTimerInterval = setInterval(() => {
          callSeconds++;
          const mins = String(Math.floor(callSeconds / 60)).padStart(2, '0');
          const secs = String(callSeconds % 60).padStart(2, '0');
          if (timerEl) timerEl.textContent = `${mins}:${secs}`;
        }, 1000);
      }

      function stopCallTimer() {
        clearInterval(callTimerInterval);
      }

      // Hook into aiFreeTalkEngine
      if (window.aiFreeTalkEngine) {
        const origStartCall = window.aiFreeTalkEngine.startCall.bind(window.aiFreeTalkEngine);
        const origEndCall = window.aiFreeTalkEngine.endCall.bind(window.aiFreeTalkEngine);

        window.aiFreeTalkEngine.startCall = function() {
          origStartCall();
          startCallTimer();
          if (sounds && sounds.playBubble) sounds.playBubble();
          if (typeof triggerHaptic === 'function') triggerHaptic('celebration');
          // Animate avatar
          renderZippyTo('aiZippyCallMount', 'excited', 60);
        };

        window.aiFreeTalkEngine.endCall = function() {
          stopCallTimer();
          origEndCall();
          if (sounds && sounds.playPop) sounds.playPop();
          if (typeof triggerHaptic === 'function') triggerHaptic('tap');
        };
      }

      // Tray End Call button
      const trayEndBtn = document.getElementById('aiEndCallTrayBtn');
      if (trayEndBtn) {
        trayEndBtn.addEventListener('click', () => {
          if (window.aiFreeTalkEngine) window.aiFreeTalkEngine.endCall();
        });
      }

      // Speaker Toggle
      const speakerBtn = document.getElementById('aiSpeakerToggleBtn');
      const speakerIcon = document.getElementById('aiSpeakerIcon');
      if (speakerBtn) {
        speakerBtn.addEventListener('click', () => {
          isSpeakerMuted = !isSpeakerMuted;
          if (speakerIcon) speakerIcon.textContent = isSpeakerMuted ? '🔇' : '🔊';
          if (sounds && sounds.playPop) sounds.playPop();
          showToast(isSpeakerMuted ? 'Speaker Audio Muted' : 'HD Speaker Audio On');
        });
      }

      // 2. Wire Up Utility Home Shortcuts & Hero Banner
      function wireLearningCards() {
        // Card 1-6, Challenge Banner, and Dock Tabs are wired by wireStep1to3Learning(),
        // wireStep3CoursesAndVideo(), wireScreens13_14_15(), and wireStep4ProfileAndUtilities().

        // Card 2: Dedicated Listen & Shadow Audio Comprehension Drill
        const card2 = document.getElementById('cardListenLearn');
        if (card2 && !card2.onclick) {
          card2.onclick = () => {
            if (sounds && sounds.playPop) sounds.playPop();
            if (typeof triggerHaptic === 'function') triggerHaptic('tap');
            if (typeof window.openListenAndShadowMode === 'function') {
              window.openListenAndShadowMode();
            } else {
              switchScreen('talk');
            }
          };
        }

        // Hero Welcome Banner
        const heroBanner = document.getElementById('speakquestHeroBanner');
        if (heroBanner && !heroBanner.onclick) {
          heroBanner.onclick = () => {
            if (sounds && sounds.playBubble) sounds.playBubble();
            if (typeof triggerHaptic === 'function') triggerHaptic('tap');
            if (typeof speakTutorText === 'function') {
              speakTutorText("Welcome to SpeakQuest! Tap any card to begin your English journey today.", 1.0);
            }
            showToast("🌟 Welcome to SpeakQuest! Learn, practice and speak English confidently!");
          };
        }

        // Dock Tab 1: Home scroll-to-top
        const navHome = document.getElementById('navItemHome');
        if (navHome && !navHome.onclick) {
          navHome.onclick = () => {
            switchScreen('learn');
            window.scrollTo({ top: 0, behavior: 'smooth' });
          };
        }
      }

      // 3. Pro Tab Handler in Shop
      const origUpdateShopUI = window.updateShopUI;
      window.updateShopUI = function() {
        if (currentShopCategory === 'pro') {
          const container = document.getElementById('shopItemsContainer');
          if (container) {
            container.innerHTML = `
              <div class="pro-membership-card">
                <div style="display: flex; justify-content: space-between; align-items: flex-start; margin-bottom: 12px;">
                  <div>
                    <span class="chip" style="background: #F59E0B; color: #1E1B4B; font-size: 0.72rem; font-weight: 900;">SUPER TIER</span>
                    <h3 style="font-size: 1.35rem; font-weight: 900; margin-top: 4px; color: #FFFFFF;">👑 SpeakQuest Pro</h3>
                  </div>
                  <span style="font-size: 1.8rem;">⚡</span>
                </div>
                <div class="pro-perk-item"><span class="pro-perk-icon">✓</span> <span>Unlimited AI Conversational Voice Calls</span></div>
                <div class="pro-perk-item"><span class="pro-perk-icon">✓</span> <span>Deep Accent & Phonetic Diagnostics</span></div>
                <div class="pro-perk-item"><span class="pro-perk-icon">✓</span> <span>Infinite Streak Freeze Shield Insurance</span></div>
                <div class="pro-perk-item"><span class="pro-perk-icon">✓</span> <span>Unlock Exclusive Royal Crown & Mascot Capes</span></div>
                <div class="pro-perk-item"><span class="pro-perk-icon">✓</span> <span>2x XP Boost on all Daily Quests</span></div>

                <button class="btn-3d btn-yellow" id="activateProTrialBtn" style="width: 100%; margin-top: 14px; padding: 12px; font-size: 0.95rem; font-weight: 900;">
                  <span>🌟 Start 7-Day Free Trial (or 100 💎)</span>
                </button>
              </div>
            `;
            const actBtn = document.getElementById('activateProTrialBtn');
            if (actBtn) {
              actBtn.addEventListener('click', () => {
                if (sounds && sounds.playTrophyCheer) sounds.playTrophyCheer();
                if (typeof window.renderZippyTo === 'function') {
          window.renderZippyTo('rewardZippyMount', 'excited', 64);
        }
        if (typeof triggerConfetti === 'function') triggerConfetti();
                if (typeof triggerHaptic === 'function') triggerHaptic('celebration');
                showToast("🎉 Welcome to SpeakQuest Pro! All Pro features unlocked!");
                const modal = document.getElementById('shopModal');
                if (modal) modal.classList.remove('active');
              });
            }
          }
          const balanceEl = document.getElementById('shopGemsBalance');
          if (balanceEl) balanceEl.textContent = appState.gems;
          renderZippyTo('shopZippyMount', 'celebrating', 84);
          document.querySelectorAll('.shop-tab-btn').forEach(btn => {
            btn.classList.toggle('active', btn.dataset.shopCat === 'pro');
          });
          return;
        }
        if (origUpdateShopUI) origUpdateShopUI();
      };

      if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', wireLearningCards);
      } else {
        setTimeout(wireLearningCards, 400);
      }
    })();

/* ==========================================================================
       SCREENS 1-4 JAVASCRIPT ENGINE (SPLASH -> WELCOME -> GOAL -> LEVEL -> HOME)
       ========================================================================== */
    (function initOnboardingFlowScreens() {
      // 1. Splash Screen Auto-dismiss
      const splash = document.getElementById('speakquestSplashScreen');
      function dismissSplash() {
        if (!splash || splash.classList.contains('hidden')) return;
        splash.classList.add('hidden');
        if (sounds && sounds.playBubble) sounds.playBubble();
      }

      if (splash) {
        // Fast handoff inside Android APK (which already showed native splash), gentle reveal on web
        const splashDelay = window.SpeakQuestNative ? 500 : 1150;
        setTimeout(dismissSplash, splashDelay);
        splash.addEventListener('click', dismissSplash);
      }

      // 2. 6-Step Blueprint Onboarding Navigation (Welcome -> Features -> Language -> Account -> Goal -> Level)
      const stepWelcome = document.getElementById('obStepWelcome');
      const stepFeatures = document.getElementById('obStepFeatures');
      const stepLang = document.getElementById('obStepLanguage');
      const stepAcct = document.getElementById('obStepAccount');
      const stepGoal = document.getElementById('obStepGoal');
      const stepLevel = document.getElementById('obStepLevel');
      const overlay = document.getElementById('onboardingOverlay');

      const showObStep = (targetEl) => {
        document.querySelectorAll('#onboardingOverlay .onboarding-step-body').forEach(b => b.classList.remove('active'));
        if (targetEl) targetEl.classList.add('active');
        if (sounds && sounds.playPop) sounds.playPop();
        if (typeof triggerHaptic === 'function') triggerHaptic('tap');
      };

      const saveObNameIfEntered = () => {
        const inp = document.getElementById('obUserNameInput');
        const val = inp ? inp.value.trim() : '';
        if (val) {
          try { localStorage.setItem('sq_user_name', val); } catch (e) {}
          if (window.appState) window.appState.userName = val;
        }
      };

      document.getElementById('obWelcomeGetStartedBtn')?.addEventListener('click', () => {
        saveObNameIfEntered();
        showObStep(stepFeatures || stepGoal);
      });
      document.getElementById('obFeaturesNextBtn')?.addEventListener('click', () => showObStep(stepLang));

      if (window.SpeakQuestI18n && typeof window.SpeakQuestI18n.applyLanguage === 'function') {
        window.SpeakQuestI18n.applyLanguage();
      }

      document.querySelectorAll('#obLangOptionsList .exact-lang-option').forEach(opt => {
        opt.addEventListener('click', () => {
          document.querySelectorAll('#obLangOptionsList .exact-lang-option').forEach(o => o.classList.remove('selected'));
          opt.classList.add('selected');
          const lang = opt.dataset.lang || 'English';
          try { localStorage.setItem('sq_native_lang', lang); } catch (e) {}
          if (window.SpeakQuestI18n && typeof window.SpeakQuestI18n.applyLanguage === 'function') {
            window.SpeakQuestI18n.applyLanguage();
          }
          if (typeof window.refreshMultiLevelLessons === 'function') window.refreshMultiLevelLessons();
          if (sounds && sounds.playPop) sounds.playPop();
        });
      });
      document.getElementById('obLangContinueBtn')?.addEventListener('click', () => {
        const selectedOpt = document.querySelector('#obLangOptionsList .exact-lang-option.selected');
        const lang = (selectedOpt && selectedOpt.dataset.lang) || localStorage.getItem('sq_native_lang') || 'English';
        try { localStorage.setItem('sq_native_lang', lang); } catch (e) {}
        if (window.SpeakQuestI18n && typeof window.SpeakQuestI18n.applyLanguage === 'function') {
          window.SpeakQuestI18n.applyLanguage();
        }
        if (overlay && overlay.dataset.editMode === 'lang') {
          overlay.dataset.editMode = '';
          overlay.classList.remove('active');
          const langEl = document.getElementById('settPageLangVal');
          if (langEl) langEl.textContent = `App language: ${lang}`;
          if (typeof window.refreshMultiLevelLessons === 'function') window.refreshMultiLevelLessons();
          if (typeof showToast === 'function') showToast(`App language set to ${lang} 🌐`);
          return;
        }
        const signedIn = window.SpeakQuestAuthEngine && window.SpeakQuestAuthEngine.getActiveAccountId();
        showObStep(signedIn ? stepGoal : stepAcct);
      });

      const handleSocialAuthClick = async (provider) => {
        const auth = window.SpeakQuestAuthEngine;
        if (!auth) { showObStep(stepGoal); return; }
        const reg = auth.getRegistry ? auth.getRegistry() : {};
        const existing = Object.values(reg).find(a => a.provider === provider);
        if (existing) {
          await auth.socialQuickSignIn(provider, { name: existing.name, email: existing.email, stayInOnboarding: true });
          if (overlay) overlay.classList.add('active');
          showObStep(stepGoal);
          return;
        }
        if (typeof auth.openSocialAuthModal === 'function') {
          auth.openSocialAuthModal(provider, () => {
            if (overlay) overlay.classList.add('active');
            showObStep(stepGoal);
          });
        }
      };
      document.getElementById('obGoogleBtn')?.addEventListener('click', () => handleSocialAuthClick('google'));
      document.getElementById('obAppleBtn')?.addEventListener('click', () => handleSocialAuthClick('apple'));

      // Skip Onboarding button (1-tap jump straight to Home)
      const btnSkipOb = document.getElementById('obSkipBtn');
      if (btnSkipOb) {
        btnSkipOb.addEventListener('click', () => {
          saveObNameIfEntered();
          try { localStorage.setItem('funlingo_has_onboarded', 'true'); } catch (e) {}
          if (window.appState) {
            appState.hasCompletedOnboarding = true;
            if (typeof saveState === 'function') saveState(appState);
          }
          if (overlay) overlay.classList.remove('active');
          if (typeof window.syncProfileIdentityUI === 'function') window.syncProfileIdentityUI();
          if (typeof window.syncHomeGoalAndStreak === 'function') window.syncHomeGoalAndStreak();
          switchScreen('learn');
        });
      }

      // Goal Selection (Screen 3)
      document.querySelectorAll('.exact-goal-option').forEach(opt => {
        opt.addEventListener('click', () => {
          document.querySelectorAll('.exact-goal-option').forEach(o => o.classList.remove('selected'));
          opt.classList.add('selected');
          if (sounds && sounds.playPop) sounds.playPop();
          if (typeof triggerHaptic === 'function') triggerHaptic('tap');
          if (window.appState) window.appState.learningGoal = opt.dataset.goal;
          try { localStorage.setItem('sq_user_goal', opt.dataset.goal); } catch (e) {}
        });
      });

      // Click Continue ➔ on Goal (Screen 3 -> Screen 4)
      const btnGoalContinue = document.getElementById('obGoalContinueBtn');
      if (btnGoalContinue) {
        btnGoalContinue.onclick = function() {
          if (sounds && sounds.playPop) sounds.playPop();
          if (typeof triggerHaptic === 'function') triggerHaptic('tap');
          const g = document.getElementById('obStepGoal');
          const l = document.getElementById('obStepLevel');
          if (g) g.classList.remove('active');
          if (l) l.classList.add('active');
        };
      }

      // Level Selection (Screen 4)
      document.querySelectorAll('.exact-level-option').forEach(opt => {
        opt.addEventListener('click', () => {
          document.querySelectorAll('.exact-level-option').forEach(o => o.classList.remove('selected'));
          opt.classList.add('selected');
          if (sounds && sounds.playPop) sounds.playPop();
          if (typeof triggerHaptic === 'function') triggerHaptic('tap');
          const lvl = opt.dataset.level;
          if (window.appState) window.appState.currentLevel = lvl;
          try {
            localStorage.setItem('sq_user_level', lvl);
          } catch(e) {}
          const levelDisplayMap = { beginner: 'Beginner', intermediate: 'Intermediate', advanced: 'Advanced' };
          document.querySelectorAll('.level-text-val').forEach(el => {
            el.textContent = levelDisplayMap[lvl] || 'Intermediate';
          });
        });
      });

      // Click Continue ➔ on Level (Screen 4 -> Screen 5: Home Dashboard)
      const btnLevelContinue = document.getElementById('obLevelContinueBtn');
      if (btnLevelContinue) {
        btnLevelContinue.addEventListener('click', () => {
          saveObNameIfEntered();
          if (overlay && overlay.dataset.editMode === 'prefs') {
            overlay.dataset.editMode = '';
            overlay.classList.remove('active');
            if (typeof window.syncProfileIdentityUI === 'function') window.syncProfileIdentityUI();
            if (typeof window.syncHomeGoalAndStreak === 'function') window.syncHomeGoalAndStreak();
            if (typeof window.refreshMultiLevelLessons === 'function') window.refreshMultiLevelLessons();
            showToast('Learning preferences updated! 🎯');
            return;
          }
          if (sounds && sounds.playTrophyCheer) sounds.playTrophyCheer();
          if (typeof window.renderZippyTo === 'function') {
          window.renderZippyTo('rewardZippyMount', 'excited', 64);
        }
        if (typeof triggerConfetti === 'function') triggerConfetti();
          if (typeof triggerHaptic === 'function') triggerHaptic('celebration');

          try { localStorage.setItem('funlingo_has_onboarded', 'true'); } catch (e) {}
          if (window.appState) {
            appState.hasCompletedOnboarding = true;
            if (typeof saveState === 'function') saveState(appState);
          }
          if (overlay) overlay.classList.remove('active');
          if (typeof window.syncProfileIdentityUI === 'function') window.syncProfileIdentityUI();
          if (typeof window.syncHomeGoalAndStreak === 'function') window.syncHomeGoalAndStreak();
          if (typeof window.refreshMultiLevelLessons === 'function') window.refreshMultiLevelLessons();

          showToast("🎉 Welcome to SpeakQuest! Learn, Practice and Speak English Confidently!");
          switchScreen('learn');
        });
      }

      // Settings replay trigger
      const replayBtn = document.getElementById('settReplayOnboardingBtn');
      if (replayBtn) {
        replayBtn.addEventListener('click', () => {
          if (overlay) {
            overlay.classList.add('active');
            if (stepWelcome) stepWelcome.classList.add('active');
            if (stepGoal) stepGoal.classList.remove('active');
            if (stepLevel) stepLevel.classList.remove('active');
          }
        });
      }
    })();

/* ==========================================================================
       STEP 3: COURSES HUB, TOPICS, MY PLAN & VIDEO LESSON ENGINE (SCREENS 6, 7 & 8)
       ========================================================================== */
    (function initCoursesAndVideoEngine() {
      function getJSON(key, fallback) {
        try {
          const r = localStorage.getItem(key);
          return r ? JSON.parse(r) : fallback;
        } catch (e) {
          return fallback;
        }
      }
      function setJSON(key, val) {
        try { localStorage.setItem(key, JSON.stringify(val)); } catch (e) {}
      }

      const COURSE_TRACKS = {
        basics: {
          id: 'basics',
          title: 'English Basics',
          level: 'beginner',
          duration: '1h 45m',
          heroImg: 'assets/speakquest/hero_banner_exact.png',
          badgeId: 'trackBadgeBasics',
          desc: 'Everyday greetings, polite requests at gates or counters, telling time, and real daily conversations.',
          modules: [
            {
              id: 'eb_1', title: 'Warm Greetings & Politeness', sceneImg: 'assets/speakquest/hero_banner_exact.png', durationMin: 4,
              situation: 'Meeting a neighbor or building watchman in the morning',
              dialogue: 'Good morning! How is your morning going today? Going well, thank you—ready for work! Please have a safe commute today. Thanks a lot, you have a great day too!',
              practice: 'Good morning! Have a safe and smooth day ahead.',
              tones: {
                polite: 'Good morning, sir! Have a wonderful day ahead.',
                casual: 'Morning! Have a great day today!'
              },
              commonFix: {
                dont: 'Good morning, how is your health going sir?',
                doIt: 'Good morning! How is your day going?'
              },
              tip: 'A friendly smile plus a simple "Thank you" or "Have a good day" sounds respectful everywhere.',
              vocabSpotlight: [
                { phrase: 'Safe commute', meaning: 'Daily travel to work, school, or market without trouble.' },
                { phrase: 'Have a great day ahead', meaning: 'Warm, polite parting wish anyone appreciates.' }
              ],
              takeaways: ['Greet elders, neighbors, and shop staff naturally', 'Pair "Please" and "Thank you" effortlessly', 'Choose Casual for friends vs. Polite for seniors']
            },
            {
              id: 'eb_2', title: 'Introducing Yourself With Ease', sceneImg: 'assets/speakquest/lesson_video_clean.png', durationMin: 5,
              situation: 'Introducing yourself at a coaching class or new neighborhood',
              dialogue: 'Hello! I am Aarav, and I live near Sector Twelve. Nice to meet you, Aarav! What kind of work do you do? I handle accounts at a local firm and I am improving my spoken English. Welcome—it is great having you here!',
              practice: 'I am Aarav, and I work in a local accounts team.',
              tones: {
                polite: 'Hello, I am Aarav. It is a pleasure to meet you.',
                casual: 'Hi, I am Aarav! Great meeting you.'
              },
              commonFix: {
                dont: 'Myself Aarav, I am belonging to Jaipur.',
                doIt: 'I am Aarav, and I am from Jaipur.'
              },
              tip: 'Never start with "Myself..."—use "I am..." or "My name is..." cleanly.',
              vocabSpotlight: [
                { phrase: 'I am from...', meaning: 'Natural way to say your hometown (avoid "I belong to").' },
                { phrase: 'Nice to meet you', meaning: 'Standard polite reply right after learning someone’s name.' }
              ],
              takeaways: ['Drop "Myself + name" and start with "I am..."', 'Share your city and daily work in one clean line', 'Ask "And what about you?" to keep talks friendly']
            },
            {
              id: 'eb_3', title: 'Numbers, Dates & Telling Time', sceneImg: 'assets/speakquest/course_cafe_clean.png', durationMin: 5,
              situation: 'Checking when the morning train, bus, or clinic counter opens',
              dialogue: 'Excuse me, what time does the morning shuttle arrive? It reaches platform three at half past eight. Does the clinic desk open before quarter to ten? Yes, registration opens right at nine forty!',
              practice: 'Excuse me, what time does the morning bus arrive?',
              tones: {
                polite: 'Excuse me, could you tell me what time the bus arrives?',
                casual: 'Hey, when does the next bus come?'
              },
              commonFix: {
                dont: 'What is the time in your watch?',
                doIt: 'Excuse me, do you know what time it is?'
              },
              tip: 'Remember "half past eight" is 8:30 and "quarter to ten" is 9:45.',
              vocabSpotlight: [
                { phrase: 'Half past eight', meaning: 'Means 8:30 on bus, train, and clinic schedules.' },
                { phrase: 'Quarter to ten', meaning: 'Means 9:45 (fifteen minutes before 10:00).' }
              ],
              takeaways: ['Ask bus, train, and shop timings naturally', 'Say phone numbers slowly in groups of 3 or 4', 'Confirm appointment dates cleanly']
            },
            {
              id: 'eb_4', title: 'Essential Everyday Requests', sceneImg: 'assets/speakquest/conv_airport_clean.png', durationMin: 4,
              situation: 'Asking someone on a phone call or counter to repeat slowly',
              dialogue: 'Excuse me, could you please speak a little more slowly? Of course! Let me repeat the address clearly. Do I turn left right after the ATM? Yes, you got it—the blue gate is right beside it!',
              practice: 'Could you please repeat that a little more slowly?',
              tones: {
                polite: 'I did not catch that—could you please speak a bit slowly?',
                casual: 'Sorry, can you say that one more time?'
              },
              commonFix: {
                dont: 'Repeat again fastly, I no understand.',
                doIt: 'Sorry, could you say that again a little more slowly?'
              },
              tip: 'Asking someone to slow down shows confidence—you want to get their instructions right.',
              vocabSpotlight: [
                { phrase: 'I did not catch that', meaning: 'Polite, natural way to say you missed a word.' },
                { phrase: 'Right beside it', meaning: 'Directly next to a clear landmark.' }
              ],
              takeaways: ['Ask delivery riders or clerks to slow down politely', 'Use "Could I have..." for water, change, or bills', 'Confirm clearly with "Got it, thank you!"']
            }
          ]
        },
        conversations: {
          id: 'conversations',
          title: 'Everyday Conversations',
          level: 'intermediate',
          duration: '2h 30m',
          heroImg: 'assets/speakquest/course_cafe_clean.png',
          badgeId: 'trackBadgeConversations',
          desc: 'Real-life English for daily commutes, delivery calls, market prices, neighbors, and everyday errands.',
          modules: [
            {
              id: 'ec_1', title: 'Greetings & Introductions', sceneImg: 'assets/speakquest/course_cafe_clean.png', durationMin: 5,
              situation: 'Welcoming guests or meeting someone new in your apartment lane',
              dialogue: 'Hi! Come on in—it is so nice to finally meet you in person. Thank you! Have you lived in this building long? Almost two years now—please have a seat while I get some tea or cold water!',
              practice: 'Come on in—it is so nice to finally meet you in person.',
              tones: {
                polite: 'Welcome! Please come in and make yourself comfortable.',
                casual: 'Hey! Come on in—want tea or cold water?'
              },
              commonFix: {
                dont: 'What is your good name? Take seat.',
                doIt: 'May I ask your name? Please have a seat.'
              },
              tip: 'Swap "What is your good name?" for "May I ask your name?" or "Nice to meet you, I am...".',
              vocabSpotlight: [
                { phrase: 'Make yourself comfortable', meaning: 'Warm hospitality phrase when welcoming a guest at home.' },
                { phrase: 'Come on in', meaning: 'Friendly phrase when opening the door for someone.' }
              ],
              takeaways: ['Welcome guests or relatives at home warmly', 'Avoid literal translations like "good name"', 'Offer water or tea effortlessly']
            },
            {
              id: 'ec_2', title: 'Talking About Yourself', sceneImg: 'assets/speakquest/hero_banner_exact.png', durationMin: 5,
              situation: 'Answering "What do you do?" cleanly at family events or gatherings',
              dialogue: 'So, what kind of work are you doing these days? I handle customer support at an electronics store and help my family on Sundays. That keeps you busy! What do you enjoy when you get free time? I enjoy cricket and practicing English every night!',
              practice: 'I handle store support and practice English in my free time.',
              tones: {
                polite: 'I currently work in customer support and enjoy reading in my free time.',
                casual: 'I work at a local shop—on Sundays I just relax with family.'
              },
              commonFix: {
                dont: 'I am doing job in office from three years.',
                doIt: 'I have been working in an office for three years.'
              },
              tip: 'Keep your work + hobby answer to two short sentences so people can ask follow-ups.',
              vocabSpotlight: [
                { phrase: 'What kind of work do you do?', meaning: 'Polite, warm way to ask about someone’s job.' },
                { phrase: 'In my free time', meaning: 'Natural bridge into sharing hobbies cleanly.' }
              ],
              takeaways: ['Describe your job clearly without shyness', 'Mention one hobby smoothly', 'Use "for + years" correctly when talking about experience']
            },
            {
              id: 'ec_3', title: 'Asking Questions', sceneImg: 'assets/speakquest/lesson_video_clean.png', durationMin: 5,
              situation: 'Asking an auto driver, traffic guard, or delivery caller for exact directions',
              dialogue: 'Excuse me, can you tell me the way to the metro station? Sure! Walk straight past the chemist shop for two minutes. Should I cross the road at the petrol pump? Yes, take the left turn right after the petrol pump—you cannot miss it!',
              practice: 'Can you tell me the way to the metro station?',
              tones: {
                polite: 'Excuse me, could you please tell me the way to the metro station?',
                casual: 'Excuse me, is the metro station straight ahead or to the left?'
              },
              commonFix: {
                dont: 'Tell me where is the station, I want go fast.',
                doIt: 'Excuse me, how do I get to the metro station?'
              },
              tip: 'Always include a nearby shop or petrol pump landmark when giving or asking directions.',
              vocabSpotlight: [
                { phrase: 'Right after the petrol pump', meaning: 'Everyday landmark phrase everyone understands immediately.' },
                { phrase: 'You cannot miss it', meaning: 'Reassuring phrase meaning the building is very easy to spot.' }
              ],
              takeaways: ['Guide riders or callers with real landmarks', 'Place "is" after the subject in polite questions', 'Confirm left/right turns cleanly']
            },
            {
              id: 'ec_4', title: 'Ordering Food & Coffee', sceneImg: 'assets/speakquest/course_cafe_clean.png', durationMin: 5,
              situation: 'Ordering tea, snacks, or parcel food and paying by UPI',
              dialogue: 'Hello! What would you like to order today? Could I have one masala tea with less sugar and two samosas, please? Sure—is that to eat here or parcel to go? Parcel, please! Do you accept UPI QR payments at this counter?',
              practice: 'Could I have one tea with less sugar, please? Do you take UPI?',
              tones: {
                polite: 'Could I please have one tea with less sugar, packed to go?',
                casual: 'One less-sugar tea, please—and can I pay by UPI?'
              },
              commonFix: {
                dont: 'Give me one tea and make parcel fast.',
                doIt: 'Could I get one tea packed to go, please?'
              },
              tip: 'Say "packed to go" or "takeaway" politely instead of "make parcel fast".',
              vocabSpotlight: [
                { phrase: 'Packed to go / Takeaway', meaning: 'Clear way to say you are taking food home.' },
                { phrase: 'Less sugar / mild spice', meaning: 'Everyday food customization everyone understands.' }
              ],
              takeaways: ['Customize sugar, spice, and ice cleanly', 'Ask for the bill or QR/UPI counter politely', 'Say "Could I get..." instead of "Give me..."']
            }
          ]
        },
        grammar: {
          id: 'grammar',
          title: 'Grammar Essentials',
          level: 'advanced',
          duration: '3h 10m',
          heroImg: 'assets/speakquest/lesson_video_clean.png',
          badgeId: 'trackBadgeGrammar',
          desc: 'Fix common everyday translation slips cleanly using natural tenses, polite modals, and real examples.',
          modules: [
            {
              id: 'ge_1', title: 'Present Simple vs. Continuous', sceneImg: 'assets/speakquest/lesson_video_clean.png', durationMin: 5,
              situation: 'Explaining your daily routine vs. why your routine changed today',
              dialogue: 'Do you usually take the bus to work? Yes, I usually catch the eight-thirty bus. Why are you taking an auto today? Today I am running ten minutes late because of heavy rain!',
              practice: 'I usually take the bus, but today I am taking an auto.',
              tones: {
                polite: 'I normally travel by bus, though today I am taking a cab.',
                casual: 'Usually I take the bus, today I am taking an auto.'
              },
              commonFix: {
                dont: 'I am knowing the way and taking bus daily.',
                doIt: 'I know the way and take the bus every day.'
              },
              tip: 'Pair "daily/usually" with simple verbs (take, go) and "today/right now" with -ing.',
              vocabSpotlight: [
                { phrase: 'Running ten minutes late', meaning: 'Natural phrase meaning you are slightly behind schedule today.' },
                { phrase: 'Usually take', meaning: 'Present Simple shows a regular everyday habit.' }
              ],
              takeaways: ['Contrast daily habits vs. right-now changes', 'Never add -ing to know, like, understand', 'Explain delays clearly to family or managers']
            },
            {
              id: 'ge_2', title: 'Past Tense Storytelling', sceneImg: 'assets/speakquest/course_cafe_clean.png', durationMin: 6,
              situation: 'Telling a friend what happened yesterday (without did + V2 mistakes)',
              dialogue: 'How was your Sunday trip to the market? Yesterday I went with my cousin to buy school shoes. Did you find a good pair? Yes, we saw a great discount and came back before dinner!',
              practice: 'Yesterday I went to the market and found a great discount.',
              tones: {
                polite: 'Yesterday evening I visited the market with my cousin.',
                casual: 'Yesterday I went to the market and got shoes on sale!'
              },
              commonFix: {
                dont: 'Yesterday I did not went to the shop.',
                doIt: 'Yesterday I did not go to the shop.'
              },
              tip: 'Once you say "did" (Did you go? / did not go), always keep the second verb simple!',
              vocabSpotlight: [
                { phrase: 'Found a great discount', meaning: 'Natural past-tense shopping phrase (find → found).' },
                { phrase: 'Did not go', meaning: 'After "did", always use base verb "go" (not "went").' }
              ],
              takeaways: ['Avoid "did not went" forever', 'Tell clear yesterday stories in 3 short sentences', 'Use went, saw, bought, and came smoothly']
            },
            {
              id: 'ge_3', title: 'Present Perfect Connections', sceneImg: 'assets/speakquest/conv_airport_clean.png', durationMin: 6,
              situation: 'Confirming bills paid, forms submitted, or tasks already done today',
              dialogue: 'Have you paid the electricity bill for this month yet? Yes, I have just paid it through UPI! Did you save the receipt? I have saved a screenshot on my phone already.',
              practice: 'I have just paid the bill and saved the receipt.',
              tones: {
                polite: 'I have already submitted the form and saved the receipt.',
                casual: 'Done! I just paid it on UPI and took a screenshot.'
              },
              commonFix: {
                dont: 'I am having two tickets already.',
                doIt: 'I already have two tickets.'
              },
              tip: 'Say "I have paid / have finished" when checking off daily errands that matter right now.',
              vocabSpotlight: [
                { phrase: 'Have just paid', meaning: 'Something completed moments ago that resolves an errand.' },
                { phrase: 'Not yet, almost done', meaning: 'Polite status reply when a bill or task is still pending.' }
              ],
              takeaways: ['Confirm completed payments and chores cleanly', 'Use "just", "already", and "yet" accurately', 'Keep phone and utility updates crystal clear']
            },
            {
              id: 'ge_4', title: 'Modal Verbs for Politeness', sceneImg: 'assets/speakquest/topic_work_clean.png', durationMin: 5,
              situation: 'Asking neighbors, bank clerks, or bosses for a small favor respectfully',
              dialogue: 'Would you mind turning down the TV volume slightly after ten? Not at all, sorry about that! Could we also check the water pump switch tomorrow? Sure, I should have time right before office.',
              practice: 'Would you mind helping me check this form for a minute?',
              tones: {
                polite: 'Excuse me, would you mind checking this detail for me?',
                casual: 'Hey, can you quickly check this for me?'
              },
              commonFix: {
                dont: 'Please revert back me same-to-same by evening.',
                doIt: 'Please get back to me with an update by evening.'
              },
              tip: 'Never say "revert back"—just say "reply" or "get back to me".',
              vocabSpotlight: [
                { phrase: 'Would you mind + -ing', meaning: 'Polite, calm way to ask someone for help or quiet.' },
                { phrase: 'Get back to me', meaning: 'Natural replacement for the common error "revert back".' }
              ],
              takeaways: ['Ask neighbors or coworkers calmly without friction', 'Replace "revert back" with "reply" / "get back"', 'Use Could & Would for respectful tone']
            }
          ]
        },
        vocab: {
          id: 'vocab',
          title: 'Vocabulary Builder',
          level: 'intermediate',
          duration: '2h 00m',
          heroImg: 'assets/speakquest/conv_airport_clean.png',
          badgeId: 'trackBadgeVocab',
          desc: 'Practical words for banks, pharmacies, transit stations, family events, and everyday work calls.',
          modules: [
            {
              id: 'vb_1', title: 'Power Adjectives for Confidence', sceneImg: 'assets/speakquest/welcome_hero_clean.png', durationMin: 5,
              situation: 'Praising service, explaining yourself calmly, or describing reliable people',
              dialogue: 'Why did everyone trust Ramesh at the store desk? He stays calm, helpful, and reliable even during rush hour! I want customers to find me trustworthy too. Just stay patient and explain prices clearly.',
              practice: 'Staying calm, honest, and helpful builds lasting trust.',
              tones: {
                polite: 'Thank you for being so patient and helpful today.',
                casual: 'You were super helpful—really appreciate it!'
              },
              commonFix: {
                dont: 'I am having very tension today.',
                doIt: 'I am feeling a little stressed today.'
              },
              tip: 'Upgrade "good/nice" to specific words like helpful, reliable, patient, and affordable.',
              vocabSpotlight: [
                { phrase: 'Reliable & trustworthy', meaning: 'Words that describe people others can depend on.' },
                { phrase: 'Reasonable / Affordable', meaning: 'Better everyday words than "cheap" when praising fair pricing.' }
              ],
              takeaways: ['Replace "having tension" with "feeling stressed"', 'Use positive everyday adjectives accurately', 'Describe service and people naturally']
            },
            {
              id: 'vb_2', title: 'Travel & Transit Vocabulary', sceneImg: 'assets/speakquest/conv_airport_clean.png', durationMin: 5,
              situation: 'Handling railway platforms, metro tokens, and airport check-in boards',
              dialogue: 'Excuse me, where is the ticket counter and luggage drop? Counter B is right ahead, then take your boarding pass upstairs. Which platform or gate should I watch? Please proceed to platform four before noon!',
              practice: 'Please check the departure board before walking to your platform.',
              tones: {
                polite: 'Could you direct me to the luggage drop and platform four?',
                casual: 'Hey, where is platform four from here?'
              },
              commonFix: {
                dont: 'My train missed because traffic was jam.',
                doIt: 'I missed my train because of heavy traffic.'
              },
              tip: 'You say "I missed the bus/train" — never "the train missed".',
              vocabSpotlight: [
                { phrase: 'I missed my bus/train', meaning: 'Correct grammar when you arrive too late for transport.' },
                { phrase: 'Platform & Boarding pass', meaning: 'Essential signs at railway stations and airports.' }
              ],
              takeaways: ['Say "I missed the train" instead of "train missed"', 'Read departure boards and platform numbers fast', 'Ask about luggage and delays politely']
            },
            {
              id: 'vb_3', title: 'Office & Collaboration Phrases', sceneImg: 'assets/speakquest/topic_work_clean.png', durationMin: 5,
              situation: 'Discussing tasks with teammates, store owners, or supervisors',
              dialogue: 'Are we ready for Saturday’s stock delivery? Let us double-check the supplier list so nothing is missing. Should we discuss the delivery timing now? Yes, let us confirm the schedule before five!',
              practice: 'Let us discuss the delivery schedule and confirm the checklist.',
              tones: {
                polite: 'Could we discuss the schedule briefly before five o’clock?',
                casual: 'Let us quickly talk about tomorrow’s plan.'
              },
              commonFix: {
                dont: 'Let us discuss about the salary issue.',
                doIt: 'Let us discuss the salary question.'
              },
              tip: 'Remember: never put "about" right after "discuss" (discuss the plan, not discuss about).',
              vocabSpotlight: [
                { phrase: 'Discuss the schedule', meaning: 'Say "discuss + topic" with NO "about" after it.' },
                { phrase: 'Double-check', meaning: 'Check something a second time carefully to avoid mistakes.' }
              ],
              takeaways: ['Drop extra "about" after discuss', 'Confirm shop or office checklists smoothly', 'Ask teammates for status calmly']
            },
            {
              id: 'vb_4', title: 'Everyday Idioms & Phrasal Verbs', sceneImg: 'assets/speakquest/lesson_video_clean.png', durationMin: 5,
              situation: 'Catching up with neighbors, fixing home problems, or meeting relatives',
              dialogue: 'Long time no see—how has family life been? Everyone is well, and I am looking forward to catching up with you over tea this Sunday! Let us figure out an easy time around five. Sounds perfect!',
              practice: 'I am looking forward to catching up with you this Sunday.',
              tones: {
                polite: 'I am looking forward to meeting your family this weekend.',
                casual: 'Can’t wait to catch up over tea on Sunday!'
              },
              commonFix: {
                dont: 'I am looking forward to meet you soon.',
                doIt: 'I am looking forward to meeting you soon.'
              },
              tip: 'After "looking forward to", always add -ing (meeting, seeing, speaking).',
              vocabSpotlight: [
                { phrase: 'Catching up', meaning: 'Sitting together to share updates after some time apart.' },
                { phrase: 'Figure out', meaning: 'Solve a small everyday puzzle or schedule.' }
              ],
              takeaways: ['Use "looking forward to + -ing" accurately', 'Talk warmly with friends and relatives', 'Understand common everyday phrasal verbs']
            }
          ]
        }
      };

      const TOPIC_TRACKS = {
        topic_travel: {
          id: 'topic_travel',
          title: 'Airport & Travel Survival',
          level: 'intermediate',
          sub: 'Trains, autos, airport desks & room stays',
          badge: '✈️ 3 Modules • Travel',
          metaLine: '✈️ Travel • ⏱ 45m • +125 XP',
          duration: '45m',
          heroImg: 'assets/speakquest/conv_airport_clean.png',
          desc: 'Practical everyday English for train/airport check-in, auto or metro rides, and budget hotel counters.',
          modules: [
            {
              id: 'tt_1', title: 'Airport Check-In & Boarding', sceneImg: 'assets/speakquest/conv_airport_clean.png', durationMin: 5,
              situation: 'Checking baggage and asking politely for an aisle or window seat',
              dialogue: 'Good morning! May I see your ID and ticket? Here you go—could I request a window seat if one is free? Let me check... seat fourteen A is open! Thank you—where is security screening?',
              practice: 'Could I request a window seat if one is available?',
              tones: {
                polite: 'Excuse me, could I request a window seat if available?',
                casual: 'Any chance there is a window seat free?'
              },
              commonFix: {
                dont: 'Give me window seat, how many luggage allowed?',
                doIt: 'Could I have a window seat? How much luggage is allowed?'
              },
              tip: 'Use "How much luggage" (uncountable), never "how many luggages".',
              vocabSpotlight: [
                { phrase: 'How much luggage', meaning: 'Always treat "luggage/baggage" as singular—never add "s".' },
                { phrase: 'If available', meaning: 'Friendly phrase that makes agents eager to help.' }
              ],
              takeaways: ['Present ID and tickets calmly at desks', 'Say "luggage" without -s cleanly', 'Locate gates and railway platforms fast']
            },
            {
              id: 'tt_2', title: 'Asking Directions & City Transit', sceneImg: 'assets/speakquest/lesson_video_clean.png', durationMin: 5,
              situation: 'Confirming fare, route, and exact drop-off stop with a cab or auto driver',
              dialogue: 'Excuse me, will you go to the Main Railway Station by meter? Yes, hop in—two-fifty round trip or meter rate. Could you stop right outside Gate Two near the footbridge? No problem, I will drop you right at the gate!',
              practice: 'Could you please drop me right outside Station Gate Two?',
              tones: {
                polite: 'Excuse me, could you stop near the main gate footbridge?',
                casual: 'Bhaiya, stop right here near Gate Two, please!'
              },
              commonFix: {
                dont: 'Make me drop at station front side.',
                doIt: 'Please drop me off in front of the station.'
              },
              tip: 'Always say "drop me off" or "stop near..." — clear and natural in any city.',
              vocabSpotlight: [
                { phrase: 'Drop me off at...', meaning: 'Standard phrase when telling a cab or auto where to stop.' },
                { phrase: 'Hop in', meaning: 'Friendly driver phrase meaning "get inside the vehicle".' }
              ],
              takeaways: ['Agree on meter or fare upfront calmly', 'Use clear street landmarks for drop-off', 'Ask about metro token or card counters']
            },
            {
              id: 'tt_3', title: 'Hotel Check-In & Room Requests', sceneImg: 'assets/speakquest/course_cafe_clean.png', durationMin: 5,
              situation: 'Checking into a lodge or family hotel and asking about Wi-Fi & hot water',
              dialogue: 'Welcome! Do you have a booking under your name? Yes, I booked a family room for two nights under Sharma. You are all set in room two zero five—checkout is eleven AM! Thank you—what is the Wi-Fi password and geyser switch location?',
              practice: 'I have a booking for two nights—what time is checkout?',
              tones: {
                polite: 'Hello, I have a booking under my name. Could you share the Wi-Fi password?',
                casual: 'Hi, checking in under Sharma! What is the Wi-Fi password?'
              },
              commonFix: {
                dont: 'My luggage is staying in room, give hot water.',
                doIt: 'Could you help me with my bags and turn on the hot water?'
              },
              tip: 'Check checkout time, breakfast timing, and Wi-Fi login together at the desk once.',
              vocabSpotlight: [
                { phrase: 'Under my name', meaning: 'Shows whose name was used to reserve the room.' },
                { phrase: 'Checkout time', meaning: 'Hour when guests must hand back room keys.' }
              ],
              takeaways: ['Confirm room bookings cleanly by name', 'Ask politely about hot water, AC, or extra towels', 'Check checkout timing to avoid extra charges']
            }
          ]
        },
        topic_work: {
          id: 'topic_work',
          title: 'Office & Interviews',
          level: 'advanced',
          sub: 'First interviews, reception & bank/admin tasks',
          badge: '💼 3 Modules • Career',
          metaLine: '💼 Career • ⏱ 50m • +125 XP',
          duration: '50m',
          heroImg: 'assets/speakquest/topic_work_clean.png',
          desc: 'Practical English for first-time job interviews, polite work calls, and handling bank or government counters.',
          modules: [
            {
              id: 'tw_1', title: 'Self-Intro in Job Interviews', sceneImg: 'assets/speakquest/topic_work_clean.png', durationMin: 6,
              situation: 'Answering "Tell me about yourself" in your first retail, support, or office interview',
              dialogue: 'Please sit down—tell me briefly about your background and skills. Thank you for this opportunity! I completed my graduation last year and worked part-time helping customers with billing and stock. What are your main strengths? I stay punctual, learn new billing apps quickly, and speak politely with every customer.',
              practice: 'Thank you for this opportunity—I am punctual and learn quickly.',
              tones: {
                polite: 'Thank you for meeting me today. I am reliable and eager to learn.',
                casual: 'Thanks for calling me in! I learn fast and love helping customers.'
              },
              commonFix: {
                dont: 'Myself Rohit, I passed out in 2024 from college.',
                doIt: 'I am Rohit, and I graduated from college in 2024.'
              },
              tip: 'Remember: "passed out" means fainted! Always say "graduated" or "completed my studies".',
              vocabSpotlight: [
                { phrase: 'Graduated in 2024', meaning: 'Correct replacement for "passed out" when talking about school/college.' },
                { phrase: 'Eager to learn', meaning: 'Positive way to show openness to training even as a fresher.' }
              ],
              takeaways: ['Replace "Myself..." and "passed out" smoothly', 'Highlight punctuality and fast learning', 'Stay calm during HR follow-up questions']
            },
            {
              id: 'tw_2', title: 'Polite Video Meeting Updates', sceneImg: 'assets/speakquest/topic_work_clean.png', durationMin: 5,
              situation: 'Giving a short daily status update or checking phone/mic audio calmly',
              dialogue: 'Am I audible clearly on this call? Yes, loud and clear—please go ahead! Today I verified all twenty customer receipts and resolved two pending UPI refunds. Do you need help from anyone else? Just a quick approval from accounts before five.',
              practice: 'Today I verified all customer receipts and resolved two refunds.',
              tones: {
                polite: 'Can everyone hear me clearly? Here is my quick update for today.',
                casual: 'Quick update from my side—all receipts are verified!'
              },
              commonFix: {
                dont: 'Am I audible or voice is cracking-cracking?',
                doIt: 'Can you hear me clearly, or is my audio breaking up?'
              },
              tip: 'Say "breaking up" instead of "voice is cracking"—every remote team understands it cleanly.',
              vocabSpotlight: [
                { phrase: 'Audio is breaking up', meaning: 'Natural way to report poor mobile or internet sound.' },
                { phrase: 'Pending approval', meaning: 'Waiting for a manager or clerk to sign off.' }
              ],
              takeaways: ['Check call clarity professionally', 'Share what you finished in 2 clean sentences', 'Mention blockers politely without blaming']
            },
            {
              id: 'tw_3', title: 'Asking for Deadline Clarity', sceneImg: 'assets/speakquest/topic_work_clean.png', durationMin: 5,
              situation: 'Clarifying bank KYC timing, salary date, or when a supervisor expects a file',
              dialogue: 'I want to finish this customer file properly—do you need it before lunch or end of day? Aiming for four PM would let us double-check everything. Got it! Should I leave a printed copy on your desk? Yes, that works best—thank you!',
              practice: 'I want to finish this accurately—is four PM okay for submission?',
              tones: {
                polite: 'Could you please confirm whether we need this finalized by four PM?',
                casual: 'Just checking—is four PM good for sending this over?'
              },
              commonFix: {
                dont: 'Tell exact time when you want, hurry is too much.',
                doIt: 'Could you let me know what time you need this by?'
              },
              tip: 'Always propose a concrete time ("Is 4 PM okay?") so managers only need a quick yes.',
              vocabSpotlight: [
                { phrase: 'By four PM / End of day', meaning: 'Sets an unmistakable deadline with zero confusion.' },
                { phrase: 'Double-check', meaning: 'Verify spelling, amounts, and account numbers carefully.' }
              ],
              takeaways: ['Clarify deadlines without sounding stressed', 'Offer printed or digital confirmation cleanly', 'Confirm timings politely']
            }
          ]
        },
        topic_daily: {
          id: 'topic_daily',
          title: 'Daily Life & Dining',
          level: 'beginner',
          sub: 'Delivery calls, kirana/market prices & neighbor chats',
          badge: '☕ 3 Modules • Daily',
          metaLine: '☕ Daily • ⏱ 45m • +125 XP',
          duration: '45m',
          heroImg: 'assets/speakquest/course_cafe_clean.png',
          desc: 'Everyday English for talking to delivery riders, asking market prices politely, and chatting with neighbors.',
          modules: [
            {
              id: 'td_1', title: 'Ordering Custom Meals at Cafes', sceneImg: 'assets/speakquest/course_cafe_clean.png', durationMin: 4,
              situation: 'Handling a delivery rider at your gate OR ordering mild, less-oily food cleanly',
              dialogue: 'Hello, I am waiting at the main apartment gate with your food order! Thanks—please leave it with the security guard or ring Flat 3B! Sure, could you share the delivery PIN please? The code is four eight two—thank you for riding in this rain!',
              practice: 'Please leave the parcel at the gate—here is the delivery code.',
              tones: {
                polite: 'Hello! Please pass the gate—I will come down to collect it right away.',
                casual: 'Hey! Just leave it with the guard—thanks a lot!'
              },
              commonFix: {
                dont: 'Come fast near building, put parcel down side.',
                doIt: 'Please wait by the main gate—you can hand it to the guard.'
              },
              tip: 'Give delivery callers a gate color or shop name plus your 4-digit PIN cleanly.',
              vocabSpotlight: [
                { phrase: 'Hand it to the guard', meaning: 'Clear instruction for apartment or office deliveries.' },
                { phrase: 'Less spicy / Less oil', meaning: 'Simple customization phrases for tiffin or street food.' }
              ],
              takeaways: ['Guide parcel riders on phone without confusion', 'Say PIN digits clearly one by one', 'Customize food cleanly with "less spicy / on the side"']
            },
            {
              id: 'td_2', title: 'Friendly Small Talk With Neighbors', sceneImg: 'assets/speakquest/lesson_video_clean.png', durationMin: 4,
              situation: 'Meeting a neighbor on the stairs, lift, or clinic waiting room',
              dialogue: 'How has your week been—feeling better after that mild fever? Much better now, thank you for asking! How are the kids doing with school exams? Everything is going smoothly, though we are all ready for Sunday rest!',
              practice: 'Much better now, thank you so much for asking!',
              tones: {
                polite: 'We are all doing well, thank you kindly for asking.',
                casual: 'Much better now—thanks for checking in!'
              },
              commonFix: {
                dont: 'I am having cold and fever from yesterday.',
                doIt: 'I have had a cold and fever since yesterday.'
              },
              tip: 'Notice: say "I have a cold" (never "I am having a cold") and "since yesterday" for start time.',
              vocabSpotlight: [
                { phrase: 'Thank you for checking in', meaning: 'Warm reply when someone asks about your health or family.' },
                { phrase: 'Have a cold / fever', meaning: 'Natural phrasing without -ing.' }
              ],
              takeaways: ['Answer health & family questions warmly', 'Say "I have a cold" without -ing', 'Start friendly chats in waiting rooms or elevators']
            },
            {
              id: 'td_3', title: 'Smart Shopping & Polite Returns', sceneImg: 'assets/speakquest/course_cafe_clean.png', durationMin: 5,
              situation: 'Bargaining politely at a local market or exchanging an item at a shop counter',
              dialogue: 'Excuse me, how much is this cotton shirt? Six hundred rupees—it is pure cotton. That looks nice, could you offer a small discount for two shirts? Since you are buying two, I can give both for eleven hundred—and keep the bill in case you need a size swap!',
              practice: 'Could you offer a better price if I buy two? Please keep the receipt.',
              tones: {
                polite: 'Excuse me, is there any discount available, or may I exchange sizes with the bill?',
                casual: 'Bhaiya, what is your best price for two?'
              },
              commonFix: {
                dont: 'This cloth cost too high, make cheap rate.',
                doIt: 'That is a bit above my budget—could you give your best price?'
              },
              tip: 'Saying "a bit above my budget" keeps bargaining polite and respectful for both sides.',
              vocabSpotlight: [
                { phrase: 'A bit above my budget', meaning: 'Respectful way to say an item feels too expensive.' },
                { phrase: 'Size swap / with the bill', meaning: 'Clear retail phrase for exchanging unworn clothes.' }
              ],
              takeaways: ['Ask for discounts respectfully without rudeness', 'Check exchange policies before paying', 'Use UPI or exact change smoothly']
            }
          ]
        },
        topic_confidence: {
          id: 'topic_confidence',
          title: 'Confidence & First Impressions',
          level: 'intermediate',
          sub: 'Doctor visits, school PTMs & speaking up calmly',
          badge: '🗣️ 3 Modules • Fluency',
          metaLine: '🗣️ Fluency • ⏱ 45m • +125 XP',
          duration: '45m',
          heroImg: 'assets/speakquest/welcome_hero_clean.png',
          desc: 'Build everyday courage for doctor consultations, bank help desks, parent-teacher talks, and calm disagreements.',
          modules: [
            {
              id: 'tc_1', title: 'Breaking the Ice Naturally', sceneImg: 'assets/speakquest/welcome_hero_clean.png', durationMin: 5,
              situation: 'Talking clearly with your child’s teacher or an apartment committee member',
              dialogue: 'Hello ma’am! How is Ananya doing in class this month? She is attentive and finishes her homework, though she feels shy reading aloud. Thank you for letting me know—we will practice ten minutes daily at home! Please message me anytime if she misses anything.',
              practice: 'Thank you for letting me know—we will practice together at home.',
              tones: {
                polite: 'Thank you for your feedback, ma’am. How can we support her better at home?',
                casual: 'Thanks for telling me—we will definitely work on that at home!'
              },
              commonFix: {
                dont: 'What complaint is coming from my child?',
                doIt: 'What areas can my child improve on this term?'
              },
              tip: 'Frame parent-teacher or bank questions positively ("How can we improve?" instead of "What complaint?").',
              vocabSpotlight: [
                { phrase: 'Thank you for letting me know', meaning: 'Calm, cooperative reply to feedback at school or work.' },
                { phrase: 'Areas to improve', meaning: 'Respectful phrase when asking for constructive advice.' }
              ],
              takeaways: ['Speak calmly at school PTMs or society meetings', 'Ask positive follow-up questions', 'Close conversations warmly']
            },
            {
              id: 'tc_2', title: 'Telling Short Weekend Stories', sceneImg: 'assets/speakquest/lesson_video_clean.png', durationMin: 5,
              situation: 'Explaining what happened over the weekend OR describing symptoms to a doctor',
              dialogue: 'How did your Saturday turn out? Earlier we planned a picnic, then it started drizzling around noon! So what did you do instead? We picked up hot samosas on the way home and played carrom indoors!',
              practice: 'We planned to go out, but heavy rain kept us indoors.',
              tones: {
                polite: 'Earlier we planned to visit the park, though rain kept us at home.',
                casual: 'It started pouring around noon, so we just had tea and snacks indoors!'
              },
              commonFix: {
                dont: 'From morning I am waiting for bus stop.',
                doIt: 'I have been waiting at the bus stop since morning.'
              },
              tip: 'Use "since" for a starting point ("since morning / since Monday") and "for" for hours ("for 20 minutes").',
              vocabSpotlight: [
                { phrase: 'Since morning / Since Monday', meaning: 'Always use "since" for when an action started.' },
                { phrase: 'Ended up staying indoors', meaning: 'Handy phrase when plans changed unexpectedly.' }
              ],
              takeaways: ['Tell everyday stories cleanly in order', 'Use "since" vs "for" naturally', 'Describe unexpected plan changes smoothly']
            },
            {
              id: 'tc_3', title: 'Expressing Opinions Politely', sceneImg: 'assets/speakquest/topic_work_clean.png', durationMin: 5,
              situation: 'Checking a wrong bill, UPI failure, or polite disagreement without raising your voice',
              dialogue: 'Excuse me, there seems to be a small mistake in this bill—two items were scanned twice. Let me check the receipt right away! Yes, see line three—my UPI already debited once, so I only need that duplicate removed. Sorry for the trouble, we will fix it in one minute!',
              practice: 'Excuse me, there seems to be a small error on this receipt.',
              tones: {
                polite: 'Excuse me, could we kindly check this line? I believe it was billed twice.',
                casual: 'Hey, I think this item got added twice—can you check once?'
              },
              commonFix: {
                dont: 'Why you cheated me, extra money cut on bill!',
                doIt: 'Excuse me, there seems to be an extra charge on this bill.'
              },
              tip: 'Saying "There seems to be..." softens billing corrections so clerks fix them fast.',
              vocabSpotlight: [
                { phrase: 'There seems to be...', meaning: 'Polite way to point out a mistake without accusing anyone.' },
                { phrase: 'Billed / debited twice', meaning: 'Exact phrase for double charges at shops or banks.' }
              ],
              takeaways: ['Point out billing or bank errors calmly', 'Avoid blaming language that causes arguments', 'Verify refunds and receipts smoothly']
            }
          ]
        }
      };

      if (window.SpeakQuestContentData && typeof window.SpeakQuestContentData.buildTrackModules === 'function') {
        const courseFlavors = { basics: 0, conversations: 1, grammar: 2, vocab: 3 };
        const courseCounts = { basics: 12, conversations: 18, grammar: 20, vocab: 15 };
        const courseDurations = { basics: '1h 45m', conversations: '2h 30m', grammar: '3h 10m', vocab: '2h 00m' };
        Object.keys(COURSE_TRACKS).forEach((k) => {
          COURSE_TRACKS[k].modules = window.SpeakQuestContentData.buildTrackModules(COURSE_TRACKS[k].modules, courseCounts[k] || 15, k + '_m', courseFlavors[k] || 0);
          COURSE_TRACKS[k].duration = courseDurations[k] || '2h 00m';
        });
        const topicFlavors = { topic_travel: 1, topic_work: 2, topic_daily: 0, topic_confidence: 3 };
        Object.keys(TOPIC_TRACKS).forEach((k) => {
          TOPIC_TRACKS[k].modules = window.SpeakQuestContentData.buildTrackModules(TOPIC_TRACKS[k].modules, 12, k + '_m', topicFlavors[k] || 0);
          TOPIC_TRACKS[k].duration = '1h 45m';
          TOPIC_TRACKS[k].badge = (TOPIC_TRACKS[k].badge || '').replace(/\d+\s+Modules/i, '12 Lessons');
          if (TOPIC_TRACKS[k].metaLine) TOPIC_TRACKS[k].metaLine = TOPIC_TRACKS[k].metaLine.replace(/45m|50m/, '1h 45m');
        });
      }

      function getTrackById(id) {
        if (COURSE_TRACKS[id]) return COURSE_TRACKS[id];
        if (TOPIC_TRACKS[id]) return TOPIC_TRACKS[id];
        return COURSE_TRACKS.conversations;
      }
      window.openSqCourseById = function(tid) {
        currentTrackId = tid || 'conversations';
        renderCourseDetail();
        switchScreen('courseDetail');
      };

      const TOPICS_CATALOG = Object.values(TOPIC_TRACKS);

      // Clean blueprint initial completed lessons so Everyday Conversations opens on Lesson 3 of 18
      let completedCourseModules = getJSON('sq_course_modules_done', null);
      if (!completedCourseModules) {
        completedCourseModules = { eb_1: true, ec_1: true, ec_2: true };
        setJSON('sq_course_modules_done', completedCourseModules);
      }
      let tracksCompleted = getJSON('sq_tracks_completed', {});
      let trackMasteryBadges = getJSON('sq_track_mastery_badges', {});
      let lessonQuizDone = getJSON('sq_lesson_quiz_done', {});
      let courseBookmarks = getJSON('sq_course_bookmarks', {});
      let lessonNotesMap = getJSON('sq_lesson_notes', {});

      let currentTrackId = 'conversations';
      let currentModuleIndex = 0;
      let activeStageByTrack = {};
      let lastMascotIdxByTrack = {};
      let currentLearnFilter = 'courses';
      let currentCoursesLevelFilter = 'all';
      let currentCoursesSubfilter = 'all';
      let currentCoursesQuery = '';

      function speakTextClean(txt, rate = 0.92, pitch = 1.0) {
        if (txt && 'speechSynthesis' in window) {
          try {
            window.speechSynthesis.cancel();
            const u = new SpeechSynthesisUtterance(txt);
            u.lang = 'en-US';
            u.rate = rate;
            u.pitch = pitch;
            window.speechSynthesis.speak(u);
          } catch (e) {}
        }
      }
      window.speakTextClean = speakTextClean;

      function speakShortPhrase(txt) {
        speakTextClean(txt, videoDialogueRate || 1.0, 1.0);
      }
      let videoDialogueRate = 1.0;
      let videoDialoguePlaying = false;
      let videoActiveLineIdx = 0;
      let videoPlaybackTimer = null;
      let videoProgressInterval = null;
      let videoSpeakDelayTimer = null;

      function getTurnEstMs(text, rate) {
        const words = String(text || '').split(/\s+/).filter(Boolean).length;
        return Math.max(2100, Math.round((words * 420) / (rate || 1.0)));
      }

      function formatVidClock(totalSec) {
        const s = Math.max(0, Math.round(totalSec));
        const m = Math.floor(s / 60);
        const rem = s % 60;
        return `${m}:${String(rem).padStart(2, '0')}`;
      }

      function escapeVidHtml(s) {
        return String(s == null ? '' : s)
          .replace(/&/g, '&amp;')
          .replace(/</g, '&lt;')
          .replace(/>/g, '&gt;');
      }

      function getDialogueTurns(mod) {
        const raw = String((mod && mod.dialogue) || '').trim();
        const splitSentences = raw.match(/[^.!?]+[.!?]+/g) || [raw];
        const cleanParts = splitSentences.map(s => s.trim()).filter(Boolean);
        const turns = cleanParts.map((text, idx) => ({
          speaker: cleanParts.length > 1 ? (idx % 2 === 0 ? 'Speaker A' : 'Speaker B') : 'Speaker A',
          roleClass: idx % 2 === 0 ? 'a' : 'b',
          text
        }));
        if (turns.length === 1 && mod && mod.practice && mod.practice.trim() !== turns[0].text) {
          turns.push({ speaker: 'Your Turn', roleClass: 'b', text: mod.practice.trim() });
        }
        return turns;
      }

      function stopVideoDialoguePlayback(keepPausedOverlay = false) {
        videoDialoguePlaying = false;
        if (videoPlaybackTimer) { clearTimeout(videoPlaybackTimer); videoPlaybackTimer = null; }
        if (videoProgressInterval) { clearInterval(videoProgressInterval); videoProgressInterval = null; }
        if (videoSpeakDelayTimer) { clearTimeout(videoSpeakDelayTimer); videoSpeakDelayTimer = null; }
        if ('speechSynthesis' in window) {
          try { window.speechSynthesis.cancel(); } catch (e) {}
        }
        const card = document.getElementById('lessonVideoCard');
        const hud = document.getElementById('videoPlayerActiveHud');
        const cap = document.getElementById('videoPlayerCaptionOverlay');
        if (card) card.classList.remove('is-playing');
        if (window.SpeakQuestCharVideo && window.SpeakQuestCharVideo.lesson) {
          window.SpeakQuestCharVideo.lesson.stop(!keepPausedOverlay);
        }
        if (!keepPausedOverlay) {
          if (card) card.classList.remove('sq-video-fullscreen');
          const fsBtn = document.getElementById('videoFullscreenBtn');
          if (fsBtn) fsBtn.textContent = '⛶';
          if (hud) hud.style.display = 'none';
          if (cap) cap.style.display = 'none';
        }
        const playBtn = document.getElementById('videoPlayOverlayBtn');
        const seqBtn = document.getElementById('videoPlaySeqBtn');
        if (playBtn) playBtn.textContent = '▶';
        if (seqBtn) seqBtn.textContent = '▶';
      }

      window.stopVideoDialoguePlayback = stopVideoDialoguePlayback;

      function getTrackProgress(track) {
        const done = track.modules.filter(m => completedCourseModules[m.id]).length;
        const total = track.modules.length;
        const pct = Math.round((done / total) * 100);
        return { done, total, pct };
      }

      function getCourseTrackCardMeta(track) {
        const cardMap = {
          basics: { cardId: 'trackBasicsCard', fillId: 'trackFillBasics', metaId: 'trackMetaBasics', baseMeta: '🌱 Beginner • ⏱ 1h 45m • +100 XP' },
          conversations: { cardId: 'trackConversationsCard', fillId: 'trackFillConversations', metaId: 'trackMetaConversations', baseMeta: '💬 Practical • ⏱ 2h 30m • +100 XP' },
          grammar: { cardId: 'trackGrammarCard', fillId: 'trackFillGrammar', metaId: 'trackMetaGrammar', baseMeta: '✍️ Structure • ⏱ 3h 10m • +100 XP' },
          vocab: { cardId: 'trackVocabCard', fillId: 'trackFillVocab', metaId: 'trackMetaVocab', baseMeta: '📚 Collocations • ⏱ 2h 00m • +100 XP' }
        };
        return cardMap[track.id];
      }

      // Sync Courses Hub: Hero Summary + Search/Filters + Cards + Situational Topics + Goal/Level My Plan
      let lastLearnHubSig = '';
      function renderLearnHub() {
        const isGuest = !!(window.SpeakQuestAuthEngine && window.SpeakQuestAuthEngine.isGuestTrial());
        const q = currentCoursesQuery.trim().toLowerCase();
        const doneModsSig = Object.keys(completedCourseModules).filter(k => completedCourseModules[k]).sort().join(',');
        const doneTracksSig = Object.keys(tracksCompleted).filter(k => tracksCompleted[k]).sort().join(',');
        const badgesSig = Object.keys(trackMasteryBadges).filter(k => trackMasteryBadges[k]).sort().join(',');
        const bmSig = Object.keys(courseBookmarks).filter(k => courseBookmarks[k]).sort().join(',');
        const reviewSig = window.SpeakQuestReviewEngine ? window.SpeakQuestReviewEngine.getAll().length : 0;
        const learnHubSig = `${currentLearnFilter}|${currentCoursesLevelFilter}|${q}|${currentCoursesSubfilter}|${isGuest}|${doneModsSig}|${doneTracksSig}|${badgesSig}|${bmSig}|${reviewSig}|${localStorage.getItem('sq_user_level') || ''}|${localStorage.getItem('sq_user_goal') || ''}|${localStorage.getItem('sq_user_xp') || '0'}`;
        if (learnHubSig === lastLearnHubSig) return;
        lastLearnHubSig = learnHubSig;
        const matchesTrackFilter = (track, done, total) => {
          const hay = `${track.title} ${track.sub || ''} ${track.desc || ''} ${track.modules.map(m => m.title).join(' ')}`.toLowerCase();
          const matchesSearch = !q || hay.includes(q);
          const matchesLevel = currentCoursesLevelFilter === 'all' || (track.level || 'intermediate') === currentCoursesLevelFilter;
          const matchesSub =
            currentCoursesSubfilter === 'all' ||
            (currentCoursesSubfilter === 'in_progress' && done > 0 && done < total) ||
            (currentCoursesSubfilter === 'saved' && !!courseBookmarks[track.id]) ||
            (currentCoursesSubfilter === 'done' && done === total);
          return matchesSearch && matchesLevel && matchesSub;
        };

        let overallDone = 0;
        let overallTotal = 0;
        let visibleCoursesCount = 0;

        Object.values(COURSE_TRACKS).forEach(track => {
          const { done, total, pct } = getTrackProgress(track);
          overallDone += done;
          overallTotal += total;
          const badge = document.getElementById(track.badgeId);
          if (badge) badge.textContent = `📖 ${total} Lessons`;

          const meta = getCourseTrackCardMeta(track);
          if (meta) {
            const fillEl = document.getElementById(meta.fillId);
            if (fillEl) fillEl.style.width = `${pct}%`;
            const metaEl = document.getElementById(meta.metaId);
            if (metaEl) metaEl.textContent = isGuest ? `${meta.baseMeta} • 🔓 2 Free` : meta.baseMeta;

            const cardEl = document.getElementById(meta.cardId);
            if (cardEl) {
              const bmBtn = cardEl.querySelector('.sq-card-bm-btn');
              if (bmBtn) bmBtn.textContent = courseBookmarks[track.id] ? '⭐' : '🔖';
              const show = matchesTrackFilter(track, done, total);
              cardEl.style.display = show ? 'flex' : 'none';
              if (show) visibleCoursesCount++;
            }
          }
        });

        let topicsDone = 0;
        let topicsTotal = 0;
        let visibleTopicsCount = 0;
        let nextTopicRec = null;
        const topicsPanel = document.getElementById('learnTopicsListPanel');
        if (topicsPanel) topicsPanel.innerHTML = '';

        TOPICS_CATALOG.forEach(tp => {
          const fullTopic = getTrackById(tp.id);
          const prog = getTrackProgress(fullTopic);
          topicsDone += prog.done;
          topicsTotal += prog.total;
          if (!nextTopicRec) {
            const mIdx = fullTopic.modules.findIndex((m, i) => {
              const unlocked = !window.SpeakQuestAuthEngine || window.SpeakQuestAuthEngine.canAccessIndex(i);
              return unlocked && !completedCourseModules[m.id];
            });
            if (mIdx !== -1) nextTopicRec = { trackId: tp.id, modIdx: mIdx, title: fullTopic.modules[mIdx].title, done: false };
          }
          if (topicsPanel && currentLearnFilter === 'topics') {
            const showTopic = matchesTrackFilter(fullTopic, prog.done, prog.total);
            if (showTopic) visibleTopicsCount++;
            const card = document.createElement('div');
            card.className = 'course-track-card';
            card.dataset.topic = tp.id;
            card.style.display = showTopic ? 'flex' : 'none';
            const metaText = isGuest ? `${tp.metaLine} • 🔓 2 Free` : tp.metaLine;
            card.innerHTML = `
              <div class="track-thumb-frame"><img src="${tp.heroImg}" alt="${tp.title}"></div>
              <div class="track-info-col">
                <div class="sq-track-title-row">
                  <span class="track-title">${tp.title}</span>
                  <button type="button" class="sq-card-bm-btn" data-bm-track="${tp.id}" aria-label="Bookmark ${tp.title}">${courseBookmarks[tp.id] ? '⭐' : '🔖'}</button>
                </div>
                <span class="track-sub">${tp.sub}</span>
                <span class="sq-track-meta-line">${metaText}</span>
                <div class="sq-track-mini-bar"><div class="sq-track-mini-fill" style="width:${prog.pct}%"></div></div>
                <span class="track-badge">${tp.badge} • ${prog.done}/${prog.total} Done</span>
              </div>
              <div class="track-chevron-btn">›</div>
            `;
            const bmBtn = card.querySelector('.sq-card-bm-btn');
            if (bmBtn) {
              bmBtn.onclick = (e) => {
                e.stopPropagation();
                courseBookmarks[tp.id] = !courseBookmarks[tp.id];
                setJSON('sq_course_bookmarks', courseBookmarks);
                if (window.sounds?.playBubble) window.sounds.playBubble();
                renderLearnHub();
                if (typeof showToast === 'function') {
                  showToast(courseBookmarks[tp.id] ? 'Saved to My Plan ⭐' : 'Removed from bookmarks', '🔖');
                }
              };
            }
            card.onclick = () => {
              if (window.sounds?.playBubble) window.sounds.playBubble();
              currentTrackId = tp.id;
              renderCourseDetail();
              switchScreen('courseDetail');
            };
            topicsPanel.appendChild(card);
          }
        });

        // Hero Summary + Search Placeholder adapt cleanly for Courses vs Topics
        const isTopicsTab = currentLearnFilter === 'topics';
        const activeDone = isTopicsTab ? topicsDone : overallDone;
        const activeTotal = isTopicsTab ? topicsTotal : overallTotal;
        const activePct = activeTotal ? Math.round((activeDone / activeTotal) * 100) : 0;
        const bonusCount = isTopicsTab
          ? TOPICS_CATALOG.filter(t => tracksCompleted[t.id]).length
          : Object.keys(COURSE_TRACKS).filter(k => tracksCompleted[k]).length;
        const activeXp = activeDone * 25 + bonusCount * 50;

        const eyebrowEl = document.querySelector('#coursesHeroSummary .sq-chs-eyebrow');
        const statEl = document.getElementById('coursesOverallStat');
        const xpEl = document.getElementById('coursesEarnedXpPill');
        const barEl = document.getElementById('coursesOverallBarFill');
        if (eyebrowEl) eyebrowEl.textContent = isTopicsTab ? 'SITUATIONAL TOPICS' : 'CURRICULUM PROGRESS';
        if (statEl) statEl.textContent = isTopicsTab
          ? `${activeDone} / ${activeTotal} Topic Modules • ${activePct}%`
          : `${activeDone} / ${activeTotal} Modules • ${activePct}%`;
        if (xpEl) xpEl.textContent = isTopicsTab ? `⭐ ${activeXp} Topic XP` : `⭐ ${activeXp} Course XP`;
        if (barEl) barEl.style.width = `${activePct}%`;

        const resumeBtn = document.getElementById('coursesQuickResumeBtn');
        const resumeTxt = document.getElementById('coursesQuickResumeText');
        if (resumeBtn && resumeTxt) {
          if (isTopicsTab) {
            const firstTopic = getTrackById(TOPICS_CATALOG[0].id);
            const tRec = nextTopicRec || { trackId: firstTopic.id, modIdx: 0, title: firstTopic.modules[0].title, done: true };
            resumeTxt.textContent = tRec.done ? `🔁 Review Topic: ${tRec.title}` : `▶ Resume Topic: ${tRec.title}`;
            resumeBtn.onclick = () => {
              if (window.sounds?.playBubble) window.sounds.playBubble();
              currentTrackId = tRec.trackId;
              currentModuleIndex = tRec.modIdx;
              renderVideoLesson();
              switchScreen('videoLesson');
            };
          } else {
            const rec = typeof window.getNextCourseRecommendation === 'function' ? window.getNextCourseRecommendation() : null;
            if (rec) {
              resumeTxt.textContent = rec.done ? `🔁 Review: ${rec.title}` : `▶ Resume: ${rec.title}`;
              resumeBtn.onclick = () => {
                if (window.sounds?.playBubble) window.sounds.playBubble();
                if (typeof window.openRecommendedCourseModule === 'function') window.openRecommendedCourseModule();
              };
            }
          }
        }

        const coursesPanel = document.getElementById('learnCoursesListPanel');
        const planPanel = document.getElementById('learnMyPlanPanel');
        const toolbar = document.getElementById('coursesToolbar');
        const searchInputEl = document.getElementById('coursesSearchInput');
        if (searchInputEl) {
          searchInputEl.placeholder = isTopicsTab
            ? '🔍 Search topics or real-life situations...'
            : '🔍 Search courses or lessons...';
        }
        if (toolbar) toolbar.style.display = (currentLearnFilter === 'courses' || currentLearnFilter === 'topics') ? 'flex' : 'none';

        if (coursesPanel) {
          coursesPanel.style.display = currentLearnFilter === 'courses' ? 'flex' : 'none';
          let emptyEl = document.getElementById('coursesEmptySearchNote');
          if (visibleCoursesCount === 0) {
            if (!emptyEl) {
              emptyEl = document.createElement('p');
              emptyEl.id = 'coursesEmptySearchNote';
              emptyEl.className = 'sq-sheet-row-sub';
              emptyEl.style.cssText = 'text-align:center; padding:18px 8px;';
              emptyEl.textContent = 'No courses match that filter yet. Tap "All" or clear your search.';
              coursesPanel.appendChild(emptyEl);
            }
          } else if (emptyEl) {
            emptyEl.remove();
          }
        }
        if (topicsPanel) {
          topicsPanel.style.display = currentLearnFilter === 'topics' ? 'flex' : 'none';
          if (currentLearnFilter === 'topics' && visibleTopicsCount === 0) {
            const emptyTop = document.createElement('p');
            emptyTop.className = 'sq-sheet-row-sub';
            emptyTop.style.cssText = 'text-align:center; padding:18px 8px;';
            emptyTop.textContent = 'No topics match that filter yet. Tap "All" or clear your search.';
            topicsPanel.appendChild(emptyTop);
          }
        }

        // Direct Matching Lessons Quick-Jump Results when user searches inside Courses or Topics
        const matchLessonsPanel = document.getElementById('coursesMatchingLessonsPanel');
        if (matchLessonsPanel) {
          if (q.length >= 2 && (currentLearnFilter === 'courses' || currentLearnFilter === 'topics')) {
            const trackPool = currentLearnFilter === 'topics' ? TOPICS_CATALOG : Object.values(COURSE_TRACKS);
            const matchedLessons = [];
            trackPool.forEach(tr => {
              if (currentCoursesLevelFilter !== 'all' && (tr.level || 'intermediate') !== currentCoursesLevelFilter) return;
              tr.modules.forEach((m, idx) => {
                const modHay = `${m.title} ${m.tip || ''} ${m.dialogue || ''} ${(m.vocabSpotlight || []).map(v => v.phrase).join(' ')}`.toLowerCase();
                if (modHay.includes(q)) {
                  matchedLessons.push({ track: tr, mod: m, idx });
                }
              });
            });
            if (matchedLessons.length > 0) {
              matchLessonsPanel.style.display = 'flex';
              matchLessonsPanel.innerHTML = `
                <div class="sq-ml-header">🎯 Matching Lessons (${matchedLessons.length})</div>
                ${matchedLessons.slice(0, 6).map(item => `
                  <button type="button" class="sq-ml-row" data-jump-track="${item.track.id}" data-jump-idx="${item.idx}">
                    <span class="sq-ml-left">
                      <strong>${item.mod.title}</strong>
                      <span>${item.track.title} • Lesson ${item.idx + 1} (${item.mod.durationMin || 5} min)</span>
                    </span>
                    <span class="sq-ml-go">${completedCourseModules[item.mod.id] ? '✓ Review ➔' : 'Start ➔'}</span>
                  </button>
                `).join('')}
              `;
              matchLessonsPanel.querySelectorAll('.sq-ml-row').forEach(btn => {
                btn.onclick = () => {
                  const tId = btn.dataset.jumpTrack;
                  const mIdx = parseInt(btn.dataset.jumpIdx || '0', 10);
                  if (window.SpeakQuestAuthEngine && !window.SpeakQuestAuthEngine.canAccessIndex(mIdx)) {
                    window.SpeakQuestAuthEngine.promptUpgrade('Modules 3–4 unlock free when you create an account!');
                    return;
                  }
                  if (window.sounds?.playBubble) window.sounds.playBubble();
                  currentTrackId = tId;
                  currentModuleIndex = mIdx;
                  renderVideoLesson();
                  switchScreen('videoLesson');
                };
              });
            } else {
              matchLessonsPanel.style.display = 'none';
              matchLessonsPanel.innerHTML = '';
            }
          } else {
            matchLessonsPanel.style.display = 'none';
            matchLessonsPanel.innerHTML = '';
          }
        }
        if (planPanel) planPanel.style.display = currentLearnFilter === 'plan' ? 'flex' : 'none';

        if (currentLearnFilter === 'plan' && planPanel) {
          const lvl = localStorage.getItem('sq_user_level') || 'intermediate';
          const goal = localStorage.getItem('sq_user_goal') || 'speak';
          const lvlLabels = { beginner: 'Beginner 🌱', intermediate: 'Intermediate 🚀', advanced: 'Advanced 👑' };
          const goalLabels = { speak: '🗣️ Speak', vocab: '📚 Vocab', grammar: '✍️ Grammar', work: '💼 Work' };
          const goalTrackMap = {
            vocab: 'vocab',
            grammar: 'grammar',
            work: 'topic_work',
            studies: 'grammar',
            speak: lvl === 'beginner' ? 'basics' : 'conversations'
          };
          const primaryId = goalTrackMap[goal] || (lvl === 'beginner' ? 'basics' : (lvl === 'advanced' ? 'grammar' : 'conversations'));
          const recTrack = getTrackById(primaryId);
          const secondaryId = primaryId === 'conversations' ? 'vocab' : 'conversations';
          const secTrack = getTrackById(secondaryId);
          const prog = getTrackProgress(recTrack);
          const secProg = getTrackProgress(secTrack);

          const nextRecIdx = Math.max(0, recTrack.modules.findIndex(m => !completedCourseModules[m.id]));
          const nextRecMod = recTrack.modules[nextRecIdx] || recTrack.modules[0];
          const reviewItems = window.SpeakQuestReviewEngine ? window.SpeakQuestReviewEngine.getAll() : [];
          const todayKey = new Date().toISOString().slice(0, 10);
          const xpHist = getJSON('sq_xp_history', {});
          const todayXp = parseInt(xpHist[todayKey] || '0', 10);
          const step1Done = Object.keys(completedCourseModules).some(k => completedCourseModules[k]);
          const step2Done = reviewItems.length === 0 && todayXp > 0;
          const step3Done = todayXp >= 20;
          const routineDone = [step1Done, step2Done, step3Done].filter(Boolean).length;

          const bookmarkedTracks = [...Object.values(COURSE_TRACKS), ...TOPICS_CATALOG.map(t => getTrackById(t.id))]
            .filter(t => courseBookmarks[t.id]);

          let planHtml = `
            <div class="plan-focus-banner">
              <span class="plan-focus-badge">✨ PERSONALIZED • ${lvlLabels[lvl] || 'Intermediate 🚀'}</span>
              <h3 class="plan-focus-title">Recommended Focus: ${recTrack.title}</h3>
              <p class="plan-focus-sub">${prog.done}/${prog.total} modules completed (${prog.pct}%). Finish 1 module today to earn +25 XP!</p>
            </div>

            <div class="sq-plan-routine-card">
              <div class="sq-plan-routine-head">
                <strong>📅 Today's 3-Step Study Routine</strong>
                <span class="sq-plan-routine-pill">${routineDone}/3 Done</span>
              </div>
              <button type="button" class="sq-routine-step-btn" id="planStepLessonBtn">
                <span class="sq-rs-check ${step1Done ? 'done' : ''}">${step1Done ? '✓' : '1'}</span>
                <span class="sq-rs-copy"><strong>1 Guided Lesson</strong><span>${nextRecMod ? nextRecMod.title : recTrack.title} (+25 XP)</span></span>
                <span class="sq-rs-go">➔</span>
              </button>
              <button type="button" class="sq-routine-step-btn" id="planStepReviewBtn">
                <span class="sq-rs-check ${step2Done ? 'done' : ''}">${step2Done ? '✓' : '2'}</span>
                <span class="sq-rs-copy"><strong>Smart Mistakes Review</strong><span>${reviewItems.length > 0 ? `${reviewItems.length} saved item(s) due (+10 XP each)` : '0 mistakes queued — Vocab Booster'}</span></span>
                <span class="sq-rs-go">➔</span>
              </button>
              <button type="button" class="sq-routine-step-btn" id="planStepSpeakBtn">
                <span class="sq-rs-check ${step3Done ? 'done' : ''}">${step3Done ? '✓' : '3'}</span>
                <span class="sq-rs-copy"><strong>Speaking Studio / AI Roleplay</strong><span>Practice 1 real sentence aloud (+15 XP)</span></span>
                <span class="sq-rs-go">➔</span>
              </button>
            </div>

            <div class="sq-plan-chips-card">
              <div class="sq-pc-label">Adjust Level &amp; Focus Goal</div>
              <div class="sq-pc-row" id="planLevelSwitchRow">
                ${Object.entries(lvlLabels).map(([k, v]) => `<button type="button" class="sq-pc-chip ${lvl === k ? 'active' : ''}" data-plan-lvl="${k}">${v}</button>`).join('')}
              </div>
              <div class="sq-pc-row" id="planGoalSwitchRow">
                ${Object.entries(goalLabels).map(([k, v]) => `<button type="button" class="sq-pc-chip ${goal === k ? 'active' : ''}" data-plan-goal="${k}">${v}</button>`).join('')}
              </div>
            </div>

            <div class="course-track-card" data-open-track="${recTrack.id}">
              <div class="track-thumb-frame"><img src="${recTrack.heroImg}" alt="${recTrack.title}"></div>
              <div class="track-info-col">
                <span class="track-title">1. Primary: ${recTrack.title}</span>
                <span class="track-sub">${recTrack.duration} • Guided Lesson + Quick Check</span>
                <span class="track-badge">🚀 Resume (${prog.pct}%)</span>
              </div>
              <div class="track-chevron-btn">›</div>
            </div>
            <div class="course-track-card" data-open-track="${secTrack.id}">
              <div class="track-thumb-frame"><img src="${secTrack.heroImg}" alt="${secTrack.title}"></div>
              <div class="track-info-col">
                <span class="track-title">2. Skill Booster: ${secTrack.title}</span>
                <span class="track-sub">${secTrack.duration} • Complementary Practice</span>
                <span class="track-badge">📖 ${secProg.done}/${secProg.total} Done</span>
              </div>
              <div class="track-chevron-btn">›</div>
            </div>
          `;

          if (bookmarkedTracks.length > 0) {
            bookmarkedTracks.forEach(bt => {
              if (bt.id === recTrack.id || bt.id === secTrack.id) return;
              const bp = getTrackProgress(bt);
              planHtml += `
                <div class="course-track-card" data-open-track="${bt.id}">
                  <div class="track-thumb-frame"><img src="${bt.heroImg}" alt="${bt.title}"></div>
                  <div class="track-info-col">
                    <span class="track-title">⭐ ${bt.title}</span>
                    <span class="track-sub">Saved Bookmark</span>
                    <span class="track-badge">📖 ${bp.done}/${bp.total} Done</span>
                  </div>
                  <div class="track-chevron-btn">›</div>
                </div>
              `;
            });
          }

          planPanel.innerHTML = planHtml;
          planPanel.querySelectorAll('[data-open-track]').forEach(el => {
            el.onclick = () => {
              if (window.sounds?.playBubble) window.sounds.playBubble();
              currentTrackId = el.dataset.openTrack;
              renderCourseDetail();
              switchScreen('courseDetail');
            };
          });
          const pLesson = document.getElementById('planStepLessonBtn');
          if (pLesson) {
            pLesson.onclick = () => {
              if (window.SpeakQuestAuthEngine && !window.SpeakQuestAuthEngine.canAccessIndex(nextRecIdx)) {
                window.SpeakQuestAuthEngine.promptUpgrade('Modules 3–4 unlock free when you create an account!');
                return;
              }
              currentTrackId = recTrack.id;
              currentModuleIndex = nextRecIdx;
              renderVideoLesson();
              switchScreen('videoLesson');
            };
          }
          const pReview = document.getElementById('planStepReviewBtn');
          if (pReview) {
            pReview.onclick = () => {
              if (reviewItems.length > 0 && window.SpeakQuestReviewEngine && typeof window.SpeakQuestReviewEngine.openSheet === 'function') {
                window.SpeakQuestReviewEngine.openSheet();
              } else {
                switchScreen('vocabBuilder');
              }
            };
          }
          const pSpeak = document.getElementById('planStepSpeakBtn');
          if (pSpeak) {
            pSpeak.onclick = () => switchScreen('practiceSpeaking');
          }
          planPanel.querySelectorAll('[data-plan-lvl]').forEach(btn => {
            btn.onclick = () => {
              const targetLvl = btn.dataset.planLvl;
              if (window.SpeakQuestAuthEngine && !window.SpeakQuestAuthEngine.canAccessLevel(targetLvl)) {
                window.SpeakQuestAuthEngine.promptUpgrade('Create a free account to unlock Intermediate & Advanced levels!');
                return;
              }
              localStorage.setItem('sq_user_level', targetLvl);
              if (typeof window.refreshMultiLevelLessons === 'function') window.refreshMultiLevelLessons();
              if (typeof window.syncHomeGoalAndStreak === 'function') window.syncHomeGoalAndStreak();
              lastLearnHubSig = '';
              renderLearnHub();
              if (typeof showToast === 'function') showToast(`Study plan updated to ${lvlLabels[targetLvl]}`, '✨');
            };
          });
          planPanel.querySelectorAll('[data-plan-goal]').forEach(btn => {
            btn.onclick = () => {
              const g = btn.dataset.planGoal;
              localStorage.setItem('sq_user_goal', g);
              if (typeof window.syncHomeGoalAndStreak === 'function') window.syncHomeGoalAndStreak();
              lastLearnHubSig = '';
              renderLearnHub();
              if (typeof showToast === 'function') showToast(`Focus goal set to ${goalLabels[g]}`, '🎯');
            };
          });
        }
      }

      // Render Screen 7: Course Detail Overview
      function renderCourseDetail() {
        const track = getTrackById(currentTrackId);
        const { done, total, pct } = getTrackProgress(track);

        const heroImg = document.getElementById('courseDetailHeroImg');
        const titleEl = document.getElementById('courseDetailTitle');
        const statsEl = document.getElementById('courseDetailStatsLine');
        const descEl = document.getElementById('courseDetailDesc');
        const progText = document.getElementById('courseDetailProgText');
        const progFill = document.getElementById('courseDetailProgFill');
        const bonusPill = document.getElementById('courseDetailBonusPill');
        const bmBtn = document.getElementById('courseBookmarkBtn');
        const modulesList = document.getElementById('courseDetailModulesList');
        const lessonsHead = document.getElementById('courseDetailLessonsHeading');

        if (heroImg) heroImg.src = track.heroImg;
        if (titleEl) titleEl.textContent = track.title;
        if (statsEl) statsEl.innerHTML = `<span>📖 ${total} Lessons</span><span>•</span><span>⏱ ${track.duration}</span>`;
        if (descEl) descEl.textContent = track.desc;
        if (lessonsHead) lessonsHead.textContent = `Lessons (${total})`;
        if (progText) progText.textContent = `${done} / ${total} Lessons (${pct}%)`;
        if (progFill) progFill.style.width = `${pct}%`;

        let firstIncompleteIdx = track.modules.findIndex(m => !completedCourseModules[m.id]);
        if (firstIncompleteIdx === -1) firstIncompleteIdx = 0;

        if (modulesList) {
          modulesList.classList.remove('sq-saga-mode');
          modulesList.innerHTML = track.modules.map((mod, idx) => {
            const isDone = !!completedCourseModules[mod.id];
            const isCurrent = !isDone && idx === firstIncompleteIdx;
            const rowCls = isCurrent ? 'lesson-module-row active-lesson-row' : 'lesson-module-row';
            const badgeCls = isCurrent ? 'lesson-num-badge active' : 'lesson-num-badge';
            const statusHtml = isDone
              ? '<span class="lesson-status-icon done">✓</span>'
              : `<span class="lesson-status-icon ${isCurrent ? 'active' : ''}">▶</span>`;
            return `
              <div class="${rowCls}" data-mod-idx="${idx}">
                <div class="lesson-left-wrap">
                  <span class="${badgeCls}">${idx + 1}</span>
                  <span class="lesson-module-title">${mod.title}</span>
                </div>
                ${statusHtml}
              </div>
            `;
          }).join('');

          modulesList.querySelectorAll('.lesson-module-row').forEach(row => {
            row.onclick = () => {
              const mIdx = parseInt(row.dataset.modIdx || '0', 10);
              if (window.sounds?.playBubble) window.sounds.playBubble();
              if (typeof triggerHaptic === 'function') triggerHaptic('tap');
              currentModuleIndex = mIdx;
              renderVideoLesson();
              switchScreen('videoLesson');
            };
          });
        }
      }

      function getModuleQuizQuestions(mod) {
        const bank = {
          eb_1: [
            { q: 'Which phrase sounds warmer in a polite request?', opts: ['"Thank you" + "Please"', '"Give me now"', '"Tell fast"'], ans: 0, exp: 'Pairing Thank you and Please makes everyday English sound immediately welcoming.' },
            { q: 'What helps greetings sound clearer and friendlier?', opts: ['Speaking in a monotone whisper', 'Smiling subtly while speaking', 'Skipping vowels quickly'], ans: 1, exp: 'Smiling lightly lifts vocal tone and improves listener warmth.' }
          ],
          ec_1: [
            { q: 'Which words carry natural emphasis in "It is great to finally meet you"?', opts: ['"is" and "to"', '"great" and "finally"', '"it" only'], ans: 1, exp: 'Stressing content words like great and finally builds natural enthusiasm.' },
            { q: 'How can you reply warmly after someone introduces themselves?', opts: ['"Likewise, great to meet you!"', '"No comment."', '"Wait outside."'], ans: 0, exp: '"Likewise" warmly mirrors their greeting.' }
          ],
          ge_1: [
            { q: 'Which tense describes a daily habit ("usually" / "every day")?', opts: ['Present Continuous (-ing)', 'Present Simple', 'Future Perfect'], ans: 1, exp: 'Use Present Simple for routines ("I usually take the train").' },
            { q: 'Which sentence is correct for right now?', opts: ['"Today I am working from home."', '"Today I working from home."', '"Usually I am take the train."'], ans: 0, exp: 'Use "am/is/are + verb-ing" for temporary actions happening today.' }
          ],
          tt_1: [
            { q: 'Which phrase politely asks for a window seat?', opts: ['"Give me 14A."', '"Could I request a window seat if available?"', '"Window seat only."'], ans: 1, exp: '"Could I request... if available?" sounds natural and courteous at check-in.' },
            { q: 'Where do passengers go right after getting a boarding pass?', opts: ['Baggage pickup', 'Security screening', 'Exit doors'], ans: 1, exp: 'Ask "Which way is security screening?" right after check-in.' }
          ],
          tw_1: [
            { q: 'How should a strong 30-second interview intro flow?', opts: ['Childhood -> Vacation -> Salary', 'Background -> Measurable Result -> Motivation', 'Only job title'], ans: 1, exp: 'Pairing recent experience with one clear metric and motivation keeps answers sharp.' },
            { q: 'Which phrase opens an experience summary naturally?', opts: ['"Over the past three years, I have led..."', '"Years ago maybe I work..."', '"No idea about work."'], ans: 0, exp: 'Use Present Perfect ("have led") to link past years directly to now.' }
          ],
          td_1: [
            { q: 'How do you politely ask a kitchen to leave out spicy sauce?', opts: ['"Could you hold the spicy sauce, please?"', '"No sauce bad!"', '"Sauce wrong."'], ans: 0, exp: '"Hold the..." means leave that ingredient off cleanly.' },
            { q: 'What does "on the side" mean when ordering food?', opts: ['Served in a separate small cup/dish', 'Double the spice', 'Cancelled from the order'], ans: 0, exp: 'Ask for sauce "on the side" when you want to control how much you add.' }
          ],
          tc_1: [
            { q: 'Which starter feels natural at a workshop or meetup?', opts: ['"Why are you here?"', '"Is this your first time here? How did you hear about it?"', '"Tell me your secrets."'], ans: 1, exp: 'Shared-context questions start warm conversations smoothly.' },
            { q: 'How can you politely stay connected afterward?', opts: ['"I would love the link after the session!"', '"Do not talk to me."', '"Send everything now."'], ans: 0, exp: 'Expressing interest in a shared resource keeps follow-up effortless.' }
          ]
        };
        if (bank[mod.id]) return bank[mod.id];
        const t0 = (mod.takeaways && mod.takeaways[0]) || mod.title;
        return [
          { q: `What is the key focus of "${mod.title}"?`, opts: [t0, 'Avoid speaking full sentences', 'Use slang in formal meetings'], ans: 0, exp: mod.tip },
          { q: 'Which sentence is the recommended practice line from this lesson?', opts: [mod.practice, 'Never ask follow-up questions.', 'Skip greetings entirely.'], ans: 0, exp: `Practice saying "${mod.practice}" clearly aloud.` }
        ];
      }

      function openTrackMasteryModal(track) {
        if (typeof window.openSqSheet !== 'function') return;
        const sampled = track.modules.length <= 5
          ? track.modules
          : [
              track.modules[0],
              track.modules[Math.floor(track.modules.length * 0.25)],
              track.modules[Math.floor(track.modules.length * 0.5)],
              track.modules[Math.floor(track.modules.length * 0.75)],
              track.modules[track.modules.length - 1]
            ];
        const qs = sampled.map((m, idx) => {
          const mq = getModuleQuizQuestions(m)[0];
          return { modTitle: m.title, ...mq, idx };
        });
        const answers = {};
        const renderQuizSheet = () => {
          const html = `
            <div class="sq-mastery-quiz-wrap">
              <p class="sq-sheet-row-sub" style="margin-bottom:8px;">Answer 1 key check from each lesson in <strong>${track.title}</strong> to unlock your Mastery Badge (+30 XP).</p>
              ${qs.map((item, qIdx) => `
                <div class="sq-vp-q-block" data-tm-idx="${qIdx}" style="margin-bottom:10px;">
                  <p class="sq-vp-q-text">${qIdx + 1}. (${item.modTitle}) ${item.q}</p>
                  <div class="sq-vp-q-opts">
                    ${item.opts.map((opt, oIdx) => `<button type="button" class="sq-vp-quiz-opt" data-tm-opt="${oIdx}">${opt}</button>`).join('')}
                  </div>
                  <p class="sq-vp-q-explain" style="display:none;"></p>
                </div>
              `).join('')}
              <div id="trackMasteryResultBar" style="font-size:0.82rem; font-weight:800; color:#7C3AED; text-align:center; padding:6px 0;">0 / ${qs.length} Answered</div>
            </div>
          `;
          window.openSqSheet(`🎯 ${track.title} Mastery Check`, html);
          const body = document.getElementById('sqSheetBody');
          if (!body) return;
          body.querySelectorAll('[data-tm-idx]').forEach(block => {
            const qIdx = parseInt(block.dataset.tmIdx || '0', 10);
            const item = qs[qIdx];
            const explain = block.querySelector('.sq-vp-q-explain');
            block.querySelectorAll('[data-tm-opt]').forEach(btn => {
              btn.onclick = () => {
                const oIdx = parseInt(btn.dataset.tmOpt || '0', 10);
                const ok = oIdx === item.ans;
                block.querySelectorAll('[data-tm-opt]').forEach((b, i) => {
                  b.classList.toggle('correct', i === item.ans);
                  b.classList.toggle('wrong', i === oIdx && !ok);
                });
                if (explain) {
                  explain.style.display = 'block';
                  explain.textContent = `${ok ? '✓ Correct!' : '💡 Tip:'} ${item.exp}`;
                }
                answers[qIdx] = ok;
                const count = Object.keys(answers).length;
                const score = Object.values(answers).filter(Boolean).length;
                const resBar = document.getElementById('trackMasteryResultBar');
                if (resBar) resBar.textContent = `${count} / ${qs.length} Answered • ${score} Correct`;
                if (count === qs.length) {
                  const firstWin = !trackMasteryBadges[track.id];
                  trackMasteryBadges[track.id] = { title: track.title, score, total: qs.length, date: new Date().toISOString().slice(0, 10) };
                  setJSON('sq_track_mastery_badges', trackMasteryBadges);
                  lastLearnHubSig = '';
                  lastProgressAnalyticsSig = '';
                  renderCourseDetail();
                  if (typeof window.syncProgressAnalytics === 'function') window.syncProgressAnalytics();
                  if (resBar) resBar.innerHTML = `🏆 Mastery Badge Unlocked (${score}/${qs.length})!`;
                  if (firstWin && typeof window.awardLearningXP === 'function') {
                    window.awardLearningXP(30, `🏆 ${track.title} Mastery Badge Earned (+30 XP)!`);
                  }
                  if (typeof window.renderZippyTo === 'function') {
          window.renderZippyTo('rewardZippyMount', 'excited', 64);
        }
        if (typeof triggerConfetti === 'function') triggerConfetti();
                }
              };
            });
          });
        };
        renderQuizSheet();
      }

      function renderInlinePracticePanel(mod) {
        const phraseEl = document.getElementById('videoPracticeTargetPhrase');
        const fbEl = document.getElementById('videoPracticeSpeakFeedback');
        const quizBox = document.getElementById('videoPracticeQuizContainer');
        const statusEl = document.getElementById('videoPracticeQuizStatus');
        if (phraseEl) phraseEl.textContent = mod.practice;
        if (fbEl) fbEl.textContent = '';

        const questions = getModuleQuizQuestions(mod);
        const answered = {};
        const syncScore = () => {
          const count = Object.keys(answered).length;
          if (statusEl) statusEl.textContent = `${count}/${questions.length} Answered`;
          if (count === questions.length && !lessonQuizDone[mod.id]) {
            lessonQuizDone[mod.id] = true;
            setJSON('sq_lesson_quiz_done', lessonQuizDone);
            try {
              const qCount = parseInt(localStorage.getItem('sq_quizzes_done') || '0', 10) + 1;
              localStorage.setItem('sq_quizzes_done', String(qCount));
            } catch (e) {}
            if (typeof window.awardLearningXP === 'function') {
              window.awardLearningXP(10, `Quiz Check Passed for "${mod.title}" (+10 XP)!`);
            }
          }
        };
        if (statusEl) statusEl.textContent = lessonQuizDone[mod.id] ? '✓ Passed (+10 XP)' : `0/${questions.length} Answered`;

        if (quizBox) {
          quizBox.innerHTML = questions.map((item, qIdx) => `
            <div class="sq-vp-q-block" data-q-idx="${qIdx}">
              <p class="sq-vp-q-text">${qIdx + 1}. ${item.q}</p>
              <div class="sq-vp-q-opts">
                ${item.opts.map((opt, oIdx) => `<button type="button" class="sq-vp-quiz-opt" data-opt-idx="${oIdx}">${opt}</button>`).join('')}
              </div>
              <p class="sq-vp-q-explain" style="display:none;"></p>
            </div>
          `).join('');

          quizBox.querySelectorAll('.sq-vp-q-block').forEach(block => {
            const qIdx = parseInt(block.dataset.qIdx || '0', 10);
            const item = questions[qIdx];
            const explainEl = block.querySelector('.sq-vp-q-explain');
            block.querySelectorAll('.sq-vp-quiz-opt').forEach(btn => {
              btn.onclick = () => {
                const oIdx = parseInt(btn.dataset.optIdx || '0', 10);
                const isRight = oIdx === item.ans;
                block.querySelectorAll('.sq-vp-quiz-opt').forEach((b, i) => {
                  b.classList.toggle('correct', i === item.ans);
                  b.classList.toggle('wrong', i === oIdx && !isRight);
                });
                if (explainEl) {
                  explainEl.style.display = 'block';
                  explainEl.textContent = `${isRight ? '✓ Correct!' : '💡 Tip:'} ${item.exp}`;
                }
                if (window.sounds) {
                  if (isRight && window.sounds.playCorrect) window.sounds.playCorrect();
                  else if (!isRight && window.sounds.playPop) window.sounds.playPop();
                }
                answered[qIdx] = isRight;
                syncScore();
              };
            });
          });
        }
      }

      // Render Screen 8: Video & Dialogue Lesson + Stepper Controls
      function renderVideoLesson() {
        const track = getTrackById(currentTrackId);
        const mod = track.modules[currentModuleIndex] || track.modules[0];
        const isDone = !!completedCourseModules[mod.id];

        const badgeEl = document.getElementById('videoLessonBadge');
        const titleEl = document.getElementById('videoLessonTitle');
        const sceneEl = document.getElementById('videoLessonSceneImg');
        const takeawaysList = document.getElementById('videoTakeawaysList');
        const compBtn = document.getElementById('videoCompleteToggleBtn');
        const tipEl = document.getElementById('videoNotesTipText');
        const notesTextarea = document.getElementById('videoNotesTextarea');
        const notesStatus = document.getElementById('videoNotesSavedStatus');
        const stepperBtn = document.getElementById('videoStepperNextBtn');

        if (badgeEl) badgeEl.textContent = `Lesson ${currentModuleIndex + 1} of ${track.modules.length}`;
        if (titleEl) titleEl.textContent = mod.title;
        if (sceneEl) sceneEl.src = mod.sceneImg;
        if (compBtn) {
          compBtn.classList.toggle('completed', isDone);
          compBtn.textContent = isDone ? '✓ Done' : '✓ Complete';
        }
        if (tipEl) tipEl.textContent = `Tip: ${mod.tip}`;
        if (notesTextarea) notesTextarea.value = lessonNotesMap[mod.id] || '';
        if (notesStatus) notesStatus.textContent = lessonNotesMap[mod.id] ? '✓ Saved locally' : '';

        if (stepperBtn) {
          const nextIdx = currentModuleIndex + 1;
          const hasNext = nextIdx < track.modules.length;
          if (!hasNext) {
            stepperBtn.innerHTML = '<span>Finish Course ➔</span>';
          } else {
            stepperBtn.innerHTML = '<span>Next ➔</span>';
          }
        }

        if (takeawaysList) {
          takeawaysList.innerHTML = mod.takeaways.map((item, tIdx) => `
            <div class="takeaway-item" data-takeaway-idx="${tIdx}" style="cursor:pointer;" title="Tap to listen">
              <span class="takeaway-check-icon">✓</span>
              <span>${item}</span>
            </div>
          `).join('');
          takeawaysList.querySelectorAll('[data-takeaway-idx]').forEach(row => {
            row.onclick = () => {
              const tIdx = parseInt(row.dataset.takeawayIdx || '0', 10);
              const txt = mod.takeaways[tIdx];
              if (txt) speakShortPhrase(txt);
            };
          });
        }

        const spotEl = document.getElementById('videoVocabSpotlight');
        if (spotEl) {
          const spotList = Array.isArray(mod.vocabSpotlight) ? mod.vocabSpotlight : [];
          spotEl.innerHTML = spotList.length > 0
            ? spotList.map((v, vIdx) => `
                <button type="button" class="sq-vocab-spotlight-card" data-spot-idx="${vIdx}">
                  <div class="sq-vs-top">
                    <span class="sq-vs-phrase">${v.phrase}</span>
                    <span class="sq-vs-audio" aria-hidden="true">🔊</span>
                  </div>
                  <p class="sq-vs-meaning">${v.meaning}</p>
                </button>
              `).join('')
            : '<p class="sq-sheet-row-sub">Listen to each speaker line above to catch natural intonation.</p>';
          spotEl.querySelectorAll('.sq-vocab-spotlight-card').forEach(card => {
            card.onclick = () => {
              const sIdx = parseInt(card.dataset.spotIdx || '0', 10);
              const item = spotList[sIdx];
              if (item) speakShortPhrase(item.phrase);
            };
          });
        }

        const toneFixCard = document.getElementById('videoToneAndFixCard');
        const tonesRow = document.getElementById('videoTonesRow');
        const fixCompareRow = document.getElementById('videoFixCompareRow');
        if (toneFixCard && tonesRow && fixCompareRow) {
          const hasTones = !!(mod.tones && (mod.tones.polite || mod.tones.casual));
          const hasFix = !!(mod.commonFix && (mod.commonFix.dont || mod.commonFix.doIt));
          toneFixCard.style.display = (hasTones || hasFix) ? 'flex' : 'none';
          if (hasTones) {
            tonesRow.innerHTML = [
              { label: '🤝 Polite / Respectful (Seniors, Strangers, Office)', text: mod.tones.polite || '' },
              { label: '😊 Casual / Everyday (Friends, Neighbors, Market)', text: mod.tones.casual || '' }
            ].filter(t => t.text).map((t, tIdx) => `
              <button type="button" class="sq-tone-chip-btn" data-tone-say="${tIdx}">
                <span class="sq-tone-chip-head"><span>${t.label}</span><span>🔊</span></span>
                <span class="sq-tone-chip-text">${t.text}</span>
              </button>
            `).join('');
            tonesRow.querySelectorAll('[data-tone-say]').forEach((btn, i) => {
              const phrase = i === 0 ? mod.tones.polite : mod.tones.casual;
              btn.onclick = () => speakShortPhrase(phrase);
            });
          } else {
            tonesRow.innerHTML = '';
          }
          if (hasFix) {
            fixCompareRow.innerHTML = `
              <div class="sq-fix-pill dont"><span>❌ Don't say:</span><span>"${mod.commonFix.dont}"</span></div>
              <button type="button" class="sq-fix-pill say" id="videoSayBetterBtn"><span>✅ Say this:</span><span>"${mod.commonFix.doIt}" 🔊</span></button>
            `;
            const betterBtn = document.getElementById('videoSayBetterBtn');
            if (betterBtn) betterBtn.onclick = () => speakShortPhrase(mod.commonFix.doIt);
          } else {
            fixCompareRow.innerHTML = '';
          }
        }

        renderInlinePracticePanel(mod);

        // Render synchronized interactive dialogue transcript
        stopVideoDialoguePlayback();
        videoActiveLineIdx = 0;
        const turns = getDialogueTurns(mod);
        const transcriptEl = document.getElementById('videoTranscriptList');
        const subtitleBar = document.getElementById('videoLiveSubtitleBar');
        const lineCounter = document.getElementById('videoLineCounter');

        const highlightTurn = (idx) => {
          videoActiveLineIdx = idx;
          if (transcriptEl) {
            transcriptEl.querySelectorAll('.sq-transcript-line').forEach((row, rIdx) => {
              row.classList.toggle('active', rIdx === idx);
            });
          }
          if (subtitleBar && turns[idx]) {
            subtitleBar.textContent = `${turns[idx].speaker}: "${turns[idx].text}"`;
          }
          if (lineCounter) {
            lineCounter.textContent = `Line ${idx + 1} / ${turns.length}`;
          }
        };

        if (transcriptEl) {
          transcriptEl.innerHTML = turns.map((turn, idx) => `
            <div class="sq-transcript-line ${turn.roleClass} ${idx === 0 ? 'active' : ''}" data-turn-idx="${idx}">
              <div>
                <span class="sq-speaker-chip">${turn.speaker}</span>
                <p class="sq-transcript-text">${turn.text}</p>
              </div>
              <span style="font-size: 1rem; flex-shrink: 0;">🔊</span>
            </div>
          `).join('');

          transcriptEl.querySelectorAll('.sq-transcript-line').forEach(row => {
            row.onclick = () => {
              const idx = parseInt(row.dataset.turnIdx || '0', 10);
              stopVideoDialoguePlayback();
              highlightTurn(idx);
              if (turns[idx] && 'speechSynthesis' in window) {
                window.speechSynthesis.cancel();
                const utter = new SpeechSynthesisUtterance(turns[idx].text);
                utter.lang = 'en-US';
                utter.rate = videoDialogueRate;
                window.speechSynthesis.speak(utter);
              }
            };
          });
        }
        highlightTurn(0);

        // Default back to Lesson tab whenever opening a module
        const takeawaysPanel = document.getElementById('videoTakeawaysPanel');
        const practicePanel = document.getElementById('videoLessonPracticePanel');
        const notesPanel = document.getElementById('videoLessonNotesPanel');
        if (takeawaysPanel) takeawaysPanel.style.display = 'block';
        if (practicePanel) practicePanel.style.display = 'none';
        if (notesPanel) notesPanel.style.display = 'none';
        document.querySelectorAll('.lesson-tab-btn').forEach(b => {
          b.classList.toggle('active', b.dataset.tab === 'lesson');
        });
      }

      function markCurrentModuleComplete(awardXp = true) {
        const track = getTrackById(currentTrackId);
        const mod = track.modules[currentModuleIndex];
        if (!mod) return;
        const wasDone = !!completedCourseModules[mod.id];
        completedCourseModules[mod.id] = true;
        setJSON('sq_course_modules_done', completedCourseModules);

        if (!wasDone && awardXp) {
          const cur = parseInt(localStorage.getItem('sq_user_xp') || '0', 10) + 25;
          try { localStorage.setItem('sq_user_xp', String(cur)); } catch (e) {}
          const xpEl = document.getElementById('gamesArenaXpVal');
          if (xpEl) xpEl.textContent = cur.toLocaleString();
          if (typeof window.syncHomeGoalAndStreak === 'function') window.syncHomeGoalAndStreak();
          if (typeof showToast === 'function') showToast(`Completed "${mod.title}" (+25 XP)!`, '🎉');
        }
        if (typeof window.syncProgressAnalytics === 'function') window.syncProgressAnalytics();
      }

      window.getSqCompletedCourseModulesCount = function() {
        return Object.keys(completedCourseModules).filter(k => completedCourseModules[k]).length;
      };

      window.refreshLearnHubView = renderLearnHub;
      window.refreshCourseDetailView = renderCourseDetail;
      window.refreshStep3Courses = function() {
        lastLearnHubSig = '';
        completedCourseModules = getJSON('sq_course_modules_done', {});
        tracksCompleted = getJSON('sq_tracks_completed', {});
        trackMasteryBadges = getJSON('sq_track_mastery_badges', {});
        lessonQuizDone = getJSON('sq_lesson_quiz_done', {});
        courseBookmarks = getJSON('sq_course_bookmarks', {});
        lessonNotesMap = getJSON('sq_lesson_notes', {});
        renderLearnHub();
        renderCourseDetail();
      };

      function wireStep3CoursesAndVideo() {
        renderLearnHub();
        renderCourseDetail();

        // Dock Learn Tab & Home View All & Daily Lessons
        const openLearnHub = () => {
          if (sounds?.playPop) sounds.playPop();
          switchScreen('learnCourses');
        };
        const navLearn = document.getElementById('navItemLearn');
        if (navLearn) navLearn.onclick = openLearnHub;
        const viewAllBtn = document.getElementById('learningViewAllBtn');
        if (viewAllBtn) viewAllBtn.onclick = openLearnHub;
        const cardDaily = document.getElementById('cardDailyLessons');
        if (cardDaily) cardDaily.onclick = openLearnHub;

        // Back buttons
        const backHomeBtn = document.getElementById('learnHubBackHomeBtn');
        if (backHomeBtn) backHomeBtn.onclick = () => { if (sounds?.playPop) sounds.playPop(); switchScreen('learn'); };

        const backToCoursesBtn = document.getElementById('courseDetailBackBtn');
        if (backToCoursesBtn) backToCoursesBtn.onclick = () => {
          if (sounds?.playPop) sounds.playPop();
          renderLearnHub();
          switchScreen('learnCourses');
        };

        const backVideoBtn = document.getElementById('videoLessonBackBtn');
        if (backVideoBtn) backVideoBtn.onclick = () => {
          if (sounds?.playPop) sounds.playPop();
          stopVideoDialoguePlayback();
          if (activeStageByTrack[currentTrackId] !== 'all') delete activeStageByTrack[currentTrackId];
          renderCourseDetail();
          switchScreen('courseDetail');
        };

        // Filter Pills on Screen 6 (Courses / Topics / My Plan)
        document.querySelectorAll('.learn-filter-pill').forEach(pill => {
          pill.onclick = () => {
            document.querySelectorAll('.learn-filter-pill').forEach(p => p.classList.remove('active'));
            pill.classList.add('active');
            currentLearnFilter = pill.dataset.filter || 'courses';
            if (sounds?.playPop) sounds.playPop();
            renderLearnHub();
          };
        });

        // All 4 Course Track Cards on Screen 6 open Screen 7 dynamically
        ['trackBasicsCard', 'trackConversationsCard', 'trackGrammarCard', 'trackVocabCard'].forEach(cardId => {
          const card = document.getElementById(cardId);
          if (card) {
            card.onclick = () => {
              if (sounds?.playBubble) sounds.playBubble();
              currentTrackId = card.dataset.track || 'conversations';
              renderCourseDetail();
              switchScreen('courseDetail');
            };
          }
        });

        // Course Bookmark Toggle on Screen 7
        const courseBmBtn = document.getElementById('courseBookmarkBtn');
        if (courseBmBtn) {
          courseBmBtn.onclick = () => {
            if (sounds?.playBubble) sounds.playBubble();
            courseBookmarks[currentTrackId] = !courseBookmarks[currentTrackId];
            setJSON('sq_course_bookmarks', courseBookmarks);
            renderCourseDetail();
            if (typeof showToast === 'function') {
              showToast(courseBookmarks[currentTrackId] ? 'Saved to My Plan ⭐' : 'Removed from bookmarks', '🔖');
            }
          };
        }

        // Screen 6 Search Input, Status Subfilters & Direct Card Bookmarks
        const searchInput = document.getElementById('coursesSearchInput');
        if (searchInput) {
          searchInput.oninput = () => {
            currentCoursesQuery = searchInput.value || '';
            renderLearnHub();
          };
        }
        document.querySelectorAll('#coursesLevelFilters .sq-lvlchip').forEach(chip => {
          chip.onclick = () => {
            document.querySelectorAll('#coursesLevelFilters .sq-lvlchip').forEach(c => c.classList.remove('active'));
            chip.classList.add('active');
            currentCoursesLevelFilter = chip.dataset.lvlfilter || 'all';
            if (window.sounds?.playPop) window.sounds.playPop();
            renderLearnHub();
          };
        });
        document.querySelectorAll('#coursesSubFilters .sq-subchip').forEach(chip => {
          chip.onclick = () => {
            document.querySelectorAll('#coursesSubFilters .sq-subchip').forEach(c => c.classList.remove('active'));
            chip.classList.add('active');
            currentCoursesSubfilter = chip.dataset.subfilter || 'all';
            if (window.sounds?.playPop) window.sounds.playPop();
            renderLearnHub();
          };
        });
        document.querySelectorAll('.sq-card-bm-btn').forEach(btn => {
          btn.onclick = (e) => {
            e.stopPropagation();
            const tid = btn.dataset.bmTrack;
            if (!tid) return;
            courseBookmarks[tid] = !courseBookmarks[tid];
            setJSON('sq_course_bookmarks', courseBookmarks);
            if (window.sounds?.playBubble) window.sounds.playBubble();
            renderLearnHub();
            if (typeof showToast === 'function') {
              showToast(courseBookmarks[tid] ? 'Saved to My Plan ⭐' : 'Removed from bookmarks', '🔖');
            }
          };
        });

        // Continue Lesson ➔ on Screen 7 opens next module in Screen 8
        const continueBtn = document.getElementById('courseContinueLessonBtn');
        if (continueBtn) {
          continueBtn.onclick = () => {
            if (window.sounds?.playBubble) window.sounds.playBubble();
            const track = getTrackById(currentTrackId);
            let nextIdx = track.modules.findIndex(m => !completedCourseModules[m.id]);
            if (nextIdx === -1) nextIdx = track.modules.length - 1;
            if (window.SpeakQuestAuthEngine && !window.SpeakQuestAuthEngine.canAccessIndex(nextIdx)) {
              window.SpeakQuestAuthEngine.promptUpgrade('Modules 3–4 unlock free when you create an account!');
              return;
            }
            currentModuleIndex = nextIdx;
            renderVideoLesson();
            switchScreen('videoLesson');
          };
        }

        // Screen 8 Synchronized Dialogue Video Player, Karaoke Captions & Speed/Fullscreen Controls
        const playBtn = document.getElementById('videoPlayOverlayBtn');
        const playSeqBtn = document.getElementById('videoPlaySeqBtn');
        const videoCard = document.getElementById('lessonVideoCard');
        const videoImg = document.getElementById('videoLessonSceneImg');
        const videoSpeedBtn = document.getElementById('videoPlayerSpeedBtn');
        const videoFsBtn = document.getElementById('videoFullscreenBtn');

        function playDialogueFrom(idx) {
          const track = getTrackById(currentTrackId);
          const mod = track.modules[currentModuleIndex] || track.modules[0];
          const turns = getDialogueTurns(mod);
          if (!videoDialoguePlaying || !turns.length) {
            stopVideoDialoguePlayback(false);
            return;
          }
          if (idx >= turns.length) {
            stopVideoDialoguePlayback(false);
            videoActiveLineIdx = 0;
            const scrubFill = document.getElementById('videoScrubberFill');
            if (scrubFill) scrubFill.style.width = '100%';
            if (sounds?.playCorrect) sounds.playCorrect();
            if (typeof showToast === 'function') showToast('🎬 Video dialogue finished! Try the Practice tab next.', '✓');
            return;
          }

          videoActiveLineIdx = idx;
          if (videoProgressInterval) { clearInterval(videoProgressInterval); videoProgressInterval = null; }
          if (videoSpeakDelayTimer) { clearTimeout(videoSpeakDelayTimer); videoSpeakDelayTimer = null; }

          const transcriptEl = document.getElementById('videoTranscriptList');
          const subtitleBar = document.getElementById('videoLiveSubtitleBar');
          const lineCounter = document.getElementById('videoLineCounter');
          const hud = document.getElementById('videoPlayerActiveHud');
          const hudSpk = document.getElementById('videoHudSpeakerText');
          const hudLine = document.getElementById('videoHudLineBadge');
          const capBox = document.getElementById('videoPlayerCaptionOverlay');
          const capMain = document.getElementById('videoCaptionMainText');
          const capSub = document.getElementById('videoCaptionSubText');
          const scrubFill = document.getElementById('videoScrubberFill');
          const timeTxt = document.getElementById('videoTimeText');

          if (videoCard) videoCard.classList.add('is-playing');
          if (window.SpeakQuestCharVideo && window.SpeakQuestCharVideo.lesson) {
            window.SpeakQuestCharVideo.lesson.start(`${mod.title || ''} ${turns[idx].text}`, idx, videoDialogueRate, mod.sceneImg || '');
          }
          if (hud) hud.style.display = 'flex';
          if (capBox) capBox.style.display = 'block';
          if (hudSpk) hudSpk.textContent = idx % 2 === 0 ? `🗣️ ${turns[idx].speaker}` : `🎙️ ${turns[idx].speaker}`;
          if (hudLine) hudLine.textContent = `${idx + 1}/${turns.length}`;

          if (transcriptEl) {
            transcriptEl.querySelectorAll('.sq-transcript-line').forEach((row, rIdx) => {
              row.classList.toggle('active', rIdx === idx);
            });
          }
          if (subtitleBar) subtitleBar.textContent = `${turns[idx].speaker}: "${turns[idx].text}"`;
          if (lineCounter) lineCounter.textContent = `Line ${idx + 1} / ${turns.length}`;

          const words = turns[idx].text.split(/\s+/).filter(Boolean);
          if (capMain) {
            capMain.innerHTML = words.map((w, wIdx) => `<span class="sq-vc-word ${wIdx === 0 ? 'active' : ''}" data-vw="${wIdx}">${escapeVidHtml(w)}</span>`).join(' ');
          }
          if (capSub) {
            const i18n = window.SpeakQuestI18n;
            const studyList = i18n?.getStudyLanguages ? i18n.getStudyLanguages().filter(l => l !== 'English') : [];
            if (studyList.length && i18n?.getSentenceTranslation) {
              const targetL = studyList[0];
              capSub.textContent = `${i18n.STUDY_LANG_META?.[targetL]?.code || targetL}: ${i18n.getSentenceTranslation(turns[idx].text, targetL)}`;
              capSub.style.display = 'block';
            } else {
              capSub.style.display = 'none';
            }
          }

          const durations = turns.map(t => getTurnEstMs(t.text, videoDialogueRate));
          const totalMs = Math.max(4000, durations.reduce((a, b) => a + b, 0));
          const elapsedBefore = durations.slice(0, idx).reduce((a, b) => a + b, 0);
          const estMs = durations[idx];
          const turnStartAt = Date.now();

          const updateVisualProgress = () => {
            const elapsedTurn = Math.min(estMs, Date.now() - turnStartAt);
            const frac = estMs ? (elapsedTurn / estMs) : 1;
            const totalPct = Math.min(100, Math.round(((elapsedBefore + elapsedTurn) / totalMs) * 100));
            if (scrubFill) scrubFill.style.width = `${Math.max(4, totalPct)}%`;
            if (timeTxt) timeTxt.textContent = `${formatVidClock((elapsedBefore + elapsedTurn) / 1000)} / ${formatVidClock(totalMs / 1000)}`;
            if (capMain && words.length > 1) {
              const activeW = Math.min(words.length - 1, Math.floor(frac * words.length));
              capMain.querySelectorAll('.sq-vc-word').forEach((sp, wi) => sp.classList.toggle('active', wi === activeW));
            }
          };
          updateVisualProgress();
          videoProgressInterval = setInterval(updateVisualProgress, 120);

          let advanced = false;
          const advance = () => {
            if (advanced || !videoDialoguePlaying) return;
            advanced = true;
            if (videoPlaybackTimer) { clearTimeout(videoPlaybackTimer); videoPlaybackTimer = null; }
            if (videoProgressInterval) { clearInterval(videoProgressInterval); videoProgressInterval = null; }
            playDialogueFrom(idx + 1);
          };

          if ('speechSynthesis' in window) {
            try { window.speechSynthesis.cancel(); } catch (e) {}
            videoSpeakDelayTimer = setTimeout(() => {
              if (!videoDialoguePlaying) return;
              const utter = new SpeechSynthesisUtterance(turns[idx].text);
              utter.lang = 'en-US';
              utter.rate = videoDialogueRate;
              utter.pitch = idx % 2 === 0 ? 1.06 : 0.92;
              utter.onboundary = () => { if (window.SpeakQuestCharVideo?.lesson) window.SpeakQuestCharVideo.lesson.pulseWord(); };
              if (!window.SpeakQuestNative) {
                utter.onend = () => { setTimeout(advance, 220); };
              }
              try { window.speechSynthesis.speak(utter); } catch (e) {}
            }, 35);
          }
          videoPlaybackTimer = setTimeout(advance, window.SpeakQuestNative ? estMs : estMs + 1300);
        }

        function toggleSequentialDialogue() {
          if (sounds?.playBubble) sounds.playBubble();
          if (videoDialoguePlaying) {
            stopVideoDialoguePlayback(true);
          } else {
            videoDialoguePlaying = true;
            if (playBtn) playBtn.textContent = '⏸';
            if (playSeqBtn) playSeqBtn.textContent = '⏸';
            playDialogueFrom(videoActiveLineIdx || 0);
          }
        }

        if (playBtn) playBtn.onclick = toggleSequentialDialogue;
        if (playSeqBtn) playSeqBtn.onclick = toggleSequentialDialogue;
        if (videoImg) {
          videoImg.style.cursor = 'pointer';
          videoImg.onclick = toggleSequentialDialogue;
        }
        const videoCanvasEl = document.getElementById('sqLessonVideoCanvas');
        if (videoCanvasEl) {
          videoCanvasEl.onclick = toggleSequentialDialogue;
        }
        if (videoSpeedBtn) {
          videoSpeedBtn.onclick = (e) => {
            e.stopPropagation();
            const steps = [1.0, 0.8, 1.2];
            const curIdx = steps.indexOf(videoDialogueRate);
            videoDialogueRate = steps[(curIdx + 1) % steps.length];
            videoSpeedBtn.textContent = `${videoDialogueRate.toFixed(1)}×`;
            try { localStorage.setItem('sq_speech_speed', String(videoDialogueRate)); } catch (err) {}
            if (sounds?.playPop) sounds.playPop();
            if (videoDialoguePlaying) playDialogueFrom(videoActiveLineIdx);
          };
        }
        if (videoFsBtn && videoCard) {
          videoFsBtn.onclick = (e) => {
            e.stopPropagation();
            const isFs = videoCard.classList.toggle('sq-video-fullscreen');
            videoFsBtn.textContent = isFs ? '✕' : '⛶';
            if (sounds?.playPop) sounds.playPop();
          };
        }

        const scrubTrack = document.querySelector('#videoScrubberBar .sq-vs-track');
        if (scrubTrack) {
          scrubTrack.style.cursor = 'pointer';
          scrubTrack.onclick = (e) => {
            e.stopPropagation();
            const track = getTrackById(currentTrackId);
            const mod = track.modules[currentModuleIndex] || track.modules[0];
            const turns = getDialogueTurns(mod);
            if (!turns.length) return;
            const rect = scrubTrack.getBoundingClientRect();
            const pct = rect.width ? Math.max(0, Math.min(0.999, (e.clientX - rect.left) / rect.width)) : 0;
            const targetIdx = Math.max(0, Math.min(turns.length - 1, Math.floor(pct * turns.length)));
            stopVideoDialoguePlayback(true);
            videoDialoguePlaying = true;
            if (playBtn) playBtn.textContent = '⏸';
            if (playSeqBtn) playSeqBtn.textContent = '⏸';
            playDialogueFrom(targetIdx);
          };
        }

        document.querySelectorAll('#videoSpeedPills .sq-speed-pill').forEach(pill => {
          pill.onclick = () => {
            document.querySelectorAll('#videoSpeedPills .sq-speed-pill').forEach(p => p.classList.remove('active'));
            pill.classList.add('active');
            videoDialogueRate = parseFloat(pill.dataset.rate || '1.0') || 1.0;
            if (sounds?.playPop) sounds.playPop();
          };
        });

        // Screen 8 Segmented Tabs (Lesson / Inline Practice / Notes)
        const takeawaysPanel = document.getElementById('videoTakeawaysPanel');
        const practicePanel = document.getElementById('videoLessonPracticePanel');
        const notesPanel = document.getElementById('videoLessonNotesPanel');
        const tabLesson = document.getElementById('tabLessonBtn');
        const tabPractice = document.getElementById('tabGoPracticeBtn');
        const tabNotes = document.getElementById('tabNotesBtn');

        if (tabLesson) {
          tabLesson.onclick = () => {
            if (window.sounds?.playPop) window.sounds.playPop();
            document.querySelectorAll('.lesson-tab-btn').forEach(b => b.classList.remove('active'));
            tabLesson.classList.add('active');
            if (takeawaysPanel) takeawaysPanel.style.display = 'block';
            if (practicePanel) practicePanel.style.display = 'none';
            if (notesPanel) notesPanel.style.display = 'none';
          };
        }

        if (tabNotes) {
          tabNotes.onclick = () => {
            if (window.sounds?.playPop) window.sounds.playPop();
            document.querySelectorAll('.lesson-tab-btn').forEach(b => b.classList.remove('active'));
            tabNotes.classList.add('active');
            if (takeawaysPanel) takeawaysPanel.style.display = 'none';
            if (practicePanel) practicePanel.style.display = 'none';
            if (notesPanel) notesPanel.style.display = 'block';
          };
        }

        if (tabPractice) {
          tabPractice.onclick = () => {
            if (window.sounds?.playPop) window.sounds.playPop();
            document.querySelectorAll('.lesson-tab-btn').forEach(b => b.classList.remove('active'));
            tabPractice.classList.add('active');
            if (takeawaysPanel) takeawaysPanel.style.display = 'none';
            if (notesPanel) notesPanel.style.display = 'none';
            if (practicePanel) practicePanel.style.display = 'flex';
          };
        }

        // Inline Practice Listen / Mic / Studio Buttons
        const pListenBtn = document.getElementById('videoPracticeListenBtn');
        if (pListenBtn) {
          pListenBtn.onclick = () => {
            if (window.sounds?.playPop) window.sounds.playPop();
            const txt = document.getElementById('videoPracticeTargetPhrase')?.textContent || '';
            if (txt && 'speechSynthesis' in window) {
              window.speechSynthesis.cancel();
              const u = new SpeechSynthesisUtterance(txt);
              u.lang = 'en-US';
              u.rate = videoDialogueRate;
              window.speechSynthesis.speak(u);
            }
          };
        }
        const pSpeakBtn = document.getElementById('videoPracticeSpeakBtn');
        if (pSpeakBtn) {
          pSpeakBtn.onclick = () => {
            const target = document.getElementById('videoPracticeTargetPhrase')?.textContent || '';
            const fb = document.getElementById('videoPracticeSpeakFeedback');
            if (window.SpeakQuestSpeechEngine) {
              if (fb) fb.textContent = '🎤 Listening... speak clearly!';
              window.SpeakQuestSpeechEngine.capture(target, {
                onResult: (res) => {
                  if (fb) fb.textContent = `✓ Great pronunciation! Heard: "${res.spokenText || target}" (${res.score || 92}% match)`;
                  if (window.sounds?.playCorrect) window.sounds.playCorrect();
                },
                onFallback: () => {
                  if (fb) fb.textContent = '✓ Practice logged! Tip: Say the sentence twice smoothly aloud.';
                  if (window.sounds?.playPop) window.sounds.playPop();
                }
              });
            } else if (fb) {
              fb.textContent = '✓ Practice logged! Say the target phrase clearly aloud.';
            }
          };
        }
        const pStudioBtn = document.getElementById('videoOpenFullStudioBtn');
        if (pStudioBtn) {
          pStudioBtn.onclick = () => {
            const track = getTrackById(currentTrackId);
            const mod = track.modules[currentModuleIndex] || track.modules[0];
            if (typeof window.setSpeakStudioPrompt === 'function') {
              window.setSpeakStudioPrompt(mod);
            } else {
              const prompt = document.getElementById('targetSentenceDisplay');
              if (prompt) prompt.textContent = mod.practice;
            }
            switchScreen('practiceSpeaking');
          };
        }

        // Screen 8 Save Note Button
        const saveNoteBtn = document.getElementById('videoSaveNotesBtn');
        if (saveNoteBtn) {
          saveNoteBtn.onclick = () => {
            const track = getTrackById(currentTrackId);
            const mod = track.modules[currentModuleIndex];
            const textarea = document.getElementById('videoNotesTextarea');
            const status = document.getElementById('videoNotesSavedStatus');
            if (mod && textarea) {
              lessonNotesMap[mod.id] = textarea.value;
              setJSON('sq_lesson_notes', lessonNotesMap);
              if (window.sounds?.playCorrect) window.sounds.playCorrect();
              if (status) status.textContent = '✓ Saved!';
            }
          };
        }

        // Screen 8 Complete Toggle Button
        const compToggle = document.getElementById('videoCompleteToggleBtn');
        if (compToggle) {
          compToggle.onclick = () => {
            const track = getTrackById(currentTrackId);
            const mod = track.modules[currentModuleIndex];
            if (!mod) return;
            const nextState = !completedCourseModules[mod.id];
            if (nextState) {
              markCurrentModuleComplete(true);
              if (window.sounds?.playCorrect) window.sounds.playCorrect();
            } else {
              completedCourseModules[mod.id] = false;
              setJSON('sq_course_modules_done', completedCourseModules);
              if (window.sounds?.playPop) window.sounds.playPop();
              if (typeof window.syncProgressAnalytics === 'function') window.syncProgressAnalytics();
            }
            renderVideoLesson();
          };
        }

        // Closed-Loop Primary Stepper CTA (#videoStepperNextBtn): Complete -> Next Module OR Finish Track (+50 Bonus XP)
        const stepperBtn = document.getElementById('videoStepperNextBtn');
        if (stepperBtn) {
          stepperBtn.onclick = () => {
            stopVideoDialoguePlayback();
            const track = getTrackById(currentTrackId);
            const nextIdx = currentModuleIndex + 1;
            markCurrentModuleComplete(true);
            if (nextIdx < track.modules.length) {
              if (window.SpeakQuestAuthEngine && !window.SpeakQuestAuthEngine.canAccessIndex(nextIdx)) {
                window.SpeakQuestAuthEngine.promptUpgrade('Modules 3–4 unlock free when you create an account!');
                return;
              }
              if (window.sounds?.playBubble) window.sounds.playBubble();
              currentModuleIndex = nextIdx;
              renderVideoLesson();
              window.scrollTo(0, 0);
              if (typeof showToast === 'function') showToast(`Module ${nextIdx + 1}: ${track.modules[nextIdx].title}`, '📖');
            } else {
              const allDone = track.modules.every(m => completedCourseModules[m.id]);
              if (allDone && !tracksCompleted[track.id]) {
                tracksCompleted[track.id] = true;
                setJSON('sq_tracks_completed', tracksCompleted);
                if (typeof window.awardLearningXP === 'function') {
                  window.awardLearningXP(50, `🏆 Completed ${track.title} (+50 Bonus XP)!`);
                }
                if (typeof window.renderZippyTo === 'function') {
          window.renderZippyTo('rewardZippyMount', 'excited', 64);
        }
        if (typeof triggerConfetti === 'function') triggerConfetti();
                if (window.sounds?.playLevelUp) window.sounds.playLevelUp();
              } else if (window.sounds?.playBubble) {
                window.sounds.playBubble();
              }
              renderLearnHub();
              renderCourseDetail();
              switchScreen('courseDetail');
            }
          };
        }

        // Secondary Studio CTA (#videoLessonNextBtn) preserves direct jump into Practice Speaking Studio
        const nextBtn = document.getElementById('videoLessonNextBtn');
        if (nextBtn) {
          nextBtn.onclick = () => {
            if (window.sounds?.playBubble) window.sounds.playBubble();
            markCurrentModuleComplete(true);
            const track = getTrackById(currentTrackId);
            const mod = track.modules[currentModuleIndex] || track.modules[0];
            if (typeof window.setSpeakStudioPrompt === 'function') {
              window.setSpeakStudioPrompt(mod);
            } else {
              const prompt = document.getElementById('targetSentenceDisplay');
              if (prompt) prompt.textContent = mod.practice;
            }
            switchScreen('practiceSpeaking');
          };
        }

        // Expose Guided Next Module Recommendation & Dedicated Listen & Shadow Mode
        function findNextUnlockedModule(preferredTrackId) {
          const lvl = localStorage.getItem('sq_user_level') || 'intermediate';
          const fallbackId = lvl === 'beginner' ? 'basics' : (lvl === 'advanced' ? 'grammar' : 'conversations');
          const track = COURSE_TRACKS[preferredTrackId || fallbackId] || COURSE_TRACKS.conversations;
          let idx = track.modules.findIndex((m, i) => {
            const unlocked = !window.SpeakQuestAuthEngine || window.SpeakQuestAuthEngine.canAccessIndex(i);
            return unlocked && !completedCourseModules[m.id];
          });
          if (idx === -1) idx = 0;
          return { track, idx, mod: track.modules[idx] || track.modules[0] };
        }

        window.getNextCourseRecommendation = function() {
          const rec = findNextUnlockedModule();
          return {
            trackId: rec.track.id,
            modIdx: rec.idx,
            title: rec.mod ? rec.mod.title : 'Daily Lesson',
            done: !!(rec.mod && completedCourseModules[rec.mod.id])
          };
        };

        window.openRecommendedCourseModule = function() {
          const rec = findNextUnlockedModule();
          currentTrackId = rec.track.id;
          currentModuleIndex = rec.idx;
          renderVideoLesson();
          switchScreen('videoLesson');
        };

        // ====================================================================
        // SCREEN 8B: LISTEN & LEARN EAR & SHADOWING STUDIO ENGINE
        // ====================================================================
        let listenPack = 'announcements';
        let listenClipIdx = 0;
        let listenSpeed = 0.8;
        let listenBlindMode = true;
        let listenVoiceFilter = localStorage.getItem('sq_listen_voice_filter') || 'normal';
        let listenShadowMode = false;
        let listenRevealedLines = {};
        let listenIsPlaying = false;
        let listenClipTimer = null;
        let listenShadowInterval = null;
        let listenLoopLineIdx = -1;
        let listenCompletedClips = getJSON('sq_listen_clips_done', {});
        let listenClozePassed = getJSON('sq_listen_cloze_done', {});
        let listenQuizPassed = getJSON('sq_listen_quiz_done', {});
        let listenBranchDone = getJSON('sq_listen_branch_done', {});
        let listenGoldenUnlocked = getJSON('sq_listen_golden_done', {});
        let listenPeekedCurrentClip = false;

        function getListenPacks() {
          return (window.SpeakQuestContentData && window.SpeakQuestContentData.LISTEN_AUDIO_PACKS) || {};
        }

        function getListenBranchMap() {
          return (window.SpeakQuestContentData && window.SpeakQuestContentData.LISTEN_BRANCH_ENDINGS) || {};
        }

        function playSceneIntroSfx(packId) {
          if (!window.sounds) return;
          if (packId === 'announcements' && sounds.playStationChime) sounds.playStationChime();
          else if ((packId === 'calls' || packId === 'ivr_work') && sounds.playPhoneRing) sounds.playPhoneRing();
          else if ((packId === 'stories' || packId === 'kids_stories') && sounds.playStoryChime) sounds.playStoryChime();
        }

        function setListenZippyMood(mood) {
          if (typeof window.renderZippyTo === 'function') {
            window.renderZippyTo('listenZippyStage', mood || 'happy', 40);
          }
        }

        function stopListenLearnPlayback() {
          listenIsPlaying = false;
          listenLoopLineIdx = -1;
          if (listenClipTimer) { clearTimeout(listenClipTimer); listenClipTimer = null; }
          if (listenShadowInterval) { clearInterval(listenShadowInterval); listenShadowInterval = null; }
          if ('speechSynthesis' in window) {
            try { window.speechSynthesis.cancel(); } catch (e) {}
          }
          const stage = document.getElementById('listenWaveStage');
          const playBtn = document.getElementById('listenPlayClipBtn');
          if (stage) { stage.classList.remove('playing', 'shadowing'); }
          if (playBtn) playBtn.textContent = '▶ Play Clip';
          document.querySelectorAll('.sq-lact-btn.looping').forEach(b => b.classList.remove('looping'));
        }
        window.stopListenLearnPlayback = stopListenLearnPlayback;

        function speakListenText(txt, rate, onEndCb, pitch = 1.0) {
          if (!txt) return;
          const usedRate = rate || listenSpeed || 0.8;
          const words = String(txt).split(/\s+/).filter(Boolean).length;
          const estMs = Math.max(1700, Math.round((words * 420) / usedRate));
          let doneFlag = false;
          const finish = () => {
            if (doneFlag) return;
            doneFlag = true;
            if (onEndCb) onEndCb();
          };
          if ('speechSynthesis' in window) {
            try {
              window.speechSynthesis.cancel();
              const u = new SpeechSynthesisUtterance(txt);
              u.lang = 'en-US';
              u.rate = listenVoiceFilter === 'chipmunk' ? Math.min(1.35, usedRate * 1.15) : usedRate;
              u.pitch = listenVoiceFilter === 'robot' ? 0.62 : (listenVoiceFilter === 'chipmunk' ? 1.68 : pitch);
              if (!window.SpeakQuestNative) u.onend = finish;
              window.speechSynthesis.speak(u);
            } catch (e) {}
          }
          listenClipTimer = setTimeout(finish, window.SpeakQuestNative ? estMs : estMs + 1100);
        }

        function getLineVoicePitch(packId, idx) {
          if (packId === 'announcements') return 0.96;
          if (packId === 'kids_stories') return idx % 2 === 0 ? 1.16 : 0.96;
          return idx % 2 === 0 ? 1.06 : 0.90;
        }

        function checkGoldenEarAward(clip) {
          const goldenEl = document.getElementById('listenGoldenBadge');
          const alreadyGold = !!listenGoldenUnlocked[clip.id];
          if (!alreadyGold && listenBlindMode && !listenPeekedCurrentClip && listenClozePassed[clip.id] && listenQuizPassed[clip.id]) {
            listenGoldenUnlocked[clip.id] = true;
            setJSON('sq_listen_golden_done', listenGoldenUnlocked);
            setListenZippyMood('excited');
            if (window.sounds?.playTrophyCheer) window.sounds.playTrophyCheer();
            if (typeof window.renderZippyTo === 'function') {
          window.renderZippyTo('rewardZippyMount', 'excited', 64);
        }
        if (typeof triggerConfetti === 'function') triggerConfetti();
            if (typeof window.awardLearningXP === 'function') {
              window.awardLearningXP(15, '🥇 Golden Ear! Passed No-Peek Challenge (+15 Bonus XP)!');
            }
          }
          if (goldenEl) {
            const isGoldNow = !!listenGoldenUnlocked[clip.id];
            goldenEl.classList.toggle('unlocked', isGoldNow);
            goldenEl.textContent = isGoldNow
              ? '🥇 Golden Ear Unlocked!'
              : (listenPeekedCurrentClip ? '👀 Peeked • Listen Blind Next Clip for 🥇' : '🎯 No-Peek Challenge: Pass Blind for 🥇');
          }
        }

        function renderListenLearnScreen() {
          stopListenLearnPlayback();
          const packs = getListenPacks();
          const packList = packs[listenPack] || packs.announcements || [];
          if (!packList.length) return;
          listenClipIdx = ((listenClipIdx % packList.length) + packList.length) % packList.length;
          const clip = packList[listenClipIdx];
          listenRevealedLines = {};
          listenPeekedCurrentClip = !listenBlindMode;
          setListenZippyMood(listenGoldenUnlocked[clip.id] ? 'excited' : 'curious');
          checkGoldenEarAward(clip);
          const listenBearArt = document.getElementById('listenKidsBearArt');
          const listenZippyWrap = document.getElementById('listenZippyStage');
          if (listenBearArt) listenBearArt.style.display = listenPack === 'kids_stories' ? 'block' : 'none';
          if (listenZippyWrap) listenZippyWrap.style.display = listenPack === 'kids_stories' ? 'none' : '';

          const totalClips = Object.values(packs).reduce((s, a) => s + a.length, 0) || 16;
          const doneClips = Object.keys(listenCompletedClips).filter(k => listenCompletedClips[k]).length;
          const isClipDone = !!listenCompletedClips[clip.id];

          document.querySelectorAll('#listenPackPills .sq-listen-pack-pill').forEach(p => {
            p.classList.toggle('active', p.dataset.lpack === listenPack);
          });
          document.querySelectorAll('#listenSpeedPills .sq-speed-pill').forEach(p => {
            p.classList.toggle('active', parseFloat(p.dataset.rate) === listenSpeed);
          });

          const counterEl = document.getElementById('listenClipCounter');
          const titleEl = document.getElementById('listenClipTitle');
          const noteEl = document.getElementById('listenClipSpeakerNote');
          const bannerEl = document.getElementById('listenStatusBanner');
          const doneBtn = document.getElementById('listenDoneToggleBtn');
          const blindBtn = document.getElementById('listenBlindToggleBtn');
          const shadowBtn = document.getElementById('listenShadowToggleBtn');
          const lineProgEl = document.getElementById('listenLineProgressBadge');

          if (counterEl) counterEl.textContent = `Clip ${listenClipIdx + 1} / ${packList.length} • ${doneClips}/${totalClips} Heard`;
          if (titleEl) titleEl.textContent = clip.title;
          if (noteEl) noteEl.textContent = clip.speakerNote;
          if (bannerEl) {
            bannerEl.textContent = listenBlindMode
              ? '🙈 Blind Ear Mode: Tap ▶ Play and listen before peeking!'
              : '👀 Script Visible: Tap any line or 🔁 Loop 3× to shadow clearly!';
          }
          if (doneBtn) {
            doneBtn.classList.toggle('completed', isClipDone);
            doneBtn.textContent = isClipDone ? '✓ Heard!' : '✓ Done';
          }
          if (blindBtn) {
            blindBtn.classList.toggle('active', listenBlindMode);
            blindBtn.textContent = listenBlindMode ? '🙈 Script Hidden (Tap to Reveal)' : '👀 Script Shown (Hide Text)';
          }
          if (shadowBtn) {
            shadowBtn.classList.toggle('active', listenShadowMode);
            shadowBtn.textContent = listenShadowMode ? '🎤 Pause-to-Shadow: ON' : '🎤 Pause-to-Shadow: OFF';
          }
          if (lineProgEl) lineProgEl.textContent = `0 / ${clip.lines.length} Lines`;

          // Render Audio Lines
          const linesBox = document.getElementById('listenLinesContainer');
          const drawLines = (activeIdx = -1) => {
            if (!linesBox) return;
            linesBox.innerHTML = clip.lines.map((txt, idx) => {
              const hidden = listenBlindMode && !listenRevealedLines[idx];
              const isAct = idx === activeIdx;
              const isLoop = idx === listenLoopLineIdx;
              return `
                <div class="sq-listen-line-row ${isAct ? 'active' : ''}" data-ll-idx="${idx}">
                  <div class="sq-listen-line-text ${hidden ? 'blind' : ''}" data-ll-reveal="${idx}">
                    ${hidden ? `🎧 Line ${idx + 1} hidden — tap here to peek after listening` : `${idx + 1}. ${txt}`}
                  </div>
                  <div class="sq-listen-line-actions">
                    <button type="button" class="sq-lact-btn" data-ll-play="${idx}">▶ Play</button>
                    <button type="button" class="sq-lact-btn" data-ll-slow="${idx}">🐢 0.75x</button>
                    <button type="button" class="sq-lact-btn ${isLoop ? 'looping' : ''}" data-ll-loop="${idx}">🔁 Loop 3×</button>
                  </div>
                </div>
              `;
            }).join('');

            linesBox.querySelectorAll('[data-ll-reveal]').forEach(el => {
              el.onclick = () => {
                const i = parseInt(el.dataset.llReveal || '0', 10);
                if (listenBlindMode) {
                  listenRevealedLines[i] = !listenRevealedLines[i];
                  if (listenRevealedLines[i]) {
                    listenPeekedCurrentClip = true;
                    checkGoldenEarAward(clip);
                  }
                  drawLines(activeIdx);
                }
              };
            });
            linesBox.querySelectorAll('[data-ll-play]').forEach(btn => {
              btn.onclick = () => {
                const i = parseInt(btn.dataset.llPlay || '0', 10);
                stopListenLearnPlayback();
                drawLines(i);
                speakListenText(clip.lines[i], listenSpeed, null, getLineVoicePitch(listenPack, i));
              };
            });
            linesBox.querySelectorAll('[data-ll-slow]').forEach(btn => {
              btn.onclick = () => {
                const i = parseInt(btn.dataset.llSlow || '0', 10);
                stopListenLearnPlayback();
                drawLines(i);
                speakListenText(clip.lines[i], 0.75, null, getLineVoicePitch(listenPack, i));
              };
            });
            linesBox.querySelectorAll('[data-ll-loop]').forEach(btn => {
              btn.onclick = () => {
                const i = parseInt(btn.dataset.llLoop || '0', 10);
                stopListenLearnPlayback();
                listenLoopLineIdx = i;
                drawLines(i);
                let reps = 0;
                const stage = document.getElementById('listenWaveStage');
                if (stage) stage.classList.add('playing');
                const runLoopRep = () => {
                  if (listenLoopLineIdx !== i || reps >= 3) {
                    stopListenLearnPlayback();
                    drawLines(-1);
                    return;
                  }
                  reps++;
                  if (bannerEl) bannerEl.textContent = `🔁 Looping Line ${i + 1} (${reps}/3)...`;
                  speakListenText(clip.lines[i], listenSpeed, () => {
                    if (listenLoopLineIdx === i) listenClipTimer = setTimeout(runLoopRep, 550);
                  }, getLineVoicePitch(listenPack, i));
                };
                runLoopRep();
              };
            });
          };
          drawLines(-1);

          // Sequential Play + Optional Shadow Countdown Pause
          const playFromLine = (idx) => {
            if (!listenIsPlaying || idx >= clip.lines.length) {
              stopListenLearnPlayback();
              drawLines(-1);
              setListenZippyMood('happy');
              if (bannerEl) bannerEl.textContent = '✓ Finished clip! Reveal text or try the checks below.';
              return;
            }
            const stage = document.getElementById('listenWaveStage');
            if (stage) { stage.classList.add('playing'); stage.classList.remove('shadowing'); }
            if (lineProgEl) lineProgEl.textContent = `${idx + 1} / ${clip.lines.length} Lines`;
            const voiceBadge = listenPack === 'announcements' ? '' : (idx % 2 === 0 ? ' (Speaker A)' : ' (Speaker B)');
            if (bannerEl) bannerEl.textContent = `🔊 Playing Line ${idx + 1}/${clip.lines.length}${voiceBadge} (${listenSpeed}x)...`;
            drawLines(idx);
            speakListenText(clip.lines[idx], listenSpeed, () => {
              if (!listenIsPlaying) return;
              if (listenShadowMode) {
                if (stage) { stage.classList.remove('playing'); stage.classList.add('shadowing'); }
                let sec = 3;
                setListenZippyMood('curious');
                if (bannerEl) bannerEl.textContent = `🗣️ Your Turn! Repeat Line ${idx + 1} aloud (${sec}s)...`;
                listenShadowInterval = setInterval(() => {
                  sec--;
                  if (!listenIsPlaying) { clearInterval(listenShadowInterval); return; }
                  if (sec > 0) {
                    if (bannerEl) bannerEl.textContent = `🗣️ Your Turn! Repeat Line ${idx + 1} aloud (${sec}s)...`;
                  } else {
                    clearInterval(listenShadowInterval);
                    listenShadowInterval = null;
                    playFromLine(idx + 1);
                  }
                }, 1000);
              } else {
                playFromLine(idx + 1);
              }
            }, getLineVoicePitch(listenPack, idx));
          };

          const playClipBtn = document.getElementById('listenPlayClipBtn');
          if (playClipBtn) {
            playClipBtn.onclick = () => {
              if (listenIsPlaying) {
                if (sounds?.playBubble) sounds.playBubble();
                stopListenLearnPlayback();
                drawLines(-1);
              } else {
                listenIsPlaying = true;
                playClipBtn.textContent = '⏸ Pause';
                playSceneIntroSfx(listenPack);
                listenClipTimer = setTimeout(() => {
                  if (listenIsPlaying) playFromLine(0);
                }, 420);
              }
            };
          }

          if (blindBtn) {
            blindBtn.onclick = () => {
              listenBlindMode = !listenBlindMode;
              if (!listenBlindMode) {
                listenRevealedLines = {};
                listenPeekedCurrentClip = true;
                checkGoldenEarAward(clip);
              }
              if (sounds?.playPop) sounds.playPop();
              blindBtn.classList.toggle('active', listenBlindMode);
              blindBtn.textContent = listenBlindMode ? '🙈 Script Hidden (Tap to Reveal)' : '👀 Script Shown (Hide Text)';
              if (bannerEl) {
                bannerEl.textContent = listenBlindMode
                  ? '🙈 Blind Ear Mode: Listen first before revealing!'
                  : '👀 Script Visible: Tap ▶ Play or 🔁 Loop 3× on any line!';
              }
              drawLines(-1);
            };
          }

          if (shadowBtn) {
            shadowBtn.onclick = () => {
              listenShadowMode = !listenShadowMode;
              if (sounds?.playPop) sounds.playPop();
              shadowBtn.classList.toggle('active', listenShadowMode);
              shadowBtn.textContent = listenShadowMode ? '🎤 Pause-to-Shadow: ON' : '🎤 Pause-to-Shadow: OFF';
              if (typeof showToast === 'function') {
                showToast(listenShadowMode ? '🎤 Shadow Mode ON: 3s pause after every line to repeat aloud!' : 'Pause-to-Shadow turned off', '🎤');
              }
            };
          }

          // Render Cloze Missing Word Drill
          const clozePromptEl = document.getElementById('listenClozePrompt');
          const clozeOptsEl = document.getElementById('listenClozeOpts');
          const clozeExpEl = document.getElementById('listenClozeExplain');
          const clozePlayBtn = document.getElementById('listenClozePlayBtn');
          const clz = clip.cloze;
          if (clozePromptEl && clozeOptsEl && clz) {
            const fullCloze = `${clz.before} ${clz.blank} ${clz.after}`;
            if (clozePlayBtn) {
              clozePlayBtn.onclick = () => {
                if (sounds?.playPop) sounds.playPop();
                speakListenText(fullCloze, listenSpeed);
              };
            }
            clozePromptEl.innerHTML = `${clz.before} <span class="sq-cloze-blank" id="listenBlankPill">${listenClozePassed[clip.id] ? clz.blank : '_____'}</span> ${clz.after}`;
            if (clozeExpEl) {
              clozeExpEl.style.display = listenClozePassed[clip.id] ? 'block' : 'none';
              clozeExpEl.textContent = `✓ ${clz.explain}`;
            }
            clozeOptsEl.innerHTML = clz.options.map((opt, oIdx) => `
              <button type="button" class="sq-vp-quiz-opt ${listenClozePassed[clip.id] && opt === clz.blank ? 'correct' : ''}" data-clz-opt="${oIdx}">${opt}</button>
            `).join('');
            clozeOptsEl.querySelectorAll('[data-clz-opt]').forEach(btn => {
              btn.onclick = () => {
                const picked = clz.options[parseInt(btn.dataset.clzOpt || '0', 10)];
                const ok = picked === clz.blank;
                clozeOptsEl.querySelectorAll('[data-clz-opt]').forEach(b => {
                  const bTxt = clz.options[parseInt(b.dataset.clzOpt || '0', 10)];
                  b.classList.toggle('correct', bTxt === clz.blank);
                  b.classList.toggle('wrong', b === btn && !ok);
                });
                const blankPill = document.getElementById('listenBlankPill');
                if (blankPill && ok) blankPill.textContent = clz.blank;
                if (clozeExpEl) {
                  clozeExpEl.style.display = 'block';
                  clozeExpEl.textContent = `${ok ? '✓ Caught it!' : '💡 Listen again:'} ${clz.explain}`;
                }
                if (ok && !listenClozePassed[clip.id]) {
                  listenClozePassed[clip.id] = true;
                  setJSON('sq_listen_cloze_done', listenClozePassed);
                  if (window.sounds?.playCorrect) window.sounds.playCorrect();
                  if (typeof window.awardLearningXP === 'function') window.awardLearningXP(10, '🧩 Missing Word Caught (+10 XP)!');
                  checkGoldenEarAward(clip);
                } else if (window.sounds?.playWrong && !ok) {
                  window.sounds.playWrong();
                } else if (window.sounds?.playPop) {
                  window.sounds.playPop();
                }
              };
            });
          }

          // Render 2-Question Ear Comprehension Check
          const quizBox = document.getElementById('listenQuizContainer');
          const quizStatus = document.getElementById('listenQuizStatus');
          const quizAnswers = {};
          if (quizStatus) quizStatus.textContent = listenQuizPassed[clip.id] ? '✓ Passed (+10 XP)' : `0/${clip.quiz.length} Answered`;
          if (quizBox) {
            quizBox.innerHTML = clip.quiz.map((qItem, qIdx) => `
              <div class="sq-vp-q-block" data-lq-idx="${qIdx}">
                <p class="sq-vp-q-text">${qIdx + 1}. ${qItem.q}</p>
                <div class="sq-vp-q-opts">
                  ${qItem.opts.map((opt, oIdx) => `<button type="button" class="sq-vp-quiz-opt" data-lq-opt="${oIdx}">${opt}</button>`).join('')}
                </div>
                <p class="sq-vp-q-explain" style="display:none;"></p>
              </div>
            `).join('');
            quizBox.querySelectorAll('[data-lq-idx]').forEach(block => {
              const qIdx = parseInt(block.dataset.lqIdx || '0', 10);
              const qItem = clip.quiz[qIdx];
              const expEl = block.querySelector('.sq-vp-q-explain');
              block.querySelectorAll('[data-lq-opt]').forEach(btn => {
                btn.onclick = () => {
                  const oIdx = parseInt(btn.dataset.lqOpt || '0', 10);
                  const ok = oIdx === qItem.ans;
                  block.querySelectorAll('[data-lq-opt]').forEach((b, i) => {
                    b.classList.toggle('correct', i === qItem.ans);
                    b.classList.toggle('wrong', i === oIdx && !ok);
                  });
                  if (expEl) {
                    expEl.style.display = 'block';
                    expEl.textContent = `${ok ? '✓ Correct!' : '💡 Tip:'} ${qItem.exp}`;
                  }
                  quizAnswers[qIdx] = ok;
                  const answeredCount = Object.keys(quizAnswers).length;
                  if (quizStatus) quizStatus.textContent = `${answeredCount}/${clip.quiz.length} Answered`;
                  if (answeredCount === clip.quiz.length && !listenQuizPassed[clip.id]) {
                    listenQuizPassed[clip.id] = true;
                    setJSON('sq_listen_quiz_done', listenQuizPassed);
                    if (window.sounds?.playCorrect) window.sounds.playCorrect();
                    if (typeof window.awardLearningXP === 'function') window.awardLearningXP(10, '👂 Listening Check Passed (+10 XP)!');
                    checkGoldenEarAward(clip);
                  } else if (window.sounds?.playPop) {
                    window.sounds.playPop();
                  }
                };
              });
            });
          }

          // Render Interactive Choose-Your-Ending Scene Reaction
          const branchCard = document.getElementById('listenBranchCard');
          const branchPromptEl = document.getElementById('listenBranchPrompt');
          const branchOptsEl = document.getElementById('listenBranchOpts');
          const branchReactEl = document.getElementById('listenBranchReaction');
          const branchStatusEl = document.getElementById('listenBranchStatus');
          const brData = getListenBranchMap()[clip.id];
          if (branchCard && brData && branchPromptEl && branchOptsEl) {
            branchCard.style.display = 'block';
            branchPromptEl.textContent = brData.prompt;
            if (branchStatusEl) branchStatusEl.textContent = listenBranchDone[clip.id] ? '✓ Played (+10 XP)' : 'Pick Reply';
            if (branchReactEl) branchReactEl.style.display = 'none';
            branchOptsEl.innerHTML = brData.opts.map((o, oIdx) => `
              <button type="button" class="sq-listen-branch-opt" data-lbr-opt="${oIdx}">💬 "${o.text}"</button>
            `).join('');
            branchOptsEl.querySelectorAll('[data-lbr-opt]').forEach(btn => {
              btn.onclick = () => {
                const oIdx = parseInt(btn.dataset.lbrOpt || '0', 10);
                const chosen = brData.opts[oIdx];
                branchOptsEl.querySelectorAll('[data-lbr-opt]').forEach((b, i) => {
                  b.classList.toggle('correct', !!brData.opts[i].best);
                  b.classList.toggle('wrong', i === oIdx && !chosen.best);
                });
                if (branchReactEl) {
                  branchReactEl.style.display = 'block';
                  branchReactEl.textContent = `${chosen.best ? '🎭 Smart Reply!' : '💡 Try Polite Reply:'} ${chosen.reply}`;
                }
                if (chosen.best) {
                  setListenZippyMood('excited');
                  if (!listenBranchDone[clip.id]) {
                    listenBranchDone[clip.id] = true;
                    setJSON('sq_listen_branch_done', listenBranchDone);
                    if (branchStatusEl) branchStatusEl.textContent = '✓ Played (+10 XP)';
                    if (typeof window.awardLearningXP === 'function') window.awardLearningXP(10, '🎭 Smart Scene Reply (+10 XP)!');
                  }
                  if (window.sounds?.playSuccessChime) window.sounds.playSuccessChime();
                } else if (window.sounds?.playWrong) {
                  window.sounds.playWrong();
                }
                speakListenText(chosen.reply, listenSpeed, null, 0.94);
              };
            });
          } else if (branchCard) {
            branchCard.style.display = 'none';
          }

          // Done Toggle
          if (doneBtn) {
            doneBtn.onclick = () => {
              const nextSt = !listenCompletedClips[clip.id];
              listenCompletedClips[clip.id] = nextSt;
              setJSON('sq_listen_clips_done', listenCompletedClips);
              doneBtn.classList.toggle('completed', nextSt);
              doneBtn.textContent = nextSt ? '✓ Heard!' : '✓ Done';
              if (nextSt) {
                if (typeof window.markDailyQuestStep === 'function') window.markDailyQuestStep('listen');
                if (window.sounds?.playCorrect) window.sounds.playCorrect();
                if (typeof window.awardLearningXP === 'function') window.awardLearningXP(20, `🎧 Completed "${clip.title}" (+20 XP)!`);
              } else if (window.sounds?.playPop) {
                window.sounds.playPop();
              }
              const doneNow = Object.keys(listenCompletedClips).filter(k => listenCompletedClips[k]).length;
              if (counterEl) counterEl.textContent = `Clip ${listenClipIdx + 1} / ${packList.length} • ${doneNow}/${totalClips} Heard`;
            };
          }
        }

        // Bind static Listen & Learn controls once
        const lBackBtn = document.getElementById('listenLearnBackBtn');
        if (lBackBtn) lBackBtn.onclick = () => { stopListenLearnPlayback(); if (sounds?.playPop) sounds.playPop(); switchScreen('learn'); };

        document.querySelectorAll('#listenPackPills .sq-listen-pack-pill').forEach(p => {
          p.onclick = () => {
            listenPack = p.dataset.lpack || 'announcements';
            listenClipIdx = 0;
            if (sounds?.playPop) sounds.playPop();
            renderListenLearnScreen();
          };
        });
        document.querySelectorAll('#listenSpeedPills .sq-speed-pill').forEach(p => {
          p.onclick = () => {
            listenSpeed = parseFloat(p.dataset.rate || '0.8') || 0.8;
            document.querySelectorAll('#listenSpeedPills .sq-speed-pill').forEach(b => b.classList.toggle('active', b === p));
            if (sounds?.playPop) sounds.playPop();
          };
        });
        document.querySelectorAll('#listenVoicePitchPills [data-vfilter]').forEach(p => {
          p.classList.toggle('active', p.dataset.vfilter === listenVoiceFilter);
          p.onclick = () => {
            listenVoiceFilter = p.dataset.vfilter || 'normal';
            try { localStorage.setItem('sq_listen_voice_filter', listenVoiceFilter); } catch (e) {}
            document.querySelectorAll('#listenVoicePitchPills [data-vfilter]').forEach(b => b.classList.toggle('active', b === p));
            if (sounds?.playPop) sounds.playPop();
            if (typeof showToast === 'function') {
              const lbl = listenVoiceFilter === 'robot' ? '🤖 Robot Voice ON!' : (listenVoiceFilter === 'chipmunk' ? '🐿️ Chipmunk Voice ON!' : '👩 Normal Teacher Voice');
              showToast(lbl, '🎭');
            }
          };
        });
        const lPrevBtn = document.getElementById('listenPrevClipBtn');
        if (lPrevBtn) lPrevBtn.onclick = () => { listenClipIdx--; if (sounds?.playPop) sounds.playPop(); renderListenLearnScreen(); };
        const lNextBtn = document.getElementById('listenNextClipBtn');
        if (lNextBtn) lNextBtn.onclick = () => { listenClipIdx++; if (sounds?.playPop) sounds.playPop(); renderListenLearnScreen(); };

        window.openListenAndShadowMode = function() {
          listenBlindMode = true;
          renderListenLearnScreen();
          switchScreen('listenLearn');
          if (typeof showToast === 'function') {
            showToast('🎧 Listen & Storyland Studio: Listen first, shadow, or switch to Kids Tales!', '🎧');
          }
        };
        if (typeof window.syncHomeGoalAndStreak === 'function') window.syncHomeGoalAndStreak();
      }

      if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', wireStep3CoursesAndVideo);
      } else {
        setTimeout(wireStep3CoursesAndVideo, 280);
      }
    })();

/* ==========================================================================
       STEP 2: MULTI-LEVEL CONTENT ENGINE (SCREENS 9, 10, 11, 12 & 13 SYNC)
       ========================================================================== */
    (function initMultiLevelContentEngine() {
      // 1. Persisted State Helpers
      function getStoredJSON(key, fallback) {
        try {
          const raw = localStorage.getItem(key);
          return raw ? JSON.parse(raw) : fallback;
        } catch (e) {
          return fallback;
        }
      }
      function saveStoredJSON(key, val) {
        try { localStorage.setItem(key, JSON.stringify(val)); } catch (e) {}
      }

      let activeLevel = localStorage.getItem('sq_user_level') || 'intermediate';
      if (!['beginner', 'intermediate', 'advanced'].includes(activeLevel)) activeLevel = 'intermediate';

      let vocabMastered = getStoredJSON('sq_vocab_mastered', {});
      let vocabBookmarks = getStoredJSON('sq_vocab_bookmarks', {});
      let grammarCompleted = getStoredJSON('sq_grammar_completed', {});
      let convCompleted = getStoredJSON('sq_conv_completed', {});

      function awardLearningXP(amount, msg) {
        const boostUntil = parseInt(localStorage.getItem('sq_2x_xp_until') || '0', 10);
        const boostActive = boostUntil > Date.now();
        const finalAmount = boostActive ? amount * 2 : amount;
        const cur = parseInt(localStorage.getItem('sq_user_xp') || '0', 10) + finalAmount;
        try {
          localStorage.setItem('sq_user_xp', String(cur));
          const qPts = parseInt(localStorage.getItem('sq_quest_points') || String(cur), 10) + finalAmount;
          localStorage.setItem('sq_quest_points', String(qPts));
          const daysList = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
          const todayDay = daysList[new Date().getDay()];
          let dayMap = {};
          try { dayMap = JSON.parse(localStorage.getItem('sq_streak_days_map') || '{}') || {}; } catch (err) {}
          dayMap[todayDay] = true;
          localStorage.setItem('sq_streak_days_map', JSON.stringify(dayMap));
          const today = new Date().toISOString().slice(0, 10);
          const lastActive = localStorage.getItem('sq_last_active_date');
          let streak = parseInt(localStorage.getItem('sq_user_streak') || '1', 10);
          if (lastActive && lastActive !== today) {
            streak += 1;
            localStorage.setItem('sq_user_streak', String(streak));
          }
          localStorage.setItem('sq_last_active_date', today);
        } catch (e) {}
        const xpEl = document.getElementById('gamesArenaXpVal');
        if (xpEl) {
          xpEl.textContent = cur.toLocaleString();
          xpEl.classList.remove('sq-xp-pop');
          void xpEl.offsetWidth;
          xpEl.classList.add('sq-xp-pop');
        }
        if (window.SpeakQuestProgressEngine) {
          window.SpeakQuestProgressEngine.recordSession(finalAmount, msg || 'English Practice', 'practice');
        }
        const finalMsg = msg && boostActive ? `${msg} ⚡ 2× Boost (+${finalAmount} XP)` : msg;
        if (typeof showToast === 'function' && finalMsg) showToast(finalMsg, boostActive ? '⚡' : '⭐');
        // Increment Mystery Egg hatch counter (+1 step per rewarded activity, hatch buddy every 3 steps)
        try {
          const buddies = (window.SpeakQuestContentData && window.SpeakQuestContentData.KIDS_STICKER_BUDDIES) || [];
          let hatched = JSON.parse(localStorage.getItem('sq_kids_stickers') || '[]');
          if (!Array.isArray(hatched)) hatched = [];
          let eggProg = parseInt(localStorage.getItem('sq_egg_progress') || '0', 10) + 1;
          let freshlyHatchedBuddy = null;
          if (eggProg >= 3 && buddies.length > hatched.length) {
            eggProg = 0;
            const nextBuddy = buddies.find(b => !hatched.includes(b.id));
            if (nextBuddy) {
              hatched.push(nextBuddy.id);
              freshlyHatchedBuddy = nextBuddy;
              localStorage.setItem('sq_kids_stickers', JSON.stringify(hatched));
              localStorage.setItem('sq_pending_hatch_buddy', nextBuddy.id);
              if (window.sounds?.playChestOpen) window.sounds.playChestOpen();
              if (typeof showToast === 'function') showToast(`🥚 Egg Hatched! New Sticker: ${nextBuddy.icon} ${nextBuddy.name}!`, nextBuddy.icon);
            }
          }
          localStorage.setItem('sq_egg_progress', String(eggProg));

          // Update Daily 3-Star Treasure Chest progress
          const chestDay = new Date().toISOString().slice(0, 10);
          if (localStorage.getItem('sq_daily_chest_date') !== chestDay) {
            localStorage.setItem('sq_daily_chest_date', chestDay);
            localStorage.setItem('sq_daily_chest_stars', '1');
            localStorage.removeItem('sq_daily_chest_claimed');
          } else {
            const curStars = Math.min(3, parseInt(localStorage.getItem('sq_daily_chest_stars') || '0', 10) + 1);
            localStorage.setItem('sq_daily_chest_stars', String(curStars));
          }
          if (freshlyHatchedBuddy && typeof window.openKidsEggHatchCeremony === 'function') {
            setTimeout(() => {
              const onHome = document.getElementById('learnScreen')?.classList.contains('active');
              const modalBusy = document.getElementById('sqSheetOverlay')?.classList.contains('active') || document.getElementById('gameRewardModal')?.classList.contains('active');
              if (onHome && !modalBusy) {
                window.openKidsEggHatchCeremony(freshlyHatchedBuddy.id);
              }
            }, 180);
          }
        } catch (e) {}
        if (typeof window.syncHomeGoalAndStreak === 'function') window.syncHomeGoalAndStreak();
        syncProgressAnalytics();
      }
      window.awardLearningXP = awardLearningXP;

      // 2. Vocabulary Datasets (30 Words: 10 Beginner, 10 Intermediate, 10 Advanced)
      const VOCAB_DECKS = {
        beginner: [
          { id: 'b1', word: 'Greeting', phonetic: '/ˈɡriːtɪŋ/', meaning: 'A polite word or sign of welcome.', example: 'A warm <strong>greeting</strong> starts every conversation well.' },
          { id: 'b2', word: 'Polite', phonetic: '/pəˈlaɪt/', meaning: 'Showing respect and good manners toward others.', example: 'Always be <strong>polite</strong> when asking for help.' },
          { id: 'b3', word: 'Schedule', phonetic: '/ˈʃedjuːl/', meaning: 'A plan listing times for events or tasks.', example: 'Let me check my <strong>schedule</strong> for tomorrow morning.' },
          { id: 'b4', word: 'Neighbor', phonetic: '/ˈneɪbə/', meaning: 'Someone who lives near your home.', example: 'My friendly <strong>neighbor</strong> watered our plants.' },
          { id: 'b5', word: 'Journey', phonetic: '/ˈdʒɜːni/', meaning: 'An act of traveling from one place to another.', example: 'We enjoyed our train <strong>journey</strong> to the hills.' },
          { id: 'b6', word: 'Delicious', phonetic: '/dɪˈlɪʃəs/', meaning: 'Having a very pleasant taste or smell.', example: 'This homemade meal smells <strong>delicious</strong>!' },
          { id: 'b7', word: 'Helpful', phonetic: '/ˈhelpfʊl/', meaning: 'Ready to give help; useful.', example: 'The hotel staff was very <strong>helpful</strong> to us.' },
          { id: 'b8', word: 'Message', phonetic: '/ˈmesɪdʒ/', meaning: 'A written or spoken piece of information sent to someone.', example: 'Please send me a quick <strong>message</strong> when you arrive.' },
          { id: 'b9', word: 'Weather', phonetic: '/ˈweðə/', meaning: 'The state of the air outside (sun, rain, wind).', example: 'The sunny <strong>weather</strong> is great for a walk.' },
          { id: 'b10', word: 'Comfort', phonetic: '/ˈkʌmfət/', meaning: 'A state of physical ease and relaxation.', example: 'Speak slowly at your own <strong>comfort</strong> level.' }
        ],
        intermediate: [
          { id: 'i1', word: 'Confident', phonetic: '/ˈkɒnfɪd(ə)nt/', meaning: 'Feeling sure about yourself and your abilities.', example: 'She was <strong>confident</strong> during the interview.' },
          { id: 'i2', word: 'Fluency', phonetic: '/ˈfluːənsi/', meaning: 'The ability to speak or write smoothly and easily.', example: 'Daily speaking practice improves your English <strong>fluency</strong>.' },
          { id: 'i3', word: 'Enthusiastic', phonetic: '/ɪnˌθjuːziˈæstɪk/', meaning: 'Showing intense and eager enjoyment or interest.', example: 'The students were <strong>enthusiastic</strong> to learn idioms.' },
          { id: 'i4', word: 'Grateful', phonetic: '/ˈɡreɪtfʊl/', meaning: 'Feeling or showing appreciation for kindness.', example: 'I am deeply <strong>grateful</strong> for your helpful feedback.' },
          { id: 'i5', word: 'Persevere', phonetic: '/ˌpɜːsɪˈvɪə/', meaning: 'Continue in a task despite difficulty or delay.', example: 'If you <strong>persevere</strong>, you will master spoken English.' },
          { id: 'i6', word: 'Articulate', phonetic: '/ɑːˈtɪkjʊlət/', meaning: 'Expressing ideas clearly and effectively in speech.', example: 'He gave an <strong>articulate</strong> presentation to the team.' },
          { id: 'i7', word: 'Ambitious', phonetic: '/æmˈbɪʃəs/', meaning: 'Having a strong desire to achieve success.', example: 'She has <strong>ambitious</strong> goals for her career.' },
          { id: 'i8', word: 'Empathetic', phonetic: '/ˌempəˈθetɪk/', meaning: 'Understanding and sharing the feelings of others.', example: 'A good leader is calm and <strong>empathetic</strong>.' },
          { id: 'i9', word: 'Versatile', phonetic: '/ˈvɜːsətaɪl/', meaning: 'Able to adapt easily to many different activities.', example: 'English is a <strong>versatile</strong> global language.' },
          { id: 'i10', word: 'Curious', phonetic: '/ˈkjʊərɪəs/', meaning: 'Eager to know or discover something new.', example: 'Stay <strong>curious</strong> and practice new phrases daily.' }
        ],
        advanced: [
          { id: 'a1', word: 'Eloquent', phonetic: '/ˈeləkwənt/', meaning: 'Fluent, graceful, and persuasive in speaking.', example: 'Her <strong>eloquent</strong> keynote inspired everyone.' },
          { id: 'a2', word: 'Pragmatic', phonetic: '/præɡˈmætɪk/', meaning: 'Dealing with problems sensibly and realistically.', example: 'We took a <strong>pragmatic</strong> approach to the deadline.' },
          { id: 'a3', word: 'Consensus', phonetic: '/kənˈsensəs/', meaning: 'A general agreement reached by a group.', example: 'The team reached a <strong>consensus</strong> after debating.' },
          { id: 'a4', word: 'Substantiate', phonetic: '/səbˈstænʃieɪt/', meaning: 'Provide solid evidence to support a claim.', example: 'Please <strong>substantiate</strong> your forecast with data.' },
          { id: 'a5', word: 'Diplomacy', phonetic: '/dɪˈpləʊməsi/', meaning: 'Skill in handling sensitive people and talks tactfully.', example: 'She resolved the dispute with calm <strong>diplomacy</strong>.' },
          { id: 'a6', word: 'Discrepancy', phonetic: '/dɪˈskrepənsi/', meaning: 'An unexpected difference between two facts.', example: 'He spotted a slight <strong>discrepancy</strong> in the report.' },
          { id: 'a7', word: 'Nuance', phonetic: '/ˈnjuːɑːns/', meaning: 'A subtle shade of meaning or expression.', example: 'Learning idioms adds <strong>nuance</strong> to your speech.' },
          { id: 'a8', word: 'Resilient', phonetic: '/rɪˈzɪlɪənt/', meaning: 'Able to recover quickly from difficult situations.', example: '<strong>Resilient</strong> learners treat mistakes as stepping stones.' },
          { id: 'a9', word: 'Cogent', phonetic: '/ˈkəʊdʒənt/', meaning: 'Clear, logical, and deeply convincing.', example: 'He presented a <strong>cogent</strong> argument to the board.' },
          { id: 'a10', word: 'Formidable', phonetic: '/ˈfɔːmɪdəbl/', meaning: 'Inspiring respect through impressive ability.', example: 'She is a <strong>formidable</strong> debater and negotiator.' }
        ]
      };

      // 3. Grammar Lessons Datasets (15 Lessons: 5 per level)
      const GRAMMAR_DECKS = {
        beginner: [
          {
            id: 'gb1', title: 'Present Simple Tense',
            desc: 'Used for daily habits, routines, general truths, and everyday schedules.',
            formula: 'Subject + Base Verb (+ s/es for He/She/It)',
            commonFix: { dont: 'I am waking up at 6 AM daily.', doIt: 'I wake up at 6 AM every day.' },
            examples: ['I <strong>drink</strong> masala tea every morning.', 'She <strong>speaks</strong> clearly with customers.', 'The morning bus <strong>arrives</strong> at 8:30 AM.'],
            practice: 'She speaks politely with every customer.'
          },
          {
            id: 'gb2', title: 'Present Continuous Tense',
            desc: 'Describes actions happening right now at the moment of speaking.',
            formula: 'Subject + am / is / are + Verb-ing',
            commonFix: { dont: 'I am having a cold since yesterday.', doIt: 'I have a cold (never add -ing to have/know).' },
            examples: ['I <strong>am waiting</strong> near the main gate.', 'They <strong>are checking</strong> the delivery receipt.', 'He <strong>is paying</strong> at the UPI counter.'],
            practice: 'I am waiting outside the main gate right now.'
          },
          {
            id: 'gb3', title: 'Articles: A, An & The',
            desc: 'Use "a/an" for general singular nouns and "the" for specific known places or things.',
            formula: 'a + consonant sound | an + vowel sound | the + specific',
            commonFix: { dont: 'I need umbrella because rain started.', doIt: 'I need an umbrella because it started raining.' },
            examples: ['Please give me <strong>a</strong> printed bill.', 'Wait right outside <strong>the</strong> green gate.', 'Take <strong>an</strong> auto if you are running late.'],
            practice: 'Please take an umbrella and keep the receipt.'
          },
          {
            id: 'gb4', title: 'Simple Past Tense',
            desc: 'Used for completed actions that happened yesterday or at a definite past time.',
            formula: 'Subject + Past Verb (V2) / did + Base Verb',
            commonFix: { dont: 'Yesterday I did not went to the bank.', doIt: 'Yesterday I did not go to the bank.' },
            examples: ['We <strong>bought</strong> vegetables at the morning market.', 'Did you <strong>receive</strong> the OTP message?', 'He <strong>paid</strong> the electricity bill last night.'],
            practice: 'Did you receive the delivery OTP yesterday?'
          },
          {
            id: 'gb5', title: 'Polite Requests with Can',
            desc: 'Ask strangers, neighbors, or clerks for help politely without sounding bossy.',
            formula: 'Can / Could + Subject + Base Verb + please?',
            commonFix: { dont: 'Give me one glass water fast.', doIt: 'Can I please have a glass of water?' },
            examples: ['<strong>Can you check</strong> this UPI payment once?', '<strong>Can I sit</strong> beside the window please?', '<strong>Can we speak</strong> after my work shift at five?'],
            practice: 'Can you help me check this form, please?'
          }
        ],
        intermediate: [
          {
            id: 'gi1', title: 'Present Perfect Tense',
            desc: 'Used for completed errands, bills, or life updates connected to right now.',
            formula: 'Have / Has + V3 (past participle)',
            commonFix: { dont: 'Myself finished the KYC form already.', doIt: 'I have finished the KYC form already.' },
            examples: ['I <strong>have paid</strong> the shopkeeper by UPI.', 'She <strong>has submitted</strong> her college application.', 'We <strong>have spoken</strong> to the plumber already.'],
            practice: 'I have paid the bill and saved the receipt.'
          },
          {
            id: 'gi2', title: 'Modal Verbs (Could / Should)',
            desc: 'Make respectful requests at banks/clinics and give friendly advice naturally.',
            formula: 'Subject + Could / Should + Base Verb',
            commonFix: { dont: 'Please revert back me same today.', doIt: 'Could you please reply to me by evening?' },
            examples: ['<strong>Could you tell</strong> me which counter is for KYC?', 'You <strong>should keep</strong> the receipt for seven days.', 'We <strong>could take</strong> the metro to save time.'],
            practice: 'Could you tell me which counter handles passbooks?'
          },
          {
            id: 'gi3', title: 'Since vs. For',
            desc: 'Use "since" with a start point (since morning / 2022) and "for" with total time (for 20 minutes / 3 years).',
            formula: 'for + duration (2 hours) | since + start time (8 AM)',
            commonFix: { dont: 'I am waiting here from two hours.', doIt: 'I have been waiting here for two hours.' },
            examples: ['We have waited at the clinic <strong>for</strong> forty minutes.', 'She has worked at the store <strong>since</strong> Monday.', 'It has been raining <strong>since</strong> early morning.'],
            practice: 'I have lived in this neighborhood for five years.'
          },
          {
            id: 'gi4', title: 'Future: Will vs. Going To',
            desc: 'Use "going to" for existing plans, and "will" for quick promises or spontaneous help.',
            formula: 'am/is/are going to + Verb | will + Verb',
            commonFix: { dont: 'I will call you back within five minute.', doIt: 'I will call you right back in five minutes.' },
            examples: ['I <strong>am going to visit</strong> the bank tomorrow morning.', 'Wait—I <strong>will hold</strong> the door for you!', 'We <strong>are going to buy</strong> school books this evening.'],
            practice: 'I am going to pay the electric bill tomorrow morning.'
          },
          {
            id: 'gi5', title: 'First Conditional',
            desc: 'Plan real everyday backup steps when schedules, traffic, or weather change.',
            formula: 'If + Present Simple, Subject + will + Verb',
            commonFix: { dont: 'If it will rain, we will take auto.', doIt: 'If it rains, we will take an auto.' },
            examples: ['If the bus is delayed, I <strong>will take</strong> a shared auto.', 'If you ask politely, the clerk <strong>will explain</strong> clearly.', 'We <strong>will save</strong> time if we go before noon.'],
            practice: 'If the bus is late, I will take an auto.'
          }
        ],
        advanced: [
          {
            id: 'ga1', title: 'Third Conditional',
            desc: 'Explain what would have happened differently in past work, travel, or bill issues.',
            formula: 'If + had + V3, Subject + would have + V3',
            commonFix: { dont: 'If I would have left early, train would catch.', doIt: 'If I had left earlier, I would have caught the train.' },
            examples: ['If we <strong>had left</strong> ten minutes earlier, we <strong>would have caught</strong> it.', 'They <strong>would have refunded</strong> it if you had kept the bill.', 'Had I checked the PIN, it <strong>would have gone</strong> through.'],
            practice: 'If we had left earlier, we would have caught the train.'
          },
          {
            id: 'ga2', title: 'Negative Inversion',
            desc: 'Highlight dedication or rare problems cleanly during formal complaints or interviews.',
            formula: 'Not only / Scarcely + Auxiliary + Subject + Verb',
            commonFix: { dont: 'Not only he helped me, he did not took extra.', doIt: 'Not only did he help me, he charged a fair price.' },
            examples: ['<strong>Not only did</strong> she solve the billing error, she apologized politely.', '<strong>Rarely have we</strong> received such quick delivery service.', '<strong>Never have I</strong> missed an important work shift.'],
            practice: 'Not only was the staff polite, they resolved it fast.'
          },
          {
            id: 'ga3', title: 'Passive Reporting Structures',
            desc: 'State official rules, bank notices, and school guidelines calmly and clearly.',
            formula: 'It is advised / expected that + Clause',
            commonFix: { dont: 'Bank telling that OTP must not share.', doIt: 'Customers are advised not to share their OTP.' },
            examples: ['It <strong>is widely recommended</strong> to verify receipts before leaving.', 'Two ID copies <strong>are expected to be</strong> attached.', 'Water supply <strong>is scheduled to</strong> resume by six PM.'],
            practice: 'Customers are requested to carry one valid ID proof.'
          },
          {
            id: 'ga4', title: 'Cleft Sentences for Focus',
            desc: 'Emphasize what matters most when explaining a problem to a manager, doctor, or teacher.',
            formula: 'What + Subject + Verb + is / was + Focus',
            commonFix: { dont: 'Only timing is main problem for my duty.', doIt: 'What matters most is keeping our shift timing steady.' },
            examples: ['<strong>What matters most</strong> is speaking clearly step by step.', '<strong>It was the broken card reader</strong> that delayed payment.', '<strong>What we need</strong> is one written confirmation.'],
            practice: 'What matters most is speaking calmly and clearly.'
          },
          {
            id: 'ga5', title: 'Subjunctive Mood',
            desc: 'Make clear formal requests at hospitals, apartments, or HR desks politely.',
            formula: 'recommend / suggest that + Subject + Base Verb',
            commonFix: { dont: 'Doctor told me that I should must rest.', doIt: 'The doctor recommended that I rest for two days.' },
            examples: ['The doctor suggested that she <strong>take</strong> medicine after lunch.', 'It is important that everyone <strong>carry</strong> exact change.', 'The manager asked that he <strong>submit</strong> forms before noon.'],
            practice: 'The doctor advised that I rest after evening meals.'
          }
        ]
      };

      // 4. Real-Life Conversations (4 Categories × 3 Levels = 12 Everyday Scenarios)
      const CONV_SCENARIOS = {
        beginner: {
          travel: {
            id: 'cb_travel', img: 'assets/speakquest/conv_airport_clean.png',
            title: 'At the Airport',
            sub: 'Learn useful English phrases for check-in, security and boarding.',
            dialogue: 'Good morning! May I see your passport and boarding pass? Here you go. Where is the check-in counter?',
            phrases: ['Where is the check-in counter?', 'Can I have my boarding pass?', 'What time does the flight board?']
          },
          shopping: {
            id: 'cb_shopping', img: 'assets/speakquest/course_cafe_clean.png',
            title: 'Kirana & Vegetable Shop',
            sub: 'Friendly everyday words for checking fresh items, weights, and UPI pay.',
            dialogue: 'Hello! How much are fresh apples per kilo today? Hundred rupees a kilo—very fresh! Can I pay through UPI QR code?',
            phrases: ['How much is half a kilo of tomatoes?', 'Are these onions fresh today?', 'Can I scan the UPI QR code, please?']
          },
          work: {
            id: 'cb_work', img: 'assets/speakquest/lesson_video_clean.png',
            title: 'First Day at Work',
            sub: 'Warm introductions and polite questions with supervisors and coworkers.',
            dialogue: 'Hello! I am Kabir, I joined today at the front desk. Welcome Kabir! Let me show you where our customer registers are kept.',
            phrases: ['Hello! Nice to meet you—I joined today.', 'Could you show me where the staff counter is?', 'Please let me know if you need any help.']
          },
          daily: {
            id: 'cb_daily', img: 'assets/speakquest/course_cafe_clean.png',
            title: 'Tea Stall & Snacks',
            sub: 'Order tea, coffee, or parcel snacks naturally with confidence.',
            dialogue: 'Good evening! Could I have one masala tea with less sugar and a sandwich, please? Sure—to eat here or parcel?',
            phrases: ['Could I have one tea with less sugar, please?', 'Please pack this as a takeaway parcel.', 'Here is exact change—thank you!']
          }
        },
        intermediate: {
          travel: {
            id: 'ci_travel', img: 'assets/speakquest/conv_airport_clean.png',
            title: 'At the Airport',
            sub: 'Learn useful English phrases for check-in, security and boarding.',
            dialogue: 'Good morning! May I see your passport and boarding pass? Here you go. Where is the check-in counter?',
            phrases: ['Where is the check-in counter?', 'Can I have my boarding pass?', 'What time does the flight board?']
          },
          shopping: {
            id: 'ci_shopping', img: 'assets/speakquest/course_cafe_clean.png',
            title: 'Exchanging Size With Bill',
            sub: 'Polite phrases for sizes, fitting rooms, and swapping with a receipt.',
            dialogue: 'Excuse me, could I exchange this shirt for a medium size? Certainly, do you have the original bill with you?',
            phrases: ['Do you have this cotton shirt in medium?', 'I have the bill—could I exchange sizes please?', 'Where is the billing and exchange counter?']
          },
          work: {
            id: 'ci_work', img: 'assets/speakquest/track_conv_clean.png',
            title: 'Supervisor & Team Check-In',
            sub: 'Give clear daily updates and clarify timings politely.',
            dialogue: 'Good morning team! Have all morning delivery orders been packed? Almost done—we will finish the last two within ten minutes.',
            phrases: ['All morning customer calls are completed.', 'Could you confirm whether four PM is our deadline?', 'I have sent the updated file to your inbox.']
          },
          daily: {
            id: 'ci_daily', img: 'assets/speakquest/lesson_video_clean.png',
            title: 'Delivery Call & Directions',
            sub: 'Guide parcel riders, cab drivers, or guests clearly using real landmarks.',
            dialogue: 'Excuse me, can you tell me the way to Metro Gate Two? Walk straight past the chemist shop and turn left after the petrol pump.',
            phrases: ['Walk straight past the petrol pump and turn left.', 'Please leave the delivery parcel with the gate guard.', 'Thank you so much for guiding me clearly!']
          }
        },
        advanced: {
          travel: {
            id: 'ca_travel', img: 'assets/speakquest/conv_airport_clean.png',
            title: 'Missed Train & Rebooking Desk',
            sub: 'Handle unexpected travel delays calmly and ask about next options.',
            dialogue: 'My morning train was delayed due to fog. Could you guide me on booking the next available seat today?',
            phrases: ['Could you check the earliest alternative departure?', 'Will this ticket remain valid for the next train?', 'Where can I collect a delay slip for reimbursement?']
          },
          shopping: {
            id: 'ca_shopping', img: 'assets/speakquest/course_cafe_clean.png',
            title: 'Failed UPI & Store Refund',
            sub: 'Resolve double charges or warranty replacements politely and firmly.',
            dialogue: 'Excuse me, my UPI account was debited twice for this receipt. Here is the transaction ID—could we initiate a refund?',
            phrases: ['My account was debited twice—here is the transaction ID.', 'This mixer is under one-year warranty—may I request a repair?', 'Could I please get a written refund reference number?']
          },
          work: {
            id: 'ca_work', img: 'assets/speakquest/track_conv_clean.png',
            title: 'HR Salary & Shift Clarification',
            sub: 'Discuss shift timings, leave requests, or appraisals professionally.',
            dialogue: 'Thank you for meeting with me. Since I completed all Q1 targets early, could we discuss my shift preference and next appraisal step?',
            phrases: ['Could we review my leave balance for next month?', 'I wanted to clarify the overtime calculation politely.', 'What additional skills would help me grow into a senior role?']
          },
          daily: {
            id: 'ca_daily', img: 'assets/speakquest/lesson_video_clean.png',
            title: 'Clinic & Medical Store',
            sub: 'Explain symptoms clearly to a doctor and double-check medicine dosages.',
            dialogue: 'Good morning Doctor. I have had a sore throat and mild fever since Tuesday. Should I take these tablets before or after meals?',
            phrases: ['I have had a mild fever and cough since Tuesday evening.', 'Should this syrup be taken before or after meals?', 'Could you please write the dosage timing on the strip?']
          }
        }
      };

      function getDailyVocabStream() {
        const raw = (window.SpeakQuestContentData && Array.isArray(window.SpeakQuestContentData.DAILY_VOCAB_STREAM) && window.SpeakQuestContentData.DAILY_VOCAB_STREAM.length)
          ? window.SpeakQuestContentData.DAILY_VOCAB_STREAM
          : [...VOCAB_DECKS.beginner, ...VOCAB_DECKS.intermediate, ...VOCAB_DECKS.advanced];
        const bpWord = {
          id: 'vb_confident',
          word: 'Confident',
          phonetic: "/'kɒnfɪdənt/",
          meaning: 'Feeling sure about yourself.',
          example: 'She was <strong>confident</strong> during the interview.',
          examples: ['She was <strong>confident</strong> during the interview.']
        };
        const rest = raw.filter(w => w.id !== 'vb_confident').slice(0, 9);
        return [...rest.slice(0, 4), bpWord, ...rest.slice(4)];
      }
      function getTodayVocabIndex() {
        return 4; // Index 4 = "5 / 10" ("Confident") matching Blueprint Screen 14
      }
      window.getSqDailyVocabStream = getDailyVocabStream;
      window.openSqVocabById = function(wid) {
        const list = getDailyVocabStream();
        const idx = list.findIndex(w => w.id === wid);
        if (idx >= 0) renderVocabCard(idx);
        switchScreen('vocabBuilder');
      };
      let vocabIdx = getTodayVocabIndex();
      let grammarIdx = 3; // Index 3 = "Lesson 4 of 10" ("Present Perfect Tense") matching Blueprint Screen 15
      let convCategory = 'travel';
      let convStreamIdx = 0;
      let convFromPool = false;
      let convCustomTopic = '';
      let isPlayingConvAudio = false;

      // Sync all `.sq-level-pills`, Games Arena pills, & Profile level label
      function applyGlobalLevel(level, shouldRefresh) {
        if (!['beginner', 'intermediate', 'advanced'].includes(level)) return;
        if (window.SpeakQuestAuthEngine && !window.SpeakQuestAuthEngine.canAccessLevel(level)) {
          level = 'beginner';
        }
        activeLevel = level;
        try { localStorage.setItem('sq_user_level', level); } catch (e) {}

        document.querySelectorAll('.sq-level-btn').forEach(btn => {
          btn.classList.toggle('active', btn.dataset.level === level);
        });
        document.querySelectorAll('.games-level-btn').forEach(btn => {
          btn.classList.toggle('active', btn.dataset.level === level);
        });

        const labelMap = { beginner: 'Beginner', intermediate: 'Intermediate', advanced: 'Advanced' };
        document.querySelectorAll('.level-text-val').forEach(el => {
          el.textContent = labelMap[level];
        });

        if (shouldRefresh) {
          renderVocabCard(vocabIdx);
          renderGrammarLesson(grammarIdx);
          renderConversationScenario(convCategory);
          if (typeof window._sqRefreshSpeakingDeck === 'function') window._sqRefreshSpeakingDeck();
        }
      }

      // Render Screen 10: Daily Vocabulary Builder (Level-Free Word of the Day + Practical Contexts)
      let kidsPicIdx = 0;
      let kidsChatIdx = 0;
      let activeVocabSubTab = 'all';
      function applyVocabSubTab(tabMode) {
        activeVocabSubTab = tabMode || 'all';
        const panel = document.getElementById('vocabKidsPicturePanel');
        const mainFlash = document.querySelector('#vocabBuilderScreen .vocab-flashcard');
        const dailyBanner = document.getElementById('vocabDailyBanner');
        const progHeader = document.querySelector('#vocabBuilderScreen .vocab-progress-header');
        const footerCtrl = document.querySelector('#vocabBuilderScreen .vocab-footer-controls');
        if (panel) panel.style.display = activeVocabSubTab === 'daily' ? 'none' : 'block';
        if (mainFlash) mainFlash.style.display = activeVocabSubTab === 'pics' ? 'none' : '';
        if (dailyBanner) dailyBanner.style.display = activeVocabSubTab === 'pics' ? 'none' : '';
        if (progHeader) progHeader.style.display = activeVocabSubTab === 'pics' ? 'none' : '';
        if (footerCtrl) footerCtrl.style.display = activeVocabSubTab === 'pics' ? 'none' : '';
        document.querySelectorAll('#vocabModeTabs .sq-pr-tab').forEach(b => {
          b.classList.toggle('active', b.dataset.vtab === activeVocabSubTab);
        });
      }
      function renderKidsPictureVocabPanel() {
        const panel = document.getElementById('vocabKidsPicturePanel');
        if (!panel) return;
        applyVocabSubTab(activeVocabSubTab);
        document.querySelectorAll('#vocabModeTabs .sq-pr-tab').forEach(b => {
          if (!b.dataset.bound) {
            b.dataset.bound = '1';
            b.onclick = () => {
              if (sounds?.playPop) sounds.playPop();
              applyVocabSubTab(b.dataset.vtab || 'all');
            };
          }
        });

        const pics = (window.SpeakQuestContentData && window.SpeakQuestContentData.KIDS_PICTURE_WORDS) || [];
        const chats = (window.SpeakQuestContentData && window.SpeakQuestContentData.KIDS_ADVENTURE_CHATS) || [];
        if (!pics.length) return;
        kidsPicIdx = ((kidsPicIdx % pics.length) + pics.length) % pics.length;
        const pw = pics[kidsPicIdx];

        const iconEl = document.getElementById('kpwBigIcon');
        const puppyEl = document.getElementById('kpwPuppyArt');
        const tagEl = document.getElementById('kpwDayTag');
        const wordEl = document.getElementById('kpwWordTitle');
        const defEl = document.getElementById('kpwWordDef');
        const hearBtn = document.getElementById('kpwHearBtn');
        const promptEl = document.getElementById('kpwBlankPrompt');
        const tilesEl = document.getElementById('kpwOptionTiles');
        const fbEl = document.getElementById('kpwFeedbackLine');
        const nextBtn = document.getElementById('kpwNextPicBtn');

        if (kidsPicIdx === 0 && puppyEl) {
          puppyEl.style.display = 'block';
          if (iconEl) iconEl.style.display = 'none';
        } else {
          if (puppyEl) puppyEl.style.display = 'none';
          if (iconEl) { iconEl.style.display = 'inline'; iconEl.textContent = pw.icon; }
        }
        if (tagEl) tagEl.textContent = `Picture Word #${kidsPicIdx + 1}`;
        if (wordEl) wordEl.textContent = pw.word;
        if (defEl) defEl.textContent = pw.def;
        if (hearBtn) hearBtn.onclick = () => { if (sounds?.playBubble) sounds.playBubble(); speakTextClean(`${pw.word}! ${pw.ex}`, 0.9); };
        if (promptEl) promptEl.innerHTML = `${pw.blankBefore} <span class="sq-cloze-blank" id="kpwBlankVal">___</span>${pw.blankAfter}`;
        if (fbEl) fbEl.style.display = 'none';
        if (tilesEl) {
          tilesEl.innerHTML = pw.opts.map((o, i) => `
            <button type="button" class="sq-kpw-tile" data-kpw-opt="${i}">${o.icon} ${o.w}</button>
          `).join('');
          tilesEl.querySelectorAll('[data-kpw-opt]').forEach(btn => {
            btn.onclick = () => {
              const oIdx = parseInt(btn.dataset.kpwOpt || '0', 10);
              const picked = pw.opts[oIdx];
              const ok = picked.w === pw.blankWord;
              tilesEl.querySelectorAll('[data-kpw-opt]').forEach((b, idx) => {
                b.classList.toggle('correct', pw.opts[idx].w === pw.blankWord);
                b.classList.toggle('wrong', b === btn && !ok);
              });
              const bv = document.getElementById('kpwBlankVal');
              if (bv && ok) bv.textContent = picked.w;
              if (fbEl) {
                fbEl.style.display = 'block';
                fbEl.textContent = ok ? `⭐⭐⭐ Awesome! "${pw.ex}" (+10 XP)` : `💡 Oops! Tap "${pw.blankWord}"!`;
              }
              if (ok) {
                if (sounds?.playCorrect) sounds.playCorrect();
                awardLearningXP(10, `🧩 Picture Word Nailed: ${pw.word} (+10 XP)!`);
              } else if (sounds?.playWrong) {
                sounds.playWrong();
              }
            };
          });
        }
        if (nextBtn) nextBtn.onclick = () => { kidsPicIdx++; kidsChatIdx++; if (sounds?.playPop) sounds.playPop(); renderKidsPictureVocabPanel(); };

        if (chats.length) {
          const ch = chats[kidsChatIdx % chats.length];
          const cTitle = document.getElementById('kpwChatTitle');
          const cThem = document.getElementById('kpwChatThem');
          const cYou = document.getElementById('kpwChatSpeakBtn');
          if (cTitle) cTitle.textContent = `${ch.icon} ${ch.title}`;
          if (cThem) cThem.textContent = ch.them;
          if (cYou) {
            cYou.textContent = `🎤 "${ch.you}"`;
            cYou.onclick = () => {
              if (sounds?.playBubble) sounds.playBubble();
              speakTextClean(ch.you, 0.92);
              if (typeof showToast === 'function') showToast(`🎤 Say aloud: "${ch.you}"`, ch.icon || '🎤');
            };
          }
        }
      }
      window.renderKidsPictureVocabPanel = renderKidsPictureVocabPanel;

      function renderVocabCard(idx) {
        renderKidsPictureVocabPanel();
        const deck = getDailyVocabStream();
        if (!deck.length) return;
        if (idx === undefined || idx === null) idx = vocabIdx;
        idx = ((idx % deck.length) + deck.length) % deck.length;
        vocabIdx = idx;

        const todayIdx = getTodayVocabIndex();
        const item = deck[vocabIdx];
        const masteredCount = deck.filter(w => vocabMastered[w.id]).length;
        const isMastered = !!vocabMastered[item.id];
        const isBookmarked = !!vocabBookmarks[item.id];

        const dayBadge = document.getElementById('vocabDayBadge');
        const jumpTodayBtn = document.getElementById('vocabJumpTodayBtn');
        const wordEl = document.getElementById('vocabMainWord');
        const phonEl = document.getElementById('vocabPhonetic');
        const meanEl = document.getElementById('vocabMeaningText');
        const whereEl = document.getElementById('vocabWhereUsedText');
        const exEl = document.getElementById('vocabExampleText');
        const exListEl = document.getElementById('vocabExamplesList');
        const fixBox = document.getElementById('vocabUsageFixBox');
        const counterEl = document.getElementById('vocabCounterBadge');
        const deckLabel = document.getElementById('vocabDeckLabel');
        const fillEl = document.getElementById('vocabProgressBarFill');
        const masterBtn = document.getElementById('vocabMasterToggleBtn');
        const bmBtn = document.getElementById('vocabBookmarkBtn');

        if (dayBadge) {
          dayBadge.textContent = vocabIdx === todayIdx
            ? `📅 Today's Word (Day ${vocabIdx + 1})`
            : `📖 Daily Word #${vocabIdx + 1}`;
        }
        if (jumpTodayBtn) {
          jumpTodayBtn.style.display = vocabIdx === todayIdx ? 'none' : 'inline-block';
        }
        if (wordEl) wordEl.textContent = item.word;
        if (phonEl) phonEl.textContent = item.phonetic;
        if (meanEl) {
          const nativeGloss = window.SpeakQuestI18n?.getVocabGloss ? window.SpeakQuestI18n.getVocabGloss(item.word) : '';
          meanEl.textContent = nativeGloss ? `${item.meaning} (${nativeGloss})` : item.meaning;
        }
        if (whereEl) whereEl.textContent = item.whereUsed || 'Everyday calls, shops, travel & conversations';

        const examplesArr = Array.isArray(item.examples) && item.examples.length
          ? item.examples
          : [item.example || `I use "${item.word}" clearly in daily conversations.`];
        if (exEl) exEl.innerHTML = examplesArr[0];
        if (exListEl) {
          exListEl.innerHTML = examplesArr.map((exHtml, eIdx) => `
            <button type="button" class="sq-vocab-ex-btn" data-vex-idx="${eIdx}">
              <span>${eIdx + 1}. ${exHtml}</span>
              <span aria-hidden="true">🔊</span>
            </button>
          `).join('');
          exListEl.querySelectorAll('[data-vex-idx]').forEach(btn => {
            btn.onclick = () => {
              const eIdx = parseInt(btn.dataset.vexIdx || '0', 10);
              const plain = String(examplesArr[eIdx] || '').replace(/<[^>]+>/g, '');
              if (sounds?.playPop) sounds.playPop();
              speakShortPhrase(plain);
            };
          });
        }
        if (fixBox) {
          if (item.commonFix) {
            fixBox.style.display = 'flex';
            fixBox.innerHTML = `
              <div class="sq-fix-pill dont"><span>❌ Don't say:</span><span>"${item.commonFix.dont}"</span></div>
              <button type="button" class="sq-fix-pill say" id="vocabSayFixBtn"><span>✅ Say this:</span><span>"${item.commonFix.doIt}" 🔊</span></button>
            `;
            const fixSayBtn = document.getElementById('vocabSayFixBtn');
            if (fixSayBtn) fixSayBtn.onclick = () => speakShortPhrase(item.commonFix.doIt);
          } else {
            fixBox.style.display = 'none';
          }
        }
        if (deckLabel) deckLabel.textContent = (window.SpeakQuestI18n?.t('vocab_deck_lbl')) || "Today's Words";
        if (counterEl) counterEl.textContent = `${vocabIdx + 1} / ${deck.length}`;
        if (fillEl) fillEl.style.width = `${((vocabIdx + 1) / deck.length) * 100}%`;

        const mlBox = document.getElementById('vocabMultiLangBox');
        if (mlBox) {
          const i18n = window.SpeakQuestI18n;
          const studyList = i18n?.getStudyLanguages ? i18n.getStudyLanguages() : ['English'];
          if (studyList.length > 1 || (studyList[0] && studyList[0] !== 'English')) {
            const rows = i18n.getWordTranslations(item.word);
            mlBox.style.display = 'flex';
            mlBox.innerHTML = `<div class="sq-ml-title">🌐 Multi-Language Study (${rows.length} Active)</div>` + rows.map((r, rIdx) => `
              <div class="sq-ml-row" data-vml-idx="${rIdx}">
                <div class="sq-ml-row-left">
                  <span class="sq-ml-code">${r.meta?.code || r.lang.slice(0, 2).toUpperCase()}</span>
                  <span class="sq-ml-txt">${r.text}</span>
                </div>
                <span aria-hidden="true">🔊</span>
              </div>
            `).join('');
            mlBox.querySelectorAll('[data-vml-idx]').forEach(rowEl => {
              rowEl.onclick = () => {
                const rowItem = rows[parseInt(rowEl.dataset.vmlIdx || '0', 10)];
                if (rowItem && i18n?.speakInLanguage) i18n.speakInLanguage(rowItem.speakText, rowItem.lang, 0.9);
              };
            });
          } else {
            mlBox.style.display = 'none';
            mlBox.innerHTML = '';
          }
        }

        if (masterBtn) {
          masterBtn.classList.toggle('completed', isMastered);
          masterBtn.textContent = isMastered ? '✓ Mastered!' : '✓ Mark Mastered';
        }
        if (bmBtn) {
          const svgPath = bmBtn.querySelector('svg path');
          if (svgPath) {
            svgPath.setAttribute('fill', isBookmarked ? '#7C3AED' : 'none');
            svgPath.setAttribute('stroke', isBookmarked ? '#7C3AED' : '#1E1B4B');
          } else {
            bmBtn.textContent = isBookmarked ? '⭐' : '🔖';
          }
        }
      }

      // Render Screen 15: Grammar Made Easy (10 Clean Blueprint Lessons)
      const BP_GRAMMAR_10 = [
        { id: 'bp_g1', title: 'Present Simple Tense', desc: 'Used for daily habits, routines, general truths, and everyday schedules.', formula: 'Subject + Base Verb (+ s/es)', examples: ['I <strong>drink</strong> masala tea every morning.', 'She <strong>speaks</strong> clearly with customers.', 'The morning bus <strong>arrives</strong> at 8:30 AM.'], practice: 'She speaks clearly with every customer.' },
        { id: 'bp_g2', title: 'Present Continuous Tense', desc: 'Describes actions happening right now at the moment of speaking.', formula: 'Subject + am / is / are + Verb-ing', examples: ['I <strong>am waiting</strong> near the main gate.', 'They <strong>are checking</strong> the delivery receipt.', 'He <strong>is paying</strong> at the UPI counter.'], practice: 'I am waiting near the main gate.' },
        { id: 'bp_g3', title: 'Simple Past Tense', desc: 'Used for completed actions that happened yesterday or at a definite past time.', formula: 'Subject + Past Verb (V2)', examples: ['I <strong>visited</strong> the library yesterday.', 'She <strong>finished</strong> the report on time.', 'We <strong>walked</strong> back from the station.'], practice: 'I visited the market yesterday morning.' },
        { id: 'bp_g4', title: 'Present Perfect Tense', desc: 'Used to talk about an action that happened at an unspecified time in the past and is related to the present.', formula: 'Have / Has + V3 (past participle)', examples: ['I <strong>have finished</strong> my work.', 'She <strong>has visited</strong> Delhi.', 'We <strong>have seen</strong> this movie.'], practice: 'I have finished my work already.' },
        { id: 'bp_g5', title: 'Future with Will & Going To', desc: 'Express plans you made ahead of time or quick decisions you make now.', formula: 'Subject + will / is going to + Base Verb', examples: ['I <strong>will call</strong> you back soon.', 'She <strong>is going to start</strong> her course today.', 'We <strong>will arrive</strong> before noon.'], practice: 'I will call you back before five.' },
        { id: 'bp_g6', title: 'Modal Verbs (Can / Could)', desc: 'Make polite requests at banks, shops, offices, or stations clearly.', formula: 'Can / Could + Subject + Base Verb?', examples: ['<strong>Could you help</strong> me check this form?', '<strong>Can I have</strong> my boarding pass?', 'We <strong>could take</strong> the metro to save time.'], practice: 'Could you tell me the way to the station?' },
        { id: 'bp_g7', title: 'Since vs. For', desc: 'Use "since" with a starting point and "for" with total duration of time.', formula: 'since + start time | for + duration', examples: ['We have waited <strong>for</strong> twenty minutes.', 'She has worked here <strong>since</strong> Monday.', 'I have studied English <strong>for</strong> three months.'], practice: 'I have studied English for three months.' },
        { id: 'bp_g8', title: 'Articles: A, An & The', desc: 'Use a/an for general singular items and the for specific known places.', formula: 'a + consonant | an + vowel | the + specific', examples: ['Take <strong>an</strong> umbrella if it rains.', 'Meet me outside <strong>the</strong> green gate.', 'I need <strong>a</strong> printed receipt.'], practice: 'Please take an umbrella and keep the receipt.' },
        { id: 'bp_g9', title: 'First Conditional', desc: 'Plan real backup actions when traffic, schedules, or weather change.', formula: 'If + Present Simple, Subject + will + Verb', examples: ['If the bus is late, I <strong>will take</strong> a cab.', 'If you practice daily, you <strong>will speak</strong> clearly.', 'We <strong>will save</strong> time if we leave early.'], practice: 'If you practice daily, you will speak clearly.' },
        { id: 'bp_g10', title: 'Prepositions of Time & Place', desc: 'Use at for exact times/spots, on for days/surfaces, and in for months/cities.', formula: 'at + time | on + day | in + month / city', examples: ['The flight boards <strong>at</strong> 9:30 AM.', 'Our class meets <strong>on</strong> Monday morning.', 'She lives <strong>in</strong> New Delhi.'], practice: 'Our English class meets on Monday morning.' }
      ];
      function renderGrammarLesson(idx) {
        const deck = BP_GRAMMAR_10;
        if (idx < 0) idx = deck.length - 1;
        if (idx >= deck.length) idx = 0;
        grammarIdx = idx;
        const lesson = deck[grammarIdx];

        const counterEl = document.getElementById('grammarLessonCounter');
        const fillEl = document.getElementById('grammarProgressBarFill');
        const titleEl = document.getElementById('grammarLessonTitle');
        const descEl = document.getElementById('grammarLessonDesc');
        const formulaEl = document.getElementById('grammarFormulaBox');
        const listEl = document.getElementById('grammarExamplesList');

        if (counterEl) counterEl.textContent = `Lesson ${grammarIdx + 1} of ${deck.length}`;
        if (fillEl) fillEl.style.width = `${((grammarIdx + 1) / deck.length) * 100}%`;
        if (titleEl) titleEl.textContent = lesson.title;
        if (descEl) {
          const nativeNote = window.SpeakQuestI18n?.getGrammarNote ? window.SpeakQuestI18n.getGrammarNote(lesson.id) : '';
          descEl.textContent = nativeNote ? `${lesson.desc} • ${nativeNote}` : lesson.desc;
        }
        if (formulaEl) formulaEl.textContent = lesson.formula;
        if (listEl) {
          listEl.innerHTML = lesson.examples.map(ex => `
            <div class="grammar-example-item">
              <span class="grammar-example-bullet"></span>
              <span>${ex}</span>
            </div>
          `).join('');
        }
        const gMlBox = document.getElementById('grammarMultiLangBox');
        if (gMlBox) {
          const i18n = window.SpeakQuestI18n;
          const gRows = i18n?.getGrammarMultiNotes ? i18n.getGrammarMultiNotes(lesson.id) : [];
          if (gRows.length) {
            gMlBox.style.display = 'flex';
            gMlBox.innerHTML = `<div class="sq-ml-title">🌐 Multi-Language Comparison</div>` + gRows.map(gr => `
              <div class="sq-ml-row">
                <div class="sq-ml-row-left">
                  <span class="sq-ml-code">${gr.meta?.code || gr.lang.slice(0, 2).toUpperCase()}</span>
                  <span class="sq-ml-txt">${gr.note}</span>
                </div>
              </div>
            `).join('');
          } else {
            gMlBox.style.display = 'none';
            gMlBox.innerHTML = '';
          }
        }
      }

      function getCurrentConversationScenario() {
        if (convCategory === 'kids' && !convCustomTopic) {
          const kidsChats = (window.SpeakQuestContentData && window.SpeakQuestContentData.KIDS_ADVENTURE_CHATS) || [];
          if (kidsChats.length) {
            const kIdx = ((convStreamIdx % kidsChats.length) + kidsChats.length) % kidsChats.length;
            const kc = kidsChats[kIdx];
            const kImg = 'assets/speakquest/s_bubble_logo.png';
            return {
              id: kc.id,
              title: `${kc.icon} ${kc.title}`,
              sub: kc.sub || kc.them,
              img: kImg,
              phrases: kc.phrases || [kc.them, kc.you]
            };
          }
        }
        if (convCustomTopic && window.SpeakQuestContentData?.generateInfinityConversation) {
          return window.SpeakQuestContentData.generateInfinityConversation(convCategory, convStreamIdx, convCustomTopic);
        }
        if ((convStreamIdx > 0 || convFromPool) && window.SpeakQuestContentData?.generateInfinityConversation) {
          return window.SpeakQuestContentData.generateInfinityConversation(convCategory, convStreamIdx, null);
        }
        const levelGroup = CONV_SCENARIOS[activeLevel] || CONV_SCENARIOS.intermediate;
        return levelGroup[convCategory] || levelGroup.travel;
      }

      // Render Screen 12: Real-Life Conversations & Kids Fun Chats (Infinity Scenario Stream)
      function renderConversationScenario(cat) {
        if (cat && cat !== convCategory) {
          convCategory = cat;
          convStreamIdx = 0;
          convFromPool = false;
          convCustomTopic = '';
          const customInp = document.getElementById('convCustomTopicInput');
          if (customInp) customInp.value = '';
        }

        const isKidsTalesCat = convCategory === 'kids' && !convCustomTopic;
        const convHeaderTitle = document.querySelector('#realConversationsScreen .engine-header-title');
        if (convHeaderTitle) convHeaderTitle.textContent = (window.SpeakQuestI18n?.t('conv_title')) || 'Real-Life Conversations';

        const sc = getCurrentConversationScenario();
        const isDone = !!convCompleted[sc.id];

        document.querySelectorAll('.scenario-filter-pill').forEach(p => {
          p.classList.toggle('active', p.dataset.cat === convCategory);
        });

        const badgeEl = document.getElementById('convStreamBadge');
        const prevInfBtn = document.getElementById('convPrevInfinityBtn');
        const browseBtn = document.getElementById('convBrowseAllBtn');
        const kidsChatsLen = ((window.SpeakQuestContentData && window.SpeakQuestContentData.KIDS_ADVENTURE_CHATS) || []).length || 6;
        const totalCurated = window.SpeakQuestContentData?.getInfinityPoolCount ? window.SpeakQuestContentData.getInfinityPoolCount() : 72;
        if (browseBtn) browseBtn.textContent = `📋 ${totalCurated}+`;
        if (badgeEl) {
          badgeEl.textContent = convCustomTopic
            ? `✨ Custom Live Scenario`
            : (isKidsTalesCat
              ? `💬 Kids Tale #${(convStreamIdx % kidsChatsLen) + 1} / ${kidsChatsLen} • Fun Chats`
              : `♾️ Scenario #${convStreamIdx + 1} / ${totalCurated}+ • Endless`);
        }
        if (prevInfBtn) prevInfBtn.disabled = !convCustomTopic && convStreamIdx <= 0;

        const imgEl = document.getElementById('scenarioHeroImg');
        const titleEl = document.getElementById('scenarioTitleText');
        const subEl = document.getElementById('scenarioSubText');
        const phrasesEl = document.getElementById('scenarioPhrasesContainer');
        const compBtn = document.getElementById('convCompleteToggleBtn');

        if (imgEl && sc.img) imgEl.src = sc.img;
        if (titleEl) titleEl.textContent = sc.title;
        if (subEl) subEl.textContent = sc.sub;

        if (phrasesEl) {
          const i18n = window.SpeakQuestI18n;
          const studyList = i18n?.getStudyLanguages ? i18n.getStudyLanguages() : ['English'];
          const extraLangs = studyList.filter(l => l !== 'English');
          phrasesEl.innerHTML = sc.phrases.map((p, pIdx) => {
            const subsHtml = extraLangs.map(lang => {
              const tr = i18n.getSentenceTranslation(p, lang);
              const meta = i18n.STUDY_LANG_META?.[lang];
              return `<span class="sq-ml-sub" data-conv-tr="${pIdx}" data-conv-lang="${lang}"><strong>${meta?.code || lang}:</strong> ${tr} 🔊</span>`;
            }).join('');
            return `
              <div class="phrase-row-item" data-phrase="${p.replace(/"/g, '&quot;')}">
                <span class="phrase-audio-btn">🔊</span>
                <div style="flex:1;min-width:0;">
                  <span class="phrase-text">${p}</span>
                  ${subsHtml}
                </div>
              </div>
            `;
          }).join('');

          phrasesEl.querySelectorAll('.sq-ml-sub').forEach(subEl => {
            subEl.onclick = (e) => {
              e.stopPropagation();
              const idx = parseInt(subEl.dataset.convTr || '0', 10);
              const lang = subEl.dataset.convLang || 'English';
              const tr = i18n?.getSentenceTranslation ? i18n.getSentenceTranslation(sc.phrases[idx], lang) : sc.phrases[idx];
              if (i18n?.speakInLanguage) i18n.speakInLanguage(tr, lang, 0.92);
            };
          });

          phrasesEl.querySelectorAll('.phrase-row-item').forEach(row => {
            row.onclick = () => {
              if (sounds && sounds.playPop) sounds.playPop();
              const txt = row.dataset.phrase;
              if (txt && 'speechSynthesis' in window) {
                window.speechSynthesis.cancel();
                const utter = new SpeechSynthesisUtterance(txt);
                utter.lang = 'en-US';
                window.speechSynthesis.speak(utter);
              }
            };
          });
        }

        if (compBtn) {
          compBtn.classList.toggle('completed', isDone);
          compBtn.textContent = isDone ? '✓ Completed!' : '✓ Mark Done';
        }
      }
      window.renderConversationScenario = renderConversationScenario;

      // Sync Screen 13: My Progress Analytics & Screen 14 Challenge Checklist
      let lastProgressAnalyticsSig = '';
      function syncProgressAnalytics(readOnly = false) {
        const masteredWordsCount = Object.keys(vocabMastered).filter(k => vocabMastered[k]).length;
        const completedGrammarCount = Object.keys(grammarCompleted).filter(k => grammarCompleted[k]).length;
        const completedConvCount = Object.keys(convCompleted).filter(k => convCompleted[k]).length;
        const courseModulesCount = typeof window.getSqCompletedCourseModulesCount === 'function' ? window.getSqCompletedCourseModulesCount() : 0;
        const userXp = parseInt(localStorage.getItem('sq_user_xp') || '0', 10);
        const claimed = localStorage.getItem('sq_challenge_claimed') === 'true';
        const acctId = localStorage.getItem('sq_active_account_id') || '';
        const reviewCount = window.SpeakQuestReviewEngine ? window.SpeakQuestReviewEngine.getAll().length : 0;
        const goalKey = localStorage.getItem('sq_daily_xp_goal') || '50';
        const masterySig = localStorage.getItem('sq_track_mastery_badges') || '';
        const progressSig = `${acctId}|${masteredWordsCount}|${completedGrammarCount}|${completedConvCount}|${courseModulesCount}|${userXp}|${claimed}|${reviewCount}|${goalKey}|${masterySig}`;
        if (readOnly && progressSig === lastProgressAnalyticsSig) return;
        lastProgressAnalyticsSig = progressSig;

        const totalLessons = 21 + completedGrammarCount + completedConvCount + courseModulesCount;
        const totalWords = 180 + masteredWordsCount;

        const speakingPct = Math.min(100, 70 + completedConvCount * 3);
        const listeningPct = Math.min(100, 76 + completedConvCount * 2);
        const vocabPct = Math.min(100, 68 + masteredWordsCount * 2);
        const grammarPct = Math.min(100, 74 + completedGrammarCount * 2);
        const overallPct = Math.min(100, Math.round((speakingPct + listeningPct + vocabPct + grammarPct) / 4));

        // Circumference ~415 for r=66 (2 * pi * 66 = 414.69) -> match SVG baseline dasharray 440
        const dashOffset = Math.max(0, Math.round(440 - (overallPct / 100) * 415));

        const dialCircle = document.getElementById('progressDialCircle');
        const dialPctEl = document.getElementById('progressDialPercent');
        const lessonsEl = document.getElementById('progressLessonsCount');
        const wordsEl = document.getElementById('progressWordsCount');

        if (dialCircle) dialCircle.style.strokeDashoffset = String(dashOffset);
        if (dialPctEl) dialPctEl.textContent = `${overallPct}%`;
        if (lessonsEl) lessonsEl.textContent = String(totalLessons);
        if (wordsEl) wordsEl.textContent = String(totalWords);

        const setSkill = (pctId, fillId, val) => {
          const p = document.getElementById(pctId);
          const f = document.getElementById(fillId);
          if (p) p.textContent = `${val}%`;
          if (f) f.style.width = `${val}%`;
        };
        setSkill('skillSpeakingPct', 'skillSpeakingFill', speakingPct);
        setSkill('skillListeningPct', 'skillListeningFill', listeningPct);
        setSkill('skillVocabPct', 'skillVocabFill', vocabPct);
        setSkill('skillGrammarPct', 'skillGrammarFill', grammarPct);

        // Sync Challenge checklist circles cleanly from real progress
        const setTaskState = (id, done) => {
          const el = document.getElementById(id);
          if (!el) return;
          el.className = done ? 'task-check-circle checked' : 'task-check-circle unchecked';
          el.textContent = done ? '✓' : '';
        };
        setTaskState('taskCheckLesson', totalLessons >= 1);
        setTaskState('taskCheckSpeaking', userXp >= 10);
        setTaskState('taskCheckWords', masteredWordsCount >= 5);
        setTaskState('taskCheckQuiz', completedGrammarCount >= 1);

        const doneCount = [
          totalLessons >= 1,
          userXp >= 10,
          masteredWordsCount >= 5,
          completedGrammarCount >= 1
        ].filter(Boolean).length;

        const bannerPill = document.getElementById('homeChallengeStatusPill');
        if (bannerPill) {
          if (claimed) {
            bannerPill.textContent = '✓ Claimed!';
            bannerPill.classList.add('ready');
          } else if (doneCount === 4) {
            bannerPill.textContent = '🎁 4/4 Claim +100 XP!';
            bannerPill.classList.add('ready');
          } else {
            bannerPill.textContent = `${doneCount}/4 Tasks`;
            bannerPill.classList.remove('ready');
          }
        }

        const claimBtn = document.getElementById('claimChallengeRewardBtn');
        if (claimBtn) {
          claimBtn.disabled = claimed;
          if (claimed) {
            claimBtn.innerHTML = '<span>✓ Joined Challenge (+100 XP)</span>';
            claimBtn.style.background = 'linear-gradient(135deg, #10B981 0%, #059669 100%)';
          } else {
            claimBtn.innerHTML = '<span>Join Challenge ➔</span>';
            claimBtn.style.background = '';
          }
        }
        if (window.SpeakQuestReviewAndLeague) {
          window.SpeakQuestReviewAndLeague.refreshUI();
        }
        if (window.SpeakQuestProgressEngine) {
          window.SpeakQuestProgressEngine.sync({
            overallPct, speakingPct, listeningPct, vocabPct, grammarPct,
            totalLessons, totalWords,
            grammarCount: completedGrammarCount,
            convCount: completedConvCount
          });
        }
        if (!readOnly && window.SpeakQuestAuthEngine) {
          window.SpeakQuestAuthEngine.persistActiveVault();
          window.SpeakQuestAuthEngine.refreshProfileUI();
        }
        if (typeof window.syncHomeGoalAndStreak === 'function') {
          window.syncHomeGoalAndStreak();
        }
      }
      window.syncProgressAnalytics = syncProgressAnalytics;
      window.refreshMultiLevelLessons = function() {
        lastProgressAnalyticsSig = '';
        const storedLvl = localStorage.getItem('sq_user_level') || activeLevel;
        applyGlobalLevel(storedLvl, true);
        syncProgressAnalytics(true);
      };

      function wireMultiLevelScreens() {
        // Sync initial global level
        applyGlobalLevel(activeLevel, true);
        syncProgressAnalytics();

        // Bind all shared `.sq-level-btn` switches across Screens 10, 11, 12
        document.querySelectorAll('.sq-level-pills .sq-level-btn').forEach(btn => {
          btn.onclick = () => {
            const targetLvl = btn.dataset.level;
            if (window.SpeakQuestAuthEngine && !window.SpeakQuestAuthEngine.canAccessLevel(targetLvl)) {
              window.SpeakQuestAuthEngine.promptUpgrade('Create a free account to unlock Intermediate & Advanced levels!');
              return;
            }
            if (sounds && sounds.playPop) sounds.playPop();
            if (typeof triggerHaptic === 'function') triggerHaptic('tap');
            applyGlobalLevel(targetLvl, true);
          };
        });

        // Navigation Triggers from Home & Dock
        const navPractice = document.getElementById('navItemPractice');
        if (navPractice) navPractice.onclick = () => { if (sounds?.playPop) sounds.playPop(); switchScreen('practiceSpeaking'); };

        const cardPractice = document.getElementById('cardPracticeSpeaking');
        if (cardPractice) cardPractice.onclick = () => { if (sounds?.playPop) sounds.playPop(); switchScreen('practiceSpeaking'); };

        const cardVocab = document.getElementById('cardBuildVocab');
        if (cardVocab) cardVocab.onclick = () => { if (sounds?.playPop) sounds.playPop(); switchScreen('vocabBuilder'); };

        const cardGrammar = document.getElementById('cardGrammarEasy');
        if (cardGrammar) cardGrammar.onclick = () => { if (sounds?.playPop) sounds.playPop(); switchScreen('grammarEasy'); };

        const cardConv = document.getElementById('cardRealConversations');
        if (cardConv) cardConv.onclick = () => { if (sounds?.playPop) sounds.playPop(); switchScreen('realConversations'); };

        // Back Buttons
        const bindBack = (id) => {
          const btn = document.getElementById(id);
          if (btn) btn.onclick = () => { if (sounds?.playPop) sounds.playPop(); switchScreen('learn'); };
        };
        bindBack('practiceSpeakingBackBtn');
        bindBack('vocabBuilderBackBtn');
        bindBack('grammarBackBtn');
        bindBack('realConversationsBackBtn');

        // Screen 9: Speaking Controls
        const listenBtn = document.getElementById('speakingListenBtn');
        if (listenBtn) {
          listenBtn.onclick = () => {
            if (sounds?.playPop) sounds.playPop();
            const txt = document.getElementById('targetSentenceDisplay')?.textContent || 'Can you tell me the way to the metro station?';
            const activeLang = window.SpeakQuestI18n?.getActiveSpeakLang ? window.SpeakQuestI18n.getActiveSpeakLang() : 'English';
            if (activeLang !== 'English' && window.SpeakQuestI18n?.speakInLanguage) {
              window.SpeakQuestI18n.speakInLanguage(txt, activeLang, 0.92);
            } else if ('speechSynthesis' in window) {
              const utter = new SpeechSynthesisUtterance(txt);
              utter.rate = 0.92;
              speechSynthesis.speak(utter);
            }
          };
        }

        // Global Native Android TTS + Web Speech Shim
        if (!window._sqNativeTtsPatched && window.SpeakQuestNative) {
          window._sqNativeTtsPatched = true;
          const nativePost = (obj) => {
            try { window.SpeakQuestNative.postMessage(JSON.stringify(obj)); } catch (e) {}
          };
          const origSynth = window.speechSynthesis;
          const origSpeak = origSynth && origSynth.speak ? origSynth.speak.bind(origSynth) : null;
          const origCancel = origSynth && origSynth.cancel ? origSynth.cancel.bind(origSynth) : null;

          window.onNativeTtsUnavailable = function() {
            // Browser speech fallback if Android OS TTS is uninitialized
          };

          const speakNativeOrWeb = function(utter) {
            if (!utter || !utter.text) return;
            if (window.appState && appState.soundEnabled === false) return;
            const explicitLocale = utter._sqExplicitLang && utter.lang ? utter.lang : '';
            const prefLang = explicitLocale || localStorage.getItem('sq_voice_accent') || (window.appState && appState.ttsVoiceAccent) || utter.lang || 'en-US';
            const prefRate = parseFloat(localStorage.getItem('sq_speech_speed') || (window.appState && appState.speechSpeed) || '1.0') || 1.0;
            nativePost({
              action: 'ttsSpeak',
              text: String(utter.text),
              lang: prefLang,
              rate: typeof utter.rate === 'number' && utter.rate !== 1.0 ? utter.rate : prefRate
            });
          };

          if (origSynth) {
            origSynth.speak = function(utter) {
              speakNativeOrWeb(utter);
            };
            origSynth.cancel = function() {
              nativePost({ action: 'ttsStop' });
              if (origCancel) try { origCancel(); } catch (e) {}
            };
          } else {
            window.SpeechSynthesisUtterance = window.SpeechSynthesisUtterance || function(t) {
              this.text = t || ''; this.lang = 'en-US'; this.rate = 1.0;
            };
            window.speechSynthesis = {
              speak: speakNativeOrWeb,
              cancel: () => nativePost({ action: 'ttsStop' }),
              getVoices: () => [{ name: 'Android Native English', lang: 'en-US' }]
            };
          }
        } else if (!window._sqWebTtsPatched && !window.SpeakQuestNative && 'speechSynthesis' in window) {
          window._sqWebTtsPatched = true;
          const origWebSpeak = window.speechSynthesis.speak.bind(window.speechSynthesis);
          window.speechSynthesis.speak = function(utter) {
            if (window.appState && appState.soundEnabled === false) return;
            if (utter) {
              const explicitLocale = utter._sqExplicitLang && utter.lang ? utter.lang : '';
              const prefLang = explicitLocale || localStorage.getItem('sq_voice_accent') || (window.appState && appState.ttsVoiceAccent) || '';
              const prefRate = parseFloat(localStorage.getItem('sq_speech_speed') || '1.0') || 1.0;
              if (prefLang) utter.lang = prefLang;
              if (typeof utter.rate !== 'number' || utter.rate === 1.0) utter.rate = prefRate;
            }
            return origWebSpeak(utter);
          };
        }

        // Screen 9: Live Speech Recognition & Word-by-Word Pronunciation Scorer
        if (!window.SpeakQuestSpeechEngine) {
          window.SpeakQuestSpeechEngine = {
            normalize(txt) {
              try {
                return String(txt || '').toLowerCase().replace(/[^\p{L}\p{N}\s']/gu, ' ').replace(/\s+/g, ' ').trim();
              } catch (e) {
                return String(txt || '').toLowerCase().replace(/[^a-z0-9\s']/g, ' ').replace(/\s+/g, ' ').trim();
              }
            },
            buildDrillTokens(targetText, spokenText, forceAllClickable) {
              const targetRawWords = String(targetText || '').trim().split(/\s+/).filter(Boolean);
              const spokenSet = new Set(this.normalize(spokenText || '').split(/\s+/).filter(Boolean));
              return targetRawWords.map(origWord => {
                const clean = this.normalize(origWord) || origWord;
                const safeWord = clean.replace(/"/g, '&quot;');
                const hit = !forceAllClickable && clean && spokenSet.has(clean);
                return `<button type="button" class="sq-drill-word ${hit ? 'hit' : 'miss'}" data-drill-word="${safeWord}" title="Tap to hear slowly">${origWord}</button>`;
              }).join(' ');
            },
            evaluateWords(targetText, spokenText, durationSec) {
              const targetRawWords = String(targetText || '').trim().split(/\s+/).filter(Boolean);
              const spokenTokens = this.normalize(spokenText).split(/\s+/).filter(Boolean);
              const spokenSet = new Set(spokenTokens);
              let matched = 0;
              let ordered = 0;
              let cursor = 0;
              targetRawWords.forEach(origWord => {
                const clean = this.normalize(origWord);
                if (clean && spokenSet.has(clean)) {
                  matched++;
                  const foundIdx = spokenTokens.indexOf(clean, cursor);
                  if (foundIdx !== -1) {
                    ordered++;
                    cursor = foundIdx + 1;
                  }
                }
              });
              const pct = targetRawWords.length ? Math.round((matched / targetRawWords.length) * 100) : 0;
              const orderScore = targetRawWords.length ? Math.round((ordered / targetRawWords.length) * 100) : pct;
              const lenRatio = targetRawWords.length ? Math.min(1.15, spokenTokens.length / targetRawWords.length) : 1;
              const acc = Math.max(40, Math.min(99, pct));
              const pron = Math.max(45, Math.min(99, Math.round(pct * 0.7 + orderScore * 0.3)));
              const flu = Math.max(42, Math.min(99, Math.round(pct * 0.65 + Math.min(1, lenRatio) * 35)));
              const highlightedHtml = this.buildDrillTokens(targetText, spokenText, false);
              const elapsedSec = durationSec || (this._captureStartedAt ? Math.max(1.4, (performance.now() - this._captureStartedAt) / 1000) : undefined);
              const phonemeAnalysis = window.SpeakQuestPronunciationPro
                ? window.SpeakQuestPronunciationPro.analyzeAttempt(targetText, spokenText, elapsedSec)
                : null;
              return { pct, pron, flu, acc, matched, total: targetRawWords.length, highlightedHtml, spokenText, phonemeAnalysis };
            },
            activeRec: null,
            activeFallbackTimer: null,
            activeNativeSafetyTimer: null,
            micMonitorStream: null,
            micMonitorCtx: null,
            micMonitorRaf: null,
            mediaRecorder: null,
            recordedChunks: [],
            startMicVolumeMonitor(onVolume) {
              this.stopMicVolumeMonitor();
              if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) return;
              try {
                navigator.mediaDevices.getUserMedia({ audio: true }).then(stream => {
                  this.micMonitorStream = stream;
                  if (typeof MediaRecorder !== 'undefined') {
                    try {
                      this.recordedChunks = [];
                      const mr = new MediaRecorder(stream);
                      mr.ondataavailable = (ev) => {
                        if (ev.data && ev.data.size > 0) this.recordedChunks.push(ev.data);
                      };
                      mr.onstop = () => {
                        try {
                          if (this.recordedChunks.length) {
                            if (window._sqLastRecordedAudioUrl) URL.revokeObjectURL(window._sqLastRecordedAudioUrl);
                            const blob = new Blob(this.recordedChunks, { type: mr.mimeType || 'audio/webm' });
                            window._sqLastRecordedAudioUrl = URL.createObjectURL(blob);
                          }
                        } catch (e) {}
                      };
                      mr.start();
                      this.mediaRecorder = mr;
                    } catch (e) {}
                  }
                  const AudioCtx = window.AudioContext || window.webkitAudioContext;
                  if (!AudioCtx || typeof onVolume !== 'function') return;
                  const ctx = new AudioCtx();
                  const src = ctx.createMediaStreamSource(stream);
                  const analyser = ctx.createAnalyser();
                  analyser.fftSize = 256;
                  src.connect(analyser);
                  const data = new Uint8Array(analyser.frequencyBinCount);
                  this.micMonitorCtx = ctx;
                  const loop = () => {
                    if (!this.micMonitorStream) return;
                    analyser.getByteTimeDomainData(data);
                    let sum = 0;
                    for (let i = 0; i < data.length; i++) {
                      const v = (data[i] - 128) / 128;
                      sum += v * v;
                    }
                    const rms = Math.sqrt(sum / data.length);
                    const pct = Math.min(100, Math.max(22, Math.round(22 + rms * 280)));
                    onVolume(pct);
                    this.micMonitorRaf = requestAnimationFrame(loop);
                  };
                  this.micMonitorRaf = requestAnimationFrame(loop);
                }).catch(() => {});
              } catch (e) {}
            },
            stopMicVolumeMonitor() {
              if (this.micMonitorRaf) { cancelAnimationFrame(this.micMonitorRaf); this.micMonitorRaf = null; }
              if (this.mediaRecorder) {
                try { if (this.mediaRecorder.state !== 'inactive') this.mediaRecorder.stop(); } catch (e) {}
                this.mediaRecorder = null;
              }
              if (this.micMonitorStream) {
                try { this.micMonitorStream.getTracks().forEach(t => t.stop()); } catch (e) {}
                this.micMonitorStream = null;
              }
              if (this.micMonitorCtx) {
                try { this.micMonitorCtx.close(); } catch (e) {}
                this.micMonitorCtx = null;
              }
            },
            stop() {
              if (this.activeFallbackTimer) { clearTimeout(this.activeFallbackTimer); this.activeFallbackTimer = null; }
              if (this.activeNativeSafetyTimer) { clearTimeout(this.activeNativeSafetyTimer); this.activeNativeSafetyTimer = null; }
              this.stopMicVolumeMonitor();
              window.onNativeSpeechEvent = null;
              if (window.SpeakQuestNative) {
                try { window.SpeakQuestNative.postMessage(JSON.stringify({ action: 'sttStop' })); } catch (e) {}
              }
              if (this.activeRec) {
                try { this.activeRec.abort(); } catch (e) {}
                this.activeRec = null;
              }
            },
            capture(targetSentence, { onInterim, onResult, onFallback, onVolume }) {
              this.stop();
              this._captureStartedAt = performance.now();
              this.startMicVolumeMonitor(onVolume);

              // 1. Prefer Native Android SpeechRecognizer bridge inside APK
              if (window.SpeakQuestNative) {
                let settled = false;
                let bestText = '';
                const finishNative = (useFallback, msg) => {
                  if (settled) return;
                  settled = true;
                  if (this.activeNativeSafetyTimer) {
                    clearTimeout(this.activeNativeSafetyTimer);
                    this.activeNativeSafetyTimer = null;
                  }
                  window.onNativeSpeechEvent = null;
                  if (useFallback && !bestText.trim()) {
                    onFallback && onFallback(msg || 'Guided pronunciation drill completed!');
                  } else {
                    onResult && onResult(this.evaluateWords(targetSentence, bestText));
                  }
                };

                window.onNativeSpeechEvent = (ev) => {
                  if (!ev || settled) return;
                  if (ev.type === 'interim' && ev.text) {
                    bestText = ev.text;
                    onInterim && onInterim(bestText);
                  } else if (ev.type === 'final') {
                    bestText = ev.text || bestText;
                    if (bestText.trim()) finishNative(false);
                    else finishNative(true, 'No speech heard — guided pronunciation drill completed!');
                  } else if (ev.type === 'error' || ev.type === 'unavailable') {
                    if (bestText.trim()) finishNative(false);
                    else finishNative(true, 'Mic speech unavailable — guided pronunciation drill completed!');
                  }
                };

                this.activeNativeSafetyTimer = setTimeout(() => {
                  try { window.SpeakQuestNative.postMessage(JSON.stringify({ action: 'sttStop' })); } catch (e) {}
                  if (bestText.trim()) finishNative(false);
                  else finishNative(true, 'Guided pronunciation drill completed!');
                }, 6500);

                try {
                  const activeSpeakLang = window.SpeakQuestI18n?.getActiveSpeakLang ? window.SpeakQuestI18n.getActiveSpeakLang() : 'English';
                  const activeLocale = (activeSpeakLang !== 'English' && window.SpeakQuestI18n?.STUDY_LANG_META?.[activeSpeakLang]?.speechLocale) || localStorage.getItem('sq_voice_accent') || 'en-US';
                  window.SpeakQuestNative.postMessage(JSON.stringify({ action: 'sttStart', lang: activeLocale }));
                  return;
                } catch (e) {}
              }

              // 2. Standard Web Speech API (Desktop / Mobile Chrome)
              const SpeechRec = window.SpeechRecognition || window.webkitSpeechRecognition;
              if (!SpeechRec) {
                this.activeFallbackTimer = setTimeout(() => {
                  this.activeFallbackTimer = null;
                  onFallback && onFallback('Speech API unavailable — guided pronunciation drill completed!');
                }, 1100);
                return;
              }

              let settled = false;
              let bestTranscript = '';
              try {
                const rec = new SpeechRec();
                this.activeRec = rec;
                const activeSpeakLang = window.SpeakQuestI18n?.getActiveSpeakLang ? window.SpeakQuestI18n.getActiveSpeakLang() : 'English';
                rec.lang = (activeSpeakLang !== 'English' && window.SpeakQuestI18n?.STUDY_LANG_META?.[activeSpeakLang]?.speechLocale) || localStorage.getItem('sq_voice_accent') || 'en-US';
                rec.interimResults = true;
                rec.maxAlternatives = 1;

                // Safety timeout if hardware mic stalls silently
                const safetyTimer = setTimeout(() => {
                  if (!settled) {
                    settled = true;
                    try { rec.stop(); } catch (e) {}
                    if (bestTranscript.trim()) {
                      onResult && onResult(this.evaluateWords(targetSentence, bestTranscript));
                    } else {
                      onFallback && onFallback('No audio detected — guided pronunciation drill completed!');
                    }
                  }
                }, 4200);

                rec.onresult = (event) => {
                  let combined = '';
                  for (let i = 0; i < event.results.length; i++) {
                    combined += event.results[i][0].transcript + ' ';
                  }
                  bestTranscript = combined.trim();
                  if (bestTranscript && onInterim) onInterim(bestTranscript);
                  const last = event.results[event.results.length - 1];
                  if (last && last.isFinal && !settled) {
                    settled = true;
                    clearTimeout(safetyTimer);
                    this.activeRec = null;
                    onResult && onResult(this.evaluateWords(targetSentence, bestTranscript));
                  }
                };

                rec.onerror = () => {
                  if (!settled) {
                    settled = true;
                    clearTimeout(safetyTimer);
                    this.activeRec = null;
                    this.activeFallbackTimer = setTimeout(() => {
                      this.activeFallbackTimer = null;
                      onFallback && onFallback('Mic check unavailable — guided pronunciation drill completed!');
                    }, 250);
                  }
                };

                rec.onend = () => {
                  if (!settled) {
                    settled = true;
                    clearTimeout(safetyTimer);
                    this.activeRec = null;
                    if (bestTranscript.trim()) {
                      onResult && onResult(this.evaluateWords(targetSentence, bestTranscript));
                    } else {
                      onFallback && onFallback('Guided pronunciation drill completed!');
                    }
                  }
                };

                rec.start();
              } catch (err) {
                this.activeFallbackTimer = setTimeout(() => {
                  this.activeFallbackTimer = null;
                  onFallback && onFallback('Guided pronunciation drill completed!');
                }, 1100);
              }
            }
          };
        }

        // Screen 9 Multi-Prompt Speaking Deck (48 Curated + Endless Everyday Prompts + Deep Details)
        const SPEAKING_PROMPTS = (window.SpeakQuestContentData && window.SpeakQuestContentData.SPEAKING_STUDIO_DECK) || {
          beginner: [],
          intermediate: [],
          advanced: []
        };
        let speakingPromptIdx = 0;
        let speakingToneMode = 'polite';
        let activeSpeakCat = 'all';
        let currentSpeakItem = null;

        const getSpeakingFilteredDeck = () => {
          if (activeSpeakCat === 'kids' && window.SpeakQuestContentData?.KIDS_SPEAKING_DECK?.length) {
            return window.SpeakQuestContentData.KIDS_SPEAKING_DECK;
          }
          const base = SPEAKING_PROMPTS[activeLevel] || SPEAKING_PROMPTS.intermediate || [];
          if (activeSpeakCat === 'all') return base;
          const sub = base.filter(item => item.cat === activeSpeakCat);
          return sub.length ? sub : base;
        };

        const renderSpeakingCard = (item, totalCount, cardPos) => {
          if (!item) return;
          currentSpeakItem = item;
          const sitEl = document.getElementById('speakingSituationBox');
          const miniEl = document.getElementById('speakingMiniConvoBox');
          const counterEl = document.getElementById('speakingDeckCounter');
          const display = document.getElementById('targetSentenceDisplay');
          const toneRow = document.getElementById('speakingToneRow');
          const detailBox = document.getElementById('speakingDetailGuideBox');
          if (sitEl) {
            sitEl.textContent = item.situation || '📍 Real-life speaking practice';
          }
          if (miniEl) {
            miniEl.style.display = item.themSay ? 'block' : 'none';
            if (item.themSay) miniEl.textContent = `🗣️ ${item.themSay.replace(/^[^:]+:\s*/, match => match)}`;
          }
          if (counterEl && typeof totalCount === 'number') {
            counterEl.textContent = `${cardPos} / ${totalCount}+ • ♾️ More`;
          }
          const chosenText = (speakingToneMode === 'casual' && item.casual) ? item.casual : (item.polite || item.casual || '');
          const i18n = window.SpeakQuestI18n;
          const studyList = i18n?.getStudyLanguages ? i18n.getStudyLanguages() : ['English'];
          const activeSpeakLang = i18n?.getActiveSpeakLang ? i18n.getActiveSpeakLang() : 'English';
          const mainSpeakText = (chosenText && activeSpeakLang !== 'English' && i18n?.getSentenceTranslation)
            ? i18n.getSentenceTranslation(chosenText, activeSpeakLang)
            : chosenText;
          if (display && mainSpeakText) display.textContent = mainSpeakText;

          const spMlBox = document.getElementById('speakMultiLangBox');
          if (spMlBox) {
            if (chosenText && (studyList.length > 1 || activeSpeakLang !== 'English')) {
              spMlBox.style.display = 'flex';
              spMlBox.innerHTML = `<div class="sq-ml-title">🌐 Multi-Language Speaking (Tap to switch voice)</div>` + studyList.map(lang => {
                const meta = i18n.STUDY_LANG_META?.[lang];
                const trText = i18n.getSentenceTranslation(chosenText, lang);
                const isAct = lang === activeSpeakLang;
                return `
                  <div class="sq-ml-row ${isAct ? 'active-speak' : ''}" data-spk-lang="${lang}">
                    <div class="sq-ml-row-left">
                      <span class="sq-ml-code">${meta?.code || lang.slice(0, 2).toUpperCase()}</span>
                      <span class="sq-ml-txt">${trText}</span>
                    </div>
                    <span>${isAct ? '🎤' : '🔊'}</span>
                  </div>
                `;
              }).join('');
              spMlBox.querySelectorAll('[data-spk-lang]').forEach(row => {
                row.onclick = () => {
                  const targetLang = row.dataset.spkLang || 'English';
                  i18n.setActiveSpeakLang(targetLang);
                  const spoken = i18n.getSentenceTranslation(chosenText, targetLang);
                  i18n.speakInLanguage(spoken, targetLang, 0.92);
                  renderSpeakingCard(item, totalCount, cardPos);
                };
              });
            } else {
              spMlBox.style.display = 'none';
              spMlBox.innerHTML = '';
            }
          }
          if (toneRow) {
            toneRow.querySelectorAll('.sq-tone-btn').forEach(btn => {
              btn.classList.toggle('active', btn.dataset.tone === speakingToneMode);
              btn.disabled = (btn.dataset.tone === 'casual' && !item.casual);
            });
          }
          if (detailBox) {
            const parts = [];
            if (item.examplePair) {
              parts.push(`<div class="sq-sp-ex-row">💬 <strong>Real-Life Follow-Ups:</strong> ${item.examplePair}</div>`);
            }
            if (item.mistakeToAvoid) {
              parts.push(`<div class="sq-fix-pill dont"><span>❌ Avoid:</span><span>"${item.mistakeToAvoid}"</span></div>`);
            }
            detailBox.innerHTML = parts.join('');
          }
        };

        window.setSpeakStudioPrompt = function(objOrText) {
          if (!objOrText) return;
          if (typeof objOrText === 'string') {
            renderSpeakingCard({
              situation: '📍 Real-life phrase practice',
              themSay: 'Context: Everyday conversation practice aloud',
              polite: objOrText,
              casual: objOrText,
              examplePair: '',
              mistakeToAvoid: '',
              hint: 'Speak slowly, clearly, and stress the key noun or verb.'
            });
          } else {
            renderSpeakingCard({
              situation: objOrText.situation || '📍 Real-life lesson phrase',
              themSay: objOrText.themSay || '',
              polite: (objOrText.tones && objOrText.tones.polite) || objOrText.polite || objOrText.practice || '',
              casual: (objOrText.tones && objOrText.tones.casual) || objOrText.casual || objOrText.practice || '',
              examplePair: objOrText.examplePair || '',
              mistakeToAvoid: (objOrText.commonFix && objOrText.commonFix.dont) || objOrText.mistakeToAvoid || '',
              hint: objOrText.tip || objOrText.hint || 'Speak slowly, clearly, and stress the key action word.'
            });
          }
        };

        document.querySelectorAll('#speakingToneRow .sq-tone-btn').forEach(btn => {
          btn.onclick = () => {
            speakingToneMode = btn.dataset.tone || 'polite';
            if (currentSpeakItem) renderSpeakingCard(currentSpeakItem);
            if (sounds?.playPop) sounds.playPop();
          };
        });

        document.querySelectorAll('#speakingCatPills .sq-speak-cat-pill').forEach(pill => {
          pill.onclick = () => {
            activeSpeakCat = pill.dataset.spcat || 'all';
            speakingPromptIdx = 0;
            document.querySelectorAll('#speakingCatPills .sq-speak-cat-pill').forEach(p => {
              p.classList.toggle('active', p === pill);
            });
            updateSpeakingPrompt();
            if (sounds?.playPop) sounds.playPop();
          };
        });

        const updateSpeakingPrompt = () => {
          const spHeaderTitle = document.querySelector('#practiceSpeakingScreen .engine-header-title');
          if (spHeaderTitle) spHeaderTitle.textContent = (window.SpeakQuestI18n?.t('speak_title')) || 'Practice Speaking';
          const deck = getSpeakingFilteredDeck();
          let item = null;
          if (speakingPromptIdx === 0 && activeSpeakCat === 'all' && activeLevel === 'beginner') {
            item = {
              id: 'bp_spk_0',
              polite: 'Can you tell me the way to the metro station?',
              casual: 'Can you tell me the way to the metro station?',
              hint: 'Speak clearly and stress "way" and "metro station".'
            };
          } else if (deck.length && speakingPromptIdx < deck.length) {
            item = deck[speakingPromptIdx];
          } else if (window.SpeakQuestContentData?.generateExtraSpeakingCard) {
            item = window.SpeakQuestContentData.generateExtraSpeakingCard(speakingPromptIdx, activeLevel);
          } else if (deck.length) {
            item = deck[speakingPromptIdx % deck.length];
          }
          renderSpeakingCard(item, Math.max(deck.length, 16), speakingPromptIdx + 1);
          document.querySelectorAll('#speakingLevelPills .sq-level-btn').forEach(b => {
            b.classList.toggle('active', b.dataset.level === activeLevel);
          });
        };
        window._sqRefreshSpeakingDeck = updateSpeakingPrompt;
        updateSpeakingPrompt();
        document.querySelectorAll('#speakingLevelPills .sq-level-btn').forEach(btn => {
          btn.onclick = () => {
            const targetLvl = btn.dataset.level;
            if (window.SpeakQuestAuthEngine && !window.SpeakQuestAuthEngine.canAccessLevel(targetLvl)) {
              window.SpeakQuestAuthEngine.promptUpgrade('Create a free account to unlock Intermediate & Advanced levels!');
              return;
            }
            speakingPromptIdx = 0;
            applyGlobalLevel(targetLvl, true);
            updateSpeakingPrompt();
            if (sounds?.playPop) sounds.playPop();
          };
        });
        const nextPromptBtn = document.getElementById('speakingNextPromptBtn');
        if (nextPromptBtn) {
          nextPromptBtn.onclick = () => {
            speakingPromptIdx++;
            updateSpeakingPrompt();
            if (sounds?.playBubble) sounds.playBubble();
            const fb = document.getElementById('speechFeedbackBanner');
            if (fb) fb.style.display = 'none';
          };
        }

        const speakMenuBtn = document.getElementById('practiceSpeakingMenuBtn');
        if (speakMenuBtn) {
          speakMenuBtn.onclick = () => {
            if (sounds?.playPop) sounds.playPop();
            if (typeof window.openSqSheet !== 'function') return;
            const lvls = [
              { id: 'beginner', label: '🌱 Beginner' },
              { id: 'intermediate', label: '🚀 Intermediate' },
              { id: 'advanced', label: '👑 Advanced' }
            ];
            const cats = [
              { id: 'all', label: 'All Topics' },
              { id: 'travel', label: 'Travel' },
              { id: 'work', label: 'Work' },
              { id: 'daily', label: 'Daily Life' },
              { id: 'shopping', label: 'Shopping' }
            ];
            const navs = [
              { screen: 'learn', label: '🏠 Home' },
              { screen: 'learnCourses', label: '📚 Learn' },
              { screen: 'myProgress', label: '📊 Progress' },
              { screen: 'myProfile', label: '👤 Profile' },
              { screen: 'settings', label: '⚙️ Settings' }
            ];
            const html = `
              <div style="display:flex;flex-direction:column;gap:14px;">
                <div>
                  <div class="sq-sheet-row-title" style="margin-bottom:8px;">Quick Navigate</div>
                  <div style="display:flex;flex-wrap:wrap;gap:8px;">
                    ${navs.map(n => `<button type="button" class="learn-filter-pill" data-sp-nav="${n.screen}" style="padding:8px 12px;">${n.label}</button>`).join('')}
                  </div>
                </div>
                <div>
                  <div class="sq-sheet-row-title" style="margin-bottom:8px;">Speaking Prompts</div>
                  <div style="display:flex;gap:8px;flex-wrap:wrap;">
                    <button type="button" class="btn-3d btn-primary" id="spMenuNextPrompt" style="flex:1;padding:11px 14px;border-radius:14px;font-size:0.9rem;">Next Sentence ➔</button>
                    <button type="button" class="learn-filter-pill" id="spMenuRoleplayBtn" style="padding:11px 14px;font-weight:800;">💬 AI Roleplay</button>
                  </div>
                </div>
                <div>
                  <div class="sq-sheet-row-title" style="margin-bottom:8px;">Difficulty Level</div>
                  <div style="display:flex;flex-wrap:wrap;gap:8px;">
                    ${lvls.map(l => `<button type="button" class="learn-filter-pill ${activeLevel === l.id ? 'active' : ''}" data-sp-lvl="${l.id}" style="padding:8px 12px;">${l.label}</button>`).join('')}
                  </div>
                </div>
                <div>
                  <div class="sq-sheet-row-title" style="margin-bottom:8px;">Topic Category</div>
                  <div style="display:flex;flex-wrap:wrap;gap:8px;">
                    ${cats.map(c => `<button type="button" class="learn-filter-pill ${activeSpeakCat === c.id ? 'active' : ''}" data-sp-cat="${c.id}" style="padding:8px 12px;">${c.label}</button>`).join('')}
                  </div>
                </div>
              </div>
            `;
            window.openSqSheet('Speak Menu 🎙️', html);
            document.querySelectorAll('#sqSheetBody [data-sp-nav]').forEach(b => {
              b.onclick = () => {
                const sc = b.dataset.spNav;
                if (typeof window.closeSqSheet === 'function') window.closeSqSheet();
                if (sc === 'settings') {
                  document.getElementById('menuRowSettings')?.click();
                } else {
                  switchScreen(sc);
                }
              };
            });
            document.getElementById('spMenuNextPrompt')?.addEventListener('click', () => {
              speakingPromptIdx++;
              updateSpeakingPrompt();
              if (typeof window.closeSqSheet === 'function') window.closeSqSheet();
              if (sounds?.playBubble) sounds.playBubble();
            });
            document.getElementById('spMenuRoleplayBtn')?.addEventListener('click', () => {
              if (typeof window.closeSqSheet === 'function') window.closeSqSheet();
              if (window.SpeakQuestRoleplayEngine?.open) {
                window.SpeakQuestRoleplayEngine.open('free');
              } else {
                document.getElementById('openRoleplayFromSpeakBtn')?.click();
              }
            });
            document.querySelectorAll('#sqSheetBody [data-sp-lvl]').forEach(b => {
              b.onclick = () => {
                const targetLvl = b.dataset.spLvl;
                if (window.SpeakQuestAuthEngine && !window.SpeakQuestAuthEngine.canAccessLevel(targetLvl)) {
                  if (typeof window.closeSqSheet === 'function') window.closeSqSheet();
                  window.SpeakQuestAuthEngine.promptUpgrade('Create a free account to unlock Intermediate & Advanced levels!');
                  return;
                }
                speakingPromptIdx = 0;
                applyGlobalLevel(targetLvl, true);
                updateSpeakingPrompt();
                if (typeof window.closeSqSheet === 'function') window.closeSqSheet();
                if (sounds?.playPop) sounds.playPop();
              };
            });
            document.querySelectorAll('#sqSheetBody [data-sp-cat]').forEach(b => {
              b.onclick = () => {
                activeSpeakCat = b.dataset.spCat || 'all';
                speakingPromptIdx = 0;
                updateSpeakingPrompt();
                if (typeof window.closeSqSheet === 'function') window.closeSqSheet();
                if (sounds?.playPop) sounds.playPop();
              };
            });
          };
        }

        const micRecoveryBtn = document.getElementById('speakingMicRecoveryBtn');
        if (micRecoveryBtn) {
          micRecoveryBtn.onclick = () => {
            if (window.SpeakQuestNative) {
              try { window.SpeakQuestNative.postMessage(JSON.stringify({ action: 'openAppSettings' })); } catch (e) {}
            } else if (typeof showToast === 'function') {
              showToast('Enable Microphone access in your browser site settings', '🎤');
            }
          };
        }
        window.onNativePermissionStatus = function(ev) {
          if (!ev) return;
          if (ev.type === 'mic_denied' && micRecoveryBtn) {
            micRecoveryBtn.style.display = 'inline-block';
            const fb = document.getElementById('speechFeedbackBanner');
            const fbt = document.getElementById('speechFeedbackText');
            if (fb && fbt) {
              fb.className = 'speech-feedback-banner listening';
              fbt.textContent = 'Microphone permission denied. Tap below to enable mic access in Settings.';
            }
          }
        };

        const micBtn = document.getElementById('speakingTapMicBtn');
        const waveform = document.getElementById('speakingWaveformContainer');
        const feedback = document.getElementById('speechFeedbackBanner');
        const feedbackText = document.getElementById('speechFeedbackText');
        const setKidsRoarMeter = (pct, txt) => {
          const fill = document.getElementById('kidsRoarMeterFill');
          const lbl = document.getElementById('kidsRoarStateTxt');
          if (fill) fill.style.width = `${Math.max(12, Math.min(100, pct))}%`;
          if (lbl) lbl.textContent = txt;
        };
        let isRecording = false;
        let lastSpokenInterim = '';
        let pendingResultTimer = null;
        if (micBtn && waveform && feedback) {
          if (feedbackText && !feedbackText.dataset.drillWired) {
            feedbackText.dataset.drillWired = '1';
            feedbackText.addEventListener('click', (evt) => {
              const drillBtn = evt.target.closest('[data-drill-word]');
              if (!drillBtn) return;
              const word = drillBtn.dataset.drillWord;
              if (!word) return;
              if (sounds?.playPop) sounds.playPop();
              speakTextClean(word, 0.72, 1.04);
              drillBtn.classList.add('playing');
              setTimeout(() => drillBtn.classList.remove('playing'), 650);
            });
          }
          micBtn.onclick = () => {
            if (pendingResultTimer) { clearTimeout(pendingResultTimer); pendingResultTimer = null; }
            if (sounds?.playBubble) sounds.playBubble();
            const targetText = document.getElementById('targetSentenceDisplay')?.textContent || 'Can you tell me the way to the metro station?';
            if (!isRecording) {
              isRecording = true;
              lastSpokenInterim = '';
              waveform.classList.add('recording');
              feedback.className = 'speech-feedback-banner listening';
              feedbackText.textContent = 'Listening... Speak clearly (tap again to finish)';
              setKidsRoarMeter(48, '🌟 Listening... Roar loud!');

              window.SpeakQuestSpeechEngine.capture(targetText, {
                onVolume: (pct) => {
                  if (isRecording) setKidsRoarMeter(pct, pct > 62 ? '🔥 Strong Voice! Keep going!' : '🌟 Listening... Roar loud!');
                },
                onInterim: (heard) => {
                  lastSpokenInterim = heard || '';
                  feedbackText.textContent = `Heard: "${heard}"`;
                  setKidsRoarMeter(72, '🔥 Keep going, superstar!');
                },
                onResult: (evalRes) => {
                  waveform.classList.remove('recording');
                  isRecording = false;
                  feedback.className = 'speech-feedback-banner success';
                  feedbackText.innerHTML = `✨ <strong>${evalRes.pct}% Match</strong> (${evalRes.matched}/${evalRes.total} words) • +10 XP<br><small style="display:flex;flex-wrap:wrap;gap:4px;margin-top:6px;">${evalRes.highlightedHtml}</small><div class="sq-drill-hint">👆 Tap any highlighted word above to hear it slowly (0.72×)</div>`;
                  setKidsRoarMeter(evalRes.pct >= 75 ? 100 : 75, evalRes.pct >= 75 ? '🦁 MEGA ROAR! ⭐⭐⭐ (+10 XP)' : '🌟 Super Voice! (+10 XP)');
                  if (typeof window.markDailyQuestStep === 'function') window.markDailyQuestStep('speak');
                  awardLearningXP(10);
                  if (evalRes.pct < 80 && window.SpeakQuestReviewEngine) {
                    window.SpeakQuestReviewEngine.enqueue({
                      id: 'spk_' + targetText.slice(0, 28).toLowerCase().replace(/[^a-z0-9]+/g, '_'),
                      type: 'speaking',
                      title: targetText,
                      answer: targetText,
                      explain: `You scored ${evalRes.pct}%. Repeat slowly and emphasize each stressed word to hit 80%+.`
                    });
                  }
                  if (evalRes.pct >= 75 && sounds?.playRoarFanfare) sounds.playRoarFanfare();
                  else if (sounds?.playLevelUp) sounds.playLevelUp();
                  try {
                    const sCount = parseInt(localStorage.getItem('sq_speaking_sessions_done') || '0', 10) + 1;
                    localStorage.setItem('sq_speaking_sessions_done', String(sCount));
                  } catch (e) {}
                  if (typeof window.openSpeakingResultScreen === 'function') {
                    pendingResultTimer = setTimeout(() => window.openSpeakingResultScreen(evalRes), 450);
                  }
                },
                onFallback: (reason) => {
                  waveform.classList.remove('recording');
                  isRecording = false;
                  const tokensHtml = window.SpeakQuestSpeechEngine.buildDrillTokens(targetText, '', true);
                  feedback.className = 'speech-feedback-banner success';
                  feedbackText.innerHTML = `✨ Great Practice! ${reason} (+10 XP)<small style="display:flex;flex-wrap:wrap;gap:4px;margin-top:6px;">${tokensHtml}</small><div class="sq-drill-hint">👆 Tap any word above to practice slowly (0.72×)</div>`;
                  setKidsRoarMeter(100, '🦁 MEGA ROAR! ⭐⭐⭐ (+10 XP)');
                  if (typeof window.markDailyQuestStep === 'function') window.markDailyQuestStep('speak');
                  awardLearningXP(10);
                  try {
                    const sCount = parseInt(localStorage.getItem('sq_speaking_sessions_done') || '0', 10) + 1;
                    localStorage.setItem('sq_speaking_sessions_done', String(sCount));
                  } catch (e) {}
                  if (sounds?.playRoarFanfare) sounds.playRoarFanfare();
                  else if (sounds?.playLevelUp) sounds.playLevelUp();
                  if (typeof window.openSpeakingResultScreen === 'function') {
                    pendingResultTimer = setTimeout(() => window.openSpeakingResultScreen(87), 450);
                  }
                }
              });
            } else {
              // Tapping again while recording finishes & scores immediately!
              isRecording = false;
              window.SpeakQuestSpeechEngine.stop();
              waveform.classList.remove('recording');
              try {
                const sCount = parseInt(localStorage.getItem('sq_speaking_sessions_done') || '0', 10) + 1;
                localStorage.setItem('sq_speaking_sessions_done', String(sCount));
              } catch (e) {}
              if (lastSpokenInterim.trim()) {
                const evalRes = window.SpeakQuestSpeechEngine.evaluateWords(targetText, lastSpokenInterim);
                awardLearningXP(10);
                if (typeof window.openSpeakingResultScreen === 'function') window.openSpeakingResultScreen(evalRes);
              } else {
                awardLearningXP(10);
                if (typeof window.openSpeakingResultScreen === 'function') window.openSpeakingResultScreen(87);
              }
            }
          };
        }

        const hintBtn = document.getElementById('speakingHintBtn');
        if (hintBtn) {
          hintBtn.onclick = () => {
            if (sounds?.playPop) sounds.playPop();
            if (feedback && feedbackText) {
              feedback.className = 'speech-feedback-banner listening';
              const customHint = (currentSpeakItem && currentSpeakItem.hint) || 'Speak slowly, clearly, and stress the key noun or verb.';
              const localizedHint = window.SpeakQuestI18n?.getSpeakingHint ? window.SpeakQuestI18n.getSpeakingHint(customHint) : customHint;
              feedbackText.textContent = `💡 ${localizedHint}`;
            }
          };
        }

        // Screen 10: Daily Vocab Controls (Level-Free Word of the Day)
        const vocabAudioBtn = document.getElementById('vocabPronounceBtn');
        if (vocabAudioBtn) {
          vocabAudioBtn.onclick = () => {
            if (sounds?.playPop) sounds.playPop();
            const item = getDailyVocabStream()[vocabIdx];
            if (item && 'speechSynthesis' in window) {
              const u = new SpeechSynthesisUtterance(item.word);
              speechSynthesis.speak(u);
            }
          };
        }

        const vocabJumpBtn = document.getElementById('vocabJumpTodayBtn');
        if (vocabJumpBtn) {
          vocabJumpBtn.onclick = () => {
            if (sounds?.playBubble) sounds.playBubble();
            renderVocabCard(getTodayVocabIndex());
          };
        }

        const vocabBookmarkBtn = document.getElementById('vocabBookmarkBtn');
        if (vocabBookmarkBtn) {
          vocabBookmarkBtn.onclick = () => {
            if (sounds?.playBubble) sounds.playBubble();
            const item = getDailyVocabStream()[vocabIdx];
            vocabBookmarks[item.id] = !vocabBookmarks[item.id];
            saveStoredJSON('sq_vocab_bookmarks', vocabBookmarks);
            renderVocabCard(vocabIdx);
          };
        }

        const vocabMasterBtn = document.getElementById('vocabMasterToggleBtn');
        if (vocabMasterBtn) {
          vocabMasterBtn.onclick = () => {
            const item = getDailyVocabStream()[vocabIdx];
            const nextState = !vocabMastered[item.id];
            vocabMastered[item.id] = nextState;
            saveStoredJSON('sq_vocab_mastered', vocabMastered);
            if (nextState) {
              if (sounds?.playCorrect) sounds.playCorrect();
              awardLearningXP(10, `Mastered "${item.word}" (+10 XP)!`);
            } else if (sounds?.playPop) {
              sounds.playPop();
              syncProgressAnalytics();
            }
            renderVocabCard(vocabIdx);
          };
        }

        const prevArrow = document.getElementById('vocabPrevArrowBtn');
        if (prevArrow) prevArrow.onclick = () => { if (sounds?.playPop) sounds.playPop(); renderVocabCard(vocabIdx - 1); };
        const nextArrow = document.getElementById('vocabNextArrowBtn');
        if (nextArrow) nextArrow.onclick = () => { if (sounds?.playPop) sounds.playPop(); renderVocabCard(vocabIdx + 1); };

        const vocabPracticeBtn = document.getElementById('vocabPracticeNowBtn');
        if (vocabPracticeBtn) {
          vocabPracticeBtn.onclick = () => {
            if (sounds?.playBubble) sounds.playBubble();
            const item = getDailyVocabStream()[vocabIdx];
            const firstEx = (item.examples && item.examples[0]) || item.example || item.word;
            const cleanEx = String(firstEx).replace(/<[^>]+>/g, '');
            if (typeof window.setSpeakStudioPrompt === 'function') {
              window.setSpeakStudioPrompt({
                situation: `📖 Daily Word: "${item.word}" (${item.whereUsed || 'Everyday talk'})`,
                polite: cleanEx,
                casual: cleanEx,
                commonFix: item.commonFix,
                hint: item.meaning
              });
            } else {
              const prompt = document.getElementById('targetSentenceDisplay');
              if (prompt) prompt.textContent = cleanEx;
            }
            switchScreen('practiceSpeaking');
          };
        }

        // Screen 11: Grammar Controls
        const gPrev = document.getElementById('grammarPrevLessonBtn');
        if (gPrev) gPrev.onclick = () => { if (sounds?.playPop) sounds.playPop(); renderGrammarLesson(grammarIdx - 1); };
        const gNext = document.getElementById('grammarNextLessonBtn');
        if (gNext) {
          gNext.onclick = () => {
            if (sounds?.playPop) sounds.playPop();
            renderGrammarLesson(grammarIdx + 1);
          };
        }

        const gCompleteBtn = document.getElementById('grammarCompleteToggleBtn');
        if (gCompleteBtn) {
          gCompleteBtn.onclick = () => {
            const lesson = (GRAMMAR_DECKS[activeLevel] || GRAMMAR_DECKS.intermediate)[grammarIdx];
            const nextState = !grammarCompleted[lesson.id];
            grammarCompleted[lesson.id] = nextState;
            saveStoredJSON('sq_grammar_completed', grammarCompleted);
            if (nextState) {
              if (sounds?.playCorrect) sounds.playCorrect();
              awardLearningXP(15, `Completed "${lesson.title}" (+15 XP)!`);
            } else if (sounds?.playPop) {
              sounds.playPop();
              syncProgressAnalytics();
            }
            renderGrammarLesson(grammarIdx);
          };
        }

        const grammarPracticeBtn = document.getElementById('grammarPracticeBtn');
        if (grammarPracticeBtn) {
          grammarPracticeBtn.onclick = () => {
            if (sounds?.playBubble) sounds.playBubble();
            const lesson = BP_GRAMMAR_10[grammarIdx] || BP_GRAMMAR_10[0];
            if (typeof window.setSpeakStudioPrompt === 'function') {
              window.setSpeakStudioPrompt({
                situation: `Grammar Practice: ${lesson.title}`,
                polite: lesson.practice,
                casual: lesson.practice,
                hint: lesson.formula
              });
            } else {
              const target = document.getElementById('targetSentenceDisplay');
              if (target) target.textContent = lesson.practice;
            }
            switchScreen('practiceSpeaking');
          };
        }

        // Screen 11B: "Wait... I Used to Say That?!" Funny Slip Deck
        (function initGrammarSlipDeck() {
          const slips = (window.SpeakQuestContentData && window.SpeakQuestContentData.DESI_ENGLISH_SLIPS) || [];
          if (!slips.length) return;
          let slipIdx = 0;
          const slipReacted = getStoredJSON('sq_slip_reactions', {});
          const cntEl = document.getElementById('slipDeckCounter');
          const wrongEl = document.getElementById('slipWrongText');
          const ansBox = document.getElementById('slipAnswerBox');
          const whyEl = document.getElementById('slipWhyText');
          const fixEl = document.getElementById('slipFixText');
          const revBtn = document.getElementById('slipRevealBtn');
          const speakBtn = document.getElementById('slipSpeakFixBtn');
          const guiltyBtn = document.getElementById('slipGuiltyBtn');
          const nailedBtn = document.getElementById('slipNailedBtn');
          const prevBtn = document.getElementById('slipPrevBtn');
          const nextBtn = document.getElementById('slipNextBtn');

          function renderSlipCard() {
            slipIdx = ((slipIdx % slips.length) + slips.length) % slips.length;
            const s = slips[slipIdx];
            if (cntEl) cntEl.textContent = `${slipIdx + 1} / ${slips.length} Slips`;
            if (wrongEl) wrongEl.textContent = `"${s.wrong}"`;
            if (whyEl) whyEl.textContent = `💡 ${s.why}`;
            if (fixEl) fixEl.textContent = `"${s.fix}"`;
            if (ansBox) ansBox.style.display = 'none';
            if (revBtn) revBtn.style.display = 'block';
            const st = slipReacted[s.id];
            if (guiltyBtn) guiltyBtn.classList.toggle('active', st === 'guilty');
            if (nailedBtn) nailedBtn.classList.toggle('active', st === 'nailed');
          }
          renderSlipCard();

          if (revBtn) revBtn.onclick = () => {
            if (sounds?.playPop) sounds.playPop();
            if (ansBox) ansBox.style.display = 'block';
            revBtn.style.display = 'none';
          };
          if (speakBtn) speakBtn.onclick = () => {
            const s = slips[slipIdx];
            if (sounds?.playBubble) sounds.playBubble();
            speakTextClean(s.fix, 0.92);
          };
          const handleSlipReaction = (kind) => {
            const s = slips[slipIdx];
            const firstTime = !slipReacted[s.id];
            slipReacted[s.id] = kind;
            saveStoredJSON('sq_slip_reactions', slipReacted);
            if (guiltyBtn) guiltyBtn.classList.toggle('active', kind === 'guilty');
            if (nailedBtn) nailedBtn.classList.toggle('active', kind === 'nailed');
            if (firstTime) {
              if (sounds?.playCorrect) sounds.playCorrect();
              awardLearningXP(5, kind === 'guilty' ? '😂 Caught a funny habit! (+5 XP)' : '😎 Natural English pro! (+5 XP)');
            } else if (sounds?.playPop) {
              sounds.playPop();
            }
          };
          if (guiltyBtn) guiltyBtn.onclick = () => handleSlipReaction('guilty');
          if (nailedBtn) nailedBtn.onclick = () => handleSlipReaction('nailed');
          if (prevBtn) prevBtn.onclick = () => { slipIdx--; if (sounds?.playPop) sounds.playPop(); renderSlipCard(); };
          if (nextBtn) nextBtn.onclick = () => { slipIdx++; if (sounds?.playPop) sounds.playPop(); renderSlipCard(); };
        })();

        // Screen 12: Real-Life Conversations Controls + Infinity Stream
        document.querySelectorAll('.scenario-filter-pill').forEach(pill => {
          pill.onclick = () => {
            const cat = pill.dataset.cat;
            if (window.SpeakQuestAuthEngine && window.SpeakQuestAuthEngine.isGuestTrial() && !['travel', 'shopping'].includes(cat)) {
              window.SpeakQuestAuthEngine.promptUpgrade('Work & Daily scenarios unlock free when you create an account!');
              return;
            }
            if (sounds?.playPop) sounds.playPop();
            renderConversationScenario(cat);
          };
        });

        const convPrevInfBtn = document.getElementById('convPrevInfinityBtn');
        if (convPrevInfBtn) {
          convPrevInfBtn.onclick = () => {
            if (sounds?.playPop) sounds.playPop();
            convCustomTopic = '';
            if (convStreamIdx > 0) convStreamIdx--;
            renderConversationScenario();
          };
        }
        const convNextInfBtn = document.getElementById('convNextInfinityBtn');
        if (convNextInfBtn) {
          convNextInfBtn.onclick = () => {
            if (sounds?.playBubble) sounds.playBubble();
            convCustomTopic = '';
            convStreamIdx++;
            renderConversationScenario();
          };
        }
        const convBrowseBtn = document.getElementById('convBrowseAllBtn');
        if (convBrowseBtn) {
          convBrowseBtn.onclick = () => {
            if (sounds?.playPop) sounds.playPop();
            if (typeof window.openSqSheet !== 'function' || !window.SpeakQuestContentData?.listInfinityScenarios) return;
            const allItems = window.SpeakQuestContentData.listInfinityScenarios();
            const catNames = { travel: '🚕 Travel & Transit', shopping: '🛒 Market & Shopping', work: '🏦 Bank & Office', daily: '🏠 Daily Life & Home' };
            const isGuest = !!(window.SpeakQuestAuthEngine && window.SpeakQuestAuthEngine.isGuestTrial());
            const sheetHtml = `
              <div style="display:flex; flex-direction:column; gap:8px;">
                <input type="search" id="convModalSearchInp" class="sq-input-field" placeholder="Search ${allItems.length} everyday situations (e.g. bank, bus, tailor)..." style="margin:0 0 4px;">
                <div id="convModalListWrap" style="display:flex; flex-direction:column; gap:6px; max-height:54vh; overflow-y:auto;"></div>
              </div>
            `;
            window.openSqSheet(`📋 ${allItems.length} Everyday Scenarios`, sheetHtml);
            const listWrap = document.getElementById('convModalListWrap');
            const searchInp = document.getElementById('convModalSearchInp');
            const drawList = (q = '') => {
              if (!listWrap) return;
              const needle = q.trim().toLowerCase();
              const filtered = allItems.filter(it => !needle || it.title.toLowerCase().includes(needle) || it.sub.toLowerCase().includes(needle) || it.cat.includes(needle));
              listWrap.innerHTML = filtered.map(it => {
                const locked = isGuest && !['travel', 'shopping'].includes(it.cat);
                return `
                  <button type="button" class="sq-ml-row" data-pick-cat="${it.cat}" data-pick-idx="${it.idx}" style="width:100%; text-align:left; ${locked ? 'opacity:0.65;' : ''}">
                    <div>
                      <strong>${locked ? '🔒 ' : ''}${it.title}</strong>
                      <div class="sq-sheet-row-sub">${catNames[it.cat] || it.cat} • ${it.sub}</div>
                    </div>
                    <span>➔</span>
                  </button>
                `;
              }).join('') || '<p class="sq-sheet-row-sub">No matching scenario—try typing it in Custom Create!</p>';
              listWrap.querySelectorAll('[data-pick-cat]').forEach(btn => {
                btn.onclick = () => {
                  const pCat = btn.dataset.pickCat;
                  const pIdx = parseInt(btn.dataset.pickIdx || '0', 10);
                  if (isGuest && !['travel', 'shopping'].includes(pCat)) {
                    if (typeof window.closeSqSheet === 'function') window.closeSqSheet();
                    window.SpeakQuestAuthEngine.promptUpgrade('Work & Daily scenarios unlock free when you create an account!');
                    return;
                  }
                  convCategory = pCat;
                  convStreamIdx = pIdx;
                  convFromPool = true;
                  convCustomTopic = '';
                  if (typeof window.closeSqSheet === 'function') window.closeSqSheet();
                  document.getElementById('sqSheetOverlay')?.classList.remove('active');
                  renderConversationScenario();
                  if (sounds?.playCorrect) sounds.playCorrect();
                };
              });
            };
            drawList('');
            if (searchInp) searchInp.oninput = () => drawList(searchInp.value);
          };
        }
        const convCustomInput = document.getElementById('convCustomTopicInput');
        const convCustomGoBtn = document.getElementById('convCustomGoBtn');
        const launchCustomConv = () => {
          const val = (convCustomInput && convCustomInput.value || '').trim();
          if (!val) {
            if (typeof showToast === 'function') showToast('Type any real-life situation first!', '💬');
            return;
          }
          if (sounds?.playBubble) sounds.playBubble();
          convCustomTopic = val;
          convStreamIdx++;
          renderConversationScenario();
        };
        if (convCustomGoBtn) convCustomGoBtn.onclick = launchCustomConv;
        if (convCustomInput) {
          convCustomInput.onkeydown = (e) => {
            if (e.key === 'Enter') { e.preventDefault(); launchCustomConv(); }
          };
        }

        const convPlayBtn = document.getElementById('scenarioPlayAudioBtn');
        const convStopBtn = document.getElementById('convPlayerStopBtn');
        let convVideoTimer = null;
        let convVideoTicker = null;
        let convSpeakDelay = null;

        const stopConvVideoPlayback = () => {
          isPlayingConvAudio = false;
          if (convVideoTimer) { clearTimeout(convVideoTimer); convVideoTimer = null; }
          if (convVideoTicker) { clearInterval(convVideoTicker); convVideoTicker = null; }
          if (convSpeakDelay) { clearTimeout(convSpeakDelay); convSpeakDelay = null; }
          if ('speechSynthesis' in window) {
            try { window.speechSynthesis.cancel(); } catch (e) {}
          }
          const frame = document.getElementById('convScenarioVideoCard');
          const hud = document.getElementById('convVideoActiveHud');
          const cap = document.getElementById('convVideoCaptionOverlay');
          if (frame) frame.classList.remove('is-playing');
          if (window.SpeakQuestCharVideo && window.SpeakQuestCharVideo.conv) {
            window.SpeakQuestCharVideo.conv.stop(true);
          }
          if (hud) hud.style.display = 'none';
          if (cap) cap.style.display = 'none';
          if (convPlayBtn) convPlayBtn.textContent = '▶';
        };
        window.stopConvVideoPlayback = stopConvVideoPlayback;

        const playConvTurn = (turns, idx) => {
          if (!isPlayingConvAudio) { stopConvVideoPlayback(); return; }
          if (idx >= turns.length) {
            stopConvVideoPlayback();
            if (sounds?.playPop) sounds.playPop();
            return;
          }
          if (convVideoTicker) { clearInterval(convVideoTicker); convVideoTicker = null; }
          if (convSpeakDelay) { clearTimeout(convSpeakDelay); convSpeakDelay = null; }

          const frame = document.getElementById('convScenarioVideoCard');
          const hud = document.getElementById('convVideoActiveHud');
          const hudSpk = document.getElementById('convHudSpeakerText');
          const hudLine = document.getElementById('convHudLineBadge');
          const cap = document.getElementById('convVideoCaptionOverlay');
          const capMain = document.getElementById('convCaptionMainText');
          const capSub = document.getElementById('convCaptionSubText');
          const progFill = document.getElementById('convVideoProgressFill');

          if (frame) frame.classList.add('is-playing');
          if (window.SpeakQuestCharVideo && window.SpeakQuestCharVideo.conv) {
            const scNow = getCurrentConversationScenario();
            window.SpeakQuestCharVideo.conv.start(`${scNow?.title || ''} ${turns[idx]}`, idx, 0.94, scNow?.img || '');
          }
          if (hud) hud.style.display = 'flex';
          if (cap) cap.style.display = 'block';
          if (hudSpk) hudSpk.textContent = idx % 2 === 0 ? '🗣️ Speaker A' : '🎙️ Speaker B';
          if (hudLine) hudLine.textContent = `${idx + 1}/${turns.length}`;

          const words = turns[idx].split(/\s+/).filter(Boolean);
          if (capMain) {
            capMain.innerHTML = words.map((w, wi) => `<span class="sq-vc-word ${wi === 0 ? 'active' : ''}">${w.replace(/</g, '&lt;')}</span>`).join(' ');
          }
          if (capSub) {
            const i18n = window.SpeakQuestI18n;
            const extra = i18n?.getStudyLanguages ? i18n.getStudyLanguages().filter(l => l !== 'English') : [];
            if (extra.length && i18n?.getSentenceTranslation) {
              const lang = extra[0];
              capSub.textContent = `${i18n.STUDY_LANG_META?.[lang]?.code || lang}: ${i18n.getSentenceTranslation(turns[idx], lang)}`;
              capSub.style.display = 'block';
            } else {
              capSub.style.display = 'none';
            }
          }

          const estMs = Math.max(2000, words.length * 420);
          const startAt = Date.now();
          const tick = () => {
            const elapsed = Math.min(estMs, Date.now() - startAt);
            const overallPct = Math.min(100, Math.round(((idx + elapsed / estMs) / turns.length) * 100));
            if (progFill) progFill.style.width = `${Math.max(5, overallPct)}%`;
            if (capMain && words.length > 1) {
              const wi = Math.min(words.length - 1, Math.floor((elapsed / estMs) * words.length));
              capMain.querySelectorAll('.sq-vc-word').forEach((sp, k) => sp.classList.toggle('active', k === wi));
            }
          };
          tick();
          convVideoTicker = setInterval(tick, 120);

          let moved = false;
          const next = () => {
            if (moved || !isPlayingConvAudio) return;
            moved = true;
            if (convVideoTimer) { clearTimeout(convVideoTimer); convVideoTimer = null; }
            if (convVideoTicker) { clearInterval(convVideoTicker); convVideoTicker = null; }
            playConvTurn(turns, idx + 1);
          };

          if ('speechSynthesis' in window) {
            try { window.speechSynthesis.cancel(); } catch (e) {}
            convSpeakDelay = setTimeout(() => {
              if (!isPlayingConvAudio) return;
              const utter = new SpeechSynthesisUtterance(turns[idx]);
              utter.lang = 'en-US';
              utter.rate = 0.94;
              utter.pitch = idx % 2 === 0 ? 1.06 : 0.92;
              utter.onboundary = () => { if (window.SpeakQuestCharVideo?.conv) window.SpeakQuestCharVideo.conv.pulseWord(); };
              if (!window.SpeakQuestNative) utter.onend = () => setTimeout(next, 220);
              try { window.speechSynthesis.speak(utter); } catch (e) {}
            }, 35);
          }
          convVideoTimer = setTimeout(next, window.SpeakQuestNative ? estMs : estMs + 1300);
        };

        if (convPlayBtn) {
          convPlayBtn.onclick = () => {
            if (sounds?.playBubble) sounds.playBubble();
            if (isPlayingConvAudio) {
              stopConvVideoPlayback();
              return;
            }
            const sc = getCurrentConversationScenario();
            const raw = String(sc.dialogue || sc.phrases?.join(' ') || '').trim();
            const turns = (raw.match(/[^.!?]+[.!?]+/g) || [raw]).map(s => s.trim()).filter(Boolean);
            isPlayingConvAudio = true;
            convPlayBtn.textContent = '⏸';
            playConvTurn(turns.length ? turns : [sc.title], 0);
          };
        }
        if (convStopBtn) {
          convStopBtn.onclick = (e) => {
            e.stopPropagation();
            if (sounds?.playPop) sounds.playPop();
            stopConvVideoPlayback();
          };
        }

        const convCompBtn = document.getElementById('convCompleteToggleBtn');
        if (convCompBtn) {
          convCompBtn.onclick = () => {
            const sc = getCurrentConversationScenario();
            const nextState = !convCompleted[sc.id];
            convCompleted[sc.id] = nextState;
            saveStoredJSON('sq_conv_completed', convCompleted);
            if (nextState) {
              if (sounds?.playCorrect) sounds.playCorrect();
              awardLearningXP(20, `Completed "${sc.title}" (+20 XP)!`);
            } else if (sounds?.playPop) {
              sounds.playPop();
              syncProgressAnalytics();
            }
            renderConversationScenario();
          };
        }

        const practiceConvBtn = document.getElementById('practiceConversationBtn');
        if (practiceConvBtn) {
          practiceConvBtn.onclick = () => {
            if (sounds?.playBubble) sounds.playBubble();
            const sc = getCurrentConversationScenario();
            if (typeof window.setSpeakStudioPrompt === 'function') {
              window.setSpeakStudioPrompt({
                situation: `💬 ${sc.title}: ${sc.sub}`,
                polite: sc.phrases[0] || '',
                casual: sc.phrases[1] || sc.phrases[0] || '',
                examplePair: sc.phrases.slice(2, 4).join(' • '),
                hint: 'Say the key question or request clearly at a natural pace.'
              });
            } else {
              const target = document.getElementById('targetSentenceDisplay');
              if (target && sc.phrases[0]) target.textContent = sc.phrases[0];
            }
            switchScreen('practiceSpeaking');
          };
        }
      }

      if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', wireMultiLevelScreens);
      } else {
        setTimeout(wireMultiLevelScreens, 300);
      }
    })();

/* ==========================================================================
       SCREENS 13, 14 & 15 JAVASCRIPT LOGIC & NAVIGATION BRIDGE
       ========================================================================== */
    (function initScreens13_14_15Bridge() {
      function wireScreens13_14_15() {
        // Dock Tab 4 (Progress) opens Screen 13
        const navProgress = document.getElementById('navItemProgress');
        if (navProgress) {
          navProgress.onclick = function() {
            if (sounds && sounds.playPop) sounds.playPop();
            if (typeof triggerHaptic === 'function') triggerHaptic('tap');
            switchScreen('myProgress');
          };
        }

        // Dock Tab 5 (More) opens Screen 15 (My Profile)
        const navMore = document.getElementById('navItemMore');
        if (navMore) {
          navMore.onclick = function() {
            if (sounds && sounds.playPop) sounds.playPop();
            if (typeof triggerHaptic === 'function') triggerHaptic('tap');
            switchScreen('myProfile');
          };
        }

        // Home Fluency Challenge Card -> opens Screen 14
        const challengeCard = document.getElementById('fluencyChallengeCard');
        if (challengeCard) {
          challengeCard.onclick = function() {
            if (sounds && sounds.playBubble) sounds.playBubble();
            if (typeof triggerHaptic === 'function') triggerHaptic('tap');
            switchScreen('fluencyChallenge');
          };
        }

        const joinChallengeBtn = document.getElementById('joinChallengeBtn');
        if (joinChallengeBtn) {
          joinChallengeBtn.onclick = function(e) {
            e.stopPropagation();
            if (sounds && sounds.playBubble) sounds.playBubble();
            if (typeof triggerHaptic === 'function') triggerHaptic('celebration');
            switchScreen('fluencyChallenge');
          };
        }

        // Top Header Profile Avatar on Home opens Screen 15
        const headerAvatar = document.getElementById('headerProfileAvatarBtn');
        if (headerAvatar) {
          headerAvatar.onclick = function() {
            if (sounds && sounds.playPop) sounds.playPop();
            switchScreen('myProfile');
          };
        }

        // Back buttons
        const backProgress = document.getElementById('progressBackBtn');
        if (backProgress) {
          backProgress.onclick = function() {
            if (sounds && sounds.playPop) sounds.playPop();
            switchScreen('learn');
          };
        }

        const backChallenge = document.getElementById('challengeBackBtn');
        if (backChallenge) {
          backChallenge.onclick = function() {
            if (sounds && sounds.playPop) sounds.playPop();
            switchScreen('learn');
          };
        }

        const backProfile = document.getElementById('profileBackBtn');
        if (backProfile) {
          backProfile.onclick = function() {
            if (sounds && sounds.playPop) sounds.playPop();
            switchScreen('learn');
          };
        }

        // Screen 14: Toggle Task Checkboxes
        const taskWords = document.getElementById('taskRowWords');
        const checkWords = document.getElementById('taskCheckWords');
        if (taskWords && checkWords) {
          taskWords.onclick = function() {
            if (sounds && sounds.playPop) sounds.playPop();
            const isChecked = checkWords.classList.contains('checked');
            if (isChecked) {
              checkWords.className = 'task-check-circle unchecked';
              checkWords.textContent = '';
            } else {
              checkWords.className = 'task-check-circle checked';
              checkWords.textContent = '✓';
              if (sounds && sounds.playLevelUp) sounds.playLevelUp();
            }
          };
        }

        const taskQuiz = document.getElementById('taskRowQuiz');
        const checkQuiz = document.getElementById('taskCheckQuiz');
        if (taskQuiz && checkQuiz) {
          taskQuiz.onclick = function() {
            if (sounds && sounds.playPop) sounds.playPop();
            const isChecked = checkQuiz.classList.contains('checked');
            if (isChecked) {
              checkQuiz.className = 'task-check-circle unchecked';
              checkQuiz.textContent = '';
            } else {
              checkQuiz.className = 'task-check-circle checked';
              checkQuiz.textContent = '✓';
              if (sounds && sounds.playLevelUp) sounds.playLevelUp();
            }
          };
        }

        // Screen 14: Claim Reward Button (persistent +100 XP & +20 Gems)
        const claimBtn = document.getElementById('claimChallengeRewardBtn');
        if (claimBtn) {
          const syncClaimState = () => {
            const isClaimed = localStorage.getItem('sq_challenge_claimed') === 'true';
            claimBtn.disabled = isClaimed;
            if (isClaimed) {
              claimBtn.innerHTML = '<span>✓ Joined • Claimed (+100 XP)</span>';
              claimBtn.style.background = 'linear-gradient(135deg, #10B981 0%, #059669 100%)';
            } else {
              claimBtn.innerHTML = '<span>Join Challenge ➔</span>';
              claimBtn.style.background = '';
            }
          };
          syncClaimState();
          claimBtn.onclick = function() {
            if (localStorage.getItem('sq_challenge_claimed') === 'true') {
              syncClaimState();
              return;
            }
            try {
              localStorage.setItem('sq_challenge_claimed', 'true');
              const curGems = parseInt(localStorage.getItem('sq_user_gems') || '10', 10) + 20;
              localStorage.setItem('sq_user_gems', String(curGems));
            } catch (e) {}
            if (sounds && sounds.playLevelUp) sounds.playLevelUp();
            if (typeof triggerHaptic === 'function') triggerHaptic('celebration');
            if (typeof window.awardLearningXP === 'function') {
              window.awardLearningXP(100, '🏆 Challenge Reward Claimed (+100 XP, +20 Gems)!');
            } else {
              try {
                const curXp = parseInt(localStorage.getItem('sq_user_xp') || '0', 10) + 100;
                localStorage.setItem('sq_user_xp', String(curXp));
              } catch (e) {}
              if (typeof window.syncHomeGoalAndStreak === 'function') window.syncHomeGoalAndStreak();
            }
            syncClaimState();
          };
        }

        // Screen 15: Load & Sync Profile Info (Name, Uploaded Photo Only After Auth + Upload, Level)
        function syncProfileIdentityUI() {
          const isSignedIn = !!(window.SpeakQuestAuthEngine && window.SpeakQuestAuthEngine.getActiveAccountId());
          const savedName = localStorage.getItem('sq_user_name') || 'SpeakQuest Learner';
          const rawAvatar = (localStorage.getItem('sq_user_avatar') || '').trim();
          const hasUploadedPhoto = isSignedIn && !!rawAvatar && (
            rawAvatar.startsWith('data:image/') ||
            rawAvatar.startsWith('blob:') ||
            rawAvatar.startsWith('http')
          );
          const savedLvl = localStorage.getItem('sq_user_level') || 'beginner';
          const lvlNames = { beginner: 'Beginner', intermediate: 'Intermediate', advanced: 'Advanced' };

          const nameEl = document.getElementById('profileUserNameDisplay');
          const heroImg = document.getElementById('profileHeroAvatarImg');
          const heroPlaceholder = document.getElementById('profileHeroPlaceholderSvg');
          const headerImg = document.querySelector('#headerProfileAvatarBtn img');
          const headerPlaceholder = document.getElementById('headerProfilePlaceholderSvg');
          const levelValEl = document.getElementById('profileLevelTextVal');

          if (nameEl) nameEl.textContent = savedName;
          if (heroImg) {
            if (hasUploadedPhoto) {
              heroImg.src = rawAvatar;
              heroImg.style.display = 'block';
            } else {
              heroImg.removeAttribute('src');
              heroImg.style.display = 'none';
            }
          }
          if (heroPlaceholder) heroPlaceholder.style.display = hasUploadedPhoto ? 'none' : 'block';

          if (headerImg) {
            if (hasUploadedPhoto) {
              headerImg.src = rawAvatar;
              headerImg.style.display = 'block';
            } else {
              headerImg.removeAttribute('src');
              headerImg.style.display = 'none';
            }
          }
          if (headerPlaceholder) headerPlaceholder.style.display = hasUploadedPhoto ? 'none' : 'block';
          if (levelValEl) levelValEl.textContent = lvlNames[savedLvl] || 'Beginner';
        }
        window.syncProfileIdentityUI = syncProfileIdentityUI;
        syncProfileIdentityUI();

        function syncHomeGoalAndStreak() {
          const goalKey = localStorage.getItem('sq_user_goal') || (window.appState && appState.learningGoal) || 'speak';
          const goalTitles = {
            speak: 'Speak confidently in 3 months',
            vocab: 'Build daily vocabulary cleanly',
            grammar: 'Master grammar step by step',
            studies: 'Ace academic speaking',
            work: 'Advance career fluency',
            daily: 'Speak naturally in daily life'
          };
          const xp = parseInt(localStorage.getItem('sq_user_xp') || '0', 10);
          const streak = parseInt(localStorage.getItem('sq_user_streak') || '1', 10);
          const pct = Math.min(100, Math.max(8, Math.round((xp % 500) / 5) || (xp > 0 ? 15 : 8)));

          const goalTitleEl = document.getElementById('homeGoalTitleText');
          const goalFillEl = document.getElementById('homeGoalProgressFill');
          const goalMetaEl = document.getElementById('homeGoalMetaText');
          const streakEl = document.getElementById('homeGoalStreakCount');
          const greetEl = document.getElementById('homeHeroGreetingText');
          const rawName = (localStorage.getItem('sq_user_name') || '').trim();
          const firstName = rawName ? rawName.split(/\s+/)[0] : 'Explorer';

          if (greetEl) greetEl.textContent = `✨ Hi ${firstName}!`;
          if (goalTitleEl) goalTitleEl.textContent = xp > 0 ? (goalTitles[goalKey] || 'Ready to play & speak!') : 'Ready to play & speak?';
          if (goalFillEl) goalFillEl.style.width = `${pct}%`;
          if (goalMetaEl) goalMetaEl.textContent = `Day ${streak} • ${xp.toLocaleString()} XP • 3 min a day`;
          if (streakEl) streakEl.textContent = String(streak);
          const ringArc = document.getElementById('homeGoalXpRingArc');
          if (ringArc) {
            const circ = 125.66;
            ringArc.setAttribute('stroke-dashoffset', String(Math.max(4, Math.round((circ * (100 - pct)) / 100))));
          }
          const pillListen = document.getElementById('cardPillListen');
          const pillDaily = document.getElementById('cardPillDaily');
          try {
            const lMap = JSON.parse(localStorage.getItem('sq_listen_clips_done') || '{}') || {};
            const lCnt = Object.values(lMap).filter(Boolean).length;
            if (pillListen) pillListen.textContent = `${lCnt}/16 🎧`;
            const dMap = JSON.parse(localStorage.getItem('sq_lessons_done') || '{}') || {};
            const dCnt = Object.values(dMap).filter(Boolean).length;
            if (pillDaily) pillDaily.textContent = dCnt > 0 ? `${dCnt}/40 ✓` : '40 Lvls';
          } catch (e) {}

          // Adaptive 1-Tap Next Step Launcher inside Home Goal Card
          const nextStepBtn = document.getElementById('homeNextStepBtn');
          const nextStepText = document.getElementById('homeNextStepText');
          if (nextStepBtn && nextStepText) {
            const reviewCount = window.SpeakQuestReviewEngine ? window.SpeakQuestReviewEngine.getAll().length : 0;
            const challengeClaimed = localStorage.getItem('sq_challenge_claimed') === 'true';
            const allChallengeReady = !challengeClaimed &&
              document.getElementById('taskCheckLesson')?.classList.contains('checked') &&
              document.getElementById('taskCheckSpeaking')?.classList.contains('checked') &&
              document.getElementById('taskCheckWords')?.classList.contains('checked') &&
              document.getElementById('taskCheckQuiz')?.classList.contains('checked');
            const dailyGoal = parseInt(localStorage.getItem('sq_daily_xp_goal') || '50', 10);
            const recLesson = typeof window.getNextCourseRecommendation === 'function' ? window.getNextCourseRecommendation() : null;

            let actionType = 'lesson';
            if (allChallengeReady) {
              nextStepText.textContent = '🎁 Fluency Challenge Ready: Claim +100 XP';
              actionType = 'challenge';
            } else if (reviewCount > 0) {
              nextStepText.textContent = `🔁 Review ${reviewCount} Weak Item${reviewCount === 1 ? '' : 's'} (+10 XP each)`;
              actionType = 'review';
            } else if (recLesson && !recLesson.done) {
              nextStepText.textContent = `▶ Continue: ${recLesson.title}`;
              actionType = 'lesson';
            } else if (xp < dailyGoal) {
              nextStepText.textContent = '🎤 Practice Speaking to Hit Daily Goal';
              actionType = 'speaking';
            } else {
              nextStepText.textContent = '⚡ Play Games Arena for Bonus XP';
              actionType = 'games';
            }

            nextStepBtn.onclick = () => {
              if (sounds?.playBubble) sounds.playBubble();
              if (typeof triggerHaptic === 'function') triggerHaptic('tap');
              if (actionType === 'challenge') switchScreen('fluencyChallenge');
              else if (actionType === 'review' && window.SpeakQuestReviewEngine) window.SpeakQuestReviewEngine.openSheet();
              else if (actionType === 'lesson' && typeof window.openRecommendedCourseModule === 'function') window.openRecommendedCourseModule();
              else if (actionType === 'speaking') switchScreen('practiceSpeaking');
              else switchScreen('gamesArena');
            };
          }

          // Master Blueprint 24-Screen Visual System (clean light surface by default)
          document.documentElement.removeAttribute('data-kids');
          syncProfileIdentityUI();

          // Update Home Daily Goal card live (blueprint baseline 1/2 -> 2/2 when finishing another lesson)
          const doneModsMap = (() => { try { return JSON.parse(localStorage.getItem('sq_course_modules_done') || '{}') || {}; } catch(e) { return {}; } })();
          const extraDone = Math.max(0, Object.values(doneModsMap).filter(Boolean).length - 3);
          const doneTodayCount = Math.min(2, 1 + extraDone);
          const homeDailyFrac = document.getElementById('homeDailyFraction');
          const homeDailySub = document.getElementById('homeDailyGoalSub');
          if (homeDailyFrac) homeDailyFrac.textContent = `${doneTodayCount}/2`;
          if (homeDailySub) homeDailySub.textContent = doneTodayCount >= 2 ? 'Daily goal completed!' : 'Complete 2 lessons today';
          if (goalFillEl) goalFillEl.style.width = `${Math.round((doneTodayCount / 2) * 100)}%`;
          if (goalTitleEl) goalTitleEl.textContent = goalTitles[goalKey] || 'Speak confidently in 3 months';

          // Home Goal Target -> Screen 21 My Plan | Home Daily Goal -> Screen 19 Daily Streak
          const homeGoalCardEl = document.getElementById('speakquestGoalCard');
          const homeGoalTargetBtn = document.getElementById('homeGoalTargetBtn');
          const homeDailyCardEl = document.getElementById('homeDailyGoalCard');
          if (homeGoalCardEl) homeGoalCardEl.onclick = () => switchScreen('myPlan');
          if (homeGoalTargetBtn) homeGoalTargetBtn.onclick = (e) => { e.stopPropagation(); switchScreen('myPlan'); };
          if (homeDailyCardEl) homeDailyCardEl.onclick = () => switchScreen('dailyStreak');

          const curGemsTop = parseInt(localStorage.getItem('sq_user_gems') || '45', 10);
          const headerKidsGemCount = document.getElementById('headerKidsGemCount');
          if (headerKidsGemCount) headerKidsGemCount.textContent = String(curGemsTop);
          const heroInlineGems = document.getElementById('heroInlineGemsCount');
          if (heroInlineGems) heroInlineGems.textContent = String(curGemsTop);

          // Update screen titles cleanly
          const vocabHeaderTitle = document.querySelector('#vocabBuilderScreen .engine-header-title');
          if (vocabHeaderTitle) vocabHeaderTitle.textContent = 'Build Vocabulary';
          const coursesHeaderTitle = document.querySelector('#learnCoursesScreen .learn-header-title');
          if (coursesHeaderTitle) coursesHeaderTitle.textContent = 'Learn';
          const coursesEyebrow = document.querySelector('#coursesHeroSummary .sq-chs-eyebrow');
          if (coursesEyebrow) coursesEyebrow.textContent = 'CURRICULUM PROGRESS';
          const kidsDailyPill = document.getElementById('kidsCardDailyPill');
          if (kidsDailyPill) {
            let doneModCount = 0;
            try {
              const modsObj = JSON.parse(localStorage.getItem('sq_course_modules_done') || '{}') || {};
              doneModCount = Object.keys(modsObj).filter(k => modsObj[k]).length;
            } catch (e) {}
            kidsDailyPill.textContent = doneModCount > 0 ? `Lvl ${Math.min(40, doneModCount + 1)} ⭐` : '40 Lvls ⭐';
          }
          const kidsListenPill = document.getElementById('kidsCardListenPill');
          if (kidsListenPill) {
            try {
              const lMap = JSON.parse(localStorage.getItem('sq_listen_clips_done') || '{}') || {};
              const lCnt = Object.values(lMap).filter(Boolean).length;
              kidsListenPill.textContent = `${lCnt}/20 🎧`;
            } catch (e) {}
          }

          // Sync Home Hero Zippy visual with live equipped Closet gear
          try {
            const curGear = JSON.parse(localStorage.getItem('sq_zippy_gear') || '{}') || {};
            const hasCustomGear = (curGear.hat && curGear.hat !== 'none' && curGear.hat !== 'wizard') ||
              (curGear.glasses && curGear.glasses !== 'none') ||
              (curGear.cape && curGear.cape !== 'none');
            const heroOwlWrap = document.getElementById('kidsHeroOwlBtn');
            const heroBubble = document.querySelector('#kidsHeroZippyStage .sq-kids-speech-bubble');
            const heroDressPill = document.getElementById('kidsHeroDressBtn');
            if (heroOwlWrap) {
              if (!hasCustomGear) {
                heroOwlWrap.innerHTML = '<img decoding="async" src="assets/speakquest/s_bubble_logo.png" alt="SpeakQuest">';
                if (heroBubble) heroBubble.textContent = 'Ready to play & speak?';
                if (heroDressPill) heroDressPill.textContent = '👕 Closet';
              } else if (typeof window.renderZippyTo === 'function') {
                window.renderZippyTo('kidsHeroOwlBtn', 'excited', 92);
                const outfitLabel = curGear.hat === 'space' ? 'Space Commander Zippy!'
                  : (curGear.hat === 'crown' ? 'Royal King Zippy!'
                  : (curGear.hat === 'party' ? 'Party Time Zippy!'
                  : (curGear.glasses ? 'Cool Shades Zippy!' : 'Super Hero Zippy!')));
                if (heroBubble) heroBubble.textContent = outfitLabel;
                if (heroDressPill) heroDressPill.textContent = '👕 Change Outfit';
              }
            }
          } catch (e) {}

          // Playroom & Learning Games Bottom Banner unified copy
          const gBannerIcon = document.getElementById('gamesBannerBadgeIcon');
          const gBannerPill = document.getElementById('gamesBannerPill');
          const gBannerTitle = document.getElementById('gamesBannerTitle');
          const gBannerDesc = document.getElementById('gamesBannerDesc');
          if (gBannerIcon) gBannerIcon.textContent = '🎈';
          if (gBannerPill) gBannerPill.textContent = '🎈 PLAYROOM & ARCADE • 8 GAMES';
          if (gBannerTitle) gBannerTitle.textContent = 'Playroom & Learning Games';
          if (gBannerDesc) gBannerDesc.textContent = '8 playful speech & word games';

          // Sync Kids Hero Backdrops (Castle Sky / Space Galaxy / Dino Jungle)
          const heroStage = document.getElementById('kidsHeroZippyStage');
          const heroBackdropBadge = document.getElementById('kidsHeroBackdropBadge');
          const heroBackdropsBtn = document.getElementById('kidsHeroBackdropsBtn');
          const activeBackdropId = localStorage.getItem('sq_kids_backdrop') || 'castle';
          const backdropList = (window.SpeakQuestContentData && window.SpeakQuestContentData.KIDS_HERO_BACKDROPS) || [];
          const activeBdObj = backdropList.find(b => b.id === activeBackdropId) || { id: 'castle', icon: '🏰', name: 'Castle Sky' };
          if (heroStage) heroStage.setAttribute('data-kids-backdrop', activeBdObj.id);
          if (heroBackdropBadge) heroBackdropBadge.textContent = `${activeBdObj.icon} ${activeBdObj.name}`;

          // Daily 3-Step Quest Strip (#homeDailyQuestStrip) & Hero Zippy Cheer helper
          if (!window.markDailyQuestStep) {
            window.markDailyQuestStep = function(stepName) {
              try {
                const todayStr = new Date().toISOString().slice(0, 10);
                let data = JSON.parse(localStorage.getItem('sq_daily_quest_steps') || '{}') || {};
                if (data.date !== todayStr) data = { date: todayStr, listen: false, play: false, speak: false };
                if (stepName) data[stepName] = true;
                localStorage.setItem('sq_daily_quest_steps', JSON.stringify(data));
                if (typeof window.syncHomeGoalAndStreak === 'function') window.syncHomeGoalAndStreak();
              } catch (e) {}
            };
          }
          if (!window.triggerZippyCheer) {
            window.triggerZippyCheer = function() {
              const owlWrap = document.getElementById('kidsHeroOwlBtn');
              if (!owlWrap) return;
              owlWrap.classList.remove('sq-zippy-cheer');
              void owlWrap.offsetWidth;
              owlWrap.classList.add('sq-zippy-cheer');
              setTimeout(() => owlWrap.classList.remove('sq-zippy-cheer'), 900);
            };
          }
          try {
            const todayDqStr = new Date().toISOString().slice(0, 10);
            let dq = JSON.parse(localStorage.getItem('sq_daily_quest_steps') || '{}') || {};
            if (dq.date !== todayDqStr) dq = { date: todayDqStr, listen: false, play: false, speak: false };
            const dqMap = [
              { id: 'dqStepListen', ok: !!dq.listen, go: () => switchScreen('listenLearn') },
              { id: 'dqStepPlay', ok: !!dq.play, go: () => { if (typeof window.openBubblePopGameMode === 'function') window.openBubblePopGameMode(); else switchScreen('gamesArena'); } },
              { id: 'dqStepSpeak', ok: !!dq.speak, go: () => switchScreen('practiceSpeaking') }
            ];
            dqMap.forEach(item => {
              const btn = document.getElementById(item.id);
              if (btn) {
                btn.classList.toggle('done', item.ok);
                btn.onclick = (e) => {
                  if (e) e.stopPropagation();
                  if (sounds?.playPop) sounds.playPop();
                  item.go();
                };
              }
            });
          } catch (e) {}

          // Sync Zippy Closet, 3-Star Daily Chest & Mystery Egg Card (#homeKidsClosetEggCard)
          if (typeof window.renderZippyTo === 'function') {
            window.renderZippyTo('homeClosetZippyMount', 'excited', 44);
          }
          const eggCountTxt = document.getElementById('homeEggCountTxt');
          const buddyCountChip = document.getElementById('homeBuddyCountChip');
          const chestPill = document.getElementById('homeDailyChestPill');
          const dressBtn = document.getElementById('homeDressZippyBtn');
          const stickersBtn = document.getElementById('homeStickersBtn');
          const eggCardEl = document.getElementById('homeKidsClosetEggCard');
          const heroDressBtn = document.getElementById('kidsHeroDressBtn');
          const heroOwlBtn = document.getElementById('kidsHeroOwlBtn');
          const headerGemPill = document.getElementById('headerKidsGemPill');
          try {
            const eggProg = parseInt(localStorage.getItem('sq_egg_progress') || '0', 10);
            const hatched = JSON.parse(localStorage.getItem('sq_kids_stickers') || '[]') || [];
            const buddies = (window.SpeakQuestContentData && window.SpeakQuestContentData.KIDS_STICKER_BUDDIES) || [];
            if (eggCountTxt) eggCountTxt.textContent = `${eggProg}/3`;
            if (buddyCountChip) buddyCountChip.textContent = `${hatched.length}/${buddies.length || 12}`;
            document.querySelectorAll('#homeStickerMiniStrip img[data-buddy-id]').forEach(im => {
              const isUnl = hatched.includes(im.dataset.buddyId);
              im.classList.toggle('locked', !isUnl);
              im.classList.toggle('hatched', isUnl);
            });
            if (chestPill) {
              const todayStr = new Date().toISOString().slice(0, 10);
              const isToday = localStorage.getItem('sq_daily_chest_date') === todayStr;
              const starsNow = isToday ? Math.min(3, parseInt(localStorage.getItem('sq_daily_chest_stars') || '0', 10)) : 0;
              const chestClaimed = isToday && localStorage.getItem('sq_daily_chest_claimed') === 'true';
              chestPill.classList.toggle('ready', starsNow >= 3 && !chestClaimed);
              chestPill.classList.toggle('claimed', chestClaimed);
              chestPill.innerHTML = chestClaimed
                ? '✓ Chest Claimed!'
                : (starsNow >= 3 ? '🎁 Open Chest +25💎' : `⭐ <span id="homeChestStarsTxt">${starsNow}/3</span> Chest 🧰`);
              chestPill.onclick = (e) => {
                if (e) e.stopPropagation();
                if (chestClaimed) {
                  if (sounds?.playPop) sounds.playPop();
                  if (typeof showToast === 'function') showToast('Today’s 3-Star Chest already opened! Come back tomorrow!', '🧰');
                  return;
                }
                if (starsNow < 3) {
                  if (sounds?.playPop) sounds.playPop();
                  if (typeof showToast === 'function') showToast(`Finish ${3 - starsNow} more quest${3 - starsNow > 1 ? 's' : ''} or game${3 - starsNow > 1 ? 's' : ''} to open your +25 💎 Chest!`, '⭐');
                  return;
                }
                localStorage.setItem('sq_daily_chest_claimed', 'true');
                const gNew = parseInt(localStorage.getItem('sq_user_gems') || '45', 10) + 25;
                localStorage.setItem('sq_user_gems', String(gNew));
                if (window.appState) window.appState.gems = gNew;
                if (sounds?.playChestOpen) sounds.playChestOpen();
                if (typeof showToast === 'function') showToast('🧰 3-Star Treasure Chest Opened! +25 💎 Gems!', '💎');
                syncHomeGoalAndStreak();
              };
            }
          } catch (e) {}

          if (!window.openKidsBackdropsSheet) {
            window.openKidsBackdropsSheet = function() {
              const list = (window.SpeakQuestContentData && window.SpeakQuestContentData.KIDS_HERO_BACKDROPS) || [];
              let ownedBd = ['castle'];
              try {
                ownedBd = JSON.parse(localStorage.getItem('sq_kids_backdrops_owned') || '["castle"]') || ['castle'];
              } catch (e) {}
              const curBd = localStorage.getItem('sq_kids_backdrop') || 'castle';
              const gNow = parseInt(localStorage.getItem('sq_user_gems') || '45', 10);
              const renderBd = () => {
                const html = `
                  <div class="sq-closet-sheet-stage" style="margin-bottom:10px;">
                    <div class="sq-closet-ribbon"><span>🎨 Hero Backdrops</span></div>
                    <p style="color:#EDE9FE; font-size:0.8rem; text-align:center; margin:6px 0 0;">Pick a magical sky behind Zippy on your Home screen!</p>
                    <div class="sq-closet-gem-pill">💎 ${parseInt(localStorage.getItem('sq_user_gems') || String(gNow), 10)} Gems</div>
                  </div>
                  <div class="sq-closet-grid">
                    ${list.map(b => {
                      const isUnl = b.cost === 0 || ownedBd.includes(b.id);
                      const isEq = (localStorage.getItem('sq_kids_backdrop') || 'castle') === b.id;
                      return `
                        <button type="button" class="sq-closet-item-btn ${isEq ? 'equipped' : ''}" data-bd-id="${b.id}">
                          <span class="sq-cl-icon">${b.icon}</span>
                          <span class="sq-cl-name">${b.name}</span>
                          <span class="sq-cl-price">${isEq ? '✓ Active' : (isUnl ? 'Equip Free' : `${b.cost} 💎`)}</span>
                        </button>
                      `;
                    }).join('')}
                  </div>
                `;
                if (typeof window.openSqSheet === 'function') {
                  window.openSqSheet('🎨 Zippy’s Hero Backdrops', html);
                  document.querySelectorAll('#sqSheetBody [data-bd-id]').forEach(btn => {
                    btn.onclick = () => {
                      const b = list.find(x => x.id === btn.dataset.bdId);
                      if (!b) return;
                      let remGems = parseInt(localStorage.getItem('sq_user_gems') || '45', 10);
                      const isUnl = b.cost === 0 || ownedBd.includes(b.id);
                      if (!isUnl) {
                        if (remGems < b.cost) {
                          if (sounds?.playWrong) sounds.playWrong();
                          if (typeof showToast === 'function') showToast(`Need ${b.cost} 💎! Open Daily Chest or Playroom to earn Gems!`, '💎');
                          return;
                        }
                        remGems -= b.cost;
                        ownedBd.push(b.id);
                        localStorage.setItem('sq_user_gems', String(remGems));
                        localStorage.setItem('sq_kids_backdrops_owned', JSON.stringify(ownedBd));
                        if (sounds?.playGemSpend) sounds.playGemSpend();
                      }
                      localStorage.setItem('sq_kids_backdrop', b.id);
                      if (sounds?.playSuccessChime) sounds.playSuccessChime();
                      renderBd();
                      syncHomeGoalAndStreak();
                    };
                  });
                }
              };
              renderBd();
            };
          }

          if (!window.openKidsEggHatchCeremony) {
            window.closeKidsEggHatchCeremony = function() {
              const ov = document.getElementById('kidsEggHatchOverlay');
              if (ov) ov.classList.remove('active');
            };
            window.openKidsEggHatchCeremony = function(buddyId) {
              const ov = document.getElementById('kidsEggHatchOverlay');
              const buddies = (window.SpeakQuestContentData && window.SpeakQuestContentData.KIDS_STICKER_BUDDIES) || [];
              const lines = (window.SpeakQuestContentData && window.SpeakQuestContentData.KIDS_BUDDY_LINES) || {};
              let hatched = [];
              try { hatched = JSON.parse(localStorage.getItem('sq_kids_stickers') || '[]') || []; } catch (e) {}
              const targetBuddy = buddies.find(b => b.id === buddyId) || buddies.find(b => hatched.includes(b.id)) || buddies[0];
              if (!ov || !targetBuddy) return;

              let taps = 0;
              const tapCountEl = document.getElementById('hatchTapCount');
              const bannerEl = document.getElementById('hatchPromptBanner');
              const leftBadge = document.getElementById('hatchLeftBadge');
              const rightBadge = document.getElementById('hatchRightBadge');
              const ribbonEl = document.getElementById('hatchUnlockedRibbon');
              const mainImg = document.getElementById('hatchMainVisualImg');
              const gemEl = document.getElementById('hatchGemBadge');
              const eggBtn = document.getElementById('hatchEggTapBtn');
              const treeRow = document.getElementById('hatchTreehouseRow');
              const closeBtn = document.getElementById('hatchCloseBtn');
              const saveBtn = document.getElementById('hatchSaveCloseBtn');

              const updateGemsBadge = () => {
                if (gemEl) gemEl.textContent = `💎 ${parseInt(localStorage.getItem('sq_user_gems') || '45', 10)}`;
              };
              const drawTreehouse = () => {
                if (!treeRow) return;
                const showList = buddies.slice(0, 4);
                treeRow.innerHTML = showList.map((b, idx) => {
                  const unl = hatched.includes(b.id);
                  const isCur = b.id === targetBuddy.id && taps >= 3;
                  return `
                    <button type="button" class="sq-treehouse-buddy ${unl ? 'unlocked' : 'locked'} ${isCur ? 'fresh' : ''}" data-th-buddy="${b.id}">
                      ${isCur ? '<span class="sq-th-new-tag">NEW!</span>' : ''}
                      ${unl && b.img ? `<img src="${b.img}" alt="${b.name}">` : `<span class="sq-th-em">${unl ? b.icon : `Egg #${idx + 1}`}</span>`}
                      <span class="sq-th-badge">${unl ? '🔊' : '🔒'}</span>
                    </button>
                  `;
                }).join('');
                treeRow.querySelectorAll('[data-th-buddy]').forEach(btn => {
                  btn.onclick = () => {
                    const b = buddies.find(x => x.id === btn.dataset.thBuddy);
                    if (!b) return;
                    if (!hatched.includes(b.id)) {
                      if (sounds?.playWrong) sounds.playWrong();
                      if (typeof showToast === 'function') showToast(`Finish 3 quests/games to hatch ${b.name}!`, '🥚');
                      return;
                    }
                    btn.classList.remove('pop');
                    void btn.offsetWidth;
                    btn.classList.add('pop');
                    if (sounds?.playBubble) sounds.playBubble();
                    const phrase = lines[b.id] || `Hi! I am ${b.name}! Let us speak English!`;
                    speakTextClean(phrase, 0.96, 1.12);
                    if (typeof showToast === 'function') showToast(`${b.icon} ${b.name}: "${phrase}"`, b.icon);
                  };
                });
              };

              if (tapCountEl) tapCountEl.textContent = '0';
              if (bannerEl) bannerEl.textContent = 'TAP THE EGG TO CRACK! ✨';
              if (leftBadge) {
                leftBadge.style.display = 'none';
                leftBadge.textContent = `${targetBuddy.icon} ${targetBuddy.name}!`;
              }
              if (rightBadge) rightBadge.style.display = 'none';
              if (ribbonEl) ribbonEl.style.display = 'none';
              const arenaBox = document.querySelector('#kidsEggHatchOverlay .sq-hatch-arena');
              if (arenaBox) arenaBox.setAttribute('data-buddy-theme', targetBuddy.id);
              if (mainImg) {
                mainImg.src = 'assets/speakquest/s_bubble_logo.png';
                mainImg.classList.remove('cracked-pop');
              }
              if (saveBtn) saveBtn.textContent = `${targetBuddy.icon} High-Five & Save Buddy! ➔`;
              updateGemsBadge();
              drawTreehouse();
              ov.classList.add('active');

              const doCrack = () => {
                if (taps >= 3) {
                  const p = lines[targetBuddy.id] || `Yay! ${targetBuddy.name} is ready to play!`;
                  speakTextClean(p, 0.96, 1.12);
                  return;
                }
                taps++;
                if (tapCountEl) tapCountEl.textContent = String(taps);
                if (eggBtn) {
                  eggBtn.classList.remove('shaking');
                  void eggBtn.offsetWidth;
                  eggBtn.classList.add('shaking');
                }
                if (sounds?.playEggCrack) sounds.playEggCrack(taps);
                else if (sounds?.playBubble) sounds.playBubble();
                if (taps < 3) {
                  if (bannerEl) bannerEl.textContent = taps === 1 ? 'CRACK! TAP AGAIN! 💥' : 'ALMOST OPEN! ONE MORE TAP! ✨';
                  return;
                }
                // Hatched at 3 taps!
                if (!hatched.includes(targetBuddy.id)) {
                  hatched.push(targetBuddy.id);
                  localStorage.setItem('sq_kids_stickers', JSON.stringify(hatched));
                }
                const gPlus = parseInt(localStorage.getItem('sq_user_gems') || '45', 10) + 15;
                localStorage.setItem('sq_user_gems', String(gPlus));
                updateGemsBadge();
                if (bannerEl) bannerEl.textContent = `🎉 ${targetBuddy.name.toUpperCase()} HATCHED!`;
                if (leftBadge) leftBadge.style.display = 'inline-block';
                if (rightBadge) rightBadge.style.display = 'inline-block';
                if (ribbonEl) {
                  ribbonEl.style.display = 'inline-block';
                  ribbonEl.textContent = `${targetBuddy.icon} ${targetBuddy.name} Unlocked! (${hatched.length}/${buddies.length || 12} Buddies)`;
                }
                if (mainImg) {
                  mainImg.src = targetBuddy.img || 'assets/speakquest/s_bubble_logo.png';
                  mainImg.classList.add('cracked-pop');
                }
                if (sounds?.playRoarFanfare) sounds.playRoarFanfare();
                else if (sounds?.playSuccessChime) sounds.playSuccessChime();
                if (typeof window.triggerZippyCheer === 'function') window.triggerZippyCheer();
                speakTextClean(lines[targetBuddy.id] || `${targetBuddy.name} unlocked! Yay!`, 0.96, 1.12);
                drawTreehouse();
                syncHomeGoalAndStreak();
              };

              if (eggBtn) eggBtn.onclick = doCrack;
              if (closeBtn) closeBtn.onclick = window.closeKidsEggHatchCeremony;
              if (saveBtn) saveBtn.onclick = () => {
                if (taps < 3) { taps = 2; doCrack(); }
                else { window.closeKidsEggHatchCeremony(); }
              };
            };
          }

          if (!window.openZippyClosetSheet) {
            window.openZippyClosetSheet = function(tab = 'closet') {
              const items = (window.SpeakQuestContentData && window.SpeakQuestContentData.ZIPPY_CLOSET_ITEMS) || [];
              const buddies = (window.SpeakQuestContentData && window.SpeakQuestContentData.KIDS_STICKER_BUDDIES) || [];
              let owned = [];
              let hatched = [];
              let gear = {};
              try {
                owned = JSON.parse(localStorage.getItem('sq_zippy_owned') || '["shades","wizard"]') || ['shades', 'wizard'];
                hatched = JSON.parse(localStorage.getItem('sq_kids_stickers') || '[]') || [];
                gear = JSON.parse(localStorage.getItem('sq_zippy_gear') || '{}') || {};
              } catch (e) {}
              const curGems = parseInt(localStorage.getItem('sq_user_gems') || '45', 10);
              const renderSheetContent = () => {
                const zippyTitle = gear.hat === 'space'
                  ? 'Space Commander Zippy!'
                  : (gear.glasses === 'shades' ? 'Cool Shades Zippy!' : (gear.cape === 'star' ? 'Star Hero Zippy!' : 'Super Wizard Zippy!'));
                const useHdSpotlight = (!gear.hat || gear.hat === 'wizard' || gear.hat === 'none') && (!gear.glasses || gear.glasses === 'none') && (!gear.cape || gear.cape === 'none');
                const bodyHtml = `
                  <div class="sq-closet-sheet-stage">
                    <div class="sq-closet-ribbon"><span>${zippyTitle}</span></div>
                    <div id="sheetZippyStageMount">${useHdSpotlight ? '<img class="sq-closet-hd-owl" src="assets/speakquest/s_bubble_logo.png" alt="SpeakQuest">' : ''}</div>
                    <div class="sq-closet-gem-pill">💎 ${parseInt(localStorage.getItem('sq_user_gems') || String(curGems), 10)} Gems</div>
                  </div>
                  <h4 style="margin:10px 0 6px; font-weight:900; color:var(--text-primary);">👕 Zippy’s Dress-Up Gear</h4>
                  <div class="sq-closet-grid">
                    ${items.map(it => {
                      const isOwned = it.cost === 0 || owned.includes(it.id);
                      const isEq = gear[it.slot] === it.val;
                      return `
                        <button type="button" class="sq-closet-item-btn ${isEq ? 'equipped' : ''}" data-gear-id="${it.id}">
                          <span class="sq-cl-icon">${it.icon}</span>
                          <span class="sq-cl-name">${it.name}</span>
                          <span class="sq-cl-price">${isEq ? '✓ Equipped' : (isOwned ? 'Equip Free' : `${it.cost} 💎`)}</span>
                        </button>
                      `;
                    }).join('')}
                  </div>
                  <h4 style="margin:14px 0 6px; font-weight:900; color:var(--text-primary);">🌳 Buddy Treehouse (${hatched.length}/${buddies.length} Hatched — Tap to Hear!)</h4>
                  <p style="font-size:0.75rem; color:#64748B; margin:0 0 8px;">Finish 3 quests or games to crack open a Buddy Egg! Tap hatched buddies to hear them talk.</p>
                  <div class="sq-sticker-album-grid">
                    ${buddies.map((b, i) => {
                      const unl = hatched.includes(b.id);
                      return `
                        <button type="button" class="sq-sticker-tile ${unl ? 'unlocked' : ''}" data-album-buddy="${b.id}">
                          ${unl && b.img ? `<img class="sq-stk-img" src="${b.img}" alt="${b.name}">` : `<span class="sq-stk-em">${unl ? b.icon : '🔒'}</span>`}
                          <span class="sq-stk-nm">${unl ? `${b.name} 🔊` : `Egg #${i + 1}`}</span>
                        </button>
                      `;
                    }).join('')}
                  </div>
                `;
                if (typeof window.openSqSheet === 'function') {
                  window.openSqSheet(tab === 'stickers' ? '🥚 Mystery Eggs & Treehouse' : '👕 Zippy’s Closet & Treehouse', bodyHtml);
                  if (!useHdSpotlight && typeof window.renderZippyTo === 'function') window.renderZippyTo('sheetZippyStageMount', 'excited', 76);
                  document.querySelectorAll('#sqSheetBody [data-album-buddy]').forEach(tile => {
                    tile.onclick = () => {
                      const bId = tile.dataset.albumBuddy;
                      const b = buddies.find(x => x.id === bId);
                      if (!b) return;
                      if (!hatched.includes(bId)) {
                        if (typeof window.openKidsEggHatchCeremony === 'function') {
                          window.closeSqSheet();
                          window.openKidsEggHatchCeremony(bId);
                        }
                        return;
                      }
                      const lines = (window.SpeakQuestContentData && window.SpeakQuestContentData.KIDS_BUDDY_LINES) || {};
                      const line = lines[bId] || `Hi! I am ${b.name}!`;
                      if (sounds?.playBubble) sounds.playBubble();
                      speakTextClean(line, 0.96, 1.12);
                      if (typeof showToast === 'function') showToast(`${b.icon} ${b.name}: "${line}"`, b.icon);
                    };
                  });
                  document.querySelectorAll('#sqSheetBody [data-gear-id]').forEach(btn => {
                    btn.onclick = () => {
                      const it = items.find(x => x.id === btn.dataset.gearId);
                      if (!it) return;
                      let nowGems = parseInt(localStorage.getItem('sq_user_gems') || '45', 10);
                      const isOwned = it.cost === 0 || owned.includes(it.id);
                      if (!isOwned) {
                        if (nowGems < it.cost) {
                          if (sounds?.playWrong) sounds.playWrong();
                          if (typeof showToast === 'function') showToast(`Need ${it.cost} 💎! Play games or open Mystery Crate to earn Gems!`, '💎');
                          return;
                        }
                        nowGems -= it.cost;
                        owned.push(it.id);
                        localStorage.setItem('sq_user_gems', String(nowGems));
                        localStorage.setItem('sq_zippy_owned', JSON.stringify(owned));
                        if (window.appState) window.appState.gems = nowGems;
                        if (sounds?.playGemSpend) sounds.playGemSpend();
                      }
                      gear[it.slot] = gear[it.slot] === it.val ? 'none' : it.val;
                      localStorage.setItem('sq_zippy_gear', JSON.stringify(gear));
                      if (sounds?.playSuccessChime) sounds.playSuccessChime();
                      renderSheetContent();
                      syncHomeGoalAndStreak();
                    };
                  });
                }
              };
              renderSheetContent();
            };
          }
          if (dressBtn) dressBtn.onclick = () => window.openZippyClosetSheet('closet');
          if (stickersBtn) stickersBtn.onclick = (e) => { if (e) e.stopPropagation(); window.openZippyClosetSheet('stickers'); };
          if (eggCardEl) eggCardEl.onclick = () => window.openZippyClosetSheet('stickers');
          if (heroDressBtn) heroDressBtn.onclick = (e) => { if (e) e.stopPropagation(); window.openZippyClosetSheet('closet'); };
          if (heroOwlBtn) heroOwlBtn.onclick = () => {
            if (sounds?.playZippyGiggle) sounds.playZippyGiggle();
            if (typeof window.triggerZippyCheer === 'function') window.triggerZippyCheer();
            window.openZippyClosetSheet('closet');
          };
          if (headerGemPill) headerGemPill.onclick = () => window.openZippyClosetSheet('closet');
          if (heroBackdropsBtn) heroBackdropsBtn.onclick = (e) => { if (e) e.stopPropagation(); window.openKidsBackdropsSheet(); };
          if (heroBackdropBadge) heroBackdropBadge.onclick = (e) => { if (e) e.stopPropagation(); window.openKidsBackdropsSheet(); };

          // Sync Daily Mystery Crate & 2x XP Status
          const crateCard = document.getElementById('homeMysteryCrateCard');
          const cratePill = document.getElementById('mysteryCrateStatusPill');
          const crateSub = document.getElementById('mysteryCrateSubText');
          const crateBtn = document.getElementById('mysteryCrateOpenBtn');
          if (typeof window.renderZippyTo === 'function') {
            window.renderZippyTo('mysteryCrateZippy', xp >= 50 ? 'excited' : 'happy', 46);
          }
          const todayKey = new Date().toISOString().slice(0, 10);
          const crateOpenedToday = localStorage.getItem('sq_mystery_crate_date') === todayKey;
          const boostActiveNow = parseInt(localStorage.getItem('sq_2x_xp_until') || '0', 10) > Date.now();
          if (cratePill) {
            cratePill.textContent = boostActiveNow
              ? '⚡ 2× XP'
              : (crateOpenedToday ? '✓ Claimed' : 'Ready');
          }
          if (crateBtn) {
            if (!crateBtn.classList.contains('sq-bonus-jewel-pill')) {
              crateBtn.textContent = crateOpenedToday ? '✓ Claimed' : '🎁 Open';
            }
            crateBtn.classList.toggle('claimed', crateOpenedToday);
            crateBtn.onclick = () => {
              const curDay = new Date().toISOString().slice(0, 10);
              if (localStorage.getItem('sq_mystery_crate_date') === curDay) {
                if (sounds?.playPop) sounds.playPop();
                if (typeof showToast === 'function') showToast('Today’s Mystery Crate already opened! Come back tomorrow.', '🎁');
                return;
              }
              localStorage.setItem('sq_mystery_crate_date', curDay);
              const roll = (streak + xp) % 3;
              let rewardLabel = '';
              if (roll === 0) {
                const newGems = parseInt(localStorage.getItem('sq_user_gems') || '45', 10) + 20;
                localStorage.setItem('sq_user_gems', String(newGems));
                if (window.appState) window.appState.gems = newGems;
                rewardLabel = '💎 +20 Bonus Gems added to your wallet!';
              } else if (roll === 1) {
                if (window.appState) window.appState.streakFreezes = (window.appState.streakFreezes || 1) + 1;
                localStorage.setItem('sq_streak_freezes', String((parseInt(localStorage.getItem('sq_streak_freezes') || '1', 10) + 1)));
                rewardLabel = '❄️ +1 Streak Freeze Shield added!';
              } else {
                localStorage.setItem('sq_2x_xp_until', String(Date.now() + 10 * 60 * 1000));
                rewardLabel = '⚡ 2× XP Happy Hour unlocked for 10 mins!';
              }
              if (crateSub) crateSub.textContent = `Today's Loot: ${rewardLabel}`;
              if (typeof window.renderZippyTo === 'function') window.renderZippyTo('mysteryCrateZippy', 'excited', 46);
              if (crateCard) crateCard.classList.add('opened');
              if (sounds?.playChestOpen) sounds.playChestOpen();
              if (typeof triggerConfetti === 'function') triggerConfetti();
              if (typeof showToast === 'function') showToast(`🎁 Mystery Crate: ${rewardLabel}`, '🎁');
              syncHomeGoalAndStreak();
            };
          }

          // Sync Real-Life Speaking Passport (#fluencyPassportGrid)
          const passportGrid = document.getElementById('fluencyPassportGrid');
          const passportCountEl = document.getElementById('passportStampCounter');
          if (passportGrid) {
            const readSafeMap = (k) => { try { return JSON.parse(localStorage.getItem(k) || '{}') || {}; } catch (e) { return {}; } };
            const listenDone = readSafeMap('sq_listen_clips_done');
            const lessonsDone = readSafeMap('sq_lessons_done');
            const speakDone = readSafeMap('sq_speaking_done');
            const vocabDone = readSafeMap('sq_vocab_mastered');
            const anyKeyPrefix = (obj, pref) => Object.keys(obj).some(k => obj[k] && k.startsWith(pref));
            const stamps = [
              { icon: '🚉', name: 'Transit Pro', unlocked: anyKeyPrefix(listenDone, 'll_ann_') || anyKeyPrefix(lessonsDone, 'tr_') },
              { icon: '📞', name: 'Call Ninja', unlocked: anyKeyPrefix(listenDone, 'll_call_') || anyKeyPrefix(speakDone, 'sp_') },
              { icon: '🏦', name: 'Bank & UPI', unlocked: anyKeyPrefix(listenDone, 'll_ivr_') || anyKeyPrefix(lessonsDone, 'wk_') },
              { icon: '📖', name: 'Story Ear', unlocked: anyKeyPrefix(listenDone, 'll_st_') },
              { icon: '🆘', name: 'Game Boss', unlocked: localStorage.getItem('sq_survival_cleared') === 'true' || xp >= 100 },
              { icon: '🗣️', name: 'Word Builder', unlocked: Object.values(vocabDone).some(Boolean) || Object.values(lessonsDone).some(Boolean) }
            ];
            const earnedCount = stamps.filter(s => s.unlocked).length;
            if (passportCountEl) passportCountEl.textContent = `${earnedCount} / ${stamps.length} Stamps`;
            passportGrid.innerHTML = stamps.map(st => `
              <div class="sq-passport-stamp ${st.unlocked ? 'earned' : ''}">
                <span class="sq-stamp-icon">${st.icon}</span>
                <span class="sq-stamp-name">${st.name}</span>
                <span class="sq-stamp-state">${st.unlocked ? '✓ Stamped' : '🔒 Locked'}</span>
              </div>
            `).join('');
          }
        }
        window.syncHomeGoalAndStreak = syncHomeGoalAndStreak;
        syncHomeGoalAndStreak();

        function applySpeakQuestTheme(theme) {
          const mode = theme === 'dark' ? 'dark' : 'light';
          document.documentElement.setAttribute('data-theme', mode);
          try { localStorage.setItem('sq_theme', mode); } catch (e) {}
          if (window.appState) { window.appState.theme = mode; }
          if (window.SpeakQuestNative) {
            try { window.SpeakQuestNative.postMessage(JSON.stringify({ action: 'setTheme', theme: mode })); } catch (e) {}
          }
        }
        window.applySpeakQuestTheme = applySpeakQuestTheme;
        // One-time cleanup so phones upgrading from legacy dark builds default cleanly to #FFFFFF Light UI
        try {
          if (!localStorage.getItem('sq_theme_migrated_v90')) {
            localStorage.setItem('sq_theme_migrated_v90', '1');
            if (localStorage.getItem('sq_theme') === 'dark') localStorage.setItem('sq_theme', 'light');
            if (window.appState && window.appState.theme === 'dark') {
              window.appState.theme = 'light';
              if (typeof saveState === 'function') saveState(window.appState);
            }
          }
        } catch (e) {}
        applySpeakQuestTheme(localStorage.getItem('sq_theme') || 'light');

        // Wire Streak Modal Quest 2 Claim Button cleanly
        const claimQ2Btn = document.getElementById('claimQuest2Btn');
        if (claimQ2Btn) {
          if (localStorage.getItem('sq_quest2_claimed') === 'true') {
            claimQ2Btn.innerHTML = '<span>✓ Claimed</span>';
            claimQ2Btn.disabled = true;
          }
          claimQ2Btn.onclick = () => {
            if (localStorage.getItem('sq_quest2_claimed') === 'true') return;
            try {
              localStorage.setItem('sq_quest2_claimed', 'true');
              const curXp = parseInt(localStorage.getItem('sq_user_xp') || '0', 10) + 15;
              const curGems = parseInt(localStorage.getItem('sq_user_gems') || '10', 10) + 10;
              localStorage.setItem('sq_user_xp', String(curXp));
              localStorage.setItem('sq_user_gems', String(curGems));
            } catch (e) {}
            claimQ2Btn.innerHTML = '<span>✓ Claimed</span>';
            claimQ2Btn.disabled = true;
            syncHomeGoalAndStreak();
            if (sounds?.playLevelUp) sounds.playLevelUp();
            if (typeof showToast === 'function') showToast('Quest Reward Claimed (+10 Gems, +15 XP)!', '💎');
          };
        }

        // Bottom Sheet Modal Helpers
        const sheetOverlay = document.getElementById('sqSheetOverlay');
        const sheetTitle = document.getElementById('sqSheetTitle');
        const sheetBody = document.getElementById('sqSheetBody');
        const sheetCloseBtn = document.getElementById('sqSheetCloseBtn');

        function closeSqSheet() {
          if (sheetOverlay) sheetOverlay.classList.remove('active');
          if (sounds && sounds.playPop) sounds.playPop();
        }
        function openSqSheet(titleText, htmlContent) {
          if (typeof window.closeKidsEggHatchCeremony === 'function') window.closeKidsEggHatchCeremony();
          if (sheetTitle) sheetTitle.textContent = titleText;
          if (sheetBody) sheetBody.innerHTML = htmlContent;
          if (sheetOverlay) sheetOverlay.classList.add('active');
          if (sounds && sounds.playBubble) sounds.playBubble();
        }
        window.openSqSheet = openSqSheet;
        window.closeSqSheet = closeSqSheet;
        if (sheetCloseBtn) sheetCloseBtn.onclick = closeSqSheet;
        if (sheetOverlay) {
          sheetOverlay.onclick = (e) => {
            if (e.target === sheetOverlay) closeSqSheet();
          };
        }

        // 1. Edit Profile Sheet (Name, @handle, Bio, Languages, Real Photo Upload, Fluency Level)
        function openEditProfileSheet() {
          const isSignedIn = !!(window.SpeakQuestAuthEngine && window.SpeakQuestAuthEngine.getActiveAccountId());
          if (!isSignedIn && window.SpeakQuestAuthEngine?.openAuthModal) {
            window.SpeakQuestAuthEngine.openAuthModal('signup');
            return;
          }
          const curName = localStorage.getItem('sq_user_name') || 'SpeakQuest Learner';
          const curHandle = localStorage.getItem('sq_user_handle') || (window.SpeakQuestAuthEngine?.getCurrentAccount()?.handle) || '';
          const curBio = localStorage.getItem('sq_user_bio') || 'Practicing spoken English every day on SpeakQuest.';
          const curNative = localStorage.getItem('sq_native_lang') || 'English';
          const curFocus = localStorage.getItem('sq_target_focus') || 'Spoken English';
          const rawSavedAvatar = (localStorage.getItem('sq_user_avatar') || '').trim();
          const curAvatar = (rawSavedAvatar.startsWith('data:image/') || rawSavedAvatar.startsWith('blob:') || rawSavedAvatar.startsWith('http')) ? rawSavedAvatar : '';
          const curLvl = localStorage.getItem('sq_user_level') || 'intermediate';

          openSqSheet('Edit Profile ✏️', `
            <div>
              <label style="font-size: 0.78rem; font-weight: 800; color: #64748B; display: block; margin-bottom: 6px;">Display Name</label>
              <input type="text" class="sq-input-field" id="editProfileNameInput" value="${curName.replace(/"/g, '&quot;')}" maxlength="28" placeholder="Enter your name">
            </div>
            <div>
              <label style="font-size: 0.78rem; font-weight: 800; color: #64748B; display: block; margin-bottom: 6px;">Username (@handle)</label>
              <input type="text" class="sq-input-field" id="editProfileHandleInput" value="${curHandle.replace(/"/g, '&quot;')}" maxlength="20" placeholder="your_handle">
            </div>
            <div>
              <label style="font-size: 0.78rem; font-weight: 800; color: #64748B; display: block; margin-bottom: 6px;">Bio / Learning Motto</label>
              <input type="text" class="sq-input-field" id="editProfileBioInput" value="${curBio.replace(/"/g, '&quot;')}" maxlength="80" placeholder="Why are you learning English?">
            </div>
            <div style="display:grid; grid-template-columns:1fr 1fr; gap:8px;">
              <div>
                <label style="font-size: 0.74rem; font-weight: 800; color: #64748B; display: block; margin-bottom: 4px;">Native Language</label>
                <select id="editProfileNativeLang" class="sq-select-pill" style="width:100%;">
                  ${['Hindi', 'English', 'Spanish', 'French', 'German', 'Arabic', 'Other'].map(l => `<option value="${l}" ${curNative === l ? 'selected' : ''}>${l}</option>`).join('')}
                </select>
              </div>
              <div>
                <label style="font-size: 0.74rem; font-weight: 800; color: #64748B; display: block; margin-bottom: 4px;">Learning Focus</label>
                <select id="editProfileTargetFocus" class="sq-select-pill" style="width:100%;">
                  ${['Spoken English', 'Business English', 'Travel & Daily', 'Exam / IELTS Prep'].map(f => `<option value="${f}" ${curFocus === f ? 'selected' : ''}>${f}</option>`).join('')}
                </select>
              </div>
            </div>
            <div>
              <label style="font-size: 0.78rem; font-weight: 800; color: #64748B; display: block; margin-bottom: 6px;">Profile Photo</label>
              <div style="display:flex; align-items:center; gap:12px;">
                <div class="profile-avatar-frame" style="width:58px; height:58px; flex-shrink:0;">
                  <img id="editProfilePhotoPreviewImg" src="${curAvatar}" alt="Preview" style="display:${curAvatar ? 'block' : 'none'}; width:100%; height:100%; object-fit:cover; border-radius:50%;">
                  <svg class="sq-avatar-placeholder-svg" id="editProfilePhotoPlaceholder" viewBox="0 0 24 24" width="28" height="28" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" style="display:${curAvatar ? 'none' : 'block'};"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path><circle cx="12" cy="7" r="4"></circle></svg>
                </div>
                <div style="display:flex; gap:8px; flex-wrap:wrap; flex:1;">
                  <input type="file" id="editProfilePhotoInput" accept="image/*" style="display:none;">
                  <button type="button" class="sq-master-toggle-btn completed" id="editProfileUploadBtn" style="padding:8px 12px;">📷 Upload Photo</button>
                  <button type="button" class="sq-master-toggle-btn" id="editProfileRemovePhotoBtn" style="padding:8px 12px; display:${curAvatar ? 'inline-flex' : 'none'};">Remove</button>
                </div>
              </div>
            </div>
            <div>
              <label style="font-size: 0.78rem; font-weight: 800; color: #64748B; display: block; margin-bottom: 6px;">Fluency Level</label>
              <div class="sq-level-pills" style="margin-bottom: 4px;">
                <button class="sq-level-btn ${curLvl === 'beginner' ? 'active' : ''}" data-edit-lvl="beginner">🌱 Beginner</button>
                <button class="sq-level-btn ${curLvl === 'intermediate' ? 'active' : ''}" data-edit-lvl="intermediate">🚀 Intermediate</button>
                <button class="sq-level-btn ${curLvl === 'advanced' ? 'active' : ''}" data-edit-lvl="advanced">👑 Advanced</button>
              </div>
            </div>
            <button class="reward-action-btn" id="saveProfileChangesBtn" style="margin-top: 4px; margin-bottom: 0;">Save Changes ✓</button>
          `);

          let pickedAvatar = curAvatar;
          let pickedLvl = curLvl;

          const previewImg = document.getElementById('editProfilePhotoPreviewImg');
          const previewPlaceholder = document.getElementById('editProfilePhotoPlaceholder');
          const removePhotoBtn = document.getElementById('editProfileRemovePhotoBtn');
          const photoInput = document.getElementById('editProfilePhotoInput');
          const updatePhotoPreview = (dataUrl) => {
            pickedAvatar = dataUrl || '';
            if (previewImg) {
              if (pickedAvatar) {
                previewImg.src = pickedAvatar;
                previewImg.style.display = 'block';
              } else {
                previewImg.removeAttribute('src');
                previewImg.style.display = 'none';
              }
            }
            if (previewPlaceholder) previewPlaceholder.style.display = pickedAvatar ? 'none' : 'block';
            if (removePhotoBtn) removePhotoBtn.style.display = pickedAvatar ? 'inline-flex' : 'none';
          };

          document.getElementById('editProfileUploadBtn')?.addEventListener('click', () => {
            photoInput?.click();
          });
          removePhotoBtn?.addEventListener('click', () => {
            updatePhotoPreview('');
            if (photoInput) photoInput.value = '';
            if (sounds?.playPop) sounds.playPop();
          });
          photoInput?.addEventListener('change', (ev) => {
            const file = ev.target?.files?.[0];
            if (!file) return;
            const reader = new FileReader();
            reader.onload = () => {
              const rawData = String(reader.result || '');
              const img = new Image();
              img.onload = () => {
                try {
                  const maxSide = 256;
                  const scale = Math.min(1, maxSide / Math.max(img.width || maxSide, img.height || maxSide));
                  const cw = Math.max(1, Math.round(img.width * scale));
                  const ch = Math.max(1, Math.round(img.height * scale));
                  const canvas = document.createElement('canvas');
                  canvas.width = cw;
                  canvas.height = ch;
                  canvas.getContext('2d').drawImage(img, 0, 0, cw, ch);
                  updatePhotoPreview(canvas.toDataURL('image/jpeg', 0.85));
                } catch (err) {
                  updatePhotoPreview(rawData);
                }
              };
              img.onerror = () => updatePhotoPreview(rawData);
              img.src = rawData;
            };
            reader.readAsDataURL(file);
          });

          sheetBody.querySelectorAll('[data-edit-lvl]').forEach(btn => {
            btn.onclick = () => {
              sheetBody.querySelectorAll('[data-edit-lvl]').forEach(b => b.classList.remove('active'));
              btn.classList.add('active');
              pickedLvl = btn.dataset.editLvl;
              if (sounds?.playPop) sounds.playPop();
            };
          });

          const saveBtn = document.getElementById('saveProfileChangesBtn');
          if (saveBtn) {
            saveBtn.onclick = () => {
              const nameVal = (document.getElementById('editProfileNameInput')?.value || '').trim() || 'SpeakQuest Learner';
              const handleRaw = (document.getElementById('editProfileHandleInput')?.value || '').trim().replace(/^@+/, '').toLowerCase().replace(/[^a-z0-9_]/g, '').slice(0, 20);
              const bioVal = (document.getElementById('editProfileBioInput')?.value || '').trim() || 'Practicing spoken English every day on SpeakQuest.';
              const nativeVal = document.getElementById('editProfileNativeLang')?.value || 'Hindi';
              const focusVal = document.getElementById('editProfileTargetFocus')?.value || 'Spoken English';
              try {
                localStorage.setItem('sq_user_name', nameVal);
                if (handleRaw) localStorage.setItem('sq_user_handle', handleRaw);
                localStorage.setItem('sq_user_bio', bioVal);
                localStorage.setItem('sq_native_lang', nativeVal);
                localStorage.setItem('sq_target_focus', focusVal);
                if (pickedAvatar) {
                  localStorage.setItem('sq_user_avatar', pickedAvatar);
                } else {
                  localStorage.removeItem('sq_user_avatar');
                }
                localStorage.setItem('sq_user_level', pickedLvl);
              } catch (e) {}
              syncProfileIdentityUI();
              if (window.SpeakQuestAuthEngine) {
                window.SpeakQuestAuthEngine.persistActiveVault();
                window.SpeakQuestAuthEngine.refreshProfileUI();
              }
              if (typeof window.refreshMultiLevelLessons === 'function') window.refreshMultiLevelLessons();
              if (typeof window.refreshStep3Courses === 'function') window.refreshStep3Courses();
              if (sounds?.playCorrect) sounds.playCorrect();
              if (typeof showToast === 'function') showToast('Profile updated!', '✨');
              closeSqSheet();
            };
          }
        }

        const profileFrameBtn = document.getElementById('profileAvatarFrameBtn');
        const profileEditBadge = document.getElementById('profileEditTriggerBtn');
        const profileLevelCard = document.getElementById('profileLevelCardTrigger');
        if (profileFrameBtn) profileFrameBtn.onclick = openEditProfileSheet;
        if (profileEditBadge) profileEditBadge.onclick = (e) => { e.stopPropagation(); openEditProfileSheet(); };
        if (profileLevelCard) profileLevelCard.onclick = openEditProfileSheet;

        // 2. Notification Bell -> Screen 22 Notifications
        const headerBell = document.getElementById('headerNotifyBtn');
        if (headerBell) {
          headerBell.onclick = () => {
            if (sounds?.playPop) sounds.playPop();
            switchScreen('notifications');
          };
        }

        const goalStreakPill = document.getElementById('goalStreakPill');
        if (goalStreakPill) {
          goalStreakPill.onclick = (e) => {
            e.stopPropagation();
            switchScreen('dailyStreak');
          };
        }

        // 3. Menu Row 1: My Plan -> Screen 21 Dedicated My Plan
        const rowPlan = document.getElementById('menuRowPlan');
        if (rowPlan) {
          rowPlan.onclick = function() {
            if (sounds?.playPop) sounds.playPop();
            switchScreen('myPlan');
          };
        }

        // 4. Menu Row 2: Bookmarks -> Populated from sq_vocab_bookmarks & sq_course_bookmarks
        const VOCAB_WORD_MAP = {
          vb_confident: 'Confident',
          b1: 'Greeting', b2: 'Polite', b3: 'Schedule', b4: 'Neighbor', b5: 'Journey', b6: 'Delicious', b7: 'Helpful', b8: 'Message', b9: 'Weather', b10: 'Comfort',
          i1: 'Confident', i2: 'Fluency', i3: 'Enthusiastic', i4: 'Grateful', i5: 'Persevere', i6: 'Articulate', i7: 'Ambitious', i8: 'Empathetic', i9: 'Versatile', i10: 'Curious',
          a1: 'Eloquent', a2: 'Pragmatic', a3: 'Consensus', a4: 'Substantiate', a5: 'Diplomacy', a6: 'Discrepancy', a7: 'Nuance', a8: 'Resilient', a9: 'Cogent', a10: 'Formidable'
        };
        const COURSE_NAME_MAP = {
          basics: 'English Basics',
          conversations: 'Everyday Conversations',
          grammar: 'Grammar Essentials',
          vocab: 'Vocabulary Builder',
          topic_travel: 'Airport & Travel Survival',
          topic_work: 'Office & Interviews',
          topic_daily: 'Daily Life & Dining',
          topic_confidence: 'Confidence & First Impressions'
        };

        const rowBookmarks = document.getElementById('menuRowBookmarks');
        if (rowBookmarks) {
          rowBookmarks.onclick = function() {
            let vBm = {}, cBm = {};
            try { vBm = JSON.parse(localStorage.getItem('sq_vocab_bookmarks') || '{}'); } catch (e) {}
            try { cBm = JSON.parse(localStorage.getItem('sq_course_bookmarks') || '{}'); } catch (e) {}

            const streamList = (typeof window.getSqDailyVocabStream === 'function') ? window.getSqDailyVocabStream() : [];
            const resolveWordLabel = (id) => {
              const found = streamList.find(w => w.id === id);
              return (found && found.word) || VOCAB_WORD_MAP[id] || id;
            };
            const savedWords = Object.keys(vBm).filter(k => vBm[k]).map(id => ({ id, label: resolveWordLabel(id) }));
            const savedCourses = Object.keys(cBm).filter(k => cBm[k]).map(id => ({ id, label: COURSE_NAME_MAP[id] || id }));

            let html = '';
            if (savedCourses.length === 0 && savedWords.length === 0) {
              html = `
                <div style="text-align: center; padding: 24px 12px;">
                  <div style="font-size: 2.5rem; margin-bottom: 8px;">🔖</div>
                  <p class="sq-sheet-row-title">No Bookmarks Yet</p>
                  <p class="sq-sheet-row-sub" style="margin-bottom: 14px;">Tap 🔖 inside Vocabulary Builder or any Course to save items here for fast review.</p>
                  <button class="reward-action-btn" id="bmExploreVocabBtn">Browse Vocabulary ➔</button>
                </div>
              `;
            } else {
              savedCourses.forEach(c => {
                html += `
                  <div class="sq-sheet-row" style="cursor: pointer;" data-jump-course="${c.id}">
                    <div>
                      <p class="sq-sheet-row-title">📖 ${c.label}</p>
                      <p class="sq-sheet-row-sub">Bookmarked Course Track</p>
                    </div>
                    <span class="menu-chevron-arrow">›</span>
                  </div>
                `;
              });
              savedWords.forEach(w => {
                html += `
                  <div class="sq-sheet-row" style="cursor: pointer;" data-jump-vocab="${w.id}">
                    <div>
                      <p class="sq-sheet-row-title">⭐ ${w.label}</p>
                      <p class="sq-sheet-row-sub">Saved Vocabulary Word</p>
                    </div>
                    <span class="menu-chevron-arrow">›</span>
                  </div>
                `;
              });
            }

            openSqSheet(`My Bookmarks (${savedCourses.length + savedWords.length}) 🔖`, html);

            const exploreBtn = document.getElementById('bmExploreVocabBtn');
            if (exploreBtn) exploreBtn.onclick = () => { closeSqSheet(); switchScreen('vocabBuilder'); };

            sheetBody.querySelectorAll('[data-jump-course]').forEach(row => {
              row.onclick = () => {
                const tid = row.dataset.jumpCourse;
                closeSqSheet();
                if (tid && typeof window.openSqCourseById === 'function') {
                  window.openSqCourseById(tid);
                } else {
                  switchScreen('learnCourses');
                }
              };
            });
            sheetBody.querySelectorAll('[data-jump-vocab]').forEach(row => {
              row.onclick = () => {
                const wid = row.dataset.jumpVocab;
                closeSqSheet();
                if (wid && typeof window.openSqVocabById === 'function') {
                  window.openSqVocabById(wid);
                } else {
                  switchScreen('vocabBuilder');
                }
              };
            });
          };
        }

        // 5. Menu Row 3: Download Lessons -> Offline Pack Manager
        const rowDownloads = document.getElementById('menuRowDownloads');
        if (rowDownloads) {
          rowDownloads.onclick = () => {
            let offlinePacks = {};
            try { offlinePacks = JSON.parse(localStorage.getItem('sq_offline_packs') || '{"conversations":true}'); } catch (e) {}

            const tracksMeta = [
              { id: 'basics', title: 'English Basics', size: '4.2 MB' },
              { id: 'conversations', title: 'Everyday Conversations', size: '6.8 MB' },
              { id: 'grammar', title: 'Grammar Essentials', size: '5.1 MB' },
              { id: 'vocab', title: 'Vocabulary Builder (30 Words)', size: '3.4 MB' }
            ];

            function renderDownloadsSheet() {
              const html = `
                <p class="sq-sheet-row-sub" style="margin-bottom: 4px;">Download audio scripts and modules for offline practice anywhere.</p>
                ${tracksMeta.map(t => {
                  const isSaved = !!offlinePacks[t.id];
                  return `
                    <div class="sq-sheet-row">
                      <div>
                        <p class="sq-sheet-row-title">${t.title}</p>
                        <p class="sq-sheet-row-sub">${t.size} • ${isSaved ? 'Available Offline ✓' : 'Cloud Ready'}</p>
                      </div>
                      <button class="sq-master-toggle-btn ${isSaved ? 'completed' : ''}" data-dl-id="${t.id}">
                        ${isSaved ? '✓ Saved' : '⬇ Save'}
                      </button>
                    </div>
                  `;
                }).join('')}
              `;
              openSqSheet('Offline Downloads 📥', html);

              sheetBody.querySelectorAll('[data-dl-id]').forEach(btn => {
                btn.onclick = () => {
                  const id = btn.dataset.dlId;
                  offlinePacks[id] = !offlinePacks[id];
                  try { localStorage.setItem('sq_offline_packs', JSON.stringify(offlinePacks)); } catch (e) {}
                  if (offlinePacks[id]) {
                    if (sounds?.playCorrect) sounds.playCorrect();
                    if (typeof showToast === 'function') showToast('Saved offline cleanly!', '📥');
                  } else if (sounds?.playPop) {
                    sounds.playPop();
                  }
                  renderDownloadsSheet();
                };
              });
            }
            renderDownloadsSheet();
          };
        }

        // 6A. Parent Controls & Weekly Parent Report Hub
        const openParentGate = (onVerified) => {
          const pin = localStorage.getItem('sq_parent_pin') || '';
          if (!pin) { onVerified(); return; }
          const a = 3 + Math.floor(Math.random() * 6);
          const b = 4 + Math.floor(Math.random() * 5);
          openSqSheet('Parent Verification 🔒', `
            <p class="sq-sheet-row-sub" style="margin-bottom:10px;">Enter your 4-digit Parent PIN (or answer ${a} × ${b}) to unlock Parent &amp; Settings controls.</p>
            <input type="password" inputmode="numeric" id="sqParentGateInput" placeholder="4-digit PIN or ${a * b}" style="width:100%; border:1.5px solid #DDD6FE; border-radius:12px; padding:10px; font-size:0.9rem; margin-bottom:10px;">
            <button type="button" class="sq-master-toggle-btn completed" id="sqParentGateUnlockBtn" style="width:100%; padding:10px;">Unlock 🔓</button>
          `);
          document.getElementById('sqParentGateUnlockBtn')?.addEventListener('click', () => {
            const val = (document.getElementById('sqParentGateInput')?.value || '').trim();
            if (val === pin || val === String(a * b)) {
              if (sounds?.playCorrect) sounds.playCorrect();
              onVerified();
            } else {
              if (sounds?.playWrong) sounds.playWrong();
              if (typeof showToast === 'function') showToast('Incorrect PIN — try again', '🔒');
            }
          });
        };

        const renderParentHubSheet = () => {
          const curPin = localStorage.getItem('sq_parent_pin') || '';
          const xp = parseInt(localStorage.getItem('sq_user_xp') || '0', 10);
          const streak = parseInt(localStorage.getItem('sq_user_streak') || '1', 10);
          const name = localStorage.getItem('sq_user_name') || 'SpeakQuest Learner';
          let logCount = 0; let buddiesCount = 0; let dueCount = 0;
          try { logCount = (JSON.parse(localStorage.getItem('sq_activity_log') || '[]') || []).length; } catch (e) {}
          try { buddiesCount = (JSON.parse(localStorage.getItem('sq_kids_stickers') || '[]') || []).length; } catch (e) {}
          if (window.SpeakQuestReviewEngine) dueCount = window.SpeakQuestReviewEngine.getAll().length;

          openSqSheet('Parent Hub & Weekly Report 🛡️', `
            <div style="background:linear-gradient(135deg,#EDE9FE 0%,#F4EFFE 100%); border:1px solid rgba(124,58,237,0.18); border-radius:16px; padding:12px; margin-bottom:12px;">
              <div style="font-size:0.74rem; font-weight:900; color:#5B21B6; letter-spacing:0.4px; margin-bottom:4px;">WEEKLY FLUENCY SNAPSHOT • ${name.toUpperCase()}</div>
              <div style="display:grid; grid-template-columns:repeat(3,1fr); gap:8px; text-align:center; margin-top:8px;">
                <div style="background:#FFF; border-radius:12px; padding:8px 4px;"><strong style="font-size:1rem;color:#4C1D95;">🔥 ${streak}d</strong><div style="font-size:0.68rem;color:#64748B;">Streak</div></div>
                <div style="background:#FFF; border-radius:12px; padding:8px 4px;"><strong style="font-size:1rem;color:#4C1D95;">⭐ ${xp}</strong><div style="font-size:0.68rem;color:#64748B;">Total XP</div></div>
                <div style="background:#FFF; border-radius:12px; padding:8px 4px;"><strong style="font-size:1rem;color:#4C1D95;">🥚 ${buddiesCount}/12</strong><div style="font-size:0.68rem;color:#64748B;">Buddies</div></div>
              </div>
              <p class="sq-sheet-row-sub" style="margin:8px 0 0;">Practice sessions logged: <strong>${logCount}</strong> • Words in Smart Review: <strong>${dueCount}</strong></p>
              <button type="button" class="sq-master-toggle-btn completed" id="sqCopyParentSummaryBtn" style="margin-top:8px; width:100%; padding:9px;">📋 Copy Weekly Report for Family</button>
            </div>
            <div style="border-top:1px solid #EFEAFD; padding-top:10px;">
              <p class="sq-sheet-row-title" style="margin-bottom:4px;">🔒 4-Digit Parent Settings Lock</p>
              <p class="sq-sheet-row-sub" style="margin-bottom:8px;">${curPin ? 'PIN Lock is ACTIVE — Settings & Reset require your PIN.' : 'Set a 4-digit PIN so kids cannot accidentally change settings or reset XP.'}</p>
              <div style="display:flex; gap:8px;">
                <input type="password" inputmode="numeric" maxlength="4" id="sqParentPinSetInput" value="${curPin}" placeholder="4-digit PIN (e.g. 2468)" style="flex:1; border:1.5px solid #DDD6FE; border-radius:10px; padding:8px; font-size:0.86rem;">
                <button type="button" class="sq-master-toggle-btn completed" id="sqSaveParentPinBtn" style="padding:8px 12px;">${curPin ? 'Update' : 'Enable'}</button>
                ${curPin ? '<button type="button" class="sq-master-toggle-btn" id="sqClearParentPinBtn" style="padding:8px 10px; border-color:#FCA5A5; color:#DC2626;">Off</button>' : ''}
              </div>
            </div>
          `);
          document.getElementById('sqCopyParentSummaryBtn')?.addEventListener('click', () => {
            const summary = `SpeakQuest Weekly Report (${name}): 🔥 ${streak}-day streak • ⭐ ${xp} XP • ${logCount} sessions • 🥚 ${buddiesCount}/12 buddies unlocked • ${dueCount} words due in review.`;
            try { navigator.clipboard?.writeText(summary); } catch (e) {}
            if (typeof showToast === 'function') showToast('Weekly Parent Report copied! 📋');
          });
          document.getElementById('sqSaveParentPinBtn')?.addEventListener('click', () => {
            const p = (document.getElementById('sqParentPinSetInput')?.value || '').trim();
            if (!/^\d{4}$/.test(p)) {
              if (typeof showToast === 'function') showToast('Enter exactly 4 digits (0-9)', '⚠️');
              return;
            }
            localStorage.setItem('sq_parent_pin', p);
            if (sounds?.playCorrect) sounds.playCorrect();
            if (typeof showToast === 'function') showToast('Parent PIN Lock enabled! 🔒');
            renderParentHubSheet();
          });
          document.getElementById('sqClearParentPinBtn')?.addEventListener('click', () => {
            localStorage.removeItem('sq_parent_pin');
            if (sounds?.playPop) sounds.playPop();
            if (typeof showToast === 'function') showToast('Parent PIN Lock turned off', '🔓');
            renderParentHubSheet();
          });
        };

        const rowParentHub = document.getElementById('menuRowParentHub');
        if (rowParentHub) {
          rowParentHub.onclick = () => openParentGate(renderParentHubSheet);
        }

        // 6. Menu Row 4: Settings -> Screen 24 Dedicated Settings Page
        const rowSettings = document.getElementById('menuRowSettings');
        if (rowSettings) {
          rowSettings.onclick = () => {
            if (sounds?.playPop) sounds.playPop();
            if (window.SpeakQuestI18n?.applyLanguage) window.SpeakQuestI18n.applyLanguage();
            const curTheme = document.documentElement.getAttribute('data-theme') === 'dark' ? 'Dark' : 'Light';
            const themeEl = document.getElementById('settPageThemeVal');
            if (themeEl) themeEl.textContent = `Current: ${curTheme} (Light / Dark / System)`;
            switchScreen('settings');
          };
        }
        document.getElementById('settingsScreenBackBtn')?.addEventListener('click', () => switchScreen('myProfile'));
        document.getElementById('settPageAccountRow')?.addEventListener('click', () => {
          if (window.SpeakQuestAuthEngine?.openSwitchAccountSheet) window.SpeakQuestAuthEngine.openSwitchAccountSheet();
        });
        document.getElementById('settPagePrefsRow')?.addEventListener('click', () => {
          const ov = document.getElementById('onboardingOverlay');
          if (ov) {
            ov.dataset.editMode = 'prefs';
            document.querySelectorAll('#onboardingOverlay .onboarding-step-body').forEach(b => b.classList.remove('active'));
            document.getElementById('obStepGoal')?.classList.add('active');
            ov.classList.add('active');
          }
        });
        window.openLanguageHubSheet = function() {
          const i18n = window.SpeakQuestI18n;
          if (!i18n) return;
          const renderHub = () => {
            const curUi = i18n.getLang();
            const studyList = i18n.getStudyLanguages();
            const uiLangs = ['English', 'Hindi', 'Marathi', 'Tamil', 'Bengali', 'Telugu'];
            const studyAll = Object.keys(i18n.STUDY_LANG_META || {});
            openSqSheet('🌐 Languages & Multi-Study', `
              <p class="sq-sheet-row-sub" style="margin:0 0 6px;"><strong>1. App Interface Language</strong> (updates all screens instantly)</p>
              <div class="sq-lang-hub-grid">
                ${uiLangs.map(l => {
                  const m = i18n.STUDY_LANG_META?.[l];
                  return `<button type="button" class="sq-lang-chip-toggle ${l === curUi ? 'selected' : ''}" data-hub-ui="${l}"><span>${m?.flag || '🌐'} ${m?.label || l}</span><span>${l === curUi ? '✓' : ''}</span></button>`;
                }).join('')}
              </div>
              <p class="sq-sheet-row-sub" style="margin:4px 0 6px;"><strong>2. Learn Multiple Languages Together</strong> (${studyList.length} active)</p>
              <div class="sq-lang-hub-grid">
                ${studyAll.map(l => {
                  const m = i18n.STUDY_LANG_META?.[l];
                  const on = studyList.includes(l);
                  return `<button type="button" class="sq-lang-chip-toggle ${on ? 'selected' : ''}" data-hub-study="${l}"><span>${m?.flag || '🌐'} ${m?.label || l}</span><span>${on ? '✓' : '+'}</span></button>`;
                }).join('')}
              </div>
              <div class="sq-sheet-row" style="cursor:pointer;" id="hubGuidedLangStepBtn">
                <div><p class="sq-sheet-row-title">🎯 Open Guided Language Picker</p><p class="sq-sheet-row-sub">Switch using full-screen Step 4 view</p></div>
                <span>›</span>
              </div>
            `);
            document.querySelectorAll('[data-hub-ui]').forEach(btn => {
              btn.onclick = () => {
                const nextLang = btn.dataset.hubUi || 'English';
                try { localStorage.setItem('sq_native_lang', nextLang); } catch (e) {}
                i18n.applyLanguage();
                if (typeof window.refreshMultiLevelLessons === 'function') window.refreshMultiLevelLessons();
                if (typeof window._sqRefreshSpeakingDeck === 'function') window._sqRefreshSpeakingDeck();
                if (window.SpeakQuestAuthEngine?.refreshProfileUI) window.SpeakQuestAuthEngine.refreshProfileUI();
                if (sounds?.playPop) sounds.playPop();
                if (typeof showToast === 'function') showToast(`App language changed to ${nextLang} 🌐`);
                renderHub();
              };
            });
            document.querySelectorAll('[data-hub-study]').forEach(btn => {
              btn.onclick = () => {
                const tLang = btn.dataset.hubStudy || 'English';
                const beforeLen = i18n.getStudyLanguages().length;
                const next = i18n.toggleStudyLanguage(tLang);
                if (next.length === 1 && beforeLen === 1 && next[0] === tLang) {
                  if (typeof showToast === 'function') showToast('Keep at least 1 language active', '🌐');
                  return;
                }
                if (!next.includes(i18n.getActiveSpeakLang())) i18n.setActiveSpeakLang(next[0]);
                i18n.applyLanguage();
                if (typeof window.refreshMultiLevelLessons === 'function') window.refreshMultiLevelLessons();
                if (typeof window._sqRefreshSpeakingDeck === 'function') window._sqRefreshSpeakingDeck();
                if (sounds?.playBubble) sounds.playBubble();
                renderHub();
              };
            });
            document.getElementById('hubGuidedLangStepBtn')?.addEventListener('click', () => {
              closeSqSheet();
              const ov = document.getElementById('onboardingOverlay');
              if (ov) {
                ov.dataset.editMode = 'lang';
                i18n.applyLanguage();
                document.querySelectorAll('#onboardingOverlay .onboarding-step-body').forEach(b => b.classList.remove('active'));
                document.getElementById('obStepLanguage')?.classList.add('active');
                ov.classList.add('active');
              }
            });
          };
          renderHub();
        };

        document.getElementById('headerLangSwitchBtn')?.addEventListener('click', () => window.openLanguageHubSheet());
        document.getElementById('profileLangPairDisplay')?.addEventListener('click', () => window.openLanguageHubSheet());

        document.getElementById('settPageLangRow')?.addEventListener('click', () => {
          window.openLanguageHubSheet();
        });
        const settNotifyToggle = document.getElementById('settPageNotifyToggle');
        if (settNotifyToggle) {
          settNotifyToggle.classList.toggle('on', localStorage.getItem('sq_daily_reminders') !== 'false');
          settNotifyToggle.onclick = () => {
            const on = !settNotifyToggle.classList.contains('on');
            settNotifyToggle.classList.toggle('on', on);
            localStorage.setItem('sq_daily_reminders', String(on));
            if (sounds?.playPop) sounds.playPop();
            showToast(on ? 'Notifications enabled 🔔' : 'Notifications muted');
          };
        }
        const settOfflineToggle = document.getElementById('settPageOfflineToggle');
        if (settOfflineToggle) {
          settOfflineToggle.classList.toggle('on', localStorage.getItem('sq_offline_mode') === 'true');
          settOfflineToggle.onclick = async () => {
            const on = !settOfflineToggle.classList.contains('on');
            settOfflineToggle.classList.toggle('on', on);
            localStorage.setItem('sq_offline_mode', String(on));
            if (sounds?.playPop) sounds.playPop();
            if ('caches' in window) {
              try {
                if (on) {
                  const cache = await caches.open('speakquest-offline-v1');
                  await cache.addAll([
                    './',
                    './index.html',
                    './scripts/sq-curriculum-data.js',
                    './scripts/sq-i18n.js',
                    './scripts/sq-engines.js',
                    './scripts/sq-ai-coach.js',
                    './scripts/sq-progress.js',
                    './scripts/sq-auth.js'
                  ]);
                } else {
                  await caches.delete('speakquest-offline-v1');
                }
              } catch (e) {}
            }
            showToast(on ? 'Offline lessons & scripts cached ⬇️' : 'Offline cache cleared');
          };
        }
        document.getElementById('settPageAppearanceRow')?.addEventListener('click', () => {
          const isDark = document.documentElement.getAttribute('data-theme') === 'dark';
          const next = isDark ? 'light' : 'dark';
          if (typeof window.applySpeakQuestTheme === 'function') window.applySpeakQuestTheme(next);
          else document.documentElement.setAttribute('data-theme', next);
          if (window.appState) { appState.theme = next; if (typeof saveState === 'function') saveState(appState); }
          const tv = document.getElementById('settPageThemeVal');
          if (tv) tv.textContent = next === 'dark' ? 'Current: Dark Mode' : 'Current: Light Mode';
          if (sounds?.playPop) sounds.playPop();
          showToast(next === 'dark' ? '🌙 Dark Mode active' : '☀️ Light Mode active');
        });
        document.getElementById('settPageAboutRow')?.addEventListener('click', () => {
          openSqSheet('About SpeakQuest ℹ️', `
            <div class="sq-sheet-row"><div><p class="sq-sheet-row-title">SpeakQuest English Mastery</p><p class="sq-sheet-row-sub">Version 1.2.1 • Offline-first speech & real-life conversations</p></div></div>
            <div class="sq-sheet-row" style="cursor:pointer;" id="aboutReplayTourBtn"><div><p class="sq-sheet-row-title">🔄 Replay Welcome Tour</p><p class="sq-sheet-row-sub">Review intro, language, goal & level setup anytime</p></div><span>›</span></div>
            <div class="sq-sheet-row" style="cursor:pointer;" id="aboutPrivacyOpenBtn"><div><p class="sq-sheet-row-title">🛡️ Privacy &amp; Data Policy</p><p class="sq-sheet-row-sub">Read how your local progress stays safe</p></div><span>›</span></div>
            <div class="sq-sheet-row" style="cursor:pointer;" id="aboutParentHubBtn"><div><p class="sq-sheet-row-title">👨‍👩‍👧 Parent Controls &amp; Report</p><p class="sq-sheet-row-sub">Weekly activity &amp; 4-digit PIN lock</p></div><span>›</span></div>
          `);
          document.getElementById('aboutReplayTourBtn')?.addEventListener('click', () => {
            closeSqSheet();
            const ov = document.getElementById('onboardingOverlay');
            const sp = document.getElementById('speakquestSplashScreen');
            if (sp) {
              sp.classList.remove('hidden');
              setTimeout(() => sp.classList.add('hidden'), 950);
            }
            if (ov) {
              ov.dataset.editMode = '';
              document.querySelectorAll('#onboardingOverlay .onboarding-step-body').forEach(b => b.classList.remove('active'));
              document.getElementById('obStepWelcome')?.classList.add('active');
              ov.classList.add('active');
            }
          });
          document.getElementById('aboutPrivacyOpenBtn')?.addEventListener('click', () => { closeSqSheet(); document.getElementById('menuRowPrivacy')?.click(); });
          document.getElementById('aboutParentHubBtn')?.addEventListener('click', () => { closeSqSheet(); document.getElementById('menuRowParentHub')?.click(); });
        });

        // 7. Wire Screens 13 (Speaking Result), 19 (Daily Streak), 20 (Rewards), 21 (My Plan), 22 (Notifications)
        window.openSpeakingResultScreen = function(rawInput) {
          const isObj = rawInput && typeof rawInput === 'object';
          const pct = Math.max(45, Math.min(99, parseInt(isObj ? rawInput.pct : (rawInput || 87), 10) || 87));
          const pron = isObj && rawInput.pron ? rawInput.pron : Math.min(99, pct + 3);
          const flu = isObj && rawInput.flu ? rawInput.flu : Math.max(40, pct - 2);
          const acc = isObj && rawInput.acc ? rawInput.acc : Math.max(42, pct - 1);
          const setT = (id, v) => { const el = document.getElementById(id); if (el) el.textContent = v; };
          setT('srHeadline', pct >= 85 ? 'Great Job!' : (pct >= 70 ? 'Good Effort!' : 'Keep Practicing!'));
          setT('srTotalPct', `${pct}%`);
          setT('srPronPct', `${pron}%`);
          setT('srFluPct', `${flu}%`);
          setT('srAccPct', `${acc}%`);
          const arc = document.getElementById('srArcFill');
          if (arc) arc.setAttribute('stroke-dashoffset', String(Math.round(245 * (1 - pct / 100))));
          const pbRow = document.getElementById('srPlaybackRow');
          const pbBtn = document.getElementById('srPlaySelfBtn');
          if (pbRow) {
            pbRow.style.display = window._sqLastRecordedAudioUrl ? 'flex' : 'none';
            if (pbBtn) pbBtn.textContent = '▶ Hear Yourself';
            pbRow.onclick = () => {
              if (!window._sqLastRecordedAudioUrl) return;
              try {
                const aud = new Audio(window._sqLastRecordedAudioUrl);
                if (pbBtn) pbBtn.textContent = '🔊 Playing...';
                aud.onended = () => { if (pbBtn) pbBtn.textContent = '▶ Hear Yourself'; };
                aud.onerror = () => { if (pbBtn) pbBtn.textContent = '▶ Hear Yourself'; };
                aud.play().catch(() => { if (pbBtn) pbBtn.textContent = '▶ Hear Yourself'; });
              } catch (e) {}
            };
          }
          const phCard = document.getElementById('srPhonemeCard');
          if (phCard && window.SpeakQuestPronunciationPro) {
            const targetNow = document.getElementById('targetSentenceDisplay')?.textContent || '';
            const analysis = (isObj && rawInput.phonemeAnalysis)
              || window.SpeakQuestPronunciationPro.analyzeAttempt(
                targetNow,
                (isObj && rawInput.spokenText) ? rawInput.spokenText : targetNow,
                3.8
              );
            window.SpeakQuestPronunciationPro.renderResultBreakdown(phCard, analysis);
          }
          switchScreen('speakingResult');
        };
        document.getElementById('speakingResultBackBtn')?.addEventListener('click', () => switchScreen('practiceSpeaking'));
        document.getElementById('srPracticeAgainBtn')?.addEventListener('click', () => switchScreen('practiceSpeaking'));

        const renderDailyStreakScreen = () => {
          const streak = parseInt(localStorage.getItem('sq_user_streak') || '0', 10) || 1;
          const bigEl = document.getElementById('dsBigStreakNum');
          if (bigEl) bigEl.textContent = String(streak);
          const row = document.getElementById('dsWeekDaysRow');
          if (row) {
            let dayMap = {};
            try { dayMap = JSON.parse(localStorage.getItem('sq_streak_days_map') || '{}') || {}; } catch (e) {}
            const days = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
            const todayIdx = (new Date().getDay() + 6) % 7;
            if (!Object.keys(dayMap).length && streak > 0) dayMap[days[todayIdx]] = true;
            row.innerHTML = days.map(d => {
              const done = !!dayMap[d];
              return `<div class="sq-ds-day ${done ? 'done' : ''}"><span>${d}</span><i>${done ? '✓' : ''}</i></div>`;
            }).join('');
          }
        };
        window.refreshDailyStreakScreen = renderDailyStreakScreen;

        const getQuestPoints = () => {
          const saved = localStorage.getItem('sq_quest_points');
          if (saved !== null) return Math.max(0, parseInt(saved, 10) || 0);
          return Math.max(0, parseInt(localStorage.getItem('sq_user_xp') || '0', 10) || 0);
        };
        const renderRewardsScreen = () => {
          const ptsEl = document.getElementById('rewardsTotalPoints');
          if (ptsEl) ptsEl.textContent = getQuestPoints().toLocaleString();
        };
        window.refreshRewardsScreen = renderRewardsScreen;

        document.getElementById('dailyStreakBackBtn')?.addEventListener('click', () => switchScreen('learn'));
        document.getElementById('dsOpenRewardsBtn')?.addEventListener('click', () => switchScreen('rewards'));
        document.getElementById('dsContinueBtn')?.addEventListener('click', () => switchScreen('learnCourses'));

        document.getElementById('rewardsBackBtn')?.addEventListener('click', () => switchScreen('dailyStreak'));
        document.getElementById('rewardsRedeemBtn')?.addEventListener('click', () => {
          const openRewardsStore = () => {
            const pts = getQuestPoints();
            const freezes = parseInt(localStorage.getItem('sq_streak_freezes') || '0', 10) || 0;
            const catalog = [
              { id: 'freeze', icon: '🛡️', title: 'Streak Freeze Shield', sub: `Protect streak for 1 missed day • Owned: ${freezes}`, cost: 200 },
              { id: 'doublexp', icon: '⚡', title: '2× XP Boost (2 Hours)', sub: 'Earn double XP across Speaking, Courses & Games', cost: 300 },
              { id: 'cert', icon: '🏅', title: 'Fluency Progress Certificate', sub: 'Copy your personalized SpeakQuest achievement summary', cost: 500 }
            ];
            openSqSheet(`Quest Points Store ⭐ (${pts.toLocaleString()} pts)`, catalog.map(c => `
              <div class="sq-sheet-row">
                <div>
                  <p class="sq-sheet-row-title">${c.icon} ${c.title}</p>
                  <p class="sq-sheet-row-sub">${c.sub}</p>
                </div>
                <button type="button" class="sq-master-toggle-btn ${pts >= c.cost ? 'completed' : ''}" data-redeem-id="${c.id}" style="padding:7px 11px;">${c.cost} pts</button>
              </div>
            `).join(''));
            document.querySelectorAll('[data-redeem-id]').forEach(btn => {
              btn.onclick = () => {
                const item = catalog.find(x => x.id === btn.dataset.redeemId);
                if (!item) return;
                const curPts = getQuestPoints();
                if (curPts < item.cost) {
                  if (typeof showToast === 'function') showToast(`Need ${item.cost - curPts} more Quest Points!`, '⭐');
                  return;
                }
                const nextPts = curPts - item.cost;
                localStorage.setItem('sq_quest_points', String(nextPts));
                try {
                  const redeemed = JSON.parse(localStorage.getItem('sq_rewards_redeemed') || '[]') || [];
                  redeemed.push({ id: item.id, cost: item.cost, at: new Date().toISOString() });
                  localStorage.setItem('sq_rewards_redeemed', JSON.stringify(redeemed.slice(-30)));
                } catch (e) {}
                if (item.id === 'freeze') {
                  localStorage.setItem('sq_streak_freezes', String((parseInt(localStorage.getItem('sq_streak_freezes') || '0', 10) || 0) + 1));
                } else if (item.id === 'doublexp') {
                  localStorage.setItem('sq_2x_xp_until', String(Date.now() + 2 * 3600 * 1000));
                } else if (item.id === 'cert') {
                  const name = localStorage.getItem('sq_user_name') || 'SpeakQuest Learner';
                  const xp = parseInt(localStorage.getItem('sq_user_xp') || '0', 10) || 0;
                  const certTxt = `SpeakQuest Achievement Certificate • ${name} • ${xp} XP earned practicing English Speaking & Conversations.`;
                  try { navigator.clipboard?.writeText(certTxt); } catch (e) {}
                }
                renderRewardsScreen();
                if (sounds?.playSuccessChime) sounds.playSuccessChime();
                showToast(`🎁 Redeemed ${item.title}! (-${item.cost} pts)`);
                openRewardsStore();
              };
            });
          };
          openRewardsStore();
        });

        let activePlanPeriod = 'week';
        const renderMyPlanScreen = (period = activePlanPeriod) => {
          activePlanPeriod = period;
          const host = document.getElementById('myPlanStepperList');
          if (!host) return;
          const mult = period === 'month' ? 4 : (period === 'overall' ? 12 : 1);
          const mods = (() => { try { return Object.values(JSON.parse(localStorage.getItem('sq_course_modules_done') || '{}') || {}).filter(Boolean).length; } catch(e) { return 0; } })();
          const words = (() => { try { return Object.keys(JSON.parse(localStorage.getItem('sq_vocab_mastered') || '{}') || {}).length; } catch(e) { return 0; } })();
          const speaks = parseInt(localStorage.getItem('sq_speaking_sessions_done') || '0', 10) || 0;
          const quizzes = (() => {
            const explicit = parseInt(localStorage.getItem('sq_quizzes_done') || '0', 10) || 0;
            try {
              const lq = Object.values(JSON.parse(localStorage.getItem('sq_lesson_quiz_done') || '{}') || {}).filter(Boolean).length;
              return Math.max(explicit, lq);
            } catch (e) { return explicit; }
          })();
          const rows = [
            { t: `Complete ${5 * mult} Lessons`, done: Math.min(5 * mult, mods), tot: 5 * mult, go: 'learnCourses' },
            { t: `Practice Speaking (${3 * mult})`, done: Math.min(3 * mult, speaks), tot: 3 * mult, go: 'practiceSpeaking' },
            { t: `Learn ${20 * mult} New Words`, done: Math.min(20 * mult, words), tot: 20 * mult, go: 'vocabBuilder' },
            { t: `Take ${1 * mult} Quiz`, done: Math.min(1 * mult, quizzes), tot: 1 * mult, go: 'gamesArena' }
          ];
          host.innerHTML = rows.map(r => {
            const pct = Math.min(100, Math.round((r.done / r.tot) * 100));
            return `
              <div class="sq-plan-step-row" data-plan-go="${r.go}">
                <div class="sq-plan-dot ${r.done > 0 ? 'active' : ''}"></div>
                <div class="sq-plan-info">
                  <div class="sq-plan-row-top"><strong>${r.t}</strong><span>${r.done}/${r.tot}</span></div>
                  <div class="sq-plan-bar-track"><div class="sq-plan-bar-fill" style="width:${pct}%"></div></div>
                </div>
              </div>
            `;
          }).join('');
          host.querySelectorAll('[data-plan-go]').forEach(el => {
            el.onclick = () => switchScreen(el.dataset.planGo);
          });
        };
        window.refreshMyPlanScreen = renderMyPlanScreen;
        document.getElementById('myPlanBackBtn')?.addEventListener('click', () => switchScreen('learn'));
        document.querySelectorAll('#myPlanPeriodTabs .learn-filter-pill').forEach(tab => {
          tab.onclick = () => {
            document.querySelectorAll('#myPlanPeriodTabs .learn-filter-pill').forEach(b => b.classList.remove('active'));
            tab.classList.add('active');
            renderMyPlanScreen(tab.dataset.pperiod || 'week');
          };
        });
        renderDailyStreakScreen();
        renderRewardsScreen();
        renderMyPlanScreen('week');

        document.getElementById('progRingOpenChallenge')?.addEventListener('click', () => switchScreen('fluencyChallenge'));
        document.getElementById('progStreakCardLink')?.addEventListener('click', () => switchScreen('dailyStreak'));

        document.getElementById('notificationsBackBtn')?.addEventListener('click', () => switchScreen('learn'));
        const notifCards = document.querySelectorAll('#notificationsList .sq-notif-card');
        const notifTargets = ['videoLesson', 'dailyStreak', 'realConversations', 'rewards'];
        notifCards.forEach((card, i) => {
          card.style.cursor = 'pointer';
          card.onclick = () => {
            if (sounds?.playPop) sounds.playPop();
            switchScreen(notifTargets[i] || 'learn');
          };
        });

        const openLegacySettingsSheet = () => openParentGate(() => {
            const soundOn = window.appState ? appState.soundEnabled !== false : true;
            const darkOn = document.documentElement.getAttribute('data-theme') === 'dark';
            const notifyOn = localStorage.getItem('sq_daily_reminders') !== 'false';
            const notifyTime = localStorage.getItem('sq_reminder_time') || '20:00';
            const curAccent = localStorage.getItem('sq_voice_accent') || 'en-US';
            const curSpeed = localStorage.getItem('sq_speech_speed') || '1.0';

            openSqSheet('App Settings ⚙️', `
              <div class="sq-sheet-row">
                <div>
                  <p class="sq-sheet-row-title">🔊 Sound Effects</p>
                  <p class="sq-sheet-row-sub">Interactive clicks, game chimes & celebration tones</p>
                </div>
                <button class="sq-toggle-switch ${soundOn ? 'on' : ''}" id="settSoundToggle"></button>
              </div>
              <div class="sq-sheet-row">
                <div>
                  <p class="sq-sheet-row-title">🌙 Dark Mode</p>
                  <p class="sq-sheet-row-sub">Comfortable low-light palette across all screens</p>
                </div>
                <button class="sq-toggle-switch ${darkOn ? 'on' : ''}" id="settDarkModeToggle"></button>
              </div>
              <div class="sq-sheet-row">
                <div>
                  <p class="sq-sheet-row-title">🗣️ Voice Accent & Speed</p>
                  <p class="sq-sheet-row-sub">Tune pronunciation accent and pacing</p>
                </div>
                <div style="display:flex; flex-direction:column; align-items:flex-end; gap:6px;">
                  <select id="settAccentSelect" class="sq-select-pill">
                    <option value="en-US" ${curAccent === 'en-US' ? 'selected' : ''}>US English</option>
                    <option value="en-GB" ${curAccent === 'en-GB' ? 'selected' : ''}>UK English</option>
                    <option value="en-IN" ${curAccent === 'en-IN' ? 'selected' : ''}>Indian English</option>
                  </select>
                  <div class="sq-speed-pills" id="settSpeedPills">
                    <button class="sq-speed-pill ${curSpeed === '0.8' ? 'active' : ''}" data-speed="0.8">0.8x</button>
                    <button class="sq-speed-pill ${curSpeed === '1.0' ? 'active' : ''}" data-speed="1.0">1.0x</button>
                    <button class="sq-speed-pill ${curSpeed === '1.2' ? 'active' : ''}" data-speed="1.2">1.2x</button>
                  </div>
                </div>
              </div>
              <div class="sq-sheet-row">
                <div>
                  <p class="sq-sheet-row-title">🔔 Daily Practice Reminders</p>
                  <p class="sq-sheet-row-sub">Keep your daily fluency streak protected</p>
                </div>
                <button class="sq-toggle-switch ${notifyOn ? 'on' : ''}" id="settNotifyToggle"></button>
              </div>
              <div class="sq-sheet-row">
                <div>
                  <p class="sq-sheet-row-title">⏰ Reminder Time</p>
                  <p class="sq-sheet-row-sub">Daily local phone alert time</p>
                </div>
                <div style="display:flex; align-items:center; gap:6px;">
                  <input type="time" id="settReminderTimeInput" value="${notifyTime}" style="border:1.5px solid #DDD6FE; border-radius:10px; padding:5px 8px; font-weight:800; color:#1E1B4B; font-size:0.82rem;">
                  <button class="sq-master-toggle-btn completed" id="settTestNotifyBtn" style="padding:6px 10px;">Test</button>
                </div>
              </div>
              <div class="sq-sheet-row" style="cursor: pointer;" id="settReplayWalkthroughRow">
                <div>
                  <p class="sq-sheet-row-title">✨ Replay Welcome Onboarding</p>
                  <p class="sq-sheet-row-sub">Review goal selection & starting assessment</p>
                </div>
                <span class="menu-chevron-arrow">›</span>
              </div>
              <div class="sq-sheet-row">
                <div>
                  <p class="sq-sheet-row-title">💾 Backup Progress</p>
                  <p class="sq-sheet-row-sub">Save XP, streak, bookmarks & notes before updating APK</p>
                </div>
                <button class="sq-master-toggle-btn completed" id="settExportBackupBtn">Export</button>
              </div>
              <div class="sq-sheet-row">
                <div>
                  <p class="sq-sheet-row-title">📥 Restore Progress</p>
                  <p class="sq-sheet-row-sub">Import a previously saved SpeakQuest JSON backup</p>
                </div>
                <button class="sq-master-toggle-btn" id="settImportBackupBtn">Import</button>
                <input type="file" id="settImportBackupFile" accept=".json,application/json" style="display:none;">
              </div>
              <div class="sq-sheet-row">
                <div>
                  <p class="sq-sheet-row-title">🔗 Cross-Device Sync Code</p>
                  <p class="sq-sheet-row-sub">Copy or paste a 1-line code to sync web & Android APK</p>
                </div>
                <button class="sq-master-toggle-btn completed" id="settSyncCodeBtn">Sync</button>
              </div>
              <div class="sq-sheet-row">
                <div>
                  <p class="sq-sheet-row-title">🤖 AI Roleplay Key (Optional)</p>
                  <p class="sq-sheet-row-sub">Works offline free; add OpenAI-compatible key to boost chat</p>
                </div>
                <button class="sq-master-toggle-btn" id="settAiKeyBtn">${localStorage.getItem('sq_ai_api_key') ? 'Saved' : 'Set Key'}</button>
              </div>
              <div class="sq-sheet-row">
                <div>
                  <p class="sq-sheet-row-title">🗑️ Reset All Progress</p>
                  <p class="sq-sheet-row-sub">Clear local XP, streaks, bookmarks & notes cleanly</p>
                </div>
                <button class="sq-master-toggle-btn" id="settResetDataBtn" style="border-color:#FCA5A5; color:#DC2626;">Reset</button>
              </div>
            `);

            const dBtn = document.getElementById('settDarkModeToggle');
            if (dBtn) {
              dBtn.onclick = () => {
                dBtn.classList.toggle('on');
                const nextTheme = dBtn.classList.contains('on') ? 'dark' : 'light';
                applySpeakQuestTheme(nextTheme);
                if (sounds?.playPop) sounds.playPop();
              };
            }

            const accSel = document.getElementById('settAccentSelect');
            if (accSel) {
              accSel.onchange = () => {
                try { localStorage.setItem('sq_voice_accent', accSel.value); } catch (e) {}
                if (window.appState) {
                  appState.ttsVoiceAccent = accSel.value;
                  if (typeof saveState === 'function') saveState(appState);
                }
                if (typeof showToast === 'function') showToast(`Accent updated to ${accSel.value}`, '🗣️');
              };
            }

            document.querySelectorAll('#settSpeedPills .sq-speed-pill').forEach(p => {
              p.onclick = () => {
                document.querySelectorAll('#settSpeedPills .sq-speed-pill').forEach(x => x.classList.remove('active'));
                p.classList.add('active');
                const sp = parseFloat(p.dataset.speed || '1.0') || 1.0;
                try { localStorage.setItem('sq_speech_speed', String(sp)); } catch (e) {}
                if (window.appState) {
                  appState.speechSpeed = sp;
                  if (typeof saveState === 'function') saveState(appState);
                }
                if (sounds?.playPop) sounds.playPop();
              };
            });

            const syncAndroidReminder = (enabled, timeStr) => {
              const parts = String(timeStr || '20:00').split(':');
              const hour = parseInt(parts[0] || '20', 10);
              const minute = parseInt(parts[1] || '0', 10);
              if (window.SpeakQuestNative) {
                try {
                  window.SpeakQuestNative.postMessage(JSON.stringify(
                    enabled ? { action: 'scheduleReminder', hour, minute } : { action: 'cancelReminder' }
                  ));
                } catch (e) {}
              }
            };

            const sBtn = document.getElementById('settSoundToggle');
            if (sBtn) {
              sBtn.onclick = () => {
                sBtn.classList.toggle('on');
                const isNowOn = sBtn.classList.contains('on');
                if (window.appState) {
                  appState.soundEnabled = isNowOn;
                  if (typeof saveState === 'function') saveState(appState);
                }
                if (isNowOn && sounds?.playBubble) sounds.playBubble();
              };
            }

            const nBtn = document.getElementById('settNotifyToggle');
            const timeInp = document.getElementById('settReminderTimeInput');
            if (nBtn) {
              nBtn.onclick = () => {
                nBtn.classList.toggle('on');
                const isOn = nBtn.classList.contains('on');
                try { localStorage.setItem('sq_daily_reminders', isOn ? 'true' : 'false'); } catch (e) {}
                syncAndroidReminder(isOn, timeInp ? timeInp.value : '20:00');
                if (sounds?.playPop) sounds.playPop();
                if (typeof showToast === 'function') {
                  showToast(isOn ? `Daily reminder set for ${timeInp ? timeInp.value : '20:00'} 🔔` : 'Daily reminders paused');
                }
              };
            }

            if (timeInp) {
              timeInp.onchange = () => {
                const val = timeInp.value || '20:00';
                try {
                  localStorage.setItem('sq_reminder_time', val);
                  localStorage.setItem('sq_daily_reminders', 'true');
                } catch (e) {}
                if (nBtn) nBtn.classList.add('on');
                syncAndroidReminder(true, val);
                if (typeof showToast === 'function') showToast(`Reminder scheduled for ${val} ⏰`);
              };
            }

            const testNotifBtn = document.getElementById('settTestNotifyBtn');
            if (testNotifBtn) {
              testNotifBtn.onclick = () => {
                if (sounds?.playBubble) sounds.playBubble();
                if (window.SpeakQuestNative) {
                  try { window.SpeakQuestNative.postMessage(JSON.stringify({ action: 'testReminder' })); } catch (e) {}
                } else if (typeof Notification !== 'undefined' && Notification.permission === 'granted') {
                  new Notification('🔥 SpeakQuest Daily Practice', { body: 'Spend 5 quick minutes speaking English today!' });
                } else if (typeof Notification !== 'undefined' && Notification.requestPermission) {
                  Notification.requestPermission();
                }
                if (typeof showToast === 'function') showToast('Test practice reminder triggered! 🔔');
              };
            }

            const replayRow = document.getElementById('settReplayWalkthroughRow');
            if (replayRow) {
              replayRow.onclick = () => {
                closeSqSheet();
                const overlay = document.getElementById('onboardingOverlay');
                if (overlay) {
                  overlay.classList.add('active');
                  document.getElementById('obStepWelcome')?.classList.add('active');
                  document.getElementById('obStepGoal')?.classList.remove('active');
                  document.getElementById('obStepLevel')?.classList.remove('active');
                }
              };
            }

            const syncCodeBtn = document.getElementById('settSyncCodeBtn');
            if (syncCodeBtn) {
              syncCodeBtn.onclick = () => {
                if (sounds?.playPop) sounds.playPop();
                const currentCode = window.SpeakQuestSyncEngine ? window.SpeakQuestSyncEngine.exportCode() : '';
                const savedCloudUrl = localStorage.getItem('sq_cloud_url') || '';
                const savedCloudKey = localStorage.getItem('sq_cloud_key') || '';
                const savedCloudId = localStorage.getItem('sq_cloud_handle') || localStorage.getItem('sq_user_handle') || '';
                const lastCloudSync = localStorage.getItem('sq_cloud_last_sync') || '';
                openSqSheet('Cross-Device & Cloud Sync 🔗', `
                  <div style="margin-bottom:12px;">
                    <p class="sq-sheet-row-title" style="margin-bottom:4px;">Instant Sync Code (Web ↔ Android)</p>
                    <p class="sq-sheet-row-sub" style="margin-bottom:8px;">Copy this 1-line code and paste it on another device to carry over XP, streak, buddies &amp; review queue.</p>
                    <textarea id="sqSyncCodeExportBox" readonly rows="3" style="width:100%; border:1.5px solid #DDD6FE; border-radius:12px; padding:10px; font-size:0.78rem; font-family:monospace; color:#1E1B4B; background:#FAF8FF; resize:none;">${currentCode}</textarea>
                    <button type="button" class="sq-master-toggle-btn completed" id="sqCopySyncCodeBtn" style="margin-top:8px; width:100%; padding:10px;">📋 Copy Sync Code</button>
                  </div>
                  <div style="border-top:1px solid #EFEAFD; padding-top:12px; margin-bottom:12px;">
                    <p class="sq-sheet-row-title" style="margin-bottom:4px;">Restore from Another Device</p>
                    <textarea id="sqSyncCodeImportBox" placeholder="Paste SQ1:... sync code here" rows="2" style="width:100%; border:1.5px solid #DDD6FE; border-radius:12px; padding:10px; font-size:0.78rem; font-family:monospace; color:#1E1B4B; resize:none;"></textarea>
                    <button type="button" class="sq-master-toggle-btn" id="sqApplySyncCodeBtn" style="margin-top:8px; width:100%; padding:10px; border-color:#7C3AED; color:#7C3AED;">📥 Apply Sync Code</button>
                  </div>
                  <div style="border-top:1px solid #EFEAFD; padding-top:12px;">
                    <p class="sq-sheet-row-title" style="margin-bottom:4px;">☁️ Optional Cloud Vault (Supabase REST)</p>
                    <p class="sq-sheet-row-sub" style="margin-bottom:8px;">${lastCloudSync ? `Last synced: ${new Date(lastCloudSync).toLocaleString()}` : 'Connect your free Supabase project URL & Anon Key for 1-tap cloud sync across devices.'}</p>
                    <input type="text" id="sqCloudUrlInput" value="${savedCloudUrl.replace(/"/g, '&quot;')}" placeholder="https://YOUR-PROJECT.supabase.co" style="width:100%; border:1.5px solid #DDD6FE; border-radius:10px; padding:8px; font-size:0.78rem; margin-bottom:6px;">
                    <input type="password" id="sqCloudKeyInput" value="${savedCloudKey.replace(/"/g, '&quot;')}" placeholder="Supabase Anon Public Key" style="width:100%; border:1.5px solid #DDD6FE; border-radius:10px; padding:8px; font-size:0.78rem; margin-bottom:6px;">
                    <input type="text" id="sqCloudHandleInput" value="${savedCloudId.replace(/"/g, '&quot;')}" placeholder="Sync handle (e.g. aarav_home)" style="width:100%; border:1.5px solid #DDD6FE; border-radius:10px; padding:8px; font-size:0.78rem; margin-bottom:8px;">
                    <div style="display:flex; gap:8px;">
                      <button type="button" class="sq-master-toggle-btn completed" id="sqCloudPushBtn" style="flex:1; padding:9px;">☁️ Push Up</button>
                      <button type="button" class="sq-master-toggle-btn" id="sqCloudPullBtn" style="flex:1; padding:9px; border-color:#7C3AED; color:#7C3AED;">⬇️ Pull Down</button>
                    </div>
                  </div>
                `);
                const saveCloudCfg = () => {
                  const u = (document.getElementById('sqCloudUrlInput')?.value || '').trim();
                  const k = (document.getElementById('sqCloudKeyInput')?.value || '').trim();
                  const h = (document.getElementById('sqCloudHandleInput')?.value || '').trim();
                  try {
                    if (u) localStorage.setItem('sq_cloud_url', u);
                    if (k) localStorage.setItem('sq_cloud_key', k);
                    if (h) localStorage.setItem('sq_cloud_handle', h);
                  } catch (e) {}
                  return { u, k, h };
                };
                document.getElementById('sqCloudPushBtn')?.addEventListener('click', async () => {
                  const { u, k, h } = saveCloudCfg();
                  const r = window.SpeakQuestSyncEngine ? await window.SpeakQuestSyncEngine.pushToCloud(u, k, h) : { ok: false, error: 'Unavailable' };
                  if (typeof showToast === 'function') showToast(r.ok ? 'Synced to Cloud Vault! ☁️' : (r.error || 'Sync failed'), r.ok ? '☁️' : '⚠️');
                });
                document.getElementById('sqCloudPullBtn')?.addEventListener('click', async () => {
                  const { u, k, h } = saveCloudCfg();
                  const r = window.SpeakQuestSyncEngine ? await window.SpeakQuestSyncEngine.pullFromCloud(u, k, h) : { ok: false, error: 'Unavailable' };
                  if (r.ok) closeSqSheet();
                  if (typeof showToast === 'function') showToast(r.ok ? 'Restored from Cloud Vault! ✨' : (r.error || 'Pull failed'), r.ok ? '✨' : '⚠️');
                });
                const copyBtn = document.getElementById('sqCopySyncCodeBtn');
                if (copyBtn) {
                  copyBtn.onclick = () => {
                    const box = document.getElementById('sqSyncCodeExportBox');
                    if (box) {
                      box.select();
                      try { navigator.clipboard?.writeText(box.value); } catch (e) {}
                    }
                    if (typeof showToast === 'function') showToast('Sync code copied! 📋');
                  };
                }
                const applyBtn = document.getElementById('sqApplySyncCodeBtn');
                if (applyBtn) {
                  applyBtn.onclick = () => {
                    const raw = document.getElementById('sqSyncCodeImportBox')?.value || '';
                    const res = window.SpeakQuestSyncEngine ? window.SpeakQuestSyncEngine.importCode(raw) : { ok: false, error: 'Sync engine unavailable' };
                    if (res.ok) {
                      if (typeof syncProgressAnalytics === 'function') syncProgressAnalytics();
                      if (typeof window.syncHomeGoalAndStreak === 'function') window.syncHomeGoalAndStreak();
                      closeSqSheet();
                      if (typeof showToast === 'function') showToast('Progress synced cleanly! ✨');
                    } else {
                      if (typeof showToast === 'function') showToast(res.error || 'Invalid sync code', '⚠️');
                    }
                  };
                }
              };
            }

            const aiKeyBtn = document.getElementById('settAiKeyBtn');
            if (aiKeyBtn) {
              aiKeyBtn.onclick = () => {
                if (sounds?.playPop) sounds.playPop();
                const savedKey = localStorage.getItem('sq_ai_api_key') || '';
                const savedEndpoint = localStorage.getItem('sq_ai_endpoint') || 'https://api.openai.com/v1/chat/completions';
                const savedModel = localStorage.getItem('sq_ai_model') || 'gpt-4o-mini';
                openSqSheet('AI Roleplay Key (Optional) 🤖', `
                  <p class="sq-sheet-row-sub" style="margin-bottom:10px;">SpeakQuest includes an unlimited built-in offline coach. Optionally add your own OpenAI-compatible API key (stored only on this device) for cloud-model roleplay.</p>
                  <label style="display:block; font-size:0.78rem; font-weight:800; color:#4B5563; margin-bottom:4px;">API Key</label>
                  <input type="password" id="sqAiKeyInput" value="${savedKey.replace(/"/g, '&quot;')}" placeholder="sk-... (leave blank for offline coach)" style="width:100%; border:1.5px solid #DDD6FE; border-radius:12px; padding:10px; font-size:0.84rem; margin-bottom:10px;">
                  <label style="display:block; font-size:0.78rem; font-weight:800; color:#4B5563; margin-bottom:4px;">Endpoint URL</label>
                  <input type="text" id="sqAiEndpointInput" value="${savedEndpoint.replace(/"/g, '&quot;')}" style="width:100%; border:1.5px solid #DDD6FE; border-radius:12px; padding:10px; font-size:0.8rem; margin-bottom:10px;">
                  <label style="display:block; font-size:0.78rem; font-weight:800; color:#4B5563; margin-bottom:4px;">Model Name</label>
                  <input type="text" id="sqAiModelInput" value="${savedModel.replace(/"/g, '&quot;')}" style="width:100%; border:1.5px solid #DDD6FE; border-radius:12px; padding:10px; font-size:0.8rem; margin-bottom:12px;">
                  <div style="display:flex; gap:8px;">
                    <button type="button" class="sq-master-toggle-btn completed" id="sqSaveAiKeyBtn" style="flex:1; padding:10px;">Save</button>
                    <button type="button" class="sq-master-toggle-btn" id="sqClearAiKeyBtn" style="padding:10px;">Use Offline</button>
                  </div>
                `);
                document.getElementById('sqSaveAiKeyBtn')?.addEventListener('click', () => {
                  const k = (document.getElementById('sqAiKeyInput')?.value || '').trim();
                  const ep = (document.getElementById('sqAiEndpointInput')?.value || '').trim();
                  const m = (document.getElementById('sqAiModelInput')?.value || '').trim();
                  try {
                    if (k) localStorage.setItem('sq_ai_api_key', k);
                    else localStorage.removeItem('sq_ai_api_key');
                    if (ep) localStorage.setItem('sq_ai_endpoint', ep);
                    if (m) localStorage.setItem('sq_ai_model', m);
                  } catch (e) {}
                  closeSqSheet();
                  if (typeof showToast === 'function') showToast(k ? 'Cloud AI key saved locally! 🤖' : 'Using offline AI coach ✨');
                });
                document.getElementById('sqClearAiKeyBtn')?.addEventListener('click', () => {
                  try { localStorage.removeItem('sq_ai_api_key'); } catch (e) {}
                  closeSqSheet();
                  if (typeof showToast === 'function') showToast('Switched to built-in offline coach ✨');
                });
              };
            }

            const exportBtn = document.getElementById('settExportBackupBtn');
            if (exportBtn) {
              exportBtn.onclick = () => {
                const sqKeys = ['sq_user_name', 'sq_user_avatar', 'sq_user_level', 'sq_user_xp', 'sq_user_streak', 'sq_user_gems', 'sq_vocab_bookmarks', 'sq_course_bookmarks', 'sq_vocab_done', 'sq_vocab_mastered', 'sq_grammar_done', 'sq_conv_done', 'sq_lesson_done', 'sq_course_modules_done', 'sq_listen_clips_done', 'sq_video_notes', 'sq_offline_packs', 'sq_daily_reminders', 'sq_kids_stickers', 'sq_zippy_owned', 'sq_zippy_gear', 'sq_kids_backdrop', 'sq_daily_quest_steps', 'sq_review_queue', 'sq_review_spaced_schedule'];
                const extra = {};
                sqKeys.forEach(k => {
                  const v = localStorage.getItem(k);
                  if (v !== null) extra[k] = v;
                });
                const payload = {
                  appName: 'SpeakQuest',
                  version: '1.1.0',
                  exportedAt: new Date().toISOString(),
                  state: window.appState || {},
                  sqData: extra
                };
                const jsonStr = JSON.stringify(payload, null, 2);
                const fileName = `speakquest-backup-${new Date().toISOString().slice(0, 10)}.json`;
                try {
                  if (navigator.clipboard && navigator.clipboard.writeText) {
                    navigator.clipboard.writeText(jsonStr).catch(() => {});
                  }
                  if (window.SpeakQuestNative) {
                    const b64 = btoa(unescape(encodeURIComponent(jsonStr)));
                    window.SpeakQuestNative.postMessage(JSON.stringify({
                      action: 'saveFile',
                      filename: fileName,
                      mimeType: 'application/json',
                      base64Data: b64
                    }));
                  } else {
                    const blob = new Blob([jsonStr], { type: 'application/json' });
                    const url = URL.createObjectURL(blob);
                    const a = document.createElement('a');
                    a.href = url;
                    a.download = fileName;
                    document.body.appendChild(a);
                    a.click();
                    document.body.removeChild(a);
                    setTimeout(() => URL.revokeObjectURL(url), 1000);
                  }
                } catch (e) {}
                if (sounds?.playSuccessChime) sounds.playSuccessChime();
                if (typeof showToast === 'function') showToast('Progress backup exported & copied! 💾');
              };
            }

            const importBtn = document.getElementById('settImportBackupBtn');
            const importFile = document.getElementById('settImportBackupFile');
            if (importBtn && importFile) {
              importBtn.onclick = () => importFile.click();
              importFile.onchange = (evt) => {
                const file = evt.target.files && evt.target.files[0];
                if (!file) return;
                const reader = new FileReader();
                reader.onload = () => {
                  try {
                    const data = JSON.parse(String(reader.result || '{}'));
                    if (!data || (!data.state && !data.sqData)) throw new Error('Invalid backup');
                    if (data.state && typeof saveState === 'function') {
                      window.appState = { ...(window.appState || {}), ...data.state };
                      saveState(window.appState);
                    }
                    if (data.sqData && typeof data.sqData === 'object') {
                      Object.entries(data.sqData).forEach(([k, v]) => {
                        if (k.startsWith('sq_') && typeof v === 'string') {
                          localStorage.setItem(k, v);
                        }
                      });
                    }
                    syncProfileIdentityUI();
                    if (typeof window.syncProgressAnalytics === 'function') window.syncProgressAnalytics();
                    if (typeof window.refreshMultiLevelLessons === 'function') window.refreshMultiLevelLessons();
                    if (typeof window.refreshStep3Courses === 'function') window.refreshStep3Courses();
                    if (typeof updateStatsUI === 'function') updateStatsUI();
                    closeSqSheet();
                    if (sounds?.playSuccessChime) sounds.playSuccessChime();
                    if (typeof showToast === 'function') showToast('Progress restored cleanly! ✨');
                  } catch (err) {
                    if (typeof showToast === 'function') showToast('Could not read backup JSON file', '⚠️');
                  }
                };
                reader.readAsText(file);
              };
            }

            const resetBtn = document.getElementById('settResetDataBtn');
            if (resetBtn) {
              let armed = false;
              resetBtn.onclick = () => {
                if (!armed) {
                  armed = true;
                  resetBtn.textContent = 'Confirm?';
                  resetBtn.style.background = '#FEE2E2';
                  setTimeout(() => {
                    armed = false;
                    if (resetBtn) { resetBtn.textContent = 'Reset'; resetBtn.style.background = ''; }
                  }, 3500);
                  return;
                }
                try {
                  Object.keys(localStorage).forEach(k => {
                    if (k.startsWith('sq_') || k.startsWith('funlingo_')) {
                      localStorage.removeItem(k);
                    }
                  });
                } catch (e) {}
                closeSqSheet();
                if (typeof showToast === 'function') showToast('All progress reset cleanly. Reloading...', '🔄');
                setTimeout(() => window.location.reload(), 450);
              };
            }
          });

        const rowPrivacy = document.getElementById('menuRowPrivacy');
        if (rowPrivacy) {
          rowPrivacy.onclick = () => {
            openSqSheet('Privacy & Data Policy 🛡️', `
              <div class="sq-sheet-row">
                <div>
                  <p class="sq-sheet-row-title">🎤 Microphone & Voice Scoring</p>
                  <p class="sq-sheet-row-sub">Mic audio is used strictly when you tap Speak to score pronunciation on your device. SpeakQuest never records or uploads voice audio to third-party servers.</p>
                </div>
              </div>
              <div class="sq-sheet-row">
                <div>
                  <p class="sq-sheet-row-title">💾 Local Offline Storage &amp; Sync</p>
                  <p class="sq-sheet-row-sub">Your profile, account credentials (salted hash), XP, streak, bookmarks, and notes stay locally on your device. Portable SQ1: sync codes only move when you copy them. Zero ads and zero tracking SDKs.</p>
                </div>
              </div>
              <div class="sq-sheet-row">
                <div>
                  <p class="sq-sheet-row-title">🤖 Optional Cloud AI Key</p>
                  <p class="sq-sheet-row-sub">AI Roleplay runs 100% offline by default. Only if you add your own API key in Settings are roleplay replies sent to your chosen endpoint.</p>
                </div>
              </div>
              <div class="sq-sheet-row">
                <div>
                  <p class="sq-sheet-row-title">🔔 On-Device Reminders &amp; Contact</p>
                  <p class="sq-sheet-row-sub">Daily practice alerts run locally on Android. Support: support@speakquest.app</p>
                </div>
              </div>
            `);
          };
        }

        // 7. Menu Row 5: Help & Support -> FAQs & Audio Diagnostic
        const rowHelp = document.getElementById('menuRowHelp');
        if (rowHelp) {
          rowHelp.onclick = () => {
            openSqSheet('Help & Support ❓', `
              <div class="sq-sheet-row">
                <div>
                  <p class="sq-sheet-row-title">🎤 How does Voice Practice work?</p>
                  <p class="sq-sheet-row-sub">Tap "Listen" to hear native pacing, then tap "Tap to Speak" and read aloud naturally.</p>
                </div>
              </div>
              <div class="sq-sheet-row">
                <div>
                  <p class="sq-sheet-row-title">📊 Switching Beginner / Intermediate / Advanced</p>
                  <p class="sq-sheet-row-sub">Use the level bar on any Vocabulary, Grammar, Conversation, or Game screen—or tap your Level Card on Profile.</p>
                </div>
              </div>
              <div class="sq-sheet-row">
                <div>
                  <p class="sq-sheet-row-title">🔊 Voice Audio Check</p>
                  <p class="sq-sheet-row-sub">Verify your device speaker & speech synthesis are active.</p>
                </div>
                <button class="sq-master-toggle-btn completed" id="helpAudioTestBtn">Test Audio</button>
              </div>
            `);
            const testBtn = document.getElementById('helpAudioTestBtn');
            if (testBtn) {
              testBtn.onclick = () => {
                if ('speechSynthesis' in window) {
                  window.speechSynthesis.cancel();
                  const u = new SpeechSynthesisUtterance('SpeakQuest voice audio is crystal clear and ready!');
                  u.lang = 'en-US';
                  window.speechSynthesis.speak(u);
                }
                if (typeof showToast === 'function') showToast('Playing test phrase 🔊');
              };
            }
          };
        }
      }

      if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', wireScreens13_14_15);
      } else {
        setTimeout(wireScreens13_14_15, 400);
      }
    })();

// Fix View All & Challenge Banner Click Wiring
    document.addEventListener('DOMContentLoaded', () => {
      const viewAll = document.getElementById('learningViewAllBtn');
      if (viewAll) {
        viewAll.onclick = function() {
          if (sounds && sounds.playPop) sounds.playPop();
          switchScreen('learnCourses');
        };
      }

      const challengeBanner = document.getElementById('fluencyChallengeBanner');
      if (challengeBanner) {
        challengeBanner.onclick = function() {
          if (sounds && sounds.playBubble) sounds.playBubble();
          switchScreen('fluencyChallenge');
        };
      }

      const challengeJoin = document.getElementById('challengeJoinBtn');
      if (challengeJoin) {
        challengeJoin.onclick = function(e) {
          e.stopPropagation();
          if (sounds && sounds.playBubble) sounds.playBubble();
          switchScreen('fluencyChallenge');
        };
      }
    });

    /* ==========================================================================
       GAMES ARENA ENGINE: WORD BLITZ, SENTENCE SCRAMBLE & VOICE ECHO
       ========================================================================== */
    (function initGamesArenaModule() {
      // Game Datasets by Fluency Level
      const GAMES_DATA = {
        beginner: {
          label: "Beginner 🌱",
          wordPairs: [
            { en: "Hello", match: "Greeting", id: 1 },
            { en: "Water", match: "Drink liquid", id: 2 },
            { en: "Book", match: "Reading material", id: 3 },
            { en: "Happy", match: "Feeling joyful", id: 4 },
            { en: "Friend", match: "Companion", id: 5 },
            { en: "House", match: "Place to live", id: 6 },
            { en: "Morning", match: "Early daytime", id: 7 },
            { en: "Food", match: "Things to eat", id: 8 }
          ],
          scrambleSentences: [
            { prompt: "Ask about someone's day politely", answer: ["How", "are", "you", "doing", "today", "?"] },
            { prompt: "Ask for the train station location", answer: ["Where", "is", "the", "train", "station", "?"] },
            { prompt: "Express a drink preference", answer: ["I", "would", "like", "a", "cup", "of", "tea", "."] },
            { prompt: "Talk about daily habits", answer: ["She", "reads", "books", "every", "evening", "."] }
          ],
          voicePhrases: [
            "Hello! Good morning, how are you?",
            "Where is the nearest bus stop?",
            "Thank you very much for your kind help!"
          ],
          grammarQuestions: [
            { q: "She ___ to school every morning.", options: ["walk", "walks", "walking"], correct: 1, explain: "Singular third-person subjects (he, she, it) take -s in the simple present tense: 'She walks'." },
            { q: "___ is the nearest railway station?", options: ["Where", "Who", "Which"], correct: 0, explain: "'Where' asks about a location or place. 'Who' is for people and 'Which' is for limited choices." },
            { q: "I ___ a cup of hot tea, please.", options: ["wants", "would like", "liking"], correct: 1, explain: "'Would like' is the polite way to request something. 'I' never takes '-s' ('wants' is wrong)." },
            { q: "They ___ playing cricket right now.", options: ["is", "are", "am"], correct: 1, explain: "Plural subject 'They' pairs with 'are' in the present continuous tense ('They are playing')." },
            { q: "Good morning! How ___ you today?", options: ["is", "are", "be"], correct: 1, explain: "'You' always uses the plural verb 'are', whether speaking to one person or a group." }
          ]
        },
        intermediate: {
          label: "Intermediate 🚀",
          wordPairs: [
            { en: "Confident", match: "Self-assured", id: 1 },
            { en: "Departure", match: "Leaving on trip", id: 2 },
            { en: "Fluency", match: "Smooth speaking", id: 3 },
            { en: "Luggage", match: "Travel suitcases", id: 4 },
            { en: "Colleague", match: "Work coworker", id: 5 },
            { en: "Appointment", match: "Scheduled meeting", id: 6 },
            { en: "Opportunity", match: "Favorable chance", id: 7 },
            { en: "Boarding", match: "Entering aircraft", id: 8 }
          ],
          scrambleSentences: [
            { prompt: "Ask for directions to the metro station", answer: ["Can", "you", "tell", "me", "the", "way", "to", "the", "metro", "station", "?"] },
            { prompt: "Politely request your airline boarding pass", answer: ["Could", "I", "have", "my", "flight", "boarding", "pass", "please", "?"] },
            { prompt: "Describe your language learning streak", answer: ["I", "have", "been", "practicing", "English", "for", "three", "months", "."] },
            { prompt: "Make a polite lunch invitation", answer: ["Would", "you", "like", "to", "join", "us", "for", "lunch", "today", "?"] }
          ],
          voicePhrases: [
            "Can you tell me the way to the metro station?",
            "Could I have my flight boarding pass please?",
            "I have finished all my important tasks for today."
          ],
          grammarQuestions: [
            { q: "She ___ visited Delhi twice this year.", options: ["has", "have", "having"], correct: 0, explain: "Present perfect with singular 'She' requires 'has + past participle' ('She has visited')." },
            { q: "We have been living here ___ five years.", options: ["since", "for", "from"], correct: 1, explain: "Use 'for' with a duration of time ('five years') and 'since' with a starting point ('2021')." },
            { q: "___ you tell me the way to the metro?", options: ["Could", "May", "Have"], correct: 0, explain: "'Could you...' is standard for polite requests. 'May you' is not used to ask someone for help." },
            { q: "If it rains tomorrow, we ___ stay indoors.", options: ["will", "would have", "were"], correct: 0, explain: "First conditional (real future possibility): 'If + present simple, will + base verb'." },
            { q: "I look forward to ___ from you soon.", options: ["hear", "hearing", "heard"], correct: 1, explain: "Here 'to' is a preposition, so it must be followed by a gerund (-ing verb): 'looking forward to hearing'." }
          ]
        },
        advanced: {
          label: "Advanced 👑",
          wordPairs: [
            { en: "Eloquent", match: "Expressive & fluent", id: 1 },
            { en: "Pragmatic", match: "Sensible & practical", id: 2 },
            { en: "Consensus", match: "General agreement", id: 3 },
            { en: "Negotiate", match: "Confer to agree", id: 4 },
            { en: "Perceptive", match: "Having keen insight", id: 5 },
            { en: "Discrepancy", match: "Unexpected difference", id: 6 },
            { en: "Substantiate", match: "Provide evidence for", id: 7 },
            { en: "Formidable", match: "Inspiring great respect", id: 8 }
          ],
          scrambleSentences: [
            { prompt: "Express need for agreement before continuing", answer: ["We", "need", "to", "reach", "a", "consensus", "before", "moving", "forward", "."] },
            { prompt: "Describe an impressive speech", answer: ["His", "presentation", "was", "both", "articulate", "and", "persuasive", "."] },
            { prompt: "Describe strategic problem-solving", answer: ["The", "team", "is", "seeking", "pragmatic", "solutions", "to", "the", "challenge", "."] }
          ],
          voicePhrases: [
            "We need to reach a consensus before moving forward.",
            "His presentation was both articulate and remarkably persuasive.",
            "She handled the negotiation with extraordinary diplomacy."
          ],
          grammarQuestions: [
            { q: "Had we known earlier, we ___ acted swiftly.", options: ["would have", "will have", "had"], correct: 0, explain: "Inverted third conditional ('Had we known...' = 'If we had known...') pairs with 'would have + past participle'." },
            { q: "Scarcely had the meeting begun ___ the lights flickered.", options: ["when", "than", "then"], correct: 0, explain: "'Scarcely ... when' and 'Hardly ... when' are fixed correlative pairs ('than' only goes with 'No sooner')." },
            { q: "The committee reached a unanimous ___ after hours of debate.", options: ["consensus", "contention", "conjecture"], correct: 0, explain: "'Consensus' means general agreement—matching 'unanimous' (everyone in full agreement)." },
            { q: "Not only ___ articulate, but he was also persuasive.", options: ["he was", "was he", "did he"], correct: 1, explain: "Negative adverbials like 'Not only' at the start of a clause trigger subject-verb inversion: 'was he'." },
            { q: "Her remarks were ___ to the board's strategy.", options: ["pivotal", "trivial", "ambiguous"], correct: 0, explain: "'Pivotal' means critically important and central to success, fitting formal board strategy." }
          ]
        }
      };

      // State
      let currentLevel = localStorage.getItem('sq_user_level') || 'intermediate';
      if (!GAMES_DATA[currentLevel]) currentLevel = 'intermediate';
      let currentMode = 'blitz';
      let userXP = parseInt(localStorage.getItem('sq_user_xp') || '0');
      let userGems = parseInt(localStorage.getItem('sq_user_gems') || '10');

      // Grammar Rush State
      let grammarQIndex = 0;
      let grammarScore = 0;
      let grammarStreak = 0;
      let grammarLocked = false;

      // Blitz State
      let blitzTimerInterval = null;
      let blitzTimeRemaining = 45;
      let blitzScore = 0;
      let blitzCombo = 1;
      let blitzSelectedCard = null;
      let blitzMatchedPairs = 0;

      // Scramble State
      let scrambleCurrentSentenceIndex = 0;
      let scramblePlacedWords = [];
      let scrambleOriginalSentence = [];

      // Voice Echo State
      let voiceCurrentPhraseIndex = 0;
      let voiceIsListening = false;

      // XP & Gem Reward Helper
      function addRewards(xpGained, gemsGained, title, subtitle) {
        userXP += xpGained;
        userGems += gemsGained;
        try {
          localStorage.setItem('sq_user_xp', userXP.toString());
          localStorage.setItem('sq_user_gems', userGems.toString());
        } catch(e) {}

        const xpEl = document.getElementById('gamesArenaXpVal');
        if (xpEl) xpEl.textContent = userXP.toLocaleString();
        if (window.SpeakQuestProgressEngine) {
          window.SpeakQuestProgressEngine.recordSession(xpGained, title || 'Games Arena Challenge', 'game');
        }
        if (typeof window.markDailyQuestStep === 'function') window.markDailyQuestStep('play');
        if (typeof window.syncHomeGoalAndStreak === 'function') window.syncHomeGoalAndStreak();

        const titleEl = document.getElementById('rewardModalTitle');
        const descEl = document.getElementById('rewardModalDesc');
        const xpRewardEl = document.getElementById('rewardEarnedXp');
        const gemsRewardEl = document.getElementById('rewardEarnedGems');
        const modal = document.getElementById('gameRewardModal');

        if (titleEl) titleEl.textContent = title || "Round Complete!";
        if (descEl) descEl.textContent = subtitle || "You mastered this challenge!";
        if (xpRewardEl) xpRewardEl.textContent = `+${xpGained} XP`;
        if (gemsRewardEl) gemsRewardEl.textContent = `+${gemsGained} Gems`;

        const reviewBtn = document.getElementById('rewardReviewMistakesBtn');
        if (reviewBtn) {
          const qCount = window.SpeakQuestReviewEngine ? window.SpeakQuestReviewEngine.getAll().length : 0;
          if (qCount > 0) {
            reviewBtn.textContent = `🔁 Review ${qCount} Mistake${qCount === 1 ? '' : 's'} Now (+10 XP)`;
            reviewBtn.style.display = 'block';
          } else {
            reviewBtn.style.display = 'none';
          }
        }

        if (typeof window.renderZippyTo === 'function') {
          window.renderZippyTo('rewardZippyMount', 'excited', 64);
        }
        if (typeof triggerConfetti === 'function') triggerConfetti();
        if (window.sounds && sounds.playSuccessChime) sounds.playSuccessChime();
        if (window.SpeakQuestAuthEngine) window.SpeakQuestAuthEngine.recordGuestGameRound();

        if (modal) modal.classList.add('active');
      }

      function syncRivalRaceBar(fillId, diffId, scoreVal, targetPts, rivalName) {
        const fillEl = document.getElementById(fillId);
        const diffEl = document.getElementById(diffId);
        const pct = Math.min(100, Math.max(6, Math.round((scoreVal / targetPts) * 100)));
        if (fillEl) fillEl.style.width = `${pct}%`;
        if (diffEl) {
          if (scoreVal >= targetPts) diffEl.textContent = `🏆 You passed ${rivalName}! (+${scoreVal - targetPts} lead)`;
          else diffEl.textContent = `${targetPts - scoreVal} pts to catch ${rivalName}!`;
        }
      }

      // -------------------------------------------------------------
      // 1. WORD MATCH BLITZ
      // -------------------------------------------------------------
      function initWordBlitz() {
        const grid = document.getElementById('blitzCardsGrid');
        if (!grid) return;

        clearInterval(blitzTimerInterval);
        blitzTimeRemaining = 45;
        blitzScore = 0;
        blitzCombo = 1;
        blitzSelectedCard = null;
        blitzMatchedPairs = 0;
        syncRivalRaceBar('blitzRivalFill', 'blitzRivalDiffText', 0, 160, 'Riya');

        const timerEl = document.getElementById('blitzTimer');
        const scoreEl = document.getElementById('blitzScore');
        const comboEl = document.getElementById('blitzCombo');

        if (timerEl) timerEl.textContent = `${blitzTimeRemaining}s`;
        if (scoreEl) scoreEl.textContent = blitzScore;
        if (comboEl) comboEl.textContent = `x${blitzCombo}`;

        const dataset = GAMES_DATA[currentLevel].wordPairs;
        // Pick 4 random pairs (8 cards)
        const shuffledPairs = [...dataset].sort(() => Math.random() - 0.5).slice(0, 4);

        const cardItems = [];
        shuffledPairs.forEach(pair => {
          cardItems.push({ text: pair.en, pairId: pair.id, type: 'word' });
          cardItems.push({ text: pair.match, pairId: pair.id, type: 'match' });
        });
        cardItems.sort(() => Math.random() - 0.5);

        grid.innerHTML = '';
        cardItems.forEach(item => {
          const card = document.createElement('div');
          card.className = 'blitz-card';
          card.textContent = item.text;
          card.dataset.pairId = item.pairId;
          card.dataset.type = item.type;

          card.onclick = () => onBlitzCardClick(card);
          grid.appendChild(card);
        });

        // Start Timer
        blitzTimerInterval = setInterval(() => {
          blitzTimeRemaining--;
          if (timerEl) timerEl.textContent = `${blitzTimeRemaining}s`;
          if (blitzTimeRemaining <= 0) {
            clearInterval(blitzTimerInterval);
            addRewards(blitzScore, 2, "Time's Up!", `You scored ${blitzScore} pts in Word Blitz!`);
          }
        }, 1000);
      }

      function onBlitzCardClick(card) {
        if (card.classList.contains('matched') || card.classList.contains('selected')) return;

        if (window.sounds && sounds.playBubble) sounds.playBubble();

        if (!blitzSelectedCard) {
          // First card selected
          blitzSelectedCard = card;
          card.classList.add('selected');
        } else {
          // Second card selected
          const card1 = blitzSelectedCard;
          const card2 = card;
          card2.classList.add('selected');

          const isMatch = (card1.dataset.pairId === card2.dataset.pairId) && (card1.dataset.type !== card2.dataset.type);

          if (isMatch) {
            // Match success!
            setTimeout(() => {
              card1.classList.remove('selected');
              card2.classList.remove('selected');
              card1.classList.add('matched');
              card2.classList.add('matched');

              blitzMatchedPairs++;
              blitzScore += 25 * blitzCombo;
              blitzCombo = Math.min(blitzCombo + 1, 4);

              const scoreEl = document.getElementById('blitzScore');
              const comboEl = document.getElementById('blitzCombo');
              if (scoreEl) scoreEl.textContent = blitzScore;
              if (comboEl) comboEl.textContent = `x${blitzCombo} Combo`;
              syncRivalRaceBar('blitzRivalFill', 'blitzRivalDiffText', blitzScore, 160, 'Riya');

              if (window.sounds && sounds.playCorrect) sounds.playCorrect();

              // Pronounce the word aloud
              const wordText = card1.dataset.type === 'word' ? card1.textContent : card2.textContent;
              if (window.speechSynthesis) {
                const utter = new SpeechSynthesisUtterance(wordText);
                utter.lang = 'en-US';
                window.speechSynthesis.speak(utter);
              }

              blitzSelectedCard = null;

              // Check round win
              if (blitzMatchedPairs === 4) {
                clearInterval(blitzTimerInterval);
                const timeBonus = blitzTimeRemaining * 2;
                blitzScore += timeBonus;
                if (scoreEl) scoreEl.textContent = blitzScore;

                setTimeout(() => {
                  addRewards(blitzScore, 5, "Blitz Grid Cleared! ⚡", `Flawless matching! +${timeBonus} time bonus!`);
                }, 400);
              }
            }, 180);
          } else {
            // Wrong match — enqueue into Smart Review
            if (window.SpeakQuestReviewEngine) {
              const pairObj = (GAMES_DATA[currentLevel]?.wordPairs || []).find(p => p.en === card1.textContent || p.match === card1.textContent || p.en === card2.textContent || p.match === card2.textContent);
              if (pairObj) {
                window.SpeakQuestReviewEngine.enqueue({
                  id: 'blitz_' + currentLevel + '_' + pairObj.id,
                  type: 'vocab',
                  title: pairObj.en,
                  answer: `${pairObj.en} = ${pairObj.match}`,
                  explain: `'${pairObj.en}' matches with '${pairObj.match}' in ${GAMES_DATA[currentLevel].label}.`
                });
              }
            }
            setTimeout(() => {
              card1.classList.add('wrong');
              card2.classList.add('wrong');
              if (window.sounds && sounds.playPop) sounds.playPop();

              setTimeout(() => {
                card1.classList.remove('selected', 'wrong');
                card2.classList.remove('selected', 'wrong');
                blitzCombo = 1;
                const comboEl = document.getElementById('blitzCombo');
                if (comboEl) comboEl.textContent = `x1`;
                blitzSelectedCard = null;
              }, 400);
            }, 180);
          }
        }
      }

      // -------------------------------------------------------------
      // 2. SENTENCE SCRAMBLE
      // -------------------------------------------------------------
      function initSentenceScramble() {
        const sentenceList = GAMES_DATA[currentLevel].scrambleSentences;
        const currentData = sentenceList[scrambleCurrentSentenceIndex % sentenceList.length];

        const hintEl = document.getElementById('scrambleHintText');
        const levelTag = document.getElementById('scrambleLevelTag');
        const dropZone = document.getElementById('scrambleAnswerZone');
        const wordBank = document.getElementById('scrambleWordBank');

        if (hintEl) hintEl.textContent = currentData.prompt;
        if (levelTag) levelTag.textContent = `• ${GAMES_DATA[currentLevel].label}`;

        scrambleOriginalSentence = currentData.answer;
        scramblePlacedWords = [];

        if (dropZone) {
          dropZone.classList.remove('correct');
          dropZone.innerHTML = '<span style="color: #94A3B8; font-size: 0.85rem; width: 100%; text-align: center;">Tap words below to form the sentence</span>';
        }

        if (wordBank) {
          wordBank.innerHTML = '';
          // Shuffle words
          const bankWords = [...currentData.answer].sort(() => Math.random() - 0.5);
          bankWords.forEach((word, idx) => {
            const chip = document.createElement('button');
            chip.className = 'scramble-chip';
            chip.textContent = word;
            chip.onclick = () => onBankChipClick(chip, word);
            wordBank.appendChild(chip);
          });
        }
      }

      function onBankChipClick(chip, word) {
        if (chip.classList.contains('used')) return;

        if (window.sounds && sounds.playBubble) sounds.playBubble();

        chip.classList.add('used');
        scramblePlacedWords.push({ word, chipRef: chip });
        renderPlacedWords();
      }

      function onPlacedChipClick(index) {
        if (window.sounds && sounds.playPop) sounds.playPop();

        const item = scramblePlacedWords[index];
        if (item && item.chipRef) {
          item.chipRef.classList.remove('used');
        }
        scramblePlacedWords.splice(index, 1);
        renderPlacedWords();
      }

      function renderPlacedWords() {
        const dropZone = document.getElementById('scrambleAnswerZone');
        if (!dropZone) return;

        dropZone.classList.remove('correct');
        dropZone.innerHTML = '';

        if (scramblePlacedWords.length === 0) {
          dropZone.innerHTML = '<span style="color: #94A3B8; font-size: 0.85rem; width: 100%; text-align: center;">Tap words below to form the sentence</span>';
          return;
        }

        scramblePlacedWords.forEach((item, idx) => {
          const pill = document.createElement('button');
          pill.className = 'scramble-chip in-answer';
          pill.textContent = item.word;
          pill.title = 'Tap to remove';
          pill.onclick = () => onPlacedChipClick(idx);
          dropZone.appendChild(pill);
        });

        // Auto-check if all words are placed
        if (scramblePlacedWords.length === scrambleOriginalSentence.length) {
          checkSentenceAnswer();
        }
      }

      function checkSentenceAnswer() {
        const dropZone = document.getElementById('scrambleAnswerZone');
        const formedSentence = scramblePlacedWords.map(i => i.word).join(' ');
        const correctSentence = scrambleOriginalSentence.join(' ');

        if (formedSentence === correctSentence) {
          // Correct!
          if (dropZone) dropZone.classList.add('correct');
          const pills = dropZone.querySelectorAll('.scramble-chip.in-answer');
          pills.forEach(p => p.classList.add('correct'));

          if (window.sounds && sounds.playCorrect) sounds.playCorrect();

          // Speak full sentence aloud in native natural English!
          if (window.speechSynthesis) {
            const utter = new SpeechSynthesisUtterance(formedSentence);
            utter.lang = 'en-US';
            utter.rate = 0.95;
            window.speechSynthesis.speak(utter);
          }

          setTimeout(() => {
            scrambleCurrentSentenceIndex++;
            addRewards(40, 4, "Sentence Solved! 🧩", `"${correctSentence}"`);
          }, 800);
        } else {
          // Incorrect
          if (window.sounds && sounds.playPop) sounds.playPop();
          if (dropZone) {
            dropZone.style.borderColor = '#EF4444';
            setTimeout(() => {
              dropZone.style.borderColor = '';
            }, 600);
          }
        }
      }

      // -------------------------------------------------------------
      // 3. VOICE ECHO ARENA
      // -------------------------------------------------------------
      function initVoiceEcho() {
        const phraseList = GAMES_DATA[currentLevel].voicePhrases;
        const targetPhrase = phraseList[voiceCurrentPhraseIndex % phraseList.length];

        const phraseEl = document.getElementById('voiceEchoTargetText');
        const scoreMeter = document.getElementById('voiceScoreMeter');
        const micBtn = document.getElementById('voiceEchoMicBtn');

        if (phraseEl) phraseEl.textContent = `"${targetPhrase}"`;
        if (scoreMeter) scoreMeter.style.display = 'none';
        if (micBtn) micBtn.classList.remove('listening');
        voiceIsListening = false;
      }

      function playVoiceTargetAudio() {
        const phraseList = GAMES_DATA[currentLevel].voicePhrases;
        const targetPhrase = phraseList[voiceCurrentPhraseIndex % phraseList.length];
        if (window.speechSynthesis) {
          const utter = new SpeechSynthesisUtterance(targetPhrase);
          utter.lang = 'en-US';
          utter.rate = 0.92;
          window.speechSynthesis.speak(utter);
        }
      }

      function toggleVoiceRecognition() {
        const micBtn = document.getElementById('voiceEchoMicBtn');
        const scoreMeter = document.getElementById('voiceScoreMeter');
        const scoreVal = document.getElementById('voiceScoreVal');
        const scoreFeedback = document.getElementById('voiceScoreFeedback');
        const phraseList = GAMES_DATA[currentLevel].voicePhrases;
        const targetPhrase = phraseList[voiceCurrentPhraseIndex % phraseList.length];

        if (!voiceIsListening) {
          voiceIsListening = true;
          if (micBtn) micBtn.classList.add('listening');
          if (scoreMeter) scoreMeter.style.display = 'block';
          if (scoreVal) scoreVal.textContent = 'Listening... 🎙️';
          if (scoreFeedback) scoreFeedback.textContent = 'Speak aloud cleanly now.';
          if (window.sounds && sounds.playBubble) sounds.playBubble();

          if (window.SpeakQuestSpeechEngine) {
            window.SpeakQuestSpeechEngine.capture(targetPhrase, {
              onInterim: (heard) => {
                if (scoreFeedback) scoreFeedback.textContent = `Heard: "${heard}"`;
              },
              onResult: (evalRes) => {
                voiceIsListening = false;
                if (micBtn) micBtn.classList.remove('listening');
                const stars = evalRes.pct >= 85 ? '⭐⭐⭐' : (evalRes.pct >= 60 ? '⭐⭐' : '⭐');
                if (scoreVal) scoreVal.textContent = `${evalRes.pct}% Match! ${stars}`;
                if (scoreFeedback) scoreFeedback.innerHTML = evalRes.highlightedHtml;
                if (evalRes.pct < 80 && window.SpeakQuestReviewEngine) {
                  window.SpeakQuestReviewEngine.enqueue({
                    id: 've_' + targetPhrase.slice(0, 28).toLowerCase().replace(/[^a-z0-9]+/g, '_'),
                    type: 'speaking',
                    title: targetPhrase,
                    answer: targetPhrase,
                    explain: `Voice Echo scored ${evalRes.pct}% (${evalRes.matched}/${evalRes.total} words). Practice speaking each word distinctly.`
                  });
                }
                addRewards(45, 5, 'Voice Echo Complete! 🎙️', `Matched ${evalRes.matched} of ${evalRes.total} words (${evalRes.pct}%)!`);
              },
              onFallback: (reason) => {
                voiceIsListening = false;
                if (micBtn) micBtn.classList.remove('listening');
                if (scoreVal) scoreVal.textContent = 'Guided Practice Complete! ⭐';
                if (scoreFeedback) scoreFeedback.textContent = reason;
                addRewards(35, 3, 'Voice Echo Practice 🎙️', reason);
              }
            });
          }
        } else {
          voiceIsListening = false;
          if (micBtn) micBtn.classList.remove('listening');
          if (window.SpeakQuestSpeechEngine) window.SpeakQuestSpeechEngine.stop();
        }
      }

      // -------------------------------------------------------------
      // 4. GRAMMAR RUSH QUIZ
      // -------------------------------------------------------------
      let grammarAutoTimer = null;

      function advanceGrammarQuestion() {
        if (grammarAutoTimer) { clearTimeout(grammarAutoTimer); grammarAutoTimer = null; }
        grammarLocked = false;
        grammarQIndex++;
        const qList = GAMES_DATA[currentLevel].grammarQuestions;
        if (grammarQIndex >= qList.length) {
          addRewards(grammarScore + 20, 5, "Grammar Rush Complete! 🔥", `Finished ${qList.length} challenges at ${GAMES_DATA[currentLevel].label} level!`);
        } else {
          renderGrammarRushQuestion();
        }
      }

      function initGrammarRush() {
        if (grammarAutoTimer) { clearTimeout(grammarAutoTimer); grammarAutoTimer = null; }
        grammarQIndex = 0;
        grammarScore = 0;
        grammarStreak = 0;
        grammarLocked = false;
        syncRivalRaceBar('grammarRivalFill', 'grammarRivalDiffText', 0, 180, 'Kabir');
        renderGrammarRushQuestion();
      }

      function renderGrammarRushQuestion() {
        if (grammarAutoTimer) { clearTimeout(grammarAutoTimer); grammarAutoTimer = null; }
        const qList = GAMES_DATA[currentLevel].grammarQuestions;
        const qData = qList[grammarQIndex % qList.length];

        const qNumEl = document.getElementById('grammarRushQNum');
        const streakEl = document.getElementById('grammarRushStreak');
        const scoreEl = document.getElementById('grammarRushScore');
        const levelTag = document.getElementById('grammarRushLevelTag');
        const qTextEl = document.getElementById('grammarRushQuestionText');
        const optsWrap = document.getElementById('grammarRushOptions');
        const explainBox = document.getElementById('grammarRushExplainBox');

        if (explainBox) explainBox.style.display = 'none';
        if (qNumEl) qNumEl.textContent = `${grammarQIndex + 1} / ${qList.length}`;
        if (streakEl) streakEl.textContent = `Streak: ${grammarStreak}`;
        if (scoreEl) scoreEl.textContent = `${grammarScore} pts`;
        if (levelTag) levelTag.textContent = `• ${GAMES_DATA[currentLevel].label}`;
        if (qTextEl) qTextEl.textContent = qData.q;

        if (optsWrap) {
          optsWrap.innerHTML = '';
          qData.options.forEach((optText, idx) => {
            const btn = document.createElement('button');
            btn.className = 'grammar-option-btn';
            btn.innerHTML = `<span>${String.fromCharCode(65 + idx)}. ${optText}</span>`;
            btn.onclick = () => onGrammarOptionClick(btn, idx, qData);
            optsWrap.appendChild(btn);
          });
        }
      }

      function onGrammarOptionClick(btn, selectedIdx, qDataOrCorrectIdx) {
        if (grammarLocked) return;
        grammarLocked = true;

        const qList = GAMES_DATA[currentLevel].grammarQuestions;
        const qData = (typeof qDataOrCorrectIdx === 'object' && qDataOrCorrectIdx)
          ? qDataOrCorrectIdx
          : qList[grammarQIndex % qList.length];
        const correctIdx = typeof qDataOrCorrectIdx === 'number' ? qDataOrCorrectIdx : qData.correct;
        const isCorrect = selectedIdx === correctIdx;

        const allBtns = document.querySelectorAll('#grammarRushOptions .grammar-option-btn');
        if (isCorrect) {
          btn.classList.add('correct');
          btn.innerHTML += ' <span>✓</span>';
          grammarStreak++;
          grammarScore += 20 * Math.min(grammarStreak, 3);
          syncRivalRaceBar('grammarRivalFill', 'grammarRivalDiffText', grammarScore, 180, 'Kabir');
          if (window.sounds && sounds.playCorrect) sounds.playCorrect();
        } else {
          btn.classList.add('wrong');
          btn.innerHTML += ' <span>✕</span>';
          if (allBtns[correctIdx]) {
            allBtns[correctIdx].classList.add('correct');
            allBtns[correctIdx].innerHTML += ' <span>✓</span>';
          }
          grammarStreak = 0;
          if (window.sounds && sounds.playPop) sounds.playPop();
          if (window.SpeakQuestReviewEngine && qData) {
            window.SpeakQuestReviewEngine.enqueue({
              id: 'gr_' + currentLevel + '_' + grammarQIndex,
              type: 'grammar',
              title: qData.q,
              answer: qData.options[correctIdx] || '',
              explain: qData.explain || ''
            });
          }
        }

        const explainBox = document.getElementById('grammarRushExplainBox');
        const explainBadge = document.getElementById('grammarExplainBadge');
        const explainText = document.getElementById('grammarExplainText');
        const nextBtn = document.getElementById('grammarRushNextBtn');
        if (explainBox && explainText) {
          const correctWord = qData?.options?.[correctIdx] || '';
          explainText.textContent = qData?.explain || `Correct choice: "${correctWord}".`;
          if (explainBadge) {
            explainBadge.textContent = isCorrect ? '✨ Correct — Grammar Tip' : '💡 Explain My Answer';
            explainBadge.style.color = isCorrect ? '#059669' : '#7C3AED';
          }
          explainBox.style.display = 'block';
        }
        if (nextBtn) {
          nextBtn.onclick = advanceGrammarQuestion;
        }

        if (isCorrect) {
          grammarAutoTimer = setTimeout(advanceGrammarQuestion, 1300);
        }
      }

      // Sync XP and Fluency Level globally
      function syncLevelAndXpDisplay() {
        const xpEl = document.getElementById('gamesArenaXpVal');
        if (xpEl) xpEl.textContent = userXP.toLocaleString();
        if (typeof window.syncHomeGoalAndStreak === 'function') window.syncHomeGoalAndStreak();

        const levelDisplayMap = { beginner: 'Beginner', intermediate: 'Intermediate', advanced: 'Advanced' };
        document.querySelectorAll('.level-text-val').forEach(el => {
          el.textContent = levelDisplayMap[currentLevel] || 'Intermediate';
        });

        document.querySelectorAll('.games-level-btn').forEach(b => {
          b.classList.toggle('active', b.dataset.level === currentLevel);
        });
      }

      // -------------------------------------------------------------
      // 5. 60s REAL-LIFE SURVIVAL BOSS MODE
      // -------------------------------------------------------------
      let survivalTimerInterval = null;
      let survivalTimeLeft = 60;
      let survivalConfidence = 100;
      let survivalScore = 0;
      let survivalMissionIdx = 0;
      let survivalStepIdx = 0;
      let survivalLocked = false;

      function getSurvivalMissions() {
        return (window.SpeakQuestContentData && window.SpeakQuestContentData.SURVIVAL_BOSS_MISSIONS) || [];
      }

      function stopSurvivalTimer() {
        if (survivalTimerInterval) { clearInterval(survivalTimerInterval); survivalTimerInterval = null; }
      }

      function renderSurvivalBossStep() {
        const missions = getSurvivalMissions();
        if (!missions.length) return;
        const m = missions[survivalMissionIdx % missions.length];
        const st = m.steps[survivalStepIdx % m.steps.length];
        survivalLocked = false;

        const mTitle = document.getElementById('survivalMissionTitle');
        const mSub = document.getElementById('survivalMissionSub');
        const sCnt = document.getElementById('survivalStepCounter');
        const cueEl = document.getElementById('survivalCueText');
        const optsWrap = document.getElementById('survivalOptions');
        const tipEl = document.getElementById('survivalTipText');
        const timerEl = document.getElementById('survivalTimer');
        const confTxt = document.getElementById('survivalConfidenceText');
        const confBar = document.getElementById('survivalConfidenceBar');
        const scoreEl = document.getElementById('survivalScore');

        if (mTitle) mTitle.textContent = `${m.icon} ${m.title}`;
        if (mSub) mSub.textContent = m.mission;
        if (sCnt) sCnt.textContent = `Turn ${survivalStepIdx + 1} / ${m.steps.length}`;
        if (cueEl) cueEl.textContent = st.cue;
        if (tipEl) tipEl.style.display = 'none';
        if (timerEl) timerEl.textContent = `${survivalTimeLeft}s`;
        if (confTxt) confTxt.textContent = `${survivalConfidence}% Calm`;
        if (confBar) confBar.style.width = `${survivalConfidence}%`;
        if (scoreEl) scoreEl.textContent = `${survivalScore} pts`;

        if (optsWrap) {
          optsWrap.innerHTML = '';
          const indexedOpts = st.opts.map((txt, idx) => ({ txt, isAns: idx === st.ans })).sort(() => Math.random() - 0.5);
          indexedOpts.forEach((optObj, bIdx) => {
            const btn = document.createElement('button');
            btn.className = 'grammar-option-btn';
            btn.textContent = `${String.fromCharCode(65 + bIdx)}. ${optObj.txt}`;
            btn.onclick = () => {
              if (survivalLocked) return;
              survivalLocked = true;
              const allBtns = optsWrap.querySelectorAll('.grammar-option-btn');
              indexedOpts.forEach((o, i) => {
                if (o.isAns && allBtns[i]) allBtns[i].classList.add('correct');
              });
              if (optObj.isAns) {
                btn.classList.add('correct');
                survivalScore += 35;
                survivalConfidence = Math.min(100, survivalConfidence + 5);
                if (window.sounds?.playCorrect) window.sounds.playCorrect();
              } else {
                btn.classList.add('wrong');
                survivalConfidence = Math.max(0, survivalConfidence - 25);
                if (window.sounds?.playWrong) window.sounds.playWrong();
              }
              if (confTxt) confTxt.textContent = `${survivalConfidence}% Calm`;
              if (confBar) confBar.style.width = `${survivalConfidence}%`;
              if (scoreEl) scoreEl.textContent = `${survivalScore} pts`;
              if (tipEl) {
                tipEl.style.display = 'block';
                tipEl.textContent = `${optObj.isAns ? '✓ Smooth Move!' : '⚠️ Confidence Dropped:'} ${st.tip}`;
              }
              setTimeout(() => {
                if (survivalConfidence <= 0) {
                  stopSurvivalTimer();
                  addRewards(survivalScore + 10, 2, 'Out of Calm! 😅', 'Quick reset—practice polite clear replies in the boss round!');
                  return;
                }
                survivalStepIdx++;
                if (survivalStepIdx >= m.steps.length) {
                  stopSurvivalTimer();
                  try { localStorage.setItem('sq_survival_cleared', 'true'); } catch (e) {}
                  const timeBonus = Math.max(5, survivalTimeLeft);
                  const totalEarned = survivalScore + timeBonus;
                  addRewards(totalEarned, 8, `🆘 Survived: ${m.title}!`, `Cleared under pressure with ${survivalConfidence}% calm (+${timeBonus} speed bonus)!`);
                } else {
                  renderSurvivalBossStep();
                }
              }, 1150);
            };
            optsWrap.appendChild(btn);
          });
        }
      }

      function initSurvivalBoss() {
        stopSurvivalTimer();
        survivalTimeLeft = 60;
        survivalConfidence = 100;
        survivalScore = 0;
        survivalStepIdx = 0;
        renderSurvivalBossStep();
        survivalTimerInterval = setInterval(() => {
          survivalTimeLeft--;
          const timerEl = document.getElementById('survivalTimer');
          if (timerEl) timerEl.textContent = `${survivalTimeLeft}s`;
          if (survivalTimeLeft <= 0) {
            stopSurvivalTimer();
            addRewards(survivalScore + 15, 3, '⏱️ Time Up!', `Survived with ${survivalScore} pts!`);
          }
        }, 1000);
      }

      // -------------------------------------------------------------
      // 6. WORD BUBBLE POP KIDS ARCADE
      // -------------------------------------------------------------
      let bubbleTimerInterval = null;
      let bubbleTimeLeft = 45;
      let bubbleScore = 0;
      let bubbleCombo = 1;
      let bubbleTargetWord = null;

      function stopBubblePopTimer() {
        if (bubbleTimerInterval) { clearInterval(bubbleTimerInterval); bubbleTimerInterval = null; }
      }

      function getKidsBubbleDeck() {
        return (window.SpeakQuestContentData && window.SpeakQuestContentData.KIDS_BUBBLE_WORDS) || [];
      }

      function renderBubblePopRound() {
        const deck = getKidsBubbleDeck();
        const stage = document.getElementById('bubblePopStage');
        const targetEl = document.getElementById('bubbleTargetPrompt');
        const scoreEl = document.getElementById('bubbleScore');
        const comboEl = document.getElementById('bubbleCombo');
        const fbEl = document.getElementById('bubbleFeedbackTxt');
        if (!stage || !deck.length) return;

        const choices = [...deck].sort(() => Math.random() - 0.5).slice(0, 6);
        bubbleTargetWord = choices[Math.floor(Math.random() * choices.length)];
        if (targetEl) targetEl.textContent = `Tap: ${bubbleTargetWord.word.toUpperCase()}!`;
        if (scoreEl) scoreEl.textContent = `${bubbleScore} pts`;
        if (comboEl) comboEl.textContent = `x${bubbleCombo}`;
        if (typeof window.renderZippyTo === 'function') window.renderZippyTo('bubbleZippyMini', 'happy', 38);

        stage.innerHTML = choices.map((c, idx) => `
          <button type="button" class="sq-bubble-orb color-${c.color}" data-bubble-w="${c.word}" style="animation-delay:${(idx * 0.18).toFixed(2)}s;">
            <span class="sq-bubble-em">${c.icon}</span>
            <span class="sq-bubble-lbl">${c.word}</span>
          </button>
        `).join('');

        stage.querySelectorAll('[data-bubble-w]').forEach(orb => {
          orb.onclick = () => {
            if (orb.classList.contains('popped')) return;
            const w = orb.dataset.bubbleW;
            if (w === bubbleTargetWord.word) {
              orb.classList.add('popped');
              const earnedPts = 20 * bubbleCombo;
              bubbleScore += earnedPts;
              bubbleCombo = Math.min(4, bubbleCombo + 1);
              if (sounds?.playKaraokeStep) sounds.playKaraokeStep(bubbleCombo);
              if (fbEl) fbEl.textContent = `🎉 Pop! +${earnedPts} pts! Keep going!`;
              if (typeof window.renderZippyTo === 'function') window.renderZippyTo('bubbleZippyMini', 'excited', 38);
              if (scoreEl) scoreEl.textContent = `${bubbleScore} pts`;
              if (comboEl) comboEl.textContent = `x${bubbleCombo}`;
              setTimeout(() => {
                if (bubbleTimeLeft > 0 && currentMode === 'bubblepop') renderBubblePopRound();
              }, 350);
            } else {
              orb.classList.add('wobble');
              bubbleCombo = 1;
              if (comboEl) comboEl.textContent = 'x1';
              if (sounds?.playWrong) sounds.playWrong();
              if (fbEl) fbEl.textContent = `Oops! Look for "${bubbleTargetWord.word}"!`;
              if (window.SpeakQuestReviewEngine && bubbleTargetWord) {
                window.SpeakQuestReviewEngine.enqueue({
                  id: 'bp_' + String(bubbleTargetWord.word || 'word').toLowerCase().replace(/[^a-z0-9]+/g, '_'),
                  type: 'vocab',
                  title: `Bubble Word: ${bubbleTargetWord.word}`,
                  answer: bubbleTargetWord.word,
                  explain: `Look closely at the icon (${bubbleTargetWord.icon}) and sound out "${bubbleTargetWord.word}".`
                });
              }
              setTimeout(() => orb.classList.remove('wobble'), 400);
            }
          };
        });
      }

      function initBubblePopGame() {
        stopBubblePopTimer();
        bubbleTimeLeft = 45;
        bubbleScore = 0;
        bubbleCombo = 1;
        const timerEl = document.getElementById('bubbleTimer');
        if (timerEl) timerEl.textContent = '45s';
        renderBubblePopRound();
        bubbleTimerInterval = setInterval(() => {
          bubbleTimeLeft--;
          if (timerEl) timerEl.textContent = `${bubbleTimeLeft}s`;
          if (bubbleTimeLeft <= 0) {
            stopBubblePopTimer();
            addRewards(bubbleScore + 20, 6, '🎈 Bubble Pop Master!', `Popped words cleanly for ${bubbleScore} pts!`);
          }
        }, 1000);
      }

      // -------------------------------------------------------------
      // 7. KIDS PLAYROOM ARCADE (HUNGRY DINO & SOUND SAFARI)
      // -------------------------------------------------------------
      let dinoTimerInterval = null;
      let dinoTimeLeft = 45;
      let dinoScore = 0;
      let dinoCombo = 1;
      let dinoRoundIdx = 0;
      let safariIdx = 0;
      let safariScore = 0;

      function stopDinoTimer() {
        if (dinoTimerInterval) { clearInterval(dinoTimerInterval); dinoTimerInterval = null; }
      }

      function renderHungryDinoRound() {
        const rounds = (window.SpeakQuestContentData && window.SpeakQuestContentData.KIDS_HUNGRY_DINO_ROUNDS) || [];
        const stage = document.getElementById('dinoFoodBubbles');
        const promptEl = document.getElementById('dinoTargetPrompt');
        const scoreEl = document.getElementById('dinoScore');
        const comboEl = document.getElementById('dinoCombo');
        const fbEl = document.getElementById('dinoFeedbackTxt');
        const chompEl = document.getElementById('dinoChompBurst');
        if (!stage || !rounds.length) return;

        const r = rounds[dinoRoundIdx % rounds.length];
        if (promptEl) promptEl.textContent = r.prompt;
        if (scoreEl) scoreEl.textContent = `${dinoScore} pts`;
        if (comboEl) comboEl.textContent = `Combo x${dinoCombo}`;
        if (chompEl) chompEl.classList.remove('active');
        if (typeof window.renderZippyTo === 'function') window.renderZippyTo('dinoZippyMini', 'happy', 38);

        const orbs = [...r.choices].sort(() => Math.random() - 0.5);
        stage.innerHTML = orbs.map((c, idx) => `
          <button type="button" class="sq-bubble-orb sq-dino-orb color-${c.color}" data-dino-w="${c.word}" style="animation-delay:${(idx * 0.16).toFixed(2)}s;">
            <span class="sq-bubble-em">${c.icon}</span>
            <span class="sq-bubble-lbl">${c.word}</span>
          </button>
        `).join('');

        stage.querySelectorAll('[data-dino-w]').forEach(btn => {
          btn.onclick = () => {
            if (btn.classList.contains('popped')) return;
            const w = btn.dataset.dinoW;
            if (w === r.answer) {
              btn.classList.add('popped');
              const pts = 20 * dinoCombo;
              dinoScore += pts;
              dinoCombo = Math.min(4, dinoCombo + 1);
              if (chompEl) {
                chompEl.textContent = `😋 CHOMP! +${pts} ⭐`;
                chompEl.classList.add('active');
              }
              if (scoreEl) scoreEl.textContent = `${dinoScore} pts`;
              if (comboEl) comboEl.textContent = `Combo x${dinoCombo}`;
              if (fbEl) fbEl.textContent = `Woohoo! Dino loved that ${w}! (+${pts} ⭐)`;
              if (typeof window.renderZippyTo === 'function') window.renderZippyTo('dinoZippyMini', 'excited', 38);
              if (sounds?.playChomp) sounds.playChomp();
              else if (sounds?.playKaraokeStep) sounds.playKaraokeStep(dinoCombo);
              setTimeout(() => {
                if (dinoTimeLeft > 0 && currentMode === 'dino') {
                  dinoRoundIdx++;
                  renderHungryDinoRound();
                }
              }, 550);
            } else {
              btn.classList.add('wobble');
              dinoCombo = 1;
              if (comboEl) comboEl.textContent = 'Combo x1';
              if (sounds?.playWrong) sounds.playWrong();
              if (fbEl) fbEl.textContent = `Not ${w}! Listen closely & feed Dino!`;
              if (window.SpeakQuestReviewEngine && r) {
                window.SpeakQuestReviewEngine.enqueue({
                  id: 'hd_' + String(r.answer || 'food').toLowerCase().replace(/[^a-z0-9]+/g, '_'),
                  type: 'vocab',
                  title: `Hungry Dino: ${r.answer}`,
                  answer: r.answer,
                  explain: r.prompt
                });
              }
              setTimeout(() => btn.classList.remove('wobble'), 400);
            }
          };
        });
      }

      function initHungryDinoGame() {
        stopDinoTimer();
        dinoTimeLeft = 45;
        dinoScore = 0;
        dinoCombo = 1;
        const timerEl = document.getElementById('dinoTimer');
        if (timerEl) timerEl.textContent = '45s';
        renderHungryDinoRound();
        dinoTimerInterval = setInterval(() => {
          dinoTimeLeft--;
          if (timerEl) timerEl.textContent = `${dinoTimeLeft}s`;
          if (dinoTimeLeft <= 0) {
            stopDinoTimer();
            addRewards(dinoScore + 25, 6, '🦕 Hungry Dino Full!', `Yum! You fed Dino for ${dinoScore} pts!`);
          }
        }, 1000);
      }

      function renderSoundSafariRound() {
        const rounds = (window.SpeakQuestContentData && window.SpeakQuestContentData.KIDS_SOUND_SAFARI_ROUNDS) || [];
        const grid = document.getElementById('safariOptionsGrid');
        const clueEl = document.getElementById('safariCluePrompt');
        const roundEl = document.getElementById('safariRoundBadge');
        const scoreEl = document.getElementById('safariScore');
        const fbEl = document.getElementById('safariFeedbackTxt');
        if (!grid || !rounds.length) return;

        const r = rounds[safariIdx % rounds.length];
        if (clueEl) clueEl.textContent = r.clue;
        if (roundEl) roundEl.textContent = `Clue ${(safariIdx % rounds.length) + 1} / ${rounds.length}`;
        if (scoreEl) scoreEl.textContent = `${safariScore} pts`;
        if (typeof window.renderZippyTo === 'function') window.renderZippyTo('safariZippyMini', 'curious', 38);

        grid.innerHTML = r.choices.map(c => `
          <button type="button" class="sq-safari-card color-${c.color}" data-safari-w="${c.word}">
            <span class="sq-safari-icon">${c.icon}</span>
            <span class="sq-safari-lbl">${c.word}</span>
          </button>
        `).join('');

        grid.querySelectorAll('[data-safari-w]').forEach(btn => {
          btn.onclick = () => {
            if (btn.classList.contains('correct')) return;
            const picked = btn.dataset.safariW;
            if (picked === r.answer) {
              btn.classList.add('correct');
              safariScore += 20;
              if (scoreEl) scoreEl.textContent = `${safariScore} pts`;
              if (fbEl) fbEl.textContent = `🎉 Yes! It’s the ${r.answer}! (+20 ⭐)`;
              if (typeof window.renderZippyTo === 'function') window.renderZippyTo('safariZippyMini', 'excited', 38);
              if (sounds?.playCorrect) sounds.playCorrect();
              if (typeof window.markDailyQuestStep === 'function') window.markDailyQuestStep('play');
              if (typeof window.awardLearningXP === 'function') window.awardLearningXP(10, `🎧 Sound Safari Match: ${r.answer}!`);
              setTimeout(() => {
                if (currentMode === 'safari') {
                  safariIdx++;
                  renderSoundSafariRound();
                }
              }, 650);
            } else {
              btn.classList.add('wrong');
              if (sounds?.playWrong) sounds.playWrong();
              if (fbEl) fbEl.textContent = `Oops! Listen again — who says that?`;
              setTimeout(() => btn.classList.remove('wrong'), 420);
            }
          };
        });
      }

      function applyGamesCategoryView(cat) {
        const gCat = cat || 'all';
        const prNav = document.getElementById('kidsPlayroomNav');
        const chNav = document.querySelector('#gamesArenaScreen .games-mode-tabs');
        const lvlSel = document.getElementById('gamesLevelSelector');
        if (prNav) prNav.style.display = gCat === 'challenges' ? 'none' : '';
        if (chNav) chNav.style.display = gCat === 'playroom' ? 'none' : '';
        if (lvlSel) lvlSel.style.display = gCat === 'playroom' ? 'none' : '';
        document.querySelectorAll('#gamesCategorySwitch .sq-pr-tab').forEach(b => {
          b.classList.toggle('active', b.dataset.gcat === gCat);
        });
      }

      function switchPlayroomSubview(mode) {
        currentMode = mode;
        const gTitle = document.getElementById('gamesArenaMainTitle');
        if (gTitle) gTitle.textContent = 'Playroom & Games 🎮';
        const gGem = document.getElementById('gamesKidsGemCount');
        if (gGem) gGem.textContent = localStorage.getItem('sq_user_gems') || '45';
        applyGamesCategoryView('all');

        stopBubblePopTimer();
        stopDinoTimer();
        clearInterval(blitzTimerInterval);
        stopSurvivalTimer();

        document.querySelectorAll('.games-mode-tab').forEach(t => t.classList.toggle('active', t.dataset.mode === mode));
        document.querySelectorAll('#kidsPlayroomNav .sq-pr-tab').forEach(t => t.classList.toggle('active', t.dataset.kmode === mode));

        ['viewWordBlitz', 'viewSentenceScramble', 'viewVoiceEcho', 'viewGrammarRush', 'viewSurvivalBoss', 'viewBubblePop', 'viewHungryDino', 'viewSoundSafari'].forEach(id => {
          const el = document.getElementById(id); if (el) el.style.display = 'none';
        });
        if (mode === 'bubblepop') {
          const el = document.getElementById('viewBubblePop'); if (el) el.style.display = 'block';
          initBubblePopGame();
        } else if (mode === 'dino') {
          const el = document.getElementById('viewHungryDino'); if (el) el.style.display = 'block';
          initHungryDinoGame();
        } else if (mode === 'safari') {
          const el = document.getElementById('viewSoundSafari'); if (el) el.style.display = 'block';
          renderSoundSafariRound();
        }
      }

      window.openBubblePopGameMode = function() {
        switchScreen('gamesArena');
        switchPlayroomSubview('bubblepop');
      };
      window.openHungryDinoGameMode = function() {
        switchScreen('gamesArena');
        switchPlayroomSubview('dino');
      };
      window.openSoundSafariGameMode = function() {
        switchScreen('gamesArena');
        switchPlayroomSubview('safari');
      };

      // Global lifecycle hooks for switchScreen
      window.pauseGamesArenaTimers = function() {
        clearInterval(blitzTimerInterval);
        stopSurvivalTimer();
        stopBubblePopTimer();
        stopDinoTimer();
      };

      window.openGamesArenaMode = function() {
        clearInterval(blitzTimerInterval);
        stopSurvivalTimer();
        stopBubblePopTimer();
        stopDinoTimer();
        const gTitle = document.getElementById('gamesArenaMainTitle');
        if (gTitle) gTitle.textContent = 'Playroom & Games 🎮';
        const gGem = document.getElementById('gamesKidsGemCount');
        if (gGem) gGem.textContent = localStorage.getItem('sq_user_gems') || '45';
        const storedLvl = localStorage.getItem('sq_user_level');
        if (storedLvl && GAMES_DATA[storedLvl]) currentLevel = storedLvl;
        userXP = parseInt(localStorage.getItem('sq_user_xp') || userXP, 10);
        syncLevelAndXpDisplay();
        if (currentMode === 'blitz') initWordBlitz();
        if (currentMode === 'scramble') initSentenceScramble();
        if (currentMode === 'echo') initVoiceEcho();
        if (currentMode === 'grammar') initGrammarRush();
        if (currentMode === 'survival') initSurvivalBoss();
        if (currentMode === 'bubblepop') initBubblePopGame();
        if (currentMode === 'dino') initHungryDinoGame();
        if (currentMode === 'safari') renderSoundSafariRound();
      };

      // -------------------------------------------------------------
      // EVENT BINDINGS & SCREEN ROUTING
      // -------------------------------------------------------------
      function wireGamesArena() {
        syncLevelAndXpDisplay();

        // Home Banner Click ➔ Opens Bubble Pop inside Unified Playroom & Games Arena
        const banner = document.getElementById('gamesArenaBanner');
        const playBtn = document.getElementById('gamesBannerPlayBtn');
        const openArena = () => {
          if (window.sounds && sounds.playBubble) sounds.playBubble();
          if (typeof window.openBubblePopGameMode === 'function') {
            window.openBubblePopGameMode();
            return;
          }
          switchScreen('gamesArena');
        };
        if (banner) banner.onclick = openArena;
        if (playBtn) playBtn.onclick = (e) => { e.stopPropagation(); openArena(); };

        // Back button ➔ Return to Home
        const backBtn = document.getElementById('gamesArenaBackBtn');
        if (backBtn) {
          backBtn.onclick = () => {
            clearInterval(blitzTimerInterval);
            if (window.sounds && sounds.playPop) sounds.playPop();
            switchScreen('learn');
          };
        }

        // Level Selector Buttons
        const levelBtns = document.querySelectorAll('.games-level-btn');
        levelBtns.forEach(btn => {
          btn.onclick = () => {
            const targetLvl = btn.dataset.level;
            if (window.SpeakQuestAuthEngine && !window.SpeakQuestAuthEngine.canAccessLevel(targetLvl)) {
              window.SpeakQuestAuthEngine.promptUpgrade('Create a free account to unlock Intermediate & Advanced Games!');
              return;
            }
            currentLevel = targetLvl;
            try { localStorage.setItem('sq_user_level', currentLevel); } catch(e) {}
            syncLevelAndXpDisplay();
            if (window.sounds && sounds.playPop) sounds.playPop();

            // Refresh current game with new level content
            clearInterval(blitzTimerInterval);
            stopSurvivalTimer();
            if (currentMode === 'blitz') initWordBlitz();
            if (currentMode === 'scramble') initSentenceScramble();
            if (currentMode === 'echo') initVoiceEcho();
            if (currentMode === 'grammar') initGrammarRush();
            if (currentMode === 'survival') initSurvivalBoss();
          };
        });

        // Mode Navigation Tabs
        const modeTabs = document.querySelectorAll('.games-mode-tab');
        const viewBlitz = document.getElementById('viewWordBlitz');
        const viewScramble = document.getElementById('viewSentenceScramble');
        const viewEcho = document.getElementById('viewVoiceEcho');
        const viewGrammar = document.getElementById('viewGrammarRush');
        const viewSurvival = document.getElementById('viewSurvivalBoss');
        const viewBubble = document.getElementById('viewBubblePop');

        modeTabs.forEach(tab => {
          tab.onclick = () => {
            if (window.SpeakQuestAuthEngine && !window.SpeakQuestAuthEngine.canPlayGuestGame()) {
              window.SpeakQuestAuthEngine.promptUpgrade('You completed your 2 free Guest games! Create a free account to keep playing.');
              return;
            }
            modeTabs.forEach(t => t.classList.remove('active'));
            tab.classList.add('active');
            currentMode = tab.dataset.mode;
            document.querySelectorAll('#kidsPlayroomNav .sq-pr-tab').forEach(pt => pt.classList.toggle('active', pt.dataset.kmode === currentMode));
            if (window.sounds && sounds.playPop) sounds.playPop();

            clearInterval(blitzTimerInterval);
            stopSurvivalTimer();
            stopBubblePopTimer();
            stopDinoTimer();
            if (viewBlitz) viewBlitz.style.display = currentMode === 'blitz' ? 'block' : 'none';
            if (viewScramble) viewScramble.style.display = currentMode === 'scramble' ? 'block' : 'none';
            if (viewEcho) viewEcho.style.display = currentMode === 'echo' ? 'block' : 'none';
            if (viewGrammar) viewGrammar.style.display = currentMode === 'grammar' ? 'block' : 'none';
            if (viewSurvival) viewSurvival.style.display = currentMode === 'survival' ? 'block' : 'none';
            if (viewBubble) viewBubble.style.display = currentMode === 'bubblepop' ? 'block' : 'none';
            const viewDinoEl = document.getElementById('viewHungryDino');
            const viewSafariEl = document.getElementById('viewSoundSafari');
            if (viewDinoEl) viewDinoEl.style.display = 'none';
            if (viewSafariEl) viewSafariEl.style.display = 'none';

            if (currentMode === 'blitz') initWordBlitz();
            if (currentMode === 'scramble') initSentenceScramble();
            if (currentMode === 'echo') initVoiceEcho();
            if (currentMode === 'grammar') initGrammarRush();
            if (currentMode === 'survival') initSurvivalBoss();
            if (currentMode === 'bubblepop') initBubblePopGame();
          };
        });

        const bSpeak = document.getElementById('bubbleSpeakBtn');
        const bRestart = document.getElementById('bubbleRestartBtn');
        if (bSpeak) bSpeak.onclick = () => {
          if (bubbleTargetWord && 'speechSynthesis' in window) {
            try {
              window.speechSynthesis.cancel();
              const u = new SpeechSynthesisUtterance(bubbleTargetWord.word);
              u.lang = 'en-US'; u.rate = 0.88;
              window.speechSynthesis.speak(u);
            } catch (e) {}
          }
        };
        if (bRestart) bRestart.onclick = () => { if (sounds?.playPop) sounds.playPop(); initBubblePopGame(); };

        // Kids Playroom Arcade navigation & game buttons
        document.querySelectorAll('#gamesCategorySwitch .sq-pr-tab').forEach(btn => {
          btn.onclick = () => {
            if (sounds?.playPop) sounds.playPop();
            const cat = btn.dataset.gcat || 'all';
            applyGamesCategoryView(cat);
            if (cat === 'playroom' && !['bubblepop', 'dino', 'safari'].includes(currentMode)) {
              switchPlayroomSubview('bubblepop');
            } else if (cat === 'challenges' && ['bubblepop', 'dino', 'safari'].includes(currentMode)) {
              const firstTab = document.querySelector('.games-mode-tab[data-mode="blitz"]');
              if (firstTab) firstTab.click();
            }
          };
        });
        document.querySelectorAll('#kidsPlayroomNav .sq-pr-tab').forEach(tab => {
          tab.onclick = () => {
            if (sounds?.playPop) sounds.playPop();
            switchPlayroomSubview(tab.dataset.kmode || 'bubblepop');
          };
        });
        const gamesGemPill = document.getElementById('gamesKidsGemPill');
        if (gamesGemPill) gamesGemPill.onclick = () => { if (typeof window.openZippyClosetSheet === 'function') window.openZippyClosetSheet('closet'); };

        const dSpeak = document.getElementById('dinoSpeakBtn');
        const dNext = document.getElementById('dinoNextBtn');
        if (dSpeak) dSpeak.onclick = () => {
          const rounds = (window.SpeakQuestContentData && window.SpeakQuestContentData.KIDS_HUNGRY_DINO_ROUNDS) || [];
          const r = rounds[dinoRoundIdx % rounds.length];
          if (r) speakTextClean(r.prompt, 0.9);
        };
        if (dNext) dNext.onclick = () => { dinoRoundIdx++; if (sounds?.playPop) sounds.playPop(); renderHungryDinoRound(); };

        const sSpeak = document.getElementById('safariSpeakBtn');
        const sNext = document.getElementById('safariNextBtn');
        if (sSpeak) sSpeak.onclick = () => {
          const rounds = (window.SpeakQuestContentData && window.SpeakQuestContentData.KIDS_SOUND_SAFARI_ROUNDS) || [];
          const r = rounds[safariIdx % rounds.length];
          if (r) speakTextClean(r.clue, 0.88);
        };
        if (sNext) sNext.onclick = () => { safariIdx++; if (sounds?.playPop) sounds.playPop(); renderSoundSafariRound(); };

        const srvSwitchBtn = document.getElementById('survivalNextMissionBtn');
        const srvRestartBtn = document.getElementById('survivalRestartBtn');
        if (srvSwitchBtn) srvSwitchBtn.onclick = () => { survivalMissionIdx++; if (sounds?.playPop) sounds.playPop(); initSurvivalBoss(); };
        if (srvRestartBtn) srvRestartBtn.onclick = () => { if (sounds?.playPop) sounds.playPop(); initSurvivalBoss(); };

        // Blitz Controls
        const blitzRestart = document.getElementById('blitzRestartBtn');
        const blitzNext = document.getElementById('blitzNextRoundBtn');
        const checkGuestGameOrRun = (fn) => {
          if (window.SpeakQuestAuthEngine && !window.SpeakQuestAuthEngine.canPlayGuestGame()) {
            window.SpeakQuestAuthEngine.promptUpgrade('You completed your 2 free Guest games! Create a free account to keep playing.');
            return;
          }
          fn();
        };
        if (blitzRestart) blitzRestart.onclick = () => checkGuestGameOrRun(initWordBlitz);
        if (blitzNext) blitzNext.onclick = () => checkGuestGameOrRun(initWordBlitz);

        // Scramble Controls
        const scrambleReset = document.getElementById('scrambleResetBtn');
        const scrambleCheck = document.getElementById('scrambleCheckBtn');
        if (scrambleReset) scrambleReset.onclick = initSentenceScramble;
        if (scrambleCheck) scrambleCheck.onclick = checkSentenceAnswer;

        // Voice Echo Controls
        const voiceListen = document.getElementById('voiceEchoListenBtn');
        const voiceMic = document.getElementById('voiceEchoMicBtn');
        const voiceNext = document.getElementById('voiceEchoNextBtn');
        const voiceSkip = document.getElementById('voiceEchoSkipBtn');

        if (voiceListen) voiceListen.onclick = playVoiceTargetAudio;
        if (voiceMic) voiceMic.onclick = toggleVoiceRecognition;
        if (voiceNext) voiceNext.onclick = () => checkGuestGameOrRun(() => { voiceCurrentPhraseIndex++; initVoiceEcho(); });
        if (voiceSkip) voiceSkip.onclick = () => checkGuestGameOrRun(() => { voiceCurrentPhraseIndex++; initVoiceEcho(); });

        // Reward Modal Buttons
        const rewardContinue = document.getElementById('rewardContinueBtn');
        const rewardReviewBtn = document.getElementById('rewardReviewMistakesBtn');
        const rewardDash = document.getElementById('rewardDashboardBtn');
        const modal = document.getElementById('gameRewardModal');

        if (rewardReviewBtn) {
          rewardReviewBtn.onclick = () => {
            if (modal) modal.classList.remove('active');
            clearInterval(blitzTimerInterval);
            if (window.SpeakQuestReviewEngine) {
              window.SpeakQuestReviewEngine.openSheet();
            } else {
              switchScreen('myProgress');
            }
          };
        }

        if (rewardContinue) {
          rewardContinue.onclick = () => {
            if (modal) modal.classList.remove('active');
            if (window.SpeakQuestAuthEngine && !window.SpeakQuestAuthEngine.canPlayGuestGame()) {
              window.SpeakQuestAuthEngine.promptUpgrade('You finished your 2 free Guest games! Sign up free to unlock unlimited rounds & keep your XP.');
              return;
            }
            if (currentMode === 'blitz') initWordBlitz();
            if (currentMode === 'scramble') initSentenceScramble();
            if (currentMode === 'echo') { voiceCurrentPhraseIndex++; initVoiceEcho(); }
            if (currentMode === 'grammar') initGrammarRush();
            if (currentMode === 'survival') { survivalMissionIdx++; initSurvivalBoss(); }
            if (currentMode === 'bubblepop') initBubblePopGame();
          };
        }

        if (rewardDash) {
          rewardDash.onclick = () => {
            if (modal) modal.classList.remove('active');
            clearInterval(blitzTimerInterval);
            stopSurvivalTimer();
            stopBubblePopTimer();
            switchScreen('learn');
          };
        }
      }

      if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', wireGamesArena);
      } else {
        setTimeout(wireGamesArena, 200);
      }
    })();
