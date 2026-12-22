/* ==========================================================================
   SPEAKQUEST 6-LANGUAGE UI LOCALIZATION & 8-LANGUAGE MULTI-STUDY ENGINE
   1) App UI Languages: English, Hindi, Marathi, Tamil, Bengali, Telugu
   2) Simultaneous Target Study Languages: English, Hindi, Spanish, French,
      Marathi, Tamil, Bengali, Telugu
   ========================================================================== */
(function initSpeakQuestI18n() {
  const UI_STRINGS = {
    English: {
      ob_welcome_cta: 'Get Started ➔',
      ob_features_title: 'Master English<br>Step by Step',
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
      home_goal_title: 'Your Learning Goal',
      home_daily_title: 'Daily Goal',
      home_daily_sub: 'Complete 2 lessons today',
      tile_courses: 'Courses',
      tile_speaking: 'Speaking',
      tile_vocab: 'Vocabulary',
      tile_grammar: 'Grammar',
      learn_title: 'Learn',
      learn_tab_courses: 'Courses',
      learn_tab_topics: 'Topics',
      learn_tab_plan: 'My Plan',
      track_basics: 'English Basics',
      track_basics_sub: 'Build a strong foundation',
      track_conv: 'Everyday Conversations',
      track_conv_sub: 'Speak in real-life situations',
      track_grammar: 'Grammar Essentials',
      track_grammar_sub: 'Learn grammar easily',
      track_vocab: 'Vocabulary Builder',
      track_vocab_sub: 'Master useful words',
      speak_title: 'Practice Speaking',
      speak_prompt: 'Speak This Sentence',
      speak_listen: 'Listen',
      speak_tap: 'Tap to Speak',
      speak_hint: 'Hint',
      vocab_title: 'Build Vocabulary',
      vocab_deck_lbl: "Today's Words",
      vocab_meaning: 'Meaning',
      vocab_example: 'Example',
      grammar_title: 'Grammar Made Easy',
      grammar_struct: 'Structure',
      grammar_examples: 'Examples',
      grammar_practice: 'Practice Now ➔',
      conv_title: 'Real-Life Conversations',
      conv_travel: 'Travel',
      conv_shopping: 'Shopping',
      conv_work: 'Work',
      conv_daily: 'Daily Life',
      conv_key_phrases: 'Key Phrases',
      conv_cta: 'Practice This Conversation ➔',
      progress_title: 'My Progress',
      streak_title: 'Daily Streak',
      rewards_title: 'Rewards',
      rewards_pts_lbl: 'Quest Points',
      rewards_redeem: 'Redeem Rewards ➔',
      plan_title: 'My Plan',
      plan_week: 'This Week',
      plan_month: 'This Month',
      plan_overall: 'Overall',
      notif_title: 'Notifications',
      profile_title: 'Profile',
      prof_level_lbl: 'Learning Level',
      prof_plan: 'My Plan',
      prof_bookmarks: 'Bookmarks',
      prof_downloads: 'Download Lessons',
      prof_settings: 'Settings',
      prof_help: 'Help & Support',
      settings_title: 'Settings',
      sett_account: 'Account',
      sett_account_sub: 'Manage your profile',
      sett_prefs: 'Learning Preferences',
      sett_prefs_sub: 'Level, goal, and plan',
      sett_lang: 'Language',
      sett_notif: 'Notifications',
      sett_notif_sub: 'Lesson, reminder, and updates',
      sett_offline: 'Download for Offline',
      sett_offline_sub: 'Learn without internet',
      sett_appear: 'Appearance',
      sett_about: 'About SpeakQuest'
    },
    Hindi: {
      ob_welcome_cta: 'शुरू करें ➔',
      ob_features_title: 'कदम दर कदम<br>भाषाएँ सीखें',
      ob_features_next: 'आगे बढ़ें ➔',
      ob_lang_title: 'अपनी भाषा चुनें',
      ob_lang_sub: 'ऐप की भाषा चुनें',
      ob_lang_continue: 'जारी रखें ➔',
      ob_acct_title: 'अपना खाता बनाएँ',
      ob_acct_sub: 'अपनी सीखने की यात्रा शुरू करें',
      ob_goal_title: 'आपका लक्ष्य क्या है?',
      ob_goal_sub: 'हम आपके सीखने को बेहतर बनाएँगे',
      ob_level_title: 'अपना स्तर चुनें?',
      ob_level_sub: 'हम आपके लिए सही प्लान बनाएँगे',
      nav_home: 'होम',
      nav_learn: 'सीखें',
      nav_practice: 'बोलें',
      nav_progress: 'प्रगति',
      nav_more: 'अधिक',
      home_goal_title: 'आपका सीखने का लक्ष्य',
      home_daily_title: 'दैनिक लक्ष्य',
      home_daily_sub: 'आज 2 पाठ पूरे करें',
      tile_courses: 'कोर्स',
      tile_speaking: 'बोलना',
      tile_vocab: 'शब्दावली',
      tile_grammar: 'व्याकरण',
      learn_title: 'सीखें',
      learn_tab_courses: 'कोर्स',
      learn_tab_topics: 'विषय',
      learn_tab_plan: 'मेरा प्लान',
      track_basics: 'बुनियादी अंग्रेज़ी',
      track_basics_sub: 'मज़बूत नींव बनाएँ',
      track_conv: 'रोज़मर्रा की बातचीत',
      track_conv_sub: 'असल ज़िंदगी में बोलें',
      track_grammar: 'आसान व्याकरण',
      track_grammar_sub: 'सरल नियम सीखें',
      track_vocab: 'शब्द संग्रह',
      track_vocab_sub: 'जरूरी शब्द सीखें',
      speak_title: 'बोलने का अभ्यास',
      speak_prompt: 'यह वाक्य बोलें',
      speak_listen: 'सुनें',
      speak_tap: 'बोलने के लिए दबाएँ',
      speak_hint: 'सुझाव',
      vocab_title: 'शब्दावली बढ़ाएँ',
      vocab_deck_lbl: 'आज के शब्द',
      vocab_meaning: 'अर्थ',
      vocab_example: 'उदाहरण',
      grammar_title: 'आसान व्याकरण',
      grammar_struct: 'संरचना',
      grammar_examples: 'उदाहरण',
      grammar_practice: 'अभी अभ्यास करें ➔',
      conv_title: 'वास्तविक बातचीत',
      conv_travel: 'यात्रा',
      conv_shopping: 'खरीदारी',
      conv_work: 'काम',
      conv_daily: 'दैनिक जीवन',
      conv_key_phrases: 'मुख्य वाक्य',
      conv_cta: 'इस बातचीत का अभ्यास करें ➔',
      progress_title: 'मेरी प्रगति',
      streak_title: 'दैनिक स्ट्रीक',
      rewards_title: 'इनाम',
      rewards_pts_lbl: 'क्वेस्ट पॉइंट्स',
      rewards_redeem: 'इनाम रिडीम करें ➔',
      plan_title: 'मेरा प्लान',
      plan_week: 'इस सप्ताह',
      plan_month: 'इस माह',
      plan_overall: 'कुल',
      notif_title: 'सूचनाएँ',
      profile_title: 'प्रोफ़ाइल',
      prof_level_lbl: 'सीखने का स्तर',
      prof_plan: 'मेरा प्लान',
      prof_bookmarks: 'बुकमार्क',
      prof_downloads: 'ऑफ़लाइन पाठ',
      prof_settings: 'सेटिंग्स',
      prof_help: 'सहायता',
      settings_title: 'सेटिंग्स',
      sett_account: 'खाता',
      sett_account_sub: 'अपनी प्रोफ़ाइल संभालें',
      sett_prefs: 'सीखने की प्राथमिकताएँ',
      sett_prefs_sub: 'स्तर, लक्ष्य और प्लान',
      sett_lang: 'भाषा',
      sett_notif: 'सूचनाएँ',
      sett_notif_sub: 'पाठ, रिमाइंडर और अपडेट',
      sett_offline: 'ऑफ़लाइन डाउनलोड',
      sett_offline_sub: 'बिना इंटरनेट सीखें',
      sett_appear: 'थीम (लाइट / डार्क)',
      sett_about: 'SpeakQuest के बारे में'
    },
    Marathi: {
      ob_welcome_cta: 'सुरू करा ➔',
      ob_features_title: 'टप्प्याटप्प्याने<br>भाषा शिका',
      ob_features_next: 'पुढे ➔',
      ob_lang_title: 'तुमची भाषा निवडा',
      ob_lang_sub: 'अॅपची भाषा निवडा',
      ob_lang_continue: 'पुढे सुरू ठेवा ➔',
      ob_acct_title: 'तुमचे खाते तयार करा',
      ob_acct_sub: 'शिकण्याचा प्रवास सुरू करा',
      ob_goal_title: 'तुमचे ध्येय काय आहे?',
      ob_goal_sub: 'तुमच्या गरजेनुसार अभ्यास तयार करू',
      ob_level_title: 'तुमची पातळी निवडा?',
      ob_level_sub: 'आम्ही योग्य योजना तयार करू',
      nav_home: 'होम',
      nav_learn: 'शिका',
      nav_practice: 'सराव',
      nav_progress: 'प्रगती',
      nav_more: 'अधिक',
      home_goal_title: 'तुमचे शिकण्याचे ध्येय',
      home_daily_title: 'दैनिक ध्येय',
      home_daily_sub: 'आज 2 धडे पूर्ण करा',
      tile_courses: 'कोर्स',
      tile_speaking: 'बोलणे',
      tile_vocab: 'शब्दसंग्रह',
      tile_grammar: 'व्याकरण',
      learn_title: 'शिका',
      learn_tab_courses: 'कोर्स',
      learn_tab_topics: 'विषय',
      learn_tab_plan: 'माझी योजना',
      track_basics: 'मूलभूत इंग्रजी',
      track_basics_sub: 'मजबूत पाया घडवा',
      track_conv: 'दैनिक संभाषण',
      track_conv_sub: 'खऱ्या प्रसंगांत बोला',
      track_grammar: 'सोपे व्याकरण',
      track_grammar_sub: 'सहज नियम शिका',
      track_vocab: 'शब्दसंग्रह',
      track_vocab_sub: 'उपयुक्त शब्द शिका',
      speak_title: 'बोलण्याचा सराव',
      speak_prompt: 'हे वाक्य बोला',
      speak_listen: 'ऐका',
      speak_tap: 'बोलण्यासाठी दाबा',
      speak_hint: 'टीप',
      vocab_title: 'शब्दसंग्रह वाढवा',
      vocab_deck_lbl: 'आजचे शब्द',
      vocab_meaning: 'अर्थ',
      vocab_example: 'उदाहरण',
      grammar_title: 'सोपे व्याकरण',
      grammar_struct: 'रचना',
      grammar_examples: 'उदाहरणे',
      grammar_practice: 'आता सराव करा ➔',
      conv_title: 'दैनिक संभाषणे',
      conv_travel: 'प्रवास',
      conv_shopping: 'खरेदी',
      conv_work: 'काम',
      conv_daily: 'दैनिक जीवन',
      conv_key_phrases: 'मुख्य वाक्ये',
      conv_cta: 'या संभाषणाचा सराव करा ➔',
      progress_title: 'माझी प्रगती',
      streak_title: 'दैनिक स्ट्रीक',
      rewards_title: 'बक्षिसे',
      rewards_pts_lbl: 'क्वेस्ट पॉइंट्स',
      rewards_redeem: 'बक्षिसे मिळवा ➔',
      plan_title: 'माझी योजना',
      plan_week: 'हा आठवडा',
      plan_month: 'हा महिना',
      plan_overall: 'एकूण',
      notif_title: 'सूचना',
      profile_title: 'प्रोफाइल',
      prof_level_lbl: 'शिकण्याची पातळी',
      prof_plan: 'माझी योजना',
      prof_bookmarks: 'बुकमार्क',
      prof_downloads: 'ऑफलाइन धडे',
      prof_settings: 'सेटिंग्ज',
      prof_help: 'मदत',
      settings_title: 'सेटिंग्ज',
      sett_account: 'खाते',
      sett_account_sub: 'प्रोफाइल व्यवस्थापित करा',
      sett_prefs: 'शिकण्याची प्राधान्ये',
      sett_prefs_sub: 'पातळी, ध्येय आणि योजना',
      sett_lang: 'भाषा',
      sett_notif: 'सूचना',
      sett_notif_sub: 'धडे व रिमाइंडर',
      sett_offline: 'ऑफलाइन डाउनलोड',
      sett_offline_sub: 'इंटरनेटशिवाय शिका',
      sett_appear: 'थीम (लाइट / डार्क)',
      sett_about: 'SpeakQuest बद्दल'
    },
    Tamil: {
      ob_welcome_cta: 'தொடங்குங்கள் ➔',
      ob_features_title: 'படிப்படியாக<br>மொழிகள் கற்கலாம்',
      ob_features_next: 'அடுத்து ➔',
      ob_lang_title: 'உங்கள் மொழியைத் தேர்ந்தெடுக்கவும்',
      ob_lang_sub: 'ஆப் மொழியைத் தேர்ந்தெடுக்கவும்',
      ob_lang_continue: 'தொடரவும் ➔',
      ob_acct_title: 'கணக்கை உருவாக்கவும்',
      ob_acct_sub: 'உங்கள் கற்றல் பயணத்தைத் தொடங்குங்கள்',
      ob_goal_title: 'உங்கள் இலக்கு என்ன?',
      ob_goal_sub: 'உங்கள் கற்றலை தனிப்பயனாக்குவோம்',
      ob_level_title: 'உங்கள் நிலை என்ன?',
      ob_level_sub: 'சரியான திட்டத்தை வடிவமைப்போம்',
      nav_home: 'முகப்பு',
      nav_learn: 'கற்க',
      nav_practice: 'பயிற்சி',
      nav_progress: 'முன்னேற்றம்',
      nav_more: 'மேலும்',
      home_goal_title: 'உங்கள் கற்றல் இலக்கு',
      home_daily_title: 'தினசரி இலக்கு',
      home_daily_sub: 'இன்று 2 பாடங்களை முடிக்கவும்',
      tile_courses: 'பாடங்கள்',
      tile_speaking: 'பேச்சு',
      tile_vocab: 'சொற்கள்',
      tile_grammar: 'இலக்கணம்',
      learn_title: 'கற்க',
      learn_tab_courses: 'பாடங்கள்',
      learn_tab_topics: 'தலைப்புகள்',
      learn_tab_plan: 'என் திட்டம்',
      track_basics: 'அடிப்படை ஆங்கிலம்',
      track_basics_sub: 'வலுவான அடித்தளம்',
      track_conv: 'தினசரி உரையாடல்',
      track_conv_sub: 'நிஜ வாழ்க்கையில் பேசுங்கள்',
      track_grammar: 'எளிய இலக்கணம்',
      track_grammar_sub: 'எளிதாகக் கற்கலாம்',
      track_vocab: 'சொல் வளம்',
      track_vocab_sub: 'பயனுள்ள சொற்கள்',
      speak_title: 'பேச்சுப் பயிற்சி',
      speak_prompt: 'இந்த வாக்கியத்தைப் பேசுங்கள்',
      speak_listen: 'கேட்க',
      speak_tap: 'பேச தட்டவும்',
      speak_hint: 'குறிப்பு',
      vocab_title: 'சொற்களைக் கற்க',
      vocab_deck_lbl: 'இன்றைய சொற்கள்',
      vocab_meaning: 'பொருள்',
      vocab_example: 'எடுத்துக்காட்டு',
      grammar_title: 'எளிய இலக்கணம்',
      grammar_struct: 'அமைப்பு',
      grammar_examples: 'எடுத்துக்காட்டுகள்',
      grammar_practice: 'இப்போது பயிற்சி செய்யுங்கள் ➔',
      conv_title: 'தினசரி உரையாடல்கள்',
      conv_travel: 'பயணம்',
      conv_shopping: 'ஷாப்பிங்',
      conv_work: 'வேலை',
      conv_daily: 'தினசரி வாழ்க்கை',
      conv_key_phrases: 'முக்கிய தொடர்கள்',
      conv_cta: 'இந்த உரையாடலைப் பயிற்சி செய்யுங்கள் ➔',
      progress_title: 'என் முன்னேற்றம்',
      streak_title: 'தினசரி தொடர்ச்சி',
      rewards_title: 'பரிசுகள்',
      rewards_pts_lbl: 'குவெஸ்ட் புள்ளிகள்',
      rewards_redeem: 'பரிசுகளைப் பெறுங்கள் ➔',
      plan_title: 'என் திட்டம்',
      plan_week: 'இந்த வாரம்',
      plan_month: 'இந்த மாதம்',
      plan_overall: 'மொத்தம்',
      notif_title: 'அறிவிப்புகள்',
      profile_title: 'சுயவிவரம்',
      prof_level_lbl: 'கற்றல் நிலை',
      prof_plan: 'என் திட்டம்',
      prof_bookmarks: 'புக்மார்க்குகள்',
      prof_downloads: 'ஆஃப்லைன் பாடங்கள்',
      prof_settings: 'அமைப்புகள்',
      prof_help: 'உதவி',
      settings_title: 'அமைப்புகள்',
      sett_account: 'கணக்கு',
      sett_account_sub: 'சுயவிவரத்தை நிர்வகிக்கவும்',
      sett_prefs: 'கற்றல் விருப்பங்கள்',
      sett_prefs_sub: 'நிலை, இலக்கு மற்றும் திட்டம்',
      sett_lang: 'மொழி',
      sett_notif: 'அறிவிப்புகள்',
      sett_notif_sub: 'பாடம் மற்றும் நினைவூட்டல்கள்',
      sett_offline: 'ஆஃப்லைன் பதிவிறக்கம்',
      sett_offline_sub: 'இணையம் இல்லாமல் கற்க',
      sett_appear: 'தோற்றம் (லைட் / டார்க்)',
      sett_about: 'SpeakQuest பற்றி'
    },
    Bengali: {
      ob_welcome_cta: 'শুরু করুন ➔',
      ob_features_title: 'ধাপে ধাপে<br>ভাষা শিখুন',
      ob_features_next: 'পরবর্তী ➔',
      ob_lang_title: 'আপনার ভাষা বাছুন',
      ob_lang_sub: 'অ্যাপের ভাষা নির্বাচন করুন',
      ob_lang_continue: 'চালিয়ে যান ➔',
      ob_acct_title: 'অ্যাকাউন্ট তৈরি করুন',
      ob_acct_sub: 'শেখার যাত্রা শুরু করুন',
      ob_goal_title: 'আপনার লক্ষ্য কী?',
      ob_goal_sub: 'আপনার অনুযায়ী শেখার ব্যবস্থা করব',
      ob_level_title: 'আপনার স্তর বেছে নিন',
      ob_level_sub: 'আমরা সঠিক পরিকল্পনা তৈরি করব',
      nav_home: 'হোম',
      nav_learn: 'শিখুন',
      nav_practice: 'অনুশীলন',
      nav_progress: 'অগ্রগতি',
      nav_more: 'আরও',
      home_goal_title: 'আপনার শেখার লক্ষ্য',
      home_daily_title: 'দৈনিক লক্ষ্য',
      home_daily_sub: 'আজ ২টি পাঠ শেষ করুন',
      tile_courses: 'কোর্স',
      tile_speaking: 'বলা',
      tile_vocab: 'শব্দভাণ্ডার',
      tile_grammar: 'ব্যাকরণ',
      learn_title: 'শিখুন',
      learn_tab_courses: 'কোর্স',
      learn_tab_topics: 'বিষয়',
      learn_tab_plan: 'আমার প্ল্যান',
      track_basics: 'প্রাথমিক ইংরেজি',
      track_basics_sub: 'শক্ত ভিত্তি গড়ুন',
      track_conv: 'দৈনন্দিন কথোপকথন',
      track_conv_sub: 'বাস্তব জীবনে কথা বলুন',
      track_grammar: 'সহজ ব্যাকরণ',
      track_grammar_sub: 'সহজে ব্যাকরণ শিখুন',
      track_vocab: 'শব্দভাণ্ডার',
      track_vocab_sub: 'প্রয়োজনীয় শব্দ শিখুন',
      speak_title: 'বলার অনুশীলন',
      speak_prompt: 'এই বাক্যটি বলুন',
      speak_listen: 'শুনুন',
      speak_tap: 'বলতে ট্যাপ করুন',
      speak_hint: 'টিপস',
      vocab_title: 'শব্দভাণ্ডার বাড়ান',
      vocab_deck_lbl: 'আজকের শব্দ',
      vocab_meaning: 'অর্থ',
      vocab_example: 'উদাহরণ',
      grammar_title: 'সহজ ব্যাকরণ',
      grammar_struct: 'গঠন',
      grammar_examples: 'উদাহরণ',
      grammar_practice: 'এখনই অনুশীলন করুন ➔',
      conv_title: 'বাস্তব কথোপকথন',
      conv_travel: 'ভ্রমণ',
      conv_shopping: 'কেনাকাটা',
      conv_work: 'কাজ',
      conv_daily: 'দৈনন্দিন',
      conv_key_phrases: 'মূল বাক্য',
      conv_cta: 'এই কথোপকথন অনুশীলন করুন ➔',
      progress_title: 'আমার অগ্রগতি',
      streak_title: 'দৈনিক স্ট্রিক',
      rewards_title: 'পুরস্কার',
      rewards_pts_lbl: 'কোয়েস্ট পয়েন্ট',
      rewards_redeem: 'পুরস্কার নিন ➔',
      plan_title: 'আমার প্ল্যান',
      plan_week: 'এই সপ্তাহ',
      plan_month: 'এই মাস',
      plan_overall: 'সর্বমোট',
      notif_title: 'বিজ্ঞপ্তি',
      profile_title: 'প্রোফাইল',
      prof_level_lbl: 'শেখার স্তর',
      prof_plan: 'আমার প্ল্যান',
      prof_bookmarks: 'বুকমার্ক',
      prof_downloads: 'অফলাইন পাঠ',
      prof_settings: 'সেটিংস',
      prof_help: 'সহায়তা',
      settings_title: 'সেটিংস',
      sett_account: 'অ্যাকাউন্ট',
      sett_account_sub: 'প্রোফাইল পরিচালনা করুন',
      sett_prefs: 'শেখার পছন্দ',
      sett_prefs_sub: 'স্তর, লক্ষ্য এবং প্ল্যান',
      sett_lang: 'ভাষা',
      sett_notif: 'বিজ্ঞপ্তি',
      sett_notif_sub: 'পাঠ ও রিমাইন্ডার',
      sett_offline: 'অফলাইন ডাউনলোড',
      sett_offline_sub: 'ইন্টারনেট ছাড়াই শিখুন',
      sett_appear: 'থিম (লাইট / ডার্ক)',
      sett_about: 'SpeakQuest সম্পর্কে'
    },
    Telugu: {
      ob_welcome_cta: 'ప్రారంభించండి ➔',
      ob_features_title: 'దశలవారీగా<br>భాషలు నేర్చుకోండి',
      ob_features_next: 'తదుపరి ➔',
      ob_lang_title: 'మీ భాషను ఎంచుకోండి',
      ob_lang_sub: 'యాప్ భాషను ఎంచుకోండి',
      ob_lang_continue: 'కొనసాగించండి ➔',
      ob_acct_title: 'మీ ఖాతాను సృష్టించండి',
      ob_acct_sub: 'నేర్చుకోవడం ప్రారంభించండి',
      ob_goal_title: 'మీ లక్ష్యం ఏమిటి?',
      ob_goal_sub: 'మీకు తగినట్లుగా రూపొందిస్తాం',
      ob_level_title: 'మీ స్థాయిని ఎంచుకోండి?',
      ob_level_sub: 'సరైన ప్లాన్‌ను సిద్ధం చేస్తాం',
      nav_home: 'హోమ్',
      nav_learn: 'నేర్చుకో',
      nav_practice: 'సాధన',
      nav_progress: 'పురోగతి',
      nav_more: 'మరిన్ని',
      home_goal_title: 'మీ నేర్చుకునే లక్ష్యం',
      home_daily_title: 'రోజువారీ లక్ష్యం',
      home_daily_sub: 'ఈరోజు 2 పాఠాలు పూర్తి చేయండి',
      tile_courses: 'కోర్సులు',
      tile_speaking: 'మాట్లాడటం',
      tile_vocab: 'పదజాలం',
      tile_grammar: 'వ్యాకరణం',
      learn_title: 'నేర్చుకోండి',
      learn_tab_courses: 'కోర్సులు',
      learn_tab_topics: 'అంశాలు',
      learn_tab_plan: 'నా ప్లాన్',
      track_basics: 'ప్రాథమిక ఇంగ్లీష్',
      track_basics_sub: 'బలమైన పునాది వేయండి',
      track_conv: 'రోజువారీ సంభాషణలు',
      track_conv_sub: 'నిజ జీవితంలో మాట్లాడండి',
      track_grammar: 'సులభ వ్యాకరణం',
      track_grammar_sub: 'వ్యాకరణం సులభంగా నేర్చుకోండి',
      track_vocab: 'పదజాల నిర్మాణం',
      track_vocab_sub: 'ముఖ్యమైన పదాలు నేర్చుకోండి',
      speak_title: 'మాట్లాడే సాధన',
      speak_prompt: 'ఈ వాక్యం మాట్లాడండి',
      speak_listen: 'వినండి',
      speak_tap: 'మాట్లాడటానికి నొక్కండి',
      speak_hint: 'సూచన',
      vocab_title: 'పదజాలం పెంచుకోండి',
      vocab_deck_lbl: 'నేటి పదాలు',
      vocab_meaning: 'అర్థం',
      vocab_example: 'ఉదాహరణ',
      grammar_title: 'సులభ వ్యాకరణం',
      grammar_struct: 'నిర్మాణం',
      grammar_examples: 'ఉదాహరణలు',
      grammar_practice: 'ఇప్పుడే సాధన చేయండి ➔',
      conv_title: 'నిజ జీవిత సంభాషణలు',
      conv_travel: 'ప్రయాణం',
      conv_shopping: 'షాపింగ్',
      conv_work: 'పని',
      conv_daily: 'రోజువారీ జీవితం',
      conv_key_phrases: 'ముఖ్య వాక్యాలు',
      conv_cta: 'ఈ సంభాషణను సాధన చేయండి ➔',
      progress_title: 'నా పురోగతి',
      streak_title: 'రోజువారీ స్ట్రీక్',
      rewards_title: 'రివార్డులు',
      rewards_pts_lbl: 'క్వెస్ట్ పాయింట్లు',
      rewards_redeem: 'రివార్డులు పొందండి ➔',
      plan_title: 'నా ప్లాన్',
      plan_week: 'ఈ వారం',
      plan_month: 'ఈ నెల',
      plan_overall: 'మొత్తం',
      notif_title: 'నోటిఫికేషన్లు',
      profile_title: 'ప్రొఫైల్',
      prof_level_lbl: 'నేర్చుకునే స్థాయి',
      prof_plan: 'నా ప్లాన్',
      prof_bookmarks: 'బుక్‌మార్క్‌లు',
      prof_downloads: 'ఆఫ్‌లైన్ పాఠాలు',
      prof_settings: 'సెట్టింగ్‌లు',
      prof_help: 'సహాయం',
      settings_title: 'సెట్టింగ్‌లు',
      sett_account: 'ఖాతా',
      sett_account_sub: 'ప్రొఫైల్ నిర్వహించండి',
      sett_prefs: 'నేర్చుకునే ప్రాధాన్యతలు',
      sett_prefs_sub: 'స్థాయి, లక్ష్యం మరియు ప్లాన్',
      sett_lang: 'భాష',
      sett_notif: 'నోటిఫికేషన్లు',
      sett_notif_sub: 'పాఠం & రిమైండర్లు',
      sett_offline: 'ఆఫ్‌లైన్ డౌన్‌లోడ్',
      sett_offline_sub: 'ఇంటర్నెట్ లేకుండా నేర్చుకోండి',
      sett_appear: 'థీమ్ (లైట్ / డార్క్)',
      sett_about: 'SpeakQuest గురించి'
    }
  };

  // Supported Study Languages (users can pick MULTIPLE to study at the same time)
  const STUDY_LANG_META = {
    English: { code: 'EN', flag: '🇬🇧', label: 'English', speechLocale: 'en-US' },
    Hindi: { code: 'HI', flag: '🇮🇳', label: 'हिन्दी (Hindi)', speechLocale: 'hi-IN' },
    Spanish: { code: 'ES', flag: '🇪🇸', label: 'Español (Spanish)', speechLocale: 'es-ES' },
    French: { code: 'FR', flag: '🇫🇷', label: 'Français (French)', speechLocale: 'fr-FR' },
    Marathi: { code: 'MR', flag: '🇮🇳', label: 'मराठी (Marathi)', speechLocale: 'mr-IN' },
    Tamil: { code: 'TA', flag: '🇮🇳', label: 'தமிழ் (Tamil)', speechLocale: 'ta-IN' },
    Bengali: { code: 'BN', flag: '🇮🇳', label: 'বাংলা (Bengali)', speechLocale: 'bn-IN' },
    Telugu: { code: 'TE', flag: '🇮🇳', label: 'తెలుగు (Telugu)', speechLocale: 'te-IN' }
  };

  // Multi-language translations + transliterations for Daily & Level Vocab words
  const MULTI_VOCAB = {
    Confident: {
      Hindi: 'आत्मविश्वासी (Aatmavishwasi)',
      Spanish: 'Seguro/a de sí mismo',
      French: 'Confiant(e)',
      Marathi: 'आत्मविश्वासू (Aatmavishwasu)',
      Tamil: 'தன்னம்பிக்கையுள்ள',
      Bengali: 'আত্মবিশ্বাসী',
      Telugu: 'ఆత్మవిశ్వాసంతో'
    },
    Greeting: {
      Hindi: 'अभिवादन / नमस्ते',
      Spanish: 'Saludo',
      French: 'Salutation',
      Marathi: 'अभिवादन / नमस्कार',
      Tamil: 'வாழ்த்து / வணக்கம்',
      Bengali: 'অভিবাদন / নমস্কার',
      Telugu: 'పలకరింపు / నమస్కారం'
    },
    Polite: {
      Hindi: 'विनम्र (Vinamra)',
      Spanish: 'Educado/a / Cortés',
      French: 'Poli(e)',
      Marathi: 'नम्र (Namra)',
      Tamil: 'மரியாதையான',
      Bengali: 'বিনয়ী',
      Telugu: 'వినయపూర్వకమైన'
    },
    Schedule: {
      Hindi: 'समय-सारणी (Samay-sarani)',
      Spanish: 'Horario',
      French: 'Emploi du temps',
      Marathi: 'वेळापत्रक',
      Tamil: 'நேர அட்டவணை',
      Bengali: 'সময়সূচী',
      Telugu: 'సమయ పట్టిక'
    },
    Neighbor: {
      Hindi: 'पड़ोसी (Padosi)',
      Spanish: 'Vecino/a',
      French: 'Voisin(e)',
      Marathi: 'शेजारी',
      Tamil: 'அண்டை வீட்டார்',
      Bengali: 'প্রতিবেশী',
      Telugu: 'పొరుగువారు'
    },
    Journey: {
      Hindi: 'यात्रा / सफ़र',
      Spanish: 'Viaje',
      French: 'Voyage',
      Marathi: 'प्रवास',
      Tamil: 'பயணம்',
      Bengali: 'ভ্রমণ / যাত্রা',
      Telugu: 'ప్రయాణం'
    },
    Delicious: {
      Hindi: 'स्वादिष्ट (Swadisht)',
      Spanish: 'Delicioso/a',
      French: 'Délicieux(se)',
      Marathi: 'चविष्ट',
      Tamil: 'சுவையான',
      Bengali: 'সুস্বাদু',
      Telugu: 'రుచికరమైన'
    },
    Helpful: {
      Hindi: 'मददगार (Madadgar)',
      Spanish: 'Servicial / Útil',
      French: 'Serviable / Utile',
      Marathi: 'मदतशीर',
      Tamil: 'உதவியான',
      Bengali: 'সহায়ক',
      Telugu: 'సహాయకరమైన'
    },
    Message: {
      Hindi: 'संदेश (Sandesh)',
      Spanish: 'Mensaje',
      French: 'Message',
      Marathi: 'संदेश',
      Tamil: 'செய்தி',
      Bengali: 'বার্তা',
      Telugu: 'సందేశం'
    },
    Weather: {
      Hindi: 'मौसम (Mausam)',
      Spanish: 'El clima / Tiempo',
      French: 'Le temps / Météo',
      Marathi: 'हवामान',
      Tamil: 'வானிலை',
      Bengali: 'আবহাওয়া',
      Telugu: 'వాతావరణం'
    },
    Comfort: {
      Hindi: 'आराम / सुकून',
      Spanish: 'Comodidad',
      French: 'Confort',
      Marathi: 'आराम / सोय',
      Tamil: 'வசதி / ஆறுதல்',
      Bengali: 'আরাম / স্বস্তি',
      Telugu: 'సౌకర్యం'
    },
    Clarify: {
      Hindi: 'स्पष्ट करना',
      Spanish: 'Aclarar',
      French: 'Clarifier',
      Marathi: 'स्पष्ट करणे',
      Tamil: 'தெளிவுபடுத்து',
      Bengali: 'পরিষ্কার করা',
      Telugu: 'స్పష్టం చేయు'
    },
    Patient: {
      Hindi: 'धैर्यवान (Dhairyavan)',
      Spanish: 'Paciente',
      French: 'Patient(e)',
      Marathi: 'संयमी',
      Tamil: 'பொறுமையான',
      Bengali: 'ধৈর্যশীল',
      Telugu: 'సహనంగల'
    },
    Confirm: {
      Hindi: 'पुष्टि करना',
      Spanish: 'Confirmar',
      French: 'Confirmer',
      Marathi: 'खात्री करणे',
      Tamil: 'உறுதிப்படுத்து',
      Bengali: 'নিশ্চিত করা',
      Telugu: 'నిర్ధారించు'
    },
    Exchange: {
      Hindi: 'बदलना / अदला-बदली',
      Spanish: 'Cambiar / Intercambiar',
      French: 'Échanger',
      Marathi: 'बदलणे',
      Tamil: 'மாற்றிக்கொள்ளு',
      Bengali: 'বদল করা',
      Telugu: 'మార్పిడి చేయు'
    },
    Deliver: {
      Hindi: 'पहुँचाना',
      Spanish: 'Entregar',
      French: 'Livrer',
      Marathi: 'पोहोचवणे',
      Tamil: 'விநியோகி',
      Bengali: 'পৌঁছে দেওয়া',
      Telugu: 'అందజేయు'
    },
    Recommend: {
      Hindi: 'सुझाव देना',
      Spanish: 'Recomendar',
      French: 'Recommander',
      Marathi: 'शिफारस करणे',
      Tamil: 'பரிந்துரை',
      Bengali: 'সুপারিশ করা',
      Telugu: 'సిఫార్సు చేయు'
    },
    Comfortable: {
      Hindi: 'आरामदायक / सहज',
      Spanish: 'Cómodo/a',
      French: 'Confortable',
      Marathi: 'सोयीस्कर',
      Tamil: 'வசதியான',
      Bengali: 'স্বাচ্ছন্দ্যময়',
      Telugu: 'సౌకర్యవంతమైన'
    },
    Fluency: {
      Hindi: 'प्रवाह / धाराप्रवाह बोलना',
      Spanish: 'Fluidez',
      French: 'Aisance',
      Marathi: 'ओघवती भाषा',
      Tamil: 'சரளமாகப் பேசுதல்',
      Bengali: 'সাবলীলতা',
      Telugu: 'ధారాళంగా మాట్లాడటం'
    },
    Grateful: {
      Hindi: 'आभारी / कृतज्ञ',
      Spanish: 'Agradecido/a',
      French: 'Reconnaissant(e)',
      Marathi: 'कृतज्ञ',
      Tamil: 'நன்றியுள்ள',
      Bengali: 'কৃতজ্ঞ',
      Telugu: 'కృతజ్ఞతగల'
    },
    Receipt: {
      Hindi: 'रसीद / बिल',
      Spanish: 'Recibo / Comprobante',
      French: 'Reçu / Ticket',
      Marathi: 'पावती / बिल',
      Tamil: 'ரசீது / பில்',
      Bengali: 'রসিদ / বিল',
      Telugu: 'రసీదు / బిల్లు'
    },
    Landmark: {
      Hindi: 'पहचान चिह्न / मशहूर जगह',
      Spanish: 'Punto de referencia',
      French: 'Point de repère',
      Marathi: 'ओळखीची खूण',
      Tamil: 'அடையாள இடம்',
      Bengali: 'পরিচিত স্থান',
      Telugu: 'గుర్తుండిపోయే ప్రదేశం'
    },
    Affordable: {
      Hindi: 'किफ़ायती / बजट में',
      Spanish: 'Asequible / Económico',
      French: 'Abordable',
      Marathi: 'परवडणारे / स्वस्त',
      Tamil: 'மலிவான / கட்டுப்படியாகும்',
      Bengali: 'সাশ্রয়ী / নাগালের মধ্যে',
      Telugu: 'సరసమైన ధరలో'
    },
    Delayed: {
      Hindi: 'देरी से / लेट',
      Spanish: 'Retrasado / Demorado',
      French: 'Retardé',
      Marathi: 'उशिरा झालेला',
      Tamil: 'தாமதமான',
      Bengali: 'বিলম্বিত / দেরি',
      Telugu: 'ఆలస్యమైన'
    },
    Debited: {
      Hindi: 'खाते से कटे हुए',
      Spanish: 'Debitado / Descontado',
      French: 'Débité',
      Marathi: 'खात्यातून वजा झालेले',
      Tamil: 'கணக்கிலிருந்து கழிக்கப்பட்டது',
      Bengali: 'অ্যাকাউন্ট থেকে কাটা',
      Telugu: 'ఖాతా నుండి కట్ అయిన'
    },
    Refund: {
      Hindi: 'धन-वापसी / रिफंड',
      Spanish: 'Reembolso',
      French: 'Remboursement',
      Marathi: 'परतावा (रिफंड)',
      Tamil: 'பணம் திரும்பப் பெறுதல்',
      Bengali: 'টাকা ফেরত / রিফান্ড',
      Telugu: 'డబ్బు వాపసు / రీఫండ్'
    },
    Available: {
      Hindi: 'उपलब्ध / खाली',
      Spanish: 'Disponible',
      French: 'Disponible',
      Marathi: 'उपलब्ध',
      Tamil: 'கிடைக்கக்கூடிய',
      Bengali: 'উপলব্ধ / পাওয়া যাচ্ছে',
      Telugu: 'అందుబాటులో ఉంది'
    }
  };

  // Multi-language practical sentences for Speaking & Conversations
  const MULTI_SENTENCES = {
    'Can you tell me the way to the metro station?': {
      Hindi: 'क्या आप मुझे मेट्रो स्टेशन का रास्ता बता सकते हैं?',
      Spanish: '¿Puede decirme el camino a la estación de metro?',
      French: 'Pouvez-vous me montrer le chemin vers la station de métro ?',
      Marathi: 'तुम्ही मला मेट्रो स्टेशनचा रस्ता सांगू शकाल का?',
      Tamil: 'மெட்ரோ நிலையத்திற்கு செல்லும் வழியைச் சொல்ல முடியுமா?',
      Bengali: 'আপনি কি আমাকে মেট্রো স্টেশনের রাস্তাটা বলতে পারবেন?',
      Telugu: 'మెట్రో స్టేషన్‌కు వెళ్లే దారి చెప్పగలరా?'
    },
    'Excuse me, could you tell me the way to the metro station?': {
      Hindi: 'माफ़ कीजिए, क्या आप मुझे मेट्रो स्टेशन का रास्ता बता सकते हैं?',
      Spanish: 'Disculpe, ¿podría indicarme cómo llegar al metro?',
      French: 'Excusez-moi, pourriez-vous m’indiquer le métro ?',
      Marathi: 'माफ करा, मेट्रो स्टेशनचा रस्ता सांगाल का?',
      Tamil: 'மன்னிக்கவும், மெட்ரோ நிலையத்திற்கு வழி சொல்ல முடியுமா?',
      Bengali: 'মাফ করবেন, মেট্রো স্টেশনের পথটা একটু বলবেন?',
      Telugu: 'క్షమించండి, మెట్రో స్టేషన్‌కు దారి చెప్పగలరా?'
    },
    'Where is the check-in counter?': {
      Hindi: 'चेक-इन काउंटर कहाँ है?',
      Spanish: '¿Dónde está el mostrador de facturación?',
      French: 'Où se trouve le comptoir d’enregistrement ?',
      Marathi: 'चेक-इन काउंटर कुठे आहे?',
      Tamil: 'செக்-இன் கவுண்டர் எங்கே உள்ளது?',
      Bengali: 'চেক-ইন কাউন্টার কোথায়?',
      Telugu: 'చెక్-ఇన్ కౌంటర్ ఎక్కడ ఉంది?'
    },
    'Can I have my boarding pass?': {
      Hindi: 'क्या मुझे मेरा बोर्डिंग पास मिल सकता है?',
      Spanish: '¿Puedo tener mi tarjeta de embarque?',
      French: 'Puis-je avoir ma carte d’embarquement ?',
      Marathi: 'मला माझा बोर्डिंग पास मिळेल का?',
      Tamil: 'என் போர்டிங் பாஸ் கிடைக்குமா?',
      Bengali: 'আমি কি আমার বোর্ডিং পাস পেতে পারি?',
      Telugu: 'నాకు నా బోర్డింగ్ పాస్ ఇస్తారా?'
    },
    'What time does the flight board?': {
      Hindi: 'फ्लाइट में बोर्डिंग कितने बजे शुरू होगी?',
      Spanish: '¿A qué hora empieza el embarque del vuelo?',
      French: 'À quelle heure commence l’embarquement ?',
      Marathi: 'विमानाचे बोर्डिंग किती वाजता सुरू होईल?',
      Tamil: 'விமானம் எத்தனை மணிக்கு ஏறத் தொடங்கும்?',
      Bengali: 'ফ্লাইট বোর্ডিং কয়টায় শুরু হবে?',
      Telugu: 'విమానం బోర్డింగ్ ఎన్ని గంటలకు ప్రారంభమవుతుంది?'
    },
    'Excuse me, please wait near the main gate—I am coming down.': {
      Hindi: 'माफ़ कीजिए, कृपया मेन गेट के पास इंतज़ार करें—मैं नीचे आ रहा हूँ।',
      Spanish: 'Disculpe, espere cerca de la puerta principal—ya bajo.',
      French: 'Excusez-moi, attendez près de l’entrée principale—je descends.',
      Marathi: 'कृपया मुख्य दरवाजाजवळ थांबा—मी खाली येत आहे.',
      Tamil: 'தயவுசெய்து மெயின் கேட் அருகே காத்திருங்கள்—நான் கீழே வருகிறேன்.',
      Bengali: 'দয়া করে মেইন গেটের কাছে অপেক্ষা করুন—আমি নিচে আসছি।',
      Telugu: 'దయచేసి మెయిన్ గేట్ దగ్గర ఆగండి—నేను కిందకు వస్తున్నాను.'
    },
    'How much is half a kilo of tomatoes?': {
      Hindi: 'आधा किलो टमाटर कितने के हैं?',
      Spanish: '¿Cuánto cuesta medio kilo de tomates?',
      French: 'Combien coûte un demi-kilo de tomates ?',
      Marathi: 'अर्धा किलो टोमॅटो किती रुपयांना आहेत?',
      Tamil: 'அரை கிலோ தக்காளி எவ்வளவு?',
      Bengali: 'আধা কেজি টমেটোর দাম কত?',
      Telugu: 'అర కిలో టమాటాలు ఎంత?'
    },
    'Are these onions fresh today?': {
      Hindi: 'क्या ये प्याज़ आज ताज़े हैं?',
      Spanish: '¿Están frescas estas cebollas hoy?',
      French: 'Ces oignons sont-ils frais aujourd’hui ?',
      Marathi: 'हे कांदे आज ताजे आहेत का?',
      Tamil: 'இந்த வெங்காயம் இன்று புதியதா?',
      Bengali: 'এই পেঁয়াজগুলো কি আজকের তাজা?',
      Telugu: 'ఈ ఉల్లిపాయలు ఈరోజు తాజాగా ఉన్నాయా?'
    },
    'Can I scan the UPI QR code, please?': {
      Hindi: 'क्या मैं यूपीआई क्यूआर कोड स्कैन कर सकता हूँ?',
      Spanish: '¿Puedo escanear el código QR para pagar?',
      French: 'Puis-je scanner le QR code pour payer ?',
      Marathi: 'मी यूपीआय क्यूआर कोड स्कॅन करू शकतो का?',
      Tamil: 'நான் யுபிஐ க்யூஆர் குறியீட்டை ஸ்கேன் செய்யலாமா?',
      Bengali: 'আমি কি ইউপিআই কিউআর কোড স্ক্যান করতে পারি?',
      Telugu: 'నేను యూపీఐ క్యూఆర్ కోడ్ స్కాన్ చేయవచ్చా?'
    },
    'Hello! Nice to meet you—I joined today.': {
      Hindi: 'नमस्ते! आपसे मिलकर अच्छा लगा—मैंने आज जॉइन किया है।',
      Spanish: '¡Hola! Mucho gusto, empecé hoy.',
      French: 'Bonjour ! Ravi de vous rencontrer, j’ai commencé aujourd’hui.',
      Marathi: 'नमस्कार! तुम्हाला भेटून आनंद झाला—मी आजच जॉईन झालो.',
      Tamil: 'வணக்கம்! உங்களைச் சந்தித்ததில் மகிழ்ச்சி—இன்று சேர்ந்தேன்.',
      Bengali: 'নমস্কার! আপনার সাথে দেখা হয়ে ভালো লাগল—আমি আজ যোগ দিয়েছি।',
      Telugu: 'నమస్కారం! మిమ్మల్ని కలవడం ఆనందంగా ఉంది—నేను ఈరోజే చేరాను.'
    },
    'Could I have one tea with less sugar, please?': {
      Hindi: 'कृपया कम चीनी वाली एक चाय दीजिए।',
      Spanish: '¿Me da un té con poca azúcar, por favor?',
      French: 'Puis-je avoir un thé avec peu de sucre, s’il vous plaît ?',
      Marathi: 'कृपया कमी साखरेचा एक चहा द्या.',
      Tamil: 'தயவுசெய்து சர்க்கரை குறைவாக ஒரு தேநீர் கொடுங்கள்.',
      Bengali: 'দয়া করে কম চিনি দিয়ে এক কাপ চা দিন।',
      Telugu: 'దయచేసి తక్కువ చక్కెరతో ఒక టీ ఇస్తారా?'
    },
    'Do you have this cotton shirt in medium?': {
      Hindi: 'क्या आपके पास यह कॉटन शर्ट मीडियम साइज में है?',
      Spanish: '¿Tiene esta camisa de algodón en talla mediana?',
      French: 'Avez-vous cette chemise en coton en taille M ?',
      Marathi: 'ही कॉटन शर्ट मीडियम साइजमध्ये मिळेल का?',
      Tamil: 'இந்த காட்டன் சட்டை மீடியம் அளவில் உள்ளதா?',
      Bengali: 'এই সুতির শার্টটি কি মিডিয়াম সাইজে আছে?',
      Telugu: 'ఈ కాటన్ షర్ట్ మీడియం సైజులో ఉందా?'
    },
    'I have the bill—could I exchange sizes please?': {
      Hindi: 'मेरे पास बिल है—क्या मैं इसका साइज बदल सकता हूँ?',
      Spanish: 'Tengo el recibo, ¿podría cambiar la talla por favor?',
      French: 'J’ai le ticket, puis-je échanger la taille s’il vous plaît ?',
      Marathi: 'माझ्याकडे बिल आहे—कृपया साइज बदलून मिळेल का?',
      Tamil: 'என்னிடம் பில் உள்ளது—அளவை மாற்றலாமா?',
      Bengali: 'আমার কাছে বিল আছে—দয়া করে কি সাইজ বদলানো যাবে?',
      Telugu: 'నా దగ్గర బిల్ ఉంది—దయచేసి సైజు మార్చుకోవచ్చా?'
    },
    'Walk straight past the petrol pump and turn left.': {
      Hindi: 'पेट्रोल पंप के आगे सीधे जाएँ और बाएँ मुड़ें।',
      Spanish: 'Siga recto pasando la gasolinera y gire a la izquierda.',
      French: 'Allez tout droit après la station-service et tournez à gauche.',
      Marathi: 'पेट्रोल पंपापुढे सरळ जा आणि डावीकडे वळा.',
      Tamil: 'பெட்ரோல் பம்பை தாண்டி நேராகச் சென்று இடதுபுறம் திரும்பவும்.',
      Bengali: 'পেট্রোল পাম্প পেরিয়ে সোজা গিয়ে বাঁদিকে ঘুরুন।',
      Telugu: 'పెట్రోల్ బంక్ దాటి నేరుగా వెళ్లి ఎడమవైపు తిరగండి.'
    },
    'Thank you so much for guiding me clearly!': {
      Hindi: 'साफ़-साफ़ रास्ता बताने के लिए बहुत धन्यवाद!',
      Spanish: '¡Muchas gracias por orientarme tan claramente!',
      French: 'Merci beaucoup pour vos indications claires !',
      Marathi: 'स्पष्ट मार्गदर्शन केल्याबद्दल खूप धन्यवाद!',
      Tamil: 'தெளிவாக வழி காட்டியதற்கு மிக்க நன்றி!',
      Bengali: 'পরিষ্কারভাবে পথ বলে দেওয়ার জন্য অনেক ধন্যবাদ!',
      Telugu: 'చాలా స్పష్టంగా దారి చెప్పినందుకు ధన్యవాదాలు!'
    },
    'Could you check the earliest alternative departure?': {
      Hindi: 'क्या आप सबसे जल्दी जाने वाली अगली ट्रेन/फ्लाइट देख सकते हैं?',
      Spanish: '¿Podría revisar la próxima salida alternativa disponible?',
      French: 'Pourriez-vous vérifier le prochain départ disponible ?',
      Marathi: 'लवकरची पुढील पर्यायी वेळ तपासाल का?',
      Tamil: 'அடுத்த விரைவான மாற்றுப் பயணத்தை பார்க்க முடியுமா?',
      Bengali: 'পরবর্তী দ্রুততম বিকল্প যাত্রাটি একটু দেখবেন?',
      Telugu: 'తదుపరి త్వరగా వెళ్లే ప్రత్యామ్నాయ సమయం చూడగలరా?'
    },
    'My account was debited twice—here is the transaction ID.': {
      Hindi: 'मेरे खाते से दो बार पैसे कटे हैं—यह ट्रांज़ैक्शन आईडी है।',
      Spanish: 'Se debitó dos veces de mi cuenta—aquí está el ID.',
      French: 'Mon compte a été débité deux fois—voici l’identifiant.',
      Marathi: 'माझ्या खात्यातून दोनदा पैसे कापले आहेत—हा ट्रान्झॅक्शन आयडी आहे.',
      Tamil: 'என் கணக்கில் இருமுறை பணம் கழிக்கப்பட்டது—இதோ ஐடி.',
      Bengali: 'আমার অ্যাকাউন্ট থেকে দুবার টাকা কেটেছে—এই হলো আইডি।',
      Telugu: 'నా ఖాతా నుండి రెండుసార్లు డబ్బు కట్ అయింది—ఇదిగో ఐడీ.'
    },
    'I have had a mild fever and cough since Tuesday evening.': {
      Hindi: 'मुझे मंगलवार शाम से हल्का बुखार और खांसी है।',
      Spanish: 'Tengo fiebre leve y tos desde el martes por la tarde.',
      French: 'J’ai une légère fièvre et de la toux depuis mardi soir.',
      Marathi: 'मला मंगळवार संध्याकाळपासून सौम्य ताप आणि खोकला आहे.',
      Tamil: 'செவ்வாய் மாலை முதல் லேசான காய்ச்சலும் இருமலும் உள்ளது.',
      Bengali: 'মঙ্গলবার সন্ধ্যা থেকে আমার হালকা জ্বর ও কাশি আছে।',
      Telugu: 'మంగళవారం సాయంత్రం నుండి నాకు తేలికపాటి జ్వరం మరియు దగ్గు ఉంది.'
    },
    'Good morning, sir! Have a wonderful day ahead.': {
      Hindi: 'सुप्रभात सर! आपका दिन शुभ हो।',
      Spanish: '¡Buenos días señor! Que tenga un excelente día.',
      French: 'Bonjour monsieur ! Passez une merveilleuse journée.',
      Marathi: 'सुप्रभात सर! तुमचा दिवस आनंदात जावो.',
      Tamil: 'காலை வணக்கம் சார்! இனிய நாளாக அமையட்டும்.',
      Bengali: 'সুপ্রভাত স্যার! আপনার দিনটি শুভ হোক।',
      Telugu: 'శుభోదయం సార్! మీ రోజు బాగుండాలని కోరుకుంటున్నాను.'
    }
  };

  const HINT_PREFIX = {
    Hindi: 'सुझाव: आराम से साफ़ बोलें और मुख्य शब्दों पर ज़ोर दें।',
    Marathi: 'टीप: शांतपणे आणि स्पष्ट बोला, मुख्य शब्दांवर भर द्या.',
    Tamil: 'குறிப்பு: மெதுவாகவும் தெளிவாகவும் முக்கிய சொற்களை அழுத்திப் பேசுங்கள்.',
    Bengali: 'টিপস: ধীরে ও স্পষ্টভাবে মূল শব্দগুলোতে জোর দিয়ে বলুন।',
    Telugu: 'సూచన: నెమ్మదిగా మరియు స్పష్టంగా ముఖ్య పదాలపై ఒత్తిడి ఇచ్చి మాట్లాడండి.'
  };

  const GRAMMAR_NOTES = {
    bp_g1: {
      Hindi: 'रोज़मर्रा की आदत व समय-सारणी (मैं रोज़ चाय पीता हूँ)।',
      Spanish: 'Presente habitual (Yo tomo té cada mañana).',
      French: 'Présent d’habitude (Je bois du thé chaque matin).',
      Marathi: 'रोजच्या सवयी व वेळापत्रकासाठी (मी रोज चहा पितो).',
      Tamil: 'தினசரி பழக்கங்கள் (நான் தினமும் தேநீர் குடிக்கிறேன்).',
      Bengali: 'দৈনন্দিন অভ্যাস (আমি প্রতিদিন চা খাই)।',
      Telugu: 'రోజువారీ అలవాట్లు (నేను ప్రతిరోజూ టీ తాగుతాను).'
    },
    bp_g2: {
      Hindi: 'अभी चल रहा काम (मैं अभी इंतज़ार कर रहा हूँ)।',
      Spanish: 'Estar + gerundio (Estoy esperando ahora).',
      French: 'Être en train de (Je suis en train d’attendre).',
      Marathi: 'सध्या चालू असलेली क्रिया (मी वाट पाहत आहे).',
      Tamil: 'இப்போது நடந்து கொண்டிருக்கும் செயல் (நான் காத்திருக்கிறேன்).',
      Bengali: 'এখন চলছে এমন কাজ (আমি অপেক্ষা করছি)।',
      Telugu: 'ప్రస్తుతం జరుగుతున్న పని (నేను వేచి ఉన్నాను).'
    },
    bp_g3: {
      Hindi: 'बीते समय में पूरा काम (मैं कल बाज़ार गया था)।',
      Spanish: 'Pretérito perfecto simple (Fui ayer al mercado).',
      French: 'Passé composé (Je suis allé au marché hier).',
      Marathi: 'काल घडलेली पूर्ण क्रिया (मी काल बाजारात गेलो होतो).',
      Tamil: 'முடிந்த கடந்த காலச் செயல் (நான் நேற்று சென்றேன்).',
      Bengali: 'গতকাল ঘটে যাওয়া কাজ (আমি গতকাল গিয়েছিলাম)।',
      Telugu: 'నిన్న పూర్తయిన పని (నేను నిన్న వెళ్ళాను).'
    },
    bp_g4: {
      Hindi: 'अतीत में शुरू होकर वर्तमान से जुड़े काम (मैंने काम पूरा कर लिया है)।',
      Spanish: 'Pretérito perfecto compuesto (He terminado mi trabajo).',
      French: 'Passé composé relié au présent (J’ai fini mon travail).',
      Marathi: 'भूतकाळात घडलेली पण वर्तमानाशी जोडलेली क्रिया (मी काम पूर्ण केले आहे).',
      Tamil: 'கடந்த காலத்தில் நடந்து நிகழ்காலத்துடன் தொடர்புடைய செயல்.',
      Bengali: 'অতীতে শুরু হয়ে বর্তমানের সাথে যুক্ত কাজ (আমি কাজ শেষ করেছি)।',
      Telugu: 'గతంలో జరిగి ప్రస్తుతానికి సంబంధించిన పని (నేను పని పూర్తి చేశాను).'
    },
    bp_g5: {
      Hindi: 'भविष्य की योजना (मैं जल्द ही कॉल करूँगा)।',
      Spanish: 'Futuro simple / Ir a + infinitivo (Te llamaré pronto).',
      French: 'Futur proche / simple (Je vais t’appeler bientôt).',
      Marathi: 'भविष्यातील नियोजन (मी लवकरच फोन करेन).',
      Tamil: 'எதிர்காலத் திட்டம் (நான் விரைவில் அழைப்பேன்).',
      Bengali: 'ভবিষ্যতের পরিকল্পনা (আমি শীঘ্রই কল করব)।',
      Telugu: 'భవిష్యత్తు ప్రణాళిక (నేను త్వరలో కాల్ చేస్తాను).'
    },
    bp_g6: {
      Hindi: 'विनम्र अनुरोध (क्या आप मेरी मदद कर सकते हैं?)।',
      Spanish: 'Petición cortés (¿Podría ayudarme, por favor?).',
      French: 'Demande polie (Pourriez-vous m’aider ?).',
      Marathi: 'नम्र विनंती (तुम्ही मला मदत कराल का?).',
      Tamil: 'மரியாதையான வேண்டுகோள் (தயவுசெய்து உதவ முடியுமா?).',
      Bengali: 'ভদ্র অনুরোধ (আপনি কি আমাকে সাহায্য করতে পারেন?)।',
      Telugu: 'మర్యాదపూర్వక అభ్యర్థన (దయచేసి సహాయం చేయగలరా?).'
    },
    bp_g7: {
      Hindi: 'Since (शुरुआती समय) बनाम For (कुल अवधि — 20 मिनट से)।',
      Spanish: 'Desde (punto fijo) frente a Durante (duración total).',
      French: 'Depuis (point de départ) / Pendant (durée).',
      Marathi: 'Since (सुरुवात) आणि For (कालावधी — २० मिनिटांपासून).',
      Tamil: 'Since (தொடக்க நேரம்) மற்றும் For (மொத்த கால அளவு).',
      Bengali: 'Since (শুরুর সময়) বনাম For (মোট সময়কাল)।',
      Telugu: 'Since (ప్రారంభ సమయం) మరియు For (మొత్తం సమయం).'
    },
    bp_g8: {
      Hindi: 'A / An (सामान्य एक चीज़) और The (खास तय जगह/चीज़)।',
      Spanish: 'Artículos indeterminados (un/una) frente a determinados (el/la).',
      French: 'Articles indéfinis (un/une) vs définis (le/la).',
      Marathi: 'A / An (सामान्य एकवचनी) आणि The (विशिष्ट वस्तू/ठिकाण).',
      Tamil: 'A / An (பொதுவான ஒருமை) மற்றும் The (குறிப்பிட்ட பொருள்).',
      Bengali: 'A / An (সাধারণ একটি) এবং The (নির্দিষ্ট কোনো জিনিস)।',
      Telugu: 'A / An (సాధారణ ఏకవచనం) మరియు The (నిర్దిష్ట వస్తువు/స్థలం).'
    },
    bp_g9: {
      Hindi: 'शर्त + परिणाम (अगर बस लेट हुई तो मैं कैब लूँगा)।',
      Spanish: 'Primer condicional (Si llega tarde, tomaré un taxi).',
      French: 'Première conditionnelle (Si le bus est en retard, je prendrai un taxi).',
      Marathi: 'अट + पुढची योजना (बस उशिरा आली तर मी कॅब घेईन).',
      Tamil: 'முதல் நிபந்தனை (பேருந்து தாமதமானால் நான் கேப் எடுப்பேன்).',
      Bengali: 'শর্ত ও ভবিষ্যৎ ফল (বাস দেরি করলে আমি ক্যাব নেব)।',
      Telugu: 'షరతు + ఫలితం (బస్సు ఆలస్యమైతే నేను క్యాబ్ తీసుకుంటాను).'
    },
    bp_g10: {
      Hindi: 'At (सटीक समय/जगह), On (दिन), In (महीना/शहर)।',
      Spanish: 'Preposiciones: a las (hora), el (día), en (mes/ciudad).',
      French: 'Prépositions : à (heure), le (jour), en/dans (mois/ville).',
      Marathi: 'At (वेळ/ठिकाण), On (वार/तारीख), In (महिना/शहर).',
      Tamil: 'At (நேரம்/இடம்), On (நாள்), In (மாதம்/நகரம்).',
      Bengali: 'At (সঠিক সময়/স্থান), On (দিন), In (মাস/শহর)।',
      Telugu: 'At (సమయం/స్థలం), On (రోజు), In (నెల/నగరం).'
    }
  };

  const getLang = () => localStorage.getItem('sq_native_lang') || 'English';

  const getStudyLanguages = () => {
    try {
      const raw = localStorage.getItem('sq_study_languages');
      if (raw) {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed) && parsed.length) {
          const valid = parsed.filter(l => !!STUDY_LANG_META[l]);
          if (valid.length) return valid;
        }
      }
    } catch (e) {}
    return ['English'];
  };

  const setStudyLanguages = (langs) => {
    const clean = (Array.isArray(langs) ? langs : []).filter(l => !!STUDY_LANG_META[l]);
    const finalList = clean.length ? clean : ['English'];
    try { localStorage.setItem('sq_study_languages', JSON.stringify(finalList)); } catch (e) {}
    return finalList;
  };

  const getActiveSpeakLang = () => {
    const list = getStudyLanguages();
    const pref = localStorage.getItem('sq_active_speak_lang') || 'English';
    return list.includes(pref) ? pref : list[0];
  };

  const setActiveSpeakLang = (lang) => {
    if (!STUDY_LANG_META[lang]) return 'English';
    try { localStorage.setItem('sq_active_speak_lang', lang); } catch (e) {}
    return lang;
  };

  const toggleStudyLanguage = (lang) => {
    if (!STUDY_LANG_META[lang]) return getStudyLanguages();
    let list = getStudyLanguages();
    if (list.includes(lang)) {
      if (list.length <= 1) return list; // Keep at least 1 language selected
      list = list.filter(l => l !== lang);
    } else {
      list = [...list, lang];
    }
    return setStudyLanguages(list);
  };

  const speakInLanguage = (text, lang = 'English', rate = 0.94) => {
    if (!text || !('speechSynthesis' in window)) return;
    if (window.appState && window.appState.soundEnabled === false) return;
    const meta = STUDY_LANG_META[lang] || STUDY_LANG_META.English;
    try {
      window.speechSynthesis.cancel();
      const u = new SpeechSynthesisUtterance(String(text).replace(/<[^>]+>/g, ''));
      u.lang = meta.speechLocale;
      u.rate = rate;
      u._sqExplicitLang = true;
      window.speechSynthesis.speak(u);
    } catch (e) {}
  };

  const t = (key) => {
    const lang = getLang();
    return (UI_STRINGS[lang] && UI_STRINGS[lang][key]) || UI_STRINGS.English[key] || '';
  };

  const setText = (sel, val, isHtml = false) => {
    const els = document.querySelectorAll(sel);
    if (!els.length || !val) return;
    els.forEach(el => {
      if (isHtml) el.innerHTML = val;
      else el.textContent = val;
    });
  };

  const applyLanguage = () => {
    const lang = getLang();
    const studyList = getStudyLanguages();
    const langMeta = STUDY_LANG_META[lang] || STUDY_LANG_META.English;
    document.documentElement.setAttribute('data-app-lang', lang);

    // Highlight selected UI language row in Onboarding Screen 4
    document.querySelectorAll('#obLangOptionsList .exact-lang-option').forEach(opt => {
      opt.classList.toggle('selected', (opt.dataset.lang || 'English') === lang);
    });

    // Update Home Top Header Language Pill (#headerLangSwitchBtn)
    const hdrBtn = document.getElementById('headerLangSwitchBtn');
    if (hdrBtn) {
      const extra = studyList.length > 1 ? ` +${studyList.length - 1}` : '';
      hdrBtn.innerHTML = `<span>🌐</span><strong>${langMeta.code}${extra}</strong>`;
      hdrBtn.title = `UI: ${lang} • Learning: ${studyList.join(', ')}`;
    }

    // Settings Language row subtitle
    const langVal = document.getElementById('settPageLangVal');
    if (langVal) {
      langVal.textContent = studyList.length > 1
        ? `App: ${lang} • Learning ${studyList.length} languages`
        : `App language: ${lang}`;
    }

    // Onboarding Screen 1-7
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

    // Bottom Dock
    setText('#navItemHome span', t('nav_home'));
    setText('#navItemLearn span', t('nav_learn'));
    setText('#navItemPractice span', t('nav_practice'));
    setText('#navItemProgress span', t('nav_progress'));
    setText('#navItemMore span', t('nav_more'));

    // Home Screen
    setText('#speakquestGoalCard .sq-hgr-title', t('home_goal_title'));
    setText('#homeDailyGoalCard .sq-hgr-title', t('home_daily_title'));
    setText('#homeDailyGoalSub', t('home_daily_sub'));
    setText('#cardDailyLessons .sq-ht-label', t('tile_courses'));
    setText('#cardPracticeSpeaking .sq-ht-label', t('tile_speaking'));
    setText('#cardBuildVocab .sq-ht-label', t('tile_vocab'));
    setText('#cardGrammarEasy .sq-ht-label', t('tile_grammar'));

    // Learn Screen
    setText('#learnCoursesScreen .engine-header-title', t('learn_title'));
    setText('#learnCoursesScreen [data-filter="courses"]', t('learn_tab_courses'));
    setText('#learnCoursesScreen [data-filter="topics"]', t('learn_tab_topics'));
    setText('#learnCoursesScreen [data-filter="plan"]', t('learn_tab_plan'));
    setText('#trackBasicsCard .learn-course-title', t('track_basics'));
    setText('#trackBasicsCard .learn-course-sub', t('track_basics_sub'));
    setText('#trackConversationsCard .learn-course-title', t('track_conv'));
    setText('#trackConversationsCard .learn-course-sub', t('track_conv_sub'));
    setText('#trackGrammarCard .learn-course-title', t('track_grammar'));
    setText('#trackGrammarCard .learn-course-sub', t('track_grammar_sub'));
    setText('#trackVocabCard .learn-course-title', t('track_vocab'));
    setText('#trackVocabCard .learn-course-sub', t('track_vocab_sub'));

    // Speaking Screen
    setText('#practiceSpeakingScreen .engine-header-title', t('speak_title'));
    setText('#practiceSpeakingScreen .speak-prompt-label', t('speak_prompt'));
    setText('#speakingListenBtn .action-control-label', t('speak_listen'));
    setText('#speakingTapMicBtn .action-control-label', t('speak_tap'));
    setText('#speakingHintBtn .action-control-label', t('speak_hint'));

    // Vocab Screen
    setText('#vocabBuilderScreen .engine-header-title', t('vocab_title'));
    setText('#vocabDeckLabel', t('vocab_deck_lbl'));
    setText('#vocabBuilderScreen .vocab-pill-badge.meaning', t('vocab_meaning'));
    setText('#vocabBuilderScreen .vocab-pill-badge.example', t('vocab_example'));

    // Grammar Screen
    setText('#grammarEasyScreen .engine-header-title', t('grammar_title'));
    setText('#grammarPracticeBtn', t('grammar_practice'));

    // Conversations Screen
    setText('#realConversationsScreen .engine-header-title', t('conv_title'));
    setText('#realConversationsScreen [data-cat="travel"]', t('conv_travel'));
    setText('#realConversationsScreen [data-cat="shopping"]', t('conv_shopping'));
    setText('#realConversationsScreen [data-cat="work"]', t('conv_work'));
    setText('#realConversationsScreen [data-cat="daily"]', t('conv_daily'));
    setText('#realConversationsScreen .phrases-title', t('conv_key_phrases'));
    setText('#practiceConversationBtn span', t('conv_cta'));

    // Progress / Streak / Rewards / Plan / Notifications
    setText('#myProgressScreen .engine-header-title', t('progress_title'));
    setText('#dailyStreakScreen .engine-header-title', t('streak_title'));
    setText('#rewardsScreen .engine-header-title', t('rewards_title'));
    setText('#rewardsScreen .sq-rw-pts-lbl', t('rewards_pts_lbl'));
    setText('#rewardsRedeemBtn', t('rewards_redeem'));
    setText('#myPlanScreen .engine-header-title', t('plan_title'));
    setText('#myPlanPeriodTabs [data-pperiod="week"]', t('plan_week'));
    setText('#myPlanPeriodTabs [data-pperiod="month"]', t('plan_month'));
    setText('#myPlanPeriodTabs [data-pperiod="overall"]', t('plan_overall'));
    setText('#notificationsScreen .engine-header-title', t('notif_title'));

    // Profile Screen
    setText('#myProfileScreen .engine-header-title', t('profile_title'));
    setText('#myProfileScreen .level-text-label', t('prof_level_lbl'));
    setText('#menuRowPlan .menu-left-wrap span:last-child', t('prof_plan'));
    setText('#menuRowBookmarks .menu-left-wrap span:last-child', t('prof_bookmarks'));
    setText('#menuRowDownloads .menu-left-wrap span:last-child', t('prof_downloads'));
    setText('#menuRowSettings .menu-left-wrap span:last-child', t('prof_settings'));
    setText('#menuRowHelp .menu-left-wrap span:last-child', t('prof_help'));

    // Settings Screen
    setText('#settingsScreen .engine-header-title', t('settings_title'));
    setText('#settPageAccountRow .sq-sett-txt strong', t('sett_account'));
    setText('#settPageAccountRow .sq-sett-txt small', t('sett_account_sub'));
    setText('#settPagePrefsRow .sq-sett-txt strong', t('sett_prefs'));
    setText('#settPagePrefsRow .sq-sett-txt small', t('sett_prefs_sub'));
    setText('#settPageLangRow .sq-sett-txt strong', t('sett_lang'));
    setText('#settNotifyTitleText', t('sett_notif'));
    setText('#settNotifySubText', t('sett_notif_sub'));
    setText('#settOfflineTitleText', t('sett_offline'));
    setText('#settOfflineSubText', t('sett_offline_sub'));
    setText('#settPageAppearanceRow .sq-sett-txt strong', t('sett_appear'));
    setText('#settPageAboutRow .sq-sett-txt strong', t('sett_about'));
  };

  window.SpeakQuestI18n = {
    UI_STRINGS,
    STUDY_LANG_META,
    MULTI_VOCAB,
    MULTI_SENTENCES,
    getLang,
    getStudyLanguages,
    setStudyLanguages,
    toggleStudyLanguage,
    getActiveSpeakLang,
    setActiveSpeakLang,
    speakInLanguage,
    t,
    applyLanguage,
    getVocabGloss(word) {
      const lang = getLang();
      if (lang === 'English') return '';
      const entry = MULTI_VOCAB[word];
      return entry && entry[lang] ? entry[lang] : '';
    },
    getWordTranslations(word) {
      const list = getStudyLanguages();
      const entry = MULTI_VOCAB[word] || {};
      return list.map(lang => ({
        lang,
        meta: STUDY_LANG_META[lang],
        text: lang === 'English' ? word : (entry[lang] || `${word} (${STUDY_LANG_META[lang]?.code || lang})`),
        speakText: lang === 'English' ? word : ((entry[lang] || '').split('(')[0].trim() || word)
      }));
    },
    getSentenceTranslation(sentence, targetLang) {
      if (targetLang === 'English') return sentence;
      const exact = MULTI_SENTENCES[sentence];
      if (exact && exact[targetLang]) return exact[targetLang];
      // Smart keyword phrase match when using dynamic prompts
      const lower = String(sentence || '').toLowerCase();
      for (const [k, map] of Object.entries(MULTI_SENTENCES)) {
        if (lower.includes(k.toLowerCase().slice(0, 18)) && map[targetLang]) return map[targetLang];
      }
      return `${sentence} — [${STUDY_LANG_META[targetLang]?.label || targetLang} Practice]`;
    },
    getGrammarNote(lessonId) {
      const lang = getLang();
      if (lang === 'English') return '';
      const entry = GRAMMAR_NOTES[lessonId];
      return entry && entry[lang] ? entry[lang] : '';
    },
    getGrammarMultiNotes(lessonId) {
      const list = getStudyLanguages().filter(l => l !== 'English');
      const entry = GRAMMAR_NOTES[lessonId] || {};
      return list.map(lang => ({
        lang,
        meta: STUDY_LANG_META[lang],
        note: entry[lang] || ''
      })).filter(x => x.note);
    },
    getSpeakingHint(englishHint) {
      const lang = getLang();
      if (lang === 'English' || !HINT_PREFIX[lang]) return englishHint;
      return `${englishHint} (${HINT_PREFIX[lang]})`;
    }
  };
})();
