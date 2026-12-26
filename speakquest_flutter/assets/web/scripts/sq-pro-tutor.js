/* ==========================================================================
   SPEAKQUEST PRO TUTOR ENGINE
   1) Phonetic Syllable, Stress, Filler-Word & Speaking Pace (WPM) Breakdown
   2) Career Interview (HR, Tech/BPO, Client, Visa) & IELTS Band Simulator
   3) Native-Language Tutor Explainer + Vercel /api/ai-tutor Integration
   4) Supabase Google OAuth + Multi-Device Cloud Backup (/api/cloud-config & sync)
   ========================================================================== */
(function initSpeakQuestProTutor() {
  const REMOTE_API_ORIGIN = 'https://speakquest-phi.vercel.app';
  const CLOUD_SESSION_KEY = 'sq_cloud_session_v1';
  const PURCHASES_KEY = 'sq_purchases';

  function getApiBase() {
    try {
      const host = String(window.location.hostname || '').toLowerCase();
      if (window.location.protocol === 'file:') return REMOTE_API_ORIGIN;
      if (host.includes('vercel.app')) return '';
      if (host === '127.0.0.1' || host === 'localhost') return '';
      return REMOTE_API_ORIGIN;
    } catch (e) {
      return REMOTE_API_ORIGIN;
    }
  }

  function escapeHtml(s) {
    return String(s == null ? '' : s)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function normalizeWord(w) {
    return String(w || '').toLowerCase().replace(/[^a-z']/g, '');
  }

  function speakSlowWord(word) {
    if (!word) return;
    if (window.SpeakQuestSpeechEngine && typeof window.SpeakQuestSpeechEngine.speakClean === 'function') {
      window.SpeakQuestSpeechEngine.speakClean(word, 0.68, 1.0);
      return;
    }
    try {
      if ('speechSynthesis' in window) {
        window.speechSynthesis.cancel();
        const u = new SpeechSynthesisUtterance(String(word));
        u.lang = localStorage.getItem('sq_voice_accent') || 'en-US';
        u.rate = 0.68;
        window.speechSynthesis.speak(u);
      }
    } catch (e) {}
  }

  // --------------------------------------------------------------------------
  // 1. PHONETIC SYLLABLE, STRESS, FILLER WORD & PACING ANALYZER
  // --------------------------------------------------------------------------
  function splitSyllables(word) {
    const clean = normalizeWord(word).replace(/'/g, '');
    if (clean.length <= 3) return [clean || word];
    const parts = clean
      .replace(/(?:[^laeiouy]es|ed|[^laeiouy]e)$/, (m) => m)
      .match(/[^aeiouy]*[aeiouy]+(?:[^aeiouy](?![aeiouy]))?/gi);
    if (!parts || parts.length <= 1) return [clean];
    const merged = [];
    for (let i = 0; i < parts.length; i++) {
      if (!/[aeiouy]/i.test(parts[i]) && merged.length) {
        merged[merged.length - 1] += parts[i];
      } else {
        merged.push(parts[i]);
      }
    }
    return merged.length ? merged : [clean];
  }

  function soundSkeleton(word) {
    let s = normalizeWord(word);
    if (!s) return '';
    s = s
      .replace(/ph/g, 'f')
      .replace(/kn/g, 'n')
      .replace(/wr/g, 'r')
      .replace(/tion|sion/g, 'shn')
      .replace(/ch|sh/g, 'x')
      .replace(/[aeiouy]+/g, 'a');
    return s.replace(/(.)\1+/g, '$1');
  }

  function editDistance(a, b) {
    const m = a.length;
    const n = b.length;
    if (!m) return n;
    if (!n) return m;
    const dp = Array.from({ length: m + 1 }, () => new Array(n + 1).fill(0));
    for (let i = 0; i <= m; i++) dp[i][0] = i;
    for (let j = 0; j <= n; j++) dp[0][j] = j;
    for (let i = 1; i <= m; i++) {
      for (let j = 1; j <= n; j++) {
        const cost = a[i - 1] === b[j - 1] ? 0 : 1;
        dp[i][j] = Math.min(dp[i - 1][j] + 1, dp[i][j - 1] + 1, dp[i - 1][j - 1] + cost);
      }
    }
    return dp[m][n];
  }

  function wordPhoneticSimilarity(target, candidate) {
    const ta = normalizeWord(target);
    const tb = normalizeWord(candidate);
    if (!ta || !tb) return 0;
    if (ta === tb) return 1;
    const sa = soundSkeleton(ta);
    const sb = soundSkeleton(tb);
    const maxLen = Math.max(sa.length, sb.length, 1);
    const dist = editDistance(sa, sb);
    return Math.max(0, 1 - dist / maxLen);
  }

  const FILLER_REGEX = /\b(um+|uh+|ah+|er+|hmm+|like|basically|actually|literally|you know)\b/gi;

  const PronunciationPro = {
    analyzeAttempt(targetText, spokenText, durationSec = 4.0) {
      const targetWords = String(targetText || '').trim().split(/\s+/).filter(Boolean);
      const spokenRaw = String(spokenText || '').trim();
      const spokenTokens = spokenRaw.split(/\s+/).map(normalizeWord).filter(Boolean);
      const spokenSet = new Set(spokenTokens);

      // Filler words & consecutive repeats
      const fillers = [];
      const matches = spokenRaw.match(FILLER_REGEX);
      if (matches) matches.forEach(f => fillers.push(f.toLowerCase()));
      for (let i = 1; i < spokenTokens.length; i++) {
        if (spokenTokens[i] && spokenTokens[i] === spokenTokens[i - 1] && spokenTokens[i].length > 1) {
          fillers.push(`${spokenTokens[i]}×2`);
        }
      }

      // Per-word syllable & phonetic clarity breakdown
      const wordAnalysis = targetWords.map(orig => {
        const clean = normalizeWord(orig);
        const syls = splitSyllables(clean);
        const stressIdx = syls.length >= 3 ? Math.max(0, syls.length - 2) : 0;
        let status = 'missed';
        let bestHeard = '';
        let similarity = 0;

        if (clean && spokenSet.has(clean)) {
          status = 'exact';
          similarity = 1;
          bestHeard = clean;
        } else if (clean && spokenTokens.length) {
          for (const tok of spokenTokens) {
            const sim = wordPhoneticSimilarity(clean, tok);
            if (sim > similarity) {
              similarity = sim;
              bestHeard = tok;
            }
          }
          if (similarity >= 0.56) status = 'slurred';
        }

        const formattedSyls = syls.map((part, idx) =>
          idx === stressIdx && syls.length > 1 ? part.toUpperCase() : part
        ).join('-');

        return {
          word: orig,
          clean,
          syllables: syls,
          stressIdx,
          formattedSyls,
          status,
          similarity: Math.round(similarity * 100),
          bestHeard
        };
      });

      const crispCount = wordAnalysis.filter(w => w.status === 'exact').length;
      const slurredCount = wordAnalysis.filter(w => w.status === 'slurred').length;
      const missedWords = wordAnalysis.filter(w => w.status === 'missed').map(w => w.word);
      const slurredWords = wordAnalysis.filter(w => w.status === 'slurred');

      const safeDur = Math.max(1.4, Number(durationSec) || Math.max(1.8, spokenTokens.length * 0.48));
      const wpm = spokenTokens.length ? Math.round((spokenTokens.length / safeDur) * 60) : 0;
      let paceLabel = 'Ideal Pace';
      let paceTone = 'good';
      if (wpm > 165) {
        paceLabel = 'Too Fast';
        paceTone = 'warn';
      } else if (wpm > 0 && wpm < 92) {
        paceLabel = 'Slow & Deliberate';
        paceTone = 'info';
      } else if (wpm === 0) {
        paceLabel = 'Tap Mic to Measure';
        paceTone = 'info';
      }

      let tip = 'Great rhythm! Your syllables landed cleanly at a steady speaking pace.';
      if (missedWords.length) {
        const focus = wordAnalysis.find(w => w.status === 'missed');
        tip = `Focus on "${focus.word}" (${focus.formattedSyls}) — tap it below to hear each syllable slowly.`;
      } else if (slurredWords.length) {
        const sl = slurredWords[0];
        tip = `Tighten the ending/vowel sound in "${sl.word}" (${sl.formattedSyls}) — heard close to "${sl.bestHeard}".`;
      } else if (fillers.length) {
        tip = `Pause silently for half a second instead of saying "${fillers[0]}" to sound more executive.`;
      } else if (wpm > 165) {
        tip = `Slow down slightly (${wpm} WPM -> 120–150 WPM) so stressed syllables stand out clearly.`;
      }

      return {
        words: wordAnalysis,
        crispCount,
        slurredCount,
        totalWords: targetWords.length,
        fillers,
        fillerCount: fillers.length,
        wpm,
        paceLabel,
        paceTone,
        tip
      };
    },

    renderResultBreakdown(containerEl, analysis) {
      if (!containerEl || !analysis || !analysis.words?.length) return;
      containerEl.style.display = 'block';
      containerEl.innerHTML = `
        <div class="sq-ph-hdr">
          <span>🔬 Syllable &amp; Pace Analysis</span>
          <small>${analysis.crispCount}/${analysis.totalWords} crisp</small>
        </div>
        <div class="sq-ph-metrics-row">
          <span class="sq-ph-pill ${analysis.paceTone}">${analysis.wpm ? `${analysis.wpm} WPM • ` : ''}${escapeHtml(analysis.paceLabel)}</span>
          <span class="sq-ph-pill ${analysis.fillerCount ? 'warn' : 'good'}">${analysis.fillerCount} Filler${analysis.fillerCount === 1 ? '' : 's'}${analysis.fillerCount ? ` (${escapeHtml(analysis.fillers.slice(0, 2).join(', '))})` : ''}</span>
        </div>
        <div class="sq-ph-chips">
          ${analysis.words.map(w => `
            <button type="button" class="sq-ph-chip ${w.status}" data-ph-word="${escapeHtml(w.word)}" title="Tap to hear ${escapeHtml(w.word)} slowly">
              <strong>${escapeHtml(w.word)}</strong>
              <small>${escapeHtml(w.formattedSyls)}</small>
            </button>
          `).join('')}
        </div>
        <p class="sq-ph-tip">${escapeHtml(analysis.tip)}</p>
      `;
      containerEl.querySelectorAll('[data-ph-word]').forEach(btn => {
        btn.onclick = () => speakSlowWord(btn.dataset.phWord);
      });
    }
  };
  window.SpeakQuestPronunciationPro = PronunciationPro;

  // --------------------------------------------------------------------------
  // 2. CAREER INTERVIEW, VISA & IELTS SPEAKING PACKS + NATIVE EXPLAINER
  // --------------------------------------------------------------------------
  const PRO_SCENARIOS = {
    hr_interview: {
      title: 'HR Job Interview (Full Mock)',
      isExam: true,
      openers: {
        beginner: 'Welcome! Please take a seat. Tell me about yourself and why you are excited to join our company.',
        intermediate: 'Thanks for coming in today! Walk me through your background and one achievement you feel proud of.',
        advanced: 'Great to meet you. Summarize your professional experience in 45 seconds and explain what motivates your next career move.'
      },
      followups: [
        'Good start! What is your biggest strength, and can you share one real example where it helped your team?',
        'How do you handle tight deadlines or an unhappy customer/colleague calmly?',
        'Where do you see your career growing in the next two years, and why should we hire you?'
      ],
      suggestions: [
        'I am a computer science graduate with two years of customer and project coordination experience.',
        'My key strength is staying calm under pressure and communicating clear daily updates to my team.',
        'In two years, I aim to grow into a senior specialist role while mentoring junior teammates.'
      ]
    },
    tech_bpo: {
      title: 'Tech & BPO Support Call',
      isExam: true,
      openers: {
        beginner: 'Ring ring! Customer: "Hi, my payment failed twice and my account is locked. Can you fix this right now?"',
        intermediate: 'Customer on call: "I have been waiting 20 minutes and nobody solved my billing error! What is going on?"',
        advanced: 'Escalated client call: "Your service outage delayed our payroll export this morning. Why should we trust your SLA?"'
      },
      followups: [
        'Customer: "Okay, I appreciate you checking. How long will the refund or unlock actually take?"',
        'Customer: "Thank you for explaining that clearly. Will I receive an email ticket number right away?"',
        'Customer: "Everything works now—thank you for being polite and patient on this call!"'
      ],
      suggestions: [
        'I completely understand your frustration, and I will resolve this for you right away. May I confirm your registered email?',
        'The duplicate charge will reverse automatically within 48 hours, and I am sending your ticket ID now.',
        'Is there anything else I can assist you with on this call today?'
      ]
    },
    client_meeting: {
      title: 'Client Meeting & Project Update',
      isExam: true,
      openers: {
        beginner: 'Client: "Good morning! Can you give us a quick update on this week’s work and any delays?"',
        intermediate: 'Project Stakeholder: "Are we still on track for Friday’s launch, or do any blockers need our help?"',
        advanced: 'VP Client: "Walk me through the milestone status, current risks, and how your team plans to protect Friday’s delivery."'
      },
      followups: [
        'Client: "Got it. If scope changes slightly today, how many extra days would your team realistically need?"',
        'Client: "That makes sense. Who owns testing and final sign-off before deployment?"',
        'Client: "Clear and crisp update—let us align again Thursday morning."'
      ],
      suggestions: [
        'We completed 85% of the milestone cleanly; the only open item is final QA validation by tomorrow afternoon.',
        'To protect quality, adding that extra report would shift delivery by two business days.',
        'I will share a written summary with action owners right after this meeting.'
      ]
    },
    visa_interview: {
      title: 'US / UK Visa Officer Interview',
      isExam: true,
      openers: {
        beginner: 'Visa Officer: "Good morning. Please hand me your passport. What is the purpose of your trip?"',
        intermediate: 'Visa Officer: "Why did you choose this university/company, and who is sponsoring your expenses?"',
        advanced: 'Visa Officer: "What specific skills do you gain abroad, and what strong ties ensure you will return home afterward?"'
      },
      followups: [
        'Officer: "How long do you plan to stay, and where will you be staying during the first month?"',
        'Officer: "Can you explain your current role or academic background in two clear sentences?"',
        'Officer: "Thank you—your answers were direct and confident. Your visa is approved!"'
      ],
      suggestions: [
        'I am traveling for a 2-year Master’s degree in Data Analytics starting this September, funded by my family savings and education loan.',
        'This program matches my software career goals, and I plan to return to join an analytics leadership role in India.',
        'I will stay in university-approved student housing for the first semester.'
      ]
    },
    ielts_part12: {
      title: 'IELTS Speaking Simulator (Band 4–9)',
      isExam: true,
      openers: {
        beginner: 'Examiner (Part 1): "Let us talk about your hometown or daily routine. What do you enjoy most about where you live?"',
        intermediate: 'Examiner (Part 2 Cue Card): "Describe a skill you learned recently that helped your work or studies. Speak in 2–4 connected sentences."',
        advanced: 'Examiner (Part 3): "How do you think artificial intelligence and global communication are changing everyday careers in your country?"'
      },
      followups: [
        'Examiner Follow-up: "Interesting point! Why do some people find that challenging, and can you give a real example?"',
        'Examiner Part 3: "Do you agree that confidence matters more than perfect grammar in international workplaces? Why?"',
        'Examiner Closing: "Thank you very much. That concludes your IELTS Speaking mock test!"'
      ],
      suggestions: [
        'I live in a vibrant city known for its friendly neighborhoods, though traffic during peak hours can be quite demanding.',
        'Recently I practiced structured spoken English for 20 minutes daily, which significantly improved my confidence in team meetings.',
        'While grammar accuracy builds clarity, natural fluency and active listening matter just as much in global collaboration.'
      ]
    }
  };

  const NATIVE_EXPLAIN_PACKS = {
    English: {
      good: 'Natural sentence! Clear structure and polite everyday tone.',
      expand: 'Try adding a reason ("because...") or polite starter ("Could you please...") to sound fuller.',
      myself: 'Avoid "Myself [Name]". Always introduce yourself with "I am [Name]" or "My name is [Name]".',
      revert: '"Revert" already means turn back; in modern global English say "reply" or "get back to you".',
      goodname: 'Direct translation trap: Ask "May I ask your name?" instead of "What is your good name?".',
      discuss: '"Discuss" does not take "about" — say "discuss the topic" directly.',
      having: 'Use simple present "I have a fever/cold" rather than continuous "I am having".',
      passedout: '"Passed out" means fainted in native English; say "I graduated" for college/school.',
      didwent: 'After "did" or "didn’t", always use base verb V1 ("did not go", never "did not went").',
      yestgo: 'Use past tense V2 ("went") whenever referring to "yesterday" or a finished time.'
    },
    Hindi: {
      good: 'बहुत बढ़िया! आपका वाक्य साफ़ और स्वाभाविक (natural) है।',
      expand: 'वाक्य को थोड़ा बड़ा बनाएं—जैसे "because..." या "Could you please..." जोड़कर बोलें।',
      myself: '"Myself Rahul" न कहें; सही तरीका है "I am Rahul" या "My name is Rahul"।',
      revert: '"Revert back" दोहराव है—सीधा "reply" या "get back to me" बोलें।',
      goodname: '"What is your good name?" की जगह विनम्रता से "May I ask your name?" बोलें।',
      discuss: '"Discuss" के बाद "about" नहीं लगता—सीधा "discuss the plan" कहें।',
      having: '"I am having fever" की जगह "I have a fever" बोलें।',
      passedout: 'कॉलेज के लिए "passed out" (जिसका अर्थ बेहोश होना होता है) की जगह "graduated" बोलें।',
      didwent: '"Did" या "Didn\'t" के साथ हमेशा verb का पहला रूप आता है: "did not go"।',
      yestgo: '"Yesterday" के साथ हमेशा past tense ("went") का प्रयोग करें।'
    },
    Marathi: {
      good: 'छान! तुमचे वाक्य स्पष्ट आणि नैसर्गिक आहे.',
      expand: 'बोलताना "because..." किंवा "Could you please..." जोडून पूर्ण वाक्य बोला.',
      myself: '"Myself..." ऐवजी "I am [Name]" किंवा "My name is [Name]" वापरा.',
      revert: '"Revert back" ऐवजी "reply" किंवा "get back to me" वापरा.',
      goodname: '"Good name" ऐवजी नम्रपणे "May I ask your name?" म्हणा.',
      discuss: '"Discuss" नंतर "about" लावू नका—फक्त "discuss the plan" म्हणा.',
      having: '"I am having fever" ऐवजी "I have a fever" बोला.',
      passedout: 'शिक्षणासाठी "passed out" ऐवजी "graduated" वापरा.',
      didwent: '"Did / didn\'t" नंतर नेहमी मूळ क्रियापद येते ("did not go").',
      yestgo: '"Yesterday" सोबत भूतकाळ ("went") वापरा.'
    },
    Tamil: {
      good: 'மிக நன்று! உங்கள் வாக்கியம் தெளிவாகவும் இயல்பாகவும் உள்ளது.',
      expand: '"because..." அல்லது "Could you please..." சேர்த்து முழு வாக்கியமாகப் பேசுங்கள்.',
      myself: '"Myself..." என்று சொல்லாமல் "I am [Name]" என்று தொடங்குங்கள்.',
      revert: '"Revert back" என்பதற்குப் பதில் "reply" அல்லது "get back to me" பயன்படுத்துங்கள்.',
      goodname: '"Good name" என்பதற்குப் பதில் "May I ask your name?" என்று கேளுங்கள்.',
      discuss: '"Discuss" பிறகு "about" சேர்க்காதீர்கள்—"discuss the plan" எனச் சொல்லுங்கள்.',
      having: '"I am having fever" என்பதற்குப் பதில் "I have a fever" சொல்லுங்கள்.',
      passedout: 'கல்லூரி படிப்பிற்கு "passed out" அல்ல, "graduated" என்று சொல்லுங்கள்.',
      didwent: '"Did / didn\'t" உடன் எப்போதும் அடிப்படை வினைச்சொல் வரும் ("did not go").',
      yestgo: '"Yesterday" வந்தால் கடந்த காலம் ("went") பயன்படுத்துங்கள்.'
    },
    Bengali: {
      good: 'দারুণ! আপনার বাক্যটি পরিষ্কার এবং স্বাভাবিক হয়েছে।',
      expand: 'আত্মবিশ্বাসের সাথে "because..." বা "Could you please..." যোগ করে পূর্ণ বাক্য বলুন।',
      myself: '"Myself..." না বলে "I am [Name]" বা "My name is [Name]" বলুন।',
      revert: '"Revert back"-এর বদলে "reply" বা "get back to me" ব্যবহার করুন।',
      goodname: '"What is your good name?"-এর বদলে ভদ্রভাবে "May I ask your name?" বলুন।',
      discuss: '"Discuss"-এর পরে "about" বসে না—সরাসরি "discuss the plan" বলুন।',
      having: '"I am having fever" না বলে "I have a fever" বলুন।',
      passedout: 'পড়াশোনার ক্ষেত্রে "passed out"-এর বদলে "graduated" বলুন।',
      didwent: '"Did / didn\'t"-এর পরে সবসময় মূল verb বসে ("did not go")।',
      yestgo: '"Yesterday" থাকলে past tense ("went") ব্যবহার করুন।'
    },
    Telugu: {
      good: 'చాలా బాగుంది! మీ వాక్యం స్పష్టంగా మరియు సహజంగా ఉంది.',
      expand: '"because..." లేదా "Could you please..." జోడించి పూర్తి వాక్యంగా మాట్లాడండి.',
      myself: '"Myself..." బదులు "I am [Name]" అని చెప్పండి.',
      revert: '"Revert back" బదులు "reply" లేదా "get back to me" వాడండి.',
      goodname: '"Good name" బదులు మర్యాదగా "May I ask your name?" అని అడగండి.',
      discuss: '"Discuss" తర్వాత "about" వాడకూడదు—"discuss the plan" అనండి.',
      having: '"I am having fever" బదులు "I have a fever" చెప్పండి.',
      passedout: 'చదువు గురించి చెప్పేటప్పుడు "passed out" బదులు "graduated" వాడండి.',
      didwent: '"Did / didn\'t" తర్వాత ఎల్లప్పుడూ V1 verb ("did not go") వాడాలి.',
      yestgo: '"Yesterday" ఉన్నప్పుడు past tense ("went") ఉపయోగించండి.'
    },
    Spanish: {
      good: '¡Muy bien! Tu frase suena clara, natural y educada.',
      expand: 'Intenta añadir una razón con "because..." o empezar con "Could you please...".',
      myself: 'Di "I am [Name]" en lugar de "Myself [Name]".',
      revert: 'Usa "reply" o "get back to me" en vez de "revert back".',
      goodname: 'Pregunta "May I ask your name?" para sonar natural.',
      discuss: '"Discuss" no lleva "about"; di "discuss the plan".',
      having: 'Di "I have a fever" en presente simple, no continuo.',
      passedout: 'Para estudios usa "graduated" ("passed out" significa desmayarse).',
      didwent: 'Después de "did not" usa el verbo base: "did not go".',
      yestgo: 'Con "yesterday" usa el pasado: "went".'
    },
    French: {
      good: 'Très bien ! Votre phrase est claire, naturelle et polie.',
      expand: 'Essayez d’ajouter "because..." ou une formule polie comme "Could you please...".',
      myself: 'Dites "I am [Name]" au lieu de "Myself [Name]".',
      revert: 'Utilisez "reply" ou "get back to me" plutôt que "revert back".',
      goodname: 'Demandez naturellement "May I ask your name?".',
      discuss: 'On ne met pas "about" après "discuss" : dites "discuss the plan".',
      having: 'Dites "I have a fever" au présent simple.',
      passedout: 'Pour les études, dites "graduated" ("passed out" veut dire s’évanouir).',
      didwent: 'Après "did not", utilisez toujours la base verbale : "did not go".',
      yestgo: 'Avec "yesterday", utilisez le prétérit : "went".'
    }
  };

  function getNativeExplain(slipKey) {
    const lang = localStorage.getItem('sq_native_lang') || 'English';
    const pack = NATIVE_EXPLAIN_PACKS[lang] || NATIVE_EXPLAIN_PACKS.English;
    return pack[slipKey] || pack.good || NATIVE_EXPLAIN_PACKS.English.good;
  }

  function detectSlipKey(text) {
    const clean = String(text || '').trim();
    const words = clean.split(/\s+/).filter(Boolean);
    if (/^\s*myself\b/i.test(clean) || /\bmyself\s+[a-z]{2,}/i.test(clean)) return 'myself';
    if (/\brevert\s+back\b/i.test(clean)) return 'revert';
    if (/\bgood\s+name\b/i.test(clean)) return 'goodname';
    if (/\bdiscuss\s+about\b/i.test(clean)) return 'discuss';
    if (/\bi\s+am\s+having\s+(a\s+)?(cold|fever|headache|cough|tension)\b/i.test(clean)) return 'having';
    if (/\bpassed\s+out\b/i.test(clean) && /\b(college|school|20\d{2}|degree|year)\b/i.test(clean)) return 'passedout';
    if (/\bdid\s+(not\s+)?went\b/i.test(clean)) return 'didwent';
    if (/\byesterday\b/i.test(clean) && /\bgo\b/i.test(clean)) return 'yestgo';
    if (words.length <= 4) return 'expand';
    return 'good';
  }

  function roundHalfBand(val) {
    return Math.max(4.0, Math.min(9.0, Math.round(val * 2) / 2));
  }

  function computeExamBandScores(userText, slipKey) {
    const clean = String(userText || '').trim();
    const words = clean.split(/\s+/).filter(Boolean);
    const uniqueRatio = words.length ? new Set(words.map(normalizeWord)).size / words.length : 0.5;
    const hasConnector = /\b(because|however|although|therefore|while|moreover|since|first|finally|specifically)\b/i.test(clean);
    const fillers = (clean.match(FILLER_REGEX) || []).length;

    const fluency = roundHalfBand(4.8 + Math.min(2.6, words.length * 0.14) + (hasConnector ? 0.6 : 0) - fillers * 0.45);
    const lexical = roundHalfBand(4.8 + uniqueRatio * 2.4 + (words.some(w => w.length >= 8) ? 0.8 : 0.2));
    const grammar = roundHalfBand((slipKey === 'good' ? 6.8 : 5.2) + (hasConnector ? 0.7 : 0) + (words.length >= 8 ? 0.5 : 0));
    const pronunciation = roundHalfBand(5.6 + Math.min(1.8, words.length * 0.1) - fillers * 0.3);
    const overall = roundHalfBand((fluency + lexical + grammar + pronunciation) / 4);

    return { fluency, lexical, grammar, pronunciation, overall };
  }

  const TutorClient = {
    async requestReply({ scenario, scenarioTitle, level, history, userText, turn }) {
      const nativeLang = localStorage.getItem('sq_native_lang') || 'English';
      const slipKey = detectSlipKey(userText);
      const isExam = Boolean(PRO_SCENARIOS[scenario]?.isExam || /interview|ielts|visa|tech_bpo|client/i.test(scenario));

      // Try Vercel Serverless /api/ai-tutor first (uses server GEMINI_API_KEY / OPENAI_API_KEY)
      if (navigator.onLine && localStorage.getItem('sq_disable_remote_api') !== 'true') {
        const ctrl = typeof AbortController !== 'undefined' ? new AbortController() : null;
        const timer = ctrl ? setTimeout(() => ctrl.abort(), 4500) : null;
        try {
          const resp = await fetch(`${getApiBase()}/api/ai-tutor`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            signal: ctrl ? ctrl.signal : undefined,
            body: JSON.stringify({
              scenario,
              scenarioTitle,
              level,
              nativeLang,
              history: (history || []).slice(-8),
              userText,
              turn,
              isExam
            })
          });
          if (timer) clearTimeout(timer);
          if (resp.ok) {
            const data = await resp.json();
            if (data && data.ok && data.reply) {
              return {
                source: 'live-server',
                reply: data.reply,
                correction: data.correction || '',
                nativeExplanation: data.nativeExplanation || getNativeExplain(slipKey),
                tip: data.tip || '',
                ieltsScores: data.ieltsScores || (isExam ? computeExamBandScores(userText, slipKey) : null)
              };
            }
          }
        } catch (e) {
          if (timer) clearTimeout(timer);
        }
      }

      // Built-in rich multi-language coach + exam simulator fallback
      const pro = PRO_SCENARIOS[scenario];
      let reply = null;
      if (pro) {
        reply = pro.followups[turn % pro.followups.length];
      }
      return {
        source: 'offline-coach',
        reply,
        correction: '',
        nativeExplanation: getNativeExplain(slipKey),
        tip: '',
        ieltsScores: isExam ? computeExamBandScores(userText, slipKey) : null
      };
    }
  };

  window.SpeakQuestProScenarios = {
    SCENARIOS: PRO_SCENARIOS,
    getNativeExplain,
    detectSlipKey,
    computeExamBandScores,
    TutorClient
  };

  // --------------------------------------------------------------------------
  // 3. CLOUD SYNC + GOOGLE SIGN-IN CONFIG CLIENT (SUPABASE + VERCEL API)
  // --------------------------------------------------------------------------
  const CloudSync = {
    _config: null,
    async getConfig() {
      if (this._config) return this._config;
      const fallback = { ok: true, aiConfigured: false, supabaseConfigured: false, supabaseUrl: '', supabaseAnonKey: '' };
      if (!navigator.onLine || localStorage.getItem('sq_disable_remote_api') === 'true') {
        this._config = fallback;
        return fallback;
      }
      const ctrl = typeof AbortController !== 'undefined' ? new AbortController() : null;
      const timer = ctrl ? setTimeout(() => ctrl.abort(), 3200) : null;
      try {
        const res = await fetch(`${getApiBase()}/api/cloud-config`, {
          signal: ctrl ? ctrl.signal : undefined
        });
        if (timer) clearTimeout(timer);
        if (res.ok) {
          const json = await res.json();
          this._config = { ...fallback, ...json };
          return this._config;
        }
      } catch (e) {
        if (timer) clearTimeout(timer);
      }
      this._config = fallback;
      return fallback;
    },
    getSession() {
      try {
        const raw = localStorage.getItem(CLOUD_SESSION_KEY);
        return raw ? JSON.parse(raw) : null;
      } catch (e) {
        return null;
      }
    },
    saveSession(sess) {
      try {
        if (sess) localStorage.setItem(CLOUD_SESSION_KEY, JSON.stringify(sess));
        else localStorage.removeItem(CLOUD_SESSION_KEY);
      } catch (e) {}
      this.refreshCloudBadgeUI();
    },
    async startGoogleOAuth() {
      const cfg = await this.getConfig();
      if (!cfg.supabaseConfigured || !cfg.supabaseUrl) {
        return { configured: false, reason: 'SUPABASE_NOT_CONFIGURED' };
      }
      const redirectTo = window.location.protocol === 'file:'
        ? REMOTE_API_ORIGIN
        : `${window.location.origin}${window.location.pathname}`;
      const oauthUrl = `${cfg.supabaseUrl}/auth/v1/authorize?provider=google&redirect_to=${encodeURIComponent(redirectTo)}`;
      window.location.href = oauthUrl;
      return { configured: true, redirecting: true };
    },
    async handleOAuthRedirectCallback() {
      try {
        const hash = String(window.location.hash || '');
        if (!hash.includes('access_token=')) return false;
        const params = new URLSearchParams(hash.replace(/^#/, ''));
        const accessToken = params.get('access_token');
        if (!accessToken) return false;
        const cfg = await this.getConfig();
        if (!cfg.supabaseUrl || !cfg.supabaseAnonKey) return false;

        const userResp = await fetch(`${cfg.supabaseUrl}/auth/v1/user`, {
          headers: { apikey: cfg.supabaseAnonKey, Authorization: `Bearer ${accessToken}` }
        });
        if (!userResp.ok) return false;
        const user = await userResp.json();
        const email = user?.email || '';
        const name = user?.user_metadata?.full_name || user?.user_metadata?.name || (email ? email.split('@')[0] : 'Learner');
        this.saveSession({
          userId: user.id,
          email,
          name,
          accessToken,
          signedInAt: new Date().toISOString()
        });

        // Clean URL hash cleanly
        try { window.history.replaceState(null, '', window.location.pathname + window.location.search); } catch (e) {}

        // Hydrate local profile & pull cloud backup if present
        if (window.SpeakQuestAuthEngine?.socialQuickSignIn) {
          await window.SpeakQuestAuthEngine.socialQuickSignIn('google', { name, email, stayInOnboarding: false });
        }
        const pulled = await this.pullBackup();
        if (!pulled.ok || !pulled.found) {
          await this.pushBackup();
        }
        return true;
      } catch (e) {
        return false;
      }
    },
    async pushBackup() {
      const sess = this.getSession();
      if (!sess || !sess.accessToken) {
        return { ok: false, error: 'Sign in with Google Cloud Sync first.' };
      }
      if (!window.SpeakQuestSyncEngine?.exportCode) {
        return { ok: false, error: 'Sync encoder unavailable.' };
      }
      try {
        const payload = window.SpeakQuestSyncEngine.exportCode();
        const resp = await fetch(`${getApiBase()}/api/cloud-sync`, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Authorization: `Bearer ${sess.accessToken}`
          },
          body: JSON.stringify({ payload, displayName: sess.name || '' })
        });
        const json = await resp.json();
        if (!resp.ok || !json.ok) {
          return { ok: false, error: json?.error || `Sync failed (${resp.status})` };
        }
        try { localStorage.setItem('sq_cloud_last_sync', json.updatedAt || new Date().toISOString()); } catch (e) {}
        this.refreshCloudBadgeUI();
        return { ok: true, updatedAt: json.updatedAt };
      } catch (e) {
        return { ok: false, error: 'Network error during cloud backup.' };
      }
    },
    async pullBackup() {
      const sess = this.getSession();
      if (!sess || !sess.accessToken) {
        return { ok: false, error: 'Sign in with Google Cloud Sync first.' };
      }
      try {
        const resp = await fetch(`${getApiBase()}/api/cloud-sync`, {
          headers: { Authorization: `Bearer ${sess.accessToken}` }
        });
        const json = await resp.json();
        if (!resp.ok || !json.ok) {
          return { ok: false, error: json?.error || `Restore failed (${resp.status})` };
        }
        if (!json.found || !json.payload) {
          return { ok: true, found: false };
        }
        const imported = window.SpeakQuestSyncEngine?.importCode(json.payload);
        try { localStorage.setItem('sq_cloud_last_sync', json.updatedAt || new Date().toISOString()); } catch (e) {}
        this.refreshCloudBadgeUI();
        return { ok: Boolean(imported?.ok), found: true, updatedAt: json.updatedAt };
      } catch (e) {
        return { ok: false, error: 'Network error pulling cloud backup.' };
      }
    },
    getPurchases() {
      try {
        return JSON.parse(localStorage.getItem(PURCHASES_KEY) || '[]') || [];
      } catch (e) {
        return [];
      }
    },
    refreshCloudBadgeUI() {
      const el = document.getElementById('settCloudSyncStatus');
      if (!el) return;
      const sess = this.getSession();
      const last = localStorage.getItem('sq_cloud_last_sync');
      if (sess && sess.email) {
        const when = last ? ` • Synced ${new Date(last).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}` : '';
        el.textContent = `☁️ Google Sync: ${sess.email}${when}`;
      } else {
        el.textContent = 'On-Device Backup Ready • Connect Google Cloud Sync';
      }
    }
  };

  window.SpeakQuestCloudSync = CloudSync;

  document.addEventListener('DOMContentLoaded', async () => {
    CloudSync.refreshCloudBadgeUI();
    await CloudSync.handleOAuthRedirectCallback();
  });
})();
