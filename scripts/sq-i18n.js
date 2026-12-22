/* ==========================================================================
   SPEAKQUEST 6-LANGUAGE LOCALIZATION & BILINGUAL LEARNING HINTS
   Supports: English, Hindi, Marathi, Tamil, Bengali, Telugu
   ========================================================================== */
(function initSpeakQuestI18n() {
  const UI_STRINGS = {
    English: {
      ob_welcome_cta: 'Get Started ➔',
      ob_features_title: 'Master English<br><span>Step by Step</span>',
      ob_features_next: 'Next ➔',
      ob_lang_title: 'Choose Your Language',
      ob_lang_sub: 'Select your app language',
      ob_lang_continue: 'Continue ➔',
      ob_acct_title: 'Create Your Account',
      ob_acct_sub: 'Start your English learning journey',
      ob_goal_title: "What's Your Goal?",
      ob_goal_sub: 'Help us personalize your learning',
      ob_level_title: 'Select Your Level?',
      ob_level_sub: "We'll design the right plan for you",
      nav_home: 'Home',
      nav_learn: 'Learn',
      nav_practice: 'Practice',
      nav_progress: 'Progress',
      nav_more: 'More',
      tile_courses: 'Courses',
      tile_speaking: 'Speaking',
      tile_vocab: 'Vocabulary',
      tile_grammar: 'Grammar',
      speak_title: 'Practice Speaking',
      speak_prompt: 'Speak This Sentence',
      speak_listen: 'Listen',
      speak_tap: 'Tap to Speak',
      speak_hint: 'Hint',
      vocab_title: 'Build Vocabulary',
      vocab_meaning: 'Meaning',
      vocab_example: 'Example',
      grammar_title: 'Grammar Made Easy',
      grammar_practice: 'Practice Now ➔',
      conv_title: 'Real-Life Conversations',
      conv_cta: 'Practice This Conversation ➔',
      progress_title: 'My Progress',
      settings_title: 'Settings',
      profile_title: 'Profile'
    },
    Hindi: {
      ob_welcome_cta: 'शुरू करें ➔',
      ob_features_title: 'कदम दर कदम<br><span>अंग्रेज़ी सीखें</span>',
      ob_features_next: 'आगे बढ़ें ➔',
      ob_lang_title: 'अपनी भाषा चुनें',
      ob_lang_sub: 'ऐप की भाषा चुनें',
      ob_lang_continue: 'जारी रखें ➔',
      ob_acct_title: 'अपना खाता बनाएँ',
      ob_acct_sub: 'अंग्रेज़ी सीखने की यात्रा शुरू करें',
      ob_goal_title: 'आपका लक्ष्य क्या है?',
      ob_goal_sub: 'आपकी सीखने की योजना तैयार करने में मदद करें',
      ob_level_title: 'अपना स्तर चुनें',
      ob_level_sub: 'हम आपके लिए सही अभ्यास योजना बनाएँगे',
      nav_home: 'होम',
      nav_learn: 'सीखें',
      nav_practice: 'अभ्यास',
      nav_progress: 'प्रगति',
      nav_more: 'अधिक',
      tile_courses: 'कोर्स',
      tile_speaking: 'बोलें',
      tile_vocab: 'शब्दावली',
      tile_grammar: 'व्याकरण',
      speak_title: 'बोलने का अभ्यास',
      speak_prompt: 'यह वाक्य बोलें',
      speak_listen: 'सुनें',
      speak_tap: 'बोलने के लिए टैप करें',
      speak_hint: 'संकेत',
      vocab_title: 'शब्दावली बढ़ाएँ',
      vocab_meaning: 'अर्थ',
      vocab_example: 'उदाहरण',
      grammar_title: 'आसान व्याकरण',
      grammar_practice: 'अभी अभ्यास करें ➔',
      conv_title: 'रोज़मर्रा की बातचीत',
      conv_cta: 'इस बातचीत का अभ्यास करें ➔',
      progress_title: 'मेरी प्रगति',
      settings_title: 'सेटिंग्स',
      profile_title: 'प्रोफ़ाइल'
    },
    Marathi: {
      ob_welcome_cta: 'सुरू करा ➔',
      ob_features_title: 'टप्प्याटप्प्याने<br><span>इंग्रजी शिका</span>',
      ob_features_next: 'पुढे ➔',
      ob_lang_title: 'तुमची भाषा निवडा',
      ob_lang_sub: 'अॅपची भाषा निवडा',
      ob_lang_continue: 'पुढे चला ➔',
      ob_acct_title: 'तुमचे खाते तयार करा',
      ob_acct_sub: 'इंग्रजी शिकण्याचा प्रवास सुरू करा',
      ob_goal_title: 'तुमचे ध्येय काय आहे?',
      ob_goal_sub: 'तुमचा अभ्यासक्रम वैयक्तिकृत करूया',
      ob_level_title: 'तुमची पातळी निवडा',
      ob_level_sub: 'तुमच्यासाठी योग्य योजना तयार करू',
      nav_home: 'होम',
      nav_learn: 'शिका',
      nav_practice: 'सराव',
      nav_progress: 'प्रगती',
      nav_more: 'अधिक',
      tile_courses: 'कोर्सेस',
      tile_speaking: 'बोलणे',
      tile_vocab: 'शब्दसंग्रह',
      tile_grammar: 'व्याकरण',
      speak_title: 'बोलण्याचा सराव',
      speak_prompt: 'हे वाक्य बोला',
      speak_listen: 'ऐका',
      speak_tap: 'बोलण्यासाठी टॅप करा',
      speak_hint: 'मदत',
      vocab_title: 'शब्दसंग्रह वाढवा',
      vocab_meaning: 'अर्थ',
      vocab_example: 'उदाहरण',
      grammar_title: 'सोपे व्याकरण',
      grammar_practice: 'आता सराव करा ➔',
      conv_title: 'दैनंदिन संवाद',
      conv_cta: 'या संवादाचा सराव करा ➔',
      progress_title: 'माझी प्रगती',
      settings_title: 'सेटिंग्ज',
      profile_title: 'प्रोफाइल'
    },
    Tamil: {
      ob_welcome_cta: 'தொடங்கவும் ➔',
      ob_features_title: 'படிப்படியாக<br><span>ஆங்கிலம் கற்கவும்</span>',
      ob_features_next: 'அடுத்து ➔',
      ob_lang_title: 'உங்கள் மொழியைத் தேர்ந்தெடுக்கவும்',
      ob_lang_sub: 'செயலி மொழியைத் தேர்வு செய்க',
      ob_lang_continue: 'தொடரவும் ➔',
      ob_acct_title: 'கணக்கை உருவாக்கவும்',
      ob_acct_sub: 'ஆங்கிலம் பேசும் பயணத்தைத் தொடங்குங்கள்',
      ob_goal_title: 'உங்கள் இலக்கு என்ன?',
      ob_goal_sub: 'உங்களுக்கு ஏற்ற பாடத்தை அமைப்போம்',
      ob_level_title: 'உங்கள் நிலையைத் தேர்ந்தெடுக்கவும்',
      ob_level_sub: 'சரியான பயிற்சித் திட்டத்தை உருவாக்குவோம்',
      nav_home: 'முகப்பு',
      nav_learn: 'கற்க',
      nav_practice: 'பயிற்சி',
      nav_progress: 'முன்னேற்றம்',
      nav_more: 'மேலும்',
      tile_courses: 'பாடங்கள்',
      tile_speaking: 'பேச்சு',
      tile_vocab: 'சொற்கள்',
      tile_grammar: 'இலக்கணம்',
      speak_title: 'பேசப் பழகுங்கள்',
      speak_prompt: 'இந்த வாக்கியத்தைப் பேசுங்கள்',
      speak_listen: 'கேட்க',
      speak_tap: 'பேச தட்டவும்',
      speak_hint: 'குறிப்பு',
      vocab_title: 'சொல்வளம் வளர்க்கவும்',
      vocab_meaning: 'பொருள்',
      vocab_example: 'எடுத்துக்காட்டு',
      grammar_title: 'எளிய இலக்கணம்',
      grammar_practice: 'இப்போது பயிற்சி செய்யவும் ➔',
      conv_title: 'அன்றாட உரையாடல்கள்',
      conv_cta: 'இந்த உரையாடலைப் பழகுங்கள் ➔',
      progress_title: 'என் முன்னேற்றம்',
      settings_title: 'அமைப்புகள்',
      profile_title: 'சுயவிவரம்'
    },
    Bengali: {
      ob_welcome_cta: 'শুরু করুন ➔',
      ob_features_title: 'ধাপে ধাপে<br><span>ইংরেজি শিখুন</span>',
      ob_features_next: 'পরবর্তী ➔',
      ob_lang_title: 'আপনার ভাষা বেছে নিন',
      ob_lang_sub: 'অ্যাপের ভাষা নির্বাচন করুন',
      ob_lang_continue: 'চালিয়ে যান ➔',
      ob_acct_title: 'অ্যাকাউন্ট তৈরি করুন',
      ob_acct_sub: 'ইংরেজি শেখার যাত্রা শুরু করুন',
      ob_goal_title: 'আপনার লক্ষ্য কী?',
      ob_goal_sub: 'আপনার শেখার পরিকল্পনা সাজাতে সাহায্য করুন',
      ob_level_title: 'আপনার স্তর বেছে নিন',
      ob_level_sub: 'আমরা আপনার জন্য সঠিক পরিকল্পনা তৈরি করব',
      nav_home: 'হোম',
      nav_learn: 'শিখুন',
      nav_practice: 'অনুশীলন',
      nav_progress: 'অগ্রগতি',
      nav_more: 'আরও',
      tile_courses: 'কোর্স',
      tile_speaking: 'বলা',
      tile_vocab: 'শব্দভাণ্ডার',
      tile_grammar: 'ব্যাকরণ',
      speak_title: 'বলার অনুশীলন',
      speak_prompt: 'এই বাক্যটি বলুন',
      speak_listen: 'শুনুন',
      speak_tap: 'বলতে ট্যাপ করুন',
      speak_hint: 'ইঙ্গিত',
      vocab_title: 'শব্দভাণ্ডার বাড়ান',
      vocab_meaning: 'অর্থ',
      vocab_example: 'উদাহরণ',
      grammar_title: 'সহজ ব্যাকরণ',
      grammar_practice: 'এখনই অনুশীলন করুন ➔',
      conv_title: 'বাস্তব জীবনের কথোপকথন',
      conv_cta: 'এই কথোপকথন অনুশীলন করুন ➔',
      progress_title: 'আমার অগ্রগতি',
      settings_title: 'সেটিংস',
      profile_title: 'প্রোফাইল'
    },
    Telugu: {
      ob_welcome_cta: 'ప్రారంభించండి ➔',
      ob_features_title: 'దశలవారీగా<br><span>ఇంగ్లీష్ నేర్చుకోండి</span>',
      ob_features_next: 'తరువాత ➔',
      ob_lang_title: 'మీ భాషను ఎంచుకోండి',
      ob_lang_sub: 'యాప్ భాషను ఎంచుకోండి',
      ob_lang_continue: 'కొనసాగించండి ➔',
      ob_acct_title: 'ఖాతాను సృష్టించండి',
      ob_acct_sub: 'మీ ఇంగ్లీష్ అభ్యాస ప్రయాణాన్ని ప్రారంభించండి',
      ob_goal_title: 'మీ లక్ష్యం ఏమిటి?',
      ob_goal_sub: 'మీ అభ్యాసాన్ని వ్యక్తిగతీకరించడానికి సహాయం చేయండి',
      ob_level_title: 'మీ స్థాయిని ఎంచుకోండి',
      ob_level_sub: 'మీ కోసం సరైన ప్రణాళికను రూపొందిస్తాము',
      nav_home: 'హోమ్',
      nav_learn: 'నేర్చుకోండి',
      nav_practice: 'సాధన',
      nav_progress: 'పురోగతి',
      nav_more: 'మరిన్ని',
      tile_courses: 'కోర్సులు',
      tile_speaking: 'మాట్లాడటం',
      tile_vocab: 'పదజాలం',
      tile_grammar: 'వ్యాకరణం',
      speak_title: 'మాట్లాడే సాధన',
      speak_prompt: 'ఈ వాక్యాన్ని మాట్లాడండి',
      speak_listen: 'వినండి',
      speak_tap: 'మాట్లాడటానికి ట్యాప్ చేయండి',
      speak_hint: 'సూచన',
      vocab_title: 'పదజాలాన్ని పెంచుకోండి',
      vocab_meaning: 'అర్థం',
      vocab_example: 'ఉదాహరణ',
      grammar_title: 'సులభమైన వ్యాకరణం',
      grammar_practice: 'ఇప్పుడే సాధన చేయండి ➔',
      conv_title: 'నిజ జీవిత సంభాషణలు',
      conv_cta: 'ఈ సంభాషణను సాధన చేయండి ➔',
      progress_title: 'నా పురోగతి',
      settings_title: 'సెట్టింగ్‌లు',
      profile_title: 'ప్రొఫైల్'
    }
  };

  // Word-level native glosses for core daily vocabulary
  const VOCAB_GLOSSES = {
    Confident: { Hindi: 'आत्मविश्वासी', Marathi: 'आत्मविश्वासू', Tamil: 'தன்னம்பிக்கையுள்ள', Bengali: 'আত্মবিশ্বাসী', Telugu: 'ఆత్మవిశ్వాసంతో' },
    Clarify: { Hindi: 'स्पष्ट करना', Marathi: 'स्पष्ट करणे', Tamil: 'தெளிவுபடுத்து', Bengali: 'পরিষ্কার করা', Telugu: 'స్పష్టం చేయు' },
    Patient: { Hindi: 'धैर्यवान', Marathi: 'संयमी', Tamil: 'பொறுமையான', Bengali: 'ধৈর্যশীল', Telugu: 'సహనంగల' },
    Polite: { Hindi: 'विनम्र', Marathi: 'नम्र', Tamil: 'மரியாதையான', Bengali: 'বিনয়ী', Telugu: 'వినయపూర్వకమైన' },
    Schedule: { Hindi: 'समय-सारणी', Marathi: 'वेळापत्रक', Tamil: 'நேர அட்டவணை', Bengali: 'সময়সূচী', Telugu: 'సమయ పట్టిక' },
    Confirm: { Hindi: 'पुष्टि करना', Marathi: 'खात्री करणे', Tamil: 'உறுதிப்படுத்து', Bengali: 'নিশ্চিত করা', Telugu: 'నిర్ధారించు' },
    Exchange: { Hindi: 'बदलना', Marathi: 'बदलणे', Tamil: 'மாற்றிக்கொள்ளு', Bengali: 'বদল করা', Telugu: 'మార్పిడి చేయు' },
    Deliver: { Hindi: 'पहुँचाना', Marathi: 'पोहोचवणे', Tamil: 'விநியோகி', Bengali: 'পৌঁছে দেওয়া', Telugu: 'అందజేయు' },
    Recommend: { Hindi: 'सुझाव देना', Marathi: 'शिफारस करणे', Tamil: 'பரிந்துரை', Bengali: 'সুপারিশ করা', Telugu: 'సిఫార్సు చేయు' },
    Comfortable: { Hindi: 'आरामदायक / सहज', Marathi: 'सोयीस्कर', Tamil: 'வசதியான', Bengali: 'স্বাচ্ছন্দ্যময়', Telugu: 'సౌకర్యవంతమైన' }
  };

  const HINT_PREFIX = {
    Hindi: 'सुझाव: आराम से साफ़ बोलें और मुख्य शब्दों पर ज़ोर दें।',
    Marathi: 'टीप: शांतपणे आणि स्पष्ट बोला, मुख्य शब्दांवर भर द्या.',
    Tamil: 'குறிப்பு: மெதுவாகவும் தெளிவாகவும் முக்கிய சொற்களை அழுத்திப் பேசுங்கள்.',
    Bengali: 'টিপস: ধীরে ও স্পষ্টভাবে মূল শব্দগুলোতে জোর দিয়ে বলুন।',
    Telugu: 'సూచన: నెమ్మదిగా మరియు స్పష్టంగా ముఖ్య పదాలపై ఒత్తిడి ఇచ్చి మాట్లాడండి.'
  };

  const GRAMMAR_NOTES = {
    'bp_g4': {
      Hindi: 'अतीत में शुरू होकर वर्तमान से जुड़े काम के लिए (जैसे: मैंने काम पूरा कर लिया है)।',
      Marathi: 'भूतकाळात घडलेली पण वर्तमानाशी जोडलेली क्रिया (उदा. मी काम पूर्ण केले आहे).',
      Tamil: 'கடந்த காலத்தில் நடந்து நிகழ்காலத்துடன் தொடர்புடைய செயல் (உதா: நான் வேலையை முடித்துவிட்டேன்).',
      Bengali: 'অতীতে শুরু হয়ে বর্তমানের সাথে যুক্ত কাজের জন্য (যেমন: আমি কাজটি শেষ করেছি)।',
      Telugu: 'గతంలో జరిగి ప్రస్తుతానికి సంబంధించిన పని కోసం (ఉదా: నేను పని పూర్తి చేశాను).'
    }
  };

  const getLang = () => localStorage.getItem('sq_native_lang') || 'English';

  const t = (key) => {
    const lang = getLang();
    return (UI_STRINGS[lang] && UI_STRINGS[lang][key]) || UI_STRINGS.English[key] || '';
  };

  const setText = (sel, val, isHtml = false) => {
    const el = document.querySelector(sel);
    if (!el || !val) return;
    if (isHtml) el.innerHTML = val;
    else el.textContent = val;
  };

  const applyLanguage = () => {
    const lang = getLang();
    document.documentElement.setAttribute('data-app-lang', lang);

    // Selected option highlight in Screen 4
    document.querySelectorAll('#obLangOptionsList .exact-lang-option').forEach(opt => {
      opt.classList.toggle('selected', (opt.dataset.lang || 'English') === lang);
    });

    const langVal = document.getElementById('settPageLangVal');
    if (langVal) langVal.textContent = `App language: ${lang}`;

    setText('#obWelcomeGetStartedBtn span', t('ob_welcome_cta'));
    setText('#obStepFeatures .sq-ob-hero-title', t('ob_features_title'), true);
    setText('#obFeaturesNextBtn span', t('ob_features_next'));
    setText('#obStepLanguage .sq-ob-hero-title', t('ob_lang_title'));
    setText('#obStepLanguage .sq-ob-hero-sub', t('ob_lang_sub'));
    setText('#obLangContinueBtn span', t('ob_lang_continue'));
    setText('#obStepAccount .sq-ob-hero-title', t('ob_acct_title'));
    setText('#obStepAccount .sq-ob-hero-sub', t('ob_acct_sub'));
    setText('#obStepGoal .sq-ob-hero-title', t('ob_goal_title'));
    setText('#obStepGoal .sq-ob-hero-sub', t('ob_goal_sub'));
    setText('#obStepLevel .sq-ob-hero-title', t('ob_level_title'));
    setText('#obStepLevel .sq-ob-hero-sub', t('ob_level_sub'));

    setText('#navItemHome span', t('nav_home'));
    setText('#navItemLearn span', t('nav_learn'));
    setText('#navItemPractice span', t('nav_practice'));
    setText('#navItemProgress span', t('nav_progress'));
    setText('#navItemMore span', t('nav_more'));

    setText('#cardDailyLessons .sq-ht-label', t('tile_courses'));
    setText('#cardPracticeSpeaking .sq-ht-label', t('tile_speaking'));
    setText('#cardBuildVocab .sq-ht-label', t('tile_vocab'));
    setText('#cardGrammarEasy .sq-ht-label', t('tile_grammar'));

    setText('#practiceSpeakingScreen .engine-header-title', t('speak_title'));
    setText('#practiceSpeakingScreen .speak-prompt-label', t('speak_prompt'));
    setText('#speakingListenBtn .action-control-label', t('speak_listen'));
    setText('#speakingTapMicBtn .action-control-label', t('speak_tap'));
    setText('#speakingHintBtn .action-control-label', t('speak_hint'));

    setText('#vocabBuilderScreen .engine-header-title', t('vocab_title'));
    setText('#vocabBuilderScreen .vocab-pill-badge.meaning', t('vocab_meaning'));
    setText('#vocabBuilderScreen .vocab-pill-badge.example', t('vocab_example'));

    setText('#grammarEasyScreen .engine-header-title', t('grammar_title'));
    setText('#grammarPracticeBtn', t('grammar_practice'));
    setText('#realConversationsScreen .engine-header-title', t('conv_title'));
    setText('#practiceConversationBtn span', t('conv_cta'));

    setText('#myProgressScreen .engine-header-title', t('progress_title'));
    setText('#settingsScreen .engine-header-title', t('settings_title'));
    setText('#myProfileScreen .engine-header-title', t('profile_title'));
  };

  window.SpeakQuestI18n = {
    getLang,
    t,
    applyLanguage,
    getVocabGloss(word) {
      const lang = getLang();
      if (lang === 'English') return '';
      const entry = VOCAB_GLOSSES[word];
      return entry && entry[lang] ? entry[lang] : '';
    },
    getGrammarNote(lessonId) {
      const lang = getLang();
      if (lang === 'English') return '';
      const entry = GRAMMAR_NOTES[lessonId];
      return entry && entry[lang] ? entry[lang] : '';
    },
    getSpeakingHint(englishHint) {
      const lang = getLang();
      if (lang === 'English' || !HINT_PREFIX[lang]) return englishHint;
      return `${englishHint} (${HINT_PREFIX[lang]})`;
    }
  };
})();
