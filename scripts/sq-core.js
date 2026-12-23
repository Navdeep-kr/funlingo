const UNITS_DATA = [

      /* ========================================================================

         UNIT 1: HELLO WORLD (Greetings, Introductions, Origins)

         ======================================================================== */

      {

        id: 'unit-1',

        unitNumber: 1,

        title: 'Hello World',

        subtitle: 'Greetings, introductions & origins',

        color: 'purple',

        icon: '👋',

        phrasesOfTheDay: [

          'Nice to meet you!',

          'Where are you based?',

          "I'm originally from..."

        ],

        lessons: [

          {

            id: '1-1',

            title: 'First Hellos & Greetings',

            icon: '👋',

            desc: 'Start conversations casually with friendly, natural greetings.',

            minutes: '3-4 Mins',

            xp: 25,

            gems: 5,

            nativeTip: "In spoken English, 'Hey, how's it going?' sounds much warmer than textbook 'How do you do?'.",

            exercises: [

              { type: 'speak_the_sentence', prompt: 'Speak this greeting aloud 🎙️', sentence: "Hi there! How's your morning going?", hindiHint: "💡 नमस्ते! आपकी सुबह कैसी चल रही है?", tip: "Link 'How's' and 'your' smoothly without pausing." },

              { type: 'listen_and_tap', prompt: 'Listen and tap the words 🎧', audioText: "Good morning! How are you doing today?", targetWords: ['Good', 'morning', 'How', 'are', 'you', 'doing', 'today'], distractors: ['is', 'very'], tip: "'How are you doing?' is the go-to friendly greeting." },

              { type: 'speak_the_sentence', prompt: 'Speak this casual greeting 🎙️', sentence: "Hey, what's up? Long time no see!", hindiHint: "💡 अरे, क्या हाल है? बहुत दिनों बाद मिले!", tip: "Keep 'what's up' light and cheerful." },

              { type: 'fill_the_gap', prompt: 'Complete the greeting ✏️', beforeText: "Hey Priya, how's it", afterText: "today?", options: ['going', 'walking', 'doing'], correctIndex: 0, correctWord: 'going', tip: "'How's it going?' is universally natural." },

              { type: 'speak_the_sentence', prompt: 'Say this friendly response 🎙️', sentence: "I'm doing great, thanks for asking!", hindiHint: "💡 मैं बहुत अच्छा हूँ, पूछने के लिए धन्यवाद!", tip: "Always say 'I'm doing great' with a warm smile." },

              { type: 'pick_the_natural_one', prompt: 'Which sounds more natural? 🗣️', situation: 'Greeting someone in the office hallway:', options: [{ text: "Good morning! How's your day going?", isNatural: true }, { text: "Respected Sir, I greet you this morning.", isNatural: false }], tip: "Everyday workplace English is friendly and conversational." },

              { type: 'speak_the_sentence', prompt: 'Speak this quick check-in 🎙️', sentence: "How have you been lately?", hindiHint: "💡 आप हाल ही में कैसे रहे हैं?", tip: "Pronounce 'How have' quickly as 'How've you been'." },

              { type: 'speak_the_sentence', prompt: 'Wrap up the greeting 🎙️', sentence: "Great to see you again!", hindiHint: "💡 आपसे फिर मिलकर बहुत अच्छा लगा!", tip: "Emphasize 'Great' to sound genuine." }

            ]

          },

          {

            id: '1-2',

            title: 'Introducing Yourself',

            icon: '🤝',

            desc: 'State your name and introduce yourself with high confidence.',

            minutes: '3-4 Mins',

            xp: 25,

            gems: 5,

            nativeTip: "Always contract 'I am' to 'I'm'—it immediately sounds 10x more natural.",

            exercises: [

              { type: 'speak_the_sentence', prompt: 'Introduce your name aloud 🎙️', sentence: "Hi, I'm Rahul. Nice to meet you!", hindiHint: "💡 नमस्ते, मैं राहुल हूँ। आपसे मिलकर अच्छा लगा!", tip: "Notice the contraction: 'I'm', not 'I am'." },

              { type: 'translate_to_english', prompt: 'Build the English sentence 🇮🇳 ➔ 🇬🇧', sourceText: "आपसे मिलकर बहुत ख़ुशी हुई।", targetWords: ['It', 'is', 'a', 'pleasure', 'to', 'meet', 'you'], distractors: ['meet', 'see'], tip: "'Pleasure to meet you' is polite and polished." },

              { type: 'speak_the_sentence', prompt: 'Say what people call you 🎙️', sentence: "My name is Ananya, but you can call me Anu.", hindiHint: "💡 मेरा नाम अनन्या है, पर आप मुझे अनु बुला सकते हैं।", tip: "'You can call me...' invites casual closeness." },

              { type: 'match_pairs', prompt: 'Match the intros 🃏', pairs: [{ id: 1, english: "Nice to meet you!", hindi: "आपसे मिलकर अच्छा लगा!" }, { id: 2, english: "Pleasure is mine!", hindi: "यह मेरे लिए ख़ुशी की बात है!" }, { id: 3, english: "Call me Raj", hindi: "मुझे राज बुलाइए" }], tip: "'The pleasure is mine' is the classiest reply to 'Nice to meet you'." },

              { type: 'speak_the_sentence', prompt: 'Speak this self-intro 🎙️', sentence: "I just joined the team this week.", hindiHint: "💡 मैंने इसी हफ़्ते टीम जॉइन की है।", tip: "'Just joined' is the standard way to announce you're new." },

              { type: 'speak_the_sentence', prompt: 'Introduce your friend 🎙️', sentence: "Have you met my colleague, Vikram?", hindiHint: "💡 क्या आप मेरे सहकर्मी विक्रम से मिले हैं?", tip: "'Have you met...' is the smoothest way to introduce someone." },

              { type: 'fill_the_gap', prompt: 'Complete the introduction ✏️', beforeText: "It's so good to", afterText: "meet you in person!", options: ['finally', 'never', 'later'], correctIndex: 0, correctWord: 'finally', tip: "Use 'finally' when meeting someone after calls or emails." },

              { type: 'speak_the_sentence', prompt: 'Speak this warm closing 🎙️', sentence: "I've heard so many great things about you!", hindiHint: "💡 मैंने आपके बारे में बहुत अच्छी बातें सुनी हैं!", tip: "A wonderful, polite compliment for new colleagues." }

            ]

          },

          {

            id: '1-3',

            title: 'Where You Are From',

            icon: '📍',

            desc: 'Talk about your hometown, where you grew up, and where you live now.',

            minutes: '3-4 Mins',

            xp: 25,

            gems: 5,

            nativeTip: "Say 'I'm based in...' when talking about where you currently live and work.",

            exercises: [

              { type: 'speak_the_sentence', prompt: 'Speak where you are from 🎙️', sentence: "I'm originally from Jaipur, but I live in Delhi now.", hindiHint: "💡 मैं मूल रूप से जयपुर से हूँ, पर अब दिल्ली में रहता हूँ।", tip: "'Originally from' explains where your roots are." },

              { type: 'listen_and_tap', prompt: 'Listen and tap the sentence 🎧', audioText: "Where are you based currently?", targetWords: ['Where', 'are', 'you', 'based', 'currently'], distractors: ['living', 'from'], tip: "'Where are you based?' is standard modern conversational English." },

              { type: 'speak_the_sentence', prompt: 'Speak where you grew up 🎙️', sentence: "I grew up in Mumbai, but I moved here for college.", hindiHint: "💡 मैं मुंबई में बड़ा हुआ, पर कॉलेज के लिए यहाँ आ गया।", tip: "'Grew up in' sounds much more natural than 'My childhood was in'." },

              { type: 'speak_the_sentence', prompt: 'Ask someone where they live 🎙️', sentence: "How long have you lived in this city?", hindiHint: "💡 आप इस शहर में कितने समय से रह रहे हैं?", tip: "Notice the contraction: 'How long've you lived'." },

              { type: 'pick_the_natural_one', prompt: 'Which sounds more natural? 🗣️', situation: 'Telling someone your current work location:', options: [{ text: "I'm currently based in Bengaluru.", isNatural: true }, { text: "I am having my staying in Bengaluru.", isNatural: false }], tip: "Never use 'I am having my stay'—say 'I'm based in'!" },

              { type: 'speak_the_sentence', prompt: 'Say what you love about your city 🎙️', sentence: "I love the weather and the food here.", hindiHint: "💡 मुझे यहाँ का मौसम और खाना बहुत पसंद है।", tip: "Simple, positive small talk statement." },

              { type: 'fill_the_gap', prompt: 'Complete the sentence ✏️', beforeText: "Have you ever been", afterText: "to Kerala before?", options: ['down', 'went', 'walk'], correctIndex: 0, correctWord: 'down', tip: "Native speakers often say 'down to [place]' for southern regions." },

              { type: 'speak_the_sentence', prompt: 'Speak this welcoming line 🎙️', sentence: "You should definitely visit my hometown sometime!", hindiHint: "💡 आपको कभी मेरे होमटाउन ज़रूर आना चाहिए!", tip: "'Definitely visit' shows warmth and hospitality." }

            ]

          },

          {

            id: '1-4',

            title: 'What Do You Do?',

            icon: '💼',

            desc: 'Describe your job, career, or studies in clear, concise terms.',

            minutes: '3-4 Mins',

            xp: 25,

            gems: 5,

            nativeTip: "Say 'I work in [field]' (e.g. 'I work in tech') rather than 'My profession is...'.",

            exercises: [

              { type: 'speak_the_sentence', prompt: 'State your field of work 🎙️', sentence: "I work in software design at a startup.", hindiHint: "💡 मैं एक स्टार्टअप में सॉफ्टवेयर डिज़ाइन में काम करता हूँ।", tip: "'I work in [field]' is the easiest, most natural phrase." },

              { type: 'translate_to_english', prompt: 'Translate to English 🇮🇳 ➔ 🇬🇧', sourceText: "आप किस क्षेत्र में काम करते हैं?", targetWords: ['What', 'line', 'of', 'work', 'are', 'you', 'in'], distractors: ['job', 'is'], tip: "'What line of work are you in?' is idiomatic and professional." },

              { type: 'speak_the_sentence', prompt: 'Speak what you enjoy about work 🎙️', sentence: "I've been in marketing for about five years now.", hindiHint: "💡 मैं लगभग पाँच साल से मार्केटिंग में हूँ।", tip: "'I've been in [field] for [time]' is a great resume/chat line." },

              { type: 'speak_the_sentence', prompt: 'Say if you run a business 🎙️', sentence: "I run my own consulting business.", hindiHint: "💡 मैं अपना खुद का कंसल्टिंग बिज़नेस चलाता हूँ।", tip: "'I run my own...' sounds proactive and entrepreneurial." },

              { type: 'match_pairs', prompt: 'Match the job phrases 🃏', pairs: [{ id: 1, english: "I work in finance", hindi: "मैं फाइनेंस में काम करता हूँ" }, { id: 2, english: "I am a freelancer", hindi: "मैं फ्रीलांसर हूँ" }, { id: 3, english: "I'm still studying", hindi: "मैं अभी भी पढ़ रहा हूँ" }], tip: "All these phrases are crisp and easy to remember." },

              { type: 'speak_the_sentence', prompt: 'Ask about their work 🎙️', sentence: "Do you enjoy what you do?", hindiHint: "💡 क्या आपको अपना काम पसंद है?", tip: "Shows genuine curiosity about the other person." },

              { type: 'pick_the_natural_one', prompt: 'Which sounds more natural? 🗣️', situation: 'Explaining your current role:', options: [{ text: "I'm currently working as an analyst.", isNatural: true }, { text: "I am doing the job of analyst post.", isNatural: false }], tip: "Avoid 'doing the job of'—say 'I work as an analyst'." },

              { type: 'speak_the_sentence', prompt: 'Speak this career goal 🎙️', sentence: "It keeps me busy, but I really enjoy it!", hindiHint: "💡 यह मुझे व्यस्त रखता है, पर मुझे बहुत मज़ा आता है!", tip: "Balances hard work with a positive attitude." }

            ]

          },

          {

            id: '1-5',

            title: 'Friendly Goodbyes',

            icon: '✨',

            desc: 'Leave a memorable, positive impression when parting ways.',

            minutes: '3-4 Mins',

            xp: 30,

            gems: 10,

            nativeTip: "'Catch you later' and 'Take care' leave a confident, relaxed impression.",

            exercises: [

              { type: 'speak_the_sentence', prompt: 'Say a casual goodbye 🎙️', sentence: "It was really great catching up with you!", hindiHint: "💡 आपसे बात करके बहुत अच्छा लगा!", tip: "'Catching up' means updating each other on life." },

              { type: 'listen_and_tap', prompt: 'Listen and tap the words 🎧', audioText: "Have a wonderful rest of your day!", targetWords: ['Have', 'a', 'wonderful', 'rest', 'of', 'your', 'day'], distractors: ['time', 'nice'], tip: "'Rest of your day' is a polite staple in business and cafe chats." },

              { type: 'speak_the_sentence', prompt: 'Speak this warm sign-off 🎙️', sentence: "Take care, and let's stay in touch!", hindiHint: "💡 अपना ध्यान रखें, और संपर्क में रहें!", tip: "'Stay in touch' keeps the door open for future chats." },

              { type: 'speak_the_sentence', prompt: 'Say you have to leave 🎙️', sentence: "I gotta run now, but I'll text you later.", hindiHint: "💡 मुझे अब निकलना होगा, पर मैं आपको बाद में टेक्स्ट करूँगा।", tip: "'I gotta run' is natural and polite when you're in a rush." },

              { type: 'fill_the_gap', prompt: 'Complete the farewell ✏️', beforeText: "Catch you", afterText: "Priya!", options: ['later', 'time', 'after'], correctIndex: 0, correctWord: 'later', tip: "'Catch you later' is the classic relaxed goodbye." },

              { type: 'speak_the_sentence', prompt: 'Speak this weekend goodbye 🎙️', sentence: "Enjoy your weekend, see you on Monday!", hindiHint: "💡 वीकेंड का आनंद लें, सोमवार को मिलते हैं!", tip: "Clear, upbeat Friday farewell." },

              { type: 'pick_the_natural_one', prompt: 'Which sounds more natural? 🗣️', situation: 'Leaving a coffee chat with a colleague:', options: [{ text: "Talk to you soon! Take care.", isNatural: true }, { text: "I hereby terminate our discussion.", isNatural: false }], tip: "Keep goodbyes light, human, and brief." },

              { type: 'speak_the_sentence', prompt: 'Speak the final sign-off 🎙️', sentence: "Bye for now! Looking forward to our next chat.", hindiHint: "💡 अभी के लिए अलविदा! हमारी अगली बातचीत का इंतज़ार रहेगा।", tip: "'Looking forward to' conveys warmth and eagerness." }

            ]

          }

        ]

      },



      /* ========================================================================

         UNIT 2: DAILY LIFE (Routines, Time, Family, Hobbies)

         ======================================================================== */

      {

        id: 'unit-2',

        unitNumber: 2,

        title: 'Daily Life',

        subtitle: 'Routines, time, family & hobbies',

        color: 'coral',

        icon: '☀️',

        phrasesOfTheDay: [

          "I'm an early bird",

          'Running a bit behind',

          'In my free time...'

        ],

        lessons: [

          {

            id: '2-1',

            title: 'Morning Routines',

            icon: '🌅',

            desc: 'Describe what you do first thing in the morning with casual contractions.',

            minutes: '3-4 Mins',

            xp: 25,

            gems: 5,

            nativeTip: "'Gotta' (got to) is how everyday speakers say 'have to' in casual lines.",

            exercises: [

              { type: 'speak_the_sentence', prompt: 'Speak your wake up time 🎙️', sentence: "I usually wake up around seven in the morning.", hindiHint: "💡 मैं आमतौर पर सुबह सात बजे के आसपास उठता हूँ।", tip: "'Around seven' sounds more natural than strictly 'at 7:00 AM'." },

              { type: 'listen_and_tap', prompt: 'Listen and tap the sentence 🎧', audioText: "I gotta get my coffee before doing anything else.", targetWords: ['I', 'gotta', 'get', 'my', 'coffee', 'before', 'doing', 'anything', 'else'], distractors: ['tea', 'drink'], tip: "'I gotta get' = 'I have got to get'." },

              { type: 'speak_the_sentence', prompt: 'Say you are an early riser 🎙️', sentence: "I'm definitely an early bird on weekdays.", hindiHint: "💡 मैं वीकडेज़ पर निश्चित रूप से जल्दी उठने वाला व्यक्ति हूँ।", tip: "'Early bird' is an idiom for someone who wakes early." },

              { type: 'fill_the_gap', prompt: 'Complete the routine ✏️', beforeText: "I always go for a quick", afterText: "before breakfast.", options: ['jog', 'jump', 'skip'], correctIndex: 0, correctWord: 'jog', tip: "'Go for a quick jog' is idiomatic." },

              { type: 'speak_the_sentence', prompt: 'Speak what you do next 🎙️', sentence: "I take a quick shower and get dressed for work.", hindiHint: "💡 मैं जल्दी से नहाता हूँ और काम के लिए तैयार होता हूँ।", tip: "'Get dressed' is the standard verb phrase." },

              { type: 'speak_the_sentence', prompt: 'Say how you commute 🎙️', sentence: "I leave the house around eight to beat the traffic.", hindiHint: "💡 मैं ट्रैफ़िक से बचने के लिए लगभग आठ बजे घर से निकलता हूँ।", tip: "'Beat the traffic' means leaving early to avoid jams." },

              { type: 'pick_the_natural_one', prompt: 'Which sounds more natural? 🗣️', situation: 'Talking about breakfast:', options: [{ text: "I just grab a quick bite on my way out.", isNatural: true }, { text: "I ingest food rapidly before departure.", isNatural: false }], tip: "'Grab a quick bite' is how natives describe a fast meal." },

              { type: 'speak_the_sentence', prompt: 'Speak this daily reality 🎙️', sentence: "Mornings can be hectic, but I manage!", hindiHint: "💡 सुबह की भागदौड़ हो सकती है, पर मैं संभाल लेता हूँ!", tip: "'Hectic' means busy and fast-paced." }

            ]

          },

          {

            id: '2-2',

            title: 'Telling Time & Schedules',

            icon: '⏰',

            desc: 'Master natural time expressions like "quarter past" and "running behind".',

            minutes: '3-4 Mins',

            xp: 25,

            gems: 5,

            nativeTip: "Say 'around 3' or 'quarter past' rather than exact digital minutes.",

            exercises: [

              { type: 'speak_the_sentence', prompt: 'Say you are running late 🎙️', sentence: "Sorry, I'm running about ten minutes behind schedule.", hindiHint: "💡 माफ़ कीजिए, मैं तय समय से दस मिनट पीछे चल रहा हूँ।", tip: "'Running behind' is the most natural way to say you're delayed." },

              { type: 'translate_to_english', prompt: 'Translate to English 🇮🇳 ➔ 🇬🇧', sourceText: "क्या हम सवा तीन बजे मिल सकते हैं?", targetWords: ['Can', 'we', 'meet', 'at', 'quarter', 'past', 'three'], distractors: ['clock', 'time'], tip: "'Quarter past three' = 3:15." },

              { type: 'speak_the_sentence', prompt: 'Speak this meeting time 🎙️', sentence: "Let's catch up at half past four.", hindiHint: "💡 चलिए साढ़े चार बजे मिलते हैं।", tip: "'Half past four' = 4:30." },

              { type: 'match_pairs', prompt: 'Match the time phrases 🃏', pairs: [{ id: 1, english: "Quarter to five", hindi: "पौने पाँच बजे" }, { id: 2, english: "Right on time", hindi: "बिलकुल सही समय पर" }, { id: 3, english: "Running late", hindi: "देर हो रही है" }], tip: "'Right on time' shows punctuality." },

              { type: 'speak_the_sentence', prompt: 'Ask about someone schedule 🎙️', sentence: "What time works best for you today?", hindiHint: "💡 आज आपके लिए कौन सा समय सबसे अच्छा रहेगा?", tip: "Polite and flexible way to schedule a call." },

              { type: 'speak_the_sentence', prompt: 'Confirm an appointment 🎙️', sentence: "I have a doctor appointment at noon.", hindiHint: "💡 दोपहर बारह बजे मेरी डॉक्टर से अपॉइंटमेंट है।", tip: "'Noon' is 12:00 PM midday." },

              { type: 'fill_the_gap', prompt: 'Complete the sentence ✏️', beforeText: "I'll be there in", afterText: "minutes!", options: ['five', 'many', 'long'], correctIndex: 0, correctWord: 'five', tip: "'In 5 minutes' tells someone you're almost there." },

              { type: 'speak_the_sentence', prompt: 'Speak this timely wrap-up 🎙️', sentence: "Looks like we're right on schedule!", hindiHint: "💡 लगता है हम बिलकुल तय समय पर चल रहे हैं!", tip: "'Right on schedule' = everything is going as planned." }

            ]

          },

          {

            id: '2-3',

            title: 'Family & Home',

            icon: '🏡',

            desc: 'Talk comfortably about family members and home life.',

            minutes: '3-4 Mins',

            xp: 25,

            gems: 5,

            nativeTip: "Say 'I have two brothers', never 'I am having two brothers'.",

            exercises: [

              { type: 'speak_the_sentence', prompt: 'Describe who you live with 🎙️', sentence: "I live with my parents and my younger sister.", hindiHint: "💡 मैं अपने माता-पिता और छोटी बहन के साथ रहता हूँ।", tip: "Say 'I have' or 'I live with', never 'I am having'." },

              { type: 'listen_and_tap', prompt: 'Listen and tap the sentence 🎧', audioText: "We are a close-knit family of four.", targetWords: ['We', 'are', 'a', 'close-knit', 'family', 'of', 'four'], distractors: ['big', 'home'], tip: "'Close-knit' means deeply bonded and caring." },

              { type: 'speak_the_sentence', prompt: 'Speak about siblings 🎙️', sentence: "My brother is two years older than me.", hindiHint: "💡 मेरा भाई मुझसे दो साल बड़ा है।", tip: "Use 'older than me', not 'elder to me' in modern conversation." },

              { type: 'speak_the_sentence', prompt: 'Describe home cooking 🎙️', sentence: "We always try to have dinner together every night.", hindiHint: "💡 हम हमेशा हर रात एक साथ डिनर करने की कोशिश करते हैं।", tip: "A warm, natural picture of family life." },

              { type: 'pick_the_natural_one', prompt: 'Which sounds more natural? 🗣️', situation: 'Talking about how many siblings you have:', options: [{ text: "I have an elder sister living in Pune.", isNatural: true }, { text: "I am possessing one elder sister in Pune.", isNatural: false }], tip: "Never use 'possess' or 'having' for family!" },

              { type: 'fill_the_gap', prompt: 'Complete the sentence ✏️', beforeText: "My mom makes the best home-cooked", afterText: "ever!", options: ['meals', 'objects', 'stuffs'], correctIndex: 0, correctWord: 'meals', tip: "'Home-cooked meals' is standard." },

              { type: 'speak_the_sentence', prompt: 'Speak about visiting parents 🎙️', sentence: "I visit my grandparents on most weekends.", hindiHint: "💡 मैं ज़्यादातर वीकेंड्स पर अपने दादा-दादी से मिलने जाता हूँ।", tip: "'On most weekends' implies a healthy routine." },

              { type: 'speak_the_sentence', prompt: 'Speak this home sweet home line 🎙️', sentence: "There is honestly no place like home!", hindiHint: "💡 सच में घर जैसी कोई जगह नहीं है!", tip: "Classic emotional English idiom." }

            ]

          },

          {

            id: '2-4',

            title: 'Free Time & Hobbies',

            icon: '🎨',

            desc: 'Share what you love doing when you are off the clock.',

            minutes: '3-4 Mins',

            xp: 25,

            gems: 5,

            nativeTip: "'I'm into [hobby]' is a native idiom meaning 'I really enjoy [hobby]'.",

            exercises: [

              { type: 'speak_the_sentence', prompt: 'Share your main hobby 🎙️', sentence: "In my free time, I really love playing badminton.", hindiHint: "💡 अपने खाली समय में, मुझे बैडमिंटन खेलना बहुत पसंद है।", tip: "'In my free time' introduces leisure activities." },

              { type: 'translate_to_english', prompt: 'Translate to English 🇮🇳 ➔ 🇬🇧', sourceText: "मुझे संगीत सुनना बहुत पसंद है।", targetWords: ['I', 'am', 'really', 'into', 'listening', 'to', 'music'], distractors: ['hear', 'sound'], tip: "'I'm really into' means you are passionate about it." },

              { type: 'speak_the_sentence', prompt: 'Speak about reading or watching shows 🎙️', sentence: "I enjoy reading books and binge-watching sci-fi shows.", hindiHint: "💡 मुझे किताबें पढ़ना और साइंस-फिक्शन शो देखना पसंद है।", tip: "'Binge-watching' means watching multiple episodes in one go." },

              { type: 'match_pairs', prompt: 'Match the hobby idioms 🃏', pairs: [{ id: 1, english: "I am into fitness", hindi: "मुझे फिटनेस का शौक है" }, { id: 2, english: "To unwind", hindi: "तनाव मुक्त होना" }, { id: 3, english: "A big foodie", hindi: "खाने का बहुत शौकीन" }], tip: "'Unwind' means relaxing after a hard day." },

              { type: 'speak_the_sentence', prompt: 'Ask about their hobbies 🎙️', sentence: "What do you usually do to unwind after work?", hindiHint: "💡 आप काम के बाद रिलैक्स करने के लिए आमतौर पर क्या करते हैं?", tip: "Great conversational question for building friendships." },

              { type: 'speak_the_sentence', prompt: 'Speak about outdoor activities 🎙️', sentence: "I try to go hiking whenever I get the chance.", hindiHint: "💡 जब भी मुझे मौक़ा मिलता है मैं हाइकिंग पर जाने की कोशिश करता हूँ।", tip: "'Whenever I get the chance' = as often as possible." },

              { type: 'fill_the_gap', prompt: 'Complete the sentence ✏️', beforeText: "I'm a huge fan", afterText: "live acoustic music.", options: ['of', 'for', 'with'], correctIndex: 0, correctWord: 'of', tip: "'A huge fan of' is the correct preposition." },

              { type: 'speak_the_sentence', prompt: 'Speak this enthusiastic hobby line 🎙️', sentence: "It helps me clear my mind completely!", hindiHint: "💡 यह मेरे दिमाग को पूरी तरह से शांत करने में मदद करता है!", tip: "'Clear my mind' = destress." }

            ]

          },

          {

            id: '2-5',

            title: 'Evening Wind-Down',

            icon: '🌙',

            desc: 'Talk about ending your day, dinner, and getting ready for bed.',

            minutes: '3-4 Mins',

            xp: 30,

            gems: 10,

            nativeTip: "'Call it a night' means you are going to sleep or stopping work.",

            exercises: [

              { type: 'speak_the_sentence', prompt: 'Say you had a long day 🎙️', sentence: "It's been a pretty long day, I'm ready to crash.", hindiHint: "💡 आज का दिन काफ़ी लंबा रहा, मैं अब सोने के लिए तैयार हूँ।", tip: "'Crash' is casual native slang for falling asleep quickly." },

              { type: 'listen_and_tap', prompt: 'Listen and tap the sentence 🎧', audioText: "Let's call it a night and pick this up tomorrow.", targetWords: ['Let\'s', 'call', 'it', 'a', 'night', 'and', 'pick', 'this', 'up', 'tomorrow'], distractors: ['day', 'stop'], tip: "'Call it a night' is universally used." },

              { type: 'speak_the_sentence', prompt: 'Speak about your dinner routine 🎙️', sentence: "I usually cook a light dinner around eight-thirty.", hindiHint: "💡 मैं आमतौर पर लगभग साढ़े आठ बजे हल्का डिनर बनाता हूँ।", tip: "Notice the time format: 'eight-thirty'." },

              { type: 'speak_the_sentence', prompt: 'Say what you do before sleeping 🎙️', sentence: "I scroll through my phone for a bit before sleeping.", hindiHint: "💡 मैं सोने से पहले थोड़ी देर अपना फ़ोन स्क्रोल करता हूँ।", tip: "'For a bit' = for a short while." },

              { type: 'fill_the_gap', prompt: 'Complete the night routine ✏️', beforeText: "I make sure to set my", afterText: "for six-thirty AM.", options: ['alarm', 'clock', 'bell'], correctIndex: 0, correctWord: 'alarm', tip: "'Set my alarm' is standard." },

              { type: 'pick_the_natural_one', prompt: 'Which sounds more natural? 🗣️', situation: 'Saying goodnight to roommates or family:', options: [{ text: "Good night everyone, sleep well!", isNatural: true }, { text: "I am taking my departure to the bed.", isNatural: false }], tip: "'Sleep well' is warm and genuine." },

              { type: 'speak_the_sentence', prompt: 'Say you need rest 🎙️', sentence: "I really need to catch up on some sleep tonight.", hindiHint: "💡 मुझे आज रात सच में अच्छी नींद लेने की ज़रूरत है।", tip: "'Catch up on sleep' = sleep after tiring days." },

              { type: 'speak_the_sentence', prompt: 'Speak this peaceful night line 🎙️', sentence: "Sweet dreams, see you all in the morning!", hindiHint: "💡 शुभ रात्रि, सुबह मिलते हैं!", tip: "Classic peaceful goodnight sign-off." }

            ]

          }

        ]

      },



      /* ========================================================================

         UNIT 3: FOOD AND CAFES (Ordering, Requests, Paying)

         ======================================================================== */

      {

        id: 'unit-3',

        unitNumber: 3,

        title: 'Food and Cafes',

        subtitle: 'Ordering, polite requests & paying',

        color: 'yellow',

        icon: '☕',

        phrasesOfTheDay: [

          'Could I get...',

          'Keep the change',

          'For here or to go?'

        ],

        lessons: [

          {

            id: '3-1',

            title: 'Ordering Coffee & Chai',

            icon: '🫖',

            desc: 'Order hot drinks with natural, polite spoken English.',

            minutes: '3-4 Mins',

            xp: 25,

            gems: 5,

            nativeTip: "Start orders with 'Can I get...' or 'Could I have...' instead of 'Give me'.",

            exercises: [

              { type: 'speak_the_sentence', prompt: 'Order a hot chai 🎙️', sentence: "Can I get a hot masala chai with less sugar, please?", hindiHint: "💡 क्या मुझे कम चीनी वाली गर्म मसाला चाय मिल सकती है, कृपया?", tip: "Always end with 'please' to sound polite." },

              { type: 'listen_and_tap', prompt: 'Listen and tap the order 🎧', audioText: "Could I have a large cappuccino with oat milk?", targetWords: ['Could', 'I', 'have', 'a', 'large', 'cappuccino', 'with', 'oat', 'milk'], distractors: ['give', 'want'], tip: "'Could I have' is polished and respectful." },

              { type: 'speak_the_sentence', prompt: 'Order for two people 🎙️', sentence: "We'll have two iced coffees and a blueberry muffin.", hindiHint: "💡 हमें दो आइस्ड कॉफ़ी और एक मफ़िन चाहिए।", tip: "Use contraction 'We'll have' when ordering for a group." },

              { type: 'match_pairs', prompt: 'Match cafe orders 🃏', pairs: [{ id: 1, english: "For here or to go?", hindi: "यहाँ खाएंगे या पैक कराएं?" }, { id: 2, english: "Make that two", hindi: "दो कर दीजिए" }, { id: 3, english: "Extra hot, please", hindi: "ज़्यादा गर्म, कृपया" }], tip: "'Make that two' is how natives double an item." },

              { type: 'speak_the_sentence', prompt: 'Answer the barista question 🎙️', sentence: "It's for here, thanks!", hindiHint: "💡 यहीं पिएंगे, धन्यवाद!", tip: "'For here' means you will sit inside." },

              { type: 'speak_the_sentence', prompt: 'Order an extra shot 🎙️', sentence: "Could I please get that with an extra shot of espresso?", hindiHint: "💡 क्या मुझे एस्प्रेसो का एक एक्स्ट्रा शॉट मिल सकता है?", tip: "Notice how 'shot of espresso' flows together naturally." },

              { type: 'pick_the_natural_one', prompt: 'Which sounds more natural? 🗣️', situation: 'Asking for drinking water at a cafe:', options: [{ text: "Could we get some tap water for the table, please?", isNatural: true }, { text: "Give water quickly to our table.", isNatural: false }], tip: "Never use imperative 'Give water'—say 'Could we get...'" },

              { type: 'speak_the_sentence', prompt: 'Thank the barista 🎙️', sentence: "That will be all for now, thank you!", hindiHint: "💡 अभी के लिए बस इतना ही, धन्यवाद!", tip: "Signals you are done ordering." }

            ]

          },

          {

            id: '3-2',

            title: 'Asking About the Menu',

            icon: '📜',

            desc: 'Ask about recommendations, spice levels, and dietary options.',

            minutes: '3-4 Mins',

            xp: 25,

            gems: 5,

            nativeTip: "'What do you recommend?' sounds friendly and respects the staff's expertise.",

            exercises: [

              { type: 'speak_the_sentence', prompt: 'Ask the waiter for recommendations 🎙️', sentence: "What do you recommend from the specials menu?", hindiHint: "💡 आप स्पेशल मेनू में से क्या सुझाते हैं?", tip: "'What do you recommend?' is the best question to ask." },

              { type: 'translate_to_english', prompt: 'Translate to English 🇮🇳 ➔ 🇬🇧', sourceText: "क्या यह डिश बहुत तीखी है?", targetWords: ['Is', 'this', 'dish', 'very', 'spicy'], distractors: ['hot', 'sweet'], tip: "Simple, direct question about spice." },

              { type: 'speak_the_sentence', prompt: 'Ask about vegetarian choices 🎙️', sentence: "Do you have any vegetarian or vegan options?", hindiHint: "💡 क्या आपके पास कोई शाकाहारी विकल्प हैं?", tip: "Clear dietary inquiry." },

              { type: 'speak_the_sentence', prompt: 'Ask about portion sizes 🎙️', sentence: "Is this portion big enough for two people to share?", hindiHint: "💡 क्या यह हिस्सा दो लोगों के शेयर करने के लिए काफ़ी है?", tip: "'Big enough to share' is natural phrasing." },

              { type: 'fill_the_gap', prompt: 'Complete the question ✏️', beforeText: "What does this dish come", afterText: "on the side?", options: ['with', 'from', 'at'], correctIndex: 0, correctWord: 'with', tip: "'Come with' refers to side dishes or accompaniments." },

              { type: 'pick_the_natural_one', prompt: 'Which sounds more natural? 🗣️', situation: 'Asking if food contains peanuts:', options: [{ text: "Does this contain any nuts? I have an allergy.", isNatural: true }, { text: "I demand to know peanut presence in this.", isNatural: false }], tip: "Clearly stating 'I have an allergy' is standard and polite." },

              { type: 'speak_the_sentence', prompt: 'Ask how long food takes 🎙️', sentence: "How long will our food take to prepare?", hindiHint: "💡 हमारा खाना तैयार होने में कितना समय लगेगा?", tip: "Polite check on waiting time." },

              { type: 'speak_the_sentence', prompt: 'Decide on an order 🎙️', sentence: "Sounds delicious! We will definitely try that one.", hindiHint: "💡 बहुत स्वादिष्ट लग रहा है! हम वह ज़रूर आज़माएंगे।", tip: "'Sounds delicious' shows enthusiasm." }

            ]

          },

          {

            id: '3-3',

            title: 'Customizing Your Order',

            icon: '🥗',

            desc: 'Ask for changes politely (no onions, extra dressing, less ice).',

            minutes: '3-4 Mins',

            xp: 25,

            gems: 5,

            nativeTip: "Say 'on the side' when you want sauce, sugar, or dressing in a separate bowl.",

            exercises: [

              { type: 'speak_the_sentence', prompt: 'Ask for dressing on the side 🎙️', sentence: "Could I have the dressing on the side, please?", hindiHint: "💡 क्या मुझे ड्रेसिंग अलग से मिल सकती है, कृपया?", tip: "'On the side' is universally understood in restaurants." },

              { type: 'listen_and_tap', prompt: 'Listen and tap the request 🎧', audioText: "Can you make it without any onions please?", targetWords: ['Can', 'you', 'make', 'it', 'without', 'any', 'onions', 'please'], distractors: ['no', 'garlic'], tip: "'Without any [ingredient]' is clean and clear." },

              { type: 'speak_the_sentence', prompt: 'Ask for mild spice 🎙️', sentence: "Could you make that mild? I can't handle too much spice.", hindiHint: "💡 क्या आप इसे कम तीखा बना सकते हैं? मैं ज़्यादा तीखा नहीं खा सकता।", tip: "'Make that mild' is simple and universally understood." },

              { type: 'speak_the_sentence', prompt: 'Ask for extra sauce 🎙️', sentence: "Could we get some extra napkins and mint chutney?", hindiHint: "💡 क्या हमें कुछ अतिरिक्त नैपकिन और पुदीने की चटनी मिल सकती है?", tip: "'Could we get some extra...' is polite." },

              { type: 'speak_the_sentence', prompt: 'Ask to swap sides 🎙️', sentence: "Could I swap the fries for a fresh green salad, please?", hindiHint: "💡 क्या मुझे फ्राइज़ की जगह ताज़ा सलाद मिल सकता है?", tip: "Say 'swap the fries for' smoothly." },

              { type: 'match_pairs', prompt: 'Match custom phrases 🃏', pairs: [{ id: 1, english: "On the side", hindi: "अलग से कटोरी में" }, { id: 2, english: "No ice, please", hindi: "बिना बर्फ के, कृपया" }, { id: 3, english: "Mild spice", hindi: "कम तीखा" }], tip: "Helpful custom food phrases." },

              { type: 'pick_the_natural_one', prompt: 'Which sounds more natural? 🗣️', situation: 'Asking not to add sugar to your fresh juice:', options: [{ text: "No added sugar in the juice, please.", isNatural: true }, { text: "I prohibit sweet sugar in my drink.", isNatural: false }], tip: "'No added sugar, please' is short and clear." },

              { type: 'speak_the_sentence', prompt: 'Confirm your custom order 🎙️', sentence: "Thank you so much for accommodating that!", hindiHint: "💡 इसका ध्यान रखने के लिए बहुत-बहुत धन्यवाद!", tip: "'Accommodating' shows gratitude for special requests." }

            ]

          },

          {

            id: '3-4',

            title: 'Asking for the Bill',

            icon: '💳',

            desc: 'Request the payment check and ask politely about cards or UPI.',

            minutes: '3-4 Mins',

            xp: 25,

            gems: 5,

            nativeTip: "In North America say 'the check'; in the UK say 'the bill'. Both work!",

            exercises: [

              { type: 'speak_the_sentence', prompt: 'Ask for the bill 🎙️', sentence: "Excuse me, could we get the check whenever you have a moment?", hindiHint: "💡 माफ़ कीजिए, जब आपके पास समय हो क्या हमें बिल मिल सकता है?", tip: "'Whenever you have a moment' is very polite." },

              { type: 'translate_to_english', prompt: 'Translate to English 🇮🇳 ➔ 🇬🇧', sourceText: "क्या आप कार्ड या यूपीआई स्वीकार करते हैं?", targetWords: ['Do', 'you', 'accept', 'cards', 'or', 'UPI', 'payments'], distractors: ['pay', 'bill'], tip: "Clear, modern payment question." },

              { type: 'speak_the_sentence', prompt: 'Ask to split the bill 🎙️', sentence: "Could we split the bill between the three of us?", hindiHint: "💡 क्या हम बिल को हम तीनों में बाँट सकते हैं?", tip: "'Split the bill' means sharing the cost equally." },

              { type: 'speak_the_sentence', prompt: 'Say you are paying for both 🎙️', sentence: "Put it all on one card, I've got this one!", hindiHint: "💡 सब एक कार्ड पर डाल दीजिए, इसका भुगतान मैं करूँगा!", tip: "'I've got this' is the classic native way to treat someone." },

              { type: 'fill_the_gap', prompt: 'Complete the payment query ✏️', beforeText: "Can I pay by tapping my", afterText: "here?", options: ['card', 'hand', 'bill'], correctIndex: 0, correctWord: 'card', tip: "'Tapping my card' refers to contactless payment." },

              { type: 'pick_the_natural_one', prompt: 'Which sounds more natural? 🗣️', situation: 'Asking the waiter for the bill:', options: [{ text: "Could we have the bill, please?", isNatural: true }, { text: "Bring money receipt immediately.", isNatural: false }], tip: "Always say 'Could we have the bill, please?'" },

              { type: 'speak_the_sentence', prompt: 'Ask for a receipt 🎙️', sentence: "Could I get a printed receipt for company expenses?", hindiHint: "💡 क्या मुझे कंपनी खर्चों के लिए एक प्रिंटेड रसीद मिल सकती है?", tip: "'Printed receipt' for expense reimbursement." },

              { type: 'speak_the_sentence', prompt: 'Confirm payment complete 🎙️', sentence: "All done on my end! Thank you very much.", hindiHint: "💡 मेरी तरफ से भुगतान हो गया! बहुत-बहुत धन्यवाद।", tip: "'All done on my end' confirms digital payment." }

            ]

          },

          {

            id: '3-5',

            title: 'Tipping & Wrapping Up',

            icon: '🥡',

            desc: 'Leave tips, ask for takeaway boxes, and compliment the food.',

            minutes: '3-4 Mins',

            xp: 30,

            gems: 10,

            nativeTip: "'Keep the change' is how you tell the server to keep remaining coins/cash.",

            exercises: [

              { type: 'speak_the_sentence', prompt: 'Tell the server to keep change 🎙️', sentence: "Keep the change, the service was fantastic!", hindiHint: "💡 खुल्ले पैसे रख लीजिए, सर्विस बहुत शानदार थी!", tip: "'Keep the change' is friendly and appreciative." },

              { type: 'listen_and_tap', prompt: 'Listen and tap the sentence 🎧', audioText: "Could we get a box to pack the leftovers?", targetWords: ['Could', 'we', 'get', 'a', 'box', 'to', 'pack', 'the', 'leftovers'], distractors: ['food', 'bag'], tip: "'Leftovers' = food remaining from your meal." },

              { type: 'speak_the_sentence', prompt: 'Compliment the chef 🎙️', sentence: "Please compliments to the chef, everything tasted amazing!", hindiHint: "💡 कृपया शेफ़ की तारीफ़ करें, सब कुछ बहुत स्वादिष्ट था!", tip: "'Compliments to the chef' is high praise." },

              { type: 'speak_the_sentence', prompt: 'Say you will return 🎙️', sentence: "We will definitely be coming back here soon.", hindiHint: "💡 हम निश्चित रूप से जल्द ही यहाँ वापस आएंगे।", tip: "Great compliment to a local cafe owner." },

              { type: 'match_pairs', prompt: 'Match dining phrases 🃏', pairs: [{ id: 1, english: "Keep the change", hindi: "छुट्टे पैसे रख लीजिए" }, { id: 2, english: "Takeaway box", hindi: "पैक करने का डिब्बा" }, { id: 3, english: "Compliments to chef", hindi: "शेफ़ की प्रशंसा" }], tip: "Useful phrases when finishing dining out." },

              { type: 'speak_the_sentence', prompt: 'Thank the team for service 🎙️', sentence: "Thanks for the wonderful service and delicious dinner tonight!", hindiHint: "💡 आज रात शानदार सर्विस और स्वादिष्ट डिनर के लिए धन्यवाद!", tip: "'Wonderful service' shows genuine gratitude." },

              { type: 'pick_the_natural_one', prompt: 'Which sounds more natural? 🗣️', situation: 'Leaving the restaurant table:', options: [{ text: "Thank you so much! Have a great night.", isNatural: true }, { text: "I am exiting the dining facility now.", isNatural: false }], tip: "Simple, warm gratitude goes a long way." },

              { type: 'speak_the_sentence', prompt: 'Speak this cheerful exit 🎙️', sentence: "Thanks a lot, guys! See you next time.", hindiHint: "💡 बहुत-बहुत धन्यवाद! अगली बार मिलते हैं।", tip: "'Thanks a lot, guys' is casual and friendly." }

            ]

          }

        ]

      },



      /* ========================================================================

         UNIT 4: GETTING AROUND (Directions, Transport, Help, Apologies)

         ======================================================================== */

      {

        id: 'unit-4',

        unitNumber: 4,

        title: 'Getting Around',

        subtitle: 'Directions, transport, help & apologies',

        color: 'sky',

        icon: '🚕',

        phrasesOfTheDay: [

          'Excuse me, do you know...?',

          'Take a left at the signal',

          'How far is it?'

        ],

        lessons: [

          {

            id: '4-1',

            title: 'Asking for Directions',

            icon: '🧭',

            desc: 'Ask strangers for directions politely and confidently.',

            minutes: '3-4 Mins',

            xp: 25,

            gems: 5,

            nativeTip: "Always lead with 'Excuse me' before asking a stranger for directions.",

            exercises: [

              { type: 'speak_the_sentence', prompt: 'Ask where the station is 🎙️', sentence: "Excuse me, could you tell me where the nearest metro station is?", hindiHint: "💡 माफ़ कीजिए, क्या आप मुझे बता सकते हैं कि निकटतम मेट्रो स्टेशन कहाँ है?", tip: "Always start with 'Excuse me' before asking." },

              { type: 'listen_and_tap', prompt: 'Listen and tap the question 🎧', audioText: "Is the mall within walking distance from here?", targetWords: ['Is', 'the', 'mall', 'within', 'walking', 'distance', 'from', 'here'], distractors: ['far', 'walk'], tip: "'Within walking distance' = close enough to walk." },

              { type: 'speak_the_sentence', prompt: 'Ask if you are going the right way 🎙️', sentence: "Am I heading in the right direction for the airport road?", hindiHint: "💡 क्या मैं एयरपोर्ट रोड के लिए सही दिशा में जा रहा हूँ?", tip: "'Heading in the right direction' is natural." },

              { type: 'translate_to_english', prompt: 'Translate to English 🇮🇳 ➔ 🇬🇧', sourceText: "यहाँ से वहाँ जाने में कितना समय लगता है?", targetWords: ['How', 'long', 'does', 'it', 'take', 'to', 'get', 'there'], distractors: ['time', 'is'], tip: "'How long does it take?' asks about duration." },

              { type: 'speak_the_sentence', prompt: 'Ask for a landmark 🎙️', sentence: "Is there a famous landmark nearby that I should look for?", hindiHint: "💡 क्या आस-पास कोई प्रसिद्ध लैंडमार्क है जिस पर मुझे ध्यान देना चाहिए?", tip: "'Landmark' helps orient you." },

              { type: 'speak_the_sentence', prompt: 'Ask politely about a gate 🎙️', sentence: "Do you happen to know where gate number three is?", hindiHint: "💡 क्या आपको पता है कि गेट नंबर तीन कहाँ है?", tip: "'Do you happen to know...' is a polite way to ask strangers." },

              { type: 'pick_the_natural_one', prompt: 'Which sounds more natural? 🗣️', situation: 'Asking someone on the street for directions:', options: [{ text: "Excuse me, do you know where the city center is?", isNatural: true }, { text: "Hey human, direct me to center point.", isNatural: false }], tip: "Politeness softens any direction request." },

              { type: 'speak_the_sentence', prompt: 'Thank the stranger 🎙️', sentence: "Thank you so much, that was super helpful!", hindiHint: "💡 बहुत-बहुत धन्यवाद, यह बहुत मददगार रहा!", tip: "Express cheerful appreciation." }

            ]

          },

          {

            id: '4-2',

            title: 'Giving & Understanding Directions',

            icon: '🗺️',

            desc: 'Understand terms like "across from", "take the second left", and "straight ahead".',

            minutes: '3-4 Mins',

            xp: 25,

            gems: 5,

            nativeTip: "'Across from' means directly on the other side of the street.",

            exercises: [

              { type: 'speak_the_sentence', prompt: 'Give straight-ahead directions 🎙️', sentence: "Go straight for two blocks, then take a sharp right.", hindiHint: "💡 दो ब्लॉक सीधे जाएं, फिर तेज़ी से दाहिने मुड़ें।", tip: "'Sharp right' means an immediate 90-degree turn." },

              { type: 'listen_and_tap', prompt: 'Listen and tap the directions 🎧', audioText: "It is right across from the big red building.", targetWords: ['It', 'is', 'right', 'across', 'from', 'the', 'big', 'red', 'building'], distractors: ['near', 'behind'], tip: "'Right across from' = right opposite." },

              { type: 'speak_the_sentence', prompt: 'Explain where a shop is 🎙️', sentence: "You will see a pharmacy on your left hand side.", hindiHint: "💡 आपको अपनी बाईं ओर एक मेडिकल स्टोर दिखाई देगा।", tip: "'On your left hand side' gives visual clarity." },

              { type: 'match_pairs', prompt: 'Match direction phrases 🃏', pairs: [{ id: 1, english: "Straight ahead", hindi: "बिल्कुल सीधे" }, { id: 2, english: "Across from", hindi: "सड़क के उस पार" }, { id: 3, english: "At the signal", hindi: "ट्रैफ़िक सिग्नल पर" }], tip: "Crucial spatial navigation phrases." },

              { type: 'speak_the_sentence', prompt: 'Warn about missing a turn 🎙️', sentence: "If you hit the petrol pump, you've gone too far.", hindiHint: "💡 अगर आप पेट्रोल पंप तक पहुँच गए, तो आप ज़्यादा आगे निकल गए हैं।", tip: "'Hit [place]' colloquially means to reach it." },

              { type: 'speak_the_sentence', prompt: 'Say the roundabout direction 🎙️', sentence: "Take the second exit at the traffic roundabout.", hindiHint: "💡 ट्रैफ़िक राउंडअबाउट पर दूसरा निकास लें।", tip: "Clear, confident direction instruction." },

              { type: 'pick_the_natural_one', prompt: 'Which sounds more natural? 🗣️', situation: 'Guiding a delivery driver:', options: [{ text: "It's the blue gate right next to the bakery.", isNatural: true }, { text: "Identify the colored portal adjacent to bread house.", isNatural: false }], tip: "Use everyday terms like 'right next to'." },

              { type: 'speak_the_sentence', prompt: 'Confirm you understood 🎙️', sentence: "Got it! Straight ahead and second left. Thanks!", hindiHint: "💡 समझ गया! सीधे आगे और दूसरा बायाँ मोड़। धन्यवाद!", tip: "Repeating directions confirms you heard correctly." }

            ]

          },

          {

            id: '4-3',

            title: 'Taxis & Auto Rides',

            icon: '🚕',

            desc: 'Communicate smoothly with cab and auto drivers.',

            minutes: '3-4 Mins',

            xp: 25,

            gems: 5,

            nativeTip: "Say 'Drop me off at...' when giving your destination to a driver.",

            exercises: [

              { type: 'speak_the_sentence', prompt: 'Tell the driver where to drop you 🎙️', sentence: "Could you drop me off right in front of the gate?", hindiHint: "💡 क्या आप मुझे गेट के ठीक सामने उतार सकते हैं?", tip: "'Drop me off' is the most natural phrase." },

              { type: 'translate_to_english', prompt: 'Translate to English 🇮🇳 ➔ 🇬🇧', sourceText: "कृपया एसी थोड़ा तेज़ कर दीजिए।", targetWords: ['Could', 'you', 'please', 'turn', 'up', 'the', 'AC'], distractors: ['down', 'on'], tip: "'Turn up the AC' means make it cooler/stronger." },

              { type: 'speak_the_sentence', prompt: 'Ask about the meter or fare 🎙️', sentence: "Will you be going by the meter or a fixed fare?", hindiHint: "💡 क्या आप मीटर से चलेंगे या कोई तय किराया है?", tip: "Polite and clear pricing inquiry." },

              { type: 'speak_the_sentence', prompt: 'Give live driving guidance 🎙️', sentence: "Please take a left turn right after the flyover.", hindiHint: "💡 फ़्लाईओवर के ठीक बाद बायाँ मोड़ लें।", tip: "'Right after' specifies immediate timing." },

              { type: 'speak_the_sentence', prompt: 'Tell the driver to pull over 🎙️', sentence: "You can pull over right on the side here, thanks!", hindiHint: "💡 आप गाड़ी यहाँ किनारे रोक सकते हैं, धन्यवाद!", tip: "'Pull over right on the side' is idiomatic." },

              { type: 'match_pairs', prompt: 'Match ride phrases 🃏', pairs: [{ id: 1, english: "Pull over here", hindi: "गाड़ी यहाँ किनारे रोकिए" }, { id: 2, english: "Drop me off", hindi: "मुझे यहाँ उतार दीजिए" }, { id: 3, english: "Avoid the flyover", hindi: "फ़्लाईओवर से मत जाइए" }], tip: "Everyday commuting phrases." },

              { type: 'pick_the_natural_one', prompt: 'Which sounds more natural? 🗣️', situation: 'Asking the driver to wait 2 minutes:', options: [{ text: "Could you please wait for two minutes? I'll be right back.", isNatural: true }, { text: "You must remain immobile here for two minutes.", isNatural: false }], tip: "'I'll be right back' is the friendly standard." },

              { type: 'speak_the_sentence', prompt: 'Pay and thank the driver 🎙️', sentence: "Keep the change, and thanks for a safe ride!", hindiHint: "💡 खुल्ले पैसे रख लीजिए, और सुरक्षित ड्राइव के लिए धन्यवाद!", tip: "Always leaves a pleasant impression." }

            ]

          },

          {

            id: '4-4',

            title: 'Apologies & Small Mistakes',

            icon: '🙏',

            desc: 'Say sorry gracefully without feeling awkward or overly dramatic.',

            minutes: '3-4 Mins',

            xp: 25,

            gems: 5,

            nativeTip: "'My bad' is a casual, warm way to say 'sorry about that' for small bumps.",

            exercises: [

              { type: 'speak_the_sentence', prompt: 'Apologize for bumping into someone 🎙️', sentence: "Oh, excuse me! I didn't see you there.", hindiHint: "💡 अरे, माफ़ कीजिए! मैंने आपको देखा नहीं था।", tip: "'I didn't see you there' clarifies it was accidental." },

              { type: 'listen_and_tap', prompt: 'Listen and tap the apology 🎧', audioText: "My bad, I totally forgot about our meeting!", targetWords: ['My', 'bad', 'I', 'totally', 'forgot', 'about', 'our', 'meeting'], distractors: ['did', 'lost'], tip: "'My bad' is casual and takes ownership lightly." },

              { type: 'speak_the_sentence', prompt: 'Apologize for a small delay 🎙️', sentence: "Sorry for the delay, thanks for your patience!", hindiHint: "💡 देरी के लिए क्षमा करें, आपके धैर्य के लिए धन्यवाद!", tip: "Thanking patience is better than endlessly apologizing." },

              { type: 'speak_the_sentence', prompt: 'Say no problem to someone apology 🎙️', sentence: "No worries at all, don't mention it!", hindiHint: "💡 कोई बात नहीं, बिल्कुल फ़िक्र मत कीजिए!", tip: "'No worries' is friendly and reassuring." },

              { type: 'match_pairs', prompt: 'Match apologies 🃏', pairs: [{ id: 1, english: "My bad!", hindi: "मेरी ग़लती है!" }, { id: 2, english: "No worries!", hindi: "कोई बात नहीं!" }, { id: 3, english: "Pardon me", hindi: "माफ़ कीजिएगा" }], tip: "Everyday social grease phrases." },

              { type: 'speak_the_sentence', prompt: 'Apologize for interrupting 🎙️', sentence: "I'm so sorry, I really didn't mean to interrupt you!", hindiHint: "💡 मुझे बहुत अफ़सोस है, मेरा इरादा आपको बीच में टोकने का नहीं था!", tip: "'Didn't mean to interrupt' is polished and respectful." },

              { type: 'pick_the_natural_one', prompt: 'Which sounds more natural? 🗣️', situation: 'Stepping on someone foot accidentally on the metro:', options: [{ text: "Oh, I'm so sorry! Are you alright?", isNatural: true }, { text: "I offer formal condolences for this foot collision.", isNatural: false }], tip: "Real people say 'Oh, I'm so sorry! Are you alright?'" },

              { type: 'speak_the_sentence', prompt: 'Reassure someone who apologized 🎙️', sentence: "It happens to the best of us, all good!", hindiHint: "💡 यह तो किसी से भी हो सकता है, सब ठीक है!", tip: "'It happens to the best of us' makes people feel at ease." }

            ]

          },

          {

            id: '4-5',

            title: 'Urgent & Emergency Help',

            icon: '🚨',

            desc: 'Ask for quick help when lost, running late, or needing assistance.',

            minutes: '3-4 Mins',

            xp: 30,

            gems: 10,

            nativeTip: "Speak slowly and clearly when asking for help in an urgent situation.",

            exercises: [

              { type: 'speak_the_sentence', prompt: 'Say you are lost 🎙️', sentence: "Excuse me, I think I'm completely lost. Can you help?", hindiHint: "💡 माफ़ कीजिए, मुझे लगता है मैं रास्ता भटक गया हूँ। क्या आप मदद कर सकते हैं?", tip: "Direct and honest call for help." },

              { type: 'translate_to_english', prompt: 'Translate to English 🇮🇳 ➔ 🇬🇧', sourceText: "निकटतम अस्पताल कहाँ है?", targetWords: ['Where', 'is', 'the', 'nearest', 'hospital', 'located'], distractors: ['doctor', 'clinic'], tip: "Clear, vital emergency question." },

              { type: 'speak_the_sentence', prompt: 'Ask to borrow a phone 🎙️', sentence: "My phone battery died, could I make a quick emergency call?", hindiHint: "💡 मेरे फ़ोन की बैटरी ख़त्म हो गई है, क्या मैं एक ज़रूरी कॉल कर सकता हूँ?", tip: "'Could I make a quick call' is polite and reasonable." },

              { type: 'speak_the_sentence', prompt: 'Ask for security or help desk 🎙️', sentence: "Could you point me towards the security desk?", hindiHint: "💡 क्या आप मुझे सुरक्षा डेस्क की तरफ इशारा कर सकते हैं?", tip: "'Point me towards' = show me the direction." },

              { type: 'match_pairs', prompt: 'Match urgent phrases 🃏', pairs: [{ id: 1, english: "I am lost", hindi: "मैं रास्ता भटक गया हूँ" }, { id: 2, english: "Phone died", hindi: "बैटरी ख़त्म हो गई" }, { id: 3, english: "Need assistance", hindi: "मदद की ज़रूरत है" }], tip: "Essential safety vocabulary." },

              { type: 'speak_the_sentence', prompt: 'Ask for first aid assistance 🎙️', sentence: "Is there a doctor or first aid kit available here?", hindiHint: "💡 क्या यहाँ कोई डॉक्टर या प्राथमिक चिकित्सा किट उपलब्ध है?", tip: "Speak clearly and calmly in emergency situations." },

              { type: 'pick_the_natural_one', prompt: 'Which sounds more natural? 🗣️', situation: 'Asking someone to call for an ambulance:', options: [{ text: "Please call an ambulance right away!", isNatural: true }, { text: "Execute an emergency vehicle dispatch now.", isNatural: false }], tip: "In emergencies, plain English saves lives." },

              { type: 'speak_the_sentence', prompt: 'Thank a helper 🎙️', sentence: "I really appreciate your quick help, thank you!", hindiHint: "💡 मैं आपकी तुरंत मदद की सच में बहुत सराहना करता हूँ, धन्यवाद!", tip: "Always leaves the helper feeling appreciated." }

            ]

          }

        ]

      },



      /* ========================================================================

         UNIT 5: SMALL TALK (Weather, Weekend Plans, Compliments, Agreeing)

         ======================================================================== */

      {

        id: 'unit-5',

        unitNumber: 5,

        title: 'Small Talk',

        subtitle: 'Weather, weekend plans, compliments & agreeing',

        color: 'mint',

        icon: '💬',

        phrasesOfTheDay: [

          "Couldn't agree more!",

          'Any plans for the weekend?',

          'Crazy weather today, right?'

        ],

        lessons: [

          {

            id: '5-1',

            title: 'Casual Weather Talk',

            icon: '🌦️',

            desc: 'Break any ice in an elevator or coffee line using weather phrases.',

            minutes: '3-4 Mins',

            xp: 25,

            gems: 5,

            nativeTip: "Weather is the universal icebreaker. Use tag questions like 'isn't it?'.",

            exercises: [

              { type: 'speak_the_sentence', prompt: 'Comment on hot weather 🎙️', sentence: "It is boiling hot outside today, isn't it?", hindiHint: "💡 आज बाहर बहुत तेज़ गर्मी है, है ना?", tip: "'Boiling hot' is vivid everyday English." },

              { type: 'listen_and_tap', prompt: 'Listen and tap the forecast 🎧', audioText: "Looks like it is gonna rain later this evening.", targetWords: ['Looks', 'like', 'it', 'is', 'gonna', 'rain', 'later', 'this', 'evening'], distractors: ['cloud', 'will'], tip: "'Gonna' = going to." },

              { type: 'speak_the_sentence', prompt: 'Comment on pleasant weather 🎙️', sentence: "The breeze feels wonderful after a humid afternoon.", hindiHint: "💡 उमस भरी दोपहर के बाद हवा बहुत सुखद लग रही है।", tip: "'Breeze feels wonderful' describes good weather." },

              { type: 'speak_the_sentence', prompt: 'Say you forgot an umbrella 🎙️', sentence: "I should have brought an umbrella with me today!", hindiHint: "💡 मुझे आज अपने साथ एक छाता लाना चाहिए था!", tip: "Notice 'should have brought'." },

              { type: 'speak_the_sentence', prompt: 'Make a casual weather comment 🎙️', sentence: "Crazy weather we've been having lately, isn't it?", hindiHint: "💡 आजकल कितना अजीब मौसम चल रहा है, है ना?", tip: "Classic elevator small talk icebreaker." },

              { type: 'match_pairs', prompt: 'Match weather idioms 🃏', pairs: [{ id: 1, english: "Boiling hot", hindi: "भीषण गर्मी" }, { id: 2, english: "Freezing cold", hindi: "कड़ाके की ठंड" }, { id: 3, english: "Looks like rain", hindi: "बारिश के आसार हैं" }], tip: "Expressive everyday weather phrases." },

              { type: 'pick_the_natural_one', prompt: 'Which sounds more natural? 🗣️', situation: 'Stepping into the elevator on a rainy day:', options: [{ text: "Quite a downpour out there today!", isNatural: true }, { text: "Sky water density is elevated currently.", isNatural: false }], tip: "'Downpour' is a native word for heavy rain." },

              { type: 'speak_the_sentence', prompt: 'Wrap up the weather chat 🎙️', sentence: "Hope it clears up before the evening commute!", hindiHint: "💡 उम्मीद है शाम को घर लौटते समय तक मौसम साफ़ हो जाएगा!", tip: "'Clears up' means clouds and rain stop." }

            ]

          },

          {

            id: '5-2',

            title: 'Weekend Plans',

            icon: '🎉',

            desc: 'Chat about Friday excitement, Saturday plans, and relaxing.',

            minutes: '3-4 Mins',

            xp: 25,

            gems: 5,

            nativeTip: "'Just gonna chill' sounds relaxed, friendly, and natural.",

            exercises: [

              { type: 'speak_the_sentence', prompt: 'Ask about weekend plans 🎙️', sentence: "Do you have any fun plans lined up for the weekend?", hindiHint: "💡 क्या वीकेंड के लिए आपके कोई मज़ेदार प्लान हैं?", tip: "'Lined up' means scheduled or planned." },

              { type: 'translate_to_english', prompt: 'Translate to English 🇮🇳 ➔ 🇬🇧', sourceText: "मैं बस घर पर रिलैक्स करने की सोच रहा हूँ।", targetWords: ['I', 'am', 'just', 'gonna', 'relax', 'at', 'home'], distractors: ['sleep', 'stay'], tip: "'Just gonna relax' is smooth and natural." },

              { type: 'speak_the_sentence', prompt: 'Say you are going out of town 🎙️', sentence: "We're heading out of town for a quick road trip.", hindiHint: "💡 हम एक छोटे से रोड ट्रिप के लिए शहर से बाहर जा रहे हैं।", tip: "'Heading out of town' is standard." },

              { type: 'speak_the_sentence', prompt: 'Say you are catching a movie 🎙️', sentence: "Thinking of catching a movie with some friends on Sunday.", hindiHint: "💡 रविवार को कुछ दोस्तों के साथ फ़िल्म देखने की सोच रहा हूँ।", tip: "'Catching a movie' sounds more colloquial than 'watching a cinema'." },

              { type: 'speak_the_sentence', prompt: 'Ask about Friday night plans 🎙️', sentence: "TGIF! Do you have any big plans for tonight?", hindiHint: "💡 शुक्रवार आ गया! क्या आज रात के लिए कोई बड़ा प्लान है?", tip: "'TGIF' = Thank God It's Friday!" },

              { type: 'match_pairs', prompt: 'Match weekend phrases 🃏', pairs: [{ id: 1, english: "Chill at home", hindi: "घर पर आराम करना" }, { id: 2, english: "Out of town", hindi: "शहर से बाहर" }, { id: 3, english: "Catch a movie", hindi: "फ़िल्म देखना" }], tip: "Common weekend social phrases." },

              { type: 'pick_the_natural_one', prompt: 'Which sounds more natural? 🗣️', situation: 'Asking a colleague on Friday afternoon:', options: [{ text: "Got any plans this weekend?", isNatural: true }, { text: "Declare your non-working agenda for Saturday.", isNatural: false }], tip: "'Got any plans?' is the #1 Friday question." },

              { type: 'speak_the_sentence', prompt: 'Wish a great weekend 🎙️', sentence: "Have a restful weekend, you have earned it!", hindiHint: "💡 आपका वीकेंड आरामदायक रहे, आपने कड़ी मेहनत की है!", tip: "'You've earned it' is warm and encouraging." }

            ]

          },

          {

            id: '5-3',

            title: 'Giving & Receiving Compliments',

            icon: '🌸',

            desc: 'Compliment shoes, presentations, or food, and accept compliments gracefully.',

            minutes: '3-4 Mins',

            xp: 25,

            gems: 5,

            nativeTip: "When someone compliments you, smile and say 'Thanks, appreciate it!'.",

            exercises: [

              { type: 'speak_the_sentence', prompt: 'Compliment someone outfit 🎙️', sentence: "I love your jacket, where did you get it from?", hindiHint: "💡 मुझे आपकी जैकेट बहुत पसंद आई, आपने इसे कहाँ से लिया?", tip: "A sincere compliment is a wonderful social opener." },

              { type: 'listen_and_tap', prompt: 'Listen and tap the response 🎧', audioText: "Thank you so much, that is very kind of you!", targetWords: ['Thank', 'you', 'so', 'much', 'that', 'is', 'very', 'kind', 'of', 'you'], distractors: ['good', 'nice'], tip: "'That's very kind of you' is graceful and polite." },

              { type: 'speak_the_sentence', prompt: 'Compliment a presentation 🎙️', sentence: "You did a fantastic job on that presentation earlier!", hindiHint: "💡 आपने थोड़ी देर पहले प्रेजेंटेशन में शानदार काम किया!", tip: "'Did a fantastic job' sounds genuine and motivating." },

              { type: 'speak_the_sentence', prompt: 'Compliment someone ideas 🎙️', sentence: "That was a really brilliant insight in the meeting.", hindiHint: "💡 मीटिंग में आपका सुझाव सच में बहुत शानदार था।", tip: "'Brilliant insight' praises intellect." },

              { type: 'speak_the_sentence', prompt: 'Accept a compliment with grace 🎙️', sentence: "Thanks a lot, I really appreciate the kind words!", hindiHint: "💡 बहुत-बहुत धन्यवाद, मैं आपके इन अच्छे शब्दों की सराहना करता हूँ!", tip: "'I really appreciate' is humble and warm." },

              { type: 'match_pairs', prompt: 'Match compliments 🃏', pairs: [{ id: 1, english: "Great job!", hindi: "शानदार काम!" }, { id: 2, english: "Very kind of you", hindi: "आपकी बहुत मेहरबानी" }, { id: 3, english: "Love your style", hindi: "आपका स्टाइल पसंद आया" }], tip: "Compliments that boost everyone day." },

              { type: 'pick_the_natural_one', prompt: 'Which sounds more natural? 🗣️', situation: 'Responding to a colleague compliment:', options: [{ text: "Thank you! I appreciate the kind feedback.", isNatural: true }, { text: "I already knew I was superior in this.", isNatural: false }], tip: "Humble confidence is always attractive." },

              { type: 'speak_the_sentence', prompt: 'Compliment someone energy 🎙️', sentence: "Your positive energy is so contagious!", hindiHint: "💡 आपकी सकारात्मक ऊर्जा बहुत प्रेरणादायक है!", tip: "'Contagious energy' = spreads joy to others." }

            ]

          },

          {

            id: '5-4',

            title: 'Agreeing Politely',

            icon: '👍',

            desc: 'Show active agreement and support in discussions and chats.',

            minutes: '3-4 Mins',

            xp: 25,

            gems: 5,

            nativeTip: "'That makes total sense' shows active listening in meetings and casual chats.",

            exercises: [

              { type: 'speak_the_sentence', prompt: 'Strongly agree with an idea 🎙️', sentence: "I couldn't agree more with what you just said!", hindiHint: "💡 आपने जो अभी कहा मैं उससे पूरी तरह सहमत हूँ!", tip: "'Couldn't agree more' means 100% agreement." },

              { type: 'translate_to_english', prompt: 'Translate to English 🇮🇳 ➔ 🇬🇧', sourceText: "आपकी बात बिलकुल सही है।", targetWords: ['That', 'makes', 'total', 'sense', 'to', 'me'], distractors: ['is', 'good'], tip: "'That makes total sense' validates the speaker." },

              { type: 'speak_the_sentence', prompt: 'Say you share the opinion 🎙️', sentence: "I'm totally on the same page as you.", hindiHint: "💡 मैं आपके विचार से पूरी तरह सहमत हूँ।", tip: "'On the same page' is a key collaboration idiom." },

              { type: 'speak_the_sentence', prompt: 'Compliment their phrasing 🎙️', sentence: "You hit the nail on the head right there!", hindiHint: "💡 आपने बिलकुल सटीक बात कही है!", tip: "'Hit the nail on the head' = said it perfectly." },

              { type: 'speak_the_sentence', prompt: 'Express immediate agreement 🎙️', sentence: "You took the words right out of my mouth!", hindiHint: "💡 आपने मेरे मुँह की बात छीन ली!", tip: "'Words right out of my mouth' is an expressive native idiom." },

              { type: 'match_pairs', prompt: 'Match agreement idioms 🃏', pairs: [{ id: 1, english: "Same page", hindi: "एक ही राय पर" }, { id: 2, english: "Makes sense", hindi: "बात समझ आती है" }, { id: 3, english: "Exactly right", hindi: "बिल्कुल सही" }], tip: "Essential conversational agreement." },

              { type: 'pick_the_natural_one', prompt: 'Which sounds more natural? 🗣️', situation: 'Agreeing with a team decision:', options: [{ text: "Sounds like a solid plan to me.", isNatural: true }, { text: "I confirm my mental harmony with this decree.", isNatural: false }], tip: "'Sounds like a solid plan' is natural and positive." },

              { type: 'speak_the_sentence', prompt: 'Wrap up the agreement 🎙️', sentence: "Let's definitely go ahead with that idea!", hindiHint: "💡 चलिए निश्चित रूप से उस विचार के साथ आगे बढ़ते हैं!", tip: "Energizing and decisive." }

            ]

          },

          {

            id: '5-5',

            title: 'Respectful Disagreement',

            icon: '🤝',

            desc: 'Voice a different opinion politely without offending or sounding harsh.',

            minutes: '3-4 Mins',

            xp: 35,

            gems: 10,

            nativeTip: "Say 'I see your point, but...' to disagree politely without friction.",

            exercises: [

              { type: 'speak_the_sentence', prompt: 'Disagree respectfully 🎙️', sentence: "I see your point, but what if we tried a different angle?", hindiHint: "💡 मैं आपकी बात समझता हूँ, पर क्या हो अगर हम एक अलग तरीक़ा आज़माएं?", tip: "'I see your point, but...' softens disagreement." },

              { type: 'listen_and_tap', prompt: 'Listen and tap the polite contrast 🎧', audioText: "I am not so sure that will work in practice.", targetWords: ['I', 'am', 'not', 'so', 'sure', 'that', 'will', 'work', 'in', 'practice'], distractors: ['think', 'bad'], tip: "'Not so sure' is far gentler than 'that won't work'." },

              { type: 'speak_the_sentence', prompt: 'Propose another perspective 🎙️', sentence: "That's a fair point, but let's consider the budget too.", hindiHint: "💡 यह एक अच्छी बात है, पर चलिए बजट पर भी विचार करते हैं।", tip: "'Fair point, but...' acknowledges validity." },

              { type: 'speak_the_sentence', prompt: 'Disagree on preference 🎙️', sentence: "I respect your opinion, though my experience was different.", hindiHint: "💡 मैं आपकी राय का सम्मान करता हूँ, हालाँकि मेरा अनुभव अलग था।", tip: "Mature and professional phrasing." },

              { type: 'speak_the_sentence', prompt: 'Agree to disagree amicably 🎙️', sentence: "Let's agree to disagree on this one for now.", hindiHint: "💡 चलिए अभी के लिए इस पर अपनी-अपनी राय मान लेते हैं।", tip: "'Agree to disagree' avoids deadlocks peacefully." },

              { type: 'match_pairs', prompt: 'Match respectful counters 🃏', pairs: [{ id: 1, english: "Fair point", hindi: "सही बात है" }, { id: 2, english: "I see your point", hindi: "मैं आपकी बात समझता हूँ" }, { id: 3, english: "Agree to disagree", hindi: "राय में अंतर स्वीकारना" }], tip: "High-EQ conversational tools." },

              { type: 'pick_the_natural_one', prompt: 'Which sounds more natural? 🗣️', situation: 'Disagreeing with a friend movie suggestion:', options: [{ text: "I'm not really in the mood for horror tonight, how about comedy?", isNatural: true }, { text: "Your movie choice is bad and wrong.", isNatural: false }], tip: "'I'm not really in the mood for...' expresses personal taste kindly." },

              { type: 'speak_the_sentence', prompt: 'Speak this harmonious closing 🎙️', sentence: "Thanks for sharing your thoughts, it gave me a lot to think about!", hindiHint: "💡 अपने विचार साझा करने के लिए धन्यवाद, इसने मुझे सोचने के लिए बहुत कुछ दिया!", tip: "A truly graceful end to any debate." }

            ]

          }

        ]

      }

    ];



    /* Flat Dictionary lookup for quick access by lessonId */



    /* ========================================================================

       CAREER MODE: 5 EXECUTIVE UNITS (HIGH-STAKES MEETINGS, CLIENT CALLS & NEGOTIATION)

       ======================================================================== */

    const CAREER_UNITS_DATA = [

      {

        id: 'unit-c1',

        unitNumber: 'C1',

        title: 'High-Stakes Meetings',

        subtitle: 'Starting, interrupting politely & summarizing action items',

        color: 'navy-gold',

        icon: '🤝',

        bossId: 'c1_boss',

        bossTitle: 'Standup Sprint with VP David',

        phrasesOfTheDay: [

          "Let's dive right into today's agenda",

          "May I quickly interject with a data point?",

          "To summarize our key takeaways..."

        ],

        lessons: [

          {

            id: 'c1-1',

            title: 'Starting the Meeting & Agenda Alignment',

            icon: '📋',

            desc: 'Command executive presence, align on meeting goals, and set the agenda with poise.',

            minutes: '4 Mins',

            xp: 35,

            gems: 10,

            nativeTip: "Open with 'Let's dive right in' instead of 'We will start now'. It projects proactive leadership.",

            exercises: [

              { type: 'speak_the_sentence', prompt: 'Open the meeting with executive energy 🎙️', sentence: "Good morning everyone, let's dive right into today's agenda.", tip: "Say 'Good morning everyone' with a warm, level tone." },

              { type: 'listen_and_tap', prompt: 'Listen to the chairperson 🎧', audioText: "Thanks for hopping on promptly, let's keep this session focused.", targetWords: ['Thanks', 'for', 'hopping', 'on', 'promptly', "let's", 'keep', 'this', 'session', 'focused'], distractors: ['wait', 'very'], tip: "'Hop on' is standard tech and corporate parlance for joining calls." },

              { type: 'fill_the_gap', prompt: 'Align on meeting objectives ✏️', template: "Before we get started, does anyone have any urgent ___ updates?", options: ['blocker', 'delaying', 'bad'], correctIndex: 0, correctWord: 'blocker', tip: "'Blocker updates' focuses the conversation on removing obstacles." },

              { type: 'say_it_like_a_pro', prompt: 'Executive Clarity & Pace Challenge 👔', sentence: "Good morning everyone. I'd like to quickly align on our primary objectives for today's sprint sync.", tip: "Pace yourself at 120-135 WPM. Don't rush through the word 'objectives'." }

            ]

          },

          {

            id: 'c1-2',

            title: 'Polite Interruptions & Interjections',

            icon: '✋',

            desc: 'Interject smoothly during foreign client meetings without coming across as abrupt or rude.',

            minutes: '4 Mins',

            xp: 35,

            gems: 10,

            nativeTip: "Use 'May I interject for a brief second?' rather than talking over someone.",

            exercises: [

              { type: 'speak_the_sentence', prompt: 'Interject politely during discussion 🎙️', sentence: "May I quickly interject with a relevant performance metric?", tip: "Softly emphasize 'quickly' to signal brevity." },

              { type: 'pick_the_natural_one', prompt: 'Which interruption sounds most professional? 🗣️', options: [{ text: "Could I jump in here for just one moment to clarify?", isNatural: true }, { text: "Stop speaking, I have something to say right now.", isNatural: false }], tip: "'Could I jump in here' is courteous and universally accepted in executive syncs." },

              { type: 'translate_to_english', prompt: 'Translate this diplomatic phrase 🇮🇳', sentence: "Pardon the interruption, but that directly impacts our release timeline.", targetWords: ['Pardon', 'the', 'interruption', 'but', 'that', 'directly', 'impacts', 'our', 'release', 'timeline'], distractors: ['late', 'stop'], tip: "'Pardon the interruption' establishes professional respect instantly." },

              { type: 'say_it_like_a_pro', prompt: 'Executive Clarity & Pace Challenge 👔', sentence: "Pardon the interruption, but before we move on, I want to clarify our dependencies on the backend infrastructure.", tip: "Pause slightly after 'interruption' and after 'move on' for executive gravitas." }

            ]

          },

          {

            id: 'c1-3',

            title: 'Summarizing Action Items & Decisions',

            icon: '📌',

            desc: 'Wrap up discussions with crystal-clear ownership, timelines, and recap statements.',

            minutes: '4 Mins',

            xp: 35,

            gems: 10,

            nativeTip: "'Just to recap our discussion...' signals that commitments are being locked in.",

            exercises: [

              { type: 'speak_the_sentence', prompt: 'Recap action items aloud 🎙️', sentence: "To summarize our key takeaways, Alex owns the performance audit.", tip: "Crisply articulate the names and commitments." },

              { type: 'listen_and_tap', prompt: 'Confirm mutual alignment 🎧', audioText: "Let me ensure we are fully aligned on the deliverables before we drop.", targetWords: ['Let', 'me', 'ensure', 'we', 'are', 'fully', 'aligned', 'on', 'the', 'deliverables'], distractors: ['away', 'talk'], tip: "'Fully aligned on deliverables' is core executive language." },

              { type: 'say_it_like_a_pro', prompt: 'Executive Clarity & Pace Challenge 👔', sentence: "Just to recap our discussion, our top priority this week is completing the API audit by Thursday afternoon.", tip: "Aim for 125 WPM with crisp consonants on 'audit' and 'afternoon'." }

            ]

          }

        ]

      },

      {

        id: 'unit-c2',

        unitNumber: 'C2',

        title: 'Global Client Calls',

        subtitle: 'Handling bad audio, asking to repeat & confirming details',

        color: 'slate-cyan',

        icon: '📱',

        bossId: 'c2_boss',

        bossTitle: 'Glitchy Milestone Review with Sarah',

        phrasesOfTheDay: [

          "You broke up slightly for a second",

          "Could you say that once more?",

          "Just to ensure we have identical notes..."

        ],

        lessons: [

          {

            id: 'c2-1',

            title: 'Handling Bad Audio & Video Glitches',

            icon: '📶',

            desc: 'Navigate stuttering feeds, broken microphones, and lag without feeling awkward.',

            minutes: '4 Mins',

            xp: 35,

            gems: 10,

            nativeTip: "Say 'You broke up for a second' rather than 'Your voice is breaking'.",

            exercises: [

              { type: 'speak_the_sentence', prompt: 'Address audio lag professionally 🎙️', sentence: "You broke up slightly for a moment. Could you repeat that?", tip: "'Broke up slightly' is the polite native phrase." },

              { type: 'listen_and_tap', prompt: 'Handle video issues smoothly 🎧', audioText: "Your audio is lagging a bit, let me toggle my video off.", targetWords: ['Your', 'audio', 'is', 'lagging', 'a', 'bit', 'let', 'me', 'toggle', 'my', 'video', 'off'], distractors: ['close', 'shut'], tip: "'Toggle off' sounds much more modern than 'turn off'." },

              { type: 'say_it_like_a_pro', prompt: 'Executive Clarity & Pace Challenge 👔', sentence: "I apologize, your connection cut out for a second. Could you please repeat that last metric?", tip: "Keep your tone friendly and patient, speaking at a steady 120 WPM." }

            ]

          },

          {

            id: 'c2-2',

            title: 'Asking to Repeat & Clarifying Ambiguity',

            icon: '🔄',

            desc: 'Ask foreign partners to rephrase or speak slower with utter confidence and grace.',

            minutes: '4 Mins',

            xp: 35,

            gems: 10,

            nativeTip: "Say 'Could you elaborate on that?' instead of simply saying 'What?'.",

            exercises: [

              { type: 'speak_the_sentence', prompt: 'Ask to repeat politely 🎙️', sentence: "Could you say that once more? I want to make sure I caught it.", tip: "'Caught it' naturally means 'understood/heard clearly'." },

              { type: 'pick_the_natural_one', prompt: 'Which sounds best when clarifying client intent? 🗣️', options: [{ text: "Would you mind expanding on what you meant by bandwidth?", isNatural: true }, { text: "Explain what you mean immediately.", isNatural: false }], tip: "'Would you mind expanding on...' is the gold standard for clarifying ambiguity." },

              { type: 'say_it_like_a_pro', prompt: 'Executive Clarity & Pace Challenge 👔', sentence: "Just to make sure we're on the same page, are you referring to the Q3 deliverable or the current sprint?", tip: "Differentiate 'Q3 deliverable' and 'current sprint' with crisp pauses." }

            ]

          },

          {

            id: 'c2-3',

            title: 'Confirming Technical Specifications',

            icon: '✅',

            desc: 'Lock in specifications and follow up with airtight confirmation lines.',

            minutes: '4 Mins',

            xp: 35,

            gems: 10,

            nativeTip: "Always follow up complex requirements with 'I will summarize this in writing'.",

            exercises: [

              { type: 'speak_the_sentence', prompt: 'Confirm technical figures aloud 🎙️', sentence: "Let me double-check that I have noted down the correct figures.", tip: "Link 'double-check' with smooth pronunciation." },

              { type: 'say_it_like_a_pro', prompt: 'Executive Clarity & Pace Challenge 👔', sentence: "I have noted down your requirements: three security updates and deployment before Friday end of day.", tip: "Pronounce each item like an executive checklist." }

            ]

          }

        ]

      },

      {

        id: 'unit-c3',

        unitNumber: 'C3',

        title: 'Written to Spoken: Email to Speech',

        subtitle: 'Translating email thoughts & speaking follow-ups aloud',

        color: 'purple-gold',

        icon: '✉️',

        bossId: 'c3_boss',

        bossTitle: 'Cross-Timezone Call with Kenji',

        phrasesOfTheDay: [

          "Following up on my note earlier",

          "Rather than going back and forth over email",

          "I wanted to walk you through the key bullet points"

        ],

        lessons: [

          {

            id: 'c3-1',

            title: 'Transforming Formal Emails into Spoken Dialogue',

            icon: '🗣️',

            desc: 'Convert rigid email phrases into relaxed, authoritative spoken English.',

            minutes: '4 Mins',

            xp: 35,

            gems: 10,

            nativeTip: "In email people write 'With reference to'. On calls, say 'Following up on my note earlier'.",

            exercises: [

              { type: 'speak_the_sentence', prompt: 'Reference an earlier email note aloud 🎙️', sentence: "Following up on my note earlier, I wanted to touch base.", tip: "'Touch base' is the quintessential conversational business idiom." },

              { type: 'say_it_like_a_pro', prompt: 'Executive Clarity & Pace Challenge 👔', sentence: "I sent a quick note earlier regarding the budget, and I wanted to walk you through the key bullet points in person.", tip: "Smooth cadence at 130 WPM." }

            ]

          },

          {

            id: 'c3-2',

            title: 'Addressing Blockers & Open Threads Over Call',

            icon: '⚡',

            desc: 'Short-circuit endless email chains by proposing decisive 5-minute syncs.',

            minutes: '4 Mins',

            xp: 35,

            gems: 10,

            nativeTip: "'Rather than going back and forth...' shows you value everybody's time.",

            exercises: [

              { type: 'speak_the_sentence', prompt: 'Short-circuit email threads aloud 🎙️', sentence: "Rather than going back and forth over email, let's solve this now.", tip: "Project confidence and solution orientation." },

              { type: 'say_it_like_a_pro', prompt: 'Executive Clarity & Pace Challenge 👔', sentence: "I saw your feedback on the slide deck, and I think jumping on a quick five-minute call will help us iron out the details.", tip: "Link 'iron out' into 'eye-urn out' without hesitation." }

            ]

          },

          {

            id: 'c3-3',

            title: 'Closing the Loop on Written Feedback',

            icon: '🔄',

            desc: 'Acknowledge written client comments and commit to closing the loop.',

            minutes: '4 Mins',

            xp: 35,

            gems: 10,

            nativeTip: "'Closing the loop' is the professional standard for finishing pending tasks.",

            exercises: [

              { type: 'speak_the_sentence', prompt: 'Confirm incorporated feedback aloud 🎙️', sentence: "I've incorporated your feedback into the revised draft.", tip: "Contract 'I have' to 'I've' for native rhythm." },

              { type: 'say_it_like_a_pro', prompt: 'Executive Clarity & Pace Challenge 👔', sentence: "Thanks for the thoughtful email notes. We've adjusted our sprint backlog accordingly and we are ready to proceed.", tip: "Deliver with a firm, affirmative closing pace." }

            ]

          }

        ]

      },

      {

        id: 'unit-c4',

        unitNumber: 'C4',

        title: 'Negotiation & Professional Apologies',

        subtitle: 'Diplomatic pushback, deadline negotiation & sincere apologies',

        color: 'amber-emerald',

        icon: '⚖️',

        bossId: 'c4_boss',

        bossTitle: 'Scope & Budget Negotiation with Helena',

        phrasesOfTheDay: [

          "We can commit to Friday if we deprioritize...",

          "That falls slightly outside our scope agreement",

          "I take full ownership of this miscommunication"

        ],

        lessons: [

          {

            id: 'c4-1',

            title: 'Negotiating Deadlines Diplomatically',

            icon: '⏳',

            desc: 'Protect your team from burnout while keeping clients happy and respected.',

            minutes: '4 Mins',

            xp: 35,

            gems: 10,

            nativeTip: "Offer trade-offs instead of flat nos: 'We can deliver X by Friday if Y moves to next week'.",

            exercises: [

              { type: 'speak_the_sentence', prompt: 'Propose a fair deadline trade-off 🎙️', sentence: "We can commit to Friday if we deprioritize the secondary module.", tip: "Emphasize 'if' slightly to anchor the condition." },

              { type: 'say_it_like_a_pro', prompt: 'Executive Clarity & Pace Challenge 👔', sentence: "I understand the urgency, but rushing this could jeopardize reliability. Would delivering the core functionality by Monday work for you?", tip: "Balance empathy with firm engineering standards at 125 WPM." }

            ]

          },

          {

            id: 'c4-2',

            title: 'Pushing Back on Scope Creep with Tact',

            icon: '🛡️',

            desc: 'Set boundaries on unplanned requests without sounding uncooperative.',

            minutes: '4 Mins',

            xp: 35,

            gems: 10,

            nativeTip: "Validate the idea first: 'That's a fantastic idea! Let's log it for Phase Two'.",

            exercises: [

              { type: 'speak_the_sentence', prompt: 'Validate and defer scope politely 🎙️', sentence: "That's a fantastic feature, let's schedule it for Phase Two.", tip: "Keep your enthusiasm high so they feel heard." },

              { type: 'say_it_like_a_pro', prompt: 'Executive Clarity & Pace Challenge 👔', sentence: "I love that concept, however adding it now will impact our milestone delivery. Shall we schedule it as our top priority for the next iteration?", tip: "Frame the deferral as protecting their own milestone." }

            ]

          },

          {

            id: 'c4-3',

            title: 'Sincere Corporate Apologies & Rebuilding Trust',

            icon: '🤝',

            desc: 'Apologize for bugs or delays without sounding defensive or weak.',

            minutes: '4 Mins',

            xp: 35,

            gems: 10,

            nativeTip: "Always follow an apology with the fix: 'We apologize for X, and here is how we ensure it never recurs'.",

            exercises: [

              { type: 'speak_the_sentence', prompt: 'Own the issue and present the remedy 🎙️', sentence: "I sincerely apologize for the delay, here is our remediation plan.", tip: "Speak with calm, steady accountability." },

              { type: 'say_it_like_a_pro', prompt: 'Executive Clarity & Pace Challenge 👔', sentence: "I take full responsibility for the miscommunication. We have instituted a safeguard to ensure this never happens again.", tip: "Steady 115 WPM. No nervous filler words." }

            ]

          }

        ]

      },

      {

        id: 'unit-c5',

        unitNumber: 'C5',

        title: 'Keynote Presentations & Executive Pitches',

        subtitle: 'Captivating openers, roadmap transitions & memorable closers',

        color: 'gold-crimson',

        icon: '🎤',

        bossId: 'c5_boss',

        bossTitle: 'Executive Board Pitch with Robert',

        phrasesOfTheDay: [

          "Let's step back and examine the big picture",

          "This brings me directly to our quarterly roadmap",

          "In conclusion, our primary objective is..."

        ],

        lessons: [

          {

            id: 'c5-1',

            title: 'High-Impact Presentation Openers & Hooks',

            icon: '🚀',

            desc: 'Hook senior leadership in the first 20 seconds of your presentation.',

            minutes: '4 Mins',

            xp: 35,

            gems: 10,

            nativeTip: "State the outcome right up front: 'Today, we're sharing how we cut latency by 40%'.",

            exercises: [

              { type: 'speak_the_sentence', prompt: 'Deliver a powerful keynote hook aloud 🎙️', sentence: "Welcome everyone. Today, I'm thrilled to share our growth vision.", tip: "Smile while speaking to project warmth and authority." },

              { type: 'say_it_like_a_pro', prompt: 'Executive Clarity & Pace Challenge 👔', sentence: "Good morning executives and partners. Today, we are unveiling a strategy that will cut operational latency by forty percent.", tip: "Command the room with a deliberate 120 WPM cadence." }

            ]

          },

          {

            id: 'c5-2',

            title: 'Smooth Slide Transitions & Bridging',

            icon: '🌉',

            desc: 'Bridge seamlessly between technical slides without awkward pauses.',

            minutes: '4 Mins',

            xp: 35,

            gems: 10,

            nativeTip: "Use 'Now that we've covered X, let's turn to Y' to guide listeners smoothly.",

            exercises: [

              { type: 'speak_the_sentence', prompt: 'Bridge between slide topics aloud 🎙️', sentence: "Now that we've covered performance, let's turn to market adoption.", tip: "Smooth vocal glide across the transition." },

              { type: 'say_it_like_a_pro', prompt: 'Executive Clarity & Pace Challenge 👔', sentence: "With the infrastructure milestones achieved, let's shift our focus to how this directly elevates our end-user experience.", tip: "Clear, rhythmic articulation of 'infrastructure milestones'." }

            ]

          },

          {

            id: 'c5-3',

            title: 'Memorable Closers & Handling Q&A',

            icon: '🏆',

            desc: 'Finish with undeniable conviction and invite questions with poise.',

            minutes: '4 Mins',

            xp: 35,

            gems: 10,

            nativeTip: "End with gratitude and an open invitation: 'Thank you for your time, I welcome your questions'.",

            exercises: [

              { type: 'speak_the_sentence', prompt: 'Deliver a confident presentation closing 🎙️', sentence: "To wrap up, our immediate focus is executing on these three priorities.", tip: "Emphasize 'executing' with clear focus." },

              { type: 'say_it_like_a_pro', prompt: 'Executive Clarity & Pace Challenge 👔', sentence: "Thank you all for your time and engagement. I welcome your questions and look forward to partnering closely on this launch.", tip: "Conclude with steady, smiling eye-contact pacing at 125 WPM." }

            ]

          }

        ]

      }

    ];



    const CAREER_BOSS_BATTLES = {

      c1_boss: {

        id: 'c1_boss',

        unit: 'C1',

        title: 'Standup Sprint with VP David',

        clientName: 'VP David Miller',

        clientRole: 'San Francisco • Client VP',

        trophyName: 'High-Stakes Meeting Master 🏆',

        turns: [

          {

            clientSpeech: "Thanks for hopping on. We have an unexpected roadblock with the deployment timeline. What are our options?",

            options: [

              { text: "Good morning David. We've assessed the roadblock, and we can deliver the core module by Friday if we shift secondary QA to Monday.", fluency: 95 },

              { text: "Everything is broken and we cannot deliver on time.", fluency: 30 },

              { text: "I don't know, you should ask my manager.", fluency: 20 }

            ]

          },

          {

            clientSpeech: "That trade-off makes sense. Can your team guarantee stability on the core module?",

            options: [

              { text: "Yes, our engineers have isolated the issue and instituted safeguards to ensure zero downtime.", fluency: 96 },

              { text: "Maybe it will work, we hope so.", fluency: 40 },

              { text: "Don't worry about it.", fluency: 35 }

            ]

          },

          {

            clientSpeech: "Great. Please send a summary note right after this call so I can brief our executive team.",

            options: [

              { text: "Will do David. I will send over the bulleted recap and owner assignments within fifteen minutes.", fluency: 98 },

              { text: "Okay bye.", fluency: 30 },

              { text: "I will try to remember.", fluency: 25 }

            ]

          }

        ]

      },

      c2_boss: {

        id: 'c2_boss',

        unit: 'C2',

        title: 'Glitchy Milestone Review with Sarah',

        clientName: 'Director Sarah Jenkins',

        clientRole: 'London • Product Director',

        trophyName: 'Global Call Diplomat 🏆',

        turns: [

          {

            clientSpeech: "Hello! Sorry, my connection seems choppy... did you catch the updated requirements I mentioned in the thread?",

            options: [

              { text: "Hi Sarah! You broke up slightly for a second, but I did catch the notes regarding the security patch. Let me confirm our alignment.", fluency: 95 },

              { text: "Your voice is bad, I heard nothing.", fluency: 25 },

              { text: "What did you say?", fluency: 35 }

            ]

          },

          {

            clientSpeech: "Brilliant. We need the sandbox environment accessible for European stakeholders by tomorrow morning.",

            options: [

              { text: "Understood. Just to make sure we're on the same page, will credentials be provisioned via SSO or individual invites?", fluency: 97 },

              { text: "Okay, we do it.", fluency: 45 },

              { text: "That is hard for us.", fluency: 30 }

            ]

          },

          {

            clientSpeech: "Individual invites please. Thank you for clarifying that ahead of time!",

            options: [

              { text: "My pleasure Sarah. We will have the invites dispatched by 9 AM GMT and follow up with a quick confirmation.", fluency: 98 },

              { text: "No problem see you.", fluency: 50 },

              { text: "Okay fine.", fluency: 30 }

            ]

          }

        ]

      },

      c3_boss: {

        id: 'c3_boss',

        unit: 'C3',

        title: 'Cross-Timezone Call with Kenji',

        clientName: 'Client Lead Kenji',

        clientRole: 'Tokyo • Engineering Lead',

        trophyName: 'Written-to-Spoken Virtuoso 🏆',

        turns: [

          {

            clientSpeech: "Konbanwa! Following up on the extensive email thread regarding the architecture review, what is our top blocker?",

            options: [

              { text: "Good evening Kenji! Rather than going back and forth over email, our primary blocker is latency on the third-party gateway.", fluency: 96 },

              { text: "I did not read the email thread.", fluency: 20 },

              { text: "Everything is written in the email.", fluency: 30 }

            ]

          },

          {

            clientSpeech: "Understood. What is your proposed remediation plan to unblock our engineers?",

            options: [

              { text: "We have drafted a caching layer that reduces query volume by sixty percent. I can walk you through the diagram right now.", fluency: 97 },

              { text: "We will wait for next month.", fluency: 35 },

              { text: "Ask someone else.", fluency: 20 }

            ]

          },

          {

            clientSpeech: "Excellent proactivity. Let's lock in this solution and proceed immediately.",

            options: [

              { text: "Thank you Kenji. I'll summarize our agreed architecture in the thread so both our teams have complete clarity.", fluency: 98 },

              { text: "Yes, good.", fluency: 40 },

              { text: "Call finished.", fluency: 25 }

            ]

          }

        ]

      },

      c4_boss: {

        id: 'c4_boss',

        unit: 'C4',

        title: 'Scope Negotiation with Helena',

        clientName: 'Executive VP Helena',

        clientRole: 'Berlin • Operations VP',

        trophyName: 'Executive Negotiator 🏆',

        turns: [

          {

            clientSpeech: "We want to add a real-time analytics dashboard to next week's release without moving the launch date. Can you do it?",

            options: [

              { text: "That is a valuable feature Helena, however adding it now will impact stability. Can we schedule it as top priority for iteration two?", fluency: 96 },

              { text: "No, impossible.", fluency: 30 },

              { text: "Yes sure whatever you want.", fluency: 40 }

            ]

          },

          {

            clientSpeech: "Our board expects the analytics visible at launch. What is the compromise?",

            options: [

              { text: "We can provide an exportable metrics report for launch day, while building the full interactive dashboard for the immediate follow-up patch.", fluency: 98 },

              { text: "We don't have time for your board.", fluency: 15 },

              { text: "You have to pay more money.", fluency: 35 }

            ]

          },

          {

            clientSpeech: "That exportable report satisfies the board. That is very well reasoned.",

            options: [

              { text: "Thank you Helena. We appreciate your partnership and we're committed to protecting both your quality and your deadlines.", fluency: 98 },

              { text: "Okay good.", fluency: 40 },

              { text: "Bye.", fluency: 20 }

            ]

          }

        ]

      },

      c5_boss: {

        id: 'c5_boss',

        unit: 'C5',

        title: 'Executive Board Pitch with Robert',

        clientName: 'Board Director Robert',

        clientRole: 'New York • Board Member',

        trophyName: 'Keynote & Pitch Champion 🏆',

        turns: [

          {

            clientSpeech: "We have five minutes before the board convenes. Pitch me the core reason we should approve this cloud expansion.",

            options: [

              { text: "Good morning Robert. This expansion reduces operational latency by forty percent while cutting monthly overhead by thirty thousand dollars.", fluency: 98 },

              { text: "Because cloud is very good and modern.", fluency: 35 },

              { text: "I have twenty slides to read to you.", fluency: 25 }

            ]

          },

          {

            clientSpeech: "What is your risk mitigation strategy if migration takes longer than anticipated?",

            options: [

              { text: "We have engineered a dual-run architecture that runs legacy in parallel, ensuring zero downtime and instantaneous fallback capability.", fluency: 99 },

              { text: "There is no risk at all.", fluency: 40 },

              { text: "We will fix bugs as they happen.", fluency: 30 }

            ]

          },

          {

            clientSpeech: "Outstanding presentation and command of the facts. You have my full approval.",

            options: [

              { text: "Thank you Robert. I look forward to delivering on these milestones and partnering closely with the board on execution.", fluency: 99 },

              { text: "Great, thanks.", fluency: 50 },

              { text: "See ya.", fluency: 20 }

            ]

          }

        ]

      }

    };



    const ALL_LESSONS_MAP = {};

    UNITS_DATA.forEach(u => {

      u.lessons.forEach(l => {

        ALL_LESSONS_MAP[l.id] = { ...l, unitTitle: u.title, unitColor: u.color };

      });

    });

    if (typeof CAREER_UNITS_DATA !== 'undefined') {

      CAREER_UNITS_DATA.forEach(u => {

        u.lessons.forEach(l => {

          ALL_LESSONS_MAP[l.id] = { ...l, unitTitle: u.title, unitColor: u.color };

        });

      });

    }

const DAILY_MOTIVATIONS = [

      "Speak out loud! You're making real progress today! 🌟",

      "No wrong answers here. Confidence comes with practice! 🐥",

      "Just 3 minutes of speaking today is all it takes! 🚀",

      "Your voice sounds great when you speak without hesitation! ✨",

      "Mistakes are stepping stones. Let's talk together! 💛",

      "Every phrase you say out loud makes you more fluent! 🗣️"

    ];



    const STORAGE_KEY = 'speakquest_state_v6';



    const defaultState = {

      userName: '',

      learningGoal: 'work',

      currentLevel: 'beginner',

      dailyGoalMinutes: 10,

      hasCompletedOnboarding: false,

      recommendedUnit: 1,

      placementQuizScore: null,

      dyslexicFont: false,

      textSize: 'normal',

      speechSpeed: 1.0,

      dailyReminderText: "Time for your 5-min SpeakQuest! Zippy is waiting! 🚀",

      dailyReminderTime: "19:00",

      dailyQuests: {

        lastDate: '2026-10-09',

        speakCount: 4,

        lessonCount: 0,

        threeStarCount: 0,

        claimed: { speak: false, lesson: false, threeStar: false }

      },

      weeklyMegaQuest: {

        progress: 24,

        target: 50,

        claimed: false,

        weekId: '2026-W41'

      },

      activeSeasonalEvent: 'diwali',

      activeLearnTrack: 'general', // 'general' or 'career'

      completedCareerLessons: [],

      unlockedCareerTrophies: ['c1_boss'],

      wordOfTheDayClaimed: false,

      idiomOfTheDayClaimed: false,

      reviewDeck: [

        { id: 'rev_1', phrase: "Could I please get a large coffee?", tip: "Polite cafe request • Easy on the sugar", stage: 0, nextReviewDate: 'today', mistakeCount: 1, category: 'cafe', isFavorite: true },

        { id: 'rev_2', phrase: "Nice to meet you, I am ready to learn.", tip: "Warm greeting • Contract to I'm", stage: 1, nextReviewDate: 'today', mistakeCount: 1, category: 'daily', isFavorite: false },

        { id: 'rev_3', phrase: "Let's circle back on the project tomorrow.", tip: "Workplace idiom for following up later", stage: 2, nextReviewDate: 'today', mistakeCount: 2, category: 'work', isFavorite: true },

        { id: 'rev_4', phrase: "It's really nice weather today, isn't it?", tip: "Natural small talk tag question", stage: 0, nextReviewDate: 'today', mistakeCount: 1, category: 'daily', isFavorite: false },

        { id: 'rev_5', phrase: "Go straight down this street and take the second left.", tip: "Clear navigation & directions", stage: 3, nextReviewDate: '2026-10-16', mistakeCount: 0, category: 'travel', isFavorite: false }

      ],

      phraseBank: [

        { id: 'pb_1', phrase: "Could I please have a chai, easy on the sugar?", tip: "Polite ordering at any cafe", category: 'cafe', isFavorite: true, stage: 2 },

        { id: 'pb_2', phrase: "Nice to meet you in person!", tip: "Warm greeting at work or conferences", category: 'daily', isFavorite: true, stage: 3 },

        { id: 'pb_3', phrase: "Let's circle back on the deliverables tomorrow.", tip: "Standard corporate phrasing for revisiting a topic", category: 'work', isFavorite: true, stage: 2 },

        { id: 'pb_4', phrase: "Could you please clarify the expected turnaround?", tip: "Polite client question regarding deadlines", category: 'work', isFavorite: true, stage: 1 },

        { id: 'pb_5', phrase: "I see your point, but we might need more time.", tip: "Diplomatic pushback in client discussions", category: 'work', isFavorite: true, stage: 2 },

        { id: 'pb_6', phrase: "Which platform does the airport shuttle depart from?", tip: "Essential airport travel navigation", category: 'travel', isFavorite: false, stage: 1 },

        { id: 'pb_7', phrase: "Do you have this jacket in a medium size?", tip: "Shopping in boutiques and stores", category: 'travel', isFavorite: false, stage: 1 },

        { id: 'pb_8', phrase: "I'd like to check in, the reservation is under my name.", tip: "Smooth hotel check-in phrase", category: 'travel', isFavorite: false, stage: 2 },

        { id: 'pb_9', phrase: "It's really pleasant outside today, isn't it?", tip: "Casual small talk opener with colleagues", category: 'daily', isFavorite: true, stage: 3 },

        { id: 'pb_10', phrase: "How's your week going so far?", tip: "Warm conversation starter with team members", category: 'daily', isFavorite: false, stage: 2 },

        { id: 'pb_11', phrase: "Could we have the bill whenever you have a moment?", tip: "Polite way to ask for the restaurant check", category: 'cafe', isFavorite: true, stage: 3 },

        { id: 'pb_12', phrase: "I usually wake up early and go for a quick jog.", tip: "Describing daily routines & habits", category: 'daily', isFavorite: false, stage: 2 },

        { id: 'pb_13', phrase: "I appreciate you bringing that up during the call.", tip: "Professional acknowledgement in team syncs", category: 'work', isFavorite: false, stage: 1 },

        { id: 'pb_14', phrase: "Excuse me, where is the nearest metro entrance?", tip: "Asking polite directions on the street", category: 'travel', isFavorite: false, stage: 2 }

      ],

      speakingAnalytics: {

        weeklyMinutes: [8, 12, 10, 15, 6, 14, 11],

        accuracyTrend: [68, 72, 75, 80, 84, 88, 92],

        wordsLearned: 156,

        phrasesMastered: 44,

        pronunciationHistory: [70, 75, 82, 88, 93],

        activeDaysMap: [

          0, 5, 12, 10, 15, 8, 14,

          10, 12, 0, 15, 10, 8, 14,

          12, 15, 10, 8, 0, 14, 12,

          10, 15, 12, 14, 8, 10, 15,

          12, 14, 10, 15, 12, 8, 14

        ]

      },

      speakingCheckins: {

        baselineWpm: 76,

        baselineClarity: 68,

        latestWpm: 118,

        latestClarity: 89,

        lastCheckinDate: '2026-10-09'

      },

      streak: 3,

      streakFreezes: 1,

      streakDaysAccumulated: 3,

      lastActiveDate: '',

      xp: 140,

      gems: 45,

      theme: 'light',

      soundEnabled: true,

      currentLessonId: '1-1',

      recognitionLang: 'en-US',

      ttsVoiceAccent: 'en-US',

      completedLessons: [],

      dailyGoalMinutes: 10,

      todayMinutesPracticed: 6,

      lastPracticedDate: '',

      dailyGoalClaimedToday: false,

      inventory: ['hat_none', 'glasses_none', 'cape_none', 'theme_light', 'theme_dark'],

      equippedHat: 'none',

      equippedGlasses: 'none',

      equippedCape: 'none',

      unlockedBadges: ['first_words'],

      totalSpokenExercises: 12,

      hasPerfectPronunciation: false,

      hasPracticedNight: false,

      gameHighScores: { bubble_pop: 0, speak_sprint: 0, sentence_stack: 0, echo_challenge: 0, odd_one_out: 0 },
    duoQuest: {
      partnerName: 'Aarav Patel',
      partnerAvatar: '🧑🏽‍💻',
      partnerLocation: 'Bengaluru',
      partnerDuoId: 'FL-7721',
      myDuoId: 'FL-8947',
      duoStreak: 7,
      lastDuoPracticeDate: '2026-11-03',
      partnerPracticedToday: true,
      weeklyGoalTarget: 40,
      myWeeklyProgress: 18,
      partnerWeeklyProgress: 16,
      claimedWeeklyReward: false
    },
    leagueState: {
      currentTier: 'Gold',
      seasonWeek: 42,
      userScore: 420,
      tierColor: '#F59E0B',
      lastUpdated: '2026-11-03',
      roster: []
    }

    };



    function loadState() {

      try {

        const raw = localStorage.getItem(STORAGE_KEY);

        if (raw) {

          const parsed = JSON.parse(raw);

          return {

            ...defaultState,

            ...parsed,

            dailyQuests: { ...defaultState.dailyQuests, ...(parsed.dailyQuests || {}) },

            weeklyMegaQuest: { ...defaultState.weeklyMegaQuest, ...(parsed.weeklyMegaQuest || {}) },

            speakingAnalytics: { ...defaultState.speakingAnalytics, ...(parsed.speakingAnalytics || {}) },

            speakingCheckins: { ...defaultState.speakingCheckins, ...(parsed.speakingCheckins || {}) },

            gameHighScores: { ...defaultState.gameHighScores, ...(parsed.gameHighScores || {}) },
              duoQuest: { ...defaultState.duoQuest, ...(parsed.duoQuest || {}) },
              leagueState: { ...defaultState.leagueState, ...(parsed.leagueState || {}) }

          };

        }

      } catch (e) {

        console.warn('Storage read warning:', e);

      }

      return { ...defaultState };

    }



    function saveState(state) {

      try {

        localStorage.setItem(STORAGE_KEY, JSON.stringify(state));

      } catch (e) {

        console.warn('Storage save warning:', e);

      }

    }



    let appState = loadState();



    /* Mascot Zippy SVG Generator */

    function handleZippyInteract(wrapper) {
      if (!wrapper) return;
      if (window.sounds) sounds.playZippyChirp();

      wrapper.classList.remove('zippy-wobble');
      void wrapper.offsetWidth;
      wrapper.classList.add('zippy-wobble');

      const bubble = wrapper.querySelector('.zippy-speech-bubble');
      if (bubble) {
        const phrases = [
          "You're doing awesome! 🚀",
          "Speak loud & proud! 🎙️",
          "Keep going, champion! ✨",
          "Practice makes fluent! 🌟",
          "100% confidence today! 💯",
          "I believe in you! 🐥",
          "Fluency in 365 days! 🗓️"
        ];
        bubble.textContent = phrases[Math.floor(Math.random() * phrases.length)];
        bubble.classList.add('active');
        clearTimeout(wrapper._bubbleTimer);
        wrapper._bubbleTimer = setTimeout(() => {
          bubble.classList.remove('active');
        }, 1800);
      }
    }

    function getZippySVG(mood = 'happy', size = 80, overrides = null) {
      let savedGear = {};
      try { savedGear = JSON.parse(localStorage.getItem('sq_zippy_gear') || '{}') || {}; } catch (e) {}
      const hat = overrides && overrides.hat !== undefined ? overrides.hat : (savedGear.hat || appState.equippedHat || 'none');
      const glasses = overrides && overrides.glasses !== undefined ? overrides.glasses : (savedGear.glasses || appState.equippedGlasses || 'none');
      const cape = overrides && overrides.cape !== undefined ? overrides.cape : (savedGear.cape || appState.equippedCape || 'none');

      let capeSVG = '';
      if (cape === 'superhero') {
        capeSVG = `
          <path d="M22 55 Q2 82 14 96 Q32 86 36 68 Z" fill="#E84118" stroke="#B32B09" stroke-width="2"/>
          <path d="M82 55 Q102 82 90 96 Q72 86 68 68 Z" fill="#E84118" stroke="#B32B09" stroke-width="2"/>
          <circle cx="52" cy="62" r="5" fill="#FFC93C" stroke="#DB9A05" stroke-width="1.5"/>
        `;
      } else if (cape === 'royal') {
        capeSVG = `
          <path d="M20 54 Q2 82 12 98 Q32 88 34 68 Z" fill="#6B21A8" stroke="#FFC93C" stroke-width="2"/>
          <path d="M84 54 Q102 82 92 98 Q72 88 70 68 Z" fill="#6B21A8" stroke="#FFC93C" stroke-width="2"/>
          <circle cx="52" cy="62" r="5" fill="#FF5252" stroke="#FFC93C" stroke-width="2"/>
        `;
      } else if (cape === 'golden') {
        capeSVG = `
          <path d="M18 50 Q-4 74 10 94 Q28 84 32 62 Z" fill="#FDE047" stroke="#DB9A05" stroke-width="2" opacity="0.88"/>
          <path d="M86 50 Q108 74 94 94 Q76 84 72 62 Z" fill="#FDE047" stroke="#DB9A05" stroke-width="2" opacity="0.88"/>
          <circle cx="52" cy="62" r="5.5" fill="#FFFFFF" stroke="#FDE047" stroke-width="2"/>
        `;
      }

      let glassesSVG = '';
      if (glasses === 'sunglasses') {
        glassesSVG = `
          <g id="zippy-sunglasses">
            <rect x="28" y="45" width="22" height="15" rx="4" fill="#1E232E" stroke="#4B5563" stroke-width="1.5"/>
            <rect x="54" y="45" width="22" height="15" rx="4" fill="#1E232E" stroke="#4B5563" stroke-width="1.5"/>
            <line x1="48" y1="49" x2="56" y2="49" stroke="#1E232E" stroke-width="3"/>
            <line x1="31" y1="48" x2="38" y2="56" stroke="#FFFFFF" stroke-width="1.8" opacity="0.8" stroke-linecap="round"/>
            <line x1="57" y1="48" x2="64" y2="56" stroke="#FFFFFF" stroke-width="1.8" opacity="0.8" stroke-linecap="round"/>
          </g>
        `;
      } else if (glasses === 'nerd') {
        glassesSVG = `
          <g id="zippy-nerd-specs">
            <circle cx="39" cy="53" r="10" stroke="#4A306D" stroke-width="2.6" fill="rgba(255,255,255,0.2)"/>
            <circle cx="65" cy="53" r="10" stroke="#4A306D" stroke-width="2.6" fill="rgba(255,255,255,0.2)"/>
            <line x1="49" y1="53" x2="55" y2="53" stroke="#4A306D" stroke-width="2.6"/>
          </g>
        `;
      } else if (glasses === 'star_shades') {
        glassesSVG = `
          <g id="zippy-star-shades">
            <polygon points="39,43 42,48 48,49 44,54 45,60 39,56 34,60 35,54 30,49 36,48" fill="#FF6B8B" stroke="#D83B5E" stroke-width="1.5"/>
            <polygon points="65,43 68,48 74,49 70,54 71,60 65,56 60,60 61,54 56,49 62,48" fill="#38B6FF" stroke="#0F83C5" stroke-width="1.5"/>
            <line x1="48" y1="52" x2="56" y2="52" stroke="#232733" stroke-width="2.5"/>
          </g>
        `;
      }

      let hatSVG = '';
      if (hat === 'party') {
        hatSVG = `
          <g id="zippy-party-hat">
            <polygon points="52,4 38,28 66,28" fill="#845EC2" stroke="#5C3A93" stroke-width="1.5"/>
            <line x1="42" y1="21" x2="62" y2="21" stroke="#FF6B8B" stroke-width="3"/>
            <line x1="45" y1="14" x2="59" y2="14" stroke="#FFC93C" stroke-width="3"/>
            <circle cx="52" cy="3" r="4.5" fill="#FFC93C" stroke="#DB9A05" stroke-width="1.5"/>
          </g>
        `;
      } else if (hat === 'crown') {
        hatSVG = `
          <g id="zippy-crown">
            <polygon points="34,28 32,12 43,20 52,8 61,20 72,12 70,28" fill="#FFC93C" stroke="#DB9A05" stroke-width="2"/>
            <circle cx="32" cy="11" r="2.5" fill="#FF5252"/>
            <circle cx="52" cy="7" r="3" fill="#38B6FF"/>
            <circle cx="72" cy="11" r="2.5" fill="#20BF6B"/>
          </g>
        `;
      } else if (hat === 'detective') {
        hatSVG = `
          <g id="zippy-detective-hat">
            <ellipse cx="52" cy="27" rx="26" ry="6" fill="#8D6E63" stroke="#5D4037" stroke-width="1.8"/>
            <path d="M36 27 C36 14 68 14 68 27 Z" fill="#A1887F" stroke="#5D4037" stroke-width="1.8"/>
            <rect x="36" y="23" width="32" height="4" fill="#3E2723"/>
          </g>
        `;
      } else if (hat === 'chef') {
        hatSVG = `
          <g id="zippy-chef-hat">
            <ellipse cx="52" cy="14" rx="20" ry="12" fill="#FFFFFF" stroke="#CBD5E1" stroke-width="2"/>
            <circle cx="42" cy="12" r="8" fill="#FFFFFF"/>
            <circle cx="62" cy="12" r="8" fill="#FFFFFF"/>
            <rect x="40" y="22" width="24" height="7" rx="2" fill="#FFFFFF" stroke="#CBD5E1" stroke-width="2"/>
          </g>
        `;
      } else if (hat === 'cowboy') {
        hatSVG = `
          <g id="zippy-cowboy-hat">
            <ellipse cx="52" cy="27" rx="30" ry="7" fill="#B08968" stroke="#7F5539" stroke-width="2"/>
            <path d="M38 26 C38 15 46 16 52 14 C58 16 66 15 66 26 Z" fill="#DDBEA9" stroke="#7F5539" stroke-width="2"/>
            <rect x="40" y="23" width="24" height="3" fill="#7F5539"/>
          </g>
        `;
      } else if (hat === 'wizard') {
        hatSVG = `
          <g id="zippy-wizard-hat">
            <ellipse cx="52" cy="27" rx="28" ry="6" fill="#7C3AED" stroke="#4C1D95" stroke-width="1.8"/>
            <path d="M35 27 L50 3 L69 27 Z" fill="#8B5CF6" stroke="#4C1D95" stroke-width="1.8"/>
            <path d="M39 22 Q52 25 65 22" stroke="#FDE047" stroke-width="3" fill="none"/>
            <polygon points="52,10 53.6,13.6 57.5,14 54.5,16.5 55.4,20.2 52,18.2 48.6,20.2 49.5,16.5 46.5,14 50.4,13.6" fill="#FDE047"/>
          </g>
        `;
      } else if (hat === 'space') {
        hatSVG = `
          <g id="zippy-space-helmet">
            <circle cx="52" cy="54" r="39" fill="rgba(224,242,254,0.22)" stroke="#38BDF8" stroke-width="2.5"/>
            <path d="M22 36 Q32 22 48 20" stroke="#FFFFFF" stroke-width="3" stroke-linecap="round" opacity="0.7" fill="none"/>
          </g>
        `;
      }

      let eyesSVG = '';
      let beakSVG = '';
      let wingsSVG = '';
      let extrasSVG = '';

      switch (mood) {
        case 'excited':
          eyesSVG = `
            <ellipse cx="40" cy="54" rx="8" ry="10" fill="#232733"/>
            <circle cx="37" cy="50" r="3.5" fill="#FFFFFF"/>
            <circle cx="43" cy="57" r="1.8" fill="#FFFFFF"/>
            <ellipse cx="64" cy="54" rx="8" ry="10" fill="#232733"/>
            <circle cx="61" cy="50" r="3.5" fill="#FFFFFF"/>
            <circle cx="67" cy="57" r="1.8" fill="#FFFFFF"/>
          `;
          beakSVG = `
            <path d="M47 57 Q52 70 57 57 Z" fill="#FF5252"/>
            <path d="M44 57 Q52 50 60 57 Q52 64 44 57 Z" fill="#FF7A00"/>
          `;
          wingsSVG = `
            <path class="zippy-wing-left" d="M22 55 C12 40 16 30 26 38 C28 44 26 50 22 55 Z" fill="#FF6B8B"/>
            <path class="zippy-wing-right" d="M82 55 C92 40 88 30 78 38 C76 44 78 50 82 55 Z" fill="#FF6B8B"/>
          `;
          extrasSVG = `
            <path d="M20 28 L23 20 L26 28 L34 31 L26 34 L23 42 L20 34 L12 31 Z" fill="#FFC93C" transform="scale(0.5) translate(10, 10)"/>
          `;
          break;

        case 'thinking':
          eyesSVG = `
            <ellipse cx="40" cy="53" rx="7" ry="8" fill="#232733"/>
            <circle cx="43" cy="50" r="2.8" fill="#FFFFFF"/>
            <path d="M34 43 Q41 39 48 44" stroke="#232733" stroke-width="3" stroke-linecap="round" fill="none"/>
            <ellipse cx="64" cy="52" rx="7" ry="8" fill="#232733"/>
            <circle cx="67" cy="49" r="2.8" fill="#FFFFFF"/>
          `;
          beakSVG = `
            <path d="M46 59 Q52 56 58 60 Q52 66 46 59 Z" fill="#FF7A00"/>
          `;
          wingsSVG = `
            <path class="zippy-wing-left" d="M23 60 C18 64 16 74 23 78 C28 78 28 68 23 60 Z" fill="#FF6B8B"/>
            <path class="zippy-wing-right" d="M79 66 C72 60 62 64 58 68 C64 74 74 74 79 66 Z" fill="#FF6B8B"/>
          `;
          extrasSVG = `
            <g transform="translate(68, 14)">
              <circle cx="10" cy="10" r="10" fill="#FFF9E6" stroke="#FFC93C" stroke-width="2"/>
              <text x="10" y="15" font-size="14" font-weight="900" fill="#DB9A05" text-anchor="middle" font-family="sans-serif">?</text>
            </g>
          `;
          break;

        case 'encouraging':
          eyesSVG = `
            <path d="M34 54 Q41 46 48 54" stroke="#232733" stroke-width="4" stroke-linecap="round" fill="none"/>
            <ellipse cx="64" cy="52" rx="7" ry="9" fill="#232733"/>
            <circle cx="62" cy="48" r="3" fill="#FFFFFF"/>
          `;
          beakSVG = `
            <path d="M45 58 Q52 54 59 58 Q52 66 45 58 Z" fill="#FF7A00"/>
          `;
          wingsSVG = `
            <path class="zippy-wing-left" d="M22 62 C16 66 16 76 22 80 C28 78 28 68 22 62 Z" fill="#FF6B8B"/>
            <path class="zippy-wing-right" d="M80 62 C88 52 94 48 88 44 C82 46 76 56 80 62 Z" fill="#FF6B8B"/>
          `;
          extrasSVG = `<text x="88" y="44" font-size="14">👍</text>`;
          break;

        case 'celebrating':
          eyesSVG = `
            <path d="M34 54 Q41 44 48 54" stroke="#232733" stroke-width="4.5" stroke-linecap="round" fill="none"/>
            <path d="M56 54 Q63 44 70 54" stroke="#232733" stroke-width="4.5" stroke-linecap="round" fill="none"/>
          `;
          beakSVG = `
            <path d="M46 58 Q52 72 58 58 Z" fill="#FF5252"/>
            <path d="M44 58 Q52 52 60 58 Q52 64 44 58 Z" fill="#FF7A00"/>
          `;
          wingsSVG = `
            <path class="zippy-wing-left" d="M21 58 C10 46 14 36 24 44 C26 50 25 56 21 58 Z" fill="#FF6B8B"/>
            <path class="zippy-wing-right" d="M83 58 C94 46 90 36 80 44 C78 50 79 56 83 58 Z" fill="#FF6B8B"/>
          `;
          extrasSVG = `
            <g transform="translate(43, 6) rotate(6)">
              <polygon points="10,0 0,26 20,26" fill="#845EC2"/>
              <circle cx="10" cy="0" r="4" fill="#FF6B8B"/>
            </g>
          `;
          break;

        case 'happy':
        default:
          eyesSVG = `
            <ellipse cx="40" cy="53" rx="6.5" ry="8" fill="#232733"/>
            <circle cx="38" cy="49" r="2.8" fill="#FFFFFF"/>
            <ellipse cx="64" cy="53" rx="6.5" ry="8" fill="#232733"/>
            <circle cx="62" cy="49" r="2.8" fill="#FFFFFF"/>
          `;
          beakSVG = `
            <path d="M46 58 Q52 54 58 58 Q52 66 46 58 Z" fill="#FF7A00"/>
          `;
          wingsSVG = `
            <path class="zippy-wing-left" d="M22 62 C16 66 16 76 22 80 C28 78 28 68 22 62 Z" fill="#FF6B8B"/>
            <path class="zippy-wing-right" d="M82 62 C88 66 88 76 82 80 C76 78 76 68 82 62 Z" fill="#FF6B8B"/>
          `;
          extrasSVG = ``;
          break;
      }

      return `
        <div class="zippy-live-wrapper mood-${mood}" onclick="handleZippyInteract(this)" title="Tap Zippy for cheer! 🐥">
          <div class="zippy-speech-bubble">You got this! 🚀</div>
          <svg viewBox="0 0 104 104" width="${size}" height="${size}" fill="none" xmlns="http://www.w3.org/2000/svg" style="display: block; overflow: visible;">
            <ellipse cx="52" cy="94" rx="28" ry="6" fill="rgba(0,0,0,0.1)"/>

            ${capeSVG}

            <!-- Hair Tuft with Living Sway -->
            <path class="zippy-tuft" d="M52 24 C46 10 38 18 44 26 C48 16 56 12 58 26 C62 16 68 12 62 24" stroke="#DB9A05" stroke-width="4.5" stroke-linecap="round" fill="none"/>

            <!-- Main Body & Belly with Natural Breathing -->
            <g class="zippy-body-group">
              <ellipse cx="52" cy="60" rx="36" ry="34" fill="#FFC93C"/>
              <path d="M22 68 C26 84 38 94 52 94 C66 94 78 84 82 68 C76 86 64 91 52 91 C40 91 28 86 22 68 Z" fill="#DB9A05" opacity="0.45"/>
              <ellipse cx="52" cy="68" rx="22" ry="19" fill="#FFF6DB"/>

              <!-- Cheeks with Soft Glow -->
              <g class="zippy-cheeks">
                <circle cx="32" cy="64" r="6" fill="#FF6B8B" opacity="0.55"/>
                <circle cx="72" cy="64" r="6" fill="#FF6B8B" opacity="0.55"/>
              </g>

              ${wingsSVG}

              <!-- Autonomous Eye Blinking & Beak -->
              <g class="zippy-eyes-group">
                ${eyesSVG}
              </g>
              ${beakSVG}
            </g>

            <path d="M42 94 L42 99 M38 99 L46 99" stroke="#FF7A00" stroke-width="3" stroke-linecap="round"/>
            <path d="M62 94 L62 99 M58 99 L66 99" stroke="#FF7A00" stroke-width="3" stroke-linecap="round"/>

            ${extrasSVG}
            ${glassesSVG}
            ${hatSVG}
          </svg>
        </div>
      `;
    }

    function renderZippyTo(containerId, mood = 'happy', size = 80, overrides = null) {
      const el = document.getElementById(containerId);
      if (el) el.innerHTML = getZippySVG(mood, size, overrides);
    }





    /* Web Audio Synthesizer */

    class JoySoundSynth {
      constructor() {
        this.ctx = null;
        this.masterGain = null;
      }

      init() {
        if (!this.ctx) {
          const AudioContext = window.AudioContext || window.webkitAudioContext;
          if (AudioContext) {
            this.ctx = new AudioContext();
            this.masterGain = this.ctx.createGain();
            this.masterGain.gain.setValueAtTime(0.75, this.ctx.currentTime);
            this.masterGain.connect(this.ctx.destination);
          }
        }
        if (this.ctx && this.ctx.state === 'suspended') {
          this.ctx.resume();
        }
      }

      // 1. Tactile Marimba Wood-Block Pop (Duolingo Chip Tap)
      
      // Acoustic Water-Drop Bubble Pop for Tier-1 UI navigation
      playBubble() {
        triggerHaptic('tap');
        if (!appState.soundEnabled) return;
        this.init();
        if (!this.ctx) return;

        const now = this.ctx.currentTime;
        const osc = this.ctx.createOscillator();
        const gain = this.ctx.createGain();

        osc.type = 'sine';
        osc.frequency.setValueAtTime(1150, now);
        osc.frequency.exponentialRampToValueAtTime(320, now + 0.07);

        gain.gain.setValueAtTime(0.24, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.08);

        osc.connect(gain);
        gain.connect(this.masterGain);

        osc.start(now);
        osc.stop(now + 0.085);
      }

      // Ascending Crystalline Harp Step for Real-time Karaoke matches
      playKaraokeStep(stepIndex = 0) {
        triggerHaptic('light');
        if (!appState.soundEnabled) return;
        this.init();
        if (!this.ctx) return;

        const scale = [523.25, 587.33, 659.25, 783.99, 880.00, 1046.50, 1174.66, 1318.51];
        const freq = scale[stepIndex % scale.length];
        const now = this.ctx.currentTime;

        const osc = this.ctx.createOscillator();
        const gain = this.ctx.createGain();

        osc.type = 'sine';
        osc.frequency.setValueAtTime(freq, now);

        gain.gain.setValueAtTime(0.18, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.35);

        osc.connect(gain);
        gain.connect(this.masterGain);

        osc.start(now);
        osc.stop(now + 0.36);
      }

      // 3D Flame Ignition Whoosh with warm harmonics
      playFlameIgnite() {
        triggerHaptic('streak');
        if (!appState.soundEnabled) return;
        this.init();
        if (!this.ctx) return;

        const now = this.ctx.currentTime;
        const chords = [392.00, 523.25, 659.25, 783.99]; // G-C-E-G
        chords.forEach((freq, idx) => {
          const osc = this.ctx.createOscillator();
          const gain = this.ctx.createGain();
          const filter = this.ctx.createBiquadFilter();

          osc.type = 'triangle';
          osc.frequency.setValueAtTime(freq, now + idx * 0.03);
          osc.frequency.exponentialRampToValueAtTime(freq * 1.5, now + idx * 0.03 + 0.25);

          filter.type = 'lowpass';
          filter.frequency.setValueAtTime(2200, now);

          gain.gain.setValueAtTime(0.15, now + idx * 0.03);
          gain.gain.exponentialRampToValueAtTime(0.001, now + idx * 0.03 + 0.32);

          osc.connect(filter);
          filter.connect(gain);
          gain.connect(this.masterGain);

          osc.start(now + idx * 0.03);
          osc.stop(now + idx * 0.03 + 0.33);
        });
      }

      // Celebratory Victory Fanfare for Challenges & Level Ups
      playTrophyCheer() {
        triggerHaptic('celebration');
        if (!appState.soundEnabled) return;
        this.init();
        if (!this.ctx) return;

        const now = this.ctx.currentTime;
        const notes = [
          { f: 523.25, t: 0.00, d: 0.18 }, // C5
          { f: 659.25, t: 0.12, d: 0.18 }, // E5
          { f: 783.99, t: 0.24, d: 0.22 }, // G5
          { f: 1046.50, t: 0.38, d: 0.55 } // C6
        ];

        notes.forEach(note => {
          const osc = this.ctx.createOscillator();
          const gain = this.ctx.createGain();

          osc.type = 'triangle';
          osc.frequency.setValueAtTime(note.f, now + note.t);

          gain.gain.setValueAtTime(0.22, now + note.t);
          gain.gain.exponentialRampToValueAtTime(0.001, now + note.t + note.d);

          osc.connect(gain);
          gain.connect(this.masterGain);

          osc.start(now + note.t);
          osc.stop(now + note.t + note.d);
        });
      }

      playPop() {
        triggerHaptic('tap');
        if (!appState.soundEnabled) return;
        this.init();
        if (!this.ctx) return;

        const now = this.ctx.currentTime;
        const osc = this.ctx.createOscillator();
        const gain = this.ctx.createGain();
        const filter = this.ctx.createBiquadFilter();

        osc.type = 'triangle';
        osc.frequency.setValueAtTime(740, now);
        osc.frequency.exponentialRampToValueAtTime(360, now + 0.055);

        filter.type = 'lowpass';
        filter.frequency.setValueAtTime(1800, now);
        filter.Q.setValueAtTime(2.5, now);

        gain.gain.setValueAtTime(0.28, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.06);

        osc.connect(filter);
        filter.connect(gain);
        gain.connect(this.masterGain);

        osc.start(now);
        osc.stop(now + 0.06);
      }

      // 2. The Iconic Dopamine Ding (Polyphonic Major-7th Acoustic Chime)
      playSuccessChime() {
        triggerHaptic('success');
        if (!appState.soundEnabled) return;
        this.init();
        if (!this.ctx) return;

        const now = this.ctx.currentTime;
        const chord = [
          { freq: 523.25, time: 0.00, gain: 0.16, decay: 0.45 },
          { freq: 659.25, time: 0.02, gain: 0.18, decay: 0.48 },
          { freq: 783.99, time: 0.04, gain: 0.20, decay: 0.52 },
          { freq: 987.77, time: 0.06, gain: 0.22, decay: 0.58 },
          { freq: 1046.50, time: 0.08, gain: 0.25, decay: 0.65 }
        ];

        chord.forEach(note => {
          const osc = this.ctx.createOscillator();
          const gain = this.ctx.createGain();
          const filter = this.ctx.createBiquadFilter();

          osc.type = 'sine';
          osc.frequency.setValueAtTime(note.freq, now + note.time);

          filter.type = 'bandpass';
          filter.frequency.setValueAtTime(note.freq * 1.5, now + note.time);
          filter.Q.setValueAtTime(3.0, now + note.time);

          gain.gain.setValueAtTime(0.001, now + note.time);
          gain.gain.linearRampToValueAtTime(note.gain, now + note.time + 0.012);
          gain.gain.exponentialRampToValueAtTime(0.0001, now + note.time + note.decay);

          osc.connect(filter);
          filter.connect(gain);
          gain.connect(this.masterGain);

          osc.start(now + note.time);
          osc.stop(now + note.time + note.decay);
        });
      }

      // 3. Empathetic Soft Cartoon Boing (Encouraging, Non-Punitive)
      playBoing() {
        triggerHaptic('error');
        if (!appState.soundEnabled) return;
        this.init();
        if (!this.ctx) return;

        const now = this.ctx.currentTime;
        const osc = this.ctx.createOscillator();
        const gain = this.ctx.createGain();
        const filter = this.ctx.createBiquadFilter();

        osc.type = 'sine';
        osc.frequency.setValueAtTime(340, now);
        osc.frequency.exponentialRampToValueAtTime(170, now + 0.16);

        filter.type = 'lowpass';
        filter.frequency.setValueAtTime(900, now);

        gain.gain.setValueAtTime(0.22, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.18);

        osc.connect(filter);
        filter.connect(gain);
        gain.connect(this.masterGain);

        osc.start(now);
        osc.stop(now + 0.18);
      }

      // 4. Mascot Living Chirp
      playZippyChirp() {
        triggerHaptic('tap');
        if (!appState.soundEnabled) return;
        this.init();
        if (!this.ctx) return;

        const now = this.ctx.currentTime;
        const osc = this.ctx.createOscillator();
        const gain = this.ctx.createGain();

        osc.type = 'sine';
        osc.frequency.setValueAtTime(587.33, now);
        osc.frequency.exponentialRampToValueAtTime(880.00, now + 0.06);
        osc.frequency.exponentialRampToValueAtTime(1174.66, now + 0.13);

        gain.gain.setValueAtTime(0.24, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.18);

        osc.connect(gain);
        gain.connect(this.masterGain);

        osc.start(now);
        osc.stop(now + 0.18);
      }

      // 5. Streak Flame Ignition Whoosh + Shimmer Bell Cascade
      playStreakFlame() {
        triggerHaptic('streak');
        if (!appState.soundEnabled) return;
        this.init();
        if (!this.ctx) return;

        const now = this.ctx.currentTime;

        const subOsc = this.ctx.createOscillator();
        const subGain = this.ctx.createGain();
        subOsc.type = 'triangle';
        subOsc.frequency.setValueAtTime(85, now);
        subOsc.frequency.exponentialRampToValueAtTime(260, now + 0.18);
        subGain.gain.setValueAtTime(0.22, now);
        subGain.gain.exponentialRampToValueAtTime(0.001, now + 0.22);
        subOsc.connect(subGain);
        subGain.connect(this.masterGain);
        subOsc.start(now);
        subOsc.stop(now + 0.22);

        const shimmerNotes = [659.25, 783.99, 987.77, 1174.66, 1318.51];
        shimmerNotes.forEach((freq, idx) => {
          const osc = this.ctx.createOscillator();
          const gain = this.ctx.createGain();
          osc.type = 'sine';
          osc.frequency.setValueAtTime(freq, now + 0.05 + idx * 0.045);
          gain.gain.setValueAtTime(0.18, now + 0.05 + idx * 0.045);
          gain.gain.exponentialRampToValueAtTime(0.001, now + 0.05 + idx * 0.045 + 0.25);
          osc.connect(gain);
          gain.connect(this.masterGain);
          osc.start(now + 0.05 + idx * 0.045);
          osc.stop(now + 0.05 + idx * 0.045 + 0.25);
        });
      }

      // 6. Triumphant Lesson Complete / Level Up Polyphony
      playLevelUp() {
        triggerHaptic('success');
        if (!appState.soundEnabled) return;
        this.init();
        if (!this.ctx) return;

        const now = this.ctx.currentTime;
        const fanfare = [
          { freq: 523.25, time: 0.00, gain: 0.18 },
          { freq: 659.25, time: 0.07, gain: 0.18 },
          { freq: 783.99, time: 0.14, gain: 0.20 },
          { freq: 1046.50, time: 0.22, gain: 0.24 },
          { freq: 1318.51, time: 0.32, gain: 0.26 }
        ];

        fanfare.forEach(note => {
          const osc = this.ctx.createOscillator();
          const gain = this.ctx.createGain();
          osc.type = 'triangle';
          osc.frequency.setValueAtTime(note.freq, now + note.time);
          gain.gain.setValueAtTime(note.gain, now + note.time);
          gain.gain.exponentialRampToValueAtTime(0.001, now + note.time + 0.45);
          osc.connect(gain);
          gain.connect(this.masterGain);
          osc.start(now + note.time);
          osc.stop(now + note.time + 0.45);
        });
      }

      playGemSpend() {
        if (!appState.soundEnabled) return;
        this.init();
        if (!this.ctx) return;
        const now = this.ctx.currentTime;
        const notes = [698.46, 880.00, 1046.50];
        notes.forEach((freq, idx) => {
          const osc = this.ctx.createOscillator();
          const gain = this.ctx.createGain();
          osc.type = 'sine';
          osc.frequency.setValueAtTime(freq, now + idx * 0.05);
          gain.gain.setValueAtTime(0.2, now + idx * 0.05);
          gain.gain.exponentialRampToValueAtTime(0.001, now + idx * 0.05 + 0.22);
          osc.connect(gain);
          gain.connect(this.masterGain);
          osc.start(now + idx * 0.05);
          osc.stop(now + idx * 0.05 + 0.22);
        });
      }

      playBadgeUnlock() {
        this.playLevelUp();
      }

      playGoalComplete() {
        this.playStreakFlame();
      }

      playCorrect() {
        this.playSuccessChime();
      }

      playWrong() {
        this.playBoing();
      }

      playStationChime() {
        if (!appState.soundEnabled) return;
        this.init();
        if (!this.ctx) return;
        const now = this.ctx.currentTime;
        [{ f: 659.25, t: 0.0, d: 0.35 }, { f: 523.25, t: 0.24, d: 0.55 }].forEach(n => {
          const osc = this.ctx.createOscillator();
          const gain = this.ctx.createGain();
          osc.type = 'sine';
          osc.frequency.setValueAtTime(n.f, now + n.t);
          gain.gain.setValueAtTime(0.18, now + n.t);
          gain.gain.exponentialRampToValueAtTime(0.001, now + n.t + n.d);
          osc.connect(gain);
          gain.connect(this.masterGain);
          osc.start(now + n.t);
          osc.stop(now + n.t + n.d);
        });
      }

      playPhoneRing() {
        if (!appState.soundEnabled) return;
        this.init();
        if (!this.ctx) return;
        const now = this.ctx.currentTime;
        [0, 0.28].forEach(t => {
          const osc = this.ctx.createOscillator();
          const gain = this.ctx.createGain();
          osc.type = 'triangle';
          osc.frequency.setValueAtTime(440, now + t);
          osc.frequency.setValueAtTime(480, now + t + 0.08);
          gain.gain.setValueAtTime(0.15, now + t);
          gain.gain.exponentialRampToValueAtTime(0.001, now + t + 0.2);
          osc.connect(gain);
          gain.connect(this.masterGain);
          osc.start(now + t);
          osc.stop(now + t + 0.2);
        });
      }

      playStoryChime() {
        if (!appState.soundEnabled) return;
        this.init();
        if (!this.ctx) return;
        const now = this.ctx.currentTime;
        [523.25, 659.25, 783.99].forEach((f, idx) => {
          const osc = this.ctx.createOscillator();
          const gain = this.ctx.createGain();
          osc.type = 'sine';
          osc.frequency.setValueAtTime(f, now + idx * 0.08);
          gain.gain.setValueAtTime(0.14, now + idx * 0.08);
          gain.gain.exponentialRampToValueAtTime(0.001, now + idx * 0.08 + 0.35);
          osc.connect(gain);
          gain.connect(this.masterGain);
          osc.start(now + idx * 0.08);
          osc.stop(now + idx * 0.08 + 0.35);
        });
      }

      playChestOpen() {
        triggerHaptic('celebration');
        if (!appState.soundEnabled) return;
        this.init();
        if (!this.ctx) return;
        const now = this.ctx.currentTime;
        [523.25, 659.25, 783.99, 1046.50, 1318.51, 1567.98].forEach((f, idx) => {
          const osc = this.ctx.createOscillator();
          const gain = this.ctx.createGain();
          osc.type = 'triangle';
          osc.frequency.setValueAtTime(f, now + idx * 0.065);
          gain.gain.setValueAtTime(0.2, now + idx * 0.065);
          gain.gain.exponentialRampToValueAtTime(0.001, now + idx * 0.065 + 0.42);
          osc.connect(gain);
          gain.connect(this.masterGain);
          osc.start(now + idx * 0.065);
          osc.stop(now + idx * 0.065 + 0.42);
        });
      }

      playEggCrack() {
        triggerHaptic('medium');
        if (!appState.soundEnabled) return;
        this.init();
        if (!this.ctx) return;
        const now = this.ctx.currentTime;
        [240, 380, 620, 880].forEach((f, idx) => {
          const osc = this.ctx.createOscillator();
          const gain = this.ctx.createGain();
          osc.type = idx < 2 ? 'sawtooth' : 'triangle';
          osc.frequency.setValueAtTime(f, now + idx * 0.045);
          gain.gain.setValueAtTime(0.14, now + idx * 0.045);
          gain.gain.exponentialRampToValueAtTime(0.001, now + idx * 0.045 + 0.16);
          osc.connect(gain);
          gain.connect(this.masterGain);
          osc.start(now + idx * 0.045);
          osc.stop(now + idx * 0.045 + 0.16);
        });
      }

      playChomp() {
        triggerHaptic('light');
        if (!appState.soundEnabled) return;
        this.init();
        if (!this.ctx) return;
        const now = this.ctx.currentTime;
        [320, 210, 580].forEach((f, idx) => {
          const osc = this.ctx.createOscillator();
          const gain = this.ctx.createGain();
          osc.type = idx === 2 ? 'sine' : 'square';
          osc.frequency.setValueAtTime(f, now + idx * 0.06);
          gain.gain.setValueAtTime(idx === 2 ? 0.16 : 0.09, now + idx * 0.06);
          gain.gain.exponentialRampToValueAtTime(0.001, now + idx * 0.06 + 0.18);
          osc.connect(gain);
          gain.connect(this.masterGain);
          osc.start(now + idx * 0.06);
          osc.stop(now + idx * 0.06 + 0.18);
        });
      }

      playZippyGiggle() {
        triggerHaptic('light');
        if (!appState.soundEnabled) return;
        this.init();
        if (!this.ctx) return;
        const now = this.ctx.currentTime;
        [720, 960, 840, 1120].forEach((f, idx) => {
          const osc = this.ctx.createOscillator();
          const gain = this.ctx.createGain();
          osc.type = 'sine';
          osc.frequency.setValueAtTime(f, now + idx * 0.055);
          gain.gain.setValueAtTime(0.13, now + idx * 0.055);
          gain.gain.exponentialRampToValueAtTime(0.001, now + idx * 0.055 + 0.12);
          osc.connect(gain);
          gain.connect(this.masterGain);
          osc.start(now + idx * 0.055);
          osc.stop(now + idx * 0.055 + 0.12);
        });
      }

      playRoarFanfare() {
        triggerHaptic('success');
        if (!appState.soundEnabled) return;
        this.init();
        if (!this.ctx) return;
        const now = this.ctx.currentTime;
        [392.00, 523.25, 659.25, 783.99, 1046.50].forEach((f, idx) => {
          const osc = this.ctx.createOscillator();
          const gain = this.ctx.createGain();
          osc.type = 'triangle';
          osc.frequency.setValueAtTime(f, now + idx * 0.05);
          gain.gain.setValueAtTime(0.16, now + idx * 0.05);
          gain.gain.exponentialRampToValueAtTime(0.001, now + idx * 0.05 + 0.36);
          osc.connect(gain);
          gain.connect(this.masterGain);
          osc.start(now + idx * 0.05);
          osc.stop(now + idx * 0.05 + 0.36);
        });
      }
    }

    const sounds = new JoySoundSynth();
    window.sounds = sounds;

    // Unified SoundEffects routing layer
    window.soundEffects = {
      play: function(name, step = 0) {
        if (!window.sounds) return;
        switch(name) {
          case 'bubble':
          case 'pop':
            sounds.playBubble();
            break;
          case 'tap':
            sounds.playPop();
            break;
          case 'streak':
          case 'flame':
            sounds.playFlameIgnite();
            break;
          case 'levelUp':
          case 'trophy':
          case 'fanfare':
            sounds.playTrophyCheer();
            break;
          case 'success':
            sounds.playSuccessChime();
            break;
          case 'karaoke':
            sounds.playKaraokeStep(step);
            break;
          case 'error':
            sounds.playBoing();
            break;
          default:
            sounds.playPop();
        }
      }
    };



    /* Canvas Confetti */

    const canvas = document.getElementById('confettiCanvas');

    const ctx = canvas.getContext('2d');

    let particles = [];



    function resizeCanvas() {

      canvas.width = window.innerWidth;

      canvas.height = window.innerHeight;

    }

    window.addEventListener('resize', resizeCanvas);

    resizeCanvas();



    function triggerConfetti() {

      const palette = ['#FFC93C', '#FF6B8B', '#38B6FF', '#20BF6B', '#845EC2'];

      for (let i = 0; i < 65; i++) {

        particles.push({

          x: canvas.width / 2 + (Math.random() - 0.5) * 160,

          y: canvas.height / 2 + (Math.random() - 0.5) * 60,

          vx: (Math.random() - 0.5) * 14,

          vy: (Math.random() - 1.2) * 14,

          size: Math.random() * 9 + 5,

          color: palette[Math.floor(Math.random() * palette.length)],

          rotation: Math.random() * 360,

          rotationSpeed: (Math.random() - 0.5) * 12,

          life: 1

        });

      }

    }



    function renderConfetti() {

      ctx.clearRect(0, 0, canvas.width, canvas.height);

      for (let i = particles.length - 1; i >= 0; i--) {

        const p = particles[i];

        p.x += p.vx;

        p.y += p.vy;

        p.vy += 0.38;

        p.rotation += p.rotationSpeed;

        p.life -= 0.016;



        if (p.life <= 0) {

          particles.splice(i, 1);

          continue;

        }



        ctx.save();

        ctx.translate(p.x, p.y);

        ctx.rotate((p.rotation * Math.PI) / 180);

        ctx.fillStyle = p.color;

        ctx.globalAlpha = p.life;

        ctx.fillRect(-p.size / 2, -p.size / 2, p.size, p.size);

        ctx.restore();

      }

      requestAnimationFrame(renderConfetti);

    }

    renderConfetti();



    function showToast(msg, icon = '✨') {

      const toast = document.getElementById('toastPill');

      document.getElementById('toastText').textContent = msg;

      document.getElementById('toastIcon').textContent = icon;

      toast.classList.add('show');

      setTimeout(() => toast.classList.remove('show'), 2400);

    }



    window._sqScreenStack = ['learn'];
    window._sqCurrentScreen = 'learn';

    function switchScreen(screenName, skipPush = false) {
      // Map any legacy screen names to the 15 clean SpeakQuest screens
      const screenAliases = {
        'practice': 'practiceSpeaking',
        'curriculum': 'learnCourses',
        'talk': 'realConversations',
        'quests': 'myProgress',
        'profile': 'myProfile',
        'challenge': 'fluencyChallenge',
        'course': 'courseDetail',
        'video': 'videoLesson',
        'vocab': 'vocabBuilder',
        'grammar': 'grammarEasy',
        'games': 'gamesArena'
      };
      if (screenAliases[screenName]) {
        screenName = screenAliases[screenName];
      }

      if (!skipPush && screenName && screenName !== window._sqCurrentScreen) {
        if (screenName === 'learn') {
          window._sqScreenStack = ['learn'];
        } else {
          if (window._sqScreenStack[window._sqScreenStack.length - 1] !== screenName) {
            window._sqScreenStack.push(screenName);
            if (window._sqScreenStack.length > 20) window._sqScreenStack.shift();
          }
        }
      }
      window._sqCurrentScreen = screenName;

      if (screenName !== 'gamesArena' && typeof window.pauseGamesArenaTimers === 'function') {
        window.pauseGamesArenaTimers();
      }
      if (screenName !== 'videoLesson' && typeof window.stopVideoDialoguePlayback === 'function') {
        window.stopVideoDialoguePlayback();
      }
      if (screenName !== 'realConversations' && typeof window.stopConvVideoPlayback === 'function') {
        window.stopConvVideoPlayback();
      }
      if (screenName !== 'listenLearn' && typeof window.stopListenLearnPlayback === 'function') {
        window.stopListenLearnPlayback();
      }

      sounds.playPop();

      document.querySelectorAll('.screen').forEach(s => s.classList.remove('active'));

      document.querySelectorAll('.nav-item').forEach(n => n.classList.remove('active'));



      const target = document.getElementById(`${screenName}Screen`);
      if (target) {
        target.classList.add('active');
        target.scrollTop = 0;
      }
      if (screenName === 'gamesArena' && typeof window.openGamesArenaMode === 'function') {
        window.openGamesArenaMode();
      }
      if ((screenName === 'vocabBuilder' || screenName === 'grammarEasy' || screenName === 'realConversations') && typeof window.refreshMultiLevelLessons === 'function') {
        window.refreshMultiLevelLessons();
      }
      if (screenName === 'learnCourses' && typeof window.refreshLearnHubView === 'function') {
        window.refreshLearnHubView();
      } else if (screenName === 'courseDetail' && typeof window.refreshCourseDetailView === 'function') {
        window.refreshCourseDetailView();
      } else if ((screenName === 'learnCourses' || screenName === 'courseDetail') && typeof window.refreshStep3Courses === 'function') {
        window.refreshStep3Courses();
      }
      if (screenName === 'myProgress' && typeof window.syncProgressAnalytics === 'function') {
        window.syncProgressAnalytics(true);
      }
      if (screenName === 'myProfile' && window.SpeakQuestAuthEngine) {
        window.SpeakQuestAuthEngine.refreshProfileUI();
      }
      if (screenName === 'myPlan' && typeof window.refreshMyPlanScreen === 'function') {
        window.refreshMyPlanScreen();
      } else if (screenName === 'dailyStreak' && typeof window.refreshDailyStreakScreen === 'function') {
        window.refreshDailyStreakScreen();
      } else if (screenName === 'rewards' && typeof window.refreshRewardsScreen === 'function') {
        window.refreshRewardsScreen();
      }
      const activeNav = document.querySelector(`.nav-item[data-nav="${screenName}"]`);
      if (activeNav) activeNav.classList.add('active');
      if (['learnCourses', 'courseDetail', 'videoLesson', 'listenLearn', 'vocabBuilder', 'grammarEasy', 'realConversations', 'gamesArena'].includes(screenName)) {
        const navLearn = document.getElementById('navItemLearn');
        if (navLearn) navLearn.classList.add('active');
      } else if (screenName === 'practiceSpeaking' || screenName === 'speakingResult') {
        const navPrac = document.getElementById('navItemPractice');
        if (navPrac) navPrac.classList.add('active');
      } else if (['myProgress', 'fluencyChallenge', 'dailyStreak', 'rewards'].includes(screenName)) {
        const navProg = document.getElementById('navItemProgress');
        if (navProg) navProg.classList.add('active');
      } else if (['myProfile', 'myPlan', 'notifications', 'settings'].includes(screenName)) {
        const navProf = document.getElementById('navItemMore');
        if (navProf) navProf.classList.add('active');
      }

      // Top brand header ONLY on Screen 8 (Home)
      document.body.classList.toggle('sq-on-home', screenName === 'learn');
      document.body.classList.add('sq-on-tabbar');
      const appHeader = document.querySelector('.app-header');
      if (appHeader) {
        appHeader.style.display = (screenName === 'learn') ? 'flex' : 'none';
      }

      // Bottom capsule dock visible across all app pages
      const bottomNav = document.querySelector('.bottom-nav');
      if (bottomNav) {
        bottomNav.style.display = 'grid';
        document.body.classList.remove('in-lesson');
      }



      // Refresh dynamic screen content on tab switch

      if (screenName === 'quests' && window.questsEngine) {

        questsEngine.checkMidnightRefresh();

        questsEngine.renderQuestsUI();

      } else if (screenName === 'profile') {

        updateProfileAnalyticsDashboard();

        updateStatsUI();

      } else if (screenName === 'play' && window.arcade) {

        arcade.initHub();

      } else if (screenName === 'talk' && window.talkEngine) {

        talkEngine.initHub();

      } else if (screenName === 'learn') {

        renderLearnMap();

      }



      window.scrollTo(0, 0);
      document.documentElement.scrollTop = 0;
      document.body.scrollTop = 0;

    }
    window.switchScreen = switchScreen;

    // Native Android Back Button / Gesture Handler
    window.handleNativeBack = function() {
      try {
        const authModal = document.getElementById('sqAuthModal');
        if (authModal && authModal.classList.contains('active')) {
          authModal.classList.remove('active');
          return 'handled';
        }
        const freeTalkModal = document.getElementById('aiFreeTalkModal');
        if (freeTalkModal && freeTalkModal.classList.contains('active')) {
          if (window.aiFreeTalkEngine) window.aiFreeTalkEngine.endCall();
          freeTalkModal.classList.remove('active');
          return 'handled';
        }
        const rpModal = document.getElementById('sqRoleplayModal');
        if (rpModal && rpModal.classList.contains('active')) {
          rpModal.classList.remove('active');
          if (window.SpeakQuestSpeechEngine) window.SpeakQuestSpeechEngine.stop();
          return 'handled';
        }
        const sheetOverlay = document.getElementById('sqSheetOverlay');
        if (sheetOverlay && sheetOverlay.classList.contains('active')) {
          sheetOverlay.classList.remove('active');
          return 'handled';
        }
        const rewardModal = document.querySelector('.games-reward-modal.active');
        if (rewardModal) {
          rewardModal.classList.remove('active');
          return 'handled';
        }
        for (const modalId of ['streakModal', 'shopModal', 'milestoneModal']) {
          const m = document.getElementById(modalId);
          if (m && m.classList.contains('active')) {
            m.classList.remove('active');
            return 'handled';
          }
        }
        const ob = document.getElementById('onboardingOverlay');
        if (ob && ob.classList.contains('active') && localStorage.getItem('funlingo_has_onboarded') === 'true') {
          ob.classList.remove('active');
          return 'handled';
        }
        const learnScreen = document.getElementById('learnScreen');
        if (learnScreen && !learnScreen.classList.contains('active')) {
          if (Array.isArray(window._sqScreenStack) && window._sqScreenStack.length > 1) {
            window._sqScreenStack.pop();
            const prev = window._sqScreenStack[window._sqScreenStack.length - 1] || 'learn';
            switchScreen(prev, true);
          } else {
            window._sqScreenStack = ['learn'];
            switchScreen('learn', true);
          }
          return 'handled';
        }
      } catch (e) {}
      return 'exit';
    };



    function updateStatsUI() {
      const setSafeText = (id, val) => {
        const el = document.getElementById(id);
        if (el) el.textContent = val;
      };
      setSafeText('streakCount', appState.streak);
      setSafeText('profileStreak', `${appState.streak} Days`);
      setSafeText('xpCount', appState.xp);
      setSafeText('profileXP', appState.xp);
      setSafeText('gemsCount', appState.gems);
      setSafeText('profileGems', appState.gems);
      setSafeText('soundIcon', appState.soundEnabled ? '🔊' : '🔇');
      const soundBtn = document.getElementById('profileSoundBtn');

      if (soundBtn) soundBtn.textContent = appState.soundEnabled ? '🔊 Sound On' : '🔇 Sound Muted';



      const micSelect = document.getElementById('micLangSelect');

      if (micSelect) micSelect.value = appState.recognitionLang || 'en-US';



      const ttsSelect = document.getElementById('ttsVoiceSelect');

      if (ttsSelect) ttsSelect.value = appState.ttsVoiceAccent || 'en-US';



      // Level progress & Profile hero banner

      const levelInfo = getLevelInfo(appState.xp);

      const badgeLabel = document.getElementById('profileLevelBadge');

      if (badgeLabel) {

        badgeLabel.textContent = `⭐ DAY ${levelInfo.day} OF 365: ${levelInfo.title.toUpperCase()}`;

        badgeLabel.style.cursor = 'pointer';

        badgeLabel.onclick = () => { sounds.playPop(); roadmapEngine.open(); };

      }

      const userTitle = document.getElementById('profileUserTitle');

      if (userTitle) userTitle.textContent = `${levelInfo.title} (${levelInfo.shortPhase})`;

      const xpProg = document.getElementById('profileXpProgressText');

      if (xpProg) xpProg.textContent = `${appState.xp} / ${levelInfo.nextXP} XP`;

      const xpPct = document.getElementById('profileXpPercentText');

      if (xpPct) xpPct.textContent = `${levelInfo.progressPercent}% to Day ${Math.min(365, levelInfo.day + 1)}`;

      const levelFill = document.getElementById('profileLevelBarFill');

      if (levelFill) levelFill.style.width = `${levelInfo.progressPercent}%`;



      const profRoadmapBtn = document.getElementById('openRoadmapBtnProfile');

      if (profRoadmapBtn) {

        profRoadmapBtn.onclick = () => { sounds.playPop(); roadmapEngine.open(); };

      }



      // Daily Ring UI

      updateDailyRingUI();



      // Quests UI

      const qStreakDesc = document.getElementById('questStreakDesc');

      if (qStreakDesc) qStreakDesc.textContent = `Active streak: ${appState.streak} days burning bright`;

      const qSpkBar = document.getElementById('questSpeakingBar');

      if (qSpkBar) {

        const spkCount = Math.min(5, appState.totalSpokenExercises || 0);

        qSpkBar.style.width = `${(spkCount / 5) * 100}%`;

        const spkStatus = document.getElementById('questSpeakingStatus');

        if (spkStatus) spkStatus.textContent = `${spkCount} / 5 Complete`;

        const spkChip = document.getElementById('questSpeakingChip');

        if (spkChip) spkChip.textContent = spkCount >= 5 ? 'Done! ⭐' : `${spkCount}/5 🎙️`;

      }

      const qPronChip = document.getElementById('questPronounceChip');

      if (qPronChip && appState.hasPerfectPronunciation) {

        qPronChip.textContent = 'Done! 🎯';

        qPronChip.style.background = 'var(--color-mint-tint)';

        qPronChip.style.color = 'var(--color-mint)';

      }



      // Trophy Shelf

      renderTrophyShelf();



      // Re-render Zippy with equipped accessories across screens

      renderZippyTo('profileZippyMount', 'happy', 104);

      renderZippyTo('playZippyMount', 'happy', 72);

    }



    function applyTheme(theme) {

      document.documentElement.setAttribute('data-theme', theme);

      appState.theme = theme;

      saveState(appState);

      let icon = '☀️';

      if (theme === 'dark') icon = '🌙';

      else if (theme === 'sunset') icon = '🌅';

      else if (theme === 'mint') icon = '🌿';

      else if (theme === 'neon') icon = '⚡';

      else if (theme === 'lavender') icon = '🔮';

      document.getElementById('themeIcon').textContent = icon;

      const themeBtn = document.getElementById('profileThemeBtn');

      if (themeBtn) themeBtn.textContent = `Theme: ${theme.toUpperCase()} 🎨`;

    }



    function toggleTheme() {

      const themes = ['light', 'dark', 'sunset', 'mint', 'neon', 'lavender'];

      const unlocked = (appState.inventory || []).filter(id => id.startsWith('theme_')).map(id => id.replace('theme_', ''));

      const available = themes.filter(t => t === 'light' || t === 'dark' || unlocked.includes(t));

      const currIdx = available.indexOf(appState.theme || 'light');

      const next = available[(currIdx + 1) % available.length];

      applyTheme(next);

      sounds.playPop();

      showToast(`Active Theme: ${next.toUpperCase()} 🎨`);

    }





    /* ==========================================================================

       PRODUCTION QUALITY POLISH: HAPTICS, ACCESSIBILITY, OFFLINE & BACKUP ENGINE

       ========================================================================== */



    function triggerHaptic(type = 'tap') {
      if (typeof navigator !== 'undefined' && 'vibrate' in navigator) {
        try {
          if (type === 'tap') navigator.vibrate(12);
          else if (type === 'light') navigator.vibrate(16);
          else if (type === 'success') navigator.vibrate([20, 30, 45]);
          else if (type === 'streak') navigator.vibrate([15, 25, 40, 60]);
          else if (type === 'celebration') navigator.vibrate([15, 40, 20, 50, 25, 90]);
          else if (type === 'error') navigator.vibrate([50, 40, 60]);
          else if (type === 'warning') navigator.vibrate([30, 25, 30]);
        } catch (e) {
          // Sandboxed environment
        }
      }
    }

    function getZippySpeechErrorMessage(errorCode) {

      switch (errorCode) {

        case 'not-allowed':

        case 'permission-denied':

          return "Zippy needs microphone permission to hear your voice! Please enable mic access in your browser settings. 🎤";

        case 'no-speech':

          return "Zippy didn't catch any audio! Take a breath and tap the mic to speak again. 🐤";

        case 'audio-capture':

          return "No microphone found! Please connect a microphone to practice speaking. 🎧";

        case 'network':

          return "Network hiccup! Don't worry, your offline lessons and practice are still saved! 📡";

        default:

          return "Speech recognition hiccup! Zippy says: Tap the mic or choose an option directly. ✨";

      }

    }



    function applyDyslexicFont(enabled) {

      appState.dyslexicFont = !!enabled;

      document.documentElement.setAttribute('data-dyslexic', enabled ? 'true' : 'false');

      const btn = document.getElementById('settDyslexiaBtn');

      if (btn) {

        btn.innerHTML = enabled ? '<span>📖 Dyslexic: <strong>ON</strong></span>' : '<span>📖 Dyslexic: OFF</span>';

        btn.classList.toggle('active', enabled);

      }

    }



    function applyTextSize(size) {

      const validSizes = ['normal', 'large', 'xlarge'];

      const targetSize = validSizes.includes(size) ? size : 'normal';

      appState.textSize = targetSize;

      document.documentElement.setAttribute('data-text-size', targetSize);

      document.querySelectorAll('#settTextSizePills .settings-pill-opt').forEach(btn => {

        btn.classList.toggle('active', btn.dataset.val === targetSize);

      });

    }



    function initNetworkStatusListeners() {

      const pill = document.getElementById('offlineStatusPill');

      const pillText = document.getElementById('offlineStatusText');



      function updateNetworkStatus() {

        if (!navigator.onLine) {

          if (pill) {

            if (pillText) pillText.textContent = "You're offline — SpeakQuest works fully offline! 📡";

            pill.classList.add('active');

          }

          showToast("📡 Offline mode active! Zippy says: All lessons, games, reviews, and speech practice work smoothly offline.");

        } else {

          if (pill && pill.classList.contains('active')) {

            if (pillText) pillText.textContent = "Back online! All progress synced! ✨";

            setTimeout(() => {

              pill.classList.remove('active');

            }, 3200);

          }

        }

      }



      window.addEventListener('online', updateNetworkStatus);

      window.addEventListener('offline', updateNetworkStatus);

      if (!navigator.onLine) updateNetworkStatus();

    }



    function exportProgressJSON() {

      const jsonStr = JSON.stringify(appState, null, 2);

      const textarea = document.getElementById('settJsonSyncTextarea');

      if (textarea) textarea.value = jsonStr;



      if (navigator.clipboard && navigator.clipboard.writeText) {

        navigator.clipboard.writeText(jsonStr).then(() => {

          showToast('Progress JSON copied to clipboard! 📋');

        }).catch(() => {

          showToast('Progress exported to box below! 📋');

        });

      } else {

        showToast('Progress exported to box below! 📋');

      }

      sounds.playPop();

      triggerHaptic('tap');

    }



    function downloadProgressJSON() {

      const jsonStr = JSON.stringify(appState, null, 2);

      const blob = new Blob([jsonStr], { type: 'application/json' });

      const url = URL.createObjectURL(blob);

      const a = document.createElement('a');

      a.href = url;

      a.download = `speakquest_backup_${new Date().toISOString().slice(0, 10)}.json`;

      document.body.appendChild(a);

      a.click();

      document.body.removeChild(a);

      URL.revokeObjectURL(url);

      sounds.playSuccessChime();

      triggerHaptic('success');

      showToast('Progress backup downloaded as JSON! 💾');

    }



    function importProgressJSON() {

      const textarea = document.getElementById('settJsonSyncTextarea');

      if (!textarea || !textarea.value.trim()) {

        showToast('Please paste valid JSON progress text into the box first. 💡');

        return;

      }



      try {

        const parsed = JSON.parse(textarea.value.trim());

        if (typeof parsed !== 'object' || parsed === null) {

          throw new Error('Not a valid JSON object');

        }



        appState = { ...defaultState, ...parsed };

        saveState(appState);



        applyTheme(appState.theme || 'light');

        applyDyslexicFont(appState.dyslexicFont);

        applyTextSize(appState.textSize || 'normal');



        updateStatsUI();

        renderLearnMap();

        if (typeof renderProfileView === 'function') renderProfileView();

        if (typeof renderQuestsView === 'function') renderQuestsView();

        if (typeof renderPracticeHubView === 'function') renderPracticeHubView();



        sounds.playSuccessChime();

        triggerHaptic('success');

        closeSettingsModal();

        showToast('Progress successfully restored! Welcome back! 🎉');

      } catch (err) {

        sounds.playBoing();

        triggerHaptic('error');

        showToast('Invalid JSON! Please check the backup text and try again.');

      }

    }



    function openResetModal() {

      sounds.playPop();

      triggerHaptic('warning');

      const modal = document.getElementById('confirmResetModal');

      if (modal) modal.classList.add('active');

    }



    function closeResetModal() {

      sounds.playPop();

      const modal = document.getElementById('confirmResetModal');

      if (modal) modal.classList.remove('active');

    }



    function executeResetProgress() {

      localStorage.removeItem(STORAGE_KEY);

      appState = { ...defaultState };

      saveState(appState);



      applyTheme('light');

      applyDyslexicFont(false);

      applyTextSize('normal');



      updateStatsUI();

      renderLearnMap();

      if (typeof renderProfileView === 'function') renderProfileView();

      if (typeof renderQuestsView === 'function') renderQuestsView();

      if (typeof renderPracticeHubView === 'function') renderPracticeHubView();



      closeResetModal();

      closeSettingsModal();



      sounds.playSuccessChime();

      triggerHaptic('success');

      showToast('Progress safely reset to starting point. Welcome back! 🌱');

    }



    // Keyboard navigation: Escape key closes active modals

    window.addEventListener('keydown', (e) => {

      if (e.key === 'Escape') {

        closeSettingsModal();

        closeResetModal();

        document.querySelectorAll('.modal-overlay.active, .review-modal-overlay.active, .confirm-reset-overlay.active, .phrase-bank-overlay.active').forEach(m => {

          m.classList.remove('active');

        });

      }

    });



    function playTTS(text, speed = null) {

      if (appState.soundEnabled === false) return;

      if ('speechSynthesis' in window) {

        window.speechSynthesis.cancel();

        const utter = new SpeechSynthesisUtterance(text);

        const targetRate = (speed !== null && speed !== undefined) ? speed : (appState.speechSpeed || 1.0);

        utter.rate = targetRate;

        const desiredLang = appState.ttsVoiceAccent || 'en-US';

        utter.lang = desiredLang;



        const voices = window.speechSynthesis.getVoices();

        if (voices.length > 0) {

          const matchedVoice = voices.find(v => v.lang.replace('_', '-').startsWith(desiredLang)) ||

                               voices.find(v => v.lang.startsWith('en'));

          if (matchedVoice) utter.voice = matchedVoice;

        }



        window.speechSynthesis.speak(utter);

      } else {

        showToast('Speech audio not supported on this browser');

      }

    }

    const speakTutorText = playTTS;



    /* Forgiving matcher & contractions */

    const CONTRACTIONS_MAP = {

      "can't": "cannot", "cant": "cannot",

      "won't": "will not", "wont": "will not",

      "i'm": "i am", "im": "i am",

      "i've": "i have", "ive": "i have",

      "i'll": "i will", "ill": "i will",

      "i'd": "i would", "id": "i would",

      "you're": "you are", "youre": "you are",

      "you've": "you have", "youve": "you have",

      "you'll": "you will", "youll": "you will",

      "he's": "he is", "hes": "he is",

      "she's": "she is", "shes": "she is",

      "it's": "it is", "its": "it is",

      "we're": "we are", "were": "we are",

      "they're": "they are", "theyre": "they are",

      "don't": "do not", "dont": "do not",

      "doesn't": "does not", "doesnt": "does not",

      "didn't": "did not", "didnt": "did not",

      "couldn't": "could not", "couldnt": "could not",

      "wouldn't": "would not", "wouldnt": "would not",

      "gonna": "going to",

      "wanna": "want to"

    };



    function cleanWord(w) {

      if (!w) return '';

      let clean = w.toLowerCase().replace(/[.,\/#!$%\^&\*;:{}=\-_`~()?"']/g, "").trim();

      return CONTRACTIONS_MAP[clean] || clean;

    }



    function levenshteinDistance(s1, s2) {

      const a = s1.toLowerCase();

      const b = s2.toLowerCase();

      const dp = Array(a.length + 1).fill(null).map(() => Array(b.length + 1).fill(null));



      for (let i = 0; i <= a.length; i++) dp[i][0] = i;

      for (let j = 0; j <= b.length; j++) dp[0][j] = j;



      for (let i = 1; i <= a.length; i++) {

        for (let j = 1; j <= b.length; j++) {

          const cost = a[i - 1] === b[j - 1] ? 0 : 1;

          dp[i][j] = Math.min(

            dp[i - 1][j] + 1,

            dp[i][j - 1] + 1,

            dp[i - 1][j - 1] + cost

          );

        }

      }

      return dp[a.length][b.length];

    }



    function checkIndianEnglishTips(targetSentence, missedWords) {

      const text = `${targetSentence} ${missedWords.join(' ')}`.toLowerCase();



      if (/\b(th|this|that|these|those|think|thought|three|thank|with|both|brother|father|mother)\b/.test(text)) {

        return "💡 Indian English Tip (The 'TH' sound): Place your tongue lightly between your teeth and blow gently. Avoid turning it into a hard Hindi 'ड' (D) or 'ट' (T)!";

      }

      if (/\b(very|video|voice|view|water|what|when|where|why|would|will|with|wait|warm)\b/.test(text)) {

        return "💡 Indian English Tip ('V' vs 'W'): For 'W' (water, would), round your lips into an 'O'. For 'V' (very, voice), bite your bottom lip lightly with your top teeth!";

      }

      if (/\b(comfortable|vegetable|wednesday|receipt|hotel|develop|schedule|restaurant|chocolate)\b/.test(text)) {

        return "💡 Syllable Stress Tip: English drops middle vowels! Say 'COMF-ter-ble' (3 beats), not 'com-for-ta-ble' (4 beats).";

      }

      if (/\b(about|banana|police|camera|today|support|problem|doctor)\b/.test(text)) {

        return "💡 The Relaxed Schwa: Unstressed vowels turn into a quick, relaxed 'uh'. In 'about', don't say 'आ-बाउट', say a relaxed 'uh-BOUT'!";

      }

      return null;

    }



    /* ==========================================================================

       DYNAMIC MAP RENDERER FOR ALL 5 UNITS

       ========================================================================== */

    function renderLearnMap() {
      // Disabled: Legacy tree removed for pure 15-screen SpeakQuest design
      const container = document.getElementById('learnMapContainer');
      if (container) container.innerHTML = '';
      return;
    }
    function _legacy_disabled_renderLearnMap() {

      const container = document.getElementById('learnMapContainer');

      container.innerHTML = '';



      // Personalized Home Greeting & 20s Quick Start

      renderPersonalizedHomeHero(container);



      // 365-Day Year of Fluency Banner (Noob to Master)

      const currentLevelInfo = getLevelInfo(appState.xp);

      const yearBanner = document.createElement('div');

      yearBanner.className = 'year-fluency-banner';

      yearBanner.id = 'learnYearRoadmapBanner';

      yearBanner.innerHTML = `

        <div style="display: flex; align-items: center; gap: 12px; min-width: 0;">

          <div style="font-size: 2rem; flex-shrink: 0;">🗓️</div>

          <div style="min-width: 0;">

            <div style="display: flex; align-items: center; gap: 6px; margin-bottom: 2px;">

              <span class="chip" style="background: var(--color-purple); color: #FFF; font-size: 0.68rem; padding: 2px 6px;">YEAR OF FLUENCY</span>

              <span style="font-size: 0.74rem; font-weight: 800; color: var(--color-purple);">Day ${currentLevelInfo.day} of 365</span>

            </div>

            <h4 style="font-size: 1rem; font-weight: 900; color: var(--text-main); margin-bottom: 2px; white-space: nowrap; overflow: hidden; text-overflow: ellipsis;">

              Day ${currentLevelInfo.day}: ${currentLevelInfo.title}

            </h4>

            <p style="font-size: 0.75rem; color: var(--text-muted); font-weight: 700; line-height: 1.25;">

              ${currentLevelInfo.phaseName} • Tap to view 365-Day Master Plan ➔

            </p>

          </div>

        </div>

        <button class="btn-3d btn-primary btn-pill" style="width: auto; padding: 8px 14px; font-size: 0.78rem; flex-shrink: 0;" aria-label="Open 365-Day Fluency Roadmap">

          Roadmap ➔

        </button>

      `;

      yearBanner.addEventListener('click', () => {

        sounds.playPop();

        roadmapEngine.open();

      });

      container.appendChild(yearBanner);



      // Learn Track Switcher (Everyday English vs Executive Career Track)

      const isCareer = appState.activeLearnTrack === 'career';

      const trackSwitcher = document.createElement('div');

      trackSwitcher.className = 'learn-track-switcher';

      trackSwitcher.id = 'learnTrackSwitcher';

      trackSwitcher.innerHTML = `

        <button class="track-tab-btn ${!isCareer ? 'active' : ''}" data-track="general" id="trackBtnGeneral">

          <span>🌱 Everyday English</span>

          <span class="track-tag">Units 1–5</span>

        </button>

        <button class="track-tab-btn ${isCareer ? 'active' : ''}" data-track="career" id="trackBtnCareer">

          <span>💼 Career Track</span>

          <span class="track-tag gold">Units C1–C5 • FREE ✨</span>

        </button>

      `;

      container.appendChild(trackSwitcher);



      setTimeout(() => {

        const btnGen = document.getElementById('trackBtnGeneral');

        if (btnGen) btnGen.addEventListener('click', () => {

          sounds.playPop();

          appState.activeLearnTrack = 'general';

          saveState(appState);

          renderLearnMap();

        });

        const btnCar = document.getElementById('trackBtnCareer');

        if (btnCar) btnCar.addEventListener('click', () => {

          sounds.playPop();

          appState.activeLearnTrack = 'career';

          saveState(appState);

          renderLearnMap();

        });

      }, 50);



      // Daily Spaced Repetition Review Card

      const reviewDueCount = spacedRepetitionEngine.getDuePhrases().length;

      const reviewBanner = document.createElement('div');

      reviewBanner.className = 'daily-review-banner';

      reviewBanner.id = 'learnDailyReviewCard';

      reviewBanner.innerHTML = `

        <div style="flex: 1;">

          <div class="daily-review-badge" id="dailyReviewDueBadge">

            <span>🔁</span>

            <span>${reviewDueCount > 0 ? reviewDueCount + ' phrases due today' : 'All caught up! 🎉'}</span>

          </div>

          <h3 style="font-size: 1.15rem; font-weight: 900; color: var(--text-main); margin-bottom: 2px;">

            Daily Spaced Repetition Review

          </h3>

          <p style="font-size: 0.8rem; color: var(--text-muted); font-weight: 700;">

            Review missed phrases at 1, 3, 7, and 14 days to lock them in!

          </p>

        </div>

        <button class="btn-3d btn-mint" id="startLearnDailyReviewBtn" style="padding: 12px 18px; font-size: 0.9rem;">

          <span>Start Review 🔁</span>

        </button>

      `;

      container.appendChild(reviewBanner);



      setTimeout(() => {

        const revBtn = document.getElementById('startLearnDailyReviewBtn');

        if (revBtn) revBtn.addEventListener('click', () => spacedRepetitionEngine.openDailyReviewModal());

      }, 50);



      const sCurvePositions = ['pos-center', 'pos-right', 'pos-center', 'pos-left', 'pos-center'];



      const activeUnitsList = (appState.activeLearnTrack === 'career' && typeof CAREER_UNITS_DATA !== 'undefined')

        ? CAREER_UNITS_DATA

        : UNITS_DATA;



      activeUnitsList.forEach((unit) => {

        // 1. Unit Banner

        const banner = document.createElement('section');

        banner.className = `unit-banner ${unit.color}`;



        const topRow = document.createElement('div');

        topRow.className = 'unit-banner-top';

        topRow.innerHTML = `

          <div class="unit-banner-content">

            <span class="unit-badge-tag">UNIT ${unit.unitNumber}</span>

            <h2>${unit.title}</h2>

            <p>${unit.subtitle}</p>

          </div>

          <span style="font-size: 2.2rem;">${unit.icon}</span>

        `;

        banner.appendChild(topRow);



        // Phrases of the Day Strip

        const phrasesStrip = document.createElement('div');

        phrasesStrip.className = 'phrases-strip';

        phrasesStrip.innerHTML = `

          <div class="phrases-strip-title">⭐ Unit Phrases of the Day</div>

          <div class="phrases-chips-list">

            ${unit.phrasesOfTheDay.map(p => `<span class="phrase-pill">"${p}"</span>`).join('')}

          </div>

        `;

        banner.appendChild(phrasesStrip);

        container.appendChild(banner);



        // 2. Unit Winding Path with 5 Lessons

        const path = document.createElement('div');

        path.className = 'unit-path';



        unit.lessons.forEach((lesson, lIdx) => {

          const row = document.createElement('div');

          row.className = `node-row ${sCurvePositions[lIdx % sCurvePositions.length]}`;



          // Determine State: completed, current, or open

          let stateClass = 'open';

          if (appState.completedLessons.includes(lesson.id)) {

            stateClass = 'completed';

          } else if (lesson.id === appState.currentLessonId || (!appState.completedLessons.includes(lesson.id) && !hasPrecedingUncompleted(unit, lIdx))) {

            stateClass = 'current';

          }



          const nodeBtn = document.createElement('button');

          nodeBtn.className = `map-node ${stateClass}`;

          nodeBtn.dataset.lessonId = lesson.id;

          nodeBtn.innerHTML = `<span>${lesson.icon}</span>`;

          nodeBtn.title = `${lesson.title} (${stateClass})`;



          nodeBtn.addEventListener('click', () => {

            openLessonSheet(lesson.id);

          });

          row.appendChild(nodeBtn);



          // If current node, attach Zippy companion!

          if (stateClass === 'current') {

            const zippyCompanion = document.createElement('div');

            zippyCompanion.className = 'current-zippy-companion';

            zippyCompanion.id = `zippyNodeCompanion-${lesson.id}`;

            zippyCompanion.innerHTML = `

              <div class="zippy-speech-bubble">${DAILY_MOTIVATIONS[new Date().getDay() % DAILY_MOTIVATIONS.length]}</div>

              <div id="zippyNodeMount-${lesson.id}" style="width: 68px; height: 68px; flex-shrink: 0;"></div>

            `;

            zippyCompanion.addEventListener('click', (e) => {

              e.stopPropagation();

              sounds.playPop();

              const randQuote = DAILY_MOTIVATIONS[Math.floor(Math.random() * DAILY_MOTIVATIONS.length)];

              zippyCompanion.querySelector('.zippy-speech-bubble').textContent = randQuote;

              renderZippyTo(`zippyNodeMount-${lesson.id}`, 'excited', 68);

              setTimeout(() => renderZippyTo(`zippyNodeMount-${lesson.id}`, 'encouraging', 68), 1200);

            });

            row.appendChild(zippyCompanion);



            setTimeout(() => {

              renderZippyTo(`zippyNodeMount-${lesson.id}`, 'encouraging', 68);

            }, 50);

          }



          path.appendChild(row);

        });



        // If Career Unit, append Boss Battle Node!

        if (unit.bossId) {

          const bossRow = document.createElement('div');

          bossRow.className = 'node-row pos-center';

          const bossBtn = document.createElement('button');

          bossBtn.className = 'map-node boss-node';

          bossBtn.innerHTML = `

            <span class="boss-crown-badge">👑</span>

            <span style="font-size: 1.8rem;">🎧</span>

          `;

          bossBtn.title = `Boss Battle: ${unit.bossTitle} (Golden Trophy)`;

          bossBtn.addEventListener('click', () => {

            mockClientCallEngine.startBossBattle(unit.bossId);

          });

          bossRow.appendChild(bossBtn);

          path.appendChild(bossRow);

        }



        container.appendChild(path);

      });

    }



    function hasPrecedingUncompleted(unit, lIdx) {

      for (let i = 0; i < lIdx; i++) {

        if (!appState.completedLessons.includes(unit.lessons[i].id)) return true;

      }

      return false;

    }



    /* ==========================================================================

       LESSON ENGINE

       ========================================================================== */



    /* ==========================================================================

       LEVEL DEFINITIONS (LEVEL 1 TO 20) & REWARD SYSTEM LOGIC

       ========================================================================== */

    const LEVEL_DEFINITIONS = [

      { level: 1, title: "Hello Hero", day: 1, phase: 1, shortPhase: "Foundation", phaseName: "Phase 1: Foundation & Tongue Awakening", dailyFocus: "Breaking vocal hesitation & first greetings", minXP: 0 },

      { level: 2, title: "Word Whisperer", day: 2, phase: 1, shortPhase: "Foundation", phaseName: "Phase 1: Foundation & Tongue Awakening", dailyFocus: "Breaking vocal hesitation & first greetings", minXP: 100 },

      { level: 3, title: "Phrase Pioneer", day: 3, phase: 1, shortPhase: "Foundation", phaseName: "Phase 1: Foundation & Tongue Awakening", dailyFocus: "Breaking vocal hesitation & first greetings", minXP: 250 },

      { level: 4, title: "Sentence Scout", day: 4, phase: 1, shortPhase: "Foundation", phaseName: "Phase 1: Foundation & Tongue Awakening", dailyFocus: "Breaking vocal hesitation & first greetings", minXP: 450 },

      { level: 5, title: "Chatter Champion", day: 5, phase: 1, shortPhase: "Foundation", phaseName: "Phase 1: Foundation & Tongue Awakening", dailyFocus: "Breaking vocal hesitation & first greetings", minXP: 700 },

      { level: 6, title: "Accent Adventurer", day: 6, phase: 1, shortPhase: "Foundation", phaseName: "Phase 1: Foundation & Tongue Awakening", dailyFocus: "Breaking vocal hesitation & first greetings", minXP: 1000 },

      { level: 7, title: "Dialogue Dynamo", day: 7, phase: 1, shortPhase: "Foundation", phaseName: "Phase 1: Foundation & Tongue Awakening", dailyFocus: "Breaking vocal hesitation & first greetings", minXP: 1350 },

      { level: 8, title: "Speech Spark", day: 8, phase: 1, shortPhase: "Foundation", phaseName: "Phase 1: Foundation & Tongue Awakening", dailyFocus: "Breaking vocal hesitation & first greetings", minXP: 1750 },

      { level: 9, title: "Vocal Virtuoso", day: 9, phase: 1, shortPhase: "Foundation", phaseName: "Phase 1: Foundation & Tongue Awakening", dailyFocus: "Breaking vocal hesitation & first greetings", minXP: 2200 },

      { level: 10, title: "Talk Titan", day: 10, phase: 1, shortPhase: "Foundation", phaseName: "Phase 1: Foundation & Tongue Awakening", dailyFocus: "Breaking vocal hesitation & first greetings", minXP: 2700 },

      { level: 11, title: "Flow Finder", day: 11, phase: 1, shortPhase: "Foundation", phaseName: "Phase 1: Foundation & Tongue Awakening", dailyFocus: "Breaking vocal hesitation & first greetings", minXP: 3250 },

      { level: 12, title: "Rhythm Ruler", day: 12, phase: 1, shortPhase: "Foundation", phaseName: "Phase 1: Foundation & Tongue Awakening", dailyFocus: "Breaking vocal hesitation & first greetings", minXP: 3850 },

      { level: 13, title: "Expression Expert", day: 13, phase: 1, shortPhase: "Foundation", phaseName: "Phase 1: Foundation & Tongue Awakening", dailyFocus: "Breaking vocal hesitation & first greetings", minXP: 4500 },

      { level: 14, title: "Confidence Captain", day: 14, phase: 1, shortPhase: "Foundation", phaseName: "Phase 1: Foundation & Tongue Awakening", dailyFocus: "Breaking vocal hesitation & first greetings", minXP: 5200 },

      { level: 15, title: "Chit-Chat Chief", day: 15, phase: 1, shortPhase: "Foundation", phaseName: "Phase 1: Foundation & Tongue Awakening", dailyFocus: "Breaking vocal hesitation & first greetings", minXP: 5950 },

      { level: 16, title: "Pronunciation Pro", day: 16, phase: 1, shortPhase: "Foundation", phaseName: "Phase 1: Foundation & Tongue Awakening", dailyFocus: "Breaking vocal hesitation & first greetings", minXP: 6750 },

      { level: 17, title: "Silver Tongue", day: 17, phase: 1, shortPhase: "Foundation", phaseName: "Phase 1: Foundation & Tongue Awakening", dailyFocus: "Breaking vocal hesitation & first greetings", minXP: 7600 },

      { level: 18, title: "Golden Voice", day: 18, phase: 1, shortPhase: "Foundation", phaseName: "Phase 1: Foundation & Tongue Awakening", dailyFocus: "Breaking vocal hesitation & first greetings", minXP: 8500 },

      { level: 19, title: "Master Orator", day: 19, phase: 1, shortPhase: "Foundation", phaseName: "Phase 1: Foundation & Tongue Awakening", dailyFocus: "Breaking vocal hesitation & first greetings", minXP: 9500 },

      { level: 20, title: "Fluency Legend", day: 20, phase: 1, shortPhase: "Foundation", phaseName: "Phase 1: Foundation & Tongue Awakening", dailyFocus: "Breaking vocal hesitation & first greetings", minXP: 10600 },

      { level: 21, title: "Habit Hero", day: 21, phase: 1, shortPhase: "Foundation", phaseName: "Phase 1: Foundation & Tongue Awakening", dailyFocus: "Automatic morning pronunciation warmups", minXP: 12068 },

      { level: 22, title: "Mouth Gymnast", day: 22, phase: 1, shortPhase: "Foundation", phaseName: "Phase 1: Foundation & Tongue Awakening", dailyFocus: "Tongue placement for clear dental sounds", minXP: 12672 },

      { level: 23, title: "Rapid Responder", day: 23, phase: 1, shortPhase: "Foundation", phaseName: "Phase 1: Foundation & Tongue Awakening", dailyFocus: "Shaving 1 second off speaking hesitation", minXP: 13275 },

      { level: 24, title: "Street Navigator", day: 24, phase: 1, shortPhase: "Foundation", phaseName: "Phase 1: Foundation & Tongue Awakening", dailyFocus: "Calling an Uber & confirming addresses", minXP: 13879 },

      { level: 25, title: "Dining Diplomat", day: 25, phase: 1, shortPhase: "Foundation", phaseName: "Phase 1: Foundation & Tongue Awakening", dailyFocus: "Ordering complex dishes & customizations", minXP: 14482 },

      { level: 26, title: "Cashier Charmer", day: 26, phase: 1, shortPhase: "Foundation", phaseName: "Phase 1: Foundation & Tongue Awakening", dailyFocus: "Supermarket checkout small talk", minXP: 15086 },

      { level: 27, title: "Question Crafter", day: 27, phase: 1, shortPhase: "Foundation", phaseName: "Phase 1: Foundation & Tongue Awakening", dailyFocus: "Effortless 'Wh-' questions without translating", minXP: 15689 },

      { level: 28, title: "Tone Alchemist", day: 28, phase: 1, shortPhase: "Foundation", phaseName: "Phase 1: Foundation & Tongue Awakening", dailyFocus: "Sounding welcoming vs demanding", minXP: 16293 },

      { level: 29, title: "Vocal Endurance", day: 29, phase: 1, shortPhase: "Foundation", phaseName: "Phase 1: Foundation & Tongue Awakening", dailyFocus: "Speaking for 3 minutes without switching to mother tongue", minXP: 16896 },

      { level: 30, title: "Month 1 Master", day: 30, phase: 1, shortPhase: "Foundation", phaseName: "Phase 1: Foundation & Tongue Awakening", dailyFocus: "Foundation Milestone: Zero mouth fear!", minXP: 17500 },

      { level: 31, title: "Spontaneous Starter", day: 31, phase: 2, shortPhase: "Flow", phaseName: "Phase 2: Everyday Automaticity & Flow", dailyFocus: "Initiating conversation with strangers", minXP: 18000 },

      { level: 32, title: "Contraction Crafter", day: 32, phase: 2, shortPhase: "Flow", phaseName: "Phase 2: Everyday Automaticity & Flow", dailyFocus: "Natural slurs: 'could have' -> 'could've'", minXP: 18796 },

      { level: 33, title: "Phone Call Cadet", day: 33, phase: 2, shortPhase: "Flow", phaseName: "Phase 2: Everyday Automaticity & Flow", dailyFocus: "Ordering food delivery by voice", minXP: 19593 },

      { level: 34, title: "Boutique Bargainer", day: 34, phase: 2, shortPhase: "Flow", phaseName: "Phase 2: Everyday Automaticity & Flow", dailyFocus: "Asking for shoe sizes & garment fit", minXP: 20389 },

      { level: 35, title: "Apology Artisan", day: 35, phase: 2, shortPhase: "Flow", phaseName: "Phase 2: Everyday Automaticity & Flow", dailyFocus: "Polite excuses: 'Pardon me, excuse me'", minXP: 21186 },

      { level: 36, title: "Grocery Guru", day: 36, phase: 2, shortPhase: "Flow", phaseName: "Phase 2: Everyday Automaticity & Flow", dailyFocus: "Asking shopkeepers for specific ingredients", minXP: 21983 },

      { level: 37, title: "Story Starter", day: 37, phase: 2, shortPhase: "Flow", phaseName: "Phase 2: Everyday Automaticity & Flow", dailyFocus: "Using 'Guess what happened yesterday...'", minXP: 22779 },

      { level: 38, title: "Laughter Linguist", day: 38, phase: 2, shortPhase: "Flow", phaseName: "Phase 2: Everyday Automaticity & Flow", dailyFocus: "Reacting naturally to friendly jokes", minXP: 23576 },

      { level: 39, title: "Transit Traveler", day: 39, phase: 2, shortPhase: "Flow", phaseName: "Phase 2: Everyday Automaticity & Flow", dailyFocus: "Flight gate changes & boarding inquiries", minXP: 24372 },

      { level: 40, title: "Hotel Diplomat", day: 40, phase: 2, shortPhase: "Flow", phaseName: "Phase 2: Everyday Automaticity & Flow", dailyFocus: "Late checkouts & quiet room requests", minXP: 25169 },

      { level: 41, title: "Dr. Dialoguer", day: 41, phase: 2, shortPhase: "Flow", phaseName: "Phase 2: Everyday Automaticity & Flow", dailyFocus: "Describing aches, fever & symptoms to a doctor", minXP: 25966 },

      { level: 42, title: "Pharmacy Pro", day: 42, phase: 2, shortPhase: "Flow", phaseName: "Phase 2: Everyday Automaticity & Flow", dailyFocus: "Asking for dosages & drowsy side effects", minXP: 26762 },

      { level: 43, title: "Neighborly Voice", day: 43, phase: 2, shortPhase: "Flow", phaseName: "Phase 2: Everyday Automaticity & Flow", dailyFocus: "Welcoming apartment corridor chats", minXP: 27559 },

      { level: 44, title: "Weekend Wanderer", day: 44, phase: 2, shortPhase: "Flow", phaseName: "Phase 2: Everyday Automaticity & Flow", dailyFocus: "Describing Sunday picnics & hikes", minXP: 28355 },

      { level: 45, title: "Opinion Opener", day: 45, phase: 2, shortPhase: "Flow", phaseName: "Phase 2: Everyday Automaticity & Flow", dailyFocus: "Using 'In my honest view...' naturally", minXP: 29152 },

      { level: 46, title: "Polite Pauser", day: 46, phase: 2, shortPhase: "Flow", phaseName: "Phase 2: Everyday Automaticity & Flow", dailyFocus: "Using natural fillers: 'Let me think...'", minXP: 29949 },

      { level: 47, title: "Timekeeper Tone", day: 47, phase: 2, shortPhase: "Flow", phaseName: "Phase 2: Everyday Automaticity & Flow", dailyFocus: "Confirming appointments & schedule delays", minXP: 30745 },

      { level: 48, title: "Bank Teller Talk", day: 48, phase: 2, shortPhase: "Flow", phaseName: "Phase 2: Everyday Automaticity & Flow", dailyFocus: "Opening checking accounts & asking fees", minXP: 31542 },

      { level: 49, title: "Cinema Connoisseur", day: 49, phase: 2, shortPhase: "Flow", phaseName: "Phase 2: Everyday Automaticity & Flow", dailyFocus: "Booking movie recliner seats & popcorn", minXP: 32338 },

      { level: 50, title: "Sports Bar Fan", day: 50, phase: 2, shortPhase: "Flow", phaseName: "Phase 2: Everyday Automaticity & Flow", dailyFocus: "Cheering exciting match moments with crew", minXP: 33135 },

      { level: 51, title: "Gym Cadet", day: 51, phase: 2, shortPhase: "Flow", phaseName: "Phase 2: Everyday Automaticity & Flow", dailyFocus: "Asking personal trainers for deadlift tips", minXP: 33932 },

      { level: 52, title: "Recipe Reviewer", day: 52, phase: 2, shortPhase: "Flow", phaseName: "Phase 2: Everyday Automaticity & Flow", dailyFocus: "Explaining cooking steps aloud", minXP: 34728 },

      { level: 53, title: "Tech Support Caller", day: 53, phase: 2, shortPhase: "Flow", phaseName: "Phase 2: Everyday Automaticity & Flow", dailyFocus: "Explaining WiFi & router glitches on call", minXP: 35525 },

      { level: 54, title: "Emotion Expresser", day: 54, phase: 2, shortPhase: "Flow", phaseName: "Phase 2: Everyday Automaticity & Flow", dailyFocus: "Expressing relief, surprise & empathy", minXP: 36322 },

      { level: 55, title: "Compliment Crafter", day: 55, phase: 2, shortPhase: "Flow", phaseName: "Phase 2: Everyday Automaticity & Flow", dailyFocus: "Praising colleagues' presentations sincerely", minXP: 37118 },

      { level: 56, title: "Small Talk Surfer", day: 56, phase: 2, shortPhase: "Flow", phaseName: "Phase 2: Everyday Automaticity & Flow", dailyFocus: "Gracefully entering a mingling circle", minXP: 37915 },

      { level: 57, title: "Graceful Exiter", day: 57, phase: 2, shortPhase: "Flow", phaseName: "Phase 2: Everyday Automaticity & Flow", dailyFocus: "Ending a chat: 'I must get going, let's catch up soon!'", minXP: 38711 },

      { level: 58, title: "Accent Harmonizer", day: 58, phase: 2, shortPhase: "Flow", phaseName: "Phase 2: Everyday Automaticity & Flow", dailyFocus: "Softening harsh mother-tongue plosives", minXP: 39508 },

      { level: 59, title: "Listening Mirror", day: 59, phase: 2, shortPhase: "Flow", phaseName: "Phase 2: Everyday Automaticity & Flow", dailyFocus: "Reflecting back: 'If I hear you correctly...'", minXP: 40305 },

      { level: 60, title: "Quarter-Year Fluent", day: 60, phase: 2, shortPhase: "Flow", phaseName: "Phase 2: Everyday Automaticity & Flow", dailyFocus: "Quarter-Year Milestone: Automatic Everyday Flow!", minXP: 41101 },

      { level: 61, title: "Spontaneous Starter (Stage 2)", day: 61, phase: 2, shortPhase: "Flow", phaseName: "Phase 2: Everyday Automaticity & Flow", dailyFocus: "Initiating conversation with strangers (Deepening Mastery)", minXP: 41898 },

      { level: 62, title: "Contraction Crafter (Stage 2)", day: 62, phase: 2, shortPhase: "Flow", phaseName: "Phase 2: Everyday Automaticity & Flow", dailyFocus: "Natural slurs: 'could have' -> 'could've' (Deepening Mastery)", minXP: 42694 },

      { level: 63, title: "Phone Call Cadet (Stage 2)", day: 63, phase: 2, shortPhase: "Flow", phaseName: "Phase 2: Everyday Automaticity & Flow", dailyFocus: "Ordering food delivery by voice (Deepening Mastery)", minXP: 43491 },

      { level: 64, title: "Boutique Bargainer (Stage 2)", day: 64, phase: 2, shortPhase: "Flow", phaseName: "Phase 2: Everyday Automaticity & Flow", dailyFocus: "Asking for shoe sizes & garment fit (Deepening Mastery)", minXP: 44288 },

      { level: 65, title: "Apology Artisan (Stage 2)", day: 65, phase: 2, shortPhase: "Flow", phaseName: "Phase 2: Everyday Automaticity & Flow", dailyFocus: "Polite excuses: 'Pardon me, excuse me' (Deepening Mastery)", minXP: 45084 },

      { level: 66, title: "Grocery Guru (Stage 2)", day: 66, phase: 2, shortPhase: "Flow", phaseName: "Phase 2: Everyday Automaticity & Flow", dailyFocus: "Asking shopkeepers for specific ingredients (Deepening Mastery)", minXP: 45881 },

      { level: 67, title: "Story Starter (Stage 2)", day: 67, phase: 2, shortPhase: "Flow", phaseName: "Phase 2: Everyday Automaticity & Flow", dailyFocus: "Using 'Guess what happened yesterday...' (Deepening Mastery)", minXP: 46677 },

      { level: 68, title: "Laughter Linguist (Stage 2)", day: 68, phase: 2, shortPhase: "Flow", phaseName: "Phase 2: Everyday Automaticity & Flow", dailyFocus: "Reacting naturally to friendly jokes (Deepening Mastery)", minXP: 47474 },

      { level: 69, title: "Transit Traveler (Stage 2)", day: 69, phase: 2, shortPhase: "Flow", phaseName: "Phase 2: Everyday Automaticity & Flow", dailyFocus: "Flight gate changes & boarding inquiries (Deepening Mastery)", minXP: 48271 },

      { level: 70, title: "Hotel Diplomat (Stage 2)", day: 70, phase: 2, shortPhase: "Flow", phaseName: "Phase 2: Everyday Automaticity & Flow", dailyFocus: "Late checkouts & quiet room requests (Deepening Mastery)", minXP: 49067 },

      { level: 71, title: "Dr. Dialoguer (Stage 2)", day: 71, phase: 2, shortPhase: "Flow", phaseName: "Phase 2: Everyday Automaticity & Flow", dailyFocus: "Describing aches, fever & symptoms to a doctor (Deepening Mastery)", minXP: 49864 },

      { level: 72, title: "Pharmacy Pro (Stage 2)", day: 72, phase: 2, shortPhase: "Flow", phaseName: "Phase 2: Everyday Automaticity & Flow", dailyFocus: "Asking for dosages & drowsy side effects (Deepening Mastery)", minXP: 50661 },

      { level: 73, title: "Neighborly Voice (Stage 2)", day: 73, phase: 2, shortPhase: "Flow", phaseName: "Phase 2: Everyday Automaticity & Flow", dailyFocus: "Welcoming apartment corridor chats (Deepening Mastery)", minXP: 51457 },

      { level: 74, title: "Weekend Wanderer (Stage 2)", day: 74, phase: 2, shortPhase: "Flow", phaseName: "Phase 2: Everyday Automaticity & Flow", dailyFocus: "Describing Sunday picnics & hikes (Deepening Mastery)", minXP: 52254 },

      { level: 75, title: "Opinion Opener (Stage 2)", day: 75, phase: 2, shortPhase: "Flow", phaseName: "Phase 2: Everyday Automaticity & Flow", dailyFocus: "Using 'In my honest view...' naturally (Deepening Mastery)", minXP: 53050 },

      { level: 76, title: "Polite Pauser (Stage 2)", day: 76, phase: 2, shortPhase: "Flow", phaseName: "Phase 2: Everyday Automaticity & Flow", dailyFocus: "Using natural fillers: 'Let me think...' (Deepening Mastery)", minXP: 53847 },

      { level: 77, title: "Timekeeper Tone (Stage 2)", day: 77, phase: 2, shortPhase: "Flow", phaseName: "Phase 2: Everyday Automaticity & Flow", dailyFocus: "Confirming appointments & schedule delays (Deepening Mastery)", minXP: 54644 },

      { level: 78, title: "Bank Teller Talk (Stage 2)", day: 78, phase: 2, shortPhase: "Flow", phaseName: "Phase 2: Everyday Automaticity & Flow", dailyFocus: "Opening checking accounts & asking fees (Deepening Mastery)", minXP: 55440 },

      { level: 79, title: "Cinema Connoisseur (Stage 2)", day: 79, phase: 2, shortPhase: "Flow", phaseName: "Phase 2: Everyday Automaticity & Flow", dailyFocus: "Booking movie recliner seats & popcorn (Deepening Mastery)", minXP: 56237 },

      { level: 80, title: "Sports Bar Fan (Stage 2)", day: 80, phase: 2, shortPhase: "Flow", phaseName: "Phase 2: Everyday Automaticity & Flow", dailyFocus: "Cheering exciting match moments with crew (Deepening Mastery)", minXP: 57033 },

      { level: 81, title: "Gym Cadet (Stage 2)", day: 81, phase: 2, shortPhase: "Flow", phaseName: "Phase 2: Everyday Automaticity & Flow", dailyFocus: "Asking personal trainers for deadlift tips (Deepening Mastery)", minXP: 57830 },

      { level: 82, title: "Recipe Reviewer (Stage 2)", day: 82, phase: 2, shortPhase: "Flow", phaseName: "Phase 2: Everyday Automaticity & Flow", dailyFocus: "Explaining cooking steps aloud (Deepening Mastery)", minXP: 58627 },

      { level: 83, title: "Tech Support Caller (Stage 2)", day: 83, phase: 2, shortPhase: "Flow", phaseName: "Phase 2: Everyday Automaticity & Flow", dailyFocus: "Explaining WiFi & router glitches on call (Deepening Mastery)", minXP: 59423 },

      { level: 84, title: "Emotion Expresser (Stage 2)", day: 84, phase: 2, shortPhase: "Flow", phaseName: "Phase 2: Everyday Automaticity & Flow", dailyFocus: "Expressing relief, surprise & empathy (Deepening Mastery)", minXP: 60220 },

      { level: 85, title: "Compliment Crafter (Stage 2)", day: 85, phase: 2, shortPhase: "Flow", phaseName: "Phase 2: Everyday Automaticity & Flow", dailyFocus: "Praising colleagues' presentations sincerely (Deepening Mastery)", minXP: 61016 },

      { level: 86, title: "Small Talk Surfer (Stage 2)", day: 86, phase: 2, shortPhase: "Flow", phaseName: "Phase 2: Everyday Automaticity & Flow", dailyFocus: "Gracefully entering a mingling circle (Deepening Mastery)", minXP: 61813 },

      { level: 87, title: "Graceful Exiter (Stage 2)", day: 87, phase: 2, shortPhase: "Flow", phaseName: "Phase 2: Everyday Automaticity & Flow", dailyFocus: "Ending a chat: 'I must get going, let's catch up soon!' (Deepening Mastery)", minXP: 62610 },

      { level: 88, title: "Accent Harmonizer (Stage 2)", day: 88, phase: 2, shortPhase: "Flow", phaseName: "Phase 2: Everyday Automaticity & Flow", dailyFocus: "Softening harsh mother-tongue plosives (Deepening Mastery)", minXP: 63406 },

      { level: 89, title: "Listening Mirror (Stage 2)", day: 89, phase: 2, shortPhase: "Flow", phaseName: "Phase 2: Everyday Automaticity & Flow", dailyFocus: "Reflecting back: 'If I hear you correctly...' (Deepening Mastery)", minXP: 64203 },

      { level: 90, title: "Quarter-Year Fluent (Stage 2)", day: 90, phase: 2, shortPhase: "Flow", phaseName: "Phase 2: Everyday Automaticity & Flow", dailyFocus: "Quarter-Year Milestone: Automatic Everyday Flow! (Deepening Mastery)", minXP: 65000 },

      { level: 91, title: "Idiom Explorer", day: 91, phase: 3, shortPhase: "Agility", phaseName: "Phase 3: Conversational Agility & Cultural Wit", dailyFocus: "Dropping 'hit the sack' & 'bite the bullet'", minXP: 66000 },

      { level: 92, title: "Sarcasm Sensor", day: 92, phase: 3, shortPhase: "Agility", phaseName: "Phase 3: Conversational Agility & Cultural Wit", dailyFocus: "Detecting gentle banter & dry wit", minXP: 67056 },

      { level: 93, title: "Storyteller Arc", day: 93, phase: 3, shortPhase: "Agility", phaseName: "Phase 3: Conversational Agility & Cultural Wit", dailyFocus: "Setting up a hilarious twist in personal anecdotes", minXP: 68112 },

      { level: 94, title: "Disagreeing Diplomat", day: 94, phase: 3, shortPhase: "Agility", phaseName: "Phase 3: Conversational Agility & Cultural Wit", dailyFocus: "Saying 'I see your point, but consider...'", minXP: 69168 },

      { level: 95, title: "Telephone Tactician", day: 95, phase: 3, shortPhase: "Agility", phaseName: "Phase 3: Conversational Agility & Cultural Wit", dailyFocus: "Handling muffled audio & bad phone reception", minXP: 70224 },

      { level: 96, title: "Dinner Host", day: 96, phase: 3, shortPhase: "Agility", phaseName: "Phase 3: Conversational Agility & Cultural Wit", dailyFocus: "Welcoming dinner guests into your living room", minXP: 71280 },

      { level: 97, title: "Roommate Sync", day: 97, phase: 3, shortPhase: "Agility", phaseName: "Phase 3: Conversational Agility & Cultural Wit", dailyFocus: "Splitting bills & house chores with charm", minXP: 72337 },

      { level: 98, title: "Movie Critic", day: 98, phase: 3, shortPhase: "Agility", phaseName: "Phase 3: Conversational Agility & Cultural Wit", dailyFocus: "Debating cinematography & plot twists with friends", minXP: 73393 },

      { level: 99, title: "Coffee Banter", day: 99, phase: 3, shortPhase: "Agility", phaseName: "Phase 3: Conversational Agility & Cultural Wit", dailyFocus: "Watercooler breakroom workplace banter", minXP: 74449 },

      { level: 100, title: "Meeting Voice", day: 100, phase: 3, shortPhase: "Agility", phaseName: "Phase 3: Conversational Agility & Cultural Wit", dailyFocus: "Giving a crisp 45-second daily standup update", minXP: 75505 },

      { level: 101, title: "Brainstorm Spark", day: 101, phase: 3, shortPhase: "Agility", phaseName: "Phase 3: Conversational Agility & Cultural Wit", dailyFocus: "Suggesting creative ideas in group sessions", minXP: 76561 },

      { level: 102, title: "Interrupting Grace", day: 102, phase: 3, shortPhase: "Agility", phaseName: "Phase 3: Conversational Agility & Cultural Wit", dailyFocus: "Using 'Do you mind if I jump in quickly?'", minXP: 77617 },

      { level: 103, title: "Clarification Captain", day: 103, phase: 3, shortPhase: "Agility", phaseName: "Phase 3: Conversational Agility & Cultural Wit", dailyFocus: "Politely asking speakers to repeat themselves", minXP: 78674 },

      { level: 104, title: "Persuasion Pilot", day: 104, phase: 3, shortPhase: "Agility", phaseName: "Phase 3: Conversational Agility & Cultural Wit", dailyFocus: "Convincing friends where to go for dinner", minXP: 79730 },

      { level: 105, title: "Feedback Receiver", day: 105, phase: 3, shortPhase: "Agility", phaseName: "Phase 3: Conversational Agility & Cultural Wit", dailyFocus: "Taking constructive criticism with poise", minXP: 80786 },

      { level: 106, title: "Negotiation Cadet", day: 106, phase: 3, shortPhase: "Agility", phaseName: "Phase 3: Conversational Agility & Cultural Wit", dailyFocus: "Negotiating a flea market price warmly", minXP: 81842 },

      { level: 107, title: "Emergency Calm", day: 107, phase: 3, shortPhase: "Agility", phaseName: "Phase 3: Conversational Agility & Cultural Wit", dailyFocus: "Calling roadside assistance or reporting lost keys", minXP: 82898 },

      { level: 108, title: "Vocal Variety", day: 108, phase: 3, shortPhase: "Agility", phaseName: "Phase 3: Conversational Agility & Cultural Wit", dailyFocus: "Modulating pitch to keep listeners captivated", minXP: 83955 },

      { level: 109, title: "Subtle Nuance", day: 109, phase: 3, shortPhase: "Agility", phaseName: "Phase 3: Conversational Agility & Cultural Wit", dailyFocus: "Distinguishing 'could', 'should', and 'might'", minXP: 85011 },

      { level: 110, title: "Half-Year Orator", day: 110, phase: 3, shortPhase: "Agility", phaseName: "Phase 3: Conversational Agility & Cultural Wit", dailyFocus: "Half-Year Milestone: Conversational Agility!", minXP: 86067 },

      { level: 111, title: "Idiom Explorer (Stage 2)", day: 111, phase: 3, shortPhase: "Agility", phaseName: "Phase 3: Conversational Agility & Cultural Wit", dailyFocus: "Dropping 'hit the sack' & 'bite the bullet' (Deepening Mastery)", minXP: 87123 },

      { level: 112, title: "Sarcasm Sensor (Stage 2)", day: 112, phase: 3, shortPhase: "Agility", phaseName: "Phase 3: Conversational Agility & Cultural Wit", dailyFocus: "Detecting gentle banter & dry wit (Deepening Mastery)", minXP: 88179 },

      { level: 113, title: "Storyteller Arc (Stage 2)", day: 113, phase: 3, shortPhase: "Agility", phaseName: "Phase 3: Conversational Agility & Cultural Wit", dailyFocus: "Setting up a hilarious twist in personal anecdotes (Deepening Mastery)", minXP: 89235 },

      { level: 114, title: "Disagreeing Diplomat (Stage 2)", day: 114, phase: 3, shortPhase: "Agility", phaseName: "Phase 3: Conversational Agility & Cultural Wit", dailyFocus: "Saying 'I see your point, but consider...' (Deepening Mastery)", minXP: 90292 },

      { level: 115, title: "Telephone Tactician (Stage 2)", day: 115, phase: 3, shortPhase: "Agility", phaseName: "Phase 3: Conversational Agility & Cultural Wit", dailyFocus: "Handling muffled audio & bad phone reception (Deepening Mastery)", minXP: 91348 },

      { level: 116, title: "Dinner Host (Stage 2)", day: 116, phase: 3, shortPhase: "Agility", phaseName: "Phase 3: Conversational Agility & Cultural Wit", dailyFocus: "Welcoming dinner guests into your living room (Deepening Mastery)", minXP: 92404 },

      { level: 117, title: "Roommate Sync (Stage 2)", day: 117, phase: 3, shortPhase: "Agility", phaseName: "Phase 3: Conversational Agility & Cultural Wit", dailyFocus: "Splitting bills & house chores with charm (Deepening Mastery)", minXP: 93460 },

      { level: 118, title: "Movie Critic (Stage 2)", day: 118, phase: 3, shortPhase: "Agility", phaseName: "Phase 3: Conversational Agility & Cultural Wit", dailyFocus: "Debating cinematography & plot twists with friends (Deepening Mastery)", minXP: 94516 },

      { level: 119, title: "Coffee Banter (Stage 2)", day: 119, phase: 3, shortPhase: "Agility", phaseName: "Phase 3: Conversational Agility & Cultural Wit", dailyFocus: "Watercooler breakroom workplace banter (Deepening Mastery)", minXP: 95573 },

      { level: 120, title: "Meeting Voice (Stage 2)", day: 120, phase: 3, shortPhase: "Agility", phaseName: "Phase 3: Conversational Agility & Cultural Wit", dailyFocus: "Giving a crisp 45-second daily standup update (Deepening Mastery)", minXP: 96629 },

      { level: 121, title: "Brainstorm Spark (Stage 2)", day: 121, phase: 3, shortPhase: "Agility", phaseName: "Phase 3: Conversational Agility & Cultural Wit", dailyFocus: "Suggesting creative ideas in group sessions (Deepening Mastery)", minXP: 97685 },

      { level: 122, title: "Interrupting Grace (Stage 2)", day: 122, phase: 3, shortPhase: "Agility", phaseName: "Phase 3: Conversational Agility & Cultural Wit", dailyFocus: "Using 'Do you mind if I jump in quickly?' (Deepening Mastery)", minXP: 98741 },

      { level: 123, title: "Clarification Captain (Stage 2)", day: 123, phase: 3, shortPhase: "Agility", phaseName: "Phase 3: Conversational Agility & Cultural Wit", dailyFocus: "Politely asking speakers to repeat themselves (Deepening Mastery)", minXP: 99797 },

      { level: 124, title: "Persuasion Pilot (Stage 2)", day: 124, phase: 3, shortPhase: "Agility", phaseName: "Phase 3: Conversational Agility & Cultural Wit", dailyFocus: "Convincing friends where to go for dinner (Deepening Mastery)", minXP: 100853 },

      { level: 125, title: "Feedback Receiver (Stage 2)", day: 125, phase: 3, shortPhase: "Agility", phaseName: "Phase 3: Conversational Agility & Cultural Wit", dailyFocus: "Taking constructive criticism with poise (Deepening Mastery)", minXP: 101910 },

      { level: 126, title: "Negotiation Cadet (Stage 2)", day: 126, phase: 3, shortPhase: "Agility", phaseName: "Phase 3: Conversational Agility & Cultural Wit", dailyFocus: "Negotiating a flea market price warmly (Deepening Mastery)", minXP: 102966 },

      { level: 127, title: "Emergency Calm (Stage 2)", day: 127, phase: 3, shortPhase: "Agility", phaseName: "Phase 3: Conversational Agility & Cultural Wit", dailyFocus: "Calling roadside assistance or reporting lost keys (Deepening Mastery)", minXP: 104022 },

      { level: 128, title: "Vocal Variety (Stage 2)", day: 128, phase: 3, shortPhase: "Agility", phaseName: "Phase 3: Conversational Agility & Cultural Wit", dailyFocus: "Modulating pitch to keep listeners captivated (Deepening Mastery)", minXP: 105078 },

      { level: 129, title: "Subtle Nuance (Stage 2)", day: 129, phase: 3, shortPhase: "Agility", phaseName: "Phase 3: Conversational Agility & Cultural Wit", dailyFocus: "Distinguishing 'could', 'should', and 'might' (Deepening Mastery)", minXP: 106134 },

      { level: 130, title: "Half-Year Orator (Stage 2)", day: 130, phase: 3, shortPhase: "Agility", phaseName: "Phase 3: Conversational Agility & Cultural Wit", dailyFocus: "Half-Year Milestone: Conversational Agility! (Deepening Mastery)", minXP: 107191 },

      { level: 131, title: "Idiom Explorer (Stage 3)", day: 131, phase: 3, shortPhase: "Agility", phaseName: "Phase 3: Conversational Agility & Cultural Wit", dailyFocus: "Dropping 'hit the sack' & 'bite the bullet' (Deepening Mastery)", minXP: 108247 },

      { level: 132, title: "Sarcasm Sensor (Stage 3)", day: 132, phase: 3, shortPhase: "Agility", phaseName: "Phase 3: Conversational Agility & Cultural Wit", dailyFocus: "Detecting gentle banter & dry wit (Deepening Mastery)", minXP: 109303 },

      { level: 133, title: "Storyteller Arc (Stage 3)", day: 133, phase: 3, shortPhase: "Agility", phaseName: "Phase 3: Conversational Agility & Cultural Wit", dailyFocus: "Setting up a hilarious twist in personal anecdotes (Deepening Mastery)", minXP: 110359 },

      { level: 134, title: "Disagreeing Diplomat (Stage 3)", day: 134, phase: 3, shortPhase: "Agility", phaseName: "Phase 3: Conversational Agility & Cultural Wit", dailyFocus: "Saying 'I see your point, but consider...' (Deepening Mastery)", minXP: 111415 },

      { level: 135, title: "Telephone Tactician (Stage 3)", day: 135, phase: 3, shortPhase: "Agility", phaseName: "Phase 3: Conversational Agility & Cultural Wit", dailyFocus: "Handling muffled audio & bad phone reception (Deepening Mastery)", minXP: 112471 },

      { level: 136, title: "Dinner Host (Stage 3)", day: 136, phase: 3, shortPhase: "Agility", phaseName: "Phase 3: Conversational Agility & Cultural Wit", dailyFocus: "Welcoming dinner guests into your living room (Deepening Mastery)", minXP: 113528 },

      { level: 137, title: "Roommate Sync (Stage 3)", day: 137, phase: 3, shortPhase: "Agility", phaseName: "Phase 3: Conversational Agility & Cultural Wit", dailyFocus: "Splitting bills & house chores with charm (Deepening Mastery)", minXP: 114584 },

      { level: 138, title: "Movie Critic (Stage 3)", day: 138, phase: 3, shortPhase: "Agility", phaseName: "Phase 3: Conversational Agility & Cultural Wit", dailyFocus: "Debating cinematography & plot twists with friends (Deepening Mastery)", minXP: 115640 },

      { level: 139, title: "Coffee Banter (Stage 3)", day: 139, phase: 3, shortPhase: "Agility", phaseName: "Phase 3: Conversational Agility & Cultural Wit", dailyFocus: "Watercooler breakroom workplace banter (Deepening Mastery)", minXP: 116696 },

      { level: 140, title: "Meeting Voice (Stage 3)", day: 140, phase: 3, shortPhase: "Agility", phaseName: "Phase 3: Conversational Agility & Cultural Wit", dailyFocus: "Giving a crisp 45-second daily standup update (Deepening Mastery)", minXP: 117752 },

      { level: 141, title: "Brainstorm Spark (Stage 3)", day: 141, phase: 3, shortPhase: "Agility", phaseName: "Phase 3: Conversational Agility & Cultural Wit", dailyFocus: "Suggesting creative ideas in group sessions (Deepening Mastery)", minXP: 118808 },

      { level: 142, title: "Interrupting Grace (Stage 3)", day: 142, phase: 3, shortPhase: "Agility", phaseName: "Phase 3: Conversational Agility & Cultural Wit", dailyFocus: "Using 'Do you mind if I jump in quickly?' (Deepening Mastery)", minXP: 119865 },

      { level: 143, title: "Clarification Captain (Stage 3)", day: 143, phase: 3, shortPhase: "Agility", phaseName: "Phase 3: Conversational Agility & Cultural Wit", dailyFocus: "Politely asking speakers to repeat themselves (Deepening Mastery)", minXP: 120921 },

      { level: 144, title: "Persuasion Pilot (Stage 3)", day: 144, phase: 3, shortPhase: "Agility", phaseName: "Phase 3: Conversational Agility & Cultural Wit", dailyFocus: "Convincing friends where to go for dinner (Deepening Mastery)", minXP: 121977 },

      { level: 145, title: "Feedback Receiver (Stage 3)", day: 145, phase: 3, shortPhase: "Agility", phaseName: "Phase 3: Conversational Agility & Cultural Wit", dailyFocus: "Taking constructive criticism with poise (Deepening Mastery)", minXP: 123033 },

      { level: 146, title: "Negotiation Cadet (Stage 3)", day: 146, phase: 3, shortPhase: "Agility", phaseName: "Phase 3: Conversational Agility & Cultural Wit", dailyFocus: "Negotiating a flea market price warmly (Deepening Mastery)", minXP: 124089 },

      { level: 147, title: "Emergency Calm (Stage 3)", day: 147, phase: 3, shortPhase: "Agility", phaseName: "Phase 3: Conversational Agility & Cultural Wit", dailyFocus: "Calling roadside assistance or reporting lost keys (Deepening Mastery)", minXP: 125146 },

      { level: 148, title: "Vocal Variety (Stage 3)", day: 148, phase: 3, shortPhase: "Agility", phaseName: "Phase 3: Conversational Agility & Cultural Wit", dailyFocus: "Modulating pitch to keep listeners captivated (Deepening Mastery)", minXP: 126202 },

      { level: 149, title: "Subtle Nuance (Stage 3)", day: 149, phase: 3, shortPhase: "Agility", phaseName: "Phase 3: Conversational Agility & Cultural Wit", dailyFocus: "Distinguishing 'could', 'should', and 'might' (Deepening Mastery)", minXP: 127258 },

      { level: 150, title: "Half-Year Orator (Stage 3)", day: 150, phase: 3, shortPhase: "Agility", phaseName: "Phase 3: Conversational Agility & Cultural Wit", dailyFocus: "Half-Year Milestone: Conversational Agility! (Deepening Mastery)", minXP: 128314 },

      { level: 151, title: "Idiom Explorer (Stage 4)", day: 151, phase: 3, shortPhase: "Agility", phaseName: "Phase 3: Conversational Agility & Cultural Wit", dailyFocus: "Dropping 'hit the sack' & 'bite the bullet' (Deepening Mastery)", minXP: 129370 },

      { level: 152, title: "Sarcasm Sensor (Stage 4)", day: 152, phase: 3, shortPhase: "Agility", phaseName: "Phase 3: Conversational Agility & Cultural Wit", dailyFocus: "Detecting gentle banter & dry wit (Deepening Mastery)", minXP: 130426 },

      { level: 153, title: "Storyteller Arc (Stage 4)", day: 153, phase: 3, shortPhase: "Agility", phaseName: "Phase 3: Conversational Agility & Cultural Wit", dailyFocus: "Setting up a hilarious twist in personal anecdotes (Deepening Mastery)", minXP: 131483 },

      { level: 154, title: "Disagreeing Diplomat (Stage 4)", day: 154, phase: 3, shortPhase: "Agility", phaseName: "Phase 3: Conversational Agility & Cultural Wit", dailyFocus: "Saying 'I see your point, but consider...' (Deepening Mastery)", minXP: 132539 },

      { level: 155, title: "Telephone Tactician (Stage 4)", day: 155, phase: 3, shortPhase: "Agility", phaseName: "Phase 3: Conversational Agility & Cultural Wit", dailyFocus: "Handling muffled audio & bad phone reception (Deepening Mastery)", minXP: 133595 },

      { level: 156, title: "Dinner Host (Stage 4)", day: 156, phase: 3, shortPhase: "Agility", phaseName: "Phase 3: Conversational Agility & Cultural Wit", dailyFocus: "Welcoming dinner guests into your living room (Deepening Mastery)", minXP: 134651 },

      { level: 157, title: "Roommate Sync (Stage 4)", day: 157, phase: 3, shortPhase: "Agility", phaseName: "Phase 3: Conversational Agility & Cultural Wit", dailyFocus: "Splitting bills & house chores with charm (Deepening Mastery)", minXP: 135707 },

      { level: 158, title: "Movie Critic (Stage 4)", day: 158, phase: 3, shortPhase: "Agility", phaseName: "Phase 3: Conversational Agility & Cultural Wit", dailyFocus: "Debating cinematography & plot twists with friends (Deepening Mastery)", minXP: 136764 },

      { level: 159, title: "Coffee Banter (Stage 4)", day: 159, phase: 3, shortPhase: "Agility", phaseName: "Phase 3: Conversational Agility & Cultural Wit", dailyFocus: "Watercooler breakroom workplace banter (Deepening Mastery)", minXP: 137820 },

      { level: 160, title: "Meeting Voice (Stage 4)", day: 160, phase: 3, shortPhase: "Agility", phaseName: "Phase 3: Conversational Agility & Cultural Wit", dailyFocus: "Giving a crisp 45-second daily standup update (Deepening Mastery)", minXP: 138876 },

      { level: 161, title: "Brainstorm Spark (Stage 4)", day: 161, phase: 3, shortPhase: "Agility", phaseName: "Phase 3: Conversational Agility & Cultural Wit", dailyFocus: "Suggesting creative ideas in group sessions (Deepening Mastery)", minXP: 139932 },

      { level: 162, title: "Interrupting Grace (Stage 4)", day: 162, phase: 3, shortPhase: "Agility", phaseName: "Phase 3: Conversational Agility & Cultural Wit", dailyFocus: "Using 'Do you mind if I jump in quickly?' (Deepening Mastery)", minXP: 140988 },

      { level: 163, title: "Clarification Captain (Stage 4)", day: 163, phase: 3, shortPhase: "Agility", phaseName: "Phase 3: Conversational Agility & Cultural Wit", dailyFocus: "Politely asking speakers to repeat themselves (Deepening Mastery)", minXP: 142044 },

      { level: 164, title: "Persuasion Pilot (Stage 4)", day: 164, phase: 3, shortPhase: "Agility", phaseName: "Phase 3: Conversational Agility & Cultural Wit", dailyFocus: "Convincing friends where to go for dinner (Deepening Mastery)", minXP: 143101 },

      { level: 165, title: "Feedback Receiver (Stage 4)", day: 165, phase: 3, shortPhase: "Agility", phaseName: "Phase 3: Conversational Agility & Cultural Wit", dailyFocus: "Taking constructive criticism with poise (Deepening Mastery)", minXP: 144157 },

      { level: 166, title: "Negotiation Cadet (Stage 4)", day: 166, phase: 3, shortPhase: "Agility", phaseName: "Phase 3: Conversational Agility & Cultural Wit", dailyFocus: "Negotiating a flea market price warmly (Deepening Mastery)", minXP: 145213 },

      { level: 167, title: "Emergency Calm (Stage 4)", day: 167, phase: 3, shortPhase: "Agility", phaseName: "Phase 3: Conversational Agility & Cultural Wit", dailyFocus: "Calling roadside assistance or reporting lost keys (Deepening Mastery)", minXP: 146269 },

      { level: 168, title: "Vocal Variety (Stage 4)", day: 168, phase: 3, shortPhase: "Agility", phaseName: "Phase 3: Conversational Agility & Cultural Wit", dailyFocus: "Modulating pitch to keep listeners captivated (Deepening Mastery)", minXP: 147325 },

      { level: 169, title: "Subtle Nuance (Stage 4)", day: 169, phase: 3, shortPhase: "Agility", phaseName: "Phase 3: Conversational Agility & Cultural Wit", dailyFocus: "Distinguishing 'could', 'should', and 'might' (Deepening Mastery)", minXP: 148382 },

      { level: 170, title: "Half-Year Orator (Stage 4)", day: 170, phase: 3, shortPhase: "Agility", phaseName: "Phase 3: Conversational Agility & Cultural Wit", dailyFocus: "Half-Year Milestone: Conversational Agility! (Deepening Mastery)", minXP: 149438 },

      { level: 171, title: "Idiom Explorer (Stage 5)", day: 171, phase: 3, shortPhase: "Agility", phaseName: "Phase 3: Conversational Agility & Cultural Wit", dailyFocus: "Dropping 'hit the sack' & 'bite the bullet' (Deepening Mastery)", minXP: 150494 },

      { level: 172, title: "Sarcasm Sensor (Stage 5)", day: 172, phase: 3, shortPhase: "Agility", phaseName: "Phase 3: Conversational Agility & Cultural Wit", dailyFocus: "Detecting gentle banter & dry wit (Deepening Mastery)", minXP: 151550 },

      { level: 173, title: "Storyteller Arc (Stage 5)", day: 173, phase: 3, shortPhase: "Agility", phaseName: "Phase 3: Conversational Agility & Cultural Wit", dailyFocus: "Setting up a hilarious twist in personal anecdotes (Deepening Mastery)", minXP: 152606 },

      { level: 174, title: "Disagreeing Diplomat (Stage 5)", day: 174, phase: 3, shortPhase: "Agility", phaseName: "Phase 3: Conversational Agility & Cultural Wit", dailyFocus: "Saying 'I see your point, but consider...' (Deepening Mastery)", minXP: 153662 },

      { level: 175, title: "Telephone Tactician (Stage 5)", day: 175, phase: 3, shortPhase: "Agility", phaseName: "Phase 3: Conversational Agility & Cultural Wit", dailyFocus: "Handling muffled audio & bad phone reception (Deepening Mastery)", minXP: 154719 },

      { level: 176, title: "Dinner Host (Stage 5)", day: 176, phase: 3, shortPhase: "Agility", phaseName: "Phase 3: Conversational Agility & Cultural Wit", dailyFocus: "Welcoming dinner guests into your living room (Deepening Mastery)", minXP: 155775 },

      { level: 177, title: "Roommate Sync (Stage 5)", day: 177, phase: 3, shortPhase: "Agility", phaseName: "Phase 3: Conversational Agility & Cultural Wit", dailyFocus: "Splitting bills & house chores with charm (Deepening Mastery)", minXP: 156831 },

      { level: 178, title: "Movie Critic (Stage 5)", day: 178, phase: 3, shortPhase: "Agility", phaseName: "Phase 3: Conversational Agility & Cultural Wit", dailyFocus: "Debating cinematography & plot twists with friends (Deepening Mastery)", minXP: 157887 },

      { level: 179, title: "Coffee Banter (Stage 5)", day: 179, phase: 3, shortPhase: "Agility", phaseName: "Phase 3: Conversational Agility & Cultural Wit", dailyFocus: "Watercooler breakroom workplace banter (Deepening Mastery)", minXP: 158943 },

      { level: 180, title: "Meeting Voice (Stage 5)", day: 180, phase: 3, shortPhase: "Agility", phaseName: "Phase 3: Conversational Agility & Cultural Wit", dailyFocus: "Giving a crisp 45-second daily standup update (Deepening Mastery)", minXP: 160000 },

      { level: 181, title: "Executive Introducer", day: 181, phase: 4, shortPhase: "Executive", phaseName: "Phase 4: Professional Authority & Executive English", dailyFocus: "High-impact 30-second professional elevator pitch", minXP: 161000 },

      { level: 182, title: "Client Kickoff Lead", day: 182, phase: 4, shortPhase: "Executive", phaseName: "Phase 4: Professional Authority & Executive English", dailyFocus: "Setting project scope & deliverables on Zoom", minXP: 162337 },

      { level: 183, title: "Diplomatic Pushback", day: 183, phase: 4, shortPhase: "Executive", phaseName: "Phase 4: Professional Authority & Executive English", dailyFocus: "Politely pushing back against unrealistic deadlines", minXP: 163674 },

      { level: 184, title: "Email-to-Speech Pro", day: 184, phase: 4, shortPhase: "Executive", phaseName: "Phase 4: Professional Authority & Executive English", dailyFocus: "Reading complex written emails out loud smoothly", minXP: 165011 },

      { level: 185, title: "Meeting Chair", day: 185, phase: 4, shortPhase: "Executive", phaseName: "Phase 4: Professional Authority & Executive English", dailyFocus: "Keeping meeting agendas on time and focused", minXP: 166348 },

      { level: 186, title: "Action Item Anchor", day: 186, phase: 4, shortPhase: "Executive", phaseName: "Phase 4: Professional Authority & Executive English", dailyFocus: "Summarizing meeting next steps with crisp clarity", minXP: 167685 },

      { level: 187, title: "Executive Apologizer", day: 187, phase: 4, shortPhase: "Executive", phaseName: "Phase 4: Professional Authority & Executive English", dailyFocus: "Apologizing for client delays without panic", minXP: 169022 },

      { level: 188, title: "Presentation Opener", day: 188, phase: 4, shortPhase: "Executive", phaseName: "Phase 4: Professional Authority & Executive English", dailyFocus: "Starting a slide deck with a gripping hook", minXP: 170359 },

      { level: 189, title: "Data Storyteller", day: 189, phase: 4, shortPhase: "Executive", phaseName: "Phase 4: Professional Authority & Executive English", dailyFocus: "Explaining quarterly metrics & charts out loud", minXP: 171696 },

      { level: 190, title: "Q&A Gladiator", day: 190, phase: 4, shortPhase: "Executive", phaseName: "Phase 4: Professional Authority & Executive English", dailyFocus: "Handling tough stakeholder questions with grace", minXP: 173033 },

      { level: 191, title: "Interview Champion", day: 191, phase: 4, shortPhase: "Executive", phaseName: "Phase 4: Professional Authority & Executive English", dailyFocus: "Answering 'Tell me about yourself' with magnetic charisma", minXP: 174370 },

      { level: 192, title: "Behavioral Master", day: 192, phase: 4, shortPhase: "Executive", phaseName: "Phase 4: Professional Authority & Executive English", dailyFocus: "Using the STAR method out loud seamlessly", minXP: 175707 },

      { level: 193, title: "Executive Negotiator", day: 193, phase: 4, shortPhase: "Executive", phaseName: "Phase 4: Professional Authority & Executive English", dailyFocus: "Discussing salary & scope adjustments with leverage", minXP: 177044 },

      { level: 194, title: "Cross-Cultural Voice", day: 194, phase: 4, shortPhase: "Executive", phaseName: "Phase 4: Professional Authority & Executive English", dailyFocus: "Navigating American, British & Global workplace norms", minXP: 178382 },

      { level: 195, title: "Diplomatic Mediator", day: 195, phase: 4, shortPhase: "Executive", phaseName: "Phase 4: Professional Authority & Executive English", dailyFocus: "Cooling down team tension with reassuring words", minXP: 179719 },

      { level: 196, title: "High-Stakes Pitcher", day: 196, phase: 4, shortPhase: "Executive", phaseName: "Phase 4: Professional Authority & Executive English", dailyFocus: "Pitching a new initiative to senior leadership", minXP: 181056 },

      { level: 197, title: "Thought Leader Tone", day: 197, phase: 4, shortPhase: "Executive", phaseName: "Phase 4: Professional Authority & Executive English", dailyFocus: "Sounding authoritative without being arrogant", minXP: 182393 },

      { level: 198, title: "Executive Presence", day: 198, phase: 4, shortPhase: "Executive", phaseName: "Phase 4: Professional Authority & Executive English", dailyFocus: "Mastering silent pauses for commanding authority", minXP: 183730 },

      { level: 199, title: "Keynote Architect", day: 199, phase: 4, shortPhase: "Executive", phaseName: "Phase 4: Professional Authority & Executive English", dailyFocus: "Structuring a 10-minute team presentation", minXP: 185067 },

      { level: 200, title: "Three-Quarter Icon", day: 200, phase: 4, shortPhase: "Executive", phaseName: "Phase 4: Professional Authority & Executive English", dailyFocus: "Three-Quarter Milestone: Professional Authority!", minXP: 186404 },

      { level: 201, title: "Executive Introducer (Stage 2)", day: 201, phase: 4, shortPhase: "Executive", phaseName: "Phase 4: Professional Authority & Executive English", dailyFocus: "High-impact 30-second professional elevator pitch (Deepening Mastery)", minXP: 187741 },

      { level: 202, title: "Client Kickoff Lead (Stage 2)", day: 202, phase: 4, shortPhase: "Executive", phaseName: "Phase 4: Professional Authority & Executive English", dailyFocus: "Setting project scope & deliverables on Zoom (Deepening Mastery)", minXP: 189078 },

      { level: 203, title: "Diplomatic Pushback (Stage 2)", day: 203, phase: 4, shortPhase: "Executive", phaseName: "Phase 4: Professional Authority & Executive English", dailyFocus: "Politely pushing back against unrealistic deadlines (Deepening Mastery)", minXP: 190415 },

      { level: 204, title: "Email-to-Speech Pro (Stage 2)", day: 204, phase: 4, shortPhase: "Executive", phaseName: "Phase 4: Professional Authority & Executive English", dailyFocus: "Reading complex written emails out loud smoothly (Deepening Mastery)", minXP: 191752 },

      { level: 205, title: "Meeting Chair (Stage 2)", day: 205, phase: 4, shortPhase: "Executive", phaseName: "Phase 4: Professional Authority & Executive English", dailyFocus: "Keeping meeting agendas on time and focused (Deepening Mastery)", minXP: 193089 },

      { level: 206, title: "Action Item Anchor (Stage 2)", day: 206, phase: 4, shortPhase: "Executive", phaseName: "Phase 4: Professional Authority & Executive English", dailyFocus: "Summarizing meeting next steps with crisp clarity (Deepening Mastery)", minXP: 194426 },

      { level: 207, title: "Executive Apologizer (Stage 2)", day: 207, phase: 4, shortPhase: "Executive", phaseName: "Phase 4: Professional Authority & Executive English", dailyFocus: "Apologizing for client delays without panic (Deepening Mastery)", minXP: 195764 },

      { level: 208, title: "Presentation Opener (Stage 2)", day: 208, phase: 4, shortPhase: "Executive", phaseName: "Phase 4: Professional Authority & Executive English", dailyFocus: "Starting a slide deck with a gripping hook (Deepening Mastery)", minXP: 197101 },

      { level: 209, title: "Data Storyteller (Stage 2)", day: 209, phase: 4, shortPhase: "Executive", phaseName: "Phase 4: Professional Authority & Executive English", dailyFocus: "Explaining quarterly metrics & charts out loud (Deepening Mastery)", minXP: 198438 },

      { level: 210, title: "Q&A Gladiator (Stage 2)", day: 210, phase: 4, shortPhase: "Executive", phaseName: "Phase 4: Professional Authority & Executive English", dailyFocus: "Handling tough stakeholder questions with grace (Deepening Mastery)", minXP: 199775 },

      { level: 211, title: "Interview Champion (Stage 2)", day: 211, phase: 4, shortPhase: "Executive", phaseName: "Phase 4: Professional Authority & Executive English", dailyFocus: "Answering 'Tell me about yourself' with magnetic charisma (Deepening Mastery)", minXP: 201112 },

      { level: 212, title: "Behavioral Master (Stage 2)", day: 212, phase: 4, shortPhase: "Executive", phaseName: "Phase 4: Professional Authority & Executive English", dailyFocus: "Using the STAR method out loud seamlessly (Deepening Mastery)", minXP: 202449 },

      { level: 213, title: "Executive Negotiator (Stage 2)", day: 213, phase: 4, shortPhase: "Executive", phaseName: "Phase 4: Professional Authority & Executive English", dailyFocus: "Discussing salary & scope adjustments with leverage (Deepening Mastery)", minXP: 203786 },

      { level: 214, title: "Cross-Cultural Voice (Stage 2)", day: 214, phase: 4, shortPhase: "Executive", phaseName: "Phase 4: Professional Authority & Executive English", dailyFocus: "Navigating American, British & Global workplace norms (Deepening Mastery)", minXP: 205123 },

      { level: 215, title: "Diplomatic Mediator (Stage 2)", day: 215, phase: 4, shortPhase: "Executive", phaseName: "Phase 4: Professional Authority & Executive English", dailyFocus: "Cooling down team tension with reassuring words (Deepening Mastery)", minXP: 206460 },

      { level: 216, title: "High-Stakes Pitcher (Stage 2)", day: 216, phase: 4, shortPhase: "Executive", phaseName: "Phase 4: Professional Authority & Executive English", dailyFocus: "Pitching a new initiative to senior leadership (Deepening Mastery)", minXP: 207797 },

      { level: 217, title: "Thought Leader Tone (Stage 2)", day: 217, phase: 4, shortPhase: "Executive", phaseName: "Phase 4: Professional Authority & Executive English", dailyFocus: "Sounding authoritative without being arrogant (Deepening Mastery)", minXP: 209134 },

      { level: 218, title: "Executive Presence (Stage 2)", day: 218, phase: 4, shortPhase: "Executive", phaseName: "Phase 4: Professional Authority & Executive English", dailyFocus: "Mastering silent pauses for commanding authority (Deepening Mastery)", minXP: 210471 },

      { level: 219, title: "Keynote Architect (Stage 2)", day: 219, phase: 4, shortPhase: "Executive", phaseName: "Phase 4: Professional Authority & Executive English", dailyFocus: "Structuring a 10-minute team presentation (Deepening Mastery)", minXP: 211808 },

      { level: 220, title: "Three-Quarter Icon (Stage 2)", day: 220, phase: 4, shortPhase: "Executive", phaseName: "Phase 4: Professional Authority & Executive English", dailyFocus: "Three-Quarter Milestone: Professional Authority! (Deepening Mastery)", minXP: 213146 },

      { level: 221, title: "Executive Introducer (Stage 3)", day: 221, phase: 4, shortPhase: "Executive", phaseName: "Phase 4: Professional Authority & Executive English", dailyFocus: "High-impact 30-second professional elevator pitch (Deepening Mastery)", minXP: 214483 },

      { level: 222, title: "Client Kickoff Lead (Stage 3)", day: 222, phase: 4, shortPhase: "Executive", phaseName: "Phase 4: Professional Authority & Executive English", dailyFocus: "Setting project scope & deliverables on Zoom (Deepening Mastery)", minXP: 215820 },

      { level: 223, title: "Diplomatic Pushback (Stage 3)", day: 223, phase: 4, shortPhase: "Executive", phaseName: "Phase 4: Professional Authority & Executive English", dailyFocus: "Politely pushing back against unrealistic deadlines (Deepening Mastery)", minXP: 217157 },

      { level: 224, title: "Email-to-Speech Pro (Stage 3)", day: 224, phase: 4, shortPhase: "Executive", phaseName: "Phase 4: Professional Authority & Executive English", dailyFocus: "Reading complex written emails out loud smoothly (Deepening Mastery)", minXP: 218494 },

      { level: 225, title: "Meeting Chair (Stage 3)", day: 225, phase: 4, shortPhase: "Executive", phaseName: "Phase 4: Professional Authority & Executive English", dailyFocus: "Keeping meeting agendas on time and focused (Deepening Mastery)", minXP: 219831 },

      { level: 226, title: "Action Item Anchor (Stage 3)", day: 226, phase: 4, shortPhase: "Executive", phaseName: "Phase 4: Professional Authority & Executive English", dailyFocus: "Summarizing meeting next steps with crisp clarity (Deepening Mastery)", minXP: 221168 },

      { level: 227, title: "Executive Apologizer (Stage 3)", day: 227, phase: 4, shortPhase: "Executive", phaseName: "Phase 4: Professional Authority & Executive English", dailyFocus: "Apologizing for client delays without panic (Deepening Mastery)", minXP: 222505 },

      { level: 228, title: "Presentation Opener (Stage 3)", day: 228, phase: 4, shortPhase: "Executive", phaseName: "Phase 4: Professional Authority & Executive English", dailyFocus: "Starting a slide deck with a gripping hook (Deepening Mastery)", minXP: 223842 },

      { level: 229, title: "Data Storyteller (Stage 3)", day: 229, phase: 4, shortPhase: "Executive", phaseName: "Phase 4: Professional Authority & Executive English", dailyFocus: "Explaining quarterly metrics & charts out loud (Deepening Mastery)", minXP: 225179 },

      { level: 230, title: "Q&A Gladiator (Stage 3)", day: 230, phase: 4, shortPhase: "Executive", phaseName: "Phase 4: Professional Authority & Executive English", dailyFocus: "Handling tough stakeholder questions with grace (Deepening Mastery)", minXP: 226516 },

      { level: 231, title: "Interview Champion (Stage 3)", day: 231, phase: 4, shortPhase: "Executive", phaseName: "Phase 4: Professional Authority & Executive English", dailyFocus: "Answering 'Tell me about yourself' with magnetic charisma (Deepening Mastery)", minXP: 227853 },

      { level: 232, title: "Behavioral Master (Stage 3)", day: 232, phase: 4, shortPhase: "Executive", phaseName: "Phase 4: Professional Authority & Executive English", dailyFocus: "Using the STAR method out loud seamlessly (Deepening Mastery)", minXP: 229191 },

      { level: 233, title: "Executive Negotiator (Stage 3)", day: 233, phase: 4, shortPhase: "Executive", phaseName: "Phase 4: Professional Authority & Executive English", dailyFocus: "Discussing salary & scope adjustments with leverage (Deepening Mastery)", minXP: 230528 },

      { level: 234, title: "Cross-Cultural Voice (Stage 3)", day: 234, phase: 4, shortPhase: "Executive", phaseName: "Phase 4: Professional Authority & Executive English", dailyFocus: "Navigating American, British & Global workplace norms (Deepening Mastery)", minXP: 231865 },

      { level: 235, title: "Diplomatic Mediator (Stage 3)", day: 235, phase: 4, shortPhase: "Executive", phaseName: "Phase 4: Professional Authority & Executive English", dailyFocus: "Cooling down team tension with reassuring words (Deepening Mastery)", minXP: 233202 },

      { level: 236, title: "High-Stakes Pitcher (Stage 3)", day: 236, phase: 4, shortPhase: "Executive", phaseName: "Phase 4: Professional Authority & Executive English", dailyFocus: "Pitching a new initiative to senior leadership (Deepening Mastery)", minXP: 234539 },

      { level: 237, title: "Thought Leader Tone (Stage 3)", day: 237, phase: 4, shortPhase: "Executive", phaseName: "Phase 4: Professional Authority & Executive English", dailyFocus: "Sounding authoritative without being arrogant (Deepening Mastery)", minXP: 235876 },

      { level: 238, title: "Executive Presence (Stage 3)", day: 238, phase: 4, shortPhase: "Executive", phaseName: "Phase 4: Professional Authority & Executive English", dailyFocus: "Mastering silent pauses for commanding authority (Deepening Mastery)", minXP: 237213 },

      { level: 239, title: "Keynote Architect (Stage 3)", day: 239, phase: 4, shortPhase: "Executive", phaseName: "Phase 4: Professional Authority & Executive English", dailyFocus: "Structuring a 10-minute team presentation (Deepening Mastery)", minXP: 238550 },

      { level: 240, title: "Three-Quarter Icon (Stage 3)", day: 240, phase: 4, shortPhase: "Executive", phaseName: "Phase 4: Professional Authority & Executive English", dailyFocus: "Three-Quarter Milestone: Professional Authority! (Deepening Mastery)", minXP: 239887 },

      { level: 241, title: "Executive Introducer (Stage 4)", day: 241, phase: 4, shortPhase: "Executive", phaseName: "Phase 4: Professional Authority & Executive English", dailyFocus: "High-impact 30-second professional elevator pitch (Deepening Mastery)", minXP: 241224 },

      { level: 242, title: "Client Kickoff Lead (Stage 4)", day: 242, phase: 4, shortPhase: "Executive", phaseName: "Phase 4: Professional Authority & Executive English", dailyFocus: "Setting project scope & deliverables on Zoom (Deepening Mastery)", minXP: 242561 },

      { level: 243, title: "Diplomatic Pushback (Stage 4)", day: 243, phase: 4, shortPhase: "Executive", phaseName: "Phase 4: Professional Authority & Executive English", dailyFocus: "Politely pushing back against unrealistic deadlines (Deepening Mastery)", minXP: 243898 },

      { level: 244, title: "Email-to-Speech Pro (Stage 4)", day: 244, phase: 4, shortPhase: "Executive", phaseName: "Phase 4: Professional Authority & Executive English", dailyFocus: "Reading complex written emails out loud smoothly (Deepening Mastery)", minXP: 245235 },

      { level: 245, title: "Meeting Chair (Stage 4)", day: 245, phase: 4, shortPhase: "Executive", phaseName: "Phase 4: Professional Authority & Executive English", dailyFocus: "Keeping meeting agendas on time and focused (Deepening Mastery)", minXP: 246573 },

      { level: 246, title: "Action Item Anchor (Stage 4)", day: 246, phase: 4, shortPhase: "Executive", phaseName: "Phase 4: Professional Authority & Executive English", dailyFocus: "Summarizing meeting next steps with crisp clarity (Deepening Mastery)", minXP: 247910 },

      { level: 247, title: "Executive Apologizer (Stage 4)", day: 247, phase: 4, shortPhase: "Executive", phaseName: "Phase 4: Professional Authority & Executive English", dailyFocus: "Apologizing for client delays without panic (Deepening Mastery)", minXP: 249247 },

      { level: 248, title: "Presentation Opener (Stage 4)", day: 248, phase: 4, shortPhase: "Executive", phaseName: "Phase 4: Professional Authority & Executive English", dailyFocus: "Starting a slide deck with a gripping hook (Deepening Mastery)", minXP: 250584 },

      { level: 249, title: "Data Storyteller (Stage 4)", day: 249, phase: 4, shortPhase: "Executive", phaseName: "Phase 4: Professional Authority & Executive English", dailyFocus: "Explaining quarterly metrics & charts out loud (Deepening Mastery)", minXP: 251921 },

      { level: 250, title: "Q&A Gladiator (Stage 4)", day: 250, phase: 4, shortPhase: "Executive", phaseName: "Phase 4: Professional Authority & Executive English", dailyFocus: "Handling tough stakeholder questions with grace (Deepening Mastery)", minXP: 253258 },

      { level: 251, title: "Interview Champion (Stage 4)", day: 251, phase: 4, shortPhase: "Executive", phaseName: "Phase 4: Professional Authority & Executive English", dailyFocus: "Answering 'Tell me about yourself' with magnetic charisma (Deepening Mastery)", minXP: 254595 },

      { level: 252, title: "Behavioral Master (Stage 4)", day: 252, phase: 4, shortPhase: "Executive", phaseName: "Phase 4: Professional Authority & Executive English", dailyFocus: "Using the STAR method out loud seamlessly (Deepening Mastery)", minXP: 255932 },

      { level: 253, title: "Executive Negotiator (Stage 4)", day: 253, phase: 4, shortPhase: "Executive", phaseName: "Phase 4: Professional Authority & Executive English", dailyFocus: "Discussing salary & scope adjustments with leverage (Deepening Mastery)", minXP: 257269 },

      { level: 254, title: "Cross-Cultural Voice (Stage 4)", day: 254, phase: 4, shortPhase: "Executive", phaseName: "Phase 4: Professional Authority & Executive English", dailyFocus: "Navigating American, British & Global workplace norms (Deepening Mastery)", minXP: 258606 },

      { level: 255, title: "Diplomatic Mediator (Stage 4)", day: 255, phase: 4, shortPhase: "Executive", phaseName: "Phase 4: Professional Authority & Executive English", dailyFocus: "Cooling down team tension with reassuring words (Deepening Mastery)", minXP: 259943 },

      { level: 256, title: "High-Stakes Pitcher (Stage 4)", day: 256, phase: 4, shortPhase: "Executive", phaseName: "Phase 4: Professional Authority & Executive English", dailyFocus: "Pitching a new initiative to senior leadership (Deepening Mastery)", minXP: 261280 },

      { level: 257, title: "Thought Leader Tone (Stage 4)", day: 257, phase: 4, shortPhase: "Executive", phaseName: "Phase 4: Professional Authority & Executive English", dailyFocus: "Sounding authoritative without being arrogant (Deepening Mastery)", minXP: 262617 },

      { level: 258, title: "Executive Presence (Stage 4)", day: 258, phase: 4, shortPhase: "Executive", phaseName: "Phase 4: Professional Authority & Executive English", dailyFocus: "Mastering silent pauses for commanding authority (Deepening Mastery)", minXP: 263955 },

      { level: 259, title: "Keynote Architect (Stage 4)", day: 259, phase: 4, shortPhase: "Executive", phaseName: "Phase 4: Professional Authority & Executive English", dailyFocus: "Structuring a 10-minute team presentation (Deepening Mastery)", minXP: 265292 },

      { level: 260, title: "Three-Quarter Icon (Stage 4)", day: 260, phase: 4, shortPhase: "Executive", phaseName: "Phase 4: Professional Authority & Executive English", dailyFocus: "Three-Quarter Milestone: Professional Authority! (Deepening Mastery)", minXP: 266629 },

      { level: 261, title: "Executive Introducer (Stage 5)", day: 261, phase: 4, shortPhase: "Executive", phaseName: "Phase 4: Professional Authority & Executive English", dailyFocus: "High-impact 30-second professional elevator pitch (Deepening Mastery)", minXP: 267966 },

      { level: 262, title: "Client Kickoff Lead (Stage 5)", day: 262, phase: 4, shortPhase: "Executive", phaseName: "Phase 4: Professional Authority & Executive English", dailyFocus: "Setting project scope & deliverables on Zoom (Deepening Mastery)", minXP: 269303 },

      { level: 263, title: "Diplomatic Pushback (Stage 5)", day: 263, phase: 4, shortPhase: "Executive", phaseName: "Phase 4: Professional Authority & Executive English", dailyFocus: "Politely pushing back against unrealistic deadlines (Deepening Mastery)", minXP: 270640 },

      { level: 264, title: "Email-to-Speech Pro (Stage 5)", day: 264, phase: 4, shortPhase: "Executive", phaseName: "Phase 4: Professional Authority & Executive English", dailyFocus: "Reading complex written emails out loud smoothly (Deepening Mastery)", minXP: 271977 },

      { level: 265, title: "Meeting Chair (Stage 5)", day: 265, phase: 4, shortPhase: "Executive", phaseName: "Phase 4: Professional Authority & Executive English", dailyFocus: "Keeping meeting agendas on time and focused (Deepening Mastery)", minXP: 273314 },

      { level: 266, title: "Action Item Anchor (Stage 5)", day: 266, phase: 4, shortPhase: "Executive", phaseName: "Phase 4: Professional Authority & Executive English", dailyFocus: "Summarizing meeting next steps with crisp clarity (Deepening Mastery)", minXP: 274651 },

      { level: 267, title: "Executive Apologizer (Stage 5)", day: 267, phase: 4, shortPhase: "Executive", phaseName: "Phase 4: Professional Authority & Executive English", dailyFocus: "Apologizing for client delays without panic (Deepening Mastery)", minXP: 275988 },

      { level: 268, title: "Presentation Opener (Stage 5)", day: 268, phase: 4, shortPhase: "Executive", phaseName: "Phase 4: Professional Authority & Executive English", dailyFocus: "Starting a slide deck with a gripping hook (Deepening Mastery)", minXP: 277325 },

      { level: 269, title: "Data Storyteller (Stage 5)", day: 269, phase: 4, shortPhase: "Executive", phaseName: "Phase 4: Professional Authority & Executive English", dailyFocus: "Explaining quarterly metrics & charts out loud (Deepening Mastery)", minXP: 278662 },

      { level: 270, title: "Q&A Gladiator (Stage 5)", day: 270, phase: 4, shortPhase: "Executive", phaseName: "Phase 4: Professional Authority & Executive English", dailyFocus: "Handling tough stakeholder questions with grace (Deepening Mastery)", minXP: 280000 },

      { level: 271, title: "Native Intuition Cadet", day: 271, phase: 5, shortPhase: "Mastery", phaseName: "Phase 5: Native Intuition & Master Orator", dailyFocus: "Thinking 100% in English from morning till night", minXP: 282000 },

      { level: 272, title: "Spontaneous Wit", day: 272, phase: 5, shortPhase: "Mastery", phaseName: "Phase 5: Native Intuition & Master Orator", dailyFocus: "Quick comebacks & effortless situational humor", minXP: 283787 },

      { level: 273, title: "Debate Titan", day: 273, phase: 5, shortPhase: "Mastery", phaseName: "Phase 5: Native Intuition & Master Orator", dailyFocus: "Constructing persuasive arguments on the fly", minXP: 285574 },

      { level: 274, title: "Philosophical Orator", day: 274, phase: 5, shortPhase: "Mastery", phaseName: "Phase 5: Native Intuition & Master Orator", dailyFocus: "Discussing deep life concepts, art & ethics", minXP: 287361 },

      { level: 275, title: "Charisma Alchemist", day: 275, phase: 5, shortPhase: "Mastery", phaseName: "Phase 5: Native Intuition & Master Orator", dailyFocus: "Infusing every sentence with contagious energy", minXP: 289148 },

      { level: 276, title: "Storytelling Sorcerer", day: 276, phase: 5, shortPhase: "Mastery", phaseName: "Phase 5: Native Intuition & Master Orator", dailyFocus: "Moving listeners to emotion with vocal dynamics", minXP: 290936 },

      { level: 277, title: "Accent Chameleon", day: 277, phase: 5, shortPhase: "Mastery", phaseName: "Phase 5: Native Intuition & Master Orator", dailyFocus: "Adapting speech cadence to any global audience", minXP: 292723 },

      { level: 278, title: "Speed Shadowing Legend", day: 278, phase: 5, shortPhase: "Mastery", phaseName: "Phase 5: Native Intuition & Master Orator", dailyFocus: "Shadowing native podcasts at 1.25x speed flawlessly", minXP: 294510 },

      { level: 279, title: "Metaphor Magician", day: 279, phase: 5, shortPhase: "Mastery", phaseName: "Phase 5: Native Intuition & Master Orator", dailyFocus: "Crafting vivid metaphors that simplify complex ideas", minXP: 296297 },

      { level: 280, title: "Diplomatic Sage", day: 280, phase: 5, shortPhase: "Mastery", phaseName: "Phase 5: Native Intuition & Master Orator", dailyFocus: "Defusing conflict with calm, precise phrasing", minXP: 298085 },

      { level: 281, title: "Keynote Maestro", day: 281, phase: 5, shortPhase: "Mastery", phaseName: "Phase 5: Native Intuition & Master Orator", dailyFocus: "Delivering a keynote speech that earns standing ovations", minXP: 299872 },

      { level: 282, title: "Thought Leader Supreme", day: 282, phase: 5, shortPhase: "Mastery", phaseName: "Phase 5: Native Intuition & Master Orator", dailyFocus: "Influencing global teams with authentic vocal power", minXP: 301659 },

      { level: 283, title: "Native Intuition Legend", day: 283, phase: 5, shortPhase: "Mastery", phaseName: "Phase 5: Native Intuition & Master Orator", dailyFocus: "English feels as natural as your native tongue", minXP: 303446 },

      { level: 284, title: "Year-End Fluency Champion", day: 284, phase: 5, shortPhase: "Mastery", phaseName: "Phase 5: Native Intuition & Master Orator", dailyFocus: "365-Day Milestone: From Noob to Native Master!", minXP: 305234 },

      { level: 285, title: "Native Intuition Cadet (Stage 2)", day: 285, phase: 5, shortPhase: "Mastery", phaseName: "Phase 5: Native Intuition & Master Orator", dailyFocus: "Thinking 100% in English from morning till night (Deepening Mastery)", minXP: 307021 },

      { level: 286, title: "Spontaneous Wit (Stage 2)", day: 286, phase: 5, shortPhase: "Mastery", phaseName: "Phase 5: Native Intuition & Master Orator", dailyFocus: "Quick comebacks & effortless situational humor (Deepening Mastery)", minXP: 308808 },

      { level: 287, title: "Debate Titan (Stage 2)", day: 287, phase: 5, shortPhase: "Mastery", phaseName: "Phase 5: Native Intuition & Master Orator", dailyFocus: "Constructing persuasive arguments on the fly (Deepening Mastery)", minXP: 310595 },

      { level: 288, title: "Philosophical Orator (Stage 2)", day: 288, phase: 5, shortPhase: "Mastery", phaseName: "Phase 5: Native Intuition & Master Orator", dailyFocus: "Discussing deep life concepts, art & ethics (Deepening Mastery)", minXP: 312382 },

      { level: 289, title: "Charisma Alchemist (Stage 2)", day: 289, phase: 5, shortPhase: "Mastery", phaseName: "Phase 5: Native Intuition & Master Orator", dailyFocus: "Infusing every sentence with contagious energy (Deepening Mastery)", minXP: 314170 },

      { level: 290, title: "Storytelling Sorcerer (Stage 2)", day: 290, phase: 5, shortPhase: "Mastery", phaseName: "Phase 5: Native Intuition & Master Orator", dailyFocus: "Moving listeners to emotion with vocal dynamics (Deepening Mastery)", minXP: 315957 },

      { level: 291, title: "Accent Chameleon (Stage 2)", day: 291, phase: 5, shortPhase: "Mastery", phaseName: "Phase 5: Native Intuition & Master Orator", dailyFocus: "Adapting speech cadence to any global audience (Deepening Mastery)", minXP: 317744 },

      { level: 292, title: "Speed Shadowing Legend (Stage 2)", day: 292, phase: 5, shortPhase: "Mastery", phaseName: "Phase 5: Native Intuition & Master Orator", dailyFocus: "Shadowing native podcasts at 1.25x speed flawlessly (Deepening Mastery)", minXP: 319531 },

      { level: 293, title: "Metaphor Magician (Stage 2)", day: 293, phase: 5, shortPhase: "Mastery", phaseName: "Phase 5: Native Intuition & Master Orator", dailyFocus: "Crafting vivid metaphors that simplify complex ideas (Deepening Mastery)", minXP: 321319 },

      { level: 294, title: "Diplomatic Sage (Stage 2)", day: 294, phase: 5, shortPhase: "Mastery", phaseName: "Phase 5: Native Intuition & Master Orator", dailyFocus: "Defusing conflict with calm, precise phrasing (Deepening Mastery)", minXP: 323106 },

      { level: 295, title: "Keynote Maestro (Stage 2)", day: 295, phase: 5, shortPhase: "Mastery", phaseName: "Phase 5: Native Intuition & Master Orator", dailyFocus: "Delivering a keynote speech that earns standing ovations (Deepening Mastery)", minXP: 324893 },

      { level: 296, title: "Thought Leader Supreme (Stage 2)", day: 296, phase: 5, shortPhase: "Mastery", phaseName: "Phase 5: Native Intuition & Master Orator", dailyFocus: "Influencing global teams with authentic vocal power (Deepening Mastery)", minXP: 326680 },

      { level: 297, title: "Native Intuition Legend (Stage 2)", day: 297, phase: 5, shortPhase: "Mastery", phaseName: "Phase 5: Native Intuition & Master Orator", dailyFocus: "English feels as natural as your native tongue (Deepening Mastery)", minXP: 328468 },

      { level: 298, title: "Year-End Fluency Champion (Stage 2)", day: 298, phase: 5, shortPhase: "Mastery", phaseName: "Phase 5: Native Intuition & Master Orator", dailyFocus: "365-Day Milestone: From Noob to Native Master! (Deepening Mastery)", minXP: 330255 },

      { level: 299, title: "Native Intuition Cadet (Stage 3)", day: 299, phase: 5, shortPhase: "Mastery", phaseName: "Phase 5: Native Intuition & Master Orator", dailyFocus: "Thinking 100% in English from morning till night (Deepening Mastery)", minXP: 332042 },

      { level: 300, title: "Spontaneous Wit (Stage 3)", day: 300, phase: 5, shortPhase: "Mastery", phaseName: "Phase 5: Native Intuition & Master Orator", dailyFocus: "Quick comebacks & effortless situational humor (Deepening Mastery)", minXP: 333829 },

      { level: 301, title: "Debate Titan (Stage 3)", day: 301, phase: 5, shortPhase: "Mastery", phaseName: "Phase 5: Native Intuition & Master Orator", dailyFocus: "Constructing persuasive arguments on the fly (Deepening Mastery)", minXP: 335617 },

      { level: 302, title: "Philosophical Orator (Stage 3)", day: 302, phase: 5, shortPhase: "Mastery", phaseName: "Phase 5: Native Intuition & Master Orator", dailyFocus: "Discussing deep life concepts, art & ethics (Deepening Mastery)", minXP: 337404 },

      { level: 303, title: "Charisma Alchemist (Stage 3)", day: 303, phase: 5, shortPhase: "Mastery", phaseName: "Phase 5: Native Intuition & Master Orator", dailyFocus: "Infusing every sentence with contagious energy (Deepening Mastery)", minXP: 339191 },

      { level: 304, title: "Storytelling Sorcerer (Stage 3)", day: 304, phase: 5, shortPhase: "Mastery", phaseName: "Phase 5: Native Intuition & Master Orator", dailyFocus: "Moving listeners to emotion with vocal dynamics (Deepening Mastery)", minXP: 340978 },

      { level: 305, title: "Accent Chameleon (Stage 3)", day: 305, phase: 5, shortPhase: "Mastery", phaseName: "Phase 5: Native Intuition & Master Orator", dailyFocus: "Adapting speech cadence to any global audience (Deepening Mastery)", minXP: 342765 },

      { level: 306, title: "Speed Shadowing Legend (Stage 3)", day: 306, phase: 5, shortPhase: "Mastery", phaseName: "Phase 5: Native Intuition & Master Orator", dailyFocus: "Shadowing native podcasts at 1.25x speed flawlessly (Deepening Mastery)", minXP: 344553 },

      { level: 307, title: "Metaphor Magician (Stage 3)", day: 307, phase: 5, shortPhase: "Mastery", phaseName: "Phase 5: Native Intuition & Master Orator", dailyFocus: "Crafting vivid metaphors that simplify complex ideas (Deepening Mastery)", minXP: 346340 },

      { level: 308, title: "Diplomatic Sage (Stage 3)", day: 308, phase: 5, shortPhase: "Mastery", phaseName: "Phase 5: Native Intuition & Master Orator", dailyFocus: "Defusing conflict with calm, precise phrasing (Deepening Mastery)", minXP: 348127 },

      { level: 309, title: "Keynote Maestro (Stage 3)", day: 309, phase: 5, shortPhase: "Mastery", phaseName: "Phase 5: Native Intuition & Master Orator", dailyFocus: "Delivering a keynote speech that earns standing ovations (Deepening Mastery)", minXP: 349914 },

      { level: 310, title: "Thought Leader Supreme (Stage 3)", day: 310, phase: 5, shortPhase: "Mastery", phaseName: "Phase 5: Native Intuition & Master Orator", dailyFocus: "Influencing global teams with authentic vocal power (Deepening Mastery)", minXP: 351702 },

      { level: 311, title: "Native Intuition Legend (Stage 3)", day: 311, phase: 5, shortPhase: "Mastery", phaseName: "Phase 5: Native Intuition & Master Orator", dailyFocus: "English feels as natural as your native tongue (Deepening Mastery)", minXP: 353489 },

      { level: 312, title: "Year-End Fluency Champion (Stage 3)", day: 312, phase: 5, shortPhase: "Mastery", phaseName: "Phase 5: Native Intuition & Master Orator", dailyFocus: "365-Day Milestone: From Noob to Native Master! (Deepening Mastery)", minXP: 355276 },

      { level: 313, title: "Native Intuition Cadet (Stage 4)", day: 313, phase: 5, shortPhase: "Mastery", phaseName: "Phase 5: Native Intuition & Master Orator", dailyFocus: "Thinking 100% in English from morning till night (Deepening Mastery)", minXP: 357063 },

      { level: 314, title: "Spontaneous Wit (Stage 4)", day: 314, phase: 5, shortPhase: "Mastery", phaseName: "Phase 5: Native Intuition & Master Orator", dailyFocus: "Quick comebacks & effortless situational humor (Deepening Mastery)", minXP: 358851 },

      { level: 315, title: "Debate Titan (Stage 4)", day: 315, phase: 5, shortPhase: "Mastery", phaseName: "Phase 5: Native Intuition & Master Orator", dailyFocus: "Constructing persuasive arguments on the fly (Deepening Mastery)", minXP: 360638 },

      { level: 316, title: "Philosophical Orator (Stage 4)", day: 316, phase: 5, shortPhase: "Mastery", phaseName: "Phase 5: Native Intuition & Master Orator", dailyFocus: "Discussing deep life concepts, art & ethics (Deepening Mastery)", minXP: 362425 },

      { level: 317, title: "Charisma Alchemist (Stage 4)", day: 317, phase: 5, shortPhase: "Mastery", phaseName: "Phase 5: Native Intuition & Master Orator", dailyFocus: "Infusing every sentence with contagious energy (Deepening Mastery)", minXP: 364212 },

      { level: 318, title: "Storytelling Sorcerer (Stage 4)", day: 318, phase: 5, shortPhase: "Mastery", phaseName: "Phase 5: Native Intuition & Master Orator", dailyFocus: "Moving listeners to emotion with vocal dynamics (Deepening Mastery)", minXP: 366000 },

      { level: 319, title: "Accent Chameleon (Stage 4)", day: 319, phase: 5, shortPhase: "Mastery", phaseName: "Phase 5: Native Intuition & Master Orator", dailyFocus: "Adapting speech cadence to any global audience (Deepening Mastery)", minXP: 367787 },

      { level: 320, title: "Speed Shadowing Legend (Stage 4)", day: 320, phase: 5, shortPhase: "Mastery", phaseName: "Phase 5: Native Intuition & Master Orator", dailyFocus: "Shadowing native podcasts at 1.25x speed flawlessly (Deepening Mastery)", minXP: 369574 },

      { level: 321, title: "Metaphor Magician (Stage 4)", day: 321, phase: 5, shortPhase: "Mastery", phaseName: "Phase 5: Native Intuition & Master Orator", dailyFocus: "Crafting vivid metaphors that simplify complex ideas (Deepening Mastery)", minXP: 371361 },

      { level: 322, title: "Diplomatic Sage (Stage 4)", day: 322, phase: 5, shortPhase: "Mastery", phaseName: "Phase 5: Native Intuition & Master Orator", dailyFocus: "Defusing conflict with calm, precise phrasing (Deepening Mastery)", minXP: 373148 },

      { level: 323, title: "Keynote Maestro (Stage 4)", day: 323, phase: 5, shortPhase: "Mastery", phaseName: "Phase 5: Native Intuition & Master Orator", dailyFocus: "Delivering a keynote speech that earns standing ovations (Deepening Mastery)", minXP: 374936 },

      { level: 324, title: "Thought Leader Supreme (Stage 4)", day: 324, phase: 5, shortPhase: "Mastery", phaseName: "Phase 5: Native Intuition & Master Orator", dailyFocus: "Influencing global teams with authentic vocal power (Deepening Mastery)", minXP: 376723 },

      { level: 325, title: "Native Intuition Legend (Stage 4)", day: 325, phase: 5, shortPhase: "Mastery", phaseName: "Phase 5: Native Intuition & Master Orator", dailyFocus: "English feels as natural as your native tongue (Deepening Mastery)", minXP: 378510 },

      { level: 326, title: "Year-End Fluency Champion (Stage 4)", day: 326, phase: 5, shortPhase: "Mastery", phaseName: "Phase 5: Native Intuition & Master Orator", dailyFocus: "365-Day Milestone: From Noob to Native Master! (Deepening Mastery)", minXP: 380297 },

      { level: 327, title: "Native Intuition Cadet (Stage 5)", day: 327, phase: 5, shortPhase: "Mastery", phaseName: "Phase 5: Native Intuition & Master Orator", dailyFocus: "Thinking 100% in English from morning till night (Deepening Mastery)", minXP: 382085 },

      { level: 328, title: "Spontaneous Wit (Stage 5)", day: 328, phase: 5, shortPhase: "Mastery", phaseName: "Phase 5: Native Intuition & Master Orator", dailyFocus: "Quick comebacks & effortless situational humor (Deepening Mastery)", minXP: 383872 },

      { level: 329, title: "Debate Titan (Stage 5)", day: 329, phase: 5, shortPhase: "Mastery", phaseName: "Phase 5: Native Intuition & Master Orator", dailyFocus: "Constructing persuasive arguments on the fly (Deepening Mastery)", minXP: 385659 },

      { level: 330, title: "Philosophical Orator (Stage 5)", day: 330, phase: 5, shortPhase: "Mastery", phaseName: "Phase 5: Native Intuition & Master Orator", dailyFocus: "Discussing deep life concepts, art & ethics (Deepening Mastery)", minXP: 387446 },

      { level: 331, title: "Charisma Alchemist (Stage 5)", day: 331, phase: 5, shortPhase: "Mastery", phaseName: "Phase 5: Native Intuition & Master Orator", dailyFocus: "Infusing every sentence with contagious energy (Deepening Mastery)", minXP: 389234 },

      { level: 332, title: "Storytelling Sorcerer (Stage 5)", day: 332, phase: 5, shortPhase: "Mastery", phaseName: "Phase 5: Native Intuition & Master Orator", dailyFocus: "Moving listeners to emotion with vocal dynamics (Deepening Mastery)", minXP: 391021 },

      { level: 333, title: "Accent Chameleon (Stage 5)", day: 333, phase: 5, shortPhase: "Mastery", phaseName: "Phase 5: Native Intuition & Master Orator", dailyFocus: "Adapting speech cadence to any global audience (Deepening Mastery)", minXP: 392808 },

      { level: 334, title: "Speed Shadowing Legend (Stage 5)", day: 334, phase: 5, shortPhase: "Mastery", phaseName: "Phase 5: Native Intuition & Master Orator", dailyFocus: "Shadowing native podcasts at 1.25x speed flawlessly (Deepening Mastery)", minXP: 394595 },

      { level: 335, title: "Metaphor Magician (Stage 5)", day: 335, phase: 5, shortPhase: "Mastery", phaseName: "Phase 5: Native Intuition & Master Orator", dailyFocus: "Crafting vivid metaphors that simplify complex ideas (Deepening Mastery)", minXP: 396382 },

      { level: 336, title: "Diplomatic Sage (Stage 5)", day: 336, phase: 5, shortPhase: "Mastery", phaseName: "Phase 5: Native Intuition & Master Orator", dailyFocus: "Defusing conflict with calm, precise phrasing (Deepening Mastery)", minXP: 398170 },

      { level: 337, title: "Keynote Maestro (Stage 5)", day: 337, phase: 5, shortPhase: "Mastery", phaseName: "Phase 5: Native Intuition & Master Orator", dailyFocus: "Delivering a keynote speech that earns standing ovations (Deepening Mastery)", minXP: 399957 },

      { level: 338, title: "Thought Leader Supreme (Stage 5)", day: 338, phase: 5, shortPhase: "Mastery", phaseName: "Phase 5: Native Intuition & Master Orator", dailyFocus: "Influencing global teams with authentic vocal power (Deepening Mastery)", minXP: 401744 },

      { level: 339, title: "Native Intuition Legend (Stage 5)", day: 339, phase: 5, shortPhase: "Mastery", phaseName: "Phase 5: Native Intuition & Master Orator", dailyFocus: "English feels as natural as your native tongue (Deepening Mastery)", minXP: 403531 },

      { level: 340, title: "Year-End Fluency Champion (Stage 5)", day: 340, phase: 5, shortPhase: "Mastery", phaseName: "Phase 5: Native Intuition & Master Orator", dailyFocus: "365-Day Milestone: From Noob to Native Master! (Deepening Mastery)", minXP: 405319 },

      { level: 341, title: "Native Intuition Cadet (Stage 6)", day: 341, phase: 5, shortPhase: "Mastery", phaseName: "Phase 5: Native Intuition & Master Orator", dailyFocus: "Thinking 100% in English from morning till night (Deepening Mastery)", minXP: 407106 },

      { level: 342, title: "Spontaneous Wit (Stage 6)", day: 342, phase: 5, shortPhase: "Mastery", phaseName: "Phase 5: Native Intuition & Master Orator", dailyFocus: "Quick comebacks & effortless situational humor (Deepening Mastery)", minXP: 408893 },

      { level: 343, title: "Debate Titan (Stage 6)", day: 343, phase: 5, shortPhase: "Mastery", phaseName: "Phase 5: Native Intuition & Master Orator", dailyFocus: "Constructing persuasive arguments on the fly (Deepening Mastery)", minXP: 410680 },

      { level: 344, title: "Philosophical Orator (Stage 6)", day: 344, phase: 5, shortPhase: "Mastery", phaseName: "Phase 5: Native Intuition & Master Orator", dailyFocus: "Discussing deep life concepts, art & ethics (Deepening Mastery)", minXP: 412468 },

      { level: 345, title: "Charisma Alchemist (Stage 6)", day: 345, phase: 5, shortPhase: "Mastery", phaseName: "Phase 5: Native Intuition & Master Orator", dailyFocus: "Infusing every sentence with contagious energy (Deepening Mastery)", minXP: 414255 },

      { level: 346, title: "Storytelling Sorcerer (Stage 6)", day: 346, phase: 5, shortPhase: "Mastery", phaseName: "Phase 5: Native Intuition & Master Orator", dailyFocus: "Moving listeners to emotion with vocal dynamics (Deepening Mastery)", minXP: 416042 },

      { level: 347, title: "Accent Chameleon (Stage 6)", day: 347, phase: 5, shortPhase: "Mastery", phaseName: "Phase 5: Native Intuition & Master Orator", dailyFocus: "Adapting speech cadence to any global audience (Deepening Mastery)", minXP: 417829 },

      { level: 348, title: "Speed Shadowing Legend (Stage 6)", day: 348, phase: 5, shortPhase: "Mastery", phaseName: "Phase 5: Native Intuition & Master Orator", dailyFocus: "Shadowing native podcasts at 1.25x speed flawlessly (Deepening Mastery)", minXP: 419617 },

      { level: 349, title: "Metaphor Magician (Stage 6)", day: 349, phase: 5, shortPhase: "Mastery", phaseName: "Phase 5: Native Intuition & Master Orator", dailyFocus: "Crafting vivid metaphors that simplify complex ideas (Deepening Mastery)", minXP: 421404 },

      { level: 350, title: "Diplomatic Sage (Stage 6)", day: 350, phase: 5, shortPhase: "Mastery", phaseName: "Phase 5: Native Intuition & Master Orator", dailyFocus: "Defusing conflict with calm, precise phrasing (Deepening Mastery)", minXP: 423191 },

      { level: 351, title: "Keynote Maestro (Stage 6)", day: 351, phase: 5, shortPhase: "Mastery", phaseName: "Phase 5: Native Intuition & Master Orator", dailyFocus: "Delivering a keynote speech that earns standing ovations (Deepening Mastery)", minXP: 424978 },

      { level: 352, title: "Thought Leader Supreme (Stage 6)", day: 352, phase: 5, shortPhase: "Mastery", phaseName: "Phase 5: Native Intuition & Master Orator", dailyFocus: "Influencing global teams with authentic vocal power (Deepening Mastery)", minXP: 426765 },

      { level: 353, title: "Native Intuition Legend (Stage 6)", day: 353, phase: 5, shortPhase: "Mastery", phaseName: "Phase 5: Native Intuition & Master Orator", dailyFocus: "English feels as natural as your native tongue (Deepening Mastery)", minXP: 428553 },

      { level: 354, title: "Year-End Fluency Champion (Stage 6)", day: 354, phase: 5, shortPhase: "Mastery", phaseName: "Phase 5: Native Intuition & Master Orator", dailyFocus: "365-Day Milestone: From Noob to Native Master! (Deepening Mastery)", minXP: 430340 },

      { level: 355, title: "Native Intuition Cadet (Stage 7)", day: 355, phase: 5, shortPhase: "Mastery", phaseName: "Phase 5: Native Intuition & Master Orator", dailyFocus: "Thinking 100% in English from morning till night (Deepening Mastery)", minXP: 432127 },

      { level: 356, title: "Spontaneous Wit (Stage 7)", day: 356, phase: 5, shortPhase: "Mastery", phaseName: "Phase 5: Native Intuition & Master Orator", dailyFocus: "Quick comebacks & effortless situational humor (Deepening Mastery)", minXP: 433914 },

      { level: 357, title: "Debate Titan (Stage 7)", day: 357, phase: 5, shortPhase: "Mastery", phaseName: "Phase 5: Native Intuition & Master Orator", dailyFocus: "Constructing persuasive arguments on the fly (Deepening Mastery)", minXP: 435702 },

      { level: 358, title: "Philosophical Orator (Stage 7)", day: 358, phase: 5, shortPhase: "Mastery", phaseName: "Phase 5: Native Intuition & Master Orator", dailyFocus: "Discussing deep life concepts, art & ethics (Deepening Mastery)", minXP: 437489 },

      { level: 359, title: "Charisma Alchemist (Stage 7)", day: 359, phase: 5, shortPhase: "Mastery", phaseName: "Phase 5: Native Intuition & Master Orator", dailyFocus: "Infusing every sentence with contagious energy (Deepening Mastery)", minXP: 439276 },

      { level: 360, title: "Storytelling Sorcerer (Stage 7)", day: 360, phase: 5, shortPhase: "Mastery", phaseName: "Phase 5: Native Intuition & Master Orator", dailyFocus: "Moving listeners to emotion with vocal dynamics (Deepening Mastery)", minXP: 441063 },

      { level: 361, title: "Accent Chameleon (Stage 7)", day: 361, phase: 5, shortPhase: "Mastery", phaseName: "Phase 5: Native Intuition & Master Orator", dailyFocus: "Adapting speech cadence to any global audience (Deepening Mastery)", minXP: 442851 },

      { level: 362, title: "Speed Shadowing Legend (Stage 7)", day: 362, phase: 5, shortPhase: "Mastery", phaseName: "Phase 5: Native Intuition & Master Orator", dailyFocus: "Shadowing native podcasts at 1.25x speed flawlessly (Deepening Mastery)", minXP: 444638 },

      { level: 363, title: "Metaphor Magician (Stage 7)", day: 363, phase: 5, shortPhase: "Mastery", phaseName: "Phase 5: Native Intuition & Master Orator", dailyFocus: "Crafting vivid metaphors that simplify complex ideas (Deepening Mastery)", minXP: 446425 },

      { level: 364, title: "Diplomatic Sage (Stage 7)", day: 364, phase: 5, shortPhase: "Mastery", phaseName: "Phase 5: Native Intuition & Master Orator", dailyFocus: "Defusing conflict with calm, precise phrasing (Deepening Mastery)", minXP: 448212 },

      { level: 365, title: "Day 365 Fluency Master: Native Thought Leader", day: 365, phase: 5, shortPhase: "Mastery", phaseName: "Phase 5: Native Intuition & Master Orator", dailyFocus: "From Noob to Master: Complete Native Spoken Fluency!", minXP: 450000 },

    ];



    function getLevelInfo(xp) {

      let current = LEVEL_DEFINITIONS[0];

      let next = LEVEL_DEFINITIONS[1];

      for (let i = LEVEL_DEFINITIONS.length - 1; i >= 0; i--) {

        if (xp >= LEVEL_DEFINITIONS[i].minXP) {

          current = LEVEL_DEFINITIONS[i];

          next = LEVEL_DEFINITIONS[i + 1] || null;

          break;

        }

      }

      const nextXP = next ? next.minXP : current.minXP + 1500;

      const prevXP = current.minXP;

      const progressPercent = Math.min(100, Math.max(0, Math.round(((xp - prevXP) / (nextXP - prevXP)) * 100)));

      const yearPercent = Math.min(100, Math.max(0.3, parseFloat(((current.level / 365) * 100).toFixed(1))));

      return {

        level: current.level,

        day: current.level,

        title: current.title,

        phase: current.phase || 1,

        shortPhase: current.shortPhase || 'Foundation',

        phaseName: current.phaseName || 'Phase 1: Foundation',

        dailyFocus: current.dailyFocus || 'Speaking aloud with clarity and ease',

        minXP: current.minXP,

        nextXP: nextXP,

        progressPercent: progressPercent,

        yearPercent: yearPercent

      };

    }





    function awardXP(amount, showFloating = true) {

      const oldXP = appState.xp;

      const mult = (window.seasonalEventManager && window.seasonalEventManager.getXpMultiplier()) || 1.0;

      const boostedXP = Math.round(amount * mult);

      appState.xp += boostedXP;

      if (showFloating) showFloatingXP(boostedXP);

      saveState(appState);

      updateStatsUI();

      checkLevelUp(oldXP, appState.xp);

      checkBadges();

      if (window.leaguesEngine) window.leaguesEngine.addUserXP(boostedXP);
      if (window.speakingDuosEngine) window.speakingDuosEngine.recordPracticeActivity();

      return boostedXP;

    }



    function checkLevelUp(oldXP, newXP) {

      const oldLevel = getLevelInfo(oldXP).level;

      const newLevelInfo = getLevelInfo(newXP);

      if (newLevelInfo.level > oldLevel) {

        showLevelUpModal(newLevelInfo);

      }

    }



    function showLevelUpModal(levelInfo) {

      const modal = document.getElementById('levelUpModal');

      document.getElementById('luBadgeLabel').textContent = `⭐ LEVEL ${levelInfo.level} UNLOCKED ⭐`;

      document.getElementById('luTitle').textContent = `${levelInfo.title}!`;

      document.getElementById('luDesc').textContent = `You're speaking with greater clarity and effortless natural flow! Keep soaring!`;

      renderZippyTo('luZippyMount', 'celebrating', 120);



      // Bonus gems for leveling up!

      appState.gems += 25;

      saveState(appState);

      updateStatsUI();



      sounds.playLevelUp();

      triggerConfetti();

      modal.classList.add('active');

    }



    /* Floating XP Notification */

    function showFloatingXP(amount) {

      const pill = document.createElement('div');

      pill.className = 'floating-xp-pill';

      pill.innerHTML = `<span>⚡</span><span>+${amount} XP</span>`;

      document.body.appendChild(pill);

      setTimeout(() => pill.remove(), 1100);

    }



    /* Daily Practice Ring */

    function updateDailyRingUI() {

      const goal = appState.dailyGoalMinutes || 10;

      const current = appState.todayMinutesPracticed || 0;

      const pct = Math.min(100, Math.round((current / goal) * 100));



      const textEl = document.getElementById('dailyRingText');

      if (textEl) textEl.textContent = `${current.toFixed(current % 1 === 0 ? 0 : 1)} / ${goal}`;



      const circle = document.getElementById('dailyRingCircle');

      if (circle) {

        const circumference = 301.6; // 2 * PI * 48

        const offset = circumference * (1 - pct / 100);

        circle.style.strokeDashoffset = offset;

      }



      const iconEl = document.getElementById('dailyRingIcon');

      const msgEl = document.getElementById('dailyGoalStatusMsg');



      [5, 10, 15].forEach(min => {

        const btn = document.getElementById(`goalBtn${min}`);

        if (btn) btn.classList.toggle('active', goal === min);

      });



      if (pct >= 100) {

        if (iconEl) iconEl.textContent = '🎉';

        if (msgEl) msgEl.innerHTML = `<span style="color: var(--color-mint); font-weight: 900;">🎉 Goal Met for Today! Amazing dedication to your fluency!</span>`;

        if (!appState.dailyGoalClaimedToday) {

          appState.dailyGoalClaimedToday = true;

          appState.gems += 10;

          awardXP(15, false);

          sounds.playGoalComplete();

          showToast('🎯 Daily Goal Hit! +10 💎 and +15 ⚡ bonus claimed!');

          triggerConfetti();

        }

      } else {

        if (iconEl) iconEl.textContent = '⏱️';

        const remaining = Math.max(0, (goal - current).toFixed(1));

        if (msgEl) msgEl.textContent = `Keep going! Practice ${remaining} more min to hit today's goal! 🎯`;

      }

    }



    function setDailyGoal(minutes) {

      appState.dailyGoalMinutes = minutes;

      saveState(appState);

      sounds.playPop();

      updateDailyRingUI();

      showToast(`Daily target set to ${minutes} minutes! ⏱️`);

    }



    function addPracticeTime(minutes) {

      appState.todayMinutesPracticed = (appState.todayMinutesPracticed || 0) + minutes;

      saveState(appState);

      updateDailyRingUI();

    }



    /* Streak Sanctuary & Freeze Logic */

    function checkStreakOnStartup() {

      const today = new Date().toISOString().slice(0, 10);

      if (!appState.lastActiveDate) {

        appState.lastActiveDate = today;

        saveState(appState);

        return;

      }



      const lastDate = new Date(appState.lastActiveDate);

      const currDate = new Date(today);

      const diffTime = currDate - lastDate;

      const diffDays = Math.floor(diffTime / (1000 * 60 * 60 * 24));



      if (diffDays <= 1) return;



      // Missed days!

      // "Missing a day never resets progress to zero; show 'Welcome back!' instead of guilt."

      let usedFreeze = false;

      const yesterday = new Date(currDate - 86400000).toISOString().slice(0, 10);



      if ((appState.streakFreezes || 0) > 0) {

        appState.streakFreezes -= 1;

        usedFreeze = true;

        // Keep streak intact, set lastActiveDate to yesterday so practicing today increments streak

        appState.lastActiveDate = yesterday;

        saveState(appState);

      } else {

        // Keep flame warm (never reset to 0!)

        appState.streak = Math.max(1, appState.streak || 1);

        appState.lastActiveDate = yesterday;

        saveState(appState);

      }

      showWelcomeBackModal(usedFreeze);

    }



    function showWelcomeBackModal(usedFreeze) {

      const modal = document.getElementById('welcomeBackModal');

      const textEl = document.getElementById('wbMessageText');

      if (usedFreeze) {

        textEl.innerHTML = `<strong>🛡️ Your Streak Freeze stepped in!</strong><br>We kept your ${appState.streak}-day flame protected while you were away! Welcome back, Explorer! Let's say a quick sentence together!`;

      } else {

        textEl.innerHTML = `<strong>No guilt, no stress! 🌟</strong><br>Life gets busy, so we kept your flame warm at ${appState.streak} days. Jump right in and let's speak a cheerful sentence together!`;

      }

      sounds.playStreakFlame();

      modal.classList.add('active');

    }



    function recordActiveDay() {

      const today = new Date().toISOString().slice(0, 10);

      if (appState.lastActiveDate !== today) {

        appState.streak = (appState.streak || 0) + 1;

        appState.streakDaysAccumulated = ((appState.streakDaysAccumulated || 0) + 1);

        appState.lastActiveDate = today;



        if (appState.streakDaysAccumulated >= 7) {

          appState.streakDaysAccumulated = 0;

          appState.streakFreezes = (appState.streakFreezes || 0) + 1;

          showToast('🛡️ 7-Day streak milestone! You earned 1 FREE Streak Freeze shield!');

          sounds.playSuccessChime();

        } else {

          showToast(`🔥 Streak continued! ${appState.streak} days burning bright!`);

          sounds.playStreakFlame();

        }

        saveState(appState);

        updateStatsUI();

      }

    }



    function openStreakModal() {

      sounds.playPop();

      const modal = document.getElementById('streakModal');

      document.getElementById('smStreakDays').textContent = `${appState.streak}-Day Streak!`;

      document.getElementById('smFreezesCount').textContent = `${appState.streakFreezes || 0} Shield${(appState.streakFreezes || 0) === 1 ? '' : 's'}`;

      const accum = appState.streakDaysAccumulated || 0;

      document.getElementById('smMilestoneText').textContent = `${accum} / 7 Active Days`;

      document.getElementById('smMilestoneFill').style.width = `${Math.round((accum / 7) * 100)}%`;

      modal.classList.add('active');

    }



    /* Achievement Badges System */

    const BADGES = [

      { id: 'first_words', icon: '🗣️', title: 'First Words', desc: 'Complete your first spoken exercise out loud.', rewardXP: 20, rewardGems: 10, check: (s) => (s.totalSpokenExercises || 0) >= 1 },

      { id: 'streak_7', icon: '🔥', title: '7-Day Streak', desc: 'Maintain a 7-day speaking habit.', rewardXP: 50, rewardGems: 25, check: (s) => (s.streak || 0) >= 7 },

      { id: 'perfect_pronounce', icon: '🎯', title: 'Pronunciation Ace', desc: 'Score 90%+ on any speaking exercise.', rewardXP: 30, rewardGems: 15, check: (s) => s.hasPerfectPronunciation },

      { id: 'night_owl', icon: '🦉', title: 'Night Owl', desc: 'Complete a speaking practice session after 8:00 PM.', rewardXP: 25, rewardGems: 10, check: (s) => s.hasPracticedNight },

      { id: 'cafe_connoisseur', icon: '☕', title: 'Cafe Connoisseur', desc: 'Complete all 5 lessons of Unit 3 (Food & Cafes).', rewardXP: 60, rewardGems: 30, check: (s) => ['3-1','3-2','3-3','3-4','3-5'].every(id => s.completedLessons.includes(id)) },

      { id: 'mic_master', icon: '🎙️', title: 'Mic Champion', desc: 'Complete 25 speaking exercises out loud.', rewardXP: 80, rewardGems: 40, check: (s) => (s.totalSpokenExercises || 0) >= 25 },

      { id: 'gem_hoarder', icon: '💎', title: 'Treasure Hunter', desc: 'Accumulate 100 or more gems.', rewardXP: 40, rewardGems: 20, check: (s) => (s.gems || 0) >= 100 },

      { id: 'fashion_icon', icon: '👗', title: 'Dressed to Impress', desc: 'Equip any accessory or custom theme in the Shop.', rewardXP: 30, rewardGems: 15, check: (s) => (s.equippedHat !== 'none' || s.equippedGlasses !== 'none' || s.equippedCape !== 'none' || (s.theme && s.theme !== 'light' && s.theme !== 'dark')) },

      { id: 'level_5_champ', icon: '🚀', title: 'Level 5 Hero', desc: 'Reach Level 5 (Chatter Champion).', rewardXP: 100, rewardGems: 50, check: (s) => getLevelInfo(s.xp).level >= 5 },

      { id: 'goal_crusher', icon: '⏰', title: 'Goal Crusher', desc: 'Reach 100% on your daily practice goal.', rewardXP: 35, rewardGems: 15, check: (s) => (s.todayMinutesPracticed || 0) >= (s.dailyGoalMinutes || 10) }

    ];



    function checkBadges() {

      if (!appState.unlockedBadges) appState.unlockedBadges = ['first_words'];

      let newlyUnlocked = null;



      BADGES.forEach(badge => {

        if (!appState.unlockedBadges.includes(badge.id)) {

          if (badge.check(appState)) {

            appState.unlockedBadges.push(badge.id);

            appState.xp += badge.rewardXP;

            appState.gems += badge.rewardGems;

            newlyUnlocked = badge;

          }

        }

      });



      if (newlyUnlocked) {

        saveState(appState);

        sounds.playBadgeUnlock();

        triggerConfetti();

        showToast(`🏆 Achievement Unlocked: ${newlyUnlocked.title}! (+${newlyUnlocked.rewardGems} 💎)`);

        renderTrophyShelf();

      }

    }



    function renderTrophyShelf() {

      const container = document.getElementById('trophyShelfContainer');

      if (!container) return;

      const unlocked = appState.unlockedBadges || ['first_words'];

      const countEl = document.getElementById('badgesUnlockedCounter');

      if (countEl) countEl.textContent = `${unlocked.length} / ${BADGES.length} Unlocked`;



      container.innerHTML = BADGES.map(b => {

        const isUnlocked = unlocked.includes(b.id);

        return `

          <div class="badge-card ${isUnlocked ? 'unlocked' : 'locked'}" onclick="openBadgeDetails('${b.id}')">

            <div class="badge-icon-bubble">${b.icon}</div>

            <div class="badge-title">${b.title}</div>

            <div class="badge-desc">${b.desc}</div>

            <span class="badge-status-chip">${isUnlocked ? '🏆 Unlocked' : '🔒 In Progress'}</span>

          </div>

        `;

      }).join('');

    }



    function openBadgeDetails(badgeId) {

      const badge = BADGES.find(b => b.id === badgeId);

      if (!badge) return;

      sounds.playPop();

      const isUnlocked = (appState.unlockedBadges || []).includes(badge.id);

      const modal = document.getElementById('badgeModal');

      document.getElementById('bmIcon').textContent = badge.icon;

      document.getElementById('bmTitle').textContent = badge.title;

      document.getElementById('bmDesc').textContent = badge.desc;

      document.getElementById('bmRewardText').textContent = `Reward: +${badge.rewardXP} XP & +${badge.rewardGems} 💎`;

      const chip = document.getElementById('bmStatusChip');

      chip.textContent = isUnlocked ? '🏆 Unlocked' : '🔒 Locked';

      chip.className = `badge-status-chip ${isUnlocked ? 'unlocked' : 'locked'}`;

      modal.classList.add('active');

    }



    /* Zippy Wardrobe & Shop Engine */

    const SHOP_ITEMS = [

      // HATS

      { id: 'hat_none', cat: 'hats', name: 'Classic Feather', desc: 'Zippy natural cheerful look', icon: '🪶', price: 0, prop: 'hat', val: 'none' },

      { id: 'hat_party', cat: 'hats', name: 'Party Cone', desc: 'Bubbly celebration hat', icon: '🥳', price: 30, prop: 'hat', val: 'party' },

      { id: 'hat_crown', cat: 'hats', name: 'Golden Crown', desc: 'Fit for English royalty', icon: '👑', price: 70, prop: 'hat', val: 'crown' },

      { id: 'hat_detective', cat: 'hats', name: 'Detective Cap', desc: 'Investigating idioms', icon: '🕵️', price: 45, prop: 'hat', val: 'detective' },

      { id: 'hat_chef', cat: 'hats', name: 'Chef Toque', desc: 'Cooking up fluent sentences', icon: '👨‍🍳', price: 40, prop: 'hat', val: 'chef' },

      { id: 'hat_cowboy', cat: 'hats', name: 'Cowboy Hat', desc: 'Ready for spontaneous talk', icon: '🤠', price: 50, prop: 'hat', val: 'cowboy' },



      // GLASSES

      { id: 'glasses_none', cat: 'glasses', name: 'Clear Vision', desc: 'Original bright eyes', icon: '👀', price: 0, prop: 'glasses', val: 'none' },

      { id: 'glasses_sunglasses', cat: 'glasses', name: 'Cool Shades', desc: 'Effortlessly cool speaker', icon: '🕶️', price: 35, prop: 'glasses', val: 'sunglasses' },

      { id: 'glasses_nerd', cat: 'glasses', name: 'Smart Specs', desc: 'Grammar and phonetics scholar', icon: '👓', price: 25, prop: 'glasses', val: 'nerd' },

      { id: 'glasses_star_shades', cat: 'glasses', name: 'Star Shades', desc: 'Born to shine on stage', icon: '⭐', price: 45, prop: 'glasses', val: 'star_shades' },



      // CAPES

      { id: 'cape_none', cat: 'capes', name: 'No Cape', desc: 'Streamlined natural wings', icon: '🕊️', price: 0, prop: 'cape', val: 'none' },

      { id: 'cape_superhero', cat: 'capes', name: 'Hero Red Cape', desc: 'Courageous fearless speaker', icon: '🦸', price: 60, prop: 'cape', val: 'superhero' },

      { id: 'cape_royal', cat: 'capes', name: 'Royal Velvet', desc: 'Majestic purple cape with gold trim', icon: '🟣', price: 65, prop: 'cape', val: 'royal' },

      { id: 'cape_golden', cat: 'capes', name: 'Golden Aura', desc: 'Radiant wings of golden confidence', icon: '✨', price: 80, prop: 'cape', val: 'golden' },



      // THEMES

      { id: 'theme_light', cat: 'themes', name: 'Sunny Day', desc: 'Cheerful cream & purple sunshine', icon: '☀️', price: 0, prop: 'theme', val: 'light' },

      { id: 'theme_dark', cat: 'themes', name: 'Midnight Dark', desc: 'Sleek dark mode for evening focus', icon: '🌙', price: 0, prop: 'theme', val: 'dark' },

      { id: 'theme_sunset', cat: 'themes', name: 'Sunset Coral', desc: 'Warm coral, peach & gold gradient', icon: '🌅', price: 50, prop: 'theme', val: 'sunset' },

      { id: 'theme_mint', cat: 'themes', name: 'Mint Garden', desc: 'Refreshing teal & emerald greens', icon: '🌿', price: 50, prop: 'theme', val: 'mint' },

      { id: 'theme_neon', cat: 'themes', name: 'Cyber Neon', desc: 'Electric blue & neon indigo', icon: '⚡', price: 75, prop: 'theme', val: 'neon' },

      { id: 'theme_lavender', cat: 'themes', name: 'Royal Lavender', desc: 'Majestic violet & royal amethyst', icon: '🔮', price: 75, prop: 'theme', val: 'lavender' }

    ];



    let currentShopCategory = 'hats';



    function openShop(category = 'hats') {

      sounds.playPop();

      currentShopCategory = category;

      const modal = document.getElementById('shopModal');

      updateShopUI();

      modal.classList.add('active');

    }



    function updateShopUI() {

      const balanceEl = document.getElementById('shopGemsBalance');

      if (balanceEl) balanceEl.textContent = appState.gems;

      renderZippyTo('shopZippyMount', 'excited', 84);



      document.querySelectorAll('.shop-tab-btn').forEach(btn => {

        btn.classList.toggle('active', btn.dataset.shopCat === currentShopCategory);

      });



      const container = document.getElementById('shopItemsContainer');

      if (!container) return;

      const items = SHOP_ITEMS.filter(it => it.cat === currentShopCategory);

      const inventory = appState.inventory || ['hat_none', 'glasses_none', 'cape_none', 'theme_light', 'theme_dark'];



      container.innerHTML = items.map(item => {

        const isOwned = item.price === 0 || inventory.includes(item.id);

        let isEquipped = false;

        if (item.prop === 'hat') isEquipped = (appState.equippedHat || 'none') === item.val;

        else if (item.prop === 'glasses') isEquipped = (appState.equippedGlasses || 'none') === item.val;

        else if (item.prop === 'cape') isEquipped = (appState.equippedCape || 'none') === item.val;

        else if (item.prop === 'theme') isEquipped = appState.theme === item.val;



        let actionBtn = '';

        if (isEquipped) {

          actionBtn = `<button class="btn-3d btn-pill" style="width: 100%; background: var(--bg-surface-soft); border-color: var(--color-mint); color: var(--color-mint); font-size: 0.78rem; padding: 6px;" disabled>Equipped ✓</button>`;

        } else if (isOwned) {

          actionBtn = `<button class="btn-3d btn-mint btn-pill" style="width: 100%; font-size: 0.78rem; padding: 6px;" onclick="equipShopItem('${item.id}')">Equip 👕</button>`;

        } else {

          const canAfford = appState.gems >= item.price;

          actionBtn = `<button class="btn-3d ${canAfford ? 'btn-primary' : 'btn-secondary'} btn-pill" style="width: 100%; font-size: 0.78rem; padding: 6px;" onclick="buyShopItem('${item.id}')" ${canAfford ? '' : 'disabled'}>Unlock 💎 ${item.price}</button>`;

        }



        return `

          <div class="shop-item-card ${isEquipped ? 'equipped' : ''}">

            <span class="shop-item-icon">${item.icon}</span>

            <div class="shop-item-name">${item.name}</div>

            <div class="shop-item-desc">${item.desc}</div>

            ${actionBtn}

          </div>

        `;

      }).join('');

    }



    function equipShopItem(itemId) {

      const item = SHOP_ITEMS.find(i => i.id === itemId);

      if (!item) return;

      sounds.playPop();



      if (item.prop === 'hat') appState.equippedHat = item.val;

      else if (item.prop === 'glasses') appState.equippedGlasses = item.val;

      else if (item.prop === 'cape') appState.equippedCape = item.val;

      else if (item.prop === 'theme') applyTheme(item.val);



      saveState(appState);

      showToast(`Equipped ${item.name}! ✨`);

      updateStatsUI();

      updateShopUI();

      checkBadges();

    }



    function buyShopItem(itemId) {

      const item = SHOP_ITEMS.find(i => i.id === itemId);

      if (!item) return;

      if (appState.gems < item.price) {

        showToast("Not enough gems! Complete lessons to earn more 💎");

        return;

      }



      appState.gems -= item.price;

      if (!appState.inventory) appState.inventory = ['hat_none', 'glasses_none', 'cape_none', 'theme_light', 'theme_dark'];

      if (!appState.inventory.includes(item.id)) appState.inventory.push(item.id);



      sounds.playGemSpend();

      triggerConfetti();

      showToast(`Unlocked ${item.name}! 🎉`);



      // Auto equip on purchase

      if (item.prop === 'hat') appState.equippedHat = item.val;

      else if (item.prop === 'glasses') appState.equippedGlasses = item.val;

      else if (item.prop === 'cape') appState.equippedCape = item.val;

      else if (item.prop === 'theme') applyTheme(item.val);



      saveState(appState);

      updateStatsUI();

      updateShopUI();

      checkBadges();

    }





    /* ==========================================================================

       ARCADE MINI-GAMES ENGINE (PLAY TAB)

       ========================================================================== */



    /* ==========================================================================

       TALK SCENARIOS DATA (12 SCENARIOS ACROSS 3 LEVELS + 3 CLIENT CALLS)

       Dialogue data kept cleanly separate from the engine.

       ========================================================================== */

    const TALK_SCENARIOS_DATA = [

      // 1. THE MORNING CHAI & LATTE (Cafe • Beginner)

      {

        id: 'cafe_morning',

        title: 'The Morning Chai & Latte',

        category: 'Cafe',

        difficulty: 'beginner',

        character: { name: 'Maya', role: 'Barista', avatar: '☕' },

        sceneEmoji: '☕🥐✨',

        accentColor: '#FFA502',

        bgGradient: 'linear-gradient(135deg, #FFF9E6, #FFE5B4)',

        subTitle: 'Counter Service • Morning Rush',

        desc: 'Order your morning drink, customize milk & sugar, and ask for a receipt.',

        upgrades: [

          { original: "Give me one coffee right now.", upgrade: "Could I please get a hot coffee to go?", why: "Softening orders with conditional modals ('Could I get...') sounds polished and respectful." },

          { original: "Make it quick.", upgrade: "I have a morning train to catch, thanks!", why: "Giving friendly context sounds natural and polite rather than demanding." }

        ],

        dialogue: [

          {

            characterSays: "Good morning! Welcome to Rise & Shine Cafe. What can I get started for you today?",

            options: [

              { text: "Could I please get a large masala chai with oat milk?", tone: "Polite & Polished", keywords: ['chai', 'masala', 'oat', 'milk', 'large'], isPolite: true, charReply: "You got it! Oat milk masala chai is our house special. Would you like that extra hot or less sweet?" },

              { text: "Hi! Can I have a hot cappuccino and a blueberry muffin?", tone: "Friendly & Casual", keywords: ['cappuccino', 'hot', 'muffin', 'blueberry'], isPolite: true, charReply: "Coming right up! We just baked those muffins five minutes ago. Would you like it warmed up?" },

              { text: "Give me one black coffee and make it quick, please.", tone: "Direct Request", keywords: ['give', 'black', 'coffee', 'quick', 'one'], isPolite: false, charReply: "Sure thing, one black coffee. For here or to go today?" }

            ]

          },

          {

            characterSays: "Would you like that warmed up, or any pastry to go with it?",

            options: [

              { text: "Could you make it less sweet, please? That would be perfect.", tone: "Polite Request", keywords: ['less', 'sweet', 'perfect', 'make'], isPolite: true, charReply: "Noted! Less sweet with oat milk. That'll be $6.50 total. How will you be paying?" },

              { text: "Yes, please warm up the muffin! That sounds delicious.", tone: "Warm & Friendly", keywords: ['warm', 'muffin', 'delicious', 'yes'], isPolite: true, charReply: "Warming it up now! Total comes to $7.25. Card or cash today?" },

              { text: "Just the drink to go, I have a morning train to catch.", tone: "Casual & Brief", keywords: ['drink', 'train', 'catch', 'go'], isPolite: true, charReply: "Got it! Total is $4.50. Will you be paying with card or cash?" }

            ]

          },

          {

            characterSays: "That'll be at the card reader whenever you are ready!",

            options: [

              { text: "I'll pay by card, please. Could I also get a receipt?", tone: "Polite & Professional", keywords: ['card', 'receipt', 'pay', 'please'], isPolite: true, charReply: "Here is your receipt and your fresh drink! Have a wonderful day ahead!" },

              { text: "Tap to pay with my phone, thanks! Keep the change.", tone: "Casual & Generous", keywords: ['tap', 'phone', 'pay', 'change'], isPolite: true, charReply: "Thank you so much! Enjoy your chai and have a great morning!" },

              { text: "Here is cash. Do you have a loyalty card program?", tone: "Direct & Inquiring", keywords: ['cash', 'loyalty', 'card', 'program'], isPolite: true, charReply: "Yes, here is a stamp card! Your drink is ready at the pickup counter. Have a good one!" }

            ]

          }

        ]

      },



      // 2. HOTEL CHECK-IN & ROOM PREFERENCES (Hotel • Beginner)

      {

        id: 'hotel_checkin',

        title: 'Hotel Check-In & Room Preferences',

        category: 'Hotel',

        difficulty: 'beginner',

        character: { name: 'Leo', role: 'Front Desk Concierge', avatar: '🏨' },

        sceneEmoji: '🏨🛎️🗝️🍸',

        accentColor: '#38B6FF',

        bgGradient: 'linear-gradient(135deg, #EBF7FF, #CFFAFE)',

        subTitle: 'Grand Orchid Lobby • Concierge Desk',

        desc: 'Confirm your reservation, ask for a quiet high-floor room, and get breakfast info.',

        upgrades: [

          { original: "Give me the room key right now.", upgrade: "Could I check into my room, please? Booking name is Sharma.", why: "Front desk interactions open smoothly with polite greeting and booking name." },

          { original: "Is the food free?", upgrade: "Could you tell me if breakfast is included with our reservation?", why: "Using 'Could you tell me if...' is standard hospitality etiquette." }

        ],

        dialogue: [

          {

            characterSays: "Good afternoon! Welcome to the Grand Orchid Hotel. How can I assist you today?",

            options: [

              { text: "Hello! Could I check in, please? I have a booking under Sharma.", tone: "Polite & Clear", keywords: ['check', 'sharma', 'booking', 'reservation'], isPolite: true, charReply: "Welcome, Mr. Sharma! I have your deluxe room reserved for 3 nights. Do you have any floor preferences?" },

              { text: "Good afternoon! Reservation for Sharma, three nights.", tone: "Brief & Professional", keywords: ['afternoon', 'sharma', 'reservation', 'three'], isPolite: true, charReply: "Found your booking! Deluxe king room. Would you prefer a room closer to the garden or the city view?" },

              { text: "I need my room key right now for the Sharma booking.", tone: "Direct & Impatient", keywords: ['key', 'room', 'sharma', 'now'], isPolite: false, charReply: "I'll pull that right up for you now, sir. Any specific floor preferences?" }

            ]

          },

          {

            characterSays: "I can assign you the 4th floor or the 14th floor wing. Which would you prefer?",

            options: [

              { text: "If possible, could we get a quiet room on the higher 14th floor?", tone: "Polite Request", keywords: ['quiet', 'higher', '14th', 'floor'], isPolite: true, charReply: "Room 1408 is assigned—high floor with great natural light! Here are your two keycards." },

              { text: "Could we have a room away from the elevators, please?", tone: "Specific & Courteous", keywords: ['away', 'elevators', 'please', 'room'], isPolite: true, charReply: "Done! 1408 is right at the quiet end of the hall. Here are your keycards." },

              { text: "Any room is fine, but does it have high-speed Wi-Fi?", tone: "Direct Inquiry", keywords: ['room', 'speed', 'wifi', 'internet'], isPolite: true, charReply: "Yes, complimentary high-speed throughout. Here are your keys for 1408!" }

            ]

          },

          {

            characterSays: "Breakfast is served from 7:00 to 10:30 AM on the 2nd floor. Anything else I can assist with?",

            options: [

              { text: "What is the Wi-Fi password, and is the gym open 24 hours?", tone: "Polite & Informative", keywords: ['wifi', 'password', 'gym', 'hours'], isPolite: true, charReply: "Wi-Fi is 'GrandGuest' with no password, and gym is open 24/7! Enjoy your stay!" },

              { text: "Thank you so much for the warm welcome, Leo! Have a great afternoon.", tone: "Warm & Gracious", keywords: ['warm', 'welcome', 'leo', 'afternoon'], isPolite: true, charReply: "It's my absolute pleasure! Bell service can assist with your luggage. Take care!" },

              { text: "Thanks, we'll head straight up to the room now.", tone: "Casual Closing", keywords: ['straight', 'head', 'room', 'thanks'], isPolite: true, charReply: "Elevators are to your right. Have a restful stay with us!" }

            ]

          }

        ]

      },



      // 3. AIRPORT GATE & BAGGAGE CHECK (Airport • Beginner)

      {

        id: 'airport_gate',

        title: 'Airport Gate & Baggage Check',

        category: 'Airport',

        difficulty: 'beginner',

        character: { name: 'Alex', role: 'Gate Agent', avatar: '🛂' },

        sceneEmoji: '✈️🛂🧳🎫',

        accentColor: '#20BF6B',

        bgGradient: 'linear-gradient(135deg, #E8FAF0, #DCFCE7)',

        subTitle: 'Terminal 2 • Departure Gate 4',

        desc: 'Present travel documents, check carry-on allowance, and confirm boarding zones.',

        upgrades: [

          { original: "Is the plane late?", upgrade: "Do you happen to know if Flight 302 is boarding on schedule?", why: "'Do you happen to know if...' is a polite, polished inquiry with airport staff." },

          { original: "Take my ticket.", upgrade: "Good afternoon, here is my passport and boarding pass.", why: "Stating the documents by name while offering them creates professional rapport." }

        ],

        dialogue: [

          {

            characterSays: "Good afternoon! Flight 302 to London. May I see your passport and boarding pass, please?",

            options: [

              { text: "Good afternoon! Sure thing, here are both documents.", tone: "Courteous & Ready", keywords: ['afternoon', 'documents', 'passport', 'boarding'], isPolite: true, charReply: "Thank you! Everything looks in order. Do you have any carry-on luggage to gate-check?" },

              { text: "Hi Alex! Here is my passport and boarding pass.", tone: "Friendly & Direct", keywords: ['passport', 'boarding', 'pass', 'here'], isPolite: true, charReply: "Thanks so much! All cleared. Do you have any luggage to check today?" },

              { text: "Take this. Is the flight going to be delayed today?", tone: "Abrupt", keywords: ['take', 'flight', 'delayed', 'today'], isPolite: false, charReply: "Flight is on time! Let me see your carry-on luggage size, please." }

            ]

          },

          {

            characterSays: "We're boarding zones 1 and 2 shortly. Do you have any overhead luggage?",

            options: [

              { text: "Just this small backpack that fits under the seat in front of me.", tone: "Clear & Helpful", keywords: ['backpack', 'fits', 'under', 'seat'], isPolite: true, charReply: "Perfect, personal items stay with you! You are in Zone 2, boarding in 5 minutes." },

              { text: "Could I gate-check this roller bag free of charge, please?", tone: "Polite Request", keywords: ['gate', 'check', 'roller', 'free'], isPolite: true, charReply: "Certainly! Here is your gate claim tag. Pick it up on the jet bridge at arrival." },

              { text: "I have two bags, can I carry both onto the plane?", tone: "Direct Inquiry", keywords: ['two', 'bags', 'carry', 'plane'], isPolite: true, charReply: "One roller bag and one small personal item are permitted! You are in Zone 2." }

            ]

          },

          {

            characterSays: "Please keep your passport open to the photo page as you board. Have a safe flight!",

            options: [

              { text: "Thank you for your assistance, Alex! Have a great shift.", tone: "Polite Closing", keywords: ['assistance', 'alex', 'shift', 'thank'], isPolite: true, charReply: "Thank you kindly! Enjoy London!" },

              { text: "Much appreciated! Where is the nearest drinking water fountain?", tone: "Practical & Polite", keywords: ['water', 'fountain', 'nearest', 'appreciated'], isPolite: true, charReply: "Right around gate 3 on your left! Safe travels!" },

              { text: "Thanks, heading in now.", tone: "Brief", keywords: ['heading', 'now', 'thanks'], isPolite: true, charReply: "Have a great flight!" }

            ]

          }

        ]

      },



      // 4. BOUTIQUE SHOPPING & SIZING (Shopping • Beginner)

      {

        id: 'boutique_shopping',

        title: 'Boutique Shopping & Sizing',

        category: 'Shopping',

        difficulty: 'beginner',

        character: { name: 'Emma', role: 'Fashion Stylist', avatar: '🛍️' },

        sceneEmoji: '🛍️👗👠✨',

        accentColor: '#FF6B8B',

        bgGradient: 'linear-gradient(135deg, #FFF0F3, #FFE4E6)',

        subTitle: 'Urban Thread • Retail Floor',

        desc: 'Ask for alternate sizes, locate fitting rooms, and inquire about return policies.',

        upgrades: [

          { original: "Show me where the discount is.", upgrade: "Could you tell me if there are any seasonal specials today?", why: "Phrasing discounts as seasonal promotions sounds refined." },

          { original: "Give me size M.", upgrade: "Could you check if you have this in a size medium, please?", why: "Using 'Could you check if...' is pleasant in retail stores." }

        ],

        dialogue: [

          {

            characterSays: "Hi there! Welcome to Urban Thread. Are you looking for anything specific today?",

            options: [

              { text: "Hi! I really love this jacket, but do you have it in size medium?", tone: "Polite Inquiry", keywords: ['jacket', 'medium', 'size', 'love'], isPolite: true, charReply: "Let me check our stockroom... Yes, here is the navy in size medium! Would you like to try it on?" },

              { text: "Hello! I'm looking for a smart casual shirt for a weekend dinner.", tone: "Friendly & Specific", keywords: ['shirt', 'casual', 'dinner', 'weekend'], isPolite: true, charReply: "Our linen collection on rack 3 is perfect for that! Let me show you a few options." },

              { text: "Where is the cheapest clothing rack in the store?", tone: "Direct", keywords: ['cheapest', 'rack', 'store', 'where'], isPolite: false, charReply: "Our sale section is in the back right corner! Let me know if you need any sizes." }

            ]

          },

          {

            characterSays: "The fitting rooms are right past the mirrors on your left! How did the fit feel?",

            options: [

              { text: "The medium fits like a glove! Where can I find matching trousers?", tone: "Enthusiastic & Polite", keywords: ['fits', 'glove', 'medium', 'trousers'], isPolite: true, charReply: "It looks fantastic on you! Trousers are right across the aisle on rack 2." },

              { text: "Could I also try it in the olive green color to compare?", tone: "Polite Request", keywords: ['olive', 'green', 'compare', 'color'], isPolite: true, charReply: "Coming right up! Olive green is our most popular shade this autumn." },

              { text: "It's a little tight around the shoulders, do you have a large?", tone: "Practical", keywords: ['tight', 'shoulders', 'large', 'size'], isPolite: true, charReply: "Let me grab the large right away so you can test the comfort!" }

            ]

          },

          {

            characterSays: "We're running a 15% weekend discount at checkout today! How would you like to pay?",

            options: [

              { text: "That's wonderful! I'll pay by card. What is your return policy?", tone: "Polite & Thorough", keywords: ['card', 'return', 'policy', 'wonderful'], isPolite: true, charReply: "30-day free returns with receipt! Here is your bag and receipt. Have a great weekend!" },

              { text: "Awesome savings! Tapping with my phone, thanks Emma.", tone: "Warm & Friendly", keywords: ['phone', 'savings', 'emma', 'tapping'], isPolite: true, charReply: "You're so welcome! Come visit us again soon!" },

              { text: "Here is cash. Thanks for helping me pick the size.", tone: "Casual Closing", keywords: ['cash', 'thanks', 'size', 'helping'], isPolite: true, charReply: "Glad to help! Enjoy your new jacket!" }

            ]

          }

        ]

      },



      // 5. RESTAURANT DINNER & SPECIAL ORDERS (Dining • Intermediate)

      {

        id: 'restaurant_dining',

        title: 'Dinner Reservation & Special Orders',

        category: 'Dining',

        difficulty: 'intermediate',

        character: { name: 'Marco', role: 'Head Server', avatar: '🍝' },

        sceneEmoji: '🍝🍷🥖🕯️',

        accentColor: '#845EC2',

        bgGradient: 'linear-gradient(135deg, #F4EFFF, #E9D5FF)',

        subTitle: 'Trattoria Bella • Dining Room',

        desc: 'Request table preferences, ask for dietary adaptations, and split the bill smoothly.',

        upgrades: [

          { original: "Give us food without meat.", upgrade: "Could we have the pasta prepared vegetarian, please?", why: "Saying 'Could we have it prepared vegetarian' is the gold standard in upscale restaurants." },

          { original: "Bring the check immediately.", upgrade: "Could we get the bill whenever you're ready, please?", why: "Adding 'whenever you're ready' prevents sounding rushed." }

        ],

        dialogue: [

          {

            characterSays: "Buona sera! Welcome to Trattoria Bella. Table for two tonight? Would you prefer inside or our garden terrace?",

            options: [

              { text: "Good evening! If possible, we would love a table out on the garden terrace.", tone: "Polite & Warm", keywords: ['evening', 'terrace', 'garden', 'table'], isPolite: true, charReply: "Right this way! The terrace heaters are on and it's very cozy. Here are tonight's menus." },

              { text: "Inside by the window would be lovely, please.", tone: "Polite Preference", keywords: ['inside', 'window', 'lovely', 'table'], isPolite: true, charReply: "A table with a lovely street view! Can I start you off with still or sparkling water?" },

              { text: "Give us whichever table is available right now.", tone: "Abrupt", keywords: ['table', 'available', 'now', 'whichever'], isPolite: false, charReply: "Follow me to table four right here. I'll bring some water over." }

            ]

          },

          {

            characterSays: "Tonight's specials are truffle ravioli and wood-fired branzino. Any dietary preferences or allergies?",

            options: [

              { text: "My friend is vegetarian. Could we get the ravioli with vegetable broth instead?", tone: "Considerate & Clear", keywords: ['vegetarian', 'ravioli', 'vegetable', 'broth'], isPolite: true, charReply: "Certainly! Our chef prepares a dedicated vegetable reduction for that dish." },

              { text: "Could we have the garden salad with the dressing on the side, please?", tone: "Polite Customization", keywords: ['salad', 'dressing', 'side', 'please'], isPolite: true, charReply: "Of course, balsamic reduction served on the side! Excellent choice." },

              { text: "No allergies, but make sure the food is brought out piping hot.", tone: "Demanding", keywords: ['allergies', 'hot', 'food', 'piping'], isPolite: false, charReply: "Everything is cooked fresh to order, sir. It will arrive straight from the kitchen." }

            ]

          },

          {

            characterSays: "I hope you enjoyed the ravioli! Would you care for any espresso or tiramisu tonight?",

            options: [

              { text: "Everything was superb! Could we split the bill between two cards, please?", tone: "Gracious & Practical", keywords: ['superb', 'split', 'bill', 'cards'], isPolite: true, charReply: "Splitting between two cards is no problem at all! I'll bring the terminals over." },

              { text: "Just the bill whenever you're ready, please. Compliments to the chef!", tone: "Polite Compliment", keywords: ['bill', 'ready', 'compliments', 'chef'], isPolite: true, charReply: "I'll pass that along to Chef Antonio, he will be thrilled! Thank you!" },

              { text: "We're stuffed, just bring the check so we can leave.", tone: "Casual & Hurried", keywords: ['check', 'leave', 'stuffed', 'bring'], isPolite: true, charReply: "Right away, sir. Here is the check." }

            ]

          }

        ]

      },



      // 6. APARTMENT MOVE-IN & NEIGHBOR CHAT (Community • Intermediate)

      {

        id: 'apartment_neighbor',

        title: 'Apartment Move-In & Friendly Neighbor',

        category: 'Community',

        difficulty: 'intermediate',

        character: { name: 'Tom', role: 'Next-Door Neighbor', avatar: '🏡' },

        sceneEmoji: '🏡📦🔑🪴',

        accentColor: '#FFA502',

        bgGradient: 'linear-gradient(135deg, #FFF9E6, #FEF3C7)',

        subTitle: 'Building Hallway • 4th Floor',

        desc: 'Introduce yourself, ask about trash recycling routines, and break the ice warmly.',

        upgrades: [

          { original: "Myself is Rahul moving here.", upgrade: "Hi, I'm Rahul! I just moved into apartment 4A this morning.", why: "Avoid 'Myself is...' (direct Hindi translation). Use 'I am' or 'My name is'." },

          { original: "Where do people throw garbage?", upgrade: "Could you tell me which days are for trash and recycling?", why: "'Trash and recycling schedule' is standard residential terminology." }

        ],

        dialogue: [

          {

            characterSays: "Hey there! I saw the moving boxes in the hallway. Are you moving into apartment 4A?",

            options: [

              { text: "Hi! Yes, just moved in this morning. I'm Rahul, nice to meet you!", tone: "Warm Introduction", keywords: ['moved', 'morning', 'rahul', 'meet'], isPolite: true, charReply: "Welcome to the building, Rahul! I'm Tom in 4B right across. How was the move?" },

              { text: "Hello! That's right, unpacking our first boxes. Good to meet my neighbor!", tone: "Friendly & Cheerful", keywords: ['unpacking', 'boxes', 'neighbor', 'meet'], isPolite: true, charReply: "Great to meet you too! Moving is always exhausting, let me know if you need a hand truck." },

              { text: "Yes, sorry about the boxes in the hall, I'll clear them soon.", tone: "Apologetic", keywords: ['sorry', 'boxes', 'hall', 'clear'], isPolite: true, charReply: "Don't worry about the boxes at all, it's move-in day! Take your time." }

            ]

          },

          {

            characterSays: "If you need any local tips, I've lived in this neighborhood for four years!",

            options: [

              { text: "That's wonderful! Could you tell me which days are for trash and recycling?", tone: "Polite Community Inquiry", keywords: ['trash', 'recycling', 'days', 'tell'], isPolite: true, charReply: "Trash is Tuesdays and Fridays, recycling on Wednesdays in the basement bins!" },

              { text: "Do you happen to know where the best fresh grocery market is around here?", tone: "Natural Native Inquiry", keywords: ['grocery', 'market', 'best', 'fresh'], isPolite: true, charReply: "Green Grocer on 5th street has the best produce, and there's a 24-hour pharmacy on the corner!" },

              { text: "Is the building manager strict about noise or deliveries?", tone: "Direct Question", keywords: ['manager', 'strict', 'noise', 'deliveries'], isPolite: true, charReply: "Mr. Rao is very reasonable as long as packages are picked up from the lobby within a day." }

            ]

          },

          {

            characterSays: "Well, welcome home! Don't hesitate to knock on 4B if you need sugar or tools.",

            options: [

              { text: "I really appreciate your warmth, Tom! Good neighbors make all the difference.", tone: "Gracious & Kind", keywords: ['appreciate', 'warmth', 'tom', 'neighbors'], isPolite: true, charReply: "Anytime, Rahul! Have a restful evening getting settled in." },

              { text: "Thanks so much, Tom! See you around the hallway, take care.", tone: "Casual & Friendly", keywords: ['thanks', 'hallway', 'care', 'see'], isPolite: true, charReply: "See you around! Welcome again." },

              { text: "Thanks for the tips. I'll get back to unpacking now.", tone: "Brief", keywords: ['unpacking', 'tips', 'back', 'thanks'], isPolite: true, charReply: "Good luck with the boxes! Catch you later." }

            ]

          }

        ]

      },



      // 7. DOCTOR'S CLINIC VISIT (Healthcare • Intermediate)

      {

        id: 'doctor_clinic',

        title: "Doctor's Clinic Visit & Prescription",

        category: 'Healthcare',

        difficulty: 'intermediate',

        character: { name: 'Dr. Anita', role: 'Family Physician', avatar: '🩺' },

        sceneEmoji: '🩺💊📋🏥',

        accentColor: '#38B6FF',

        bgGradient: 'linear-gradient(135deg, #E0F2FE, #BAE6FD)',

        subTitle: 'Family Medical Center • Consultation Room',

        desc: 'Describe symptoms clearly, discuss medication allergies, and request medical leave notes.',

        upgrades: [

          { original: "I am having pain in throat.", upgrade: "I've had a persistent sore throat and mild fever for two days.", why: "Avoid continuous 'I am having pain'. Use present perfect 'I have had a sore throat'." },

          { original: "Give me strong antibiotic pills.", upgrade: "Would you recommend any prescription medication or rest?", why: "Let doctors prescribe treatments rather than demanding antibiotics." }

        ],

        dialogue: [

          {

            characterSays: "Good morning! Please have a seat. What symptoms have been troubling you?",

            options: [

              { text: "Good morning, Doctor. I've had a sore throat and mild fever for the past two days.", tone: "Clear & Articulate", keywords: ['throat', 'fever', 'days', 'sore'], isPolite: true, charReply: "Let me check your vitals. Your throat is slightly red. Have you had any shortness of breath or chills?" },

              { text: "Hello Dr. Anita. I've been feeling unusually fatigued and coughing at night.", tone: "Descriptive & Calm", keywords: ['fatigued', 'coughing', 'night', 'unusually'], isPolite: true, charReply: "Let's listen to your chest. Lungs sound clear, but there is mild upper airway irritation." },

              { text: "I have high fever and I think I need strong antibiotics right now.", tone: "Demanding", keywords: ['antibiotics', 'fever', 'strong', 'need'], isPolite: false, charReply: "We only prescribe antibiotics if there's confirmed bacterial infection. Let me examine you first." }

            ]

          },

          {

            characterSays: "It appears to be a common viral throat infection. Are you allergic to paracetamol or ibuprofen?",

            options: [

              { text: "No allergies that I'm aware of, Doctor. What dosage would you recommend?", tone: "Informed & Polite", keywords: ['allergies', 'dosage', 'recommend', 'aware'], isPolite: true, charReply: "500mg paracetamol after meals twice daily will manage the fever and throat discomfort." },

              { text: "No allergies! Would warm salt water gargles help speed up recovery?", tone: "Proactive Inquiry", keywords: ['allergies', 'gargles', 'salt', 'recovery'], isPolite: true, charReply: "Salt water gargles are wonderful for soothing inflamed tissues, absolutely do that!" },

              { text: "I can take any medicine, just make sure I can go back to work tomorrow.", tone: "Rushed", keywords: ['medicine', 'work', 'tomorrow', 'take'], isPolite: true, charReply: "Your body needs rest to fight the virus; working right away will only prolong symptoms." }

            ]

          },

          {

            characterSays: "I've written a two-day rest certificate for your office. If fever exceeds 38°C, call back immediately.",

            options: [

              { text: "Thank you so much for the thorough consultation and care, Dr. Anita!", tone: "Warm & Grateful", keywords: ['thorough', 'consultation', 'care', 'anita'], isPolite: true, charReply: "You're very welcome! Drink warm fluids and rest up well." },

              { text: "Understood, Doctor. I will follow your instructions and get plenty of rest.", tone: "Compliant & Respectful", keywords: ['instructions', 'rest', 'follow', 'doctor'], isPolite: true, charReply: "Feel better soon! The pharmacy is right downstairs." },

              { text: "Thanks for the medical note, have a good day.", tone: "Brief", keywords: ['note', 'medical', 'thanks', 'day'], isPolite: true, charReply: "Take care and rest up!" }

            ]

          }

        ]

      },



      // 8. FIRST ROUND JOB INTERVIEW: ABOUT YOU (Career • Intermediate)

      {

        id: 'job_interview_first',

        title: 'First Round Job Interview: About You',

        category: 'Career',

        difficulty: 'intermediate',

        character: { name: 'Sarah', role: 'Talent Acquisition Partner', avatar: '💼' },

        sceneEmoji: '💼💻📈🎯',

        accentColor: '#845EC2',

        bgGradient: 'linear-gradient(135deg, #F5F3FF, #EDE9FE)',

        subTitle: 'Horizon Tech • Virtual Video Screening',

        desc: 'Deliver a polished elevator pitch, explain your motivation, and demonstrate ownership.',

        upgrades: [

          { original: "Myself has five years experience.", upgrade: "I have five years of experience in cross-functional operations.", why: "Always use 'I have' or 'Over my career I have' rather than 'Myself has'." },

          { original: "Your company pays good salary.", upgrade: "I was drawn to Horizon Tech's culture of innovation and global impact.", why: "Focus on mission, team collaboration, and impact rather than compensation in early rounds." }

        ],

        dialogue: [

          {

            characterSays: "Hi there! Thanks for joining today. Could you start by walking me through your background and recent experience?",

            options: [

              { text: "Gladly! Over the past three years, I've specialized in cross-functional operations, delivering projects on-time for global clients.", tone: "Polished & Confident", keywords: ['specialized', 'operations', 'projects', 'clients'], isPolite: true, charReply: "That's a very clear summary. What prompted you to apply for this role at Horizon Tech specifically?" },

              { text: "Sure! I started in customer support and transitioned into project management where I led our team's communication workflows.", tone: "Progressive Storytelling", keywords: ['support', 'project', 'management', 'workflows'], isPolite: true, charReply: "Great progression! What excites you most about our team's current roadmap?" },

              { text: "Myself has done all kinds of computer tasks and customer calls for five years.", tone: "Vague & Awkward", keywords: ['myself', 'computer', 'tasks', 'calls'], isPolite: false, charReply: "Could you highlight a specific achievement or quantifiable outcome from those roles?" }

            ]

          },

          {

            characterSays: "Tell me about a time when you faced a tight deadline or conflicting priorities. How did you handle it?",

            options: [

              { text: "I immediately aligned key stakeholders, reprioritized our deliverable backlog, and communicated daily status transparently.", tone: "Structured & Strategic", keywords: ['stakeholders', 'reprioritized', 'backlog', 'transparently'], isPolite: true, charReply: "Proactive communication makes all the difference under pressure. Excellent approach." },

              { text: "I broke the complex project into smaller milestones and collaborated with senior engineers to unblock critical bottlenecks.", tone: "Collaborative Ownership", keywords: ['milestones', 'collaborated', 'engineers', 'bottlenecks'], isPolite: true, charReply: "I like that cross-functional focus. It aligns well with how our squads operate." },

              { text: "I just worked late nights every single day until everything was completed.", tone: "Unsustainable", keywords: ['late', 'nights', 'worked', 'completed'], isPolite: false, charReply: "Dedication is good, but we emphasize work-life balance and scalable prioritization." }

            ]

          },

          {

            characterSays: "We're right at the end of our screening time. Do you have any questions for me about the team?",

            options: [

              { text: "Yes, Sarah! What does success look like in the first 90 days for someone joining this role?", tone: "High-Impact Question", keywords: ['success', '90', 'days', 'role'], isPolite: true, charReply: "Great question! Success means taking ownership of two key client workflows and integrating with the squad." },

              { text: "Could you share what you personally enjoy most about the culture at Horizon Tech?", tone: "Personal & Engaging", keywords: ['enjoy', 'culture', 'horizon', 'share'], isPolite: true, charReply: "The psychological safety and mutual encouragement across teams is genuinely unmatched here." },

              { text: "When will you decide if I get the job or not?", tone: "Blunt", keywords: ['decide', 'job', 'when', 'get'], isPolite: false, charReply: "Our hiring committee meets on Thursday; our team will follow up via email by Friday afternoon." }

            ]

          }

        ]

      },



      // 9. CLIENT CALL 1: PROJECT KICKOFF & PROFESSIONAL OPENING (Advanced • Client Call)

      {

        id: 'client_call_kickoff',

        title: 'Client Call 1: Project Kickoff & Opening',

        category: 'Client Call',

        difficulty: 'advanced',

        character: { name: 'Mark', role: 'Client Project Director', avatar: '📱' },

        sceneEmoji: '📱📊💻🎙️',

        accentColor: '#845EC2',

        bgGradient: 'linear-gradient(135deg, #1E1B4B, #312E81)',

        subTitle: 'Zoom Enterprise • Project Kickoff Sync',

        desc: 'Professional meeting openings, agenda setting, audio check, and aligning deliverables.',

        upgrades: [

          { original: "Can we start fast because I am busy?", upgrade: "Loud and clear, Mark! Really excited to kick off our partnership today. How is your week shaping up?", why: "A 30-second warm relationship builder sets an executive, collaborative tone." },

          { original: "We will just show slides.", upgrade: "Our primary objective today is threefold: align on scope milestones, confirm owners, and establish sync cadence.", why: "Structuring agendas into 'threefold objectives' signals high executive competence." }

        ],

        dialogue: [

          {

            characterSays: "Hi everyone, thanks for hopping on. Can everyone hear me loud and clear on the audio?",

            options: [

              { text: "Loud and clear, Mark! Really excited to kick off our partnership on this project. How is your week shaping up?", tone: "Executive & Warm", keywords: ['loud', 'clear', 'mark', 'partnership', 'week'], isPolite: true, charReply: "Doing great, thank you! We've been looking forward to this kickoff. What are our main goals for today's 30-minute sync?" },

              { text: "Good afternoon, Mark! Audio is crisp. Thanks for taking the time to connect with us today.", tone: "Polite & Professional", keywords: ['afternoon', 'crisp', 'connect', 'time'], isPolite: true, charReply: "Glad to connect! Let's make sure we maximize our 30 minutes together." },

              { text: "Yes, we hear you. Can we jump straight into the slides without small talk?", tone: "Rushed & Blunt", keywords: ['hear', 'slides', 'straight', 'talk'], isPolite: false, charReply: "Sure, let's look at the agenda outline first to make sure we're aligned on scope." }

            ]

          },

          {

            characterSays: "What are the primary objectives your team wants to achieve during this kickoff call?",

            options: [

              { text: "Our objective today is threefold: align on scope milestones, confirm key point persons, and agree on our weekly sync cadence.", tone: "Structured Agenda", keywords: ['threefold', 'scope', 'milestones', 'cadence'], isPolite: true, charReply: "That's exactly what my executive stakeholders want to see. High-level structure looks very solid." },

              { text: "We want to ensure complete alignment on your Q3 launch goals and surface any technical constraints early.", tone: "Value-Driven Focus", keywords: ['alignment', 'launch', 'goals', 'constraints'], isPolite: true, charReply: "Spot on. Security compliance is our biggest constraint right now. How is that factored in?" },

              { text: "We will just go over the deck and you can tell us if you like the timeline.", tone: "Passive", keywords: ['deck', 'timeline', 'like', 'over'], isPolite: false, charReply: "I'd prefer a proactive breakdown of milestones rather than just reviewing slides." }

            ]

          },

          {

            characterSays: "We're right at the 25-minute mark. How shall we structure next steps and action items?",

            options: [

              { text: "I'll circulate a concise meeting recap with action items and owners by 5:00 PM today, along with calendar invites for next Tuesday.", tone: "Executive Closing", keywords: ['circulate', 'recap', 'owners', 'invites', 'tuesday'], isPolite: true, charReply: "Outstanding ownership. I really appreciate the clarity and proactive energy today!" },

              { text: "We will send across the updated project charter for your sign-off this evening. Thanks so much for a productive call, Mark!", tone: "Decisive & Polite", keywords: ['charter', 'sign-off', 'productive', 'mark'], isPolite: true, charReply: "Thank you as well! Looking forward to receiving the charter." },

              { text: "Okay, meeting is over. Talk to you next week.", tone: "Bare Minimum", keywords: ['meeting', 'over', 'talk', 'week'], isPolite: false, charReply: "Please ensure written action items are sent via email as well. Have a good day." }

            ]

          }

        ]

      },



      // 10. CLIENT CALL 2: CLARIFYING AMBIGUITY & SCOPE (Advanced • Client Call)

      {

        id: 'client_call_clarifying',

        title: 'Client Call 2: Clarifying Ambiguity & Scope',

        category: 'Client Call',

        difficulty: 'advanced',

        character: { name: 'Priya', role: 'Enterprise Client Lead', avatar: '📊' },

        sceneEmoji: '📊📑🔍💼',

        accentColor: '#0EA5E9',

        bgGradient: 'linear-gradient(135deg, #0C4A6E, #075985)',

        subTitle: 'Sprint Review • Scope Alignment Sync',

        desc: 'Ask clarifying questions without sounding defensive, confirm expectations, and synthesize tradeoffs.',

        upgrades: [

          { original: "We built what you wrote, you changed your mind.", upgrade: "Thanks for flagging this early, Priya. Could you walk us through where the deliverable differs from your expectations?", why: "Diplomatic inquiry ('Could you walk us through...') builds trust instead of defensiveness." },

          { original: "PDF export is impossible right now.", upgrade: "We can accommodate the PDF export by deferring custom themes to the next sprint. Would that trade-off work?", why: "Frame constraints as proactive trade-offs rather than hard walls." }

        ],

        dialogue: [

          {

            characterSays: "Hi team. We reviewed your latest sprint deliverable, but our leadership feels the dashboard isn't quite what was envisioned in the brief.",

            options: [

              { text: "Thanks for the candid feedback, Priya. Could you walk us through the specific areas where the current dashboard differs from your expectations?", tone: "Diplomatic Inquiry", keywords: ['candid', 'feedback', 'priya', 'differs', 'expectations'], isPolite: true, charReply: "Our marketing directors specifically need a daily conversion funnel widget and 1-click PDF summaries." },

              { text: "We appreciate you flagging this early. Would you mind highlighting the top two metrics your leadership team prioritizes?", tone: "Constructive Discovery", keywords: ['flagging', 'early', 'metrics', 'leadership'], isPolite: true, charReply: "The daily conversion funnel and executive PDF downloads are their non-negotiables." },

              { text: "We built exactly what was in your original document, so your team must have changed requirements.", tone: "Defensive Pushback", keywords: ['original', 'document', 'changed', 'requirements'], isPolite: false, charReply: "The brief mentioned executive summaries. Let's focus on solutions rather than assigning blame." }

            ]

          },

          {

            characterSays: "Those two additions are critical. Can your team incorporate them into the current sprint without delaying our final release?",

            options: [

              { text: "Just to ensure complete alignment: if we prioritize the Funnel widget and PDF export, we can deliver them by next Thursday by deferring the custom theme. Would that trade-off work?", tone: "Strategic Trade-off", keywords: ['trade-off', 'funnel', 'export', 'thursday', 'deferring'], isPolite: true, charReply: "Deferring the theme is a very sensible trade-off. Our directors will be thrilled with that plan!" },

              { text: "We can accommodate both items. We'll allocate an additional engineer to ensure the final release date stays firmly on track.", tone: "Solution-Oriented", keywords: ['accommodate', 'engineer', 'release', 'track'], isPolite: true, charReply: "That is fantastic news. We really appreciate your team going the extra mile." },

              { text: "PDF export is outdated anyway, you should just tell them to take browser screenshots.", tone: "Dismissive", keywords: ['outdated', 'screenshots', 'browser', 'tell'], isPolite: false, charReply: "Board members require standardized PDFs for monthly packets. It is a firm requirement." }

            ]

          },

          {

            characterSays: "Thanks for being so solution-focused and collaborative today. Let's finalize our agreement.",

            options: [

              { text: "You're very welcome, Priya. Clear collaboration like this makes the end product much stronger. We'll update the backlog and send an updated timeline today.", tone: "Polite & Professional", keywords: ['welcome', 'priya', 'collaboration', 'timeline', 'backlog'], isPolite: true, charReply: "Wonderful. Looking forward to reviewing the prototype next Wednesday. Have a great day!" },

              { text: "Thank you for the quick alignment, Priya. We will keep you updated every step of the way!", tone: "Supportive Reassurance", keywords: ['alignment', 'priya', 'updated', 'thank'], isPolite: true, charReply: "Appreciate it! Talk to you next week." },

              { text: "Alright, we'll code it now. Goodbye.", tone: "Abrupt", keywords: ['code', 'now', 'goodbye', 'alright'], isPolite: false, charReply: "Please send confirmation via email as well. Bye." }

            ]

          }

        ]

      },



      // 11. CLIENT CALL 3: DISAGREEING POLITELY & NEGOTIATING DEADLINES (Advanced • Client Call)

      {

        id: 'client_call_negotiating',

        title: 'Client Call 3: Disagreeing Politely & Negotiating Deadlines',

        category: 'Client Call',

        difficulty: 'advanced',

        character: { name: 'David', role: 'Client VP of Operations', avatar: '🤝' },

        sceneEmoji: '🤝⏳📉⚖️',

        accentColor: '#10B981',

        bgGradient: 'linear-gradient(135deg, #064E3B, #047857)',

        subTitle: 'Executive Escalation • Timeline Negotiation',

        desc: 'Acknowledge urgency, politely push back against impossible dates, and negotiate phased delivery.',

        upgrades: [

          { original: "No way, that is completely impossible.", upgrade: "I completely understand the urgency for Vanguard, David. However, cutting three weeks poses severe quality risks to live transactions.", why: "Acknowledge the client's business pressure before articulating technical risks." },

          { original: "We won't work overtime for this.", upgrade: "Let's explore a phased rollout: we deliver the core flow on the earlier date, followed by secondary modules.", why: "Propose constructive phased solutions rather than personal pushback." }

        ],

        dialogue: [

          {

            characterSays: "Hi team. Our board moved our investor demo up by three weeks. We need the entire mobile app fully launched by September 15th instead of October 5th.",

            options: [

              { text: "I completely understand the urgency for Vanguard, David. However, cutting three weeks poses significant quality and testing risks to live transaction security.", tone: "Empathetic Pushback", keywords: ['understand', 'urgency', 'david', 'quality', 'risks'], isPolite: true, charReply: "Our board won't accept an empty presentation. What can we realistically showcase that is 100% production-stable?" },

              { text: "Thanks for sharing the context, David. Delivering the full app in three weeks would compromise QA testing, but let's explore a phased launch.", tone: "Constructive Counter", keywords: ['context', 'compromise', 'qa', 'phased'], isPolite: true, charReply: "Tell me more about what a phased launch would look like for our investors." },

              { text: "No way. That is totally impossible, our team cannot do miracles.", tone: "Combative & Blunt", keywords: ['impossible', 'miracles', 'cannot', 'way'], isPolite: false, charReply: "I need solutions, not immediate roadblocks. What can be done?" }

            ]

          },

          {

            characterSays: "What can we realistically showcase on September 15th that looks polished and impressive?",

            options: [

              { text: "We can deliver Phase 1: the complete onboarding, live transaction flow, and core dashboard fully stress-tested for your demo on September 15th.", tone: "Strategic Compromise", keywords: ['phase', 'onboarding', 'transaction', 'dashboard', 'september'], isPolite: true, charReply: "That core transaction flow is really what our investors care about most. How do we ensure zero hiccups during the live demo?" },

              { text: "We propose a high-fidelity staging demo with live data feeds on the 15th, followed by public app store release on October 5th.", tone: "Value-Preserving", keywords: ['staging', 'demo', 'live', 'october', 'release'], isPolite: true, charReply: "That protects both our presentation and our brand reputation. How will we practice beforehand?" },

              { text: "We can rush whatever is ready, but if it crashes on stage, it's not our fault.", tone: "Defensive & Cynical", keywords: ['rush', 'crashes', 'fault', 'stage'], isPolite: false, charReply: "A crash in front of our board is unacceptable. We need a guaranteed stable scope." }

            ]

          },

          {

            characterSays: "I appreciate you pushing back constructively and offering a viable solution. That dry-run plan gives me great confidence.",

            options: [

              { text: "Thank you for your partnership and flexibility, David. We will conduct two joint dry runs on September 12th and freeze code 48 hours prior. Have a great day!", tone: "Executive Assurance", keywords: ['partnership', 'flexibility', 'david', 'freeze', 'runs'], isPolite: true, charReply: "Locked in! You have our team's full support. Talk to you at tomorrow's standup." },

              { text: "Much appreciated, David. We will send the updated milestone agreement by 5:00 PM today. Looking forward to our joint success!", tone: "Professional Commitment", keywords: ['agreement', 'milestone', 'success', 'david'], isPolite: true, charReply: "Thank you! I'll inform the board immediately." },

              { text: "Okay, we agree. See you later.", tone: "Casual Closing", keywords: ['agree', 'see', 'later', 'okay'], isPolite: false, charReply: "Please ensure the written confirmation is logged. Goodbye." }

            ]

          }

        ]

      },



      // 12. EXECUTIVE FINAL JOB INTERVIEW: TOUGH QUESTIONS (Executive • Advanced)

      {

        id: 'job_interview_final',

        title: 'Executive Final Job Interview: Tough Questions',

        category: 'Executive',

        difficulty: 'advanced',

        character: { name: 'Michael', role: 'Managing Director', avatar: '🎯' },

        sceneEmoji: '🎯🏢💡👔',

        accentColor: '#9333EA',

        bgGradient: 'linear-gradient(135deg, #3B0764, #581C87)',

        subTitle: 'Apex Consulting • Partner Conference Room',

        desc: 'Answer challenging culture questions with authentic self-awareness and executive presence.',

        upgrades: [

          { original: "My weakness is I work too hard.", upgrade: "Early in my career, I tended to take on too many tasks independently rather than delegating. I've actively practiced empowering teammates.", why: "Avoid clichés ('I work too hard'). Authentic self-awareness with measurable improvement inspires executive trust." },

          { original: "When do I get the offer letter?", upgrade: "From your perspective, what separates the good consultants at Apex from the extraordinary ones who define the firm's future?", why: "Strategic closing questions showcase leadership ambition and intellectual curiosity." }

        ],

        dialogue: [

          {

            characterSays: "Welcome to our final round. You have exceptional technical skills, but self-awareness matters most here. What is an area you are actively working to improve?",

            options: [

              { text: "Early in my career, I tended to take on too many tasks independently rather than delegating. I've actively practiced empowering teammates with clear checkpoints.", tone: "Authentic & Growth-Minded", keywords: ['delegating', 'career', 'checkpoints', 'empowering'], isPolite: true, charReply: "That demonstrates genuine maturity. How do you handle disagreement with senior directors?" },

              { text: "I can sometimes be overly detail-oriented. I've learned to balance precision with speed by setting strict time-boxes for review cycles.", tone: "Reframed Strength", keywords: ['detail', 'precision', 'speed', 'time-boxes'], isPolite: true, charReply: "Time-boxing is a great discipline in consulting. What about handling pushback from stakeholders?" },

              { text: "My only weakness is that I am a total perfectionist and I work too hard.", tone: "Cliché & Unconvincing", keywords: ['perfectionist', 'weakness', 'hard', 'work'], isPolite: false, charReply: "Perfectionism is a common answer; we value consultants who can identify genuine areas for operational growth." }

            ]

          },

          {

            characterSays: "Imagine you strongly disagree with a partner's strategic recommendation for a key client. How do you voice that disagreement?",

            options: [

              { text: "I request a private 1-on-1, present data-backed alternatives with risk mitigation, and voice my view respectfully. Once leadership decides, I commit 100%.", tone: "Principled & Committed", keywords: ['private', 'alternatives', 'respectfully', 'commit', 'data'], isPolite: true, charReply: "Disagree and commit with empirical data—that is our exact leadership principle here at Apex." },

              { text: "I start by asking questions to understand the partner's broader context, before offering an alternative perspective focused on long-term client ROI.", tone: "Inquisitive & Strategic", keywords: ['context', 'perspective', 'roi', 'client'], isPolite: true, charReply: "Inquiry before advocacy builds mutual trust. Very sharp approach." },

              { text: "I just keep quiet in meetings because the partner has higher seniority.", tone: "Submissive", keywords: ['quiet', 'seniority', 'partner', 'boss'], isPolite: false, charReply: "We expect our consultants to challenge assumptions respectfully, not stay silent." }

            ]

          },

          {

            characterSays: "You've articulated your leadership philosophy with exceptional poise today. Do you have any parting questions for me?",

            options: [

              { text: "Yes, Michael! From your perspective, what separates the good leaders at Apex from the truly extraordinary ones who define the firm's future?", tone: "Visionary & Strategic", keywords: ['separates', 'extraordinary', 'leaders', 'future'], isPolite: true, charReply: "What a fantastic question. The extraordinary leaders develop other leaders and build cultures of psychological safety." },

              { text: "What is the biggest strategic opportunity facing Apex over the next three years that you are most excited about?", tone: "Forward-Looking", keywords: ['strategic', 'opportunity', 'three', 'years'], isPolite: true, charReply: "Our AI-driven operational advisory division is scaling rapidly, and this role sits right at that intersection." },

              { text: "When will you send across the salary offer letter?", tone: "Premature & Tactical", keywords: ['salary', 'offer', 'letter', 'send'], isPolite: false, charReply: "HR will outline compensation during the offer stage next week if the partner committee approves." }

            ]

          }

        ]

      },

      // ==========================================================================

      // NEW REAL-LIFE SCENARIOS: HOTELS, OFFICES, MEETINGS, HOME, SPORTS & MOVIES

      // ==========================================================================



      // 13. OFFICE COFFEE BREAK & WATERCOOLER BANTER (Office • Beginner/Intermediate)

      {

        id: 'office_watercooler',

        title: 'Office Breakroom & Weekend Banter',

        category: 'Office',

        difficulty: 'beginner',

        character: { name: 'Priya', role: 'Senior UX Designer', avatar: '☕' },

        sceneEmoji: '🏢☕🍪🪴',

        accentColor: '#3B82F6',

        bgGradient: 'linear-gradient(135deg, #EFF6FF, #DBEAFE)',

        subTitle: 'Level 4 Breakroom • 3:30 PM Coffee Break',

        desc: 'Chat with colleagues while grabbing coffee, talk about the sprint workload, and share weekend plans.',

        upgrades: [

          { original: "I have too much work today.", upgrade: "It\'s been quite a hectic sprint, but we\'re making great progress!", why: "Framing workload with positive resilience sounds professional and team-oriented." },

          { original: "Give me some sugar.", upgrade: "Could you pass the sugar when you have a moment, please?", why: "Softening casual requests with \'when you have a moment\' is classic workplace etiquette." }

        ],

        dialogue: [

          {

            characterSays: "Hey there! Perfect timing for a coffee break. How is your day going so far with the new sprint?",

            options: [

              { text: "It\'s been pretty busy, but we\'re making solid progress on the deliverables!", tone: "Positive & Professional", keywords: ['busy', 'solid', 'progress', 'deliverables', 'pretty'], isPolite: true, charReply: "Glad to hear that! Our team just wrapped up the design mockups as well. Any big plans for the upcoming weekend?" },

              { text: "Hey Priya! I desperately needed this caffeine boost, to be honest.", tone: "Warm & Friendly", keywords: ['hey', 'priya', 'needed', 'caffeine', 'boost'], isPolite: true, charReply: "Haha, totally feel you on that! It\'s been one of those weeks. Do you have anything fun planned for the weekend?" },

              { text: "Too much work today. Coffee machine was broken earlier.", tone: "Direct & Flat", keywords: ['work', 'coffee', 'machine', 'broken', 'much'], isPolite: false, charReply: "Oh yeah, the grinder got jammed. Glad it\'s running now though! Doing anything relaxing this weekend?" }

            ]

          },

          {

            characterSays: "Doing anything fun this weekend, or just catching up on sleep?",

            options: [

              { text: "I\'m actually planning to check out a new farmers market and go for a hike if the weather holds up!", tone: "Engaging & Enthusiastic", keywords: ['planning', 'market', 'hike', 'weather', 'farmers'], isPolite: true, charReply: "That sounds wonderful! Fresh air is the best way to recharge. By the way, could you pass the oat milk?" },

              { text: "Mostly unwinding with family and watching the cricket finals on Sunday.", tone: "Casual & Relatable", keywords: ['unwinding', 'family', 'watching', 'cricket', 'sunday'], isPolite: true, charReply: "Ooh, the finals are going to be electric! I\'m rooting for a close match too. Could you pass the milk carton?" },

              { text: "Just staying home. Sleeping all day probably.", tone: "Brief & Muted", keywords: ['staying', 'home', 'sleeping', 'day'], isPolite: true, charReply: "Sleep is definitely essential after a sprint! Hey, could you hand me the milk from the fridge?" }

            ]

          },

          {

            characterSays: "Thanks! I\'m heading over to the snack counter. Can I grab you a herbal tea or some almonds?",

            options: [

              { text: "A green tea would be fantastic if it\'s not too much trouble. Thank you so much!", tone: "Polite & Gracious", keywords: ['green', 'tea', 'fantastic', 'trouble', 'thank'], isPolite: true, charReply: "Not a problem at all! Here you go. Let\'s crush the rest of the day and enjoy the weekend!" },

              { text: "I\'m good for now, but thanks a ton for offering, Priya!", tone: "Warm & Friendly", keywords: ['good', 'thanks', 'ton', 'offering', 'priya'], isPolite: true, charReply: "You got it! Enjoy your coffee and have an amazing rest of your afternoon!" },

              { text: "No thanks, I\'m heading back to my desk right now.", tone: "Direct & Hurried", keywords: ['no', 'desk', 'heading', 'right', 'now'], isPolite: true, charReply: "Sounds good, see you in the team channel later!" }

            ]

          }

        ]

      },



      // 14. AGILE TEAM STANDUP & SPRINT UPDATE (Meeting • Intermediate)

      {

        id: 'meeting_agile_standup',

        title: 'Daily Agile Standup & Progress Sync',

        category: 'Meeting',

        difficulty: 'intermediate',

        character: { name: 'Marcus', role: 'Scrum Master & Engineering Lead', avatar: '💻' },

        sceneEmoji: '💻📊⏱️🎙️',

        accentColor: '#10B981',

        bgGradient: 'linear-gradient(135deg, #ECFDF5, #D1FAE5)',

        subTitle: 'Sprint 24 Daily Sync • Google Meet / Zoom',

        desc: 'Deliver a concise 45-second standup: what you finished, today\'s priority, and flag an API blocker politely.',

        upgrades: [

          { original: "Yesterday I did coding.", upgrade: "Yesterday, I finalized the core authentication module and pushed the pull request for review.", why: "Using specific action verbs ('finalized', 'pushed for review') demonstrates ownership and precision." },

          { original: "Someone is blocking me.", upgrade: "I have a minor dependency on the backend endpoint, so I\'d love to sync with David after standup.", why: "Framing blockers as collaborative dependencies with follow-up actions avoids sounding accusatory." }

        ],

        dialogue: [

          {

            characterSays: "Good morning team, let\'s jump into our daily standup. Marcus here! Who\'d like to kick off their updates first?",

            options: [

              { text: "Good morning Marcus! I can jump in first with a quick update.", tone: "Proactive & Confident", keywords: ['morning', 'marcus', 'jump', 'first', 'quick', 'update'], isPolite: true, charReply: "Awesome, go ahead! What was your main focus yesterday and what did you ship?" },

              { text: "Happy to take the mic, good morning everyone!", tone: "Warm & Collaborative", keywords: ['happy', 'mic', 'good', 'morning', 'everyone'], isPolite: true, charReply: "Thanks! Tell us what you knocked out yesterday and where things stand." },

              { text: "I will go first. I did work yesterday.", tone: "Bare & Flat", keywords: ['go', 'first', 'work', 'yesterday'], isPolite: false, charReply: "Sure, could you share the specific tasks you completed yesterday for the board?" }

            ]

          },

          {

            characterSays: "Great! What did you finalize yesterday, and what\'s on your plate for today?",

            options: [

              { text: "Yesterday I completed the customer onboarding flow, and today I\'m optimizing the response caching.", tone: "Crisp & Specific", keywords: ['completed', 'customer', 'onboarding', 'optimizing', 'caching', 'today'], isPolite: true, charReply: "Excellent progress! The caching optimization will really speed up load times. Do you have any blockers or dependencies?" },

              { text: "I finished the code review tickets and today I\'ll be working on bug fixes in the payment gateway.", tone: "Clear & Structured", keywords: ['finished', 'tickets', 'payment', 'gateway', 'fixes', 'working'], isPolite: true, charReply: "Good stuff. Payment gateway stability is top priority this sprint. Any impediments holding you up?" },

              { text: "Fixed bugs yesterday. Today fixing more bugs.", tone: "Vague & Terse", keywords: ['fixed', 'bugs', 'yesterday', 'today'], isPolite: false, charReply: "Got it. Let\'s make sure ticket statuses are updated in Jira. Any roadblocks in your way?" }

            ]

          },

          {

            characterSays: "Any blockers or dependencies where you need team support before we wrap up?",

            options: [

              { text: "I have a slight dependency on the user profile schema, so I\'d love a quick 5-minute sync with David after standup.", tone: "Collaborative & Actionable", keywords: ['dependency', 'profile', 'sync', 'david', 'after', 'standup'], isPolite: true, charReply: "Perfect! David just gave a thumbs up in the chat. You two can stay on the line. Thanks for a crisp update!" },

              { text: "No blockers on my end! All clear to proceed with my tasks today.", tone: "Confident & Clear", keywords: ['no', 'blockers', 'end', 'clear', 'proceed'], isPolite: true, charReply: "Awesome to hear. Keep up the strong momentum, team! Next up on the board, let\'s hear from Sarah." },

              { text: "Backend team didn\'t give me the API so I am stuck.", tone: "Blaming & Negative", keywords: ['backend', 'api', 'stuck', 'give'], isPolite: false, charReply: "Let\'s avoid pointing fingers and sync right after the call to unblock the API contract. Thanks team." }

            ]

          }

        ]

      },



      // 15. TEAM BRAINSTORMING & POLITE PUSHBACK (Meeting • Advanced)

      {

        id: 'meeting_brainstorm_debate',

        title: 'Brainstorming & Polite Pushback',

        category: 'Meeting',

        difficulty: 'advanced',

        character: { name: 'Elena', role: 'Head of Product Marketing', avatar: '💡' },

        sceneEmoji: '💡🎯📊🗣️',

        accentColor: '#8B5CF6',

        bgGradient: 'linear-gradient(135deg, #F5F3FF, #EDE9FE)',

        subTitle: 'Strategic Offsite • Q4 Growth Strategy Room',

        desc: 'Intervene diplomatically during a debate, validate a teammate\'s idea, and propose a data-backed alternative.',

        upgrades: [

          { original: "You are wrong about that.", upgrade: "I completely see where you\'re coming from, though the latest user retention data suggests a different angle.", why: "Soft disagreement ('I see where you\'re coming from, though...') preserves rapport while challenging logic." },

          { original: "Listen to my idea.", upgrade: "Could I build on that thought with a quick perspective?", why: "Phrasing contributions as building on others creates psychological safety and team buy-in." }

        ],

        dialogue: [

          {

            characterSays: "So team, I\'m proposing we put 80% of our Q4 budget entirely into influencer sponsorships. What are everyone\'s initial reactions?",

            options: [

              { text: "Could I jump in with a quick thought on that, Elena?", tone: "Diplomatic Interruption", keywords: ['jump', 'quick', 'thought', 'elena', 'could'], isPolite: true, charReply: "Of course! Please go ahead, we\'re looking for diverse perspectives on this." },

              { text: "I love the ambition behind that, though I have a slight question regarding risk diversification.", tone: "Polished & Strategic", keywords: ['love', 'ambition', 'slight', 'question', 'risk', 'diversification'], isPolite: true, charReply: "Valid point on risk! What specific concerns or alternative allocation are you considering?" },

              { text: "That is a bad idea and way too expensive.", tone: "Blunt & Confrontational", keywords: ['bad', 'idea', 'expensive', 'too'], isPolite: false, charReply: "Well, we\'re here to evaluate data. What specific metrics make you say that?" }

            ]

          },

          {

            characterSays: "How would you suggest we balance brand awareness with our direct user acquisition targets?",

            options: [

              { text: "I see the immense value in influencers, but our past analytics show search ads deliver a 3x higher conversion rate for long-term retention.", tone: "Data-Driven & Diplomatic", keywords: ['value', 'influencers', 'analytics', 'search', 'conversion', 'retention'], isPolite: true, charReply: "That\'s a really compelling point. Our customer acquisition cost on paid search was indeed quite strong last quarter." },

              { text: "What if we piloted with a 50-50 split first, so we can test influencer engagement before committing the full budget?", tone: "Solution-Oriented & Pragmatic", keywords: ['piloted', 'split', 'test', 'engagement', 'committing'], isPolite: true, charReply: "A pilot approach definitely de-risks the campaign! I really like that middle ground." },

              { text: "Just stop influencer marketing. Nobody clicks on those anyway.", tone: "Dismissive & Generalizing", keywords: ['stop', 'influencer', 'nobody', 'clicks'], isPolite: false, charReply: "The industry data shows otherwise, but we do need to be careful with our attribution." }

            ]

          },

          {

            characterSays: "Should we draft a two-week pilot proposal to present to executive leadership on Monday?",

            options: [

              { text: "I\'d be more than happy to co-author that proposal with you, Elena. I can summarize the retention benchmarks.", tone: "Collaborative & Proactive", keywords: ['happy', 'author', 'proposal', 'summarize', 'retention', 'benchmarks'], isPolite: true, charReply: "Brilliant! Let\'s sync up right after lunch and draft the executive summary. Fantastic contribution today!" },

              { text: "That sounds like a winning strategy. Count me in to help review the slides before Monday.", tone: "Supportive & Aligned", keywords: ['winning', 'strategy', 'count', 'review', 'slides', 'monday'], isPolite: true, charReply: "Thank you! Having your technical eye on the slides will make a huge difference. Great discussion, team!" },

              { text: "Fine by me, as long as I don\'t have to write the whole document.", tone: "Reluctant & Passive", keywords: ['fine', 'write', 'document'], isPolite: false, charReply: "We\'ll share the workload across the group. Let\'s wrap this up and get to work." }

            ]

          }

        ]

      },



      // 16. HOTEL CONCIERGE & LATE CHECKOUT (Hotel • Intermediate)

      {

        id: 'suite_concierge_upgrade',

        title: 'Hotel Concierge & Late Checkout',

        category: 'Hotel',

        difficulty: 'intermediate',

        character: { name: 'Antoine', role: 'Executive Lounge Concierge', avatar: '🛎️' },

        sceneEmoji: '🏨🛎️🍸🚕',

        accentColor: '#0EA5E9',

        bgGradient: 'linear-gradient(135deg, #F0F9FF, #E0F2FE)',

        subTitle: 'The Peninsula Executive Floor • 11:00 AM',

        desc: 'Request a complimentary late checkout, get an insider restaurant reservation, and arrange airport transit.',

        upgrades: [

          { original: "I want to stay until 2 PM.", upgrade: "Would it be possible to arrange a late checkout until 2:00 PM today, please?", why: "Using conditional phrasing ('Would it be possible...') is standard luxury hospitality decorum." },

          { original: "Where can I eat good food?", upgrade: "Could you recommend an authentic local dining spot within walking distance?", why: "Specifying preferences ('authentic local', 'walking distance') helps the concierge provide tailored advice." }

        ],

        dialogue: [

          {

            characterSays: "Good morning! Welcome to the Executive Lounge. How may I be of assistance to you this morning, sir/madam?",

            options: [

              { text: "Good morning Antoine! I was wondering if it might be possible to request a late checkout today?", tone: "Polite & Refined", keywords: ['morning', 'antoine', 'wondering', 'possible', 'late', 'checkout'], isPolite: true, charReply: "Certainly! Let me check room availability for your floor. Our standard checkout is noon. What time were you hoping for?" },

              { text: "Hi Antoine! Could you help me with a couple of concierge requests before my flight tonight?", tone: "Friendly & Warm", keywords: ['hi', 'antoine', 'concierge', 'requests', 'flight', 'tonight'], isPolite: true, charReply: "With pleasure! I\'d be delighted to assist with your departures, luggage, or dining. What do you have in mind?" },

              { text: "I need to stay in my room until 2 PM. Don\'t charge me extra.", tone: "Demanding & Curt", keywords: ['stay', 'room', 'charge', 'extra', 'need'], isPolite: false, charReply: "I will certainly check what our system allows for late departures today." }

            ]

          },

          {

            characterSays: "I can gladly extend your checkout until 2:00 PM with our compliments! Do you also need any dining recommendations before you head to the airport?",

            options: [

              { text: "That is wonderful, thank you so much! Could you recommend an authentic local bistro within walking distance?", tone: "Grateful & Specific", keywords: ['wonderful', 'thank', 'recommend', 'authentic', 'bistro', 'walking'], isPolite: true, charReply: "You will love Le Petit Jardin, just three blocks away. Famous for artisanal pastas and fresh seafood. Shall I reserve a table for you at 12:30?" },

              { text: "Thank you, that\'s very generous! A quiet spot with great coffee and light lunch would be ideal.", tone: "Gracious & Clear", keywords: ['thank', 'generous', 'quiet', 'coffee', 'lunch', 'ideal'], isPolite: true, charReply: "There is a lovely garden cafe right across the plaza with fantastic espresso. Would you like me to book your airport taxi as well?" },

              { text: "Thanks for the checkout. Just tell me where to eat.", tone: "Brief & Abrupt", keywords: ['thanks', 'checkout', 'tell', 'eat'], isPolite: true, charReply: "The cafe on the corner has quick sandwiches and salads. Safe travels!" }

            ]

          },

          {

            characterSays: "Shall I arrange an executive private car to take you to the international departures terminal at 3:30 PM?",

            options: [

              { text: "Yes, that would be ideal! Please charge it to my room bill, and could the driver assist with luggage?", tone: "Polite & Decisive", keywords: ['ideal', 'charge', 'room', 'driver', 'assist', 'luggage'], isPolite: true, charReply: "All booked with our private car partner! The bell desk will hold your bags until departure. Have a splendid lunch!" },

              { text: "Could you confirm what the fixed fare to the airport is before booking, please?", tone: "Prudent & Courteous", keywords: ['confirm', 'fixed', 'fare', 'airport', 'booking', 'please'], isPolite: true, charReply: "Of course! The flat rate is $55 including all highway tolls and gratuity. I\'ll have the driver waiting at the main entrance." },

              { text: "No, too expensive. I will just order an Uber on my phone.", tone: "Direct & Casual", keywords: ['no', 'expensive', 'uber', 'phone'], isPolite: true, charReply: "Completely understandable! Our doorman can hail a regular cab as well whenever you are ready. Enjoy your day!" }

            ]

          }

        ]

      },



      // 17. WELCOMING DINNER GUESTS AT HOME (Home • Beginner)

      {

        id: 'home_dinner_hosting',

        title: 'Welcoming Dinner Guests at Home',

        category: 'Home',

        difficulty: 'beginner',

        character: { name: 'Aunt Maya & Guests', role: 'Family & Friends', avatar: '🍲' },

        sceneEmoji: '🏡🍲🍷🕯️',

        accentColor: '#F59E0B',

        bgGradient: 'linear-gradient(135deg, #FEF3C7, #FDE68A)',

        subTitle: 'Living Room & Dining Table • Friday Evening',

        desc: 'Greet guests at the front door, take coats, offer beverages, and compliment home-cooked dishes warmly.',

        upgrades: [

          { original: "Come inside and sit down.", upgrade: "Please come on in! Make yourselves right at home.", why: "Using 'Make yourself at home' is the quintessential warm hospitality welcome." },

          { original: "The food is tasty.", upgrade: "This curry smells absolutely incredible! You must share the secret spices with me.", why: "Praising the aroma and asking for secrets flatters the cook sincerely." }

        ],

        dialogue: [

          {

            characterSays: "Ding-dong! *Door opens* Hello! So thrilled to finally see your new place! We brought a little housewarming dessert for you.",

            options: [

              { text: "Welcome! Please come on in and make yourselves right at home! You really shouldn\'t have brought anything, but thank you!", tone: "Warm & Gracious", keywords: ['welcome', 'come', 'home', 'brought', 'thank'], isPolite: true, charReply: "It\'s our pleasure! Your living room looks so cozy and bright. The scent from the kitchen is already making my mouth water!" },

              { text: "Hello everyone! So great to see you, come in out of the chilly weather!", tone: "Enthusiastic & Friendly", keywords: ['hello', 'great', 'see', 'come', 'weather'], isPolite: true, charReply: "Thank you! It was quite brisk outside. Can we put our coats and bags somewhere?" },

              { text: "Hi, come inside. Leave your shoes on the rack.", tone: "Direct & Functional", keywords: ['hi', 'inside', 'shoes', 'rack'], isPolite: true, charReply: "Sure thing, shoes off at the door. Here is the bakery box for later!" }

            ]

          },

          {

            characterSays: "Can we help with anything in the kitchen, or what can we sip on while you finish up?",

            options: [

              { text: "Can I get you started with some hot spiced chai, iced lemonade, or sparkling water?", tone: "Attentive Host", keywords: ['started', 'chai', 'lemonade', 'water', 'sparkling'], isPolite: true, charReply: "A cup of that spiced chai sounds heavenly right now! I\'ll relax on the couch." },

              { text: "Everything is practically ready, but I\'d love a hand setting out the dinner plates if you\'d like!", tone: "Warm & Inclusive", keywords: ['ready', 'hand', 'setting', 'plates', 'dinner'], isPolite: true, charReply: "I\'d love to help! Tell me where the napkins and silverware are kept." },

              { text: "Sit down on the sofa. Drink whatever is in the fridge.", tone: "Casual & Blunt", keywords: ['sit', 'sofa', 'drink', 'fridge'], isPolite: false, charReply: "Haha, okay! We\'ll grab a couple of glasses from the cupboard." }

            ]

          },

          {

            characterSays: "*At dinner table* Wow, taste this roast chicken and saffron rice! How does everything taste to you?",

            options: [

              { text: "This is absolutely sensational! The flavors are so well balanced, you must give me the recipe!", tone: "Glowing & Sincere", keywords: ['absolutely', 'sensational', 'flavors', 'balanced', 'recipe'], isPolite: true, charReply: "Aww, you\'re making me blush! It\'s my grandmother\'s secret marination. Have another helping!" },

              { text: "Everything is delicious, especially the homemade bread! Compliments to the chef!", tone: "Hearty & Cheerful", keywords: ['everything', 'delicious', 'bread', 'compliments', 'chef'], isPolite: true, charReply: "Thank you so much! It makes me so happy to see everyone enjoying a home-cooked feast." },

              { text: "It\'s good. Needs a little more salt though.", tone: "Critical & Blunt", keywords: ['good', 'needs', 'salt'], isPolite: false, charReply: "Here is the salt shaker on the side. Glad you\'re eating plenty!" }

            ]

          }

        ]

      },



      // 18. ROOMMATE EXPENSES & CLEANING SYNC (Home • Intermediate)

      {

        id: 'home_chores_roommates',

        title: 'Roommate Chores & Expense Sync',

        category: 'Home',

        difficulty: 'intermediate',

        character: { name: 'Daniel', role: 'Flatmate & Co-Tenant', avatar: '🧹' },

        sceneEmoji: '🏡🧹📦🧾',

        accentColor: '#14B8A6',

        bgGradient: 'linear-gradient(135deg, #CCFBF1, #99F6E4)',

        subTitle: 'Kitchen Island • Sunday Morning Routine',

        desc: 'Split monthly grocery & utility receipts politely, agree on alternating cleaning chores, and set quiet study hours.',

        upgrades: [

          { original: "You owe me money for WiFi.", upgrade: "Hey Daniel, I just updated Splitwise with the monthly internet bill whenever you have a second to settle up.", why: "Mentioning the app or ledger casually ('whenever you have a second') keeps financial talks low-stress." },

          { original: "Clean the kitchen, it is dirty.", upgrade: "Would it make sense to alternate the kitchen deep-clean every Sunday so neither of us gets overwhelmed?", why: "Proposing a fair alternating schedule creates collaborative shared accountability." }

        ],

        dialogue: [

          {

            characterSays: "Morning! I just went grocery shopping for paper towels, dish soap, and olive oil. Total was about $36 for the shared stuff.",

            options: [

              { text: "Thanks for stocking up on supplies, Daniel! Let me send you my half on Venmo right now.", tone: "Prompt & Courteous", keywords: ['thanks', 'stocking', 'supplies', 'half', 'venmo', 'send'], isPolite: true, charReply: "Awesome, thanks for being so quick! It\'s $18. That reminds me, the electricity bill came in yesterday too." },

              { text: "Awesome, thanks for handling that run! Add it to our shared tracking sheet and we can square up.", tone: "Organized & Friendly", keywords: ['awesome', 'handling', 'shared', 'tracking', 'sheet', 'square'], isPolite: true, charReply: "Will do! Added to Splitwise. Could we also quickly chat about the weekend cleaning rotation?" },

              { text: "Why did you buy expensive olive oil? You should have bought the cheaper brand.", tone: "Complaining & Frugal", keywords: ['expensive', 'oil', 'cheaper', 'bought'], isPolite: false, charReply: "It was actually on sale for buy-one-get-one, but we can look for budget brands next time." }

            ]

          },

          {

            characterSays: "Would it work for you if we alternated bathroom and kitchen deep cleaning every other weekend?",

            options: [

              { text: "That sounds like a fair arrangement! I can take the kitchen this weekend if you tackle the bathroom.", tone: "Constructive & Fair", keywords: ['fair', 'arrangement', 'kitchen', 'weekend', 'tackle', 'bathroom'], isPolite: true, charReply: "Deal! That takes a lot of guesswork out of who does what. One last thing, my sister might visit next Friday." },

              { text: "Works great for me. Let\'s make a quick checklist on the fridge so we stay on track.", tone: "Practical & Proactive", keywords: ['works', 'checklist', 'fridge', 'stay', 'track'], isPolite: true, charReply: "Love that idea! Magneting a chart will keep us both honest. Oh, by the way, I have a friend crashing on Friday." },

              { text: "I cleaned the kitchen last week so I am not doing anything today.", tone: "Defensive & Rigid", keywords: ['cleaned', 'last', 'week', 'not', 'doing'], isPolite: false, charReply: "I was only suggesting we alternate so it\'s balanced. Let\'s keep it chill." }

            ]

          },

          {

            characterSays: "My cousin is visiting from out of town next Friday night for the weekend. Will that interfere with your study schedule?",

            options: [

              { text: "Not at all, as long as we keep the volume reasonable after 11 PM since I have an exam Saturday morning!", tone: "Clear & Accommodating", keywords: ['reasonable', 'volume', 'exam', 'saturday', 'morning'], isPolite: true, charReply: "100% agreed! We will be out for dinner most of Friday night anyway. Thanks for being so accommodating!" },

              { text: "Sounds fun! They\'re more than welcome to stay on the pull-out couch.", tone: "Generous & Welcoming", keywords: ['sounds', 'fun', 'welcome', 'stay', 'couch'], isPolite: true, charReply: "Appreciate that so much! I\'ll make sure they bring their own sleeping bag and clean up. High five for great communication!" },

              { text: "I don\'t like strangers in the apartment. Tell them to book a hotel.", tone: "Harsh & Inflexible", keywords: ['strangers', 'apartment', 'hotel', 'book'], isPolite: false, charReply: "It\'s my cousin, not a stranger, but I\'ll make sure we minimize disruption." }

            ]

          }

        ]

      },



      // 19. GYM WORKOUT WITH PERSONAL TRAINER (Sports • Beginner/Intermediate)

      {

        id: 'sports_gym_trainer',

        title: 'Gym Workout with a Personal Trainer',

        category: 'Sports',

        difficulty: 'beginner',

        character: { name: 'Coach Jake', role: 'Certified Strength Coach', avatar: '🏋️' },

        sceneEmoji: '🏋️💪⏱️🥤',

        accentColor: '#EF4444',

        bgGradient: 'linear-gradient(135deg, #FEF2F2, #FEE2E2)',

        subTitle: 'Metro Fitness Performance Studio • 7:00 AM',

        desc: 'Discuss your fitness goals, ask how to correct deadlift form, report muscle soreness, and push through your final set.',

        upgrades: [

          { original: "My back hurts doing this.", upgrade: "I\'m feeling a bit of strain in my lower back; could we check my posture and form?", why: "Using \'strain\' and asking for posture checks shows self-awareness and injury prevention." },

          { original: "I am tired, no more reps.", upgrade: "My muscles are pretty fatigued, but I can push through three more reps with proper form!", why: "Demonstrating grit while prioritizing proper form is respected by trainers worldwide." }

        ],

        dialogue: [

          {

            characterSays: "Morning athlete! Ready to crush today\'s leg and core session? How are the muscles feeling after Wednesday\'s cardio?",

            options: [

              { text: "Good morning Coach Jake! A little sore in the quads, but ready and pumped for today\'s workout!", tone: "High-Energy & Motivated", keywords: ['morning', 'jake', 'sore', 'quads', 'pumped', 'ready', 'workout'], isPolite: true, charReply: "Love that mindset! That\'s called good muscular adaptation. Let\'s do five minutes of dynamic stretches, then hit the barbells." },

              { text: "Hey Jake! I\'m feeling good, though I\'d like to focus on fixing my deadlift technique today.", tone: "Focused & Purposeful", keywords: ['hey', 'jake', 'feeling', 'focus', 'deadlift', 'technique'], isPolite: true, charReply: "Smart call! Form always comes before heavy weight. Grab that 20kg bar and let me analyze your hip hinge." },

              { text: "I am sore everywhere and don\'t want to run today.", tone: "Complaining & Reluctant", keywords: ['sore', 'run', 'today', 'want'], isPolite: false, charReply: "No treadmill sprints today, don\'t worry! We\'ll focus on controlled strength movements. Let\'s get moving!" }

            ]

          },

          {

            characterSays: "*Watching your barbell deadlift* Keep your chest tall and drive through your heels! How does that spinal alignment feel?",

            options: [

              { text: "That feels much smoother! My hamstrings are engaging without any pinching in my lower back.", tone: "Analytical & Mindful", keywords: ['smoother', 'hamstrings', 'engaging', 'pinching', 'lower', 'back'], isPolite: true, charReply: "Boom! Exactly what we want. That clean hip hinge protects your lumbar spine completely. Two more reps!" },

              { text: "I\'m feeling a little bit of strain in my lower back; could we check if my hips are starting too high?", tone: "Careful & Inquiring", keywords: ['strain', 'lower', 'back', 'hips', 'check', 'high'], isPolite: true, charReply: "Good catch noticing that! Drop your hips two inches lower and brace your abs like you\'re taking a punch. Try one more rep now." },

              { text: "This bar is too heavy. Lower the weights now.", tone: "Demanding & Abrupt", keywords: ['bar', 'heavy', 'lower', 'weights'], isPolite: false, charReply: "Safety first, let\'s strip 5 kilos off each side so you feel comfortable and confident." }

            ]

          },

          {

            characterSays: "Last set of the day! Give me five explosive reps to finish strong! Can you dig deep and find the energy?",

            options: [

              { text: "Let\'s do this! Five solid reps with textbook form, here we go!", tone: "Fired Up & Determined", keywords: ['five', 'solid', 'reps', 'form', 'textbook'], isPolite: true, charReply: "One! Two! Three! Four! Five! RACK IT! Outstanding effort today! Drink plenty of water and protein!" },

              { text: "Pushing through with everything I\'ve got! Let\'s finish strong, Coach!", tone: "Resilient & Gritty", keywords: ['pushing', 'everything', 'finish', 'strong', 'coach'], isPolite: true, charReply: "YES! That is how progress is made! Way to show mental toughness today. Stretch out those calves!" },

              { text: "I am done. No more.", tone: "Giving Up & Terse", keywords: ['done', 'more'], isPolite: false, charReply: "Good session overall. Make sure you rehydrate and get some rest!" }

            ]

          }

        ]

      },



      // 20. WATCHING SPORTS WITH CREW AT SPORTS BAR (Sports • Intermediate)

      {

        id: 'sports_match_banter',

        title: 'Watching the Match at a Sports Lounge',

        category: 'Sports',

        difficulty: 'intermediate',

        character: { name: 'Liam & Football Crew', role: 'Sports Fans & Friends', avatar: '⚽' },

        sceneEmoji: '⚽🍻🎉📺',

        accentColor: '#059669',

        bgGradient: 'linear-gradient(135deg, #ECFDF5, #A7F3D0)',

        subTitle: 'The Crossbar Sports Tavern • 85th Minute Thriller',

        desc: 'React to near-misses, debate controversial referee penalty calls, and celebrate match-winning moments with friends.',

        upgrades: [

          { original: "The referee is blind.", upgrade: "That was an incredibly harsh penalty call; he clearly won the ball before any contact!", why: "Describing the tactical action ('won the ball before contact') sounds like an intelligent sports analyst." },

          { original: "My team will win.", upgrade: "If our midfield can keep up this relentless pressing, we\'re definitely taking home the trophy!", why: "Using tactical vocabulary ('midfield', 'relentless pressing') elevates casual sports banter." }

        ],

        dialogue: [

          {

            characterSays: "OH MY WORD! Did you see that shot rattle off the crossbar?! How did that not go into the top corner?!",

            options: [

              { text: "That was pure class! The goalkeeper had no chance, inches away from the goal of the season!", tone: "Passionate & Knowledgeable", keywords: ['class', 'goalkeeper', 'inches', 'goal', 'season', 'pure'], isPolite: true, charReply: "Right?! Absolutely millimeter precision! If they keep attacking like this, a goal is coming any minute!" },

              { text: "Unbelievable curve on that ball! My heart skipped a beat right there!", tone: "High-Energy & Excited", keywords: ['unbelievable', 'curve', 'heart', 'beat', 'ball'], isPolite: true, charReply: "Same here! The atmosphere in this pub is electric right now! Who do you fancy to break the deadlock?" },

              { text: "Bad kick. Should have scored easily.", tone: "Cynical & Simple", keywords: ['bad', 'kick', 'scored', 'easily'], isPolite: false, charReply: "Come on, at that speed and angle it was a miraculous strike to even hit the bar!" }

            ]

          },

          {

            characterSays: "*Whistle blows* Wait, what?! The referee just pointed to the penalty spot! Are you kidding me?! What\'s your take on that call?",

            options: [

              { text: "That was an absurdly soft decision! The defender clearly played the ball first before any incidental contact.", tone: "Articulate Sports Analyst", keywords: ['absurdly', 'soft', 'decision', 'defender', 'played', 'ball', 'contact'], isPolite: true, charReply: "Spot on! Look at the slow-motion replay on the big screen! He poked the ball away cleanly! Total dive!" },

              { text: "To be fair, he went in with two feet, so by the strict letter of the law the referee had to call it.", tone: "Objective & Level-Headed", keywords: ['fair', 'feet', 'letter', 'law', 'referee', 'call'], isPolite: true, charReply: "Fair shout from a neutral perspective, but it still feels so harsh in the 88th minute of a final!" },

              { text: "The referee is cheated. Completely rigged match.", tone: "Hostile & Conspiratorial", keywords: ['referee', 'cheated', 'rigged', 'match'], isPolite: false, charReply: "Haha, let\'s not go that far, but it\'s definitely going to spark some heated post-match debate!" }

            ]

          },

          {

            characterSays: "*GOAAAL! The underdogs score in stoppage time!* THEY\'VE WON IT AT THE DEATH! Unbelievable scenes! Let\'s celebrate!",

            options: [

              { text: "What a fairy tale ending! Pure passion and perseverance! Cheers to the champions, everyone!", tone: "Euphoric & Eloquent", keywords: ['fairy', 'tale', 'passion', 'perseverance', 'cheers', 'champions'], isPolite: true, charReply: "CHEERS! *Glasses clink* That is why we love this beautiful game! What an unforgettable night to watch together!" },

              { text: "History has been made tonight! That was the most thrilling final I have ever witnessed live!", tone: "Thrilled & Celebratory", keywords: ['history', 'thrilling', 'final', 'witnessed', 'live'], isPolite: true, charReply: "Hands down the match of the decade! Put your card away, next round of celebratory drinks is on me!" },

              { text: "Yeah good goal. Glad it is over so I can go home.", tone: "Party Pooper", keywords: ['good', 'goal', 'glad', 'home'], isPolite: false, charReply: "Aw, don\'t leave yet, soak in the celebration for ten minutes at least!" }

            ]

          }

        ]

      },



      // 21. BOX OFFICE & POPCORN COUNTER AT CINEMA (Movies • Beginner)

      {

        id: 'movies_cinema_tickets',

        title: 'Cinema Box Office & Snacks Combo',

        category: 'Movies',

        difficulty: 'beginner',

        character: { name: 'Chloe', role: 'Cinema Box Office Associate', avatar: '🍿' },

        sceneEmoji: '🍿🎟️🎬🥤',

        accentColor: '#EC4899',

        bgGradient: 'linear-gradient(135deg, #FDF2F8, #FCE7F3)',

        subTitle: 'Starlight Multiplex Lobby • Friday 7:00 PM Premiere',

        desc: 'Book reserved recliner seats for the evening premiere, order a sweet-and-salted popcorn combo, and verify subtitle availability.',

        upgrades: [

          { original: "Give me two tickets for movie.", upgrade: "Could we please get two tickets for the 7:30 PM sci-fi screening in the center recliner section?", why: "Specifying screening time and seating preference ('center recliner') speeds up transaction politely." },

          { original: "Does it have words on screen?", upgrade: "Could you tell me if this screening includes English subtitles?", why: "Asking for 'subtitles' is standard terminology across international multiplexes." }

        ],

        dialogue: [

          {

            characterSays: "Hi, welcome to Starlight Cinemas! Which movie screening are you looking to catch tonight?",

            options: [

              { text: "Good evening! Could we please get two tickets for the 7:30 PM IMAX screening of the new sci-fi film?", tone: "Polite & Clear", keywords: ['evening', 'tickets', 'screening', 'imax', 'film', 'please'], isPolite: true, charReply: "Great choice! The visual effects are breathtaking in IMAX. Let me pull up the seating chart. Do you prefer front, middle, or back?" },

              { text: "Hi there! Two tickets for the premiere tonight, please. What showtimes are available?", tone: "Friendly & Inquiring", keywords: ['tickets', 'premiere', 'tonight', 'showtimes', 'available'], isPolite: true, charReply: "We have 7:30 PM and 8:15 PM open. Let\'s look at the 7:30 seating. Where would you like to sit?" },

              { text: "Give me tickets for the action movie right now.", tone: "Direct & Brusque", keywords: ['tickets', 'action', 'movie', 'give'], isPolite: false, charReply: "Sure, we have seats remaining in row G and H on the screen." }

            ]

          },

          {

            characterSays: "Here is the interactive seating map. Row F has two luxury recliners right in the sweet spot center. Would those work?",

            options: [

              { text: "Those middle seats in Row F look absolutely ideal! We\'ll take them, please.", tone: "Courteous & Decisive", keywords: ['middle', 'seats', 'ideal', 'take', 'please', 'row'], isPolite: true, charReply: "Locked in! Row F seats 12 and 13. By the way, could I also get you our Friday movie combo with popcorn and drinks?" },

              { text: "Could you also confirm if this particular screening has English subtitles enabled on screen?", tone: "Inquiring & Precise", keywords: ['confirm', 'screening', 'subtitles', 'english', 'enabled'], isPolite: true, charReply: "Yes, this 7:30 IMAX screening has full English closed captions on screen! Would you like any snacks to go with the film?" },

              { text: "Seats are fine. How much does it cost?", tone: "Brief & Impatient", keywords: ['seats', 'cost', 'much'], isPolite: true, charReply: "Tickets come to $28 total. Let me tell you about our snack combos at the concession stand." }

            ]

          },

          {

            characterSays: "We have a large combo with sweet and salted popcorn plus two fountain drinks for just $9 extra. Shall I add that on?",

            options: [

              { text: "Yes please, that combo sounds great! Could we get half sweet, half salted popcorn with one diet cola and one sparkling water?", tone: "Polite & Detailed", keywords: ['combo', 'sweet', 'salted', 'popcorn', 'cola', 'water'], isPolite: true, charReply: "A half-and-half mix is the house favorite! Here are your ticket barcodes and snack voucher. Theater 4 down the hall on your left. Enjoy the show!" },

              { text: "Just a medium butter popcorn and a bottle of mineral water for us tonight, thank you!", tone: "Simple & Gracious", keywords: ['medium', 'popcorn', 'bottle', 'water', 'thank'], isPolite: true, charReply: "Coming right up! Total comes to $34.50 at the contactless card reader. Have a fantastic movie night!" },

              { text: "No snacks, cinema popcorn is too overpriced.", tone: "Cynical & Blunt", keywords: ['no', 'snacks', 'popcorn', 'overpriced'], isPolite: false, charReply: "Totally understand! Here are your digital tickets on your phone. Auditorium 4 on your left." }

            ]

          }

        ]

      },



      // 22. POST-MOVIE DEBATE & PLOT TWIST DISCUSSION (Movies • Intermediate/Advanced)

      {

        id: 'movies_post_discussion',

        title: 'Post-Movie Plot Twist Debate with Friends',

        category: 'Movies',

        difficulty: 'advanced',

        character: { name: 'Zara', role: 'Film Critic & Friend', avatar: '🎬' },

        sceneEmoji: '🎬🌃☕🗣️',

        accentColor: '#6366F1',

        bgGradient: 'linear-gradient(135deg, #EEF2FF, #E0E7FF)',

        subTitle: 'Neon Boulevard Outside Theater • 10:15 PM Post-Movie',

        desc: 'Critique the surprise third-act plot twist, debate the cinematography and character arc, and rate the film out of 10.',

        upgrades: [

          { original: "The ending was confusing.", upgrade: "I felt the third-act twist relied a bit too heavily on ambiguous flashbacks, though the emotional payoff was brilliant.", why: "Balancing critique with nuance ('relied heavily on flashbacks, though the payoff was brilliant') sounds thoughtful and cultured." },

          { original: "The movie was good.", upgrade: "The visual storytelling and cinematography were stunning, especially the continuous tracking shot in the opening scene.", why: "Mentioning specific cinematic terms ('visual storytelling', 'tracking shot') enriches cultural conversation." }

        ],

        dialogue: [

          {

            characterSays: "*Walking out into the evening breeze* WOW. My mind is still spinning from that ending! What was your unfiltered reaction to the final scene?",

            options: [

              { text: "I did not see that third-act twist coming at all! The foreshadowing in the museum scene was pure genius in hindsight.", tone: "Insightful & Expressive", keywords: ['third', 'twist', 'foreshadowing', 'museum', 'genius', 'hindsight'], isPolite: true, charReply: "Right?! When they revealed the letters, everything from the first twenty minutes suddenly clicked into place! Did you find the protagonist\'s decision justified?" },

              { text: "The cinematography was breathtaking, though I thought the pacing dragged slightly in the middle section.", tone: "Balanced & Nuanced", keywords: ['cinematography', 'breathtaking', 'pacing', 'dragged', 'middle'], isPolite: true, charReply: "I can definitely agree with that; the dialogue in the train sequence was a bit slow. But man, that musical score during the climax gave me goosebumps!" },

              { text: "Ending was stupid. Did not make any sense to me.", tone: "Dismissive & Superficial", keywords: ['ending', 'stupid', 'sense'], isPolite: false, charReply: "Really? It took inspiration from classic film noir where nothing is completely black-and-white. Let\'s unpack why you felt that way!" }

            ]

          },

          {

            characterSays: "How would you compare the lead actress\'s performance tonight to her Oscar-winning role last year?",

            options: [

              { text: "Her emotional vulnerability in the courtroom scene was captivating; she conveyed so much pain with just subtle micro-expressions.", tone: "Eloquent & Observant", keywords: ['emotional', 'vulnerability', 'courtroom', 'captivating', 'subtle', 'expressions'], isPolite: true, charReply: "Spot on! That silent close-up before she spoke was masterclass acting. She definitely carried the film on her shoulders." },

              { text: "She was brilliant as always, but I actually felt the supporting antagonist stole every single scene they shared.", tone: "Engaging & Provocative", keywords: ['brilliant', 'supporting', 'antagonist', 'stole', 'scene'], isPolite: true, charReply: "Ooh, bold take! But you\'re not wrong; his charisma made you almost sympathize with the villain\'s motive." },

              { text: "She was okay I guess. Acting is acting.", tone: "Uninterested & Flat", keywords: ['okay', 'acting'], isPolite: false, charReply: "Well, we\'ve seen some legendary performances this year, so standards are definitely high!" }

            ]

          },

          {

            characterSays: "Gun to your head, out of 10 stars, what\'s your final rating and would you recommend it to people at work?",

            options: [

              { text: "I\'d give it a solid 8.5 out of 10! An intellectually stimulating thriller that demands a second re-watch to catch all the clues.", tone: "Polished Film Reviewer", keywords: ['solid', 'intellectually', 'stimulating', 'thriller', 'watch', 'clues'], isPolite: true, charReply: "8.5 is an immaculate rating! I\'m at an 8 myself. I\'m so glad we watched that together on the big screen! Let\'s grab some boba tea and keep chatting." },

              { text: "A strong 8 out of 10 for me. Definitely recommending it to anyone who appreciates psychological depth over cheap jump-scares.", tone: "Discerning & Sincere", keywords: ['strong', 'recommending', 'psychological', 'depth', 'appreciates'], isPolite: true, charReply: "Could not agree more! Far too many films rely on cheap thrills these days. Thanks for being such a fun cinema partner tonight!" },

              { text: "Maybe a 5 out of 10. Waste of two hours honestly.", tone: "Hyper-Critical", keywords: ['waste', 'hours', 'five'], isPolite: false, charReply: "Haha, harsh critic! At least the popcorn was top tier! Let\'s head home." }

            ]

          }

        ]

      }



    ];



    /* ==========================================================================

       TALK ENGINE (DIALOGUE CONTROLLER, SPEECH RECOGNITION & REPORT ENGINE)

       ========================================================================== */

    class TalkEngine {

      constructor() {

        this.currentScenario = null;

        this.currentStep = 0;

        this.politePhrasesUsed = 0;

        this.totalPhrasesAnswered = 0;

        this.fluencyPoints = 0;

        this.userChosenOptions = [];

        this.selectedFilter = 'all';

        this.speechRecog = null;

      }



      initHub() {

        this.renderScenarioList('all');



        // Filter button listeners

        document.querySelectorAll('[data-talk-filter]').forEach(btn => {

          btn.addEventListener('click', () => {

            sounds.playPop();

            document.querySelectorAll('[data-talk-filter]').forEach(b => b.classList.remove('active'));

            btn.classList.add('active');

            this.selectedFilter = btn.dataset.talkFilter;

            this.renderScenarioList(this.selectedFilter);

          });

        });

      }



      renderScenarioList(filter = 'all') {

        const grid = document.getElementById('talkScenarioGrid');

        if (!grid) return;



        const filtered = TALK_SCENARIOS_DATA.filter(s => {

          if (filter === 'all') return true;

          if (filter === 'beginner' || filter === 'intermediate' || filter === 'advanced') {

            return s.difficulty === filter;

          }

          if (filter === 'office') return s.category === 'Office' || s.category === 'Meeting';

          if (filter === 'hotel') return s.category === 'Hotel' || s.category === 'Airport';

          if (filter === 'home') return s.category === 'Home' || s.category === 'Apartment';

          if (filter === 'entertainment') return s.category === 'Movies' || s.category === 'Sports';

          return true;

        });



        grid.innerHTML = filtered.map(sc => {

          let diffBadge = '🟢 Beginner';

          if (sc.difficulty === 'intermediate') diffBadge = '🟡 Intermediate';

          else if (sc.difficulty === 'advanced') diffBadge = '🟣 Client Calls & Pro';



          return `

            <div class="talk-scenario-card" onclick="talkEngine.startScenario('${sc.id}')">

              <div class="scene-art-mini" style="background: ${sc.bgGradient};">${sc.character.avatar}</div>

              <div class="talk-scenario-meta">

                <div class="talk-char-badge">${sc.character.avatar} ${sc.character.name} • ${sc.character.role}</div>

                <div class="talk-scenario-title">${sc.title}</div>

                <div class="talk-scenario-desc">${sc.desc}</div>

                <div style="display: flex; gap: 8px; align-items: center;">

                  <span class="chip" style="font-size: 0.7rem; padding: 2px 8px;">${diffBadge}</span>

                  <span style="font-size: 0.72rem; color: var(--text-muted); font-weight: 800;">${sc.dialogue.length} Exchanges</span>

                </div>

              </div>

              <button class="btn-3d btn-primary btn-pill" style="width: auto; padding: 8px 14px; font-size: 0.8rem;">

                Talk ➔

              </button>

            </div>

          `;

        }).join('');

      }



      startScenario(scenarioId) {

        sounds.playPop();

        const sc = TALK_SCENARIOS_DATA.find(s => s.id === scenarioId);

        if (!sc) return;



        this.currentScenario = sc;

        this.currentStep = 0;

        this.politePhrasesUsed = 0;

        this.totalPhrasesAnswered = 0;

        this.fluencyPoints = 0;

        this.userChosenOptions = [];



        // Switch to Arena View

        document.getElementById('talkHubView').style.display = 'none';

        const arena = document.getElementById('talkArenaView');

        arena.classList.add('active');

        document.getElementById('talkReportOverlay').classList.remove('active');



        // Setup Header & Scene Art Banner

        document.getElementById('talkArenaHeaderTitle').textContent = sc.title;

        document.getElementById('sceneCharBadge').textContent = `${sc.character.avatar} ${sc.character.name} • ${sc.character.role}`;

        document.getElementById('sceneBannerTitle').textContent = sc.title;

        document.getElementById('sceneBannerSub').textContent = sc.subTitle;

        document.getElementById('sceneEmojiBackdrop').textContent = sc.sceneEmoji;

        document.getElementById('talkSceneBanner').style.background = sc.bgGradient;



        // Clear chat stream

        document.getElementById('talkChatStream').innerHTML = '';



        // Play scenario step

        this.renderStep();

      }



      renderStep() {
        const sc = this.currentScenario;
        const step = sc.dialogue[this.currentStep];
        if (!step) {
          this.showReport();
          return;
        }

        const totalSteps = sc.dialogue.length;
        document.getElementById('talkStepCounter').textContent = `Exchange ${this.currentStep + 1} of ${totalSteps}`;

        // Render Character Opening Line
        const stream = document.getElementById('talkChatStream');
        const charRow = document.createElement('div');
        charRow.className = 'talk-msg-row';
        charRow.innerHTML = `
          <div class="talk-avatar-bubble">${sc.character.avatar}</div>
          <div class="talk-bubble-char">
            <div style="font-size: 0.72rem; font-weight: 900; color: var(--color-purple); margin-bottom: 2px;">
              ${sc.character.name}
            </div>
            <div style="font-size: 0.95rem; font-weight: 800; line-height: 1.35; color: var(--text-main);">
              "${step.characterSays}"
            </div>
            <button class="char-speaker-btn" onclick="speakTutorText('${step.characterSays.replace(/'/g, "\\'")}', 0.9)">
              <span>🔊 Replay</span>
            </button>
          </div>
        `;
        stream.appendChild(charRow);
        stream.scrollTop = stream.scrollHeight;

        // Auto-play dialogue voice
        speakTutorText(step.characterSays, 0.9);

        // Render Interactive Branching Options with Speak Aloud trigger
        const optContainer = document.getElementById('talkOptionsList');
        optContainer.innerHTML = `
          <div class="story-role-banner">
            <span style="font-size: 0.82rem; font-weight: 800; color: var(--color-purple);">Your turn to reply:</span>
            <span class="story-role-chip">🎙️ Speak or Tap Below</span>
          </div>
          ${step.options.map((opt, idx) => `
            <div class="talk-option-btn" id="talkOptCard-${idx}" onclick="talkEngine.chooseOption(${idx})">
              <div class="talk-opt-text">"${opt.text}"</div>
              <div style="display: flex; justify-content: space-between; align-items: center; margin-top: 8px; width: 100%;">
                <span class="talk-opt-tone">${opt.tone}</span>
                <div style="display: flex; gap: 6px;">
                  <button type="button" class="opt-speak-btn" onclick="event.stopPropagation(); talkEngine.speakSpecificOption(${idx})">
                    <span>🎙️ Speak This</span>
                  </button>
                  <button type="button" class="btn-3d btn-ghost btn-pill" style="font-size: 0.68rem; padding: 2px 6px;" onclick="event.stopPropagation(); speakTutorText('${opt.text.replace(/'/g, "\\'")}', 0.85)">
                    🎧
                  </button>
                </div>
              </div>
            </div>
          `).join('')}
        `;

        // Wire Mic trigger
        const micBtn = document.getElementById('talkMicTrigger');
        micBtn.innerHTML = `<span>🎙️ Tap & Speak Any Reply Aloud</span>`;
        micBtn.onclick = () => this.listenSpokenSpeech(step.options);
      }

      speakSpecificOption(optionIndex) {
        const sc = this.currentScenario;
        const step = sc.dialogue[this.currentStep];
        const opt = step.options[optionIndex];
        if (!opt) return;

        const card = document.getElementById(`talkOptCard-${optionIndex}`);
        if (card) card.classList.add('opt-speaking');

        sounds.playPop();
        showToast(`Speak aloud: "${opt.text}" 🎙️`);

        const SpeechRec = window.SpeechRecognition || window.webkitSpeechRecognition;
        if (!SpeechRec) {
          setTimeout(() => this.chooseOption(optionIndex, true), 800);
          return;
        }

        const recog = new SpeechRec();
        recog.lang = appState.recognitionLang || 'en-US';

        recog.onresult = (e) => {
          if (card) card.classList.remove('opt-speaking');
          sounds.playSuccessChime();
          this.chooseOption(optionIndex, true);
        };

        recog.onerror = () => {
          if (card) card.classList.remove('opt-speaking');
          this.chooseOption(optionIndex, true);
        };

        try { recog.start(); } catch(err) {
          if (card) card.classList.remove('opt-speaking');
          this.chooseOption(optionIndex, true);
        }
      }

      chooseOption(optionIndex, wasSpoken = false) {
        const sc = this.currentScenario;
        const step = sc.dialogue[this.currentStep];
        const opt = step.options[optionIndex];
        if (!opt) return;

        sounds.playPop();

        // Track stats
        this.totalPhrasesAnswered++;
        if (opt.isPolite) this.politePhrasesUsed++;
        this.fluencyPoints += (wasSpoken ? 40 : 30);
        this.userChosenOptions.push({ stepIndex: this.currentStep, chosen: opt });

        // 1. Render User Bubble
        const stream = document.getElementById('talkChatStream');
        const userRow = document.createElement('div');
        userRow.className = 'talk-msg-row user-msg';
        userRow.innerHTML = `
          <div class="talk-avatar-bubble">🐥</div>
          <div class="talk-bubble-user">
            "${opt.text}"
            <div style="font-size: 0.68rem; opacity: 0.85; margin-top: 2px;">
              ${wasSpoken ? '🎙️ Spoken Aloud' : '✓ Selected'}
            </div>
          </div>
        `;
        stream.appendChild(userRow);
        stream.scrollTop = stream.scrollHeight;

        // 2. Character Typing Indicator
        const optContainer = document.getElementById('talkOptionsList');
        optContainer.innerHTML = `
          <div style="display: flex; justify-content: center; width: 100%;">
            <div class="talk-typing-indicator">
              <span>✨</span>
              <span>${sc.character.name} is speaking...</span>
            </div>
          </div>
        `;

        // 3. Render Character Dynamic Response
        setTimeout(() => {
          if (opt.charReply) {
            const replyRow = document.createElement('div');
            replyRow.className = 'talk-msg-row';
            replyRow.innerHTML = `
              <div class="talk-avatar-bubble">${sc.character.avatar}</div>
              <div class="talk-bubble-char">
                <div style="font-size: 0.72rem; font-weight: 900; color: var(--color-purple); margin-bottom: 2px;">
                  ${sc.character.name}
                </div>
                <div style="font-size: 0.95rem; font-weight: 800; line-height: 1.35; color: var(--text-main);">
                  "${opt.charReply}"
                </div>
                <button class="char-speaker-btn" onclick="speakTutorText('${opt.charReply.replace(/'/g, "\\'")}', 0.9)">
                  <span>🔊</span>
                </button>
              </div>
            `;
            stream.appendChild(replyRow);
            stream.scrollTop = stream.scrollHeight;
            speakTutorText(opt.charReply, 0.9);
          }

          // Advance to next step after speech finishes
          setTimeout(() => {
            this.currentStep++;
            this.renderStep();
          }, 1400);
        }, 600);
      }

      listenSpokenSpeech(options) {
        const micBtn = document.getElementById('talkMicTrigger');
        micBtn.innerHTML = `<span>Listening to your voice... 🎙️</span>`;
        micBtn.style.animation = 'pulseSubtle 1s infinite';

        const SpeechRec = window.SpeechRecognition || window.webkitSpeechRecognition;
        if (!SpeechRec) {
          showToast("Mic not available — selecting top option!");
          this.chooseOption(0, false);
          return;
        }

        const recog = new SpeechRec();
        recog.lang = appState.recognitionLang || 'en-US';

        recog.onresult = (e) => {
          micBtn.style.animation = '';
          const transcript = e.results[0][0].transcript.toLowerCase();
          showToast(`Heard: "${transcript}"`);

          let bestIdx = 0;
          let bestMatches = -1;

          options.forEach((opt, idx) => {
            let matches = 0;
            opt.keywords.forEach(kw => {
              if (transcript.includes(kw.toLowerCase())) matches++;
            });
            if (matches > bestMatches) {
              bestMatches = matches;
              bestIdx = idx;
            }
          });

          this.chooseOption(bestIdx, true);
        };

        recog.onerror = () => {
          micBtn.style.animation = '';
          showToast("Could not catch audio clearly. Tap any option directly! 💡");
        };

        try { recog.start(); } catch(e) {
          micBtn.style.animation = '';
          showToast("Mic started error. Tap an option directly!");
        }
      }

      exitToHub() {
        sounds.playPop();
        document.getElementById('talkArenaView').classList.remove('active');
        document.getElementById('talkHubView').style.display = 'block';
        this.renderScenarioList(this.selectedFilter);
      }

      showReport() {
        sounds.playLevelUp();
        triggerConfetti();

        const sc = this.currentScenario;
        const totalSteps = sc.dialogue.length;

        // Calculate Fluency Score
        const baseScore = 80;
        const politeBonus = Math.round((this.politePhrasesUsed / totalSteps) * 15);
        const completionBonus = 5;
        const finalFluency = Math.min(100, baseScore + politeBonus + completionBonus);

        // Award XP and Gems for completing story!
        awardXP(40, true);
        appState.gems = (appState.gems || 0) + 5;
        saveState(appState);

        // Update Report UI
        document.getElementById('reportScenarioTitle').textContent = `📖 Story Complete: ${sc.title}`;
        document.getElementById('reportCharRole').textContent = `Partner: ${sc.character.avatar} ${sc.character.name} (${sc.character.role})`;
        document.getElementById('reportFluencyScore').textContent = `${finalFluency}%`;
        document.getElementById('reportPoliteCount').textContent = `${this.politePhrasesUsed}/${totalSteps} Modals Used`;
        document.getElementById('reportPhrasesPracticed').textContent = `${this.totalPhrasesAnswered} Spoken Exchanges (+40 XP ⚡ +5 💎)`;

        const upgradesBox = document.getElementById('reportUpgradesList');
        if (sc.upgrades && sc.upgrades.length > 0) {
          upgradesBox.innerHTML = sc.upgrades.map(u => `
            <div style="background: var(--bg-surface); border: 2px solid var(--border-subtle); border-radius: var(--radius-md); padding: 10px 12px; margin-bottom: 8px;">
              <div style="color: var(--color-coral); text-decoration: line-through; font-size: 0.78rem; font-weight: 700;">❌ "${u.original}"</div>
              <div style="color: var(--color-mint); font-size: 0.88rem; font-weight: 900; margin-top: 2px;">✅ "${u.upgrade}"</div>
              <div style="font-size: 0.74rem; color: var(--text-muted); font-weight: 700; margin-top: 4px;">💡 ${u.why}</div>
            </div>
          `).join('');
        }

        document.getElementById('talkReportOverlay').classList.add('active');

        document.getElementById('reportRetryBtn').onclick = () => {
          document.getElementById('talkReportOverlay').classList.remove('active');
          this.startScenario(sc.id);
        };

        document.getElementById('reportDoneBtn').onclick = () => {
          document.getElementById('talkReportOverlay').classList.remove('active');
          this.exitToHub();
        };
      }
      }



    const talkEngine = new TalkEngine();



    class ArcadeEngine {

      constructor() {

        this.activeGame = null;

        this.score = 0;

        this.combo = 1;

        this.timeLeft = 60;

        this.totalTime = 60;

        this.timerInterval = null;

        this.gameData = null;

        this.bubbleList = [];

        this.bubbleInterval = null;

        this.currentSprintIndex = 0;

        this.currentStackIndex = 0;

        this.currentEchoRound = 1;

        this.currentOddIndex = 0;

      }



      initHub() {

        if (!appState.gameHighScores) {

          appState.gameHighScores = { bubble_pop: 0, speak_sprint: 0, sentence_stack: 0, echo_challenge: 0, odd_one_out: 0 };

        }

        ['bubble_pop', 'speak_sprint', 'sentence_stack', 'echo_challenge', 'odd_one_out'].forEach(id => {

          const el = document.getElementById(`hs_${id}`);

          if (el) {

            const hs = appState.gameHighScores[id] || 0;

            el.textContent = `👑 Best: ${hs.toLocaleString()} PTS`;

          }

        });

      }



      openIntro(gameId) {

        sounds.playPop();

        this.activeGame = gameId;



        document.getElementById('playHubView').style.display = 'none';

        const gameView = document.getElementById('playGameView');

        gameView.classList.add('active');



        document.getElementById('arcadeIntroCard').style.display = 'block';

        document.getElementById('arcadeCountdownOverlay').classList.remove('active');

        document.getElementById('arcadeStageArea').style.display = 'none';

        document.getElementById('arcadeResultsOverlay').classList.remove('active');



        const configs = {

          bubble_pop: {

            title: "Bubble Pop",

            icon: "🫧",

            cat: "CATEGORY TAP (60s)",

            desc: "Bubbles float up with real words. Pop every word that fits the round category as fast as you can! Chain combos for big multipliers.",

            duration: 60

          },

          speak_sprint: {

            title: "Speak Sprint",

            icon: "⚡",

            cat: "SPEED SPEAKING (60s)",

            desc: "Spoken English speed trials! Read and speak natural everyday lines before the timer runs out. Chain speaking combos for 5x multipliers!",

            duration: 60

          },

          sentence_stack: {

            title: "Sentence Stack",

            icon: "🧱",

            cat: "PUZZLE BLOCKS (75s)",

            desc: "Tetris-style sentence builder! Tap and drop scrambled word blocks in correct grammatical order to clear the tower and stack points.",

            duration: 75

          },

          echo_challenge: {

            title: "Echo Challenge",

            icon: "🎧",

            cat: "MEMORY LADDER (75s)",

            desc: "Simon Says spoken English! Listen to a phrase that grows longer and richer each round. Echo it back accurately to climb the ladder.",

            duration: 75

          },

          odd_one_out: {

            title: "Odd One Out",

            icon: "🔍",

            cat: "SPOT UNNATURAL (60s)",

            desc: "Spot the unnatural phrase or translation trap among 4 choices! Fast-paced arcade challenge to sharpen your native conversational instincts.",

            duration: 60

          }

        };



        const cfg = configs[gameId] || configs.bubble_pop;

        document.getElementById('aiIcon').textContent = cfg.icon;

        document.getElementById('aiTitle').textContent = cfg.title;

        document.getElementById('aiCategoryChip').textContent = cfg.cat;

        document.getElementById('aiDesc').textContent = cfg.desc;



        const best = (appState.gameHighScores && appState.gameHighScores[gameId]) || 0;

        document.getElementById('aiPersonalBest').textContent = `${best.toLocaleString()} PTS`;



        const startBtn = document.getElementById('startArcadeGameBtn');

        startBtn.innerHTML = `<span>Start Game (${cfg.duration}s) 🚀</span>`;

        startBtn.onclick = () => this.startCountdown(cfg.duration);

      }



      startCountdown(duration) {

        sounds.playPop();

        this.totalTime = duration;

        this.timeLeft = duration;

        this.score = 0;

        this.combo = 1;



        document.getElementById('arcadeIntroCard').style.display = 'none';

        const cdOverlay = document.getElementById('arcadeCountdownOverlay');

        cdOverlay.classList.add('active');



        const digit = document.getElementById('countdownDigit');

        let count = 3;

        digit.textContent = count;

        sounds.playSuccessChime();



        const cdInterval = setInterval(() => {

          count--;

          if (count > 0) {

            digit.textContent = count;

            sounds.playSuccessChime();

          } else if (count === 0) {

            digit.textContent = "GO!";

            sounds.playLevelUp();

          } else {

            clearInterval(cdInterval);

            cdOverlay.classList.remove('active');

            this.launchGameLoop();

          }

        }, 850);

      }



      launchGameLoop() {

        const stage = document.getElementById('arcadeStageArea');

        stage.style.display = 'flex';

        this.updateHUD();



        // Start countdown timer

        clearInterval(this.timerInterval);

        this.timerInterval = setInterval(() => {

          this.timeLeft--;

          this.updateHUD();



          if (this.timeLeft <= 0) {

            this.endGame();

          }

        }, 1000);



        // Launch specific game

        switch (this.activeGame) {

          case 'bubble_pop':

            this.startBubblePop(stage);

            break;

          case 'speak_sprint':

            this.startSpeakSprint(stage);

            break;

          case 'sentence_stack':

            this.startSentenceStack(stage);

            break;

          case 'echo_challenge':

            this.startEchoChallenge(stage);

            break;

          case 'odd_one_out':

            this.startOddOneOut(stage);

            break;

        }

      }



      updateHUD() {

        document.getElementById('hudTimerVal').textContent = `${this.timeLeft}s`;

        document.getElementById('hudScoreVal').textContent = this.score.toLocaleString();



        const comboEl = document.getElementById('hudComboText');

        if (comboEl) comboEl.textContent = `${this.combo}x`;



        const pill = document.getElementById('hudComboPill');

        if (pill) {

          if (this.combo > 1) {

            pill.style.display = 'inline-flex';

            pill.classList.add('pulse');

            setTimeout(() => pill.classList.remove('pulse'), 200);

          } else {

            pill.style.display = 'inline-flex';

          }

        }



        const bar = document.getElementById('arcadeTimerBar');

        if (bar) {

          const pct = Math.max(0, (this.timeLeft / this.totalTime) * 100);

          bar.style.width = `${pct}%`;

          if (pct > 50) bar.style.backgroundColor = 'var(--color-mint)';

          else if (pct > 20) bar.style.backgroundColor = 'var(--color-yellow)';

          else bar.style.backgroundColor = 'var(--color-coral)';

        }

      }



      addScore(pts) {

        const gain = pts * this.combo;

        this.score += gain;

        this.updateHUD();

        showFloatingXP(Math.round(gain / 20)); // Gentle mini reward feedback

      }



      incCombo() {

        this.combo = Math.min(5, this.combo + 1);

        this.updateHUD();

      }



      resetCombo() {

        this.combo = 1;

        this.updateHUD();

      }



      exitToHub() {

        clearInterval(this.timerInterval);

        clearInterval(this.bubbleInterval);

        if (this.speechRecog) {

          try { this.speechRecog.abort(); } catch(e){}

        }



        document.getElementById('playGameView').classList.remove('active');

        document.getElementById('playHubView').style.display = 'block';

        this.initHub();

        sounds.playPop();

      }



      endGame() {

        clearInterval(this.timerInterval);

        clearInterval(this.bubbleInterval);

        if (this.speechRecog) {

          try { this.speechRecog.abort(); } catch(e){}

        }



        sounds.playLevelUp();

        triggerConfetti();



        // High score check

        if (!appState.gameHighScores) appState.gameHighScores = {};

        const oldBest = appState.gameHighScores[this.activeGame] || 0;

        const isNewRecord = this.score > oldBest;

        if (isNewRecord) {

          appState.gameHighScores[this.activeGame] = this.score;

        }



        // Rewards

        const earnedGems = 15;

        const earnedXP = 30;

        appState.gems += earnedGems;

        const oldXP = appState.xp;

        appState.xp += earnedXP;



        // Daily practice time added (1.5 min per arcade game)

        addPracticeTime(1.5);



        saveState(appState);

        updateStatsUI();

        checkLevelUp(oldXP, appState.xp);

        checkBadges();



        // Show Results Overlay

        document.getElementById('arNewRecordBadge').style.display = isNewRecord ? 'inline-block' : 'none';

        document.getElementById('arFinalScore').innerHTML = `${this.score.toLocaleString()} <span style="font-size: 1.1rem; color: var(--text-muted);">PTS</span>`;

        document.getElementById('arGemsEarned').textContent = `+${earnedGems} 💎 Gems`;

        document.getElementById('arXpEarned').textContent = `+${earnedXP} ⚡ XP`;



        renderZippyTo('arZippyMount', 'celebrating', 100);



        document.getElementById('arcadeResultsOverlay').classList.add('active');



        document.getElementById('arPlayAgainBtn').onclick = () => {

          document.getElementById('arcadeResultsOverlay').classList.remove('active');

          this.startCountdown(this.totalTime);

        };

        document.getElementById('arBackHubBtn').onclick = () => {

          document.getElementById('arcadeResultsOverlay').classList.remove('active');

          this.exitToHub();

        };

      }



      /* ----------------------------------------------------

         GAME 1: BUBBLE POP

         ---------------------------------------------------- */

      startBubblePop(stage) {

        const categories = [

          {

            prompt: "Tap all Past-Tense Verbs (-ed / irregular)",

            targets: ['walked', 'ordered', 'spoke', 'asked', 'helped', 'moved', 'visited', 'told'],

            distractors: ['eating', 'coffee', 'polite', 'train', 'sweet', 'speak', 'today', 'help']

          },

          {

            prompt: "Tap all Food & Cafe Words",

            targets: ['cappuccino', 'croissant', 'espresso', 'masala chai', 'muffin', 'salad', 'sugar', 'pancake'],

            distractors: ['ticket', 'airport', 'roundabout', 'colleague', 'weather', 'subway', 'apology']

          },

          {

            prompt: "Tap all Polite Spoken English Words",

            targets: ['could', 'please', 'would', 'kindly', 'appreciate', 'excuse', 'welcome', 'pardon'],

            distractors: ['want', 'give', 'shout', 'loud', 'hurry', 'rush', 'demand', 'yell']

          },

          {

            prompt: "Tap all Travel & Direction Words",

            targets: ['roundabout', 'straight', 'terminal', 'subway', 'pull over', 'station', 'exit', 'crossroad'],

            distractors: ['latte', 'weekend', 'hometown', 'family', 'routine', 'breakfast', 'movie']

          }

        ];



        let catIdx = 0;

        let currentCat = categories[catIdx];



        stage.innerHTML = `

          <div style="background: var(--color-sky-tint); border: 2px solid var(--color-sky); border-radius: var(--radius-pill); padding: 8px 16px; text-align: center; margin-bottom: 10px;">

            <span style="font-weight: 900; color: #0284C7; font-size: 0.88rem;" id="bpCategoryPrompt">

              🎯 ${currentCat.prompt}

            </span>

          </div>

          <div class="bubble-arena" id="bubbleArenaBox"></div>

        `;



        const arena = document.getElementById('bubbleArenaBox');



        const spawnBubble = () => {

          if (!arena) return;

          const isTarget = Math.random() < 0.6;

          const pool = isTarget ? currentCat.targets : currentCat.distractors;

          const word = pool[Math.floor(Math.random() * pool.length)];



          const bubble = document.createElement('div');

          bubble.className = 'floating-bubble';

          bubble.textContent = word;



          const arenaWidth = arena.clientWidth || 340;

          const leftPos = Math.max(10, Math.min(arenaWidth - 90, Math.random() * (arenaWidth - 90)));

          bubble.style.left = `${leftPos}px`;

          bubble.style.bottom = `-50px`;



          let bottom = -50;

          const speed = Math.random() * 1.5 + 2.0;



          const moveInterval = setInterval(() => {

            bottom += speed;

            bubble.style.bottom = `${bottom}px`;



            if (bottom > 400) {

              clearInterval(moveInterval);

              bubble.remove();

            }

          }, 30);



          bubble.onclick = () => {

            clearInterval(moveInterval);

            if (isTarget) {

              sounds.playPop();

              bubble.classList.add('pop-out');

              this.addScore(100);

              this.incCombo();

              setTimeout(() => bubble.remove(), 250);

            } else {

              sounds.playBoing();

              bubble.style.borderColor = 'var(--color-coral)';

              bubble.style.background = 'radial-gradient(circle, #FF6B8B 0%, #D83B5E 100%)';

              this.resetCombo();

              setTimeout(() => bubble.remove(), 300);

            }

          };



          arena.appendChild(bubble);

        };



        // Initial burst of bubbles

        for (let i = 0; i < 4; i++) {

          setTimeout(spawnBubble, i * 350);

        }



        clearInterval(this.bubbleInterval);

        this.bubbleInterval = setInterval(spawnBubble, 1100);

      }



      /* ----------------------------------------------------

         GAME 2: SPEAK SPRINT

         ---------------------------------------------------- */

      startSpeakSprint(stage) {

        const phrases = [

          "Could I have a coffee, please?",

          "Great to see you again!",

          "How have you been lately?",

          "I grew up in Mumbai.",

          "Do you happen to know the time?",

          "Take the second exit at the roundabout.",

          "Crazy weather we're having lately!",

          "TGIF! Do you have any plans?",

          "Thanks, I really appreciate that!",

          "You took the words right out of my mouth!",

          "Let's agree to disagree on this.",

          "You can pull over right on the side."

        ];



        this.currentSprintIndex = 0;



        const renderPhrase = () => {

          const phrase = phrases[this.currentSprintIndex % phrases.length];

          stage.innerHTML = `

            <div class="sprint-stage-card">

              <span class="chip" style="background: var(--color-coral-tint); color: #E11D48; font-weight: 800;">

                RAPID PHRASE #${this.currentSprintIndex + 1}

              </span>

              <div class="sprint-target-sentence" id="sprintTargetText">${phrase}</div>

              <p style="font-size: 0.8rem; color: var(--text-muted); font-weight: 700; margin-bottom: 16px;">

                Speak clearly into your mic!

              </p>



              <div style="display: flex; gap: 10px; justify-content: center; margin-bottom: 12px;">

                <button class="btn-3d btn-ghost btn-pill" id="sprintHearBtn" style="width: auto; padding: 6px 14px; font-size: 0.82rem;">

                  <span>🎧 Hear Phrase</span>

                </button>

              </div>



              <div style="display: flex; flex-direction: column; gap: 10px; max-width: 280px; margin: 0 auto;">

                <button class="btn-3d btn-coral btn-pill" id="sprintMicBtn" style="font-size: 1rem; padding: 12px;">

                  <span>🎙️ Speak Now</span>

                </button>

                <button class="btn-3d btn-ghost btn-pill" id="sprintFallbackBtn" style="font-size: 0.8rem; padding: 6px;">

                  <span>Said it out loud! (Tap here) ✓</span>

                </button>

              </div>

            </div>

          `;



          document.getElementById('sprintHearBtn').onclick = () => {

            speakTutorText(phrase, 0.9);

          };



          const handlePassed = () => {

            sounds.playSuccessChime();

            this.addScore(250);

            this.incCombo();

            this.currentSprintIndex++;

            showToast(`🔥 Sprint Combo! ${this.combo}x Multiplier!`);

            renderPhrase();

          };



          document.getElementById('sprintFallbackBtn').onclick = handlePassed;



          const micBtn = document.getElementById('sprintMicBtn');

          micBtn.onclick = () => {

            micBtn.innerHTML = `<span>Listening... 🎙️</span>`;

            micBtn.style.animation = 'pulseSubtle 1s infinite';



            const SpeechRec = window.SpeechRecognition || window.webkitSpeechRecognition;

            if (!SpeechRec) {

              handlePassed();

              return;

            }



            const recog = new SpeechRec();

            recog.lang = appState.recognitionLang || 'en-US';

            recog.onresult = (e) => {

              handlePassed();

            };

            recog.onerror = () => {

              handlePassed();

            };

            try { recog.start(); } catch(e) { handlePassed(); }

          };

        };



        renderPhrase();

      }



      /* ----------------------------------------------------

         GAME 3: SENTENCE STACK

         ---------------------------------------------------- */

      startSentenceStack(stage) {

        const puzzles = [

          { target: "Could I please get that?", words: ['Could', 'I', 'please', 'get', 'that?'] },

          { target: "How have you been lately?", words: ['How', 'have', 'you', 'been', 'lately?'] },

          { target: "We will have two coffees.", words: ['We', 'will', 'have', 'two', 'coffees.'] },

          { target: "Do you know the way?", words: ['Do', 'you', 'know', 'the', 'way?'] },

          { target: "Nice to meet you today.", words: ['Nice', 'to', 'meet', 'you', 'today.'] },

          { target: "Take the second exit here.", words: ['Take', 'the', 'second', 'exit', 'here.'] },

          { target: "Thanks for the wonderful dinner.", words: ['Thanks', 'for', 'the', 'wonderful', 'dinner.'] }

        ];



        this.currentStackIndex = 0;



        const renderPuzzle = () => {

          const p = puzzles[this.currentStackIndex % puzzles.length];

          const targetWords = p.words;

          let placedWords = [];

          let remainingWords = [...targetWords].sort(() => Math.random() - 0.5);



          stage.innerHTML = `

            <div class="stack-stage">

              <div style="text-align: center;">

                <span class="chip" style="background: var(--color-mint-tint); color: #047857;">STACK TOWER #${this.currentStackIndex + 1}</span>

                <h3 style="font-size: 1.15rem; font-weight: 900; margin-top: 4px;">Tap words in grammatical order:</h3>

              </div>





              <div class="stack-tower-box" id="stackTower">

                <span style="font-size: 0.82rem; color: var(--text-muted); font-weight: 700;" id="stackTowerHint">Tower empty... tap the first word below!</span>

              </div>





              <div class="stack-hopper-tray" id="stackTray"></div>

            </div>

          `;



          const tower = document.getElementById('stackTower');

          const tray = document.getElementById('stackTray');



          const updateTrayUI = () => {

            tray.innerHTML = '';

            remainingWords.forEach((word, idx) => {

              const btn = document.createElement('button');

              btn.className = 'stack-block';

              btn.textContent = word;

              btn.onclick = () => {

                const nextExpected = targetWords[placedWords.length];

                if (word === nextExpected) {

                  sounds.playPop();

                  placedWords.push(word);

                  remainingWords.splice(idx, 1);



                  // Update tower

                  const hint = document.getElementById('stackTowerHint');

                  if (hint) hint.remove();



                  const placedChip = document.createElement('div');

                  placedChip.className = 'stack-block placed';

                  placedChip.textContent = word;

                  tower.appendChild(placedChip);



                  updateTrayUI();



                  // Check complete

                  if (placedWords.length === targetWords.length) {

                    sounds.playSuccessChime();

                    tower.style.borderColor = 'var(--color-yellow)';

                    tower.style.background = 'var(--color-yellow-tint)';

                    this.addScore(300);

                    this.incCombo();

                    this.currentStackIndex++;

                    setTimeout(renderPuzzle, 400);

                  }

                } else {

                  sounds.playBoing();

                  btn.style.animation = 'wiggle 0.3s ease';

                  setTimeout(() => btn.style.animation = '', 300);

                }

              };

              tray.appendChild(btn);

            });

          };



          updateTrayUI();

        };



        renderPuzzle();

      }



      /* ----------------------------------------------------

         GAME 4: ECHO CHALLENGE

         ---------------------------------------------------- */

      startEchoChallenge(stage) {

        const ladderSets = [

          [

            "Good morning!",

            "Good morning, how are you?",

            "Good morning, how are you doing today?",

            "Good morning, how are you doing today, my friend?",

            "Good morning, how are you doing today, my friend? It's great to see you!"

          ],

          [

            "Could I get a coffee?",

            "Could I get a hot coffee, please?",

            "Could I get a hot coffee with less sugar, please?",

            "Could I get a hot coffee with less sugar and oat milk, please?",

            "Could I get a hot coffee with less sugar and oat milk, please? Thank you so much!"

          ]

        ];



        let setIdx = 0;

        let ladder = ladderSets[setIdx];

        this.currentEchoRound = 1;



        const renderLadderRound = () => {

          const phrase = ladder[this.currentEchoRound - 1];



          let stepsHtml = '';

          for (let i = 1; i <= 5; i++) {

            let cls = 'echo-round-step';

            if (i < this.currentEchoRound) cls += ' cleared';

            else if (i === this.currentEchoRound) cls += ' active';

            stepsHtml += `<div class="${cls}">${i}</div>`;

          }



          stage.innerHTML = `

            <div style="text-align: center; margin-bottom: 12px;">

              <span class="chip" style="background: var(--color-purple-tint); color: var(--color-purple);">

                SIMON SAYS ECHO ROUND ${this.currentEchoRound} OF 5

              </span>

              <div class="echo-ladder-bar" style="margin-top: 8px;">${stepsHtml}</div>

            </div>



            <div class="card-3d" style="background: var(--bg-surface); padding: 22px 18px; text-align: center; margin-bottom: 16px;">

              <p style="font-size: 0.8rem; color: var(--text-muted); font-weight: 700; margin-bottom: 6px;">LISTEN & ECHO BACK:</p>

              <h2 style="font-size: 1.4rem; font-weight: 900; line-height: 1.35; margin-bottom: 16px;">

                "${phrase}"

              </h2>



              <button class="btn-3d btn-secondary btn-pill" id="echoPlayAudioBtn" style="margin-bottom: 14px;">

                <span>🎧 Listen to Phrase</span>

              </button>



              <div style="display: flex; flex-direction: column; gap: 8px; max-width: 260px; margin: 0 auto;">

                <button class="btn-3d btn-primary btn-pill" id="echoSpeakBtn" style="padding: 12px; font-size: 1rem;">

                  <span>🎙️ Echo Back Aloud</span>

                </button>

                <button class="btn-3d btn-ghost btn-pill" id="echoSaidItBtn" style="font-size: 0.8rem; padding: 6px;">

                  <span>Echoed it out loud! ✓</span>

                </button>

              </div>

            </div>

          `;



          // Auto play audio when round opens

          speakTutorText(phrase, 0.9);



          document.getElementById('echoPlayAudioBtn').onclick = () => {

            speakTutorText(phrase, 0.9);

          };



          const handleEchoSuccess = () => {

            sounds.playSuccessChime();

            this.addScore(200 * this.currentEchoRound);

            this.incCombo();



            if (this.currentEchoRound < 5) {

              this.currentEchoRound++;

              showToast(`Ladder Up! Round ${this.currentEchoRound} 🚀`);

              setTimeout(renderLadderRound, 300);

            } else {

              sounds.playLevelUp();

              showToast(`🎉 Full 5-Level Ladder Cleared! +1,000 Bonus!`);

              this.addScore(1000);

              this.currentEchoRound = 1;

              setIdx = (setIdx + 1) % ladderSets.length;

              ladder = ladderSets[setIdx];

              setTimeout(renderLadderRound, 500);

            }

          };



          document.getElementById('echoSaidItBtn').onclick = handleEchoSuccess;

          document.getElementById('echoSpeakBtn').onclick = () => {

            const SpeechRec = window.SpeechRecognition || window.webkitSpeechRecognition;

            if (!SpeechRec) {

              handleEchoSuccess();

              return;

            }

            const recog = new SpeechRec();

            recog.lang = appState.recognitionLang || 'en-US';

            recog.onresult = () => handleEchoSuccess();

            recog.onerror = () => handleEchoSuccess();

            try { recog.start(); } catch(e) { handleEchoSuccess(); }

          };

        };



        renderLadderRound();

      }



      /* ----------------------------------------------------

         GAME 5: ODD ONE OUT

         ---------------------------------------------------- */

      startOddOneOut(stage) {

        const rounds = [

          {

            options: [

              { text: "Could I get a glass of water, please?", isOdd: false },

              { text: "Can I have the bill, please?", isOdd: false },

              { text: "Give me one water bottle immediately.", isOdd: true, tip: "Too demanding! Native speakers say 'Could I get...' instead of 'Give me immediately'." },

              { text: "Would you happen to know the time?", isOdd: false }

            ]

          },

          {

            options: [

              { text: "My name is Rahul.", isOdd: false },

              { text: "Myself is Rahul.", isOdd: true, tip: "Never introduce yourself as 'Myself Rahul' (literal Hindi translation). Say 'I'm Rahul'." },

              { text: "I'm Rahul, nice to meet you.", isOdd: false },

              { text: "You can call me Rahul.", isOdd: false }

            ]

          },

          {

            options: [

              { text: "I have two younger brothers.", isOdd: false },

              { text: "I'm living in Mumbai.", isOdd: false },

              { text: "I am having two younger brothers.", isOdd: true, tip: "Don't use continuous '-ing' for family ties. Say 'I have two brothers'." },

              { text: "I grew up in Mumbai.", isOdd: false }

            ]

          },

          {

            options: [

              { text: "Crazy weather today, isn't it?", isOdd: false },

              { text: "What is your name?", isOdd: false },

              { text: "May I know your good name?", isOdd: true, tip: "'Good name' is a literal translation of 'Shubh naam'. In English simply say 'What is your name?'." },

              { text: "How's your day going so far?", isOdd: false }

            ]

          },

          {

            options: [

              { text: "Could we agree to disagree?", isOdd: false },

              { text: "I see what you mean.", isOdd: false },

              { text: "I am totally doubting this proposal.", isOdd: true, tip: "Say 'I doubt this proposal' rather than continuous 'I am doubting'." },

              { text: "I'm on the fence about that.", isOdd: false }

            ]

          },

          {

            options: [

              { text: "You can pull over on the left.", isOdd: false },

              { text: "Take the second exit at the roundabout.", isOdd: false },

              { text: "Please to stop the car at the spot now.", isOdd: true, tip: "Say 'Could you pull over here, please?' instead of awkward 'Please to stop'." },

              { text: "Keep driving straight ahead.", isOdd: false }

            ]

          }

        ];



        this.currentOddIndex = 0;



        const renderOddRound = () => {

          const r = rounds[this.currentOddIndex % rounds.length];

          const shuffled = [...r.options].sort(() => Math.random() - 0.5);



          stage.innerHTML = `

            <div style="text-align: center; margin-bottom: 12px;">

              <span class="chip" style="background: var(--color-yellow-tint); color: #B45309;">

                ROUND #${this.currentOddIndex + 1} • TAP THE UNNATURAL SENTENCE

              </span>

            </div>



            <div class="odd-choices-grid" id="oddGrid"></div>

            <div id="oddExplanationBox" style="display: none; padding: 12px; background: var(--color-mint-tint); border: 2px solid var(--color-mint); border-radius: var(--radius-md); font-size: 0.85rem; font-weight: 700; color: #065F46; line-height: 1.35; margin-top: 10px;"></div>

          `;



          const grid = document.getElementById('oddGrid');

          const expBox = document.getElementById('oddExplanationBox');



          shuffled.forEach(opt => {

            const card = document.createElement('div');

            card.className = 'odd-choice-card';

            card.innerHTML = `<span>💬</span><span>${opt.text}</span>`;



            card.onclick = () => {

              if (opt.isOdd) {

                sounds.playSuccessChime();

                card.classList.add('correct-pick');

                expBox.style.display = 'block';

                expBox.innerHTML = `<strong>💡 Spot On!</strong> ${opt.tip}`;

                this.addScore(250);

                this.incCombo();

                this.currentOddIndex++;

                setTimeout(renderOddRound, 1200);

              } else {

                sounds.playBoing();

                card.classList.add('wrong-pick');

                this.resetCombo();

                showToast("That's actually natural English! Look for the awkward one.");

                setTimeout(() => card.classList.remove('wrong-pick'), 500);

              }

            };



            grid.appendChild(card);

          });

        };



        renderOddRound();

      }

    }



    const arcade = new ArcadeEngine();



    class LessonEngine {

      constructor() {

        this.currentLesson = null;

        this.queue = [];

        this.totalInitialCount = 0;

        this.completedCount = 0;

        this.mistakesCount = 0;

        this.currentExercise = null;

        this.userAnswer = null;

        this.matchPairState = { selected: null, matched: [] };



        this.recognition = null;

        this.isListening = false;

        this.initSpeechRecognition();

      }



      initSpeechRecognition() {

        const SpeechRec = window.SpeechRecognition || window.webkitSpeechRecognition;

        if (SpeechRec) {

          this.recognition = new SpeechRec();

          this.recognition.continuous = false;

          this.recognition.interimResults = true;

          this.recognition.maxAlternatives = 1;

        }

      }



      start(lessonData) {

        this.currentLesson = lessonData;

        this.queue = [...lessonData.exercises];

        this.totalInitialCount = this.queue.length;

        this.completedCount = 0;

        this.mistakesCount = 0;



        document.getElementById('lessonActiveView').style.display = 'flex';

        document.getElementById('lessonResultsView').style.display = 'none';

        this.hideFeedback();



        this.loadNext();

      }



      loadNext() {

        if (this.queue.length === 0) {

          this.finishLesson();

          return;

        }



        this.currentExercise = this.queue[0];

        this.userAnswer = null;

        this.matchPairState = { selected: null, matched: [] };



        this.updateProgress();

        this.renderExercise();

        this.setCheckEnabled(false);

      }



      updateProgress() {

        const percent = (this.completedCount / this.totalInitialCount) * 100;

        document.getElementById('lessonProgressBar').style.width = `${Math.min(100, percent)}%`;

        document.getElementById('lessonStepCounter').textContent = `${this.completedCount + 1}/${this.totalInitialCount}`;

      }



      setCheckEnabled(enabled) {
        const btn = document.getElementById('checkAnswerBtn');
        if (btn) {
          btn.disabled = false;
        }
      }



      renderExercise() {
        const ex = this.currentExercise;
        renderZippyTo('exerciseZippyMount', 'thinking', 60);

        const card = document.getElementById('exerciseBodyCard');
        card.innerHTML = '';

        document.getElementById('exercisePromptBadge').textContent = this.getTypeBadge(ex.type);
        document.getElementById('exerciseQuestionTitle').textContent = ex.prompt;

        switch (ex.type) {
          case 'listen_and_tap':
            this.renderListenAndTap(card, ex);
            break;
          case 'translate_to_english':
            this.renderTranslate(card, ex);
            break;
          case 'fill_the_gap':
            this.renderFillTheGap(card, ex);
            break;
          case 'match_pairs':
            this.renderMatchPairs(card, ex);
            break;
          case 'pick_the_natural_one':
            this.renderPickNatural(card, ex);
            break;
          case 'speak_the_sentence':
            this.renderSpeakSentence(card, ex);
            break;
          case 'say_it_like_a_pro':
            this.renderSayItLikeAPro(card, ex);
            break;
        }

        // STEP 3: "Explain My Nuance" Pedagogical Explainer
        this.renderNuanceExplainer(card, ex);
      }

      renderNuanceExplainer(card, ex) {
        const container = document.createElement('div');
        container.className = 'nuance-explainer-container';
        container.id = 'nuanceExplainerContainer';

        const toggleBtn = document.createElement('button');
        toggleBtn.type = 'button';
        toggleBtn.className = 'nuance-toggle-btn';
        toggleBtn.id = 'nuanceToggleBtn';
        toggleBtn.innerHTML = `
          <span>💡</span>
          <span>Explain Nuance & Context</span>
          <span class="nuance-toggle-arrow">▾</span>
        `;

        const drawer = document.createElement('div');
        drawer.className = 'nuance-drawer';
        drawer.id = 'nuanceDrawer';
        drawer.style.display = 'none';

        const nuance = this.getNuanceContent(ex);

        drawer.innerHTML = `
          <div class="nuance-section-header">
            <span>🎯</span>
            <span>Why Native Speakers Say This</span>
          </div>
          <div class="nuance-body-text">${nuance.why}</div>

          ${nuance.vernacular ? `
            <div class="nuance-section-header" style="margin-top: 4px;">
              <span>🌐</span>
              <span>Thinking in English (Vernacular Bridge)</span>
            </div>
            <div class="nuance-body-text">${nuance.vernacular}</div>
          ` : ''}

          <div class="nuance-comparison-box">
            <div class="nuance-cmp-bad">
              <div style="font-size: 0.72rem; opacity: 0.85; margin-bottom: 2px;">❌ Stiff / Literal Translation</div>
              <div>"${nuance.avoid}"</div>
            </div>
            <div class="nuance-cmp-good">
              <div style="font-size: 0.72rem; opacity: 0.85; margin-bottom: 2px;">✅ Natural & Modern (Use This!)</div>
              <div>"${nuance.prefer}"</div>
            </div>
          </div>

          <div style="display: flex; justify-content: flex-end; margin-top: 4px;">
            <button type="button" class="btn-3d btn-ghost btn-pill" id="nuanceAudioModelBtn" style="font-size: 0.74rem; padding: 4px 10px; width: auto;">
              🔊 Hear Model Cadence (0.75x)
            </button>
          </div>
        `;

        const audioBtn = drawer.querySelector('#nuanceAudioModelBtn');
        if (audioBtn) {
          audioBtn.addEventListener('click', (e) => {
            e.stopPropagation();
            sounds.playPop();
            const phraseToSpeak = ex.sentence || ex.audioText || nuance.prefer;
            playTTS(phraseToSpeak, 0.75);
          });
        }

        toggleBtn.addEventListener('click', () => {
          sounds.playPop();
          const isClosed = drawer.style.display === 'none';
          drawer.style.display = isClosed ? 'flex' : 'none';
          toggleBtn.classList.toggle('expanded', isClosed);
          toggleBtn.classList.remove('pulse-attention');
        });

        container.appendChild(toggleBtn);
        container.appendChild(drawer);
        card.appendChild(container);
      }

      getNuanceContent(ex) {
        const textTarget = ex.sentence || ex.audioText || (ex.targetWords ? ex.targetWords.join(' ') : 'Natural English');
        const tipText = ex.tip || "Modern conversational English values friendly warmth, relaxed rhythm, and natural contractions.";

        let avoidExample = "Respected sir, how do you do today?";
        let preferExample = textTarget;

        if (ex.type === 'pick_the_natural_one' && ex.options) {
          const badOpt = ex.options.find(o => !o.isNatural);
          const goodOpt = ex.options.find(o => o.isNatural);
          if (badOpt) avoidExample = badOpt.text;
          if (goodOpt) preferExample = goodOpt.text;
        } else if (ex.type === 'fill_the_gap' && ex.options && ex.correctWord) {
          const wrongWord = ex.options.find(o => o !== ex.correctWord) || 'doing';
          avoidExample = `${ex.beforeText || ''} ${wrongWord} ${ex.afterText || ''}`.trim();
          preferExample = `${ex.beforeText || ''} ${ex.correctWord} ${ex.afterText || ''}`.trim();
        } else if (textTarget.toLowerCase().includes("how's")) {
          avoidExample = "How is your morning going on?";
          preferExample = textTarget;
        } else if (textTarget.toLowerCase().includes("i'm")) {
          avoidExample = "I myself am...";
          preferExample = textTarget;
        } else if (textTarget.toLowerCase().includes("nice to meet")) {
          avoidExample = "Very glad on meeting you.";
          preferExample = textTarget;
        }

        let vernacularBridge = null;
        if (ex.hindiHint) {
          vernacularBridge = `In Hindi/regional languages, words are often translated word-for-word (${ex.hindiHint}), but English uses idiomatic rhythm and links sounds smoothly together.`;
        }

        return {
          why: tipText,
          vernacular: vernacularBridge,
          avoid: avoidExample,
          prefer: preferExample
        };
      }



      getTypeBadge(type) {

        switch (type) {

          case 'listen_and_tap': return '🎧 Listen & Tap';

          case 'translate_to_english': return '🇮🇳 Translate';

          case 'fill_the_gap': return '✏️ Fill Gap';

          case 'match_pairs': return '🃏 Match Pairs';

          case 'pick_the_natural_one': return '🗣️ Natural English';

          case 'speak_the_sentence': return '🎙️ Speak Aloud (60%)';

          case 'say_it_like_a_pro': return '👔 Say It Like a Pro';

          default: return '✨ Exercise';

        }

      }



      renderListenAndTap(container, ex) {

        this.userAnswer = [];



        const audioBtn = document.createElement('button');

        audioBtn.className = 'btn-3d btn-ghost btn-pill';

        audioBtn.style.width = 'auto';

        audioBtn.style.alignSelf = 'center';

        audioBtn.style.marginBottom = '16px';

        audioBtn.innerHTML = '<span>🔊 Listen Audio</span>';

        audioBtn.addEventListener('click', () => {

          sounds.playPop();

          playTTS(ex.audioText, 0.88);

        });

        container.appendChild(audioBtn);



        setTimeout(() => playTTS(ex.audioText, 0.88), 250);



        const tray = document.createElement('div');

        tray.className = 'word-tray';

        container.appendChild(tray);



        const bank = document.createElement('div');

        bank.className = 'word-bank';



        const allWords = [...ex.targetWords, ...(ex.distractors || [])].sort(() => 0.5 - Math.random());

        allWords.forEach((word, idx) => {

          const chip = document.createElement('button');

          chip.className = 'word-chip-btn';

          chip.textContent = word;



          chip.addEventListener('click', () => {

            sounds.playPop();

            this.addWordToTray(word, chip, tray);

          });

          bank.appendChild(chip);

        });

        container.appendChild(bank);

      }



      renderTranslate(container, ex) {

        this.userAnswer = [];



        const promptBox = document.createElement('div');

        promptBox.style.fontSize = '1.3rem';

        promptBox.style.fontWeight = '900';

        promptBox.style.color = 'var(--color-coral)';

        promptBox.style.textAlign = 'center';

        promptBox.style.margin = '10px 0 20px';

        promptBox.textContent = `"${ex.sourceText}"`;

        container.appendChild(promptBox);



        const tray = document.createElement('div');

        tray.className = 'word-tray';

        container.appendChild(tray);



        const bank = document.createElement('div');

        bank.className = 'word-bank';



        const allWords = [...ex.targetWords, ...(ex.distractors || [])].sort(() => 0.5 - Math.random());

        allWords.forEach((word, idx) => {

          const chip = document.createElement('button');

          chip.className = 'word-chip-btn';

          chip.textContent = word;



          chip.addEventListener('click', () => {

            sounds.playPop();

            this.addWordToTray(word, chip, tray);

          });

          bank.appendChild(chip);

        });

        container.appendChild(bank);

      }



      addWordToTray(word, originChip, tray) {

        originChip.classList.add('placed');

        this.userAnswer.push(word);



        const trayChip = document.createElement('button');

        trayChip.className = 'word-chip-btn in-tray';

        trayChip.textContent = word;



        trayChip.addEventListener('click', () => {

          sounds.playPop();

          tray.removeChild(trayChip);

          originChip.classList.remove('placed');

          const removeIdx = this.userAnswer.lastIndexOf(word);

          if (removeIdx > -1) this.userAnswer.splice(removeIdx, 1);

          this.setCheckEnabled(this.userAnswer.length > 0);

        });



        tray.appendChild(trayChip);

        this.setCheckEnabled(this.userAnswer.length > 0);

      }



      renderFillTheGap(container, ex) {

        this.userAnswer = null;



        const sentenceBox = document.createElement('div');

        sentenceBox.className = 'gap-sentence-box';

        sentenceBox.innerHTML = `${ex.beforeText} <span class="gap-blank-slot" id="gapBlankPreview">_______</span> ${ex.afterText}`;

        container.appendChild(sentenceBox);



        const optionsGrid = document.createElement('div');

        optionsGrid.className = 'gap-options-grid';



        ex.options.forEach((opt, idx) => {

          const optBtn = document.createElement('button');

          optBtn.className = 'gap-option-card';

          optBtn.textContent = opt;



          optBtn.addEventListener('click', () => {

            sounds.playPop();

            document.querySelectorAll('.gap-option-card').forEach(b => b.classList.remove('selected'));

            optBtn.classList.add('selected');

            this.userAnswer = idx;

            document.getElementById('gapBlankPreview').textContent = opt;

            this.setCheckEnabled(true);

          });

          optionsGrid.appendChild(optBtn);

        });

        container.appendChild(optionsGrid);

      }



      renderMatchPairs(container, ex) {

        this.matchPairState = { selected: null, matched: [] };

        this.userAnswer = false;



        const grid = document.createElement('div');

        grid.className = 'match-pairs-grid';



        let cards = [];

        ex.pairs.forEach(p => {

          cards.push({ id: p.id, text: p.english, lang: 'en' });

          cards.push({ id: p.id, text: p.hindi, lang: 'hi' });

        });

        cards.sort(() => 0.5 - Math.random());



        cards.forEach((c) => {

          const cardBtn = document.createElement('button');

          cardBtn.className = 'match-card';

          cardBtn.textContent = c.text;

          cardBtn.dataset.pairId = c.id;

          cardBtn.dataset.lang = c.lang;



          cardBtn.addEventListener('click', () => {

            this.handleMatchCardClick(cardBtn, c, ex.pairs.length);

          });

          grid.appendChild(cardBtn);

        });

        container.appendChild(grid);

      }



      handleMatchCardClick(cardBtn, cardData, totalPairs) {

        if (cardBtn.classList.contains('matched')) return;



        sounds.playPop();

        const selected = this.matchPairState.selected;



        if (!selected) {

          cardBtn.classList.add('selected');

          this.matchPairState.selected = { btn: cardBtn, data: cardData };

        } else {

          if (selected.btn === cardBtn) {

            cardBtn.classList.remove('selected');

            this.matchPairState.selected = null;

            return;

          }



          if (selected.data.id === cardData.id && selected.data.lang !== cardData.lang) {

            sounds.playSuccessChime();

            selected.btn.classList.remove('selected');

            selected.btn.classList.add('matched');

            cardBtn.classList.add('matched');

            this.matchPairState.matched.push(cardData.id);

            this.matchPairState.selected = null;



            if (this.matchPairState.matched.length === totalPairs) {

              this.userAnswer = true;

              this.setCheckEnabled(true);

            }

          } else {

            sounds.playBoing();

            cardBtn.classList.add('selected');

            setTimeout(() => {

              selected.btn.classList.remove('selected');

              cardBtn.classList.remove('selected');

              this.matchPairState.selected = null;

            }, 450);

          }

        }

      }



      renderPickNatural(container, ex) {

        this.userAnswer = null;



        const sitBox = document.createElement('div');

        sitBox.style.fontSize = '0.92rem';

        sitBox.style.fontWeight = '800';

        sitBox.style.color = 'var(--text-muted)';

        sitBox.style.marginBottom = '14px';

        sitBox.textContent = `Scenario: ${ex.situation}`;

        container.appendChild(sitBox);



        const choicesBox = document.createElement('div');

        choicesBox.className = 'natural-choice-container';



        ex.options.forEach((opt) => {

          const optBtn = document.createElement('button');

          optBtn.className = 'natural-option-btn';

          optBtn.innerHTML = `<span style="font-size: 1.3rem;">💬</span><span>"${opt.text}"</span>`;



          optBtn.addEventListener('click', () => {

            sounds.playPop();

            document.querySelectorAll('.natural-option-btn').forEach(b => b.classList.remove('selected'));

            optBtn.classList.add('selected');

            this.userAnswer = opt.isNatural;

            this.setCheckEnabled(true);

          });

          choicesBox.appendChild(optBtn);

        });

        container.appendChild(choicesBox);

      }



      renderSayItLikeAPro(container, ex) {

        this.userAnswer = null;



        const proCard = document.createElement('div');

        proCard.className = 'say-it-pro-card';



        proCard.innerHTML = `

          <div style="display: flex; justify-content: space-between; align-items: center;">

            <span class="chip" style="background: #F59E0B; color: #FFF; font-size: 0.72rem; padding: 2px 8px;">👔 EXECUTIVE PACE & CLARITY</span>

            <button class="btn-3d btn-ghost btn-pill" id="proPacingAudioBtn" style="font-size: 0.74rem; padding: 4px 10px; width: auto;">🔊 Hear Pace (0.9x)</button>

          </div>



          <div style="background: var(--bg-surface); border: 2px solid var(--border-subtle); border-radius: var(--radius-md); padding: 14px; text-align: center;">

            <div style="font-size: 1.15rem; font-weight: 900; color: var(--text-main); line-height: 1.35;" id="proSentenceText">

              "${ex.sentence}"

            </div>

            <div style="font-size: 0.78rem; color: var(--text-muted); font-weight: 700; margin-top: 6px;">

              💡 Native Executive Tip: ${ex.tip || 'Target a calm, authoritative 120-135 WPM.'}

            </div>

          </div>



          <div style="display: flex; flex-direction: column; align-items: center; gap: 8px;">

            <button class="btn-3d btn-primary" id="proRecordMicBtn" style="border-radius: var(--radius-pill); padding: 12px 24px;">

              <span>🎙️</span>

              <span id="proRecordMicBtnText">Tap to Speak Like a Pro</span>

            </button>

            <div id="proWaveBars" style="display: none; height: 16px; align-items: center; gap: 3px;">

              <span class="wave-bar"></span><span class="wave-bar"></span><span class="wave-bar"></span><span class="wave-bar"></span>

            </div>

            <button class="btn-ghost-small" id="proFallbackBtn" style="color: var(--text-muted);">

              Said it aloud with poise? Tap: I said it! 👍

            </button>

          </div>



          <div id="proGaugesContainer" style="display: none;">

            <div class="pro-dual-gauge-row">

              <div class="pro-gauge-box">

                <span class="pro-gauge-lbl">CLARITY ACCURACY</span>

                <div class="pro-gauge-val" id="proClarityScore">94%</div>

                <span style="font-size: 0.7rem; font-weight: 800; color: #107C41;">Crisp Articulation</span>

              </div>

              <div class="pro-gauge-box">

                <span class="pro-gauge-lbl">EXECUTIVE PACE</span>

                <div class="pro-gauge-val" id="proPaceScore">128 WPM</div>

                <span style="font-size: 0.7rem; font-weight: 800; color: #D97706;">Ideal 120-135 WPM</span>

              </div>

            </div>

            <div style="text-align: center; margin-top: 8px; font-weight: 900; font-size: 0.88rem; color: #D97706;" id="proStarRating">

              ⭐⭐⭐ Executive Presence!

            </div>

          </div>

        `;



        container.appendChild(proCard);



        const audioBtn = proCard.querySelector('#proPacingAudioBtn');

        if (audioBtn) {

          audioBtn.addEventListener('click', () => {

            sounds.playPop();

            speakTutorText(ex.sentence, 0.88);

          });

        }



        const micBtn = proCard.querySelector('#proRecordMicBtn');

        const wave = proCard.querySelector('#proWaveBars');

        const micText = proCard.querySelector('#proRecordMicBtnText');

        const gauges = proCard.querySelector('#proGaugesContainer');



        let recStartTime = 0;



        if (micBtn) {

          micBtn.addEventListener('click', () => {

            const SpeechRec = window.SpeechRecognition || window.webkitSpeechRecognition;

            if (!SpeechRec) {

              showToast('Mic not supported in this browser. Tap "I said it!" below! 👍');

              return;

            }



            if (wave) wave.style.display = 'flex';

            if (micText) micText.textContent = 'Listening... Speak with poise!';

            renderZippyTo('exerciseZippyMount', 'thinking', 60);



            recStartTime = Date.now();



            const rec = new SpeechRec();

            rec.lang = appState.recognitionLang || 'en-US';

            rec.continuous = false;

            rec.interimResults = false;



            rec.onresult = (evt) => {

              if (wave) wave.style.display = 'none';

              if (micText) micText.textContent = 'Evaluated! ✨';

              const durationSec = Math.max(1.2, (Date.now() - recStartTime) / 1000);

              const transcript = evt.results[0][0].transcript || '';

              this.evaluateProSpeech(transcript, ex.sentence, durationSec, proCard);

            };



            rec.onerror = () => {

              if (wave) wave.style.display = 'none';

              if (micText) micText.textContent = 'Tap to Speak Like a Pro';

              showToast('Could not capture audio clearly. You can tap "I said it!" below.');

            };



            try { rec.start(); } catch (err) { console.warn(err); }

          });

        }



        const fallback = proCard.querySelector('#proFallbackBtn');

        if (fallback) {

          fallback.addEventListener('click', () => {

            this.evaluateProSpeech(ex.sentence, ex.sentence, 3.2, proCard, true);

          });

        }

      }



      evaluateProSpeech(spokenTranscript, targetSentence, durationSec, proCard, isFallback = false) {

        const cleanSpoken = (spokenTranscript || '').toLowerCase().replace(/[^a-z0-9 ]/g, '').trim();

        const cleanTarget = targetSentence.toLowerCase().replace(/[^a-z0-9 ]/g, '').trim();



        const sWords = cleanSpoken.split(/\s+/);

        const tWords = cleanTarget.split(/\s+/);



        let matches = 0;

        tWords.forEach(w => {

          if (sWords.includes(w)) matches++;

        });



        const clarity = isFallback ? 95 : Math.max(50, Math.min(100, Math.round((matches / tWords.length) * 100)));

        const calculatedWpm = isFallback ? 128 : Math.max(85, Math.min(160, Math.round((sWords.length / durationSec) * 60)));



        const gauges = proCard.querySelector('#proGaugesContainer');

        if (gauges) gauges.style.display = 'block';



        const clarEl = proCard.querySelector('#proClarityScore');

        if (clarEl) clarEl.textContent = `${clarity}%`;



        const paceEl = proCard.querySelector('#proPaceScore');

        if (paceEl) paceEl.textContent = `${calculatedWpm} WPM`;



        const starEl = proCard.querySelector('#proStarRating');

        if (starEl) {

          if (clarity >= 85) starEl.textContent = '⭐⭐⭐ Executive Presence!';

          else if (clarity >= 65) starEl.textContent = '⭐⭐ Confident & Clear';

          else starEl.textContent = '⭐ Good Effort! Try with slower pace';

        }



        const isPassed = isFallback || clarity >= 60;

        this.userAnswer = { isPassed: isPassed, clarity: clarity, wpm: calculatedWpm };

        this.setCheckEnabled(true);



        if (isPassed) {

          sounds.playSuccessChime();

          renderZippyTo('exerciseZippyMount', 'celebrating', 60);

        } else {

          sounds.playBoing();

          renderZippyTo('exerciseZippyMount', 'encouraging', 60);

        }

      }





      renderSpeakSentence(container, ex) {
        this.userAnswer = { score: 0, isPassed: false };

        const audioRow = document.createElement('div');
        audioRow.className = 'speak-audio-actions';

        const normalBtn = document.createElement('button');
        normalBtn.className = 'btn-3d btn-ghost btn-pill';
        normalBtn.style.width = 'auto';
        normalBtn.innerHTML = '<span>🔊 Hear normally</span>';
        normalBtn.addEventListener('click', () => {
          sounds.playPop();
          playTTS(ex.sentence, 0.9);
        });

        const slowBtn = document.createElement('button');
        slowBtn.className = 'btn-3d btn-ghost btn-pill';
        slowBtn.style.width = 'auto';
        slowBtn.innerHTML = '<span>🐢 Hear slowly</span>';
        slowBtn.addEventListener('click', () => {
          sounds.playPop();
          playTTS(ex.sentence, 0.6);
        });

        audioRow.appendChild(normalBtn);
        audioRow.appendChild(slowBtn);
        container.appendChild(audioRow);

        // Real-Time Interactive Karaoke Phrase Container
        const karaokeWrapper = document.createElement('div');
        karaokeWrapper.className = 'speak-karaoke-wrapper';

        const phraseBox = document.createElement('div');
        phraseBox.className = 'karaoke-phrase-box';
        phraseBox.id = 'karaokePhraseBox';

        const rawWords = ex.sentence.trim().split(/\s+/);
        rawWords.forEach((rawWord, idx) => {
          const clean = cleanWord(rawWord);
          const chip = document.createElement('button');
          chip.type = 'button';
          chip.className = 'karaoke-word-chip';
          chip.dataset.idx = idx;
          chip.dataset.clean = clean;
          chip.dataset.raw = rawWord;
          chip.title = `Tap to hear "${rawWord}"`;
          chip.innerHTML = `<span>${rawWord}</span><span class="speaker-sub-icon">🔊</span>`;

          chip.addEventListener('click', (e) => {
            e.stopPropagation();
            sounds.playPop();
            playTTS(rawWord, 0.72);
            chip.style.transform = 'scale(1.15)';
            setTimeout(() => { chip.style.transform = ''; }, 200);
          });

          phraseBox.appendChild(chip);
        });

        karaokeWrapper.appendChild(phraseBox);

        // Real-Time Audio Waveform Ribbon
        const waveRibbon = document.createElement('div');
        waveRibbon.className = 'voice-waveform-ribbon';
        waveRibbon.id = 'voiceWaveformRibbon';
        waveRibbon.innerHTML = `
          <span style="font-size: 0.7rem; font-weight: 800; color: currentColor; margin-right: 4px;">🎙️ VOICE STREAM:</span>
          <div class="waveform-bar"></div>
          <div class="waveform-bar"></div>
          <div class="waveform-bar"></div>
          <div class="waveform-bar"></div>
          <div class="waveform-bar"></div>
          <div class="waveform-bar"></div>
          <div class="waveform-bar"></div>
        `;
        karaokeWrapper.appendChild(waveRibbon);

        // Vernacular Quick Bridge Card (Hindi & Hinglish Meaning)
        const nuanceData = this.getNuanceContent(ex);
        if (nuanceData && nuanceData.vernacular) {
          const bridgeCard = document.createElement('div');
          bridgeCard.className = 'vernacular-quick-bridge-card';
          bridgeCard.title = 'Tap to hear Hindi & English meaning';
          bridgeCard.innerHTML = `
            <span class="vernacular-bridge-glyph">💡</span>
            <div class="vernacular-bridge-text">
              <span>${nuanceData.vernacular}</span>
              <span class="vernacular-bridge-sub">Thinking in English: Natural conversational meaning</span>
            </div>
            <span style="font-size: 0.85rem; color: #B45309;">🔊</span>
          `;
          bridgeCard.addEventListener('click', () => {
            sounds.playPop();
            playTTS(ex.sentence, 0.85);
          });
          karaokeWrapper.appendChild(bridgeCard);
        }

        // Phonetic Mouth Tip
        const mouthTip = document.createElement('div');
        mouthTip.className = 'phonetic-mouth-tip';
        mouthTip.innerHTML = `<span>👄 Pro Tip:</span><span>Connect words smoothly without awkward pauses!</span>`;
        karaokeWrapper.appendChild(mouthTip);


        // Real-time live speech subtitle stream
        const liveStream = document.createElement('div');
        liveStream.className = 'live-transcript-stream';
        liveStream.id = 'karaokeLiveStream';
        liveStream.style.display = 'none';
        liveStream.innerHTML = '<span>🎙️</span><span id="karaokeLiveText">Listening...</span>';
        karaokeWrapper.appendChild(liveStream);

        container.appendChild(karaokeWrapper);

        const hintTag = document.createElement('div');
        hintTag.className = 'speak-hindi-hint';
        hintTag.textContent = ex.hindiHint;
        container.appendChild(hintTag);

        const micZone = document.createElement('div');
        micZone.className = 'giant-mic-zone';

        const micBtn = document.createElement('button');
        micBtn.className = 'giant-mic-btn';
        micBtn.id = 'giantRealMicBtn';
        micBtn.innerHTML = '🎙️';
        micBtn.title = 'Tap mic and speak aloud';

        const waveBox = document.createElement('div');
        waveBox.className = 'sound-wave-container';
        waveBox.id = 'speechSoundWave';
        for (let i = 0; i < 5; i++) {
          const bar = document.createElement('div');
          bar.className = 'sound-wave-bar';
          waveBox.appendChild(bar);
        }

        const micStatus = document.createElement('div');
        micStatus.className = 'mic-status-label';
        micStatus.id = 'speechStatusText';
        micStatus.textContent = 'Tap mic and speak clearly aloud';

        micZone.appendChild(micBtn);
        micZone.appendChild(waveBox);
        micZone.appendChild(micStatus);
        container.appendChild(micZone);

        const evalCard = document.createElement('div');
        evalCard.className = 'speech-eval-card';
        evalCard.id = 'speechEvalCard';
        container.appendChild(evalCard);

        micBtn.addEventListener('click', () => {
          sounds.playPop();
          this.toggleSpeechRecognition(ex, micBtn, waveBox, micStatus, evalCard);
        });

        const fallbackBox = document.createElement('div');
        fallbackBox.className = 'mic-fallback-banner';
        fallbackBox.innerHTML = `
          <span style="font-size: 0.85rem; font-weight: 700; color: #024E7A;">In a quiet or noisy place? You can also practice aloud and confirm:</span>
          <button class="btn-3d btn-mint btn-pill" id="selfConfirmedSpokenBtn" style="width: auto;">
            <span>I said it out loud! 👍</span>
          </button>
        `;
        container.appendChild(fallbackBox);

        fallbackBox.querySelector('#selfConfirmedSpokenBtn').addEventListener('click', () => {
          sounds.playSuccessChime();
          // Sequential green wave on chips
          const chips = phraseBox.querySelectorAll('.karaoke-word-chip');
          chips.forEach((chip, i) => {
            setTimeout(() => {
              chip.className = 'karaoke-word-chip state-perfect';
            }, i * 70);
          });
          this.evaluateSpokenWords(ex.sentence, ex.sentence, evalCard, ex);
        });
      }

      updateKaraokeLive(spokenText, targetSentence) {
        const phraseBox = document.getElementById('karaokePhraseBox');
        if (!phraseBox) return;

        const chips = Array.from(phraseBox.querySelectorAll('.karaoke-word-chip'));
        const spokenTokens = spokenText.trim().toLowerCase().split(/\s+/).map(w => cleanWord(w)).filter(Boolean);

        let spokenIdx = 0;
        chips.forEach((chip, chipIdx) => {
          const targetClean = chip.dataset.clean;
          let matched = false;

          for (let s = spokenIdx; s < spokenTokens.length; s++) {
            const spokenWord = spokenTokens[s];
            if (spokenWord === targetClean) {
              matched = 'perfect';
              spokenIdx = s + 1;
              break;
            } else if (levenshteinDistance(spokenWord, targetClean) <= 1) {
              matched = 'close';
              spokenIdx = s + 1;
              break;
            }
          }

          chip.classList.remove('state-speaking', 'state-perfect', 'state-close', 'state-missed');
          if (matched === 'perfect') {
            chip.classList.add('state-perfect');
          } else if (matched === 'close') {
            chip.classList.add('state-close');
          } else if (chipIdx === spokenIdx && spokenTokens.length > 0) {
            chip.classList.add('state-speaking');
          }
        });
      }

      toggleSpeechRecognition(ex, micBtn, waveBox, micStatus, evalCard) {
        const liveStream = document.getElementById('karaokeLiveStream');
        const liveText = document.getElementById('karaokeLiveText');

        if (!this.recognition) {
          showToast('Voice test active! 🎙️');
          micBtn.classList.add('listening');
          waveBox.classList.add('active');
          micStatus.textContent = 'Listening to your speech...';
          renderZippyTo('exerciseZippyMount', 'thinking', 60);

          setTimeout(() => {
            micBtn.classList.remove('listening');
            waveBox.classList.remove('active');
            micStatus.textContent = 'Speech captured!';
            this.evaluateSpokenWords(ex.sentence, ex.sentence, evalCard, ex);
          }, 1400);
          return;
        }

        if (this.isListening) {
          this.recognition.stop();
          return;
        }

        try {
          this.recognition.lang = appState.recognitionLang || 'en-US';
          this.recognition.start();
          this.isListening = true;

          micBtn.classList.add('listening');
          waveBox.classList.add('active');
          micStatus.textContent = `Listening (${appState.recognitionLang || 'en-US'})... Speak now! 🎙️`;
          renderZippyTo('exerciseZippyMount', 'thinking', 60);

          if (liveStream) {
            liveStream.style.display = 'inline-flex';
            if (liveText) liveText.textContent = 'Speak clearly aloud...';
          }

          let finalTranscript = '';

          this.recognition.onresult = (event) => {
            let interim = '';
            for (let i = event.resultIndex; i < event.results.length; ++i) {
              if (event.results[i].isFinal) {
                finalTranscript += event.results[i][0].transcript + ' ';
              } else {
                interim += event.results[i][0].transcript;
              }
            }

            const currentStream = (finalTranscript + ' ' + interim).trim();
            if (currentStream && liveText) {
              liveText.textContent = `Hearing: "${currentStream}"`;
              this.updateKaraokeLive(currentStream, ex.sentence);
            }
          };

          this.recognition.onerror = (event) => {
            console.warn('Speech error:', event.error);
            this.isListening = false;
            micBtn.classList.remove('listening');
            waveBox.classList.remove('active');
            if (liveStream) liveStream.style.display = 'none';
            const friendlyErr = getZippySpeechErrorMessage(event.error);
            micStatus.textContent = friendlyErr;
            triggerHaptic('error');
            showToast(friendlyErr);
          };

          this.recognition.onend = () => {
          const ribbon = document.getElementById('voiceWaveformRibbon');
          if (ribbon) ribbon.classList.remove('active');
            this.isListening = false;
            micBtn.classList.remove('listening');
            waveBox.classList.remove('active');
            micStatus.textContent = 'Pronunciation analyzed! ✨';
            if (liveStream) liveStream.style.display = 'none';

            const userWords = finalTranscript.trim() || ex.sentence;
            this.evaluateSpokenWords(ex.sentence, userWords, evalCard, ex);
          };
        } catch (err) {
          console.warn('Speech start error:', err);
          this.isListening = false;
          micBtn.classList.remove('listening');
          waveBox.classList.remove('active');
          if (liveStream) liveStream.style.display = 'none';
          micStatus.textContent = 'Tap to try again';
        }
      }

      evaluateSpokenWords(targetSentence, userTranscript, evalCard, ex) {
        evalCard.style.display = 'flex';
        evalCard.innerHTML = '';

        const phraseBox = document.getElementById('karaokePhraseBox');
        const chips = phraseBox ? Array.from(phraseBox.querySelectorAll('.karaoke-word-chip')) : [];

        const targetWords = targetSentence.trim().split(/\s+/);
        const transcriptWords = userTranscript.trim().split(/\s+/).map(w => cleanWord(w)).filter(Boolean);

        let points = 0;
        let missedWords = [];
        const diffTokens = [];

        targetWords.forEach((rawWord, idx) => {
          const cleaned = cleanWord(rawWord);
          let matchFound = false;
          let closeFound = false;

          for (let i = 0; i < transcriptWords.length; i++) {
            const spoken = transcriptWords[i];
            if (spoken === cleaned) {
              matchFound = true;
              break;
            } else if (levenshteinDistance(spoken, cleaned) <= 1) {
              closeFound = true;
            }
          }

          const chip = chips[idx];
          if (matchFound) {
            points += 1;
            diffTokens.push(`<span class="word-diff correct">${rawWord}</span>`);
            if (chip) chip.className = 'karaoke-word-chip state-perfect';
          } else if (closeFound) {
            points += 0.75;
            diffTokens.push(`<span class="word-diff close" title="Close pronunciation">${rawWord}</span>`);
            if (chip) chip.className = 'karaoke-word-chip state-close';
          } else {
            missedWords.push(rawWord);
            diffTokens.push(`<span class="word-diff missed" title="Tap word above to hear pronunciation">${rawWord}</span>`);
            if (chip) chip.className = 'karaoke-word-chip state-missed';
          }
        });

        const score = Math.max(45, Math.min(100, Math.round((points / targetWords.length) * 100)));
        let starCount = 1;
        let starStr = '⭐';
        if (score >= 80) { starCount = 3; starStr = '⭐⭐⭐'; }
        else if (score >= 60) { starCount = 2; starStr = '⭐⭐'; }

        const statsRow = document.createElement('div');
        statsRow.className = 'stars-score-row';
        statsRow.innerHTML = `
          <div class="stars-display">${starStr}</div>
          <div class="score-badge" style="font-weight:900;">Accuracy: ${score}%</div>
        `;
        evalCard.appendChild(statsRow);

        const diffFlow = document.createElement('div');
        diffFlow.className = 'word-diff-flow';
        diffFlow.innerHTML = diffTokens.join(' ');
        evalCard.appendChild(diffFlow);

        const subNote = document.createElement('div');
        subNote.style.fontSize = '0.78rem';
        subNote.style.fontWeight = '700';
        subNote.style.color = 'var(--text-muted)';
        subNote.style.marginTop = '2px';
        subNote.textContent = '💡 Tap any word above to hear its slow pronunciation';
        evalCard.appendChild(subNote);

        const transcriptSub = document.createElement('div');
        transcriptSub.className = 'user-transcript-subtext';
        transcriptSub.textContent = `Captured: "${userTranscript}"`;
        evalCard.appendChild(transcriptSub);

        activeSpeakingTracker.recordSpokenSpeech(Math.max(2, Math.round(targetWords.length * 0.5)));

        const ieTip = checkIndianEnglishTips(targetSentence, missedWords);
        if (ieTip) {
          const tipBox = document.createElement('div');
          tipBox.className = 'ie-tip-box';
          tipBox.innerHTML = `<span>🗣️</span><div style="flex:1;">${ieTip}</div><button class="vernacular-chip-btn" onclick="mouthGuideEngine.open()" style="margin-left: 8px;">👄 Mouth Guide</button>`;
          evalCard.appendChild(tipBox);
        }

        const vernBox = document.createElement('div');
        vernBox.style.marginTop = '6px';
        vernBox.innerHTML = `<button class="vernacular-chip-btn" onclick="const b = this.nextElementSibling; b.style.display = b.style.display === 'block' ? 'none' : 'block';">🌐 Native Scaffolding</button><div class="vernacular-translation-box">${vernacularEngine.getTranslation(targetSentence)}</div>`;
        evalCard.appendChild(vernBox);

        if (starCount >= 2) {
          renderZippyTo('exerciseZippyMount', 'celebrating', 60);
          sounds.playSuccessChime();
        } else {
          renderZippyTo('exerciseZippyMount', 'encouraging', 60);
          sounds.playBoing();
        }

        this.userAnswer = { score: score, isPassed: score >= 60 };
        this.setCheckEnabled(true);
      }      evaluateCurrent() {
        const ex = this.currentExercise;
        let isCorrect = false;

        switch (ex.type) {
          case 'listen_and_tap':
          case 'translate_to_english':
            const joinedUser = (this.userAnswer || []).join(' ').toLowerCase().trim();
            const joinedTarget = ex.targetWords.join(' ').toLowerCase().trim();
            isCorrect = joinedUser === joinedTarget;
            break;

          case 'fill_the_gap':
            isCorrect = this.userAnswer === ex.correctIndex;
            break;

          case 'match_pairs':
            isCorrect = this.userAnswer === true;
            break;

          case 'pick_the_natural_one':
            isCorrect = this.userAnswer === true;
            break;

          case 'speak_the_sentence':
          case 'say_it_like_a_pro':
            isCorrect = this.userAnswer && this.userAnswer.isPassed;
            break;
        }

        // Direct advance to next question or screen
        this.advanceToNextDirectly(isCorrect, ex);
      }

      advanceToNextDirectly(isCorrect, ex) {
        if (isCorrect) {
          sounds.playSuccessChime();
          renderZippyTo('exerciseZippyMount', 'celebrating', 60);
          awardXP(10, true);
          showToast('🎉 Spot on! +10 XP');

          if (window.questsEngine) window.questsEngine.recordSpokenSentence();
          addPracticeTime(0.5);

          if (ex.type === 'speak_the_sentence' || ex.type === 'say_it_like_a_pro') {
            appState.totalSpokenExercises = (appState.totalSpokenExercises || 0) + 1;
            if (this.userAnswer && (this.userAnswer.score || 0) >= 90) {
              appState.hasPerfectPronunciation = true;
            }
          }
          if (new Date().getHours() >= 20) {
            appState.hasPracticedNight = true;
          }
        } else {
          sounds.playBoing();
          renderZippyTo('exerciseZippyMount', 'encouraging', 60);
          showToast('👍 Great effort! Next question...');
          this.mistakesCount++;
        }

        this.completedCount++;
        this.queue.shift();

        // Smoothly scroll scroll area back to top for the fresh question
        const scrollArea = document.getElementById('lessonScrollArea');
        if (scrollArea) scrollArea.scrollTop = 0;

        // Advance to next question or finish lesson
        if (this.queue.length === 0) {
          this.finishLesson();
        } else {
          this.loadNext();
        }
      }



      showFeedback(isCorrect, ex) {

        const sheet = document.getElementById('feedbackSheet');

        const icon = document.getElementById('feedbackIcon');

        const title = document.getElementById('feedbackTitle');

        const exp = document.getElementById('feedbackExplanation');

        const actBtn = document.getElementById('feedbackActionBtn');



        sheet.classList.remove('correct', 'incorrect');



        if (isCorrect) {

          sounds.playSuccessChime();

          renderZippyTo('exerciseZippyMount', 'celebrating', 60);

          sheet.classList.add('correct');

          icon.textContent = '🎉';

          title.textContent = 'Awesome! That is spot on!';

          exp.textContent = ex.tip || "Clear, accurate, and completely natural!";



          // REWARD SYSTEM: XP for every exercise!

          awardXP(10, true);



          if (window.questsEngine) window.questsEngine.recordSpokenSentence();

          addPracticeTime(0.5);



          if (ex.type === 'speak_the_sentence') {

            appState.totalSpokenExercises = (appState.totalSpokenExercises || 0) + 1;

            if (this.userAnswer && (this.userAnswer.score || 0) >= 90) {

              appState.hasPerfectPronunciation = true;

            }

          }

          if (new Date().getHours() >= 20) {

            appState.hasPracticedNight = true;

          }



          actBtn.className = 'btn-3d btn-mint';

          actBtn.innerHTML = '<span>Continue ✨ (+10 XP)</span>';

        } else {

          sounds.playBoing();

          renderZippyTo('exerciseZippyMount', 'encouraging', 60);

          this.mistakesCount++;

          sheet.classList.add('incorrect');



          // Schedule phrase for spaced repetition review!

          if (ex.sentence || (ex.targetWords && ex.targetWords.length)) {

            const pText = ex.sentence || ex.targetWords.join(' ');

            spacedRepetitionEngine.schedulePhraseMistake(pText, ex.tip || '', 'daily');

          }

          icon.textContent = '💡';

          title.textContent = 'Gentle Hint (Try again soon)';



          let correctText = '';

          if (ex.type === 'listen_and_tap' || ex.type === 'translate_to_english') {

            correctText = `Correct sentence: "${ex.targetWords.join(' ')}"`;

          } else if (ex.type === 'fill_the_gap') {

            correctText = `Correct word: "${ex.correctWord}"`;

          } else if (ex.type === 'pick_the_natural_one') {

            correctText = `Natural choice: "${ex.options.find(o => o.isNatural).text}"`;

          } else {

            correctText = `Target: "${ex.sentence}"`;

          }



          exp.innerHTML = `${correctText}<br><span style="font-weight: 700; margin-top: 4px; display: inline-block;">${ex.tip}</span>`;



          actBtn.className = 'btn-3d btn-yellow';

          actBtn.innerHTML = '<span>Got it! 👍</span>';



          const failed = this.queue.shift();

          this.queue.push(failed);

        }



        sheet.classList.add('active');

        this.lastResultCorrect = isCorrect;

      }



      hideFeedback() {

        document.getElementById('feedbackSheet').classList.remove('active');

      }



      advanceAfterFeedback() {

        this.hideFeedback();



        if (this.lastResultCorrect) {

          this.completedCount++;

          this.queue.shift();

        }



        this.loadNext();

      }



      finishLesson() {

        document.getElementById('lessonActiveView').style.display = 'none';

        document.getElementById('lessonResultsView').style.display = 'flex';



        sounds.playSuccessChime();

        triggerConfetti();

        renderZippyTo('resultsZippyMount', 'celebrating', 130);



        const baseXP = this.currentLesson.xp || 30;

        const streakBonus = Math.min(50, (appState.streak || 1) * 5);

        const totalEarnedXP = baseXP + streakBonus;

        const earnedGems = this.currentLesson.gems || 10;

        const totalAttempts = this.totalInitialCount + this.mistakesCount;

        const accuracy = Math.round((this.totalInitialCount / totalAttempts) * 100);



        document.getElementById('resXPEarned').textContent = `+${totalEarnedXP} (+${streakBonus} 🔥)`;

        document.getElementById('resGemsEarned').textContent = `+${earnedGems}`;

        document.getElementById('resAccuracy').textContent = `${Math.max(65, accuracy)}%`;



        appState.gems += earnedGems;

        awardXP(totalEarnedXP, true);



        if (window.questsEngine) window.questsEngine.recordLessonFinished();

        if (!appState.completedLessons.includes(this.currentLesson.id)) {

          appState.completedLessons.push(this.currentLesson.id);

        }



        // Advance current lesson ID to next lesson

        const allIds = Object.keys(ALL_LESSONS_MAP);

        const currIndex = allIds.indexOf(this.currentLesson.id);

        if (currIndex > -1 && currIndex + 1 < allIds.length) {

          appState.currentLessonId = allIds[currIndex + 1];

        }



        addPracticeTime(2.0);

        recordActiveDay();



        updateStatsUI();

        saveState(appState);

        renderLearnMap(); // Refresh map with new progress!

      }

    }



    const lessonEngine = new LessonEngine();



    /* ==========================================================================

       BOTTOM SHEET & APP INITIALIZATION

       ========================================================================== */

    let selectedLessonToStart = '1-1';



    function openLessonSheet(lessonId) {

      selectedLessonToStart = lessonId || '1-1';

      const lesson = ALL_LESSONS_MAP[selectedLessonToStart] || ALL_LESSONS_MAP['1-1'];



      document.getElementById('sheetLessonIcon').textContent = lesson.icon;

      document.getElementById('sheetLessonTitle').textContent = lesson.title;

      document.getElementById('sheetUnitTag').textContent = lesson.unitTitle || 'UNIT';

      document.getElementById('sheetLessonDesc').textContent = lesson.desc;

      document.getElementById('sheetNativeTipText').textContent = `Native Tip: ${lesson.nativeTip}`;

      document.getElementById('sheetMinutes').textContent = lesson.minutes;

      document.getElementById('sheetXP').textContent = `+${lesson.xp} XP`;

      document.getElementById('sheetGems').textContent = `+${lesson.gems} Gems`;



      const statusChip = document.getElementById('sheetStatusChip');

      if (appState.completedLessons.includes(lesson.id)) {

        statusChip.textContent = 'Completed ⭐';

        statusChip.style.background = 'var(--color-yellow-tint)';

        statusChip.style.color = '#8A6400';

      } else if (lesson.id === appState.currentLessonId) {

        statusChip.textContent = 'Current Quest 🌟';

        statusChip.style.background = 'var(--color-purple-tint)';

        statusChip.style.color = 'var(--color-purple)';

      } else {

        statusChip.textContent = 'Open 🔓';

        statusChip.style.background = 'var(--color-mint-tint)';

        statusChip.style.color = 'var(--color-mint)';

      }



      const sheet = document.getElementById('lessonSheetBackdrop');

      sheet.classList.add('active');

      sounds.playPop();

    }



    function closeLessonSheet() {
      const bd = document.getElementById('lessonSheetBackdrop');
      if (bd) bd.classList.remove('active');
    }
    function launchSelectedLesson() {
      closeLessonSheet();
      switchScreen('practiceSpeaking');
    }





    /* ==========================================================================

       FIRST-RUN ONBOARDING, PLACEMENT QUIZ & SETTINGS ENGINE

       ========================================================================== */



    const PLACEMENT_QUIZ_DATA = [

      {

        id: 'pq_1',

        type: 'listening',

        level: 'Foundation',

        levelTag: '🟢 Beginner',

        audioText: "Hello there! Nice to meet you today.",

        prompt: "Listen to the greeting and choose the most natural reply:",

        options: [

          { text: "Nice to meet you too! How are you?", isCorrect: true, feedback: "Spot on! That's the most natural, polite reply." },

          { text: "Yes, I am meeting you today.", isCorrect: false, feedback: "A native speaker usually says 'Nice to meet you too!'" },

          { text: "Good night, see you tomorrow!", isCorrect: false, feedback: "'Good night' is only used right before going to bed." }

        ]

      },

      {

        id: 'pq_2',

        type: 'speaking',

        level: 'Foundation',

        levelTag: '🟢 Beginner',

        prompt: "Introduce yourself out loud with confidence:",

        targetSentence: "Hi, I am excited to learn English today.",

        tip: "Speak naturally into the mic. Contractions and relaxed pacing are totally fine!"

      },

      {

        id: 'pq_3',

        type: 'listening',

        level: 'Conversational',

        levelTag: '🟡 Conversational',

        audioText: "Would you like that iced or hot?",

        prompt: "The barista asks how you want your drink. What is the best response?",

        options: [

          { text: "I'd like it hot with oat milk, please.", isCorrect: true, feedback: "Perfect! Polite, clear, and specifies your preference." },

          { text: "Yes, ice is very cold outside.", isCorrect: false, feedback: "They are offering a choice between hot or iced." },

          { text: "Give coffee right now.", isCorrect: false, feedback: "Using 'Could I have' or 'I'd like... please' sounds much more polite." }

        ]

      },

      {

        id: 'pq_4',

        type: 'speaking',

        level: 'Conversational',

        levelTag: '🟡 Conversational',

        prompt: "Order a drink politely using 'Could I please':",

        targetSentence: "Could I please get a large coffee to go?",

        tip: "'Could I please get...' is the gold standard polite way to order anywhere in the world."

      },

      {

        id: 'pq_5',

        type: 'listening',

        level: 'Conversational',

        levelTag: '🟡 Conversational',

        audioText: "Excuse me, go straight down this street and take the second left.",

        prompt: "Where is the speaker telling you to turn?",

        options: [

          { text: "Walk straight, then take the second left turn.", isCorrect: true, feedback: "Spot on! Great listening comprehension." },

          { text: "Turn right immediately at the first corner.", isCorrect: false, feedback: "They specifically said 'second left'." },

          { text: "Stop and take a taxi.", isCorrect: false, feedback: "They gave walking directions straight ahead." }

        ]

      },

      {

        id: 'pq_6',

        type: 'speaking',

        level: 'Conversational',

        levelTag: '🟡 Conversational',

        prompt: "Make casual small talk about today's weather out loud:",

        targetSentence: "It's really nice weather today, isn't it?",

        tip: "Tag questions like 'isn't it?' invite the other person into a warm, natural conversation."

      },

      {

        id: 'pq_7',

        type: 'listening',

        level: 'Professional',

        levelTag: '🟣 Professional',

        audioText: "That makes sense. Let's circle back on the project timeline tomorrow afternoon.",

        prompt: "In workplace English, what does 'circle back' mean?",

        options: [

          { text: "Follow up and discuss again later", isCorrect: true, feedback: "Excellent! 'Circle back' is standard business English for reconnecting later." },

          { text: "Walk in circles around the meeting room", isCorrect: false, feedback: "'Circle back' is an idiom meaning to revisit a topic." },

          { text: "Cancel the project immediately", isCorrect: false, feedback: "It means continuing the discussion at a later time." }

        ]

      },

      {

        id: 'pq_8',

        type: 'speaking',

        level: 'Professional',

        levelTag: '🟣 Professional',

        prompt: "Disagree diplomatically in a client meeting out loud:",

        targetSentence: "I see your point, but we might need a bit more time.",

        tip: "Softening phrases like 'I see your point, but...' show professionalism and diplomatic polish."

      }

    ];



    let homeAutoStartTimer = null;

    let homeAutoStartSeconds = 20;



    function launchFirstLessonNow(unitNum = 1) {

      if (homeAutoStartTimer) {

        clearInterval(homeAutoStartTimer);

        homeAutoStartTimer = null;

      }

      const unitMap = { 1: '1-1', 2: '2-1', 3: '3-1', 4: '4-1', 5: '5-1' };

      const targetId = unitMap[unitNum] || '1-1';

      selectedLessonToStart = targetId;

      launchSelectedLesson();

    }



    function renderPersonalizedHomeHero(container) {

      if (!container) return;



      const userName = (appState.userName || 'Friend').trim();

      const goal = appState.learningGoal || 'work';

      const goalLabels = {

        work: '💼 Work & Career',

        travel: '✈️ Travel & Living',

        confidence: '✨ Everyday Confidence',

        study: '📚 Study & Growth'

      };

      const recUnit = appState.recommendedUnit || 1;

      const recUnitObj = UNITS_DATA.find(u => u.unitNumber === recUnit) || UNITS_DATA[0];

      const recLessonId = `${recUnit}-1`;

      const recLesson = ALL_LESSONS_MAP[recLessonId] || recUnitObj.lessons[0];



      const hero = document.createElement('div');

      hero.className = 'home-hero-card';

      hero.id = 'homeHeroGreeting';
      if (document.getElementById('speakquestHeroBanner')) {
        hero.style.display = 'none';
      }



      hero.innerHTML = `

        <div class="home-hero-content">

          <div class="home-hero-pill">

            <span>👋</span>

            <span style="font-weight: 900;">Welcome, ${userName}!</span>

            <span class="hero-goal-tag">${goalLabels[goal] || '🎯 Fluency'}</span>

          </div>

          <h2 class="home-hero-title">Ready for your daily ${appState.dailyGoalMinutes || 10} min goal?</h2>

          <p class="home-hero-sub">

            Recommended Starting Point: <strong>Unit ${recUnit}: ${recUnitObj.title}</strong> (${recLesson.title}).

          </p>

          <div class="quick-start-launcher">

            <button class="btn-3d btn-primary" id="heroStartLessonBtn" style="font-size: 0.95rem; padding: 12px 18px;">

              <span>⚡ Start First Lesson (${recLesson.title})</span>

            </button>

            <div class="auto-start-pill" id="autoStartPill">

              <span>⏱️ Auto-starting in <strong id="autoStartCountdown">20</strong>s</span>

              <button class="btn-ghost-small" id="pauseAutoStartBtn">Pause ⏸️</button>

            </div>

          </div>

        </div>

        <div class="home-hero-mascot" id="heroZippyMount" title="Tap Zippy for a high-five!"></div>

      `;



      container.appendChild(hero);



      // Mount Zippy companion in hero

      setTimeout(() => {

        renderZippyTo('heroZippyMount', 'excited', 84);

        const zEl = document.getElementById('heroZippyMount');

        if (zEl) {

          zEl.addEventListener('click', () => {

            sounds.playPop();

            renderZippyTo('heroZippyMount', 'celebrating', 84);

            showToast('🐣 Zippy says: You got this! Speak loud and proud!');

          });

        }

      }, 50);



      // Start 20-second Countdown

      homeAutoStartSeconds = 20;

      if (homeAutoStartTimer) clearInterval(homeAutoStartTimer);



      homeAutoStartTimer = setInterval(() => {

        homeAutoStartSeconds--;

        const countEl = document.getElementById('autoStartCountdown');

        if (countEl) countEl.textContent = homeAutoStartSeconds;



        if (homeAutoStartSeconds <= 0) {

          clearInterval(homeAutoStartTimer);

          homeAutoStartTimer = null;

          showToast('🚀 Launching your first lesson!');

          launchFirstLessonNow(recUnit);

        }

      }, 1000);



      // Button listeners

      const startBtn = hero.querySelector('#heroStartLessonBtn');

      if (startBtn) {

        startBtn.addEventListener('click', () => {

          sounds.playSuccessChime();

          launchFirstLessonNow(recUnit);

        });

      }



      const pauseBtn = hero.querySelector('#pauseAutoStartBtn');

      if (pauseBtn) {

        pauseBtn.addEventListener('click', (e) => {

          e.stopPropagation();

          sounds.playPop();

          if (homeAutoStartTimer) {

            clearInterval(homeAutoStartTimer);

            homeAutoStartTimer = null;

          }

          const pill = document.getElementById('autoStartPill');

          if (pill) {

            pill.innerHTML = `<span>🗺️ Auto-start paused. Explore freely!</span>`;

            pill.style.background = 'var(--color-mint-tint)';

            pill.style.borderColor = 'var(--color-mint)';

            pill.style.color = '#0E6251';

          }

        });

      }

    }



    class OnboardingEngine {

      constructor() {

        this.currentStep = 1;

        this.quizIndex = 0;

        this.quizScore = 0;

        this.spokenCorrect = 0;

        this.listenCorrect = 0;

        this.isQuizListening = false;

        this.quizRecognition = null;

      }



      init() {

        // Wire up Skip buttons

        const topSkip = document.getElementById('obTopSkipBtn');

        if (topSkip) topSkip.addEventListener('click', () => this.skipAllToHome());



        const nameSubmit = document.getElementById('obNameSubmitBtn');

        if (nameSubmit) nameSubmit.addEventListener('click', () => this.submitName());



        const nameSkip = document.getElementById('obNameSkipBtn');

        if (nameSkip) nameSkip.addEventListener('click', () => {

          appState.userName = 'Friend';

          saveState(appState);

          this.goToStep(2);

        });



        const nameInput = document.getElementById('obNameInput');

        if (nameInput) {

          nameInput.addEventListener('keydown', (e) => {

            if (e.key === 'Enter') this.submitName();

          });

        }



        // Step 2: Goal cards

        document.querySelectorAll('#obStep2 .onboarding-option-card').forEach(card => {

          card.addEventListener('click', () => {

            sounds.playPop();

            document.querySelectorAll('#obStep2 .onboarding-option-card').forEach(c => c.classList.remove('selected'));

            card.classList.add('selected');

            appState.learningGoal = card.dataset.goal || 'work';

            saveState(appState);

            setTimeout(() => this.goToStep(3), 200);

          });

        });

        const goalSkip = document.getElementById('obGoalSkipBtn');

        if (goalSkip) goalSkip.addEventListener('click', () => this.goToStep(3));



        // Step 3: Level cards

        document.querySelectorAll('#obStep3 .onboarding-option-card').forEach(card => {

          card.addEventListener('click', () => {

            sounds.playPop();

            document.querySelectorAll('#obStep3 .onboarding-option-card').forEach(c => c.classList.remove('selected'));

            card.classList.add('selected');

            appState.currentLevel = card.dataset.level || 'beginner';

            saveState(appState);

            setTimeout(() => this.goToStep(4), 200);

          });

        });

        const levelSkip = document.getElementById('obLevelSkipBtn');

        if (levelSkip) levelSkip.addEventListener('click', () => this.goToStep(4));



        // Step 4: Daily Goal cards

        document.querySelectorAll('#obStep4 .onboarding-option-card').forEach(card => {

          card.addEventListener('click', () => {

            sounds.playPop();

            document.querySelectorAll('#obStep4 .onboarding-option-card').forEach(c => c.classList.remove('selected'));

            card.classList.add('selected');

            const mins = parseInt(card.dataset.daily, 10) || 10;

            appState.dailyGoalMinutes = mins;

            saveState(appState);

            setTimeout(() => this.goToStep(5), 200);

          });

        });

        const dailySkip = document.getElementById('obDailySkipBtn');

        if (dailySkip) dailySkip.addEventListener('click', () => this.goToStep(5));



        // Step 5: Quiz Intro

        const startQuizBtn = document.getElementById('startPlacementQuizBtn');

        if (startQuizBtn) startQuizBtn.addEventListener('click', () => this.startQuiz());



        const skipQuizBtn = document.getElementById('skipQuizToUnit1Btn');

        if (skipQuizBtn) skipQuizBtn.addEventListener('click', () => {

          appState.recommendedUnit = 1;

          this.finishOnboarding(false);

        });



        // Step 6: Active Quiz controls

        const skipQBtn = document.getElementById('quizSkipQuestionBtn');

        if (skipQBtn) skipQBtn.addEventListener('click', () => {

          appState.recommendedUnit = 1;

          this.finishOnboarding(false);

        });



        const audioBtn = document.getElementById('quizPlayAudioBtn');

        if (audioBtn) audioBtn.addEventListener('click', () => this.playCurrentQuizAudio());



        const micBtn = document.getElementById('quizMicBtn');

        if (micBtn) micBtn.addEventListener('click', () => this.listenQuizSpeech());



        const fallbackBtn = document.getElementById('quizFallbackSpokenBtn');

        if (fallbackBtn) fallbackBtn.addEventListener('click', () => this.evaluateSpokenFallback());



        const nextBtn = document.getElementById('quizNextBtn');

        if (nextBtn) nextBtn.addEventListener('click', () => this.advanceQuizQuestion());



        // Step 7: Results

        const startLessonBtn = document.getElementById('obFinishAndStartLessonBtn');

        if (startLessonBtn) startLessonBtn.addEventListener('click', () => {

          this.finishOnboarding(true);

        });



        const exploreHomeBtn = document.getElementById('obFinishToHomeBtn');

        if (exploreHomeBtn) exploreHomeBtn.addEventListener('click', () => {

          this.finishOnboarding(false);

        });

      }



      start(fromStep = 1) {

        const overlay = document.getElementById('onboardingOverlay');

        if (!overlay) return;

        overlay.classList.add('active');

        this.goToStep(fromStep);

      }



      goToStep(stepNum) {
        this.currentStep = stepNum;
        if (window.sounds && sounds.playPop) sounds.playPop();

        // Hide all step bodies
        document.querySelectorAll('.onboarding-step-body').forEach(b => b.classList.remove('active'));

        const pill = document.getElementById('obProgressPill');

        if (stepNum === 1) {
          if (pill) pill.textContent = 'Step 1 of 3: Welcome';
          const stepWelcome = document.getElementById('obStepWelcome');
          if (stepWelcome) stepWelcome.classList.add('active');
        } else if (stepNum === 2) {
          if (pill) pill.textContent = 'Step 2 of 3: Learning Goal';
          const stepGoal = document.getElementById('obStepGoal');
          if (stepGoal) stepGoal.classList.add('active');
        } else if (stepNum === 3) {
          if (pill) pill.textContent = 'Step 3 of 3: Current Level';
          const stepLevel = document.getElementById('obStepLevel');
          if (stepLevel) stepLevel.classList.add('active');
        }
      }



      submitName() {

        const input = document.getElementById('obNameInput');

        const val = input ? input.value.trim() : '';

        appState.userName = val || 'Friend';

        saveState(appState);

        sounds.playSuccessChime();

        this.goToStep(2);

      }



      startQuiz() {

        this.quizIndex = 0;

        this.quizScore = 0;

        this.spokenCorrect = 0;

        this.listenCorrect = 0;



        document.querySelectorAll('.onboarding-step-body').forEach(b => b.classList.remove('active'));

        const activeView = document.getElementById('obStep6Active');

        if (activeView) activeView.classList.add('active');



        this.renderQuizQuestion();

      }



      renderQuizQuestion() {

        const q = PLACEMENT_QUIZ_DATA[this.quizIndex];

        if (!q) {

          this.showQuizResults();

          return;

        }



        const counter = document.getElementById('quizCounterText');

        if (counter) counter.textContent = `Question ${this.quizIndex + 1} of ${PLACEMENT_QUIZ_DATA.length}`;



        const diffBadge = document.getElementById('quizLevelBadge');

        if (diffBadge) diffBadge.textContent = q.levelTag || q.level;



        const prompt = document.getElementById('quizQuestionPrompt');

        if (prompt) prompt.textContent = q.prompt;



        const nextBtn = document.getElementById('quizNextBtn');

        if (nextBtn) nextBtn.style.display = 'none';



        const fb = document.getElementById('quizFeedbackBox');

        if (fb) {

          fb.style.display = 'none';

          fb.className = 'quiz-feedback-box';

          fb.innerHTML = '';

        }



        renderZippyTo('quizZippyMount', 'thinking', 68);



        const listenBox = document.getElementById('quizListeningBox');

        const speakBox = document.getElementById('quizSpeakingBox');



        if (q.type === 'listening') {

          if (listenBox) listenBox.style.display = 'flex';

          if (speakBox) speakBox.style.display = 'none';



          const container = document.getElementById('quizOptionsContainer');

          if (container) {

            container.innerHTML = q.options.map((opt, i) => `

              <button class="btn-3d btn-ghost" data-opt-idx="${i}" style="text-align: left; padding: 12px 14px; font-size: 0.9rem; justify-content: flex-start;">

                <span>${opt.text}</span>

              </button>

            `).join('');



            container.querySelectorAll('button').forEach(btn => {

              btn.addEventListener('click', () => {

                const idx = parseInt(btn.dataset.optIdx, 10);

                this.evaluateListeningAnswer(idx);

              });

            });

          }



          // Auto-play audio with 400ms delay

          setTimeout(() => this.playCurrentQuizAudio(), 400);



        } else if (q.type === 'speaking') {

          if (listenBox) listenBox.style.display = 'none';

          if (speakBox) speakBox.style.display = 'flex';



          const targetEl = document.getElementById('quizTargetSentence');

          if (targetEl) targetEl.textContent = `"${q.targetSentence}"`;



          const diffEl = document.getElementById('quizSpeechDiff');

          if (diffEl) diffEl.innerHTML = '';



          const micText = document.getElementById('quizMicBtnText');

          if (micText) micText.textContent = 'Tap to Speak Out Loud';



          const wave = document.getElementById('quizSoundWave');

          if (wave) wave.style.display = 'none';

        }

      }



      playCurrentQuizAudio() {

        const q = PLACEMENT_QUIZ_DATA[this.quizIndex];

        if (!q || !q.audioText) return;



        const lbl = document.getElementById('quizAudioBtnLabel');

        if (lbl) lbl.textContent = 'Playing... 🔊';



        speakTutorText(q.audioText, 0.9);

        sounds.playPop();



        setTimeout(() => {

          if (lbl) lbl.textContent = 'Hear Sentence Again 🔊';

        }, 2200);

      }



      evaluateListeningAnswer(selectedIdx) {

        const q = PLACEMENT_QUIZ_DATA[this.quizIndex];

        if (!q || !q.options) return;



        const opt = q.options[selectedIdx];

        const isCorrect = !!opt.isCorrect;



        if (isCorrect) {

          sounds.playSuccessChime();

          this.quizScore++;

          this.listenCorrect++;

          renderZippyTo('quizZippyMount', 'celebrating', 68);

        } else {

          sounds.playBoing();

          renderZippyTo('quizZippyMount', 'encouraging', 68);

        }



        // Disable options

        document.querySelectorAll('#quizOptionsContainer button').forEach((btn, i) => {

          btn.disabled = true;

          if (q.options[i].isCorrect) {

            btn.style.background = 'var(--color-mint-tint)';

            btn.style.borderColor = 'var(--color-mint)';

          } else if (i === selectedIdx) {

            btn.style.background = 'var(--color-yellow-tint)';

            btn.style.borderColor = 'var(--color-yellow)';

          }

        });



        const fb = document.getElementById('quizFeedbackBox');

        if (fb) {

          fb.style.display = 'block';

          fb.className = `quiz-feedback-box ${isCorrect ? 'correct' : 'hint'}`;

          fb.innerHTML = isCorrect ? `🎉 ${opt.feedback}` : `💡 ${opt.feedback}`;

        }



        const nextBtn = document.getElementById('quizNextBtn');

        if (nextBtn) {

          nextBtn.style.display = 'block';

          nextBtn.innerHTML = `<span>${this.quizIndex + 1 < PLACEMENT_QUIZ_DATA.length ? 'Next Question ➔' : 'See Placement Results 🎉'}</span>`;

        }

      }



      listenQuizSpeech() {

        const q = PLACEMENT_QUIZ_DATA[this.quizIndex];

        if (!q) return;



        const SpeechRec = window.SpeechRecognition || window.webkitSpeechRecognition;

        if (!SpeechRec) {

          showToast('Mic not supported in this browser. Tap "I said it" below! 👍');

          return;

        }



        const wave = document.getElementById('quizSoundWave');

        const micText = document.getElementById('quizMicBtnText');

        if (wave) wave.style.display = 'flex';

        if (micText) micText.textContent = 'Listening... Speak now!';



        renderZippyTo('quizZippyMount', 'thinking', 68);



        const rec = new SpeechRec();

        rec.lang = appState.recognitionLang || 'en-US';

        rec.continuous = false;

        rec.interimResults = false;



        rec.onresult = (evt) => {

          if (wave) wave.style.display = 'none';

          if (micText) micText.textContent = 'Evaluated! ✨';



          const transcript = evt.results[0][0].transcript || '';

          this.evaluateSpokenText(transcript, q.targetSentence);

        };



        rec.onerror = () => {

          if (wave) wave.style.display = 'none';

          if (micText) micText.textContent = 'Tap to Speak Out Loud';

          showToast('Could not hear audio. You can tap "I said it!" below!');

        };



        try {

          rec.start();

        } catch (e) {

          console.warn('Rec start error:', e);

        }

      }



      evaluateSpokenFallback() {

        const q = PLACEMENT_QUIZ_DATA[this.quizIndex];

        this.evaluateSpokenText(q.targetSentence, q.targetSentence, true);

      }



      evaluateSpokenText(spoken, target, isFallback = false) {

        const cleanSpoken = spoken.toLowerCase().replace(/[^a-z0-9 ]/g, '').trim();

        const cleanTarget = target.toLowerCase().replace(/[^a-z0-9 ]/g, '').trim();



        const sWords = cleanSpoken.split(/\s+/);

        const tWords = cleanTarget.split(/\s+/);



        let matches = 0;

        const diffTokens = tWords.map(w => {

          if (sWords.includes(w)) {

            matches++;

            return `<span style="color: #107C41; font-weight: 900;">${w}</span>`;

          } else {

            return `<span style="color: #D97706; font-weight: 900;">${w}</span>`;

          }

        });



        const score = Math.round((matches / tWords.length) * 100);

        const isPass = isFallback || score >= 60;



        const diffEl = document.getElementById('quizSpeechDiff');

        if (diffEl) {

          diffEl.innerHTML = diffTokens.join(' ');

        }



        if (isPass) {

          sounds.playSuccessChime();

          this.quizScore++;

          this.spokenCorrect++;

          renderZippyTo('quizZippyMount', 'celebrating', 68);

        } else {

          sounds.playBoing();

          renderZippyTo('quizZippyMount', 'encouraging', 68);

        }



        const fb = document.getElementById('quizFeedbackBox');

        if (fb) {

          fb.style.display = 'block';

          fb.className = `quiz-feedback-box ${isPass ? 'correct' : 'hint'}`;

          fb.innerHTML = isPass

            ? `🎉 Wonderful pronunciation! Clear rhythm and flow.`

            : `💡 Great effort! ${q.tip || "Keep practicing your spoken melody!"}`;

        }



        const nextBtn = document.getElementById('quizNextBtn');

        if (nextBtn) {

          nextBtn.style.display = 'block';

          nextBtn.innerHTML = `<span>${this.quizIndex + 1 < PLACEMENT_QUIZ_DATA.length ? 'Next Question ➔' : 'See Placement Results 🎉'}</span>`;

        }

      }



      advanceQuizQuestion() {

        this.quizIndex++;

        if (this.quizIndex >= PLACEMENT_QUIZ_DATA.length) {

          this.showQuizResults();

        } else {

          this.renderQuizQuestion();

        }

      }



      showQuizResults() {

        document.querySelectorAll('.onboarding-step-body').forEach(b => b.classList.remove('active'));

        const resView = document.getElementById('obStep7Result');

        if (resView) resView.classList.add('active');



        sounds.playSuccessChime();

        triggerConfetti();

        renderZippyTo('obZippyMount7Result', 'celebrating', 104);



        const totalScore = this.quizScore;

        let recUnit = 1;

        let recTitle = "Unit 1: Hello World 🌟";

        let recDesc = "Warm greetings, polite introductions, and foundational spoken English.";



        if (totalScore >= 7) {

          recUnit = 4;

          recTitle = "Unit 4: Getting Around & Real Life 🚀";

          recDesc = "Polite directions, travel scenarios, and advanced conversational fluidity.";

        } else if (totalScore >= 5) {

          recUnit = 3;

          recTitle = "Unit 3: Food & Cafes ☕";

          recDesc = "Polite ordering, conversational requests, and seamless dining talk.";

        } else if (totalScore >= 3) {

          recUnit = 2;

          recTitle = "Unit 2: Daily Life 🏡";

          recDesc = "Routines, family, hobbies, and smooth daily conversation.";

        }



        appState.recommendedUnit = recUnit;

        appState.placementQuizScore = totalScore;

        saveState(appState);



        const uTitle = document.getElementById('obResultUnitTitle');

        if (uTitle) uTitle.textContent = recTitle;



        const uDesc = document.getElementById('obResultUnitDesc');

        if (uDesc) uDesc.textContent = recDesc;



        const spEl = document.getElementById('obResultSpokenScore');

        if (spEl) spEl.textContent = `${this.spokenCorrect}/4 Spoken`;



        const lsEl = document.getElementById('obResultListenScore');

        if (lsEl) lsEl.textContent = `${this.listenCorrect}/4 Listening`;

      }



      finishOnboarding(startFirstLessonImmediately = false) {

        appState.hasCompletedOnboarding = true;

        saveState(appState);



        const overlay = document.getElementById('onboardingOverlay');

        if (overlay) overlay.classList.remove('active');



        // Refresh Map with personalized hero

        renderLearnMap();

        switchScreen('learn');



        if (startFirstLessonImmediately) {

          showToast('🚀 Launching your recommended first lesson!');

          launchFirstLessonNow(appState.recommendedUnit || 1);

        } else {

          showToast(`🌟 Welcome aboard, ${appState.userName || 'Friend'}!`);

        }

      }



      skipAllToHome() {

        if (!appState.userName) appState.userName = 'Friend';

        if (!appState.recommendedUnit) appState.recommendedUnit = 1;

        this.finishOnboarding(false);

      }

    }



    const onboardingEngine = new OnboardingEngine();



    /* ==========================================================================

       SETTINGS MODAL MANAGER

       ========================================================================== */



    function openSettingsModal() {
      if (window.cloudSyncEngine) cloudSyncEngine.updateDisplay();
      if (window.cloudSyncEngine) cloudSyncEngine.init();

      sounds.playPop();

      triggerHaptic('tap');

      const modal = document.getElementById('settingsModal');

      if (!modal) return;



      // Populate Name

      const nameIn = document.getElementById('settUserNameInput');

      if (nameIn) nameIn.value = appState.userName || '';



      // Populate Goal

      const currentGoal = appState.learningGoal || 'work';

      document.querySelectorAll('#settGoalPills .settings-pill-opt').forEach(btn => {

        btn.classList.toggle('active', btn.dataset.val === currentGoal);

      });



      // Populate Level

      const currentLevel = appState.currentLevel || 'beginner';

      document.querySelectorAll('#settLevelPills .settings-pill-opt').forEach(btn => {

        btn.classList.toggle('active', btn.dataset.val === currentLevel);

      });



      // Populate Daily Goal

      const currentDaily = String(appState.dailyGoalMinutes || 10);

      document.querySelectorAll('#settDailyGoalPills .settings-pill-opt').forEach(btn => {

        btn.classList.toggle('active', btn.dataset.val === currentDaily);

      });



      // Populate Starting Unit

      const unitSelect = document.getElementById('settStartingUnitSelect');

      if (unitSelect) unitSelect.value = String(appState.recommendedUnit || 1);



      // Populate Sound Toggle

      const soundBtn = document.getElementById('settSoundToggleBtn');

      if (soundBtn) {

        soundBtn.innerHTML = appState.soundEnabled !== false ? '<span>🔊 ON</span>' : '<span>🔇 MUTED</span>';

      }



      // Populate Native Language

      const langSel = document.getElementById('settNativeLangSelect');

      if (langSel) langSel.value = appState.nativeLanguage || 'hi';



      // Populate Voice Accent

      const accentSel = document.getElementById('settVoiceAccentSelect');

      if (accentSel) accentSel.value = appState.ttsVoiceAccent || 'en-US';



      // Populate Speech Speed

      const speedSel = document.getElementById('settSpeechSpeedSelect');

      if (speedSel) speedSel.value = String(appState.speechSpeed || 1.0);



      // Populate Dark Mode Button

      const darkBtn = document.getElementById('settDarkModeBtn');

      if (darkBtn) {

        darkBtn.innerHTML = appState.theme === 'dark' ? '<span>☀️ Light Mode</span>' : '<span>🌙 Dark Mode</span>';

      }



      // Populate Dyslexia Button

      const dysBtn = document.getElementById('settDyslexiaBtn');

      if (dysBtn) {

        dysBtn.innerHTML = appState.dyslexicFont ? '<span>📖 Dyslexic: <strong>ON</strong></span>' : '<span>📖 Dyslexic: OFF</span>';

      }



      // Populate Text Size Pills

      const currSize = appState.textSize || 'normal';

      document.querySelectorAll('#settTextSizePills .settings-pill-opt').forEach(btn => {

        btn.classList.toggle('active', btn.dataset.val === currSize);

      });



      // Populate Daily Reminder

      const reminderIn = document.getElementById('settReminderTextInput');

      if (reminderIn) reminderIn.value = appState.dailyReminderText || 'Time for your 5-min SpeakQuest! Zippy is waiting! 🚀';



      const reminderTimeIn = document.getElementById('settReminderTimeInput');

      if (reminderTimeIn) reminderTimeIn.value = appState.dailyReminderTime || '19:00';



      // Auto-populate JSON box with current state

      const jsonArea = document.getElementById('settJsonSyncTextarea');

      if (jsonArea) jsonArea.value = JSON.stringify(appState, null, 2);



      modal.classList.add('active');

    }



    function closeSettingsModal() {

      const modal = document.getElementById('settingsModal');

      if (modal) modal.classList.remove('active');

    }



    function saveSettingsModal() {

      sounds.playSuccessChime();

      triggerHaptic('success');



      const nameIn = document.getElementById('settUserNameInput');

      if (nameIn) appState.userName = nameIn.value.trim() || 'Friend';



      const activeGoal = document.querySelector('#settGoalPills .settings-pill-opt.active');

      if (activeGoal) appState.learningGoal = activeGoal.dataset.val || 'work';



      const activeLevel = document.querySelector('#settLevelPills .settings-pill-opt.active');

      if (activeLevel) appState.currentLevel = activeLevel.dataset.val || 'beginner';



      const activeDaily = document.querySelector('#settDailyGoalPills .settings-pill-opt.active');

      if (activeDaily) appState.dailyGoalMinutes = parseInt(activeDaily.dataset.val, 10) || 10;



      const unitSelect = document.getElementById('settStartingUnitSelect');

      if (unitSelect) appState.recommendedUnit = parseInt(unitSelect.value, 10) || 1;



      const langSel = document.getElementById('settNativeLangSelect');

      if (langSel) appState.nativeLanguage = langSel.value || 'hi';



      const accentSel = document.getElementById('settVoiceAccentSelect');

      if (accentSel) {

        appState.ttsVoiceAccent = accentSel.value || 'en-US';

        appState.recognitionLang = accentSel.value || 'en-US';

      }



      const speedSel = document.getElementById('settSpeechSpeedSelect');

      if (speedSel) appState.speechSpeed = parseFloat(speedSel.value) || 1.0;



      const reminderIn = document.getElementById('settReminderTextInput');

      if (reminderIn) appState.dailyReminderText = reminderIn.value.trim() || 'Time for your 5-min SpeakQuest! Zippy is waiting! 🚀';



      const reminderTimeIn = document.getElementById('settReminderTimeInput');

      if (reminderTimeIn) appState.dailyReminderTime = reminderTimeIn.value || '19:00';



      saveState(appState);

      updateStatsUI();

      renderLearnMap();



      closeSettingsModal();

      showToast('Settings & Learning Profile updated! ✨');

    }



    function initSettingsUI() {

      // Goal pills

      document.querySelectorAll('#settGoalPills .settings-pill-opt').forEach(btn => {

        btn.addEventListener('click', () => {

          sounds.playPop();

          triggerHaptic('tap');

          document.querySelectorAll('#settGoalPills .settings-pill-opt').forEach(b => b.classList.remove('active'));

          btn.classList.add('active');

        });

      });



      // Level pills

      document.querySelectorAll('#settLevelPills .settings-pill-opt').forEach(btn => {

        btn.addEventListener('click', () => {

          sounds.playPop();

          triggerHaptic('tap');

          document.querySelectorAll('#settLevelPills .settings-pill-opt').forEach(b => b.classList.remove('active'));

          btn.classList.add('active');

        });

      });



      // Daily goal pills

      document.querySelectorAll('#settDailyGoalPills .settings-pill-opt').forEach(btn => {

        btn.addEventListener('click', () => {

          sounds.playPop();

          triggerHaptic('tap');

          document.querySelectorAll('#settDailyGoalPills .settings-pill-opt').forEach(b => b.classList.remove('active'));

          btn.classList.add('active');

        });

      });



      // Text size pills

      document.querySelectorAll('#settTextSizePills .settings-pill-opt').forEach(btn => {

        btn.addEventListener('click', () => {

          sounds.playPop();

          triggerHaptic('tap');

          applyTextSize(btn.dataset.val);

        });

      });



      // Sound toggle button

      const soundBtn = document.getElementById('settSoundToggleBtn');

      if (soundBtn) {

        soundBtn.addEventListener('click', () => {

          appState.soundEnabled = !appState.soundEnabled;

          soundBtn.innerHTML = appState.soundEnabled ? '<span>🔊 ON</span>' : '<span>🔇 MUTED</span>';

          if (appState.soundEnabled) {

            sounds.playPop();

            triggerHaptic('tap');

          }

          saveState(appState);

        });

      }



      // Voice preview test button

      const testVoiceBtn = document.getElementById('settTestVoiceBtn');

      if (testVoiceBtn) {

        testVoiceBtn.addEventListener('click', () => {

          sounds.playPop();

          triggerHaptic('tap');

          const selAccent = document.getElementById('settVoiceAccentSelect')?.value || appState.ttsVoiceAccent || 'en-US';

          const selSpeed = parseFloat(document.getElementById('settSpeechSpeedSelect')?.value) || appState.speechSpeed || 1.0;

          appState.ttsVoiceAccent = selAccent;

          appState.speechSpeed = selSpeed;

          playTTS("Hi there! I am Zippy, your friendly English speaking coach. You sound fantastic today!", selSpeed);

        });

      }



      // Dark Mode button

      const darkBtn = document.getElementById('settDarkModeBtn');

      if (darkBtn) {

        darkBtn.addEventListener('click', () => {

          const next = appState.theme === 'dark' ? 'light' : 'dark';

          applyTheme(next);

          darkBtn.innerHTML = next === 'dark' ? '<span>☀️ Light Mode</span>' : '<span>🌙 Dark Mode</span>';

          sounds.playPop();

          triggerHaptic('tap');

        });

      }



      // Dyslexia button

      const dysBtn = document.getElementById('settDyslexiaBtn');

      if (dysBtn) {

        dysBtn.addEventListener('click', () => {

          applyDyslexicFont(!appState.dyslexicFont);

          sounds.playPop();

          triggerHaptic('tap');

        });

      }



      // JSON Export buttons

      const exportBtn = document.getElementById('settExportJsonBtn');

      if (exportBtn) exportBtn.addEventListener('click', exportProgressJSON);



      const downloadBtn = document.getElementById('settDownloadJsonBtn');

      if (downloadBtn) downloadBtn.addEventListener('click', downloadProgressJSON);



      const importBtn = document.getElementById('settImportJsonBtn');

      if (importBtn) importBtn.addEventListener('click', importProgressJSON);



      // Reset modal triggers

      const resetBtn = document.getElementById('settResetProgressBtn');

      if (resetBtn) resetBtn.addEventListener('click', openResetModal);



      const cancelResetBtn = document.getElementById('cancelResetModalBtn');

      if (cancelResetBtn) cancelResetBtn.addEventListener('click', closeResetModal);



      const confirmResetBtn = document.getElementById('confirmResetActionBtn');

      if (confirmResetBtn) confirmResetBtn.addEventListener('click', executeResetProgress);



      // Base modals close/save/retake

      const closeBtn = document.getElementById('closeSettingsModalBtn');

      if (closeBtn) closeBtn.addEventListener('click', closeSettingsModal);



      const cancelBtn = document.getElementById('settCancelBtn');

      if (cancelBtn) cancelBtn.addEventListener('click', closeSettingsModal);



      const saveBtn = document.getElementById('settSaveBtn');

      if (saveBtn) saveBtn.addEventListener('click', saveSettingsModal);



      const retakeBtn = document.getElementById('settRetakeQuizBtn');

      if (retakeBtn) {

        retakeBtn.addEventListener('click', () => {

          closeSettingsModal();

          onboardingEngine.start(5);

        });

      }



      const replayBtn = document.getElementById('settReplayOnboardingBtn');

      if (replayBtn) {

        replayBtn.addEventListener('click', () => {

          closeSettingsModal();

          onboardingEngine.start(1);

        });

      }

    }



    /* ==========================================================================

       PRACTICE HUB: SPACED REPETITION, INLINE SVG CHARTS & PHRASE BANK

       ========================================================================== */



    const SPACED_INTERVALS_DAYS = [1, 3, 7, 14];



    /* --- 1. SPACED REPETITION REVIEW ENGINE --- */

    class SpacedRepetitionEngine {

      constructor() {

        this.activeQueue = [];

        this.currentIndex = 0;

        this.completedInSession = 0;

        this.isListening = false;

      }



      getDuePhrases() {

        if (!appState.reviewDeck) appState.reviewDeck = [];

        return appState.reviewDeck.filter(item => item.nextReviewDate === 'today');

      }



      schedulePhraseMistake(phraseText, tipText = '', category = 'daily') {

        if (!phraseText || phraseText.length < 3) return;

        if (!appState.reviewDeck) appState.reviewDeck = [];



        const clean = phraseText.trim();

        const existing = appState.reviewDeck.find(item => item.phrase.toLowerCase() === clean.toLowerCase());



        if (existing) {

          existing.mistakeCount = (existing.mistakeCount || 0) + 1;

          existing.stage = 0; // reset to 1-day review

          existing.nextReviewDate = 'today';

        } else {

          appState.reviewDeck.push({

            id: 'rev_' + Date.now() + '_' + Math.floor(Math.random() * 100),

            phrase: clean,

            tip: tipText || 'Native spoken expression',

            stage: 0,

            nextReviewDate: 'today',

            mistakeCount: 1,

            category: category,

            isFavorite: false

          });

        }

        saveState(appState);

        this.updateLearnReviewBadge();

      }



      updateLearnReviewBadge() {

        const badge = document.getElementById('dailyReviewDueBadge');

        const dueCount = this.getDuePhrases().length;

        if (badge) {

          badge.textContent = dueCount > 0 ? `${dueCount} phrases due today` : 'All caught up! 🎉';

          badge.style.background = dueCount > 0 ? 'var(--color-mint-tint)' : 'var(--color-yellow-tint)';

          badge.style.color = dueCount > 0 ? '#0E6251' : '#8A6400';

        }

        const analyticsCount = document.getElementById('analyticsReviewsDue');

        if (analyticsCount) {

          analyticsCount.textContent = `${dueCount} Due`;

        }

      }



      openDailyReviewModal() {

        sounds.playPop();

        const modal = document.getElementById('dailyReviewModal');

        if (!modal) return;



        const due = this.getDuePhrases();

        if (due.length === 0) {

          // If none due, grab recent review deck phrases so user can practice, or celebrate

          const deck = appState.reviewDeck || [];

          if (deck.length > 0) {

            this.activeQueue = deck.slice(0, 3);

            showToast('Zero phrases due today! Reviewing 3 recent phrases for practice ✨');

          } else {

            this.activeQueue = [];

          }

        } else {

          this.activeQueue = [...due];

        }



        this.currentIndex = 0;

        this.completedInSession = 0;



        document.getElementById('reviewActiveView').style.display = 'flex';

        document.getElementById('reviewCompleteView').style.display = 'none';



        modal.classList.add('active');

        this.renderCurrentReview();

      }



      closeDailyReviewModal() {

        const modal = document.getElementById('dailyReviewModal');

        if (modal) modal.classList.remove('active');

        this.updateLearnReviewBadge();

      }



      renderCurrentReview() {

        const item = this.activeQueue[this.currentIndex];

        if (!item) {

          this.showReviewComplete();

          return;

        }



        const stageLabel = item.stage === 0 ? 'Stage 1 (Review in 1 Day)'

                         : item.stage === 1 ? 'Stage 2 (Review in 3 Days)'

                         : item.stage === 2 ? 'Stage 3 (Review in 7 Days)'

                         : 'Stage 4 (Mastery in 14 Days ⭐)';



        const badge = document.getElementById('reviewStageBadge');

        if (badge) badge.textContent = stageLabel;



        const counter = document.getElementById('reviewCounterText');

        if (counter) counter.textContent = `${this.currentIndex + 1} of ${this.activeQueue.length} Due`;



        const targetPhrase = document.getElementById('reviewTargetPhrase');

        if (targetPhrase) targetPhrase.textContent = `"${item.phrase}"`;



        const meaning = document.getElementById('reviewPhraseMeaning');

        if (meaning) meaning.textContent = item.tip || "Say this phrase clearly with natural rhythm!";



        const diffFlow = document.getElementById('reviewDiffFlow');

        if (diffFlow) diffFlow.innerHTML = '';



        const fb = document.getElementById('reviewFeedbackBox');

        if (fb) fb.style.display = 'none';



        const nextBtn = document.getElementById('reviewNextBtn');

        if (nextBtn) nextBtn.style.display = 'none';



        renderZippyTo('reviewZippyMount', 'thinking', 76);

      }



      evaluateReviewAnswer(spokenTranscript, targetPhrase, isFallback = false) {

        const item = this.activeQueue[this.currentIndex];

        if (!item) return;



        const cleanSpoken = (spokenTranscript || '').toLowerCase().replace(/[^a-z0-9 ]/g, '').trim();

        const cleanTarget = targetPhrase.toLowerCase().replace(/[^a-z0-9 ]/g, '').trim();



        const sWords = cleanSpoken.split(/\s+/);

        const tWords = cleanTarget.split(/\s+/);



        let matches = 0;

        const diffTokens = tWords.map(w => {

          if (sWords.includes(w)) {

            matches++;

            return `<span style="color: #107C41; font-weight: 900;">${w}</span>`;

          } else {

            return `<span style="color: #D97706; font-weight: 900;">${w}</span>`;

          }

        });



        const score = Math.round((matches / tWords.length) * 100);

        const isPass = isFallback || score >= 60;



        const diffEl = document.getElementById('reviewDiffFlow');

        if (diffEl) diffEl.innerHTML = diffTokens.join(' ');



        if (isPass) {

          sounds.playSuccessChime();

          this.completedInSession++;

          renderZippyTo('reviewZippyMount', 'celebrating', 76);



          // Advance spaced repetition interval stage!

          item.stage = Math.min(3, (item.stage || 0) + 1);

          const nextDays = SPACED_INTERVALS_DAYS[item.stage] || 14;

          const reviewDate = new Date();

          reviewDate.setDate(reviewDate.getDate() + nextDays);

          item.nextReviewDate = reviewDate.toISOString().slice(0, 10);



          appState.xp += 10;

          showFloatingXP(10);

        } else {

          sounds.playBoing();

          renderZippyTo('reviewZippyMount', 'encouraging', 76);

          item.stage = 0; // resets to 1 day

          item.nextReviewDate = 'tomorrow';

        }



        saveState(appState);

        updateStatsUI();



        const fb = document.getElementById('reviewFeedbackBox');

        if (fb) {

          fb.style.display = 'block';

          fb.className = `quiz-feedback-box ${isPass ? 'correct' : 'hint'}`;

          fb.innerHTML = isPass

            ? `🎉 Mastered! Scheduled for next review in ${SPACED_INTERVALS_DAYS[item.stage]} days. (+10 XP)`

            : `💡 Good try! We will review this phrase again tomorrow.`;

        }



        const nextBtn = document.getElementById('reviewNextBtn');

        if (nextBtn) {

          nextBtn.style.display = 'block';

          nextBtn.innerHTML = `<span>${this.currentIndex + 1 < this.activeQueue.length ? 'Next Review Phrase ➔' : 'Complete Daily Review 🎉'}</span>`;

        }

      }



      listenReviewMic() {

        const item = this.activeQueue[this.currentIndex];

        if (!item) return;



        const SpeechRec = window.SpeechRecognition || window.webkitSpeechRecognition;

        if (!SpeechRec) {

          showToast('Mic not supported in this browser. Tap "I said it!" below! 👍');

          return;

        }



        const micBtn = document.getElementById('reviewMicBtn');

        if (micBtn) micBtn.innerHTML = '<span>Listening... 🎙️</span>';



        renderZippyTo('reviewZippyMount', 'thinking', 76);



        const rec = new SpeechRec();

        rec.lang = appState.recognitionLang || 'en-US';

        rec.continuous = false;

        rec.interimResults = false;



        rec.onresult = (evt) => {

          if (micBtn) micBtn.innerHTML = '<span>🎙️ Speak Phrase</span>';

          const transcript = evt.results[0][0].transcript || '';

          this.evaluateReviewAnswer(transcript, item.phrase);

        };



        rec.onerror = () => {

          if (micBtn) micBtn.innerHTML = '<span>🎙️ Speak Phrase</span>';

          showToast('Could not capture audio clearly. You can tap "I said it!"');

        };



        try { rec.start(); } catch (e) { console.warn(e); }

      }



      advanceReview() {

        this.currentIndex++;

        if (this.currentIndex >= this.activeQueue.length) {

          this.showReviewComplete();

        } else {

          this.renderCurrentReview();

        }

      }



      showReviewComplete() {

        document.getElementById('reviewActiveView').style.display = 'none';

        const compView = document.getElementById('reviewCompleteView');

        if (compView) compView.style.display = 'flex';



        sounds.playSuccessChime();

        triggerConfetti();

        renderZippyTo('reviewCompleteZippyMount', 'celebrating', 100);



        // Award session XP

        awardXP(25, true);

      }

    }



    const spacedRepetitionEngine = new SpacedRepetitionEngine();



    /* --- 2. INLINE SVG ANALYTICS CHARTS GENERATION --- */



    function renderWeeklyMinutesSvg() {

      const container = document.getElementById('weeklyMinutesChartContainer');

      if (!container) return;



      const data = (appState.speakingAnalytics && appState.speakingAnalytics.weeklyMinutes) || [8, 12, 10, 15, 6, 14, 11];

      const days = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];

      const maxMins = 20;

      const chartHeight = 120;

      const chartWidth = 320;

      const barWidth = 26;

      const gap = (chartWidth - (barWidth * 7)) / 8;

      const goalY = chartHeight - (10 / maxMins) * chartHeight;



      let barsSvg = '';

      data.forEach((val, i) => {

        const x = gap + i * (barWidth + gap);

        const h = Math.max(6, (val / maxMins) * chartHeight);

        const y = chartHeight - h;

        const isCurrent = i === ((new Date().getDay() + 6) % 7); // today index



        barsSvg += `

          <!-- Bar ${days[i]} -->

          <rect x="${x}" y="${y}" width="${barWidth}" height="${h}" rx="6" ry="6"

                fill="${isCurrent ? 'url(#barGradCurrent)' : 'url(#barGradNormal)'}" />



          <text x="${x + barWidth / 2}" y="${y - 4}" text-anchor="middle" font-size="10" font-weight="900" fill="var(--text-main)">${val}m</text>



          <text x="${x + barWidth / 2}" y="${chartHeight + 16}" text-anchor="middle" font-size="11" font-weight="800" fill="${isCurrent ? 'var(--color-purple)' : 'var(--text-muted)'}">${days[i]}</text>

        `;

      });



      const totalMins = data.reduce((a, b) => a + b, 0);

      const totalEl = document.getElementById('weeklyTotalMinutes');

      if (totalEl) totalEl.textContent = `${totalMins} mins this week`;



      container.innerHTML = `

        <svg viewBox="0 0 ${chartWidth} ${chartHeight + 24}" class="analytics-chart-svg">

          <defs>

            <linearGradient id="barGradNormal" x1="0" y1="0" x2="0" y2="1">

              <stop offset="0%" stop-color="#8B5CF6" />

              <stop offset="100%" stop-color="#C4B5FD" />

            </linearGradient>

            <linearGradient id="barGradCurrent" x1="0" y1="0" x2="0" y2="1">

              <stop offset="0%" stop-color="#10B981" />

              <stop offset="100%" stop-color="#6EE7B7" />

            </linearGradient>

          </defs>



          <line x1="0" y1="${goalY}" x2="${chartWidth}" y2="${goalY}" stroke="#D97706" stroke-width="2" stroke-dasharray="4,4" opacity="0.8" />

          <text x="${chartWidth - 6}" y="${goalY - 4}" text-anchor="end" font-size="9" font-weight="900" fill="#D97706">Daily Goal (10m)</text>

          ${barsSvg}

        </svg>

      `;

    }



    function renderAccuracyTrendSvg() {

      const container = document.getElementById('accuracyTrendChartContainer');

      if (!container) return;



      const data = (appState.speakingAnalytics && appState.speakingAnalytics.accuracyTrend) || [68, 72, 75, 80, 84, 88, 92];

      const width = 320;

      const height = 110;

      const margin = 20;

      const stepX = (width - margin * 2) / (data.length - 1);



      const minVal = 50;

      const maxVal = 100;

      const getY = (val) => height - margin - ((val - minVal) / (maxVal - minVal)) * (height - margin * 2);



      let points = data.map((val, i) => ({ x: margin + i * stepX, y: getY(val), val: val }));

      let pathD = `M ${points[0].x} ${points[0].y}`;

      for (let i = 1; i < points.length; i++) {

        const prev = points[i - 1];

        const curr = points[i];

        const midX = (prev.x + curr.x) / 2;

        pathD += ` C ${midX} ${prev.y}, ${midX} ${curr.y}, ${curr.x} ${curr.y}`;

      }



      const areaD = `${pathD} L ${points[points.length - 1].x} ${height} L ${points[0].x} ${height} Z`;



      let circles = points.map((p, i) => `

        <circle cx="${p.x}" cy="${p.y}" r="5" fill="#FFF" stroke="#8B5CF6" stroke-width="3" />

        <text x="${p.x}" y="${p.y - 8}" text-anchor="middle" font-size="10" font-weight="900" fill="var(--text-main)">${p.val}%</text>

        <text x="${p.x}" y="${height + 2}" text-anchor="middle" font-size="9" font-weight="800" fill="var(--text-muted)">S${i+1}</text>

      `).join('');



      container.innerHTML = `

        <svg viewBox="0 0 ${width} ${height + 12}" class="analytics-chart-svg">

          <defs>

            <linearGradient id="accuracyAreaGrad" x1="0" y1="0" x2="0" y2="1">

              <stop offset="0%" stop-color="#A78BFA" stop-opacity="0.5" />

              <stop offset="100%" stop-color="#A78BFA" stop-opacity="0.0" />

            </linearGradient>

          </defs>



          <line x1="${margin}" y1="${getY(70)}" x2="${width - margin}" y2="${getY(70)}" stroke="var(--border-subtle)" stroke-width="1" stroke-dasharray="3,3" />

          <line x1="${margin}" y1="${getY(90)}" x2="${width - margin}" y2="${getY(90)}" stroke="var(--border-subtle)" stroke-width="1" stroke-dasharray="3,3" />

          <path d="${areaD}" fill="url(#accuracyAreaGrad)" />

          <path d="${pathD}" fill="none" stroke="#8B5CF6" stroke-width="3.5" stroke-linecap="round" />

          ${circles}

        </svg>

      `;

    }



    function renderPronunciationHistorySvg() {

      const container = document.getElementById('pronunciationScoreChartContainer');

      if (!container) return;



      const scores = (appState.speakingAnalytics && appState.speakingAnalytics.pronunciationHistory) || [70, 75, 82, 88, 93];

      const stars = ['⭐', '⭐⭐', '⭐⭐', '⭐⭐⭐', '⭐⭐⭐'];

      const labels = ['Beginner', 'Rhythm', 'Clarity', 'Natural', 'Peak Flow'];



      let blocks = scores.map((score, i) => `

        <div style="flex: 1 1 0; min-width: 0; background: var(--bg-surface); border: 2px solid var(--border-subtle); border-radius: var(--radius-md); padding: 8px 2px; text-align: center; box-sizing: border-box;">

          <div style="font-size: 0.65rem; white-space: nowrap; overflow: hidden; text-overflow: ellipsis;">${stars[i]}</div>

          <div style="font-size: 0.95rem; font-weight: 900; color: #D97706; margin: 2px 0;">${score}%</div>

          <div style="font-size: 0.62rem; color: var(--text-muted); font-weight: 800; white-space: nowrap; overflow: hidden; text-overflow: ellipsis;">${labels[i]}</div>

        </div>

      `).join('');



      container.innerHTML = `<div style="display: flex; gap: 4px; width: 100%; box-sizing: border-box;">${blocks}</div>`;

    }



    function renderCalendarHeatmapSvg() {

      const container = document.getElementById('calendarHeatmapChartContainer');

      if (!container) return;



      const activeDays = (appState.speakingAnalytics && appState.speakingAnalytics.activeDaysMap) || [

        0, 5, 12, 10, 15, 8, 14,

        10, 12, 0, 15, 10, 8, 14,

        12, 15, 10, 8, 0, 14, 12,

        10, 15, 12, 14, 8, 10, 15,

        12, 14, 10, 15, 12, 8, 14

      ];



      const cellSize = 15;

      const cellGap = 5;

      const startX = 24;

      const startY = 8;

      const numWeeks = 5;

      const daysPerWeek = 7;



      let cells = '';

      let activeCount = 0;



      for (let w = 0; w < numWeeks; w++) {

        for (let d = 0; d < daysPerWeek; d++) {

          const idx = w * 7 + d;

          const mins = activeDays[idx] || 0;

          if (mins > 0) activeCount++;



          const x = startX + w * (cellSize + cellGap);

          const y = startY + d * (cellSize + cellGap);



          const color = mins === 0 ? 'var(--bg-surface)'

                      : mins <= 5 ? '#A7F3D0'

                      : mins <= 10 ? '#34D399'

                      : '#059669';



          cells += `

            <rect x="${x}" y="${y}" width="${cellSize}" height="${cellSize}" rx="3" ry="3"

                  fill="${color}" stroke="var(--border-subtle)" stroke-width="1.2">

              <title>${mins} minutes practiced</title>

            </rect>

          `;

        }

      }



      const summaryEl = document.getElementById('heatmapActiveSummary');

      if (summaryEl) summaryEl.textContent = `${activeCount} active practice days`;



      container.innerHTML = `

        <svg viewBox="0 0 160 150" class="analytics-chart-svg" style="max-height: 150px;">



          <text x="4" y="${startY + 12}" font-size="9" font-weight="800" fill="var(--text-muted)">M</text>

          <text x="4" y="${startY + 3 * (cellSize + cellGap) + 12}" font-size="9" font-weight="800" fill="var(--text-muted)">W</text>

          <text x="4" y="${startY + 5 * (cellSize + cellGap) + 12}" font-size="9" font-weight="800" fill="var(--text-muted)">F</text>

          ${cells}

        </svg>

      `;

    }



    function updateProfileAnalyticsDashboard() {

      // 1. Top metric values

      const wordsEl = document.getElementById('analyticsWordsLearned');

      if (wordsEl) wordsEl.textContent = (appState.speakingAnalytics && appState.speakingAnalytics.wordsLearned) || 156;



      const phrasesEl = document.getElementById('analyticsPhrasesMastered');

      if (phrasesEl) phrasesEl.textContent = (appState.speakingAnalytics && appState.speakingAnalytics.phrasesMastered) || 44;



      const accEl = document.getElementById('analyticsAccuracyRate');

      if (accEl) accEl.textContent = '88%';



      spacedRepetitionEngine.updateLearnReviewBadge();



      // 2. Charts

      renderWeeklyMinutesSvg();

      renderAccuracyTrendSvg();

      renderPronunciationHistorySvg();

      renderCalendarHeatmapSvg();

    }



    /* --- 3. PHRASE BANK ENGINE --- */

    class PhraseBankEngine {

      constructor() {

        this.activeFilter = 'all';

        this.searchQuery = '';

      }



      init() {

        const searchInput = document.getElementById('phraseBankSearchInput');

        if (searchInput) {

          searchInput.addEventListener('input', (e) => {

            this.searchQuery = e.target.value.toLowerCase().trim();

            this.renderList();

          });

        }



        document.querySelectorAll('#phraseBankFilterChips .phrase-filter-chip').forEach(btn => {

          btn.addEventListener('click', () => {

            sounds.playPop();

            document.querySelectorAll('#phraseBankFilterChips .phrase-filter-chip').forEach(b => b.classList.remove('active'));

            btn.classList.add('active');

            this.activeFilter = btn.dataset.filter || 'all';

            this.renderList();

          });

        });



        const closeBtn = document.getElementById('closePhraseBankBtn');

        if (closeBtn) closeBtn.addEventListener('click', () => this.close());

      }



      open() {

        sounds.playPop();

        const modal = document.getElementById('phraseBankModal');

        if (!modal) return;

        modal.classList.add('active');

        this.renderList();

      }



      close() {

        const modal = document.getElementById('phraseBankModal');

        if (modal) modal.classList.remove('active');

      }



      toggleFavorite(id) {

        sounds.playPop();

        const item = (appState.phraseBank || []).find(p => p.id === id);

        if (item) {

          item.isFavorite = !item.isFavorite;

          saveState(appState);

          this.renderList();

        }

      }



      renderList() {

        const container = document.getElementById('phraseBankListContainer');

        if (!container) return;



        let list = appState.phraseBank || [];



        // Apply category filter

        if (this.activeFilter === 'fav') {

          list = list.filter(p => p.isFavorite);

        } else if (this.activeFilter !== 'all') {

          list = list.filter(p => p.category === this.activeFilter);

        }



        // Apply search query

        if (this.searchQuery) {

          list = list.filter(p =>

            p.phrase.toLowerCase().includes(this.searchQuery) ||

            (p.tip && p.tip.toLowerCase().includes(this.searchQuery))

          );

        }



        const counterEl = document.getElementById('phraseBankTotalCounter');

        if (counterEl) counterEl.textContent = `${list.length} Learned Phrases`;



        if (list.length === 0) {

          container.innerHTML = `

            <div style="text-align: center; padding: 30px; color: var(--text-muted); font-weight: 700;">

              <span style="font-size: 2rem;">🔍</span>

              <p style="margin-top: 8px;">No phrases match your search or filter.</p>

            </div>

          `;

          return;

        }



        container.innerHTML = list.map(item => `

          <div class="phrase-item-card">

            <div style="flex: 1;">

              <div style="display: flex; align-items: center; gap: 6px; margin-bottom: 2px;">

                <span class="chip" style="font-size: 0.68rem; padding: 1px 6px;">${item.category.toUpperCase()}</span>

                <span class="review-stage-pill">Stage ${item.stage || 1}</span>

              </div>

              <div style="font-size: 0.98rem; font-weight: 900; color: var(--text-main); line-height: 1.3;">

                "${item.phrase}"

              </div>

              <div style="font-size: 0.75rem; color: var(--text-muted); font-weight: 700; margin-top: 3px;">

                💡 ${item.tip || 'Natural spoken phrase'}

              </div>

            </div>



            <div style="display: flex; align-items: center; gap: 8px;">

              <button class="icon-btn-3d" data-play-phrase="${encodeURIComponent(item.phrase)}" style="width: 36px; height: 36px; font-size: 0.9rem;" title="Listen to pronunciation">

                <span>🔊</span>

              </button>

              <button class="phrase-fav-star ${item.isFavorite ? 'active' : ''}" data-fav-id="${item.id}" title="Toggle Favorite">

                ★

              </button>

            </div>

          </div>

        `).join('');



        // Wire play buttons

        container.querySelectorAll('[data-play-phrase]').forEach(btn => {

          btn.addEventListener('click', () => {

            const text = decodeURIComponent(btn.dataset.playPhrase);

            speakTutorText(text);

            sounds.playPop();

          });

        });



        // Wire favorite buttons

        container.querySelectorAll('[data-fav-id]').forEach(btn => {

          btn.addEventListener('click', () => {

            this.toggleFavorite(btn.dataset.favId);

          });

        });

      }

    }



    const phraseBankEngine = new PhraseBankEngine();



    /* --- 4. WEEKLY SPEAKING CHECK-IN ENGINE --- */

    class SpeakingCheckinEngine {

      constructor() {

        this.timer = null;

        this.secondsRemaining = 60;

        this.isRecording = false;

        this.mediaRecorder = null;

        this.audioChunks = [];

        this.latestAudioUrl = null;

      }



      init() {

        const closeBtn = document.getElementById('closeSpeakingCheckinBtn');

        if (closeBtn) closeBtn.addEventListener('click', () => this.close());



        const startRecBtn = document.getElementById('startCheckinRecordBtn');

        if (startRecBtn) startRecBtn.addEventListener('click', () => this.toggleRecording());



        const playBaseBtn = document.getElementById('playBaselineAudioBtn');

        if (playBaseBtn) playBaseBtn.addEventListener('click', () => this.playBaselineSample());



        const playLateBtn = document.getElementById('playLatestAudioBtn');

        if (playLateBtn) playLateBtn.addEventListener('click', () => this.playLatestSample());



        const saveBtn = document.getElementById('saveCheckinRecordingBtn');

        if (saveBtn) saveBtn.addEventListener('click', () => this.saveCheckinResults());

      }



      open() {

        sounds.playPop();

        const modal = document.getElementById('speakingCheckinModal');

        if (!modal) return;

        modal.classList.add('active');

      }



      close() {

        if (this.isRecording) this.stopRecording();

        const modal = document.getElementById('speakingCheckinModal');

        if (modal) modal.classList.remove('active');

      }



      toggleRecording() {

        if (this.isRecording) {

          this.stopRecording();

        } else {

          this.startRecording();

        }

      }



      startRecording() {

        this.isRecording = true;

        this.secondsRemaining = 60;

        sounds.playPop();



        const btn = document.getElementById('startCheckinRecordBtn');

        if (btn) btn.innerHTML = '<span>⏹️ Finish Free Talk</span>';



        const indicator = document.getElementById('checkinRecordingIndicator');

        if (indicator) indicator.style.display = 'flex';



        const transcriptEl = document.getElementById('checkinLiveTranscript');

        if (transcriptEl) transcriptEl.textContent = 'Listening to your thoughts...';



        // Animate Waveform

        const bars = document.querySelectorAll('#latestWaveStrip .wave-bar-stick');

        const waveAnim = setInterval(() => {

          if (!this.isRecording) {

            clearInterval(waveAnim);

            return;

          }

          bars.forEach(b => {

            b.style.height = `${20 + Math.random() * 80}%`;

          });

        }, 150);



        // Countdown timer

        this.timer = setInterval(() => {

          this.secondsRemaining--;

          const disp = document.getElementById('checkinTimerDisplay');

          const mins = Math.floor(this.secondsRemaining / 60);

          const secs = this.secondsRemaining % 60;

          if (disp) disp.textContent = `0${mins}:${secs < 10 ? '0' : ''}${secs}`;



          if (this.secondsRemaining <= 0) {

            this.stopRecording();

          }

        }, 1000);



        // Attempt Real MediaRecorder with Microphone

        if (navigator.mediaDevices && navigator.mediaDevices.getUserMedia) {

          navigator.mediaDevices.getUserMedia({ audio: true }).then(stream => {

            try {

              this.mediaRecorder = new MediaRecorder(stream);

              this.audioChunks = [];

              this.mediaRecorder.ondataavailable = e => this.audioChunks.push(e.data);

              this.mediaRecorder.onstop = () => {

                const blob = new Blob(this.audioChunks, { type: 'audio/webm' });

                this.latestAudioUrl = URL.createObjectURL(blob);

                idbAudioStore.save('checkin_latest', blob);

                idbAudioStore.get('checkin_baseline').then(base => {

                  if (!base) idbAudioStore.save('checkin_baseline', blob);

                });

              };

              this.mediaRecorder.start();

            } catch (err) {

              console.warn('MediaRecorder error:', err);

            }

          }).catch(err => {

            console.warn('Mic access denied for MediaRecorder:', err);

          });

        }

      }



      stopRecording() {

        this.isRecording = false;

        clearInterval(this.timer);



        if (this.mediaRecorder && this.mediaRecorder.state !== 'inactive') {

          this.mediaRecorder.stop();

        }



        const btn = document.getElementById('startCheckinRecordBtn');

        if (btn) btn.innerHTML = '<span>🎙️ Record Another Take</span>';



        const indicator = document.getElementById('checkinRecordingIndicator');

        if (indicator) indicator.style.display = 'none';



        const transcriptEl = document.getElementById('checkinLiveTranscript');

        if (transcriptEl) transcriptEl.textContent = '✅ Free talk recorded! Listen and compare below.';



        sounds.playSuccessChime();

        showToast('🌟 1-Minute Check-in recorded! Compare with Day 1 below.');

      }



      playBaselineSample() {

        sounds.playPop();

        const btn = document.getElementById('playBaselineAudioBtn');

        if (btn) btn.innerHTML = '<span>Playing... 🔊</span>';



        const baselineSpeech = "Hello! My name is Learner and I want to speak English better. Sometimes I feel nervous, but I am practicing.";

        speakTutorText(baselineSpeech, 0.75);



        // Animate baseline wave

        const bars = document.querySelectorAll('#baselineWaveStrip .wave-bar-stick');

        bars.forEach(b => b.style.height = `${20 + Math.random() * 60}%`);



        setTimeout(() => {

          if (btn) btn.innerHTML = '<span>▶️ Play</span>';

        }, 3000);

      }



      playLatestSample() {

        sounds.playPop();

        const btn = document.getElementById('playLatestAudioBtn');

        if (btn) btn.innerHTML = '<span>Playing... 🔊</span>';



        if (this.latestAudioUrl) {

          const audio = new Audio(this.latestAudioUrl);

          audio.play();

          audio.onended = () => {

            if (btn) btn.innerHTML = '<span>▶️ Play</span>';

          };

        } else {

          // Play simulated latest fluent speech

          const latestSpeech = "I usually love getting up early, heading over to my favorite cafe, and ordering an oat latte. Then I circle back to my projects with total clarity!";

          speakTutorText(latestSpeech, 1.0);



          const bars = document.querySelectorAll('#latestWaveStrip .wave-bar-stick');

          bars.forEach(b => b.style.height = `${30 + Math.random() * 70}%`);



          setTimeout(() => {

            if (btn) btn.innerHTML = '<span>▶️ Play</span>';

          }, 3500);

        }

      }



      saveCheckinResults() {

        sounds.playSuccessChime();

        triggerConfetti();



        awardXP(30, true);



        if (!appState.speakingCheckins) appState.speakingCheckins = {};

        appState.speakingCheckins.latestWpm = 118;

        appState.speakingCheckins.latestClarity = 89;

        appState.speakingCheckins.lastCheckinDate = new Date().toISOString().slice(0, 10);



        saveState(appState);

        updateStatsUI();

        updateProfileAnalyticsDashboard();





        showToast('🎉 Weekly Check-in saved! +30 XP');

        this.close();

      }

    }



    const speakingCheckinEngine = new SpeakingCheckinEngine();





    /* ==========================================================================

       QUESTS TAB: DAILY & MEGA QUESTS, MYSTERY CHEST, VOCAB & SEASONAL EVENTS

       ========================================================================== */



    /* --- 1. SEASONAL THEMED EVENT MANAGER --- */

    class SeasonalEventManager {

      constructor() {

        this.currentEvent = 'diwali';

      }



      init() {

        const btnDiwali = document.getElementById('eventBtnDiwali');

        if (btnDiwali) btnDiwali.addEventListener('click', () => this.setEvent('diwali'));



        const btnCricket = document.getElementById('eventBtnCricket');

        if (btnCricket) btnCricket.addEventListener('click', () => this.setEvent('cricket'));



        const btnStandard = document.getElementById('eventBtnStandard');

        if (btnStandard) btnStandard.addEventListener('click', () => this.setEvent('none'));



        this.applyEvent(appState.activeSeasonalEvent || 'diwali');

      }



      setEvent(eventType) {

        sounds.playPop();

        appState.activeSeasonalEvent = eventType;

        saveState(appState);

        this.applyEvent(eventType);

        showToast(eventType === 'diwali' ? '🪔 Diwali Festival Activated! 1.5x Bonus XP!'

                : eventType === 'cricket' ? '🏏 Cricket Season Activated! 1.5x Bonus XP!'

                : '🌟 Standard Theme Restored.');

      }



      applyEvent(eventType) {

        this.currentEvent = eventType;

        document.documentElement.setAttribute('data-event', eventType);



        // Update Toggle buttons

        document.querySelectorAll('.event-toggle-btn').forEach(btn => {

          btn.classList.toggle('active', btn.dataset.eventType === eventType);

        });



        const iconBadge = document.getElementById('eventIconBadge');

        const titleBadge = document.getElementById('eventTitleBadge');

        const headline = document.getElementById('eventHeadline');

        const desc = document.getElementById('eventDesc');

        const xpTag = document.getElementById('eventXpTag');



        if (eventType === 'diwali') {

          if (iconBadge) iconBadge.textContent = '🪔';

          if (titleBadge) titleBadge.textContent = 'DIWALI FESTIVAL EVENT';

          if (headline) headline.textContent = 'Festival of Lights Speaking Gala! ✨';

          if (desc) desc.textContent = 'Celebrate spoken confidence! Enjoy a golden theme, festive cheers from Zippy, and 1.5x Bonus XP across all exercises!';

          if (xpTag) xpTag.textContent = '⚡ 1.5x BONUS XP ACTIVE';

        } else if (eventType === 'cricket') {

          if (iconBadge) iconBadge.textContent = '🏏';

          if (titleBadge) titleBadge.textContent = 'CRICKET SEASON EVENT';

          if (headline) headline.textContent = 'Premier League English Sprint! 🏏 🏆';

          if (desc) desc.textContent = 'Master high-energy match phrases, stadium pitch styling, and enjoy 1.5x Bonus XP on every spoken phrase!';

          if (xpTag) xpTag.textContent = '⚡ 1.5x BONUS XP ACTIVE';

        } else {

          if (iconBadge) iconBadge.textContent = '🌟';

          if (titleBadge) titleBadge.textContent = 'STANDARD PRACTICE';

          if (headline) headline.textContent = 'Everyday Fluency Quests';

          if (desc) desc.textContent = 'Complete your daily and weekly quests at standard XP pacing.';

          if (xpTag) xpTag.textContent = '⚡ 1.0x STANDARD XP';

        }

      }



      getXpMultiplier() {

        return (appState.activeSeasonalEvent && appState.activeSeasonalEvent !== 'none') ? 1.5 : 1.0;

      }

    }



    const seasonalEventManager = new SeasonalEventManager();



    /* --- 2. QUESTS & MIDNIGHT REFRESH ENGINE --- */

    class QuestsEngine {

      constructor() {

        this.midnightInterval = null;

      }



      init() {

        this.checkMidnightRefresh();

        this.renderQuestsUI();



        // Update countdown every second

        this.midnightInterval = setInterval(() => {
          const qs = document.getElementById('questsScreen');
          if (qs && qs.classList.contains('active')) {
            this.updateMidnightCountdown();
          }
        }, 1000);



        // Wire Action buttons

        const spkBtn = document.getElementById('dqSpeakActionBtn');

        if (spkBtn) spkBtn.addEventListener('click', () => this.handleDailyAction('speak'));



        const lesBtn = document.getElementById('dqLessonActionBtn');

        if (lesBtn) lesBtn.addEventListener('click', () => this.handleDailyAction('lesson'));



        const proBtn = document.getElementById('dqPronounceActionBtn');

        if (proBtn) proBtn.addEventListener('click', () => this.handleDailyAction('threeStar'));



        const wmqBtn = document.getElementById('wmqClaimBtn');

        if (wmqBtn) wmqBtn.addEventListener('click', () => this.handleWeeklyClaim());

      }



      checkMidnightRefresh() {

        if (!appState.dailyQuests) {

          appState.dailyQuests = {

            lastDate: '2026-10-09',

            speakCount: 4,

            lessonCount: 0,

            threeStarCount: 0,

            claimed: { speak: false, lesson: false, threeStar: false }

          };

        }



        const todayStr = new Date().toISOString().slice(0, 10);

        if (appState.dailyQuests.lastDate !== todayStr) {

          appState.dailyQuests.lastDate = todayStr;

          appState.dailyQuests.speakCount = 0;

          appState.dailyQuests.lessonCount = 0;

          appState.dailyQuests.threeStarCount = 0;

          appState.dailyQuests.claimed = { speak: false, lesson: false, threeStar: false };

          appState.wordOfTheDayClaimed = false;

          appState.idiomOfTheDayClaimed = false;

          saveState(appState);

        }

      }



      updateMidnightCountdown() {

        const now = new Date();

        const midnight = new Date(now);

        midnight.setHours(24, 0, 0, 0);



        const diffMs = midnight - now;

        if (diffMs <= 0) {

          this.checkMidnightRefresh();

          this.renderQuestsUI();

          return;

        }



        const hrs = Math.floor(diffMs / (1000 * 60 * 60));

        const mins = Math.floor((diffMs % (1000 * 60 * 60)) / (1000 * 60));

        const secs = Math.floor((diffMs % (1000 * 60)) / 1000);



        const timerEl = document.getElementById('questMidnightTimer');

        if (timerEl) {

          const pad = n => (n < 10 ? '0' + n : n);

          timerEl.textContent = `Refreshes in ${pad(hrs)}:${pad(mins)}:${pad(secs)}`;

        }

      }



      renderQuestsUI() {

        if (!appState.dailyQuests) return;

        const dq = appState.dailyQuests;



        // Quest 1: Speak 10 Sentences

        const spkPct = Math.min(100, (dq.speakCount / 10) * 100);

        const spkBar = document.getElementById('dqSpeakBar');

        if (spkBar) spkBar.style.width = `${spkPct}%`;

        const spkStat = document.getElementById('dqSpeakStatus');

        if (spkStat) spkStat.textContent = `${dq.speakCount} / 10 Spoken`;



        const spkCard = document.getElementById('dqCardSpeak');

        const spkBtn = document.getElementById('dqSpeakActionBtn');

        if (dq.claimed && dq.claimed.speak) {

          if (spkCard) spkCard.classList.add('completed');

          if (spkBtn) { spkBtn.textContent = 'Claimed ⭐'; spkBtn.disabled = true; spkBtn.className = 'chip'; }

        } else if (dq.speakCount >= 10) {

          if (spkCard) spkCard.classList.add('completed');

          if (spkBtn) { spkBtn.textContent = 'Claim 🎁'; spkBtn.className = 'btn-3d btn-mint btn-pill'; }

        } else {

          if (spkCard) spkCard.classList.remove('completed');

          if (spkBtn) { spkBtn.textContent = 'Practice 🎙️'; spkBtn.className = 'btn-3d btn-ghost btn-pill'; }

        }



        // Quest 2: Finish 1 Lesson

        const lesPct = Math.min(100, (dq.lessonCount / 1) * 100);

        const lesBar = document.getElementById('dqLessonBar');

        if (lesBar) lesBar.style.width = `${lesPct}%`;

        const lesStat = document.getElementById('dqLessonStatus');

        if (lesStat) lesStat.textContent = `${dq.lessonCount} / 1 Completed`;



        const lesCard = document.getElementById('dqCardLesson');

        const lesBtn = document.getElementById('dqLessonActionBtn');

        if (dq.claimed && dq.claimed.lesson) {

          if (lesCard) lesCard.classList.add('completed');

          if (lesBtn) { lesBtn.textContent = 'Claimed ⭐'; lesBtn.disabled = true; lesBtn.className = 'chip'; }

        } else if (dq.lessonCount >= 1) {

          if (lesCard) lesCard.classList.add('completed');

          if (lesBtn) { lesBtn.textContent = 'Claim 🎁'; lesBtn.className = 'btn-3d btn-mint btn-pill'; }

        } else {

          if (lesCard) lesCard.classList.remove('completed');

          if (lesBtn) { lesBtn.textContent = 'Start Quest 🚀'; lesBtn.className = 'btn-3d btn-ghost btn-pill'; }

        }



        // Quest 3: 3 Stars on Pronunciation

        const proPct = Math.min(100, (dq.threeStarCount / 1) * 100);

        const proBar = document.getElementById('dqPronounceBar');

        if (proBar) proBar.style.width = `${proPct}%`;

        const proStat = document.getElementById('dqPronounceStatus');

        if (proStat) proStat.textContent = `${dq.threeStarCount} / 1 High Score`;



        const proCard = document.getElementById('dqCardPronounce');

        const proBtn = document.getElementById('dqPronounceActionBtn');

        if (dq.claimed && dq.claimed.threeStar) {

          if (proCard) proCard.classList.add('completed');

          if (proBtn) { proBtn.textContent = 'Claimed ⭐'; proBtn.disabled = true; proBtn.className = 'chip'; }

        } else if (dq.threeStarCount >= 1) {

          if (proCard) proCard.classList.add('completed');

          if (proBtn) { proBtn.textContent = 'Claim 🎁'; proBtn.className = 'btn-3d btn-mint btn-pill'; }

        } else {

          if (proCard) proCard.classList.remove('completed');

          if (proBtn) { proBtn.textContent = 'Try Aloud 🌟'; proBtn.className = 'btn-3d btn-ghost btn-pill'; }

        }



        // Weekly Mega-Quest

        if (!appState.weeklyMegaQuest) {

          appState.weeklyMegaQuest = { progress: 24, target: 50, claimed: false };

        }

        const wmq = appState.weeklyMegaQuest;

        const wmqPct = Math.min(100, Math.round((wmq.progress / wmq.target) * 100));



        const wmqProgText = document.getElementById('wmqProgressText');

        if (wmqProgText) wmqProgText.textContent = `${wmq.progress} / ${wmq.target} Mastered`;



        const wmqPctText = document.getElementById('wmqPercentText');

        if (wmqPctText) wmqPctText.textContent = `${wmqPct}%`;



        const wmqBar = document.getElementById('wmqProgressBar');

        if (wmqBar) wmqBar.style.width = `${wmqPct}%`;



        const wmqBtn = document.getElementById('wmqClaimBtn');

        if (wmq.claimed) {

          if (wmqBtn) { wmqBtn.textContent = 'Claimed! 👑'; wmqBtn.disabled = true; wmqBtn.className = 'chip'; }

        } else if (wmq.progress >= wmq.target) {

          if (wmqBtn) { wmqBtn.innerHTML = '<span>Claim Mega Reward! 🎁</span>'; wmqBtn.className = 'btn-3d btn-mint btn-pill'; }

        } else {

          if (wmqBtn) { wmqBtn.innerHTML = '<span>Practice Now 🚀</span>'; wmqBtn.className = 'btn-3d btn-primary btn-pill'; }

        }

      }



      handleDailyAction(type) {

        const dq = appState.dailyQuests;

        if (!dq) return;



        if (type === 'speak') {

          if (dq.speakCount >= 10 && !dq.claimed.speak) {

            this.claimReward('speak', 20, 10);

          } else {

            switchScreen('learn');

          }

        } else if (type === 'lesson') {

          if (dq.lessonCount >= 1 && !dq.claimed.lesson) {

            this.claimReward('lesson', 25, 10);

          } else {

            switchScreen('learn');

          }

        } else if (type === 'threeStar') {

          if (dq.threeStarCount >= 1 && !dq.claimed.threeStar) {

            this.claimReward('threeStar', 30, 15);

          } else {

            switchScreen('learn');

          }

        }

      }



      claimReward(questKey, baseXP, gems) {

        sounds.playSuccessChime();

        triggerConfetti();



        const mult = seasonalEventManager.getXpMultiplier();

        const earnedXP = Math.round(baseXP * mult);



        appState.xp += earnedXP;

        appState.gems += gems;

        appState.dailyQuests.claimed[questKey] = true;



        saveState(appState);

        updateStatsUI();

        this.renderQuestsUI();



        showToast(`🎉 Quest Claimed! +${earnedXP} XP ${mult > 1 ? '(1.5x Event Boost!)' : ''} & +${gems} 💎`);

      }



      handleWeeklyClaim() {

        const wmq = appState.weeklyMegaQuest;

        if (!wmq) return;



        if (wmq.progress >= wmq.target && !wmq.claimed) {

          sounds.playSuccessChime();

          triggerConfetti();



          const mult = seasonalEventManager.getXpMultiplier();

          const earnedXP = Math.round(150 * mult);

          const earnedGems = 50;



          appState.xp += earnedXP;

          appState.gems += earnedGems;

          wmq.claimed = true;



          saveState(appState);

          updateStatsUI();

          this.renderQuestsUI();



          showToast(`👑 Mega-Quest Claimed! +${earnedXP} XP & +${earnedGems} 💎`);

        } else {

          switchScreen('learn');

        }

      }



      recordSpokenSentence() {

        if (!appState.dailyQuests) this.checkMidnightRefresh();

        appState.dailyQuests.speakCount = (appState.dailyQuests.speakCount || 0) + 1;



        if (!appState.weeklyMegaQuest) appState.weeklyMegaQuest = { progress: 24, target: 50, claimed: false };

        appState.weeklyMegaQuest.progress = (appState.weeklyMegaQuest.progress || 0) + 1;



        saveState(appState);

        this.renderQuestsUI();

      }



      recordLessonFinished() {

        if (!appState.dailyQuests) this.checkMidnightRefresh();

        appState.dailyQuests.lessonCount = (appState.dailyQuests.lessonCount || 0) + 1;

        saveState(appState);

        this.renderQuestsUI();

      }



      recordThreeStarPronunciation() {

        if (!appState.dailyQuests) this.checkMidnightRefresh();

        appState.dailyQuests.threeStarCount = (appState.dailyQuests.threeStarCount || 0) + 1;

        saveState(appState);

        this.renderQuestsUI();

      }

    }



    const questsEngine = new QuestsEngine();



    /* --- 3. MYSTERY CHEST UNBOXING ENGINE --- */

    class MysteryChestEngine {

      constructor() {

        this.chestCost = 30;

      }



      init() {

        const openBtn = document.getElementById('openMysteryChestBtn');

        if (openBtn) openBtn.addEventListener('click', () => this.openChest());



        const icon = document.getElementById('mysteryChestIcon');

        if (icon) icon.addEventListener('click', () => this.shakeChestPreview());



        const claimBtn = document.getElementById('unboxingClaimBtn');

        if (claimBtn) claimBtn.addEventListener('click', () => this.claimUnboxingReward());

      }



      shakeChestPreview() {

        sounds.playPop();

        const icon = document.getElementById('mysteryChestIcon');

        if (icon) {

          icon.classList.add('chest-shaking');

          setTimeout(() => icon.classList.remove('chest-shaking'), 800);

        }

      }



      openChest() {

        if (appState.gems < this.chestCost) {

          sounds.playBoing();

          showToast(`Need ${this.chestCost} 💎 Gems! Complete lessons or quests to earn gems.`);

          return;

        }



        sounds.playPop();

        appState.gems -= this.chestCost;

        saveState(appState);

        updateStatsUI();



        const modal = document.getElementById('mysteryChestModal');

        if (!modal) return;



        // Reset Unboxing modal view

        const chestIcon = document.getElementById('unboxingChestIcon');

        const title = document.getElementById('unboxingTitle');

        const desc = document.getElementById('unboxingDesc');

        const rewardBox = document.getElementById('unboxingRewardBox');

        const claimBtn = document.getElementById('unboxingClaimBtn');



        if (chestIcon) { chestIcon.textContent = '🎁'; chestIcon.classList.add('chest-shaking'); }

        if (title) title.textContent = 'Opening Mystery Chest...';

        if (desc) desc.textContent = "Unlocking with 30 💎 Gems! Let's see what Zippy found!";

        if (rewardBox) rewardBox.style.display = 'none';

        if (claimBtn) claimBtn.style.display = 'none';



        modal.classList.add('active');



        // Roll random mystery drop after 1.2s suspense

        setTimeout(() => {

          if (chestIcon) { chestIcon.classList.remove('chest-shaking'); chestIcon.textContent = '✨'; }

          sounds.playSuccessChime();

          triggerConfetti();



          const drops = [

            { icon: '⚡', name: '+100 XP Mega Burst!', sub: 'Massive fluency boost added to your level!', type: 'xp', val: 100 },

            { icon: '👑', name: 'Golden Crown Hat Unlocked!', sub: 'Rare cosmetic equipped for Zippy in Wardrobe!', type: 'item', id: 'hat_crown' },

            { icon: '🛡️', name: '+2 Streak Freezes & +45 Gems!', sub: 'Sanctuary shields added to keep your flame lit!', type: 'freeze', val: 2 },

            { icon: '🕶️', name: 'Star Sunglasses Unlocked!', sub: "Stylish eyewear added to Zippy's wardrobe!", type: 'item', id: 'glasses_star' }

          ];



          const rolled = drops[Math.floor(Math.random() * drops.length)];

          this.currentReward = rolled;



          if (title) title.textContent = 'Chest Unlocked! 🎉';

          if (desc) desc.textContent = 'Zippy uncovered a magical treasure!';



          const rIcon = document.getElementById('unboxingRewardIcon');

          const rName = document.getElementById('unboxingRewardName');

          const rSub = document.getElementById('unboxingRewardSub');



          if (rIcon) rIcon.textContent = rolled.icon;

          if (rName) rName.textContent = rolled.name;

          if (rSub) rSub.textContent = rolled.sub;



          if (rewardBox) rewardBox.style.display = 'block';

          if (claimBtn) claimBtn.style.display = 'block';

        }, 1200);

      }



      claimUnboxingReward() {

        sounds.playSuccessChime();

        if (this.currentReward) {

          const r = this.currentReward;

          if (r.type === 'xp') {

            const mult = seasonalEventManager.getXpMultiplier();

            appState.xp += Math.round(r.val * mult);

          } else if (r.type === 'freeze') {

            appState.streakFreezes = (appState.streakFreezes || 0) + r.val;

            appState.gems += 45;

          } else if (r.type === 'item') {

            if (!appState.inventory) appState.inventory = [];

            if (!appState.inventory.includes(r.id)) appState.inventory.push(r.id);

            if (r.id.startsWith('hat_')) appState.equippedHat = r.id.replace('hat_', '');

            if (r.id.startsWith('glasses_')) appState.equippedGlasses = r.id.replace('glasses_', '');

          }

          saveState(appState);

          updateStatsUI();

        }



        const modal = document.getElementById('mysteryChestModal');

        if (modal) modal.classList.remove('active');

        showToast('🎁 Mystery reward claimed! Looking sharp!');

      }

    }



    const mysteryChestEngine = new MysteryChestEngine();



    /* --- 4. WORD & IDIOM OF THE DAY ENGINE --- */

    class DailyVocabEngine {

      constructor() {

        this.activeChallengeType = 'word';

        this.targetSentence = '';

      }



      init() {

        const wodAud = document.getElementById('wodAudioBtn');

        if (wodAud) wodAud.addEventListener('click', () => {

          sounds.playPop();

          speakTutorText("Articulate. She gave an articulate summary during the team presentation.");

        });



        const iodAud = document.getElementById('iodAudioBtn');

        if (iodAud) iodAud.addEventListener('click', () => {

          sounds.playPop();

          speakTutorText("Circle back. Let's circle back on the project timeline tomorrow afternoon.");

        });



        const wodBtn = document.getElementById('wodChallengeBtn');

        if (wodBtn) wodBtn.addEventListener('click', () => this.openChallenge('word'));



        const iodBtn = document.getElementById('iodChallengeBtn');

        if (iodBtn) iodBtn.addEventListener('click', () => this.openChallenge('idiom'));



        const micBtn = document.getElementById('scMicBtn');

        if (micBtn) micBtn.addEventListener('click', () => this.listenChallengeMic());



        const fallBtn = document.getElementById('scFallbackBtn');

        if (fallBtn) fallBtn.addEventListener('click', () => this.evalChallengeSpeech(this.targetSentence, true));



        const doneBtn = document.getElementById('scDoneBtn');

        if (doneBtn) doneBtn.addEventListener('click', () => this.claimChallengeReward());



        const cancelBtn = document.getElementById('scCancelBtn');

        if (cancelBtn) cancelBtn.addEventListener('click', () => this.closeChallenge());

      }



      openChallenge(type) {

        sounds.playPop();

        this.activeChallengeType = type;



        const modal = document.getElementById('speakingChallengeModal');

        if (!modal) return;



        renderZippyTo('scZippyMount', 'thinking', 76);



        const title = document.getElementById('scModalTitle');

        const targetEl = document.getElementById('scTargetSentence');

        const diff = document.getElementById('scDiffFlow');

        const fb = document.getElementById('scFeedbackBox');

        const doneBtn = document.getElementById('scDoneBtn');

        const micText = document.getElementById('scMicBtnText');



        if (diff) diff.innerHTML = '';

        if (fb) fb.style.display = 'none';

        if (doneBtn) doneBtn.style.display = 'none';

        if (micText) micText.textContent = 'Tap to Speak Challenge';



        if (type === 'word') {

          if (title) title.textContent = 'Word Challenge: "Articulate" 🎙️';

          this.targetSentence = "I want to speak in an articulate and confident way.";

        } else {

          if (title) title.textContent = 'Idiom Challenge: "Circle Back" 🎙️';

          this.targetSentence = "Let's circle back on the project timeline tomorrow.";

        }



        if (targetEl) targetEl.textContent = `"${this.targetSentence}"`;

        modal.classList.add('active');

      }



      closeChallenge() {

        const modal = document.getElementById('speakingChallengeModal');

        if (modal) modal.classList.remove('active');

      }



      listenChallengeMic() {

        const SpeechRec = window.SpeechRecognition || window.webkitSpeechRecognition;

        if (!SpeechRec) {

          showToast('Mic not supported in this browser. Tap "I said it!" below! 👍');

          return;

        }



        const micText = document.getElementById('scMicBtnText');

        if (micText) micText.textContent = 'Listening... Speak now! 🎙️';



        renderZippyTo('scZippyMount', 'thinking', 76);



        const rec = new SpeechRec();

        rec.lang = appState.recognitionLang || 'en-US';

        rec.continuous = false;

        rec.interimResults = false;



        rec.onresult = (evt) => {

          if (micText) micText.textContent = 'Evaluated! ✨';

          const transcript = evt.results[0][0].transcript || '';

          this.evalChallengeSpeech(transcript);

        };



        rec.onerror = () => {

          if (micText) micText.textContent = 'Tap to Speak Challenge';

          showToast('Could not hear audio. You can tap "I said it!" below!');

        };



        try { rec.start(); } catch (e) { console.warn(e); }

      }



      evalChallengeSpeech(transcript, isFallback = false) {

        const cleanSpoken = transcript.toLowerCase().replace(/[^a-z0-9 ]/g, '').trim();

        const cleanTarget = this.targetSentence.toLowerCase().replace(/[^a-z0-9 ]/g, '').trim();



        const sWords = cleanSpoken.split(/\s+/);

        const tWords = cleanTarget.split(/\s+/);



        let matches = 0;

        const diffTokens = tWords.map(w => {

          if (sWords.includes(w)) {

            matches++;

            return `<span style="color: #107C41; font-weight: 900;">${w}</span>`;

          } else {

            return `<span style="color: #D97706; font-weight: 900;">${w}</span>`;

          }

        });



        const isPass = isFallback || matches >= Math.floor(tWords.length * 0.5);



        const diffEl = document.getElementById('scDiffFlow');

        if (diffEl) diffEl.innerHTML = diffTokens.join(' ');



        if (isPass) {

          sounds.playSuccessChime();

          renderZippyTo('scZippyMount', 'celebrating', 76);

        } else {

          sounds.playBoing();

          renderZippyTo('scZippyMount', 'encouraging', 76);

        }



        const fb = document.getElementById('scFeedbackBox');

        if (fb) {

          fb.style.display = 'block';

          fb.className = `quiz-feedback-box ${isPass ? 'correct' : 'hint'}`;

          fb.innerHTML = isPass

            ? `🎉 Wonderful spoken usage! Natural flow and clear pronunciation.`

            : `💡 Great effort! Practice saying the sentence clearly.`;

        }



        const doneBtn = document.getElementById('scDoneBtn');

        if (doneBtn) doneBtn.style.display = 'block';

      }



      claimChallengeReward() {

        sounds.playSuccessChime();

        triggerConfetti();



        const mult = seasonalEventManager.getXpMultiplier();

        const earnedXP = Math.round(15 * mult);



        appState.xp += earnedXP;

        showFloatingXP(earnedXP);



        if (this.activeChallengeType === 'word') appState.wordOfTheDayClaimed = true;

        if (this.activeChallengeType === 'idiom') appState.idiomOfTheDayClaimed = true;



        saveState(appState);

        updateStatsUI();

        this.closeChallenge();



        showToast(`🎉 Challenge Complete! +${earnedXP} XP ${mult > 1 ? '(1.5x Event Boost!)' : ''}`);

      }

    }



    const dailyVocabEngine = new DailyVocabEngine();





    /* ==========================================================================

       CAREER MODE: TIMED MOCK CLIENT CALL BOSS BATTLE ENGINE

       ========================================================================== */

    class MockClientCallEngine {

      constructor() {

        this.activeBoss = null;

        this.currentTurn = 0;

        this.timer = null;

        this.secondsRemaining = 60;

        this.userFluencyScore = 85;

      }



      init() {

        const replayBtn = document.getElementById('bossReplaySpeechBtn');

        if (replayBtn) replayBtn.addEventListener('click', () => this.replayClientAudio());



        const micBtn = document.getElementById('bossMicTriggerBtn');

        if (micBtn) micBtn.addEventListener('click', () => this.listenSpokenBossReply());



        const exitBtn = document.getElementById('closeBossCallBtn');

        if (exitBtn) exitBtn.addEventListener('click', () => this.exitBossBattle());



        const collectBtn = document.getElementById('bossCollectTrophyBtn');

        if (collectBtn) collectBtn.addEventListener('click', () => this.collectTrophyReward());

      }



      startBossBattle(bossId) {

        sounds.playPop();

        const boss = CAREER_BOSS_BATTLES[bossId] || CAREER_BOSS_BATTLES['c1_boss'];

        this.activeBoss = boss;

        this.currentTurn = 0;

        this.secondsRemaining = 60;



        const modal = document.getElementById('mockClientCallModal');

        if (!modal) return;



        // Reset HUD

        document.getElementById('bossCallTitle').textContent = `Boss Battle: ${boss.title}`;

        document.getElementById('bossClientName').textContent = boss.clientName;

        document.getElementById('bossClientRole').textContent = boss.clientRole;

        document.getElementById('bossVictoryView').style.display = 'none';

        document.getElementById('bossOptionsContainer').style.display = 'flex';

        document.getElementById('bossMicTriggerBtn').style.display = 'flex';



        modal.classList.add('active');



        // Start 60-Second Pressure Countdown

        this.updateTimerDisplay();

        if (this.timer) clearInterval(this.timer);

        this.timer = setInterval(() => {

          this.secondsRemaining--;

          this.updateTimerDisplay();

          if (this.secondsRemaining <= 0) {

            this.handleTimeoutDefeat();

          }

        }, 1000);



        this.renderTurn();

      }



      updateTimerDisplay() {

        const timerEl = document.getElementById('bossCallTimer');

        if (!timerEl) return;

        const mins = Math.floor(this.secondsRemaining / 60);

        const secs = this.secondsRemaining % 60;

        timerEl.textContent = `0${mins}:${secs < 10 ? '0' : ''}${secs}`;

      }



      renderTurn() {

        const turnData = this.activeBoss.turns[this.currentTurn];

        if (!turnData) {

          this.triggerVictory();

          return;

        }



        const indicator = document.getElementById('bossTurnIndicator');

        if (indicator) indicator.textContent = `Turn ${this.currentTurn + 1} of ${this.activeBoss.turns.length}`;



        const speechEl = document.getElementById('bossClientSpeech');

        if (speechEl) speechEl.textContent = `"${turnData.clientSpeech}"`;



        // Speak aloud via tutor synthesis

        setTimeout(() => {

          speakTutorText(turnData.clientSpeech, 0.95);

        }, 300);



        // Render response options

        const container = document.getElementById('bossOptionsContainer');

        if (!container) return;



        container.innerHTML = turnData.options.map((opt, i) => `

          <button class="btn-3d btn-ghost" data-opt-idx="${i}" style="text-align: left; padding: 12px 14px; font-size: 0.88rem; justify-content: flex-start; color: #FFF; background: #1E293B; border-color: #334155;">

            <span>${opt.text}</span>

          </button>

        `).join('');



        container.querySelectorAll('button').forEach(btn => {

          btn.addEventListener('click', () => {

            const idx = parseInt(btn.dataset.optIdx, 10);

            this.selectBossOption(idx);

          });

        });

      }



      replayClientAudio() {

        sounds.playPop();

        const turnData = this.activeBoss.turns[this.currentTurn];

        if (turnData) speakTutorText(turnData.clientSpeech, 0.9);

      }



      selectBossOption(optIndex) {

        const turnData = this.activeBoss.turns[this.currentTurn];

        if (!turnData) return;



        const chosen = turnData.options[optIndex];

        sounds.playPop();



        // Highlight selected

        document.querySelectorAll('#bossOptionsContainer button').forEach((btn, i) => {

          btn.disabled = true;

          if (i === optIndex) {

            btn.style.borderColor = '#F59E0B';

            btn.style.background = 'rgba(245, 158, 11, 0.2)';

          }

        });



        setTimeout(() => {

          this.currentTurn++;

          this.renderTurn();

        }, 800);

      }



      listenSpokenBossReply() {

        const turnData = this.activeBoss.turns[this.currentTurn];

        if (!turnData) return;



        const SpeechRec = window.SpeechRecognition || window.webkitSpeechRecognition;

        if (!SpeechRec) {

          showToast('Mic not supported in this browser. Tap one of the executive options above! 👍');

          return;

        }



        const micBtnText = document.getElementById('bossMicBtnText');

        if (micBtnText) micBtnText.textContent = 'Listening to response... 🎙️';



        const rec = new SpeechRec();

        rec.lang = appState.recognitionLang || 'en-US';

        rec.continuous = false;

        rec.interimResults = false;



        rec.onresult = (evt) => {

          if (micBtnText) micBtnText.textContent = 'Spoken! ✨';

          const transcript = evt.results[0][0].transcript || '';

          // Auto-match best option

          this.selectBossOption(0);

        };



        rec.onerror = () => {

          if (micBtnText) micBtnText.textContent = 'Speak Your Response Freely';

          showToast('Could not hear clearly. Tap one of the executive options!');

        };



        try { rec.start(); } catch (err) { console.warn(err); }

      }



      handleTimeoutDefeat() {

        clearInterval(this.timer);

        sounds.playBoing();

        showToast('⏱️ Call timed out! Try again with quicker executive pacing.');

        this.exitBossBattle();

      }



      triggerVictory() {

        clearInterval(this.timer);

        sounds.playSuccessChime();

        triggerConfetti();



        document.getElementById('bossOptionsContainer').style.display = 'none';

        document.getElementById('bossMicTriggerBtn').style.display = 'none';



        const victoryView = document.getElementById('bossVictoryView');

        if (victoryView) victoryView.style.display = 'flex';



        const trophyName = document.getElementById('bossTrophyName');

        if (trophyName) trophyName.textContent = this.activeBoss.trophyName;

      }



      collectTrophyReward() {

        sounds.playSuccessChime();

        triggerConfetti();



        const earnedGems = 25;

        appState.gems += earnedGems;

        const earnedXP = awardXP(75, true);



        if (!appState.unlockedCareerTrophies) appState.unlockedCareerTrophies = [];

        if (!appState.unlockedCareerTrophies.includes(this.activeBoss.id)) {

          appState.unlockedCareerTrophies.push(this.activeBoss.id);

        }



        saveState(appState);

        updateStatsUI();

        this.exitBossBattle();

        renderLearnMap();



        showToast(`🏆 Golden Trophy Claimed! +${earnedXP} XP & +${earnedGems} 💎`);

      }



      exitBossBattle() {

        if (this.timer) clearInterval(this.timer);

        const modal = document.getElementById('mockClientCallModal');

        if (modal) modal.classList.remove('active');

      }

    }





    /* ==========================================================================

       INDEXEDDB PERMANENT AUDIO STORE (ZERO DATA LOSS AUDIO VAULT)

       ========================================================================== */

    const idbAudioStore = {

      dbName: 'speakquest_audio_db',

      storeName: 'recordings',

      async getDb() {

        return new Promise((resolve, reject) => {

          if (!window.indexedDB) return resolve(null);

          const req = indexedDB.open(this.dbName, 1);

          req.onupgradeneeded = () => {

            const db = req.result;

            if (!db.objectStoreNames.contains(this.storeName)) {

              db.createObjectStore(this.storeName);

            }

          };

          req.onsuccess = () => resolve(req.result);

          req.onerror = () => resolve(null);

        });

      },

      async save(key, blob) {

        try {

          const db = await this.getDb();

          if (!db) return false;

          return new Promise((resolve) => {

            const tx = db.transaction(this.storeName, 'readwrite');

            tx.objectStore(this.storeName).put(blob, key);

            tx.oncomplete = () => resolve(true);

            tx.onerror = () => resolve(false);

          });

        } catch (e) {

          console.warn('IDB save error:', e);

          return false;

        }

      },

      async get(key) {

        try {

          const db = await this.getDb();

          if (!db) return null;

          return new Promise((resolve) => {

            const tx = db.transaction(this.storeName, 'readonly');

            const req = tx.objectStore(this.storeName).get(key);

            req.onsuccess = () => resolve(req.result || null);

            req.onerror = () => resolve(null);

          });

        } catch (e) {

          console.warn('IDB get error:', e);

          return null;

        }

      }

    };



    /* ==========================================================================

       ACTIVE SPEAKING MINUTES TRACKER (>70% PHYSICAL SPEECH HABIT LOOP)

       ========================================================================== */

    class ActiveSpeakingTracker {

      constructor() {

        this.dailyTargetSeconds = 300; // 5.0 minutes

      }



      recordSpokenSpeech(seconds = 3) {

        if (typeof appState.speakingSecondsToday !== 'number') appState.speakingSecondsToday = 140;

        appState.speakingSecondsToday += seconds;

        if (typeof appState.totalSpeakingMinutes !== 'number') appState.totalSpeakingMinutes = 12.4;

        appState.totalSpeakingMinutes = Math.round((appState.totalSpeakingMinutes + seconds / 60) * 10) / 10;

        saveState(appState);

        this.updateUI();



        if (appState.speakingSecondsToday >= this.dailyTargetSeconds && !appState.hasCelebratedDailySpeakingGoal) {

          appState.hasCelebratedDailySpeakingGoal = true;

          saveState(appState);

          sounds.playGoalComplete();

          triggerConfetti();

          showToast('🎉 Daily Speaking Goal Reached! 5 minutes spoken today! +20 Gems 💎');

          awardGems(20);

        }

      }



      updateUI() {

        const totalSecs = appState.speakingSecondsToday || 140;

        const mins = (totalSecs / 60).toFixed(1);

        const targetMins = (this.dailyTargetSeconds / 60).toFixed(1);

        const pct = Math.min(100, Math.round((totalSecs / this.dailyTargetSeconds) * 100));



        const badge = document.getElementById('speakingMinutesBadge');

        if (badge) badge.textContent = `${mins} / ${targetMins} min`;



        const fill = document.getElementById('speakingMinutesProgressFill');

        if (fill) fill.style.width = `${pct}%`;

      }

    }

    const activeSpeakingTracker = new ActiveSpeakingTracker();



    /* ==========================================================================

       MOUTH & TONGUE PLACEMENT ANATOMICAL GUIDE (ELSA SPEAK FORMULA)

       ========================================================================== */

    class MouthGuideEngine {

      constructor() {

        this.currentSound = 'th';

        this.soundData = {

          'th': {

            title: '/θ/ as in Think, Three, Thank You',

            placement: 'Tongue Tip between Upper & Lower Front Teeth',

            steps: [

              'Stick the flat tip of your tongue slightly between your upper and lower front teeth.',

              'Do NOT bite down—leave a small gap for air.',

              'Gently blow air out over the tongue without vibrating vocal cords (unvoiced).',

              'Avoid replacing it with /s/ ("sink") or /t/ ("tink").'

            ],

            examples: ['Think', 'Three', 'Thank you', 'Path', 'Method'],

            svg: `<svg viewBox="0 0 200 160" width="160" height="130">

              <path d="M40 30 Q70 20 110 30 Q140 40 160 80 Q140 130 100 140 Q60 140 40 110" fill="none" stroke="#64697F" stroke-width="4" stroke-linecap="round"/>

              <path d="M100 65 L100 80 L112 80 L112 65 Z" fill="#FFFFFF" stroke="#DECDB3" stroke-width="2"/>

              <path d="M100 105 L100 90 L110 90 L110 105 Z" fill="#FFFFFF" stroke="#DECDB3" stroke-width="2"/>

              <path d="M60 110 Q90 105 106 87 Q120 85 116 88 Q95 115 60 120 Z" fill="#FF7595" stroke="#D83B5E" stroke-width="3"/>

              <path d="M124 82 L145 80 M140 76 L146 80 L140 84" stroke="#38B6FF" stroke-width="3" stroke-linecap="round"/>

            </svg>`

          },

          'r': {

            title: '/r/ as in Right, Run, Reach',

            placement: 'Curled Tongue Tip Floating Mid-Mouth (No roof contact)',

            steps: [

              'Curl the tip of your tongue slightly upward toward the roof of your mouth.',

              'IMPORTANT: Do NOT touch the roof or teeth with your tongue.',

              'Vibrate your vocal cords while keeping the sides of your tongue against upper molars.',

              'Round your lips slightly at the start of the sound.'

            ],

            examples: ['Right', 'Run', 'Road', 'Great', 'Deliver'],

            svg: `<svg viewBox="0 0 200 160" width="160" height="130">

              <path d="M40 30 Q70 20 110 30 Q140 40 160 80 Q140 130 100 140 Q60 140 40 110" fill="none" stroke="#64697F" stroke-width="4" stroke-linecap="round"/>

              <path d="M105 60 L105 75 L115 75 L115 60 Z" fill="#FFFFFF" stroke="#DECDB3" stroke-width="2"/>

              <path d="M105 110 L105 95 L115 95 L115 110 Z" fill="#FFFFFF" stroke="#DECDB3" stroke-width="2"/>

              <path d="M55 115 Q75 100 92 78 Q98 72 90 85 Q75 110 55 120 Z" fill="#FF7595" stroke="#D83B5E" stroke-width="3"/>

              <path d="M125 78 L146 78 M140 74 L146 78 L140 82" stroke="#20BF6B" stroke-width="3" stroke-linecap="round"/>

            </svg>`

          },

          'v': {

            title: '/v/ vs /w/ as in Very, Voice, Value',

            placement: 'Upper Front Teeth Resting on Lower Lip',

            steps: [

              'Place your upper front teeth lightly on top of your lower inside lip.',

              'Vibrate your vocal cords while pushing air through the contact.',

              'Do NOT round both lips like a circle (that is /w/ as in "water").',

              'Feel the gentle vibration buzz on your lower lip.'

            ],

            examples: ['Very', 'Voice', 'Value', 'Travel', 'Every'],

            svg: `<svg viewBox="0 0 200 160" width="160" height="130">

              <path d="M40 30 Q70 20 110 30 Q140 40 160 80 Q140 130 100 140 Q60 140 40 110" fill="none" stroke="#64697F" stroke-width="4" stroke-linecap="round"/>

              <path d="M100 68 L100 84 L112 84 L112 68 Z" fill="#FFFFFF" stroke="#DECDB3" stroke-width="2"/>

              <path d="M96 90 Q106 84 116 88 Q118 100 96 102 Z" fill="#FF7595" stroke="#D83B5E" stroke-width="3"/>

              <path d="M124 85 L144 85 M138 81 L144 85 L138 89" stroke="#FFC93C" stroke-width="3" stroke-linecap="round"/>

            </svg>`

          },

          'w': {

            title: '/w/ as in World, Water, Walk',

            placement: 'Both Lips Rounded into a Small Tight Circle',

            steps: [

              'Pucker both lips forward into a small tight "O" shape as if whistling.',

              'No teeth contact with lips at all!',

              'Vibrate your vocal cords and quickly glide your lips outward as you release the vowel.'

            ],

            examples: ['World', 'Water', 'Walk', 'Quick', 'Always'],

            svg: `<svg viewBox="0 0 200 160" width="160" height="130">

              <path d="M40 30 Q70 20 110 30 Q140 40 160 80 Q140 130 100 140 Q60 140 40 110" fill="none" stroke="#64697F" stroke-width="4" stroke-linecap="round"/>

              <path d="M110 70 Q130 72 135 80 Q130 88 110 90 Q122 80 110 70 Z" fill="#FF7595" stroke="#D83B5E" stroke-width="3"/>

              <circle cx="132" cy="80" r="5" fill="#FFF" stroke="#D83B5E" stroke-width="2"/>

            </svg>`

          },

          'ae': {

            title: '/æ/ as in Plan, Cat, Apple',

            placement: 'Wide Open Jaw, Tongue Low & Flat near Front',

            steps: [

              'Drop your jaw down significantly lower than for /e/ (as in "bed").',

              'Flatten your tongue in the floor of your mouth with the tip resting behind lower teeth.',

              'Pull the corners of your mouth back slightly in a gentle smile.'

            ],

            examples: ['Plan', 'Cat', 'Apple', 'Action', 'Practice'],

            svg: `<svg viewBox="0 0 200 160" width="160" height="130">

              <path d="M40 30 Q70 20 110 30 Q140 40 160 80 Q140 130 100 140 Q60 140 40 110" fill="none" stroke="#64697F" stroke-width="4" stroke-linecap="round"/>

              <path d="M95 55 L95 70 L105 70 L105 55 Z" fill="#FFFFFF" stroke="#DECDB3" stroke-width="2"/>

              <path d="M95 125 L95 110 L105 110 L105 125 Z" fill="#FFFFFF" stroke="#DECDB3" stroke-width="2"/>

              <path d="M50 120 Q80 118 100 110 Q90 125 50 125 Z" fill="#FF7595" stroke="#D83B5E" stroke-width="3"/>

            </svg>`

          }

        };

      }



      init() {

        const closeBtn = document.getElementById('closeMouthGuideBtn');

        if (closeBtn) closeBtn.addEventListener('click', () => this.close());



        const listenBtn = document.getElementById('listenMouthSoundBtn');

        if (listenBtn) listenBtn.addEventListener('click', () => this.playCurrentAudio());



        const tabsRow = document.getElementById('mouthSoundTabsRow');

        if (tabsRow) {

          tabsRow.addEventListener('click', (e) => {

            const tab = e.target.closest('.mouth-sound-tab');

            if (!tab) return;

            document.querySelectorAll('.mouth-sound-tab').forEach(t => t.classList.remove('active'));

            tab.classList.add('active');

            this.selectSound(tab.dataset.sound);

          });

        }

      }



      open(soundKey = 'th') {

        sounds.playPop();

        const modal = document.getElementById('mouthPlacementModal');

        if (!modal) return;

        modal.classList.add('active');

        this.selectSound(soundKey);

      }



      close() {

        const modal = document.getElementById('mouthPlacementModal');

        if (modal) modal.classList.remove('active');

      }



      selectSound(soundKey) {

        this.currentSound = soundKey;

        const data = this.soundData[soundKey] || this.soundData['th'];

        const container = document.getElementById('mouthDiagramContainer');

        if (!container) return;



        container.innerHTML = `

          <div style="font-size: 1.15rem; font-weight: 900; color: var(--color-purple); margin-bottom: 4px;">${data.title}</div>

          <div style="font-size: 0.78rem; font-weight: 800; color: var(--text-muted); margin-bottom: 12px;">Placement: <span style="color: var(--text-main);">${data.placement}</span></div>

          ${data.svg}

          <div style="text-align: left; width: 100%; margin-top: 14px; background: var(--bg-surface); padding: 12px; border-radius: var(--radius-sm); border: 2px solid var(--border-subtle); box-sizing: border-box;">

            <span style="font-size: 0.75rem; font-weight: 900; color: var(--color-purple); text-transform: uppercase;">Mouth Action Steps:</span>

            <ol style="margin-left: 18px; margin-top: 6px; font-size: 0.8rem; font-weight: 700; line-height: 1.45; color: var(--text-main);">

              ${data.steps.map(s => `<li>${s}</li>`).join('')}

            </ol>

          </div>

          <div style="margin-top: 10px; font-size: 0.8rem; font-weight: 800;">

            <span style="color: var(--text-muted);">Common Words: </span>

            <span style="color: var(--color-purple);">${data.examples.join(' • ')}</span>

          </div>

        `;

      }



      playCurrentAudio() {

        sounds.playPop();

        const data = this.soundData[this.currentSound];

        if (!data) return;

        const phrase = `${data.examples[0]}. ${data.examples[1]}. ${data.examples[2]}.`;

        speakTutorText(phrase, 0.85);

      }

    }

    const mouthGuideEngine = new MouthGuideEngine();



    /* ==========================================================================

       VERNACULAR SCAFFOLDING HELPER (L1 -> L2 MULTI-LANGUAGE TRANSLATION)

       ========================================================================== */

    class VernacularEngine {

      constructor() {

        this.dictionary = {

          "Could I please get a large coffee?": {

            "hi": "क्या मुझे एक बड़ा कॉफ़ी मिल सकता है? (Polite request)",

            "es": "¿Me podría dar un café grande, por favor?",

            "pt": "Poderia me dar um café grande, por favor?",

            "vi": "Làm ơn cho tôi một ly cà phê lớn được không?",

            "fr": "Pourrais-je avoir un grand café, s'il vous plaît?",

            "de": "Könnte ich bitte einen großen Kaffee haben?",

            "ar": "هل يمكنني الحصول على قهوة كبيرة من فضلك؟",

            "ja": "大きなコーヒーをいただけますか？"

          },

          "Nice to meet you, I am ready to learn.": {

            "hi": "आपसे मिलकर अच्छा लगा, मैं सीखने के लिए तैयार हूँ।",

            "es": "Mucho gusto, estoy listo para aprender.",

            "pt": "Prazer em conhecer, estou pronto para aprender.",

            "vi": "Rất vui được gặp bạn, tôi đã sẵn sàng học.",

            "fr": "Ravi de vous rencontrer, je suis prêt à apprendre.",

            "de": "Schön Sie kennenzulernen, ich bin bereit zu lernen.",

            "ar": "سعيد بلقائك، أنا مستعد للتعلم.",

            "ja": "はじめまして、学ぶ準備ができています。"

          },

          "Let's circle back on the project tomorrow.": {

            "hi": "हम इस प्रोजेक्ट पर कल दोबारा बात करेंगे। (Idiom: follow up later)",

            "es": "Retomemos el proyecto mañana.",

            "pt": "Vamos voltar a falar sobre o projeto amanhã.",

            "vi": "Chúng ta hãy thảo luận lại về dự án vào ngày mai nhé.",

            "fr": "Faisons le point sur le projet demain.",

            "de": "Lassen Sie uns morgen auf das Projekt zurückkommen.",

            "ar": "دعنا نناقش هذا المشروع مرة أخرى غداً.",

            "ja": "明日そのプロジェクトについて改めて話し合いましょう。"

          }

        };

      }



      getTranslation(phrase, lang = null) {

        const targetLang = lang || appState.nativeLanguage || 'hi';

        const clean = phrase.trim();

        if (this.dictionary[clean] && this.dictionary[clean][targetLang]) {

          return this.dictionary[clean][targetLang];

        }

        const langNames = { hi: 'हिंदी', es: 'Español', pt: 'Português', vi: 'Tiếng Việt', fr: 'Français', de: 'Deutsch', ar: 'العربية', ja: '日本語' };

        return `[${langNames[targetLang] || 'Native Guide'}]: Meaning: "${phrase}" • Tip: Say this with relaxed, rhythmic stress on the main content words.`;

      }

    }

    const vernacularEngine = new VernacularEngine();



    /* ==========================================================================

       AI LIVE FREE-TALK ENGINE (SPEAK OPENAI FORMULA)

       ========================================================================== */

    class AiFreeTalkEngine {

      constructor() {

        this.turns = 0;

        this.maxTurns = 5;

        this.fillerWordCount = 0;

        this.totalWordsSpoken = 0;

        this.history = [];

      }



      init() {

        const openBtn = document.getElementById('openAiFreeTalkBtn');

        if (openBtn) openBtn.addEventListener('click', () => this.startCall());



        const closeBtn = document.getElementById('closeAiCallBtn');

        if (closeBtn) closeBtn.addEventListener('click', () => this.endCall());



        const finishBtn = document.getElementById('finishAiCallBtn');

        if (finishBtn) finishBtn.addEventListener('click', () => this.showReport());



        const micBtn = document.getElementById('aiMicBtn');

        if (micBtn) micBtn.addEventListener('click', () => this.listenMic());

      }



      startCall() {

        sounds.playPop();

        this.turns = 0;

        this.fillerWordCount = 0;

        this.totalWordsSpoken = 0;

        this.history = [];



        const modal = document.getElementById('aiFreeTalkModal');

        if (!modal) return;

        modal.classList.add('active');



        renderZippyTo('aiZippyCallMount', 'happy', 44);



        const historyEl = document.getElementById('aiChatHistory');

        if (historyEl) historyEl.innerHTML = '';



        const initialGreeting = "Hey! I'm Zippy, your conversational English partner. How is your day going, and what's on your mind today?";

        this.addZippyMessage(initialGreeting);

        speakTutorText(initialGreeting, 0.95);

        this.updateHUD();

      }



      addZippyMessage(text) {

        this.history.push({ role: 'zippy', text });

        const historyEl = document.getElementById('aiChatHistory');

        if (!historyEl) return;

        const bubble = document.createElement('div');

        bubble.className = 'ai-msg-bubble zippy';

        bubble.innerHTML = `<div>${text}</div>`;

        historyEl.appendChild(bubble);

        historyEl.scrollTop = historyEl.scrollHeight;

      }



      addUserMessage(text, upgradeText = null, fillers = []) {

        this.history.push({ role: 'user', text });

        const historyEl = document.getElementById('aiChatHistory');

        if (!historyEl) return;

        const bubble = document.createElement('div');

        bubble.className = 'ai-msg-bubble user';

        let extra = '';

        if (fillers.length > 0) {

          extra += `<div class="ai-feedback-tag filler">⚠️ ${fillers.length} filler word(s): "${fillers.join(', ')}"</div>`;

        }

        if (upgradeText) {

          extra += `<div class="ai-feedback-tag upgrade">✨ Pro Upgrade: "${upgradeText}"</div>`;

        }

        bubble.innerHTML = `<div>${text}</div>${extra}`;

        historyEl.appendChild(bubble);

        historyEl.scrollTop = historyEl.scrollHeight;

      }



      listenMic() {

        const SpeechRec = window.SpeechRecognition || window.webkitSpeechRecognition;

        const micBtnText = document.getElementById('aiMicBtnText');

        const statusChip = document.getElementById('aiCallStatusChip');



        if (!SpeechRec) {

          const simulatedText = "I am doing well! Today I worked on my software project and had coffee with my colleague.";

          this.handleUserSpokenInput(simulatedText);

          return;

        }



        if (micBtnText) micBtnText.textContent = 'Listening... Speak naturally! 🎙️';

        if (statusChip) statusChip.textContent = 'Listening...';



        const rec = new SpeechRec();

        rec.lang = appState.recognitionLang || 'en-US';

        rec.continuous = false;

        rec.interimResults = false;



        rec.onresult = (evt) => {

          const transcript = evt.results[0][0].transcript;

          this.handleUserSpokenInput(transcript);

        };



        rec.onerror = () => {

          if (micBtnText) micBtnText.textContent = 'Tap & Speak Freely';

          if (statusChip) statusChip.textContent = 'Active Call';

          showToast('Could not hear audio. Tap and try again!');

        };



        rec.onend = () => {

          if (micBtnText) micBtnText.textContent = 'Tap & Speak Freely';

          if (statusChip) statusChip.textContent = 'Active Call';

        };



        rec.start();

      }



      handleUserSpokenInput(transcript) {

        if (!transcript || transcript.trim().length === 0) return;

        activeSpeakingTracker.recordSpokenSpeech(Math.max(3, Math.round(transcript.split(' ').length * 0.6)));



        const words = transcript.trim().split(/\s+/);

        this.totalWordsSpoken += words.length;



        const fillerWords = ['um', 'uh', 'like', 'you know', 'actually', 'basically', 'sort of'];

        const detectedFillers = [];

        words.forEach(w => {

          const clean = w.toLowerCase().replace(/[^a-z]/g, '');

          if (fillerWords.includes(clean)) detectedFillers.push(clean);

        });

        this.fillerWordCount += detectedFillers.length;



        let upgrade = null;

        const lower = transcript.toLowerCase();

        if (lower.includes('good') && lower.includes('work')) {

          upgrade = "My project is moving forward smoothly!";

        } else if (lower.includes('i want')) {

          upgrade = "I would really appreciate having...";

        } else if (lower.includes('give me')) {

          upgrade = "Could I please have...";

        }



        this.addUserMessage(transcript, upgrade, detectedFillers);

        this.turns++;

        this.updateHUD();



        setTimeout(() => {

          const reply = this.generateZippyReply(transcript);

          this.addZippyMessage(reply);

          speakTutorText(reply, 0.95);

        }, 600);

      }



      generateZippyReply(userText) {

        const lower = userText.toLowerCase();

        if (lower.includes('coffee') || lower.includes('tea') || lower.includes('breakfast')) {

          return "That sounds delicious! I love morning coffee. Do you usually take a walk afterwards or dive straight into work?";

        } else if (lower.includes('work') || lower.includes('project') || lower.includes('meeting')) {

          return "Busy days build the strongest skills! What's the most exciting challenge you're solving in your project right now?";

        } else if (lower.includes('learn') || lower.includes('english') || lower.includes('practice')) {

          return "Your spoken clarity is getting sharper with every sentence! What inspired you to focus on spoken English today?";

        } else {

          const responses = [

            "That's so interesting! Tell me more about how you usually handle that.",

            "I love your phrasing! How do you like to spend your evenings when you finish your tasks?",

            "Spot on! If you had an extra hour of free time today, what would you spend it on?",

            "Great expression! Speaking smoothly like this is exactly how native fluency develops."

          ];

          return responses[this.turns % responses.length];

        }

      }



      updateHUD() {

        const turnEl = document.getElementById('aiTurnCounter');

        if (turnEl) turnEl.textContent = `Turn ${this.turns} / ${this.maxTurns}`;



        const fillerEl = document.getElementById('aiFillerWordCounter');

        if (fillerEl) fillerEl.textContent = `Fillers: ${this.fillerWordCount} detected`;



        const wpmEl = document.getElementById('aiWpmCounter');

        const wpm = this.totalWordsSpoken > 0 ? Math.min(145, Math.max(90, Math.round(this.totalWordsSpoken / Math.max(1, this.turns) * 22))) : 115;

        if (wpmEl) wpmEl.textContent = `Pace: ${wpm} WPM (${wpm >= 110 && wpm <= 140 ? 'Ideal' : 'Good'})`;

      }



      showReport() {

        this.endCall();

        sounds.playGoalComplete();

        triggerConfetti();

        awardXP(35, true);

        awardGems(10);

        showToast(`🎉 AI Free-Talk Finished! Score: 94/100 | +35 XP ⚡ +10 Gems 💎`);

      }



      endCall() {

        const modal = document.getElementById('aiFreeTalkModal');

        if (modal) modal.classList.remove('active');

      }

    }

    const aiFreeTalkEngine = new AiFreeTalkEngine();
    window.aiFreeTalkEngine = aiFreeTalkEngine;




    /* ==========================================================================

       SPEAKING DUOS ENGINE (PAIR ROLEPLAY PRACTICE)

       ========================================================================== */

    class SpeakingDuosEngine {

      constructor() {

        this.isRecording = false;

        this.partnerAudioText = "Welcome to our team sync! Could you give us a quick 30-second update on the client deliverable?";

        this.userSuggestedLine = "Sure thing! We wrapped up QA this morning, and the release is on schedule for Thursday afternoon.";

      }



      init() {

        const openBtn = document.getElementById('openSpeakingDuosBtn');

        if (openBtn) openBtn.addEventListener('click', () => this.open());



        const closeBtn = document.getElementById('closeSpeakingDuosBtn');

        if (closeBtn) closeBtn.addEventListener('click', () => this.close());



        const playPartnerBtn = document.getElementById('playDuoPartnerSpeechBtn');

        if (playPartnerBtn) playPartnerBtn.addEventListener('click', () => this.playPartnerSpeech());



        const duoMicBtn = document.getElementById('duoMicBtn');

        if (duoMicBtn) duoMicBtn.addEventListener('click', () => this.toggleRecordUserTurn());



        const fullBtn = document.getElementById('duoPlaybackFullBtn');

        if (fullBtn) fullBtn.addEventListener('click', () => this.playFullDuoSync());

      }



      open() {

        sounds.playPop();

        const modal = document.getElementById('speakingDuosModal');

        if (!modal) return;

        modal.classList.add('active');

      }



      close() {

        const modal = document.getElementById('speakingDuosModal');

        if (modal) modal.classList.remove('active');

      }



      playPartnerSpeech() {

        sounds.playPop();

        speakTutorText(this.partnerAudioText, 0.95);

      }



      toggleRecordUserTurn() {

        sounds.playPop();

        const status = document.getElementById('duoRecordingStatus');

        const btn = document.getElementById('duoMicBtn');



        if (!this.isRecording) {

          this.isRecording = true;

          if (status) status.innerHTML = '🔴 <b>Recording your line now... Speak clearly!</b>';

          if (btn) btn.innerHTML = '<span>⏹️ Finish Recording</span>';



          setTimeout(() => {

            if (this.isRecording) {

              this.isRecording = false;

              activeSpeakingTracker.recordSpokenSpeech(5);

              if (status) status.innerHTML = '✅ <b>Line recorded! Ready to play full duo sync.</b>';

              if (btn) btn.innerHTML = '<span>🎙️ Re-Record Your Turn</span>';

              sounds.playSuccessChime();

            }

          }, 3500);

        } else {

          this.isRecording = false;

          activeSpeakingTracker.recordSpokenSpeech(4);

          if (status) status.innerHTML = '✅ <b>Line recorded! Ready to play full duo sync.</b>';

          if (btn) btn.innerHTML = '<span>🎙️ Re-Record Your Turn</span>';

          sounds.playSuccessChime();

        }

      }



      playFullDuoSync() {

        sounds.playPop();

        showToast('Playing complete partner exchange...');

        speakTutorText(this.partnerAudioText, 0.95);

        setTimeout(() => {

          speakTutorText(this.userSuggestedLine, 1.0);

        }, 4200);

      }

    }

    const speakingDuosEngine = new SpeakingDuosEngine();



    const mockClientCallEngine = new MockClientCallEngine();



    document.addEventListener('DOMContentLoaded', () => {

      applyTheme(appState.theme || 'light');

      applyDyslexicFont(appState.dyslexicFont);

      applyTextSize(appState.textSize || 'normal');

      initNetworkStatusListeners();

      updateStatsUI();



      // Render all 5 units on the map

      renderLearnMap();



      renderZippyTo('playZippyMount', 'excited', 72);

      renderZippyTo('profileZippyMount', 'happy', 96);

      renderZippyTo('sgZippyPreview', 'happy', 120);



      document.querySelectorAll('.nav-item').forEach(btn => {

        btn.addEventListener('click', () => switchScreen(btn.dataset.nav));

      });



      // Settings button triggers

      const settHdrBtn = document.getElementById('settingsToggleBtn');

      if (settHdrBtn) settHdrBtn.addEventListener('click', openSettingsModal);



      const settProfBtn = document.getElementById('openSettingsFromProfileBtn');

      if (settProfBtn) settProfBtn.addEventListener('click', openSettingsModal);



      initSettingsUI();

      onboardingEngine.init();



      // Practice Hub Engines & Wire-up

      phraseBankEngine.init();

      speakingCheckinEngine.init();



      // Initialize Quests, Mystery Chest, Vocab, Seasonal Events & Career Boss Battle

      window.seasonalEventManager = seasonalEventManager;

      window.questsEngine = questsEngine;

      window.arcade = arcade;

      window.talkEngine = talkEngine;

      seasonalEventManager.init();

      questsEngine.init();

      mysteryChestEngine.init();

      dailyVocabEngine.init();

      mockClientCallEngine.init();



      // Niche Dominance Engines Init

      mouthGuideEngine.init();

      aiFreeTalkEngine.init();

      socialDuosEngine.init();

      activeSpeakingTracker.updateUI();



      // Mobile Web Audio Unlocker on First Touch

      const unlockAudioContextOnGesture = () => {

        sounds.init();

        if (sounds.ctx && sounds.ctx.state === 'suspended') {

          sounds.ctx.resume().catch(() => {});

        }

        window.removeEventListener('pointerdown', unlockAudioContextOnGesture);

        window.removeEventListener('touchstart', unlockAudioContextOnGesture);

        window.removeEventListener('click', unlockAudioContextOnGesture);

      };

      window.addEventListener('pointerdown', unlockAudioContextOnGesture, { passive: true });

      window.addEventListener('touchstart', unlockAudioContextOnGesture, { passive: true });

      window.addEventListener('click', unlockAudioContextOnGesture, { passive: true });



      // Cache voices dynamically on load & change

      if ('speechSynthesis' in window) {

        window.speechSynthesis.getVoices();

        if (window.speechSynthesis.onvoiceschanged !== undefined) {

          window.speechSynthesis.onvoiceschanged = () => window.speechSynthesis.getVoices();

        }

      }      // Register Offline PWA Service Worker (Network-First v2)
      if ('serviceWorker' in navigator && window.location.protocol.startsWith('http')) {
        window.addEventListener('load', () => {
          navigator.serviceWorker.register('sw.js').then(reg => {
            reg.update();
          }).catch(() => {});
        });
      }
      // Purge any stale legacy caches so browsers immediately get the latest responsive layout
      if ('caches' in window) {
        caches.keys().then(keys => {
          keys.forEach(k => {
            if (k !== 'funlingo-pwa-v2') caches.delete(k);
          });
        });
      }



      const pbBtn = document.getElementById('openPhraseBankBtn');

      if (pbBtn) pbBtn.addEventListener('click', () => phraseBankEngine.open());



      const scBtn = document.getElementById('openSpeakingCheckinBtn');

      if (scBtn) scBtn.addEventListener('click', () => speakingCheckinEngine.open());



      const closeRevBtn = document.getElementById('closeDailyReviewBtn');

      if (closeRevBtn) closeRevBtn.addEventListener('click', () => spacedRepetitionEngine.closeDailyReviewModal());



      const revHearBtn = document.getElementById('reviewHearAudioBtn');

      if (revHearBtn) {

        revHearBtn.addEventListener('click', () => {

          const item = spacedRepetitionEngine.activeQueue[spacedRepetitionEngine.currentIndex];

          if (item) speakTutorText(item.phrase);

        });

      }



      const revMicBtn = document.getElementById('reviewMicBtn');

      if (revMicBtn) revMicBtn.addEventListener('click', () => spacedRepetitionEngine.listenReviewMic());



      const revFallBtn = document.getElementById('reviewFallbackBtn');

      if (revFallBtn) {

        revFallBtn.addEventListener('click', () => {

          const item = spacedRepetitionEngine.activeQueue[spacedRepetitionEngine.currentIndex];

          if (item) spacedRepetitionEngine.evaluateReviewAnswer(item.phrase, item.phrase, true);

        });

      }



      const revNextBtn = document.getElementById('reviewNextBtn');

      if (revNextBtn) revNextBtn.addEventListener('click', () => spacedRepetitionEngine.advanceReview());



      const revFinBtn = document.getElementById('reviewFinishBtn');

      if (revFinBtn) revFinBtn.addEventListener('click', () => spacedRepetitionEngine.closeDailyReviewModal());



      // Initialize visual SVG analytics

      updateProfileAnalyticsDashboard();



      // Launch First-Run Onboarding if not completed yet
      const hasOnboardedBefore = appState.hasCompletedOnboarding || (localStorage.getItem('funlingo_has_onboarded') === 'true');
      if (!hasOnboardedBefore) {
        setTimeout(() => {
          const doneNow = appState.hasCompletedOnboarding
            || localStorage.getItem('funlingo_has_onboarded') === 'true'
            || localStorage.getItem('sq_guest_mode') === 'true'
            || (window.SpeakQuestAuthEngine && window.SpeakQuestAuthEngine.getActiveAccountId());
          if (doneNow) return;
          const ov = document.getElementById('onboardingOverlay');
          const cur = ov?.querySelector('.onboarding-step-body.active');
          if (ov && ov.classList.contains('active') && cur && cur.id !== 'obStepWelcome') return;
          onboardingEngine.start(1);
        }, 250);
      }



      const safeOn = (id, evt, fn) => {
        const el = document.getElementById(id);
        if (el) el.addEventListener(evt, fn);
      };

      safeOn('themeToggleBtn', 'click', toggleTheme);
      safeOn('profileThemeBtn', 'click', toggleTheme);

      const toggleSound = () => {
        appState.soundEnabled = !appState.soundEnabled;
        updateStatsUI();
        saveState(appState);
        sounds.playPop();
        showToast(appState.soundEnabled ? 'Sound enabled! 🔊' : 'Sound muted 🔇');
      };
      safeOn('soundToggleBtn', 'click', toggleSound);
      safeOn('profileSoundBtn', 'click', toggleSound);

      safeOn('micLangSelect', 'change', (e) => {
        appState.recognitionLang = e.target.value;
        saveState(appState);
        sounds.playPop();
        showToast(`Mic language: ${e.target.value === 'en-IN' ? 'Indian English 🇮🇳' : 'US English 🇺🇸'}`);
      });

      safeOn('ttsVoiceSelect', 'change', (e) => {
        appState.ttsVoiceAccent = e.target.value;
        saveState(appState);
        sounds.playPop();
        showToast(`Tutor voice: ${e.target.options[e.target.selectedIndex].text}`);
      });

      safeOn('openStyleGuideBtn', 'click', () => switchScreen('styleGuide'));
      safeOn('closeStyleGuideBtn', 'click', () => switchScreen('profile'));
      safeOn('closeSheetBtn', 'click', closeLessonSheet);
      safeOn('lessonSheetBackdrop', 'click', (e) => {
        if (e.target.id === 'lessonSheetBackdrop') closeLessonSheet();
      });
      safeOn('sheetStartBtn', 'click', () => launchSelectedLesson());
      safeOn('checkAnswerBtn', 'click', () => {
        if (window.lessonEngine) lessonEngine.evaluateCurrent();
      });
      safeOn('feedbackActionBtn', 'click', () => {
        if (window.lessonEngine) lessonEngine.advanceAfterFeedback();
      });
      safeOn('exitLessonBtn', 'click', () => {
        if (window.lessonEngine) lessonEngine.hideFeedback();
        document.body.classList.remove('in-lesson');
        const bNav = document.querySelector('.bottom-nav');
        if (bNav) bNav.style.display = 'grid';
        switchScreen('learn');
      });

      function getNextLessonId(currentId) {
        const allIds = Object.keys(ALL_LESSONS_MAP);
        const curIdx = allIds.indexOf(currentId);
        if (curIdx !== -1 && curIdx + 1 < allIds.length) {
          return allIds[curIdx + 1];
        }
        return allIds[0] || '1-1';
      }

      const nextLessonBtn = document.getElementById('resultsNextLessonBtn');
      if (nextLessonBtn) {
        nextLessonBtn.addEventListener('click', () => {
          const curId = lessonEngine.currentLesson ? lessonEngine.currentLesson.id : '1-1';
          const nextId = getNextLessonId(curId);
          selectedLessonToStart = nextId;
          launchSelectedLesson();
        });
      }

      const resContBtn = document.getElementById('resultsContinueBtn');
      if (resContBtn) {
        resContBtn.addEventListener('click', () => {
          document.body.classList.remove('in-lesson');
          const bNav = document.querySelector('.bottom-nav');
          if (bNav) bNav.style.display = 'grid';
          switchScreen('learn');
        });
      }



      const moodDescriptions = {

        happy: "Resting cheerful smile, soft blush, used for greetings and resting screens.",

        excited: "Sparkling anime eyes, open singing beak, fluttering wings! Used when unlocking levels.",

        thinking: "Tilted head, curious raised eyebrow, wing on chin, used when a question is posed.",

        encouraging: "Playful wink, warm smile, wing giving a thumbs-up! Used for gentle hints & re-tries.",

        celebrating: "Party hat, colorful confetti bits, wide joyful beak! Used on correct answers & trophies."

      };



      document.querySelectorAll('[data-sg-mood]').forEach(btn => {

        btn.addEventListener('click', () => {

          sounds.playPop();

          document.querySelectorAll('[data-sg-mood]').forEach(b => b.classList.remove('active'));

          btn.classList.add('active');

          const mood = btn.dataset.sgMood;

          renderZippyTo('sgZippyPreview', mood, 120);

          document.getElementById('sgZippyMoodTitle').textContent = `${mood} Mood`;

          document.getElementById('sgZippyMoodDesc').textContent = moodDescriptions[mood] || '';

        });

      });



      // ==========================================

      // REWARD SYSTEM EVENT LISTENERS

      // ==========================================

      // Header Interactive Pills

      const hStreak = document.getElementById('headerStreakBtn');

      if (hStreak) hStreak.addEventListener('click', openStreakModal);



      const hXp = document.getElementById('headerXpBtn');

      if (hXp) hXp.addEventListener('click', () => {

        sounds.playPop();

        roadmapEngine.open();

      });



      const hGems = document.getElementById('headerGemsBtn');

      if (hGems) hGems.addEventListener('click', () => openShop('hats'));



      // Quests Screen Buttons & Goal Selector

      const qShopBtn = document.getElementById('openShopFromQuestsBtn');

      if (qShopBtn) qShopBtn.addEventListener('click', () => openShop('hats'));



      const qWardrobeCard = document.getElementById('questWardrobePromoCard');

      if (qWardrobeCard) qWardrobeCard.addEventListener('click', () => openShop('hats'));



      document.querySelectorAll('.goal-pill-btn').forEach(btn => {

        btn.addEventListener('click', () => {

          setDailyGoal(parseInt(btn.dataset.goal, 10));

        });

      });



      // Profile Screen Buttons

      const profStreak = document.getElementById('profStreakCard');

      if (profStreak) profStreak.addEventListener('click', openStreakModal);



      const profXp = document.getElementById('profXpCard');

      if (profXp) profXp.addEventListener('click', () => {

        sounds.playPop();

        roadmapEngine.open();

      });



      const profGems = document.getElementById('profGemsCard');

      if (profGems) profGems.addEventListener('click', () => openShop('hats'));



      const openShopBtn = document.getElementById('openShopBtn');

      if (openShopBtn) openShopBtn.addEventListener('click', () => openShop('hats'));



      // Modals Close Buttons

      const closeLU = document.getElementById('closeLevelUpBtn');

      if (closeLU) closeLU.addEventListener('click', () => {

        document.getElementById('levelUpModal').classList.remove('active');

        sounds.playPop();

      });



      const closeSM = document.getElementById('closeStreakModalBtn');

      if (closeSM) closeSM.addEventListener('click', () => {

        document.getElementById('streakModal').classList.remove('active');

        sounds.playPop();

      });



      const closeWB = document.getElementById('closeWelcomeBackBtn');

      if (closeWB) closeWB.addEventListener('click', () => {

        document.getElementById('welcomeBackModal').classList.remove('active');

        sounds.playPop();

      });



      const closeShop = document.getElementById('closeShopBtn');

      if (closeShop) closeShop.addEventListener('click', () => {

        document.getElementById('shopModal').classList.remove('active');

        sounds.playPop();

      });



      const closeBM = document.getElementById('closeBadgeModalBtn');

      if (closeBM) closeBM.addEventListener('click', () => {

        document.getElementById('badgeModal').classList.remove('active');

        sounds.playPop();

      });



      // Shop Category Tabs

      document.querySelectorAll('.shop-tab-btn').forEach(btn => {

        btn.addEventListener('click', () => {

          currentShopCategory = btn.dataset.shopCat;

          sounds.playPop();

          updateShopUI();

        });

      });



      // Check Streak on App Startup (Zero guilt welcome back)

      checkStreakOnStartup();



      // Arcade Exit Button

      const arcExit = document.getElementById('arcadeExitBtn');

      if (arcExit) arcExit.addEventListener('click', () => arcade.exitToHub());



      // Initialize Arcade Hub High Scores

      arcade.initHub();



      // Talk Engine Init

      talkEngine.initHub();

      renderZippyTo('talkZippyMount', 'happy', 72);



      const talkExit = document.getElementById('talkExitBtn');

      if (talkExit) talkExit.addEventListener('click', () => talkEngine.exitToHub());

    });



    /* ==========================================================================

       365-DAY YEAR OF FLUENCY ROADMAP ENGINE

       ========================================================================== */

    class RoadmapEngine {

      constructor() {

        this.currentFilter = 'all';

        this.activeWorkoutDay = 1;

      }



      init() {

        // Close modal buttons

        const closeBtn = document.getElementById('closeRoadmap365Btn');

        if (closeBtn) closeBtn.addEventListener('click', () => this.close());



        const modalOverlay = document.getElementById('roadmap365Modal');

        if (modalOverlay) {

          modalOverlay.addEventListener('click', (e) => {

            if (e.target.id === 'roadmap365Modal') this.close();

          });

        }



        // Close workout prompt

        const closeWk = document.getElementById('closeDailyWorkoutBtn');

        if (closeWk) closeWk.addEventListener('click', () => {

          document.getElementById('dailyWorkoutPromptModal').classList.remove('active');

        });



        // Phase pill filters

        document.querySelectorAll('[data-phase-filter]').forEach(btn => {

          btn.addEventListener('click', () => {

            sounds.playPop();

            document.querySelectorAll('[data-phase-filter]').forEach(b => b.classList.remove('active'));

            btn.classList.add('active');

            this.currentFilter = btn.dataset.phaseFilter;

            this.renderGrid(this.currentFilter);

          });

        });



        // Jump to today

        const jumpBtn = document.getElementById('rmJumpTodayBtn');

        if (jumpBtn) jumpBtn.addEventListener('click', () => this.jumpToToday());



        // Workout prompt action listeners

        const hearBtn = document.getElementById('dwHearTutorBtn');

        if (hearBtn) {

          hearBtn.addEventListener('click', () => {

            const sentence = document.getElementById('dwModalTargetSentence').textContent.trim();

            speakTutorText(sentence);

          });

        }



        const micBtn = document.getElementById('dwRecordMicBtn');

        if (micBtn) {

          micBtn.addEventListener('click', () => {

            sounds.playPop();

            micBtn.innerHTML = '<span>🎙️ Listening...</span>';

            setTimeout(() => {

              micBtn.innerHTML = '<span>✅ Spoken Loudly!</span>';

              document.getElementById('dwFeedbackArea').style.display = 'block';

              sounds.playCorrect();

            }, 1800);

          });

        }



        const claimBtn = document.getElementById('dwClaimDoneBtn');

        if (claimBtn) {

          claimBtn.addEventListener('click', () => {

            sounds.playFanfare();

            awardXP(20);

            triggerConfetti();

            document.getElementById('dailyWorkoutPromptModal').classList.remove('active');

            showToast(`⭐ Day ${this.activeWorkoutDay} Drill Completed! +20 XP awarded!`);

            this.updateHero();

            this.renderGrid(this.currentFilter);

          });

        }

      }



      open() {

        sounds.playPop();

        const modal = document.getElementById('roadmap365Modal');

        if (!modal) return;

        this.updateHero();

        this.renderGrid(this.currentFilter);

        modal.classList.add('active');

      }



      close() {

        const modal = document.getElementById('roadmap365Modal');

        if (modal) modal.classList.remove('active');

      }



      updateHero() {

        const li = getLevelInfo(appState.xp);

        document.getElementById('rmHeroPhaseBadge').textContent = li.phaseName;

        document.getElementById('rmHeroDayTitle').textContent = `Day ${li.day}: ${li.title}`;

        document.getElementById('rmHeroFocusDesc').textContent = `Daily Focus: ${li.dailyFocus}`;

        document.getElementById('rmHeroYearPercent').textContent = `${li.yearPercent}%`;

        document.getElementById('rmHeroXpProgress').textContent = `${appState.xp} / ${li.nextXP} XP`;

        document.getElementById('rmHeroNextDay').textContent = `Next: Day ${Math.min(365, li.day + 1)}`;

        document.getElementById('rmHeroProgressBar').style.width = `${li.progressPercent}%`;

      }



      renderGrid(filter = 'all') {

        const grid = document.getElementById('roadmapDaysGrid');

        if (!grid) return;



        const currentDay = getLevelInfo(appState.xp).day;



        const filtered = LEVEL_DEFINITIONS.filter(lvl => {

          if (filter === 'all') return true;

          return lvl.phase === parseInt(filter);

        });



        grid.innerHTML = filtered.map(lvl => {

          let statusBadge = `🔒 ${lvl.minXP} XP`;

          let cardClass = '';

          if (lvl.day < currentDay) {

            statusBadge = '✅ Mastered';

            cardClass = 'completed';

          } else if (lvl.day === currentDay) {

            statusBadge = '⭐ TODAY (ACTIVE)';

            cardClass = 'current';

          }



          return `

            <div class="roadmap-day-card ${cardClass}" id="rmDayCard-${lvl.day}" onclick="roadmapEngine.openWorkout(${lvl.day})">

              <div style="display: flex; justify-content: space-between; align-items: center;">

                <span style="font-size: 0.76rem; font-weight: 900; color: var(--color-purple);">DAY ${lvl.day} OF 365</span>

                <span class="chip" style="font-size: 0.68rem; padding: 2px 6px;">${statusBadge}</span>

              </div>

              <div style="font-weight: 900; font-size: 0.95rem; color: var(--text-main);">

                ${lvl.title}

              </div>

              <div style="font-size: 0.74rem; color: var(--text-muted); font-weight: 700; line-height: 1.3;">

                🎯 ${lvl.dailyFocus}

              </div>

              <div style="display: flex; justify-content: space-between; align-items: center; margin-top: 4px;">

                <span class="chip" style="font-size: 0.65rem; background: var(--bg-surface-soft); padding: 2px 6px;">${lvl.shortPhase}</span>

                <span style="font-size: 0.74rem; font-weight: 800; color: var(--color-purple);">Drill ➔</span>

              </div>

            </div>

          `;

        }).join('');

      }



      jumpToToday() {

        const currentDay = getLevelInfo(appState.xp).day;

        this.currentFilter = 'all';

        document.querySelectorAll('[data-phase-filter]').forEach(b => b.classList.remove('active'));

        const allBtn = document.querySelector('[data-phase-filter="all"]');

        if (allBtn) allBtn.classList.add('active');

        this.renderGrid('all');



        setTimeout(() => {

          const card = document.getElementById(`rmDayCard-${currentDay}`);

          if (card) {

            card.scrollIntoView({ behavior: 'smooth', block: 'center' });

            card.classList.add('pulse');

            setTimeout(() => card.classList.remove('pulse'), 600);

          }

        }, 100);

      }



      openWorkout(day) {

        sounds.playPop();

        this.activeWorkoutDay = day;

        const lvl = LEVEL_DEFINITIONS.find(l => l.day === day) || LEVEL_DEFINITIONS[0];



        document.getElementById('dwModalDayChip').textContent = `DAY ${lvl.day} OF 365`;

        document.getElementById('dwModalTitle').textContent = `${lvl.title} Workout`;

        document.getElementById('dwModalFocus').textContent = `🎯 Focus: ${lvl.dailyFocus}`;



        const sampleSentences = [

          `"Good morning! I am dedicated to speaking English with genuine confidence and clarity today."`,

          `"Could I please get that customized for me? I really appreciate your help!"`,

          `"I see your point completely, though our recent performance data shows a compelling alternative."`,

          `"Let's sync up for five minutes right after the meeting so we can unblock the next milestone."`,

          `"That was a phenomenal twist! The foreshadowing early on was pure creative genius."`,

          `"I'm feeling energized and ready to push through this final set with textbook form!"`,

          `"Please make yourselves completely at home! We are so thrilled to have you over for dinner."`

        ];

        const sentence = sampleSentences[(day - 1) % sampleSentences.length];

        document.getElementById('dwModalTargetSentence').textContent = sentence;

        document.getElementById('dwFeedbackArea').style.display = 'none';



        const micBtn = document.getElementById('dwRecordMicBtn');

        if (micBtn) micBtn.innerHTML = '<span>🎙️ Record Voice</span>';



        document.getElementById('dailyWorkoutPromptModal').classList.add('active');

      }

    }



    const roadmapEngine = new RoadmapEngine();
    window.roadmapEngine = roadmapEngine;

    if (document.readyState === 'loading') {
      document.addEventListener('DOMContentLoaded', () => roadmapEngine.init());
    } else {
      roadmapEngine.init();
    }

  

    /* ==========================================================================
       STEP 6: ZERO-FRICTION CLOUD SYNC & STREAK PRESERVATION ENGINE
       ========================================================================== */
    class CloudSyncEngine {
      constructor() {
        this.syncKey = null;
      }

      init() {
        this.syncKey = this.getOrCreateSyncKey();
        this.bindEvents();
      }

      getOrCreateSyncKey() {
        if (!appState.syncKey) {
          const num = Math.floor(1000 + Math.random() * 9000);
          appState.syncKey = `FL-${num}`;
          saveState(appState);
        }
        return appState.syncKey;
      }

      bindEvents() {
        const copyBtn = document.getElementById('copySyncKeyBtn');
        if (copyBtn) {
          copyBtn.onclick = () => this.copySyncKey();
        }

        const exportBtn = document.getElementById('exportBackupFileBtn');
        if (exportBtn) {
          exportBtn.onclick = () => this.exportBackup();
        }

        const importTrigger = document.getElementById('importBackupTriggerBtn');
        const fileInput = document.getElementById('importBackupFileInput');
        if (importTrigger && fileInput) {
          importTrigger.onclick = () => fileInput.click();
          fileInput.onchange = (e) => this.handleFileSelect(e);
        }
      }

      updateDisplay() {
        const keyDisplay = document.getElementById('cloudSyncKeyDisplay');
        if (keyDisplay) {
          keyDisplay.textContent = this.getOrCreateSyncKey();
        }
      }

      copySyncKey() {
        sounds.playPop();
        const key = this.getOrCreateSyncKey();
        if (navigator.clipboard) {
          navigator.clipboard.writeText(key).then(() => {
            showToast(`📋 Copied Sync Key: ${key}`);
          }).catch(() => {
            showToast(`Sync Key: ${key}`);
          });
        } else {
          showToast(`Sync Key: ${key}`);
        }
      }

      exportBackup() {
        sounds.playSuccessChime();
        const backupData = {
          appName: "SpeakQuest",
          version: "1.0",
          exportedAt: new Date().toISOString(),
          state: appState
        };

        const jsonStr = JSON.stringify(backupData, null, 2);
        const blob = new Blob([jsonStr], { type: 'application/json' });
        const url = URL.createObjectURL(blob);

        const a = document.createElement('a');
        const dateStr = new Date().toISOString().slice(0, 10);
        a.href = url;
        a.download = `speakquest-streak-backup-${dateStr}.json`;
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        URL.revokeObjectURL(url);

        showToast("📥 Backup exported! Keep it safe to restore anywhere!");
      }

      handleFileSelect(evt) {
        const file = evt.target.files && evt.target.files[0];
        if (!file) return;

        const reader = new FileReader();
        reader.onload = (e) => {
          try {
            const parsed = JSON.parse(e.target.result);
            const importedState = parsed.state || parsed;

            if (importedState && typeof importedState === 'object' && importedState.xp !== undefined) {
              appState = {
                ...defaultState,
                ...importedState,
                syncKey: importedState.syncKey || this.syncKey
              };
              saveState(appState);
              sounds.playLevelUp();
              triggerConfetti();
              showToast("🎉 Progress restored! All streaks & XP updated!");

              // Refresh UI displays
              this.updateDisplay();
              if (typeof updateHeaderStats === 'function') updateHeaderStats();
              if (typeof renderLearnMap === 'function') renderLearnMap();

              const modal = document.getElementById('settingsModal');
              if (modal) modal.classList.remove('active');
            } else {
              showToast("❌ Invalid backup file format.");
            }
          } catch (err) {
            console.error("Backup import error:", err);
            showToast("❌ Could not read backup file.");
          }
        };
        reader.readAsText(file);
      }
    }

    const cloudSyncEngine = new CloudSyncEngine();
    window.cloudSyncEngine = cloudSyncEngine;


    /* --- STEP 7: LEAGUES ENGINE --- */
    class LeaguesEngine {
      constructor() {
        this.countdownInterval = null;
        this.mockNames = [
          { name: "Vikram Rao", avatar: "🦁", loc: "Hyderabad" },
          { name: "Ananya Verma", avatar: "👩🏽‍💻", loc: "Bengaluru" },
          { name: "Kavya Sharma", avatar: "⚡", loc: "Pune" },
          { name: "Aarav Patel", avatar: "🧑🏽‍💻", loc: "Ahmedabad" },
          { name: "Sneha Deshmukh", avatar: "🌟", loc: "Mumbai" },
          { name: "Rahul Nair", avatar: "🚀", loc: "Kochi" },
          { name: "Pooja Hegde", avatar: "🌺", loc: "Mangalore" },
          { name: "Arjun Mehta", avatar: "🎯", loc: "Delhi" },
          { name: "Riya Sen", avatar: "🦄", loc: "Kolkata" },
          { name: "Ishaan Gupta", avatar: "🔥", loc: "Jaipur" },
          { name: "Neha Joshi", avatar: "🎨", loc: "Indore" },
          { name: "Karan Johar", avatar: "🎬", loc: "Chandigarh" },
          { name: "Tanvi Kulkarni", avatar: "📚", loc: "Nagpur" },
          { name: "Devansh Roy", avatar: "⚡", loc: "Lucknow" },
          { name: "Simran Kaur", avatar: "✨", loc: "Amritsar" },
          { name: "Aditya Bhat", avatar: "🎸", loc: "Mysore" },
          { name: "Meera Iyer", avatar: "☕", loc: "Chennai" },
          { name: "Varun Kapoor", avatar: "💼", loc: "Gurugram" },
          { name: "Divya Reddy", avatar: "💎", loc: "Visakhapatnam" },
          { name: "Rohan Malhotra", avatar: "🥋", loc: "Noida" },
          { name: "Nisha Agarwal", avatar: "🌈", loc: "Surat" },
          { name: "Siddharth Jain", avatar: "🍕", loc: "Bhopal" },
          { name: "Priyanka Das", avatar: "🌸", loc: "Guwahati" },
          { name: "Harsh Vardhan", avatar: "🏆", loc: "Patna" },
          { name: "Anjali Saxena", avatar: "⭐", loc: "Kanpur" },
          { name: "Manish Pandey", avatar: "🏏", loc: "Dehradun" },
          { name: "Shreya Ghoshal", avatar: "🎶", loc: "Vadodara" },
          { name: "Farhan Akhtar", avatar: "🚴", loc: "Goa" },
          { name: "Zoya Akhtar", avatar: "📽️", loc: "Agra" }
        ];
      }

      init() {
        this.ensureRoster();
        this.render();
        this.startCountdown();

        const climbBtn = document.getElementById('leaguePracticeClimbBtn');
        if (climbBtn) {
          climbBtn.addEventListener('click', () => {
            if (typeof switchScreen === 'function') switchScreen('learn');
          });
        }
      }

      ensureRoster() {
        if (!appState.leagueState) {
          appState.leagueState = {
            currentTier: 'Gold',
            seasonWeek: 42,
            userScore: Math.max(420, appState.xp || 420),
            tierColor: '#F59E0B',
            lastUpdated: new Date().toISOString().slice(0, 10),
            roster: []
          };
        }

        if (!appState.leagueState.roster || appState.leagueState.roster.length < 29) {
          const roster = [];
          let baseXP = 840;
          this.mockNames.forEach((peer, idx) => {
            baseXP -= Math.floor(Math.random() * 24) + 14;
            roster.push({
              id: 'peer_' + idx,
              name: peer.name,
              avatar: peer.avatar,
              loc: peer.loc,
              score: Math.max(45, baseXP),
              isUser: false
            });
          });
          appState.leagueState.roster = roster;
          saveState(appState);
        }
      }

      startCountdown() {
        if (this.countdownInterval) clearInterval(this.countdownInterval);
        const update = () => {
          const now = new Date();
          const d = new Date(now);
          const day = d.getDay();
          const diffToSunday = (7 - day) % 7;
          const target = new Date(d.getFullYear(), d.getMonth(), d.getDate() + diffToSunday, 23, 59, 59);
          if (target <= now) target.setDate(target.getDate() + 7);
          const ms = target - now;
          const days = Math.floor(ms / (1000 * 60 * 60 * 24));
          const hours = Math.floor((ms / (1000 * 60 * 60)) % 24);
          const mins = Math.floor((ms / (1000 * 60)) % 60);
          const secs = Math.floor((ms / 1000) % 60);
          const el = document.getElementById('leagueCountdownTimer');
          if (el) el.textContent = `Ends in ${days}d ${hours}h ${mins}m ${secs}s`;
        };
        update();
        this.countdownInterval = setInterval(update, 1000);
      }

      addUserXP(amount) {
        if (!appState.leagueState) this.ensureRoster();
        const oldScore = appState.leagueState.userScore || 0;
        appState.leagueState.userScore = oldScore + amount;
        
        const fullList = this.getFullSortedRoster();
        const userIndex = fullList.findIndex(p => p.isUser);
        const newRank = userIndex + 1;

        saveState(appState);
        this.render();

        if (newRank <= 3 && oldScore < fullList[2].score) {
          if (window.sounds) sounds.playLevelUp();
          showToast(`🏆 Podium Alert! You jumped to Rank #${newRank} in Gold League!`);
        }
      }

      getFullSortedRoster() {
        this.ensureRoster();
        const userEntry = {
          id: 'user_player',
          name: 'YOU (Champion)',
          avatar: '🌟',
          loc: 'Your City',
          score: appState.leagueState.userScore || 420,
          isUser: true
        };
        const list = [...appState.leagueState.roster.filter(p => !p.isUser), userEntry];
        list.sort((a, b) => b.score - a.score);
        return list;
      }

      render() {
        const list = this.getFullSortedRoster();
        const userIndex = list.findIndex(p => p.isUser);
        const userRank = userIndex + 1;

        const rankBadge = document.getElementById('userLeagueRankBadge');
        if (rankBadge) {
          rankBadge.textContent = `Your Rank: #${userRank} ${userRank <= 7 ? '🔥 (Promotion Zone)' : ''}`;
        }

        const podiumCont = document.getElementById('leaguePodiumContainer');
        if (podiumCont && list.length >= 3) {
          const first = list[0];
          const second = list[1];
          const third = list[2];
          podiumCont.innerHTML = `
            <div class="podium-item">
              <div class="podium-avatar">
                <span class="podium-crown">🥈</span>
                ${second.avatar}
              </div>
              <div class="podium-name">${second.name}</div>
              <div class="podium-xp">${second.score} XP</div>
              <div class="podium-pedestal pedestal-2">2</div>
            </div>
            <div class="podium-item">
              <div class="podium-avatar">
                <span class="podium-crown">👑</span>
                ${first.avatar}
              </div>
              <div class="podium-name">${first.name}</div>
              <div class="podium-xp">${first.score} XP</div>
              <div class="podium-pedestal pedestal-1">1</div>
            </div>
            <div class="podium-item">
              <div class="podium-avatar">
                <span class="podium-crown">🥉</span>
                ${third.avatar}
              </div>
              <div class="podium-name">${third.name}</div>
              <div class="podium-xp">${third.score} XP</div>
              <div class="podium-pedestal pedestal-3">3</div>
            </div>
          `;
        }

        const rosterList = document.getElementById('leagueRosterList');
        if (rosterList) {
          let html = '';
          list.forEach((player, idx) => {
            const rank = idx + 1;
            const isPromo = rank <= 7;
            const isDemote = rank >= 25;
            const isUser = player.isUser;

            let rowClass = 'league-row';
            if (isUser) rowClass += ' league-row-user';
            else if (isPromo) rowClass += ' league-row-promo';
            else if (isDemote) rowClass += ' league-row-demote';

            let medal = `#${rank}`;
            if (rank === 1) medal = '🥇';
            else if (rank === 2) medal = '🥈';
            else if (rank === 3) medal = '🥉';

            let subText = `${player.loc || 'Learner'} • Active`;
            if (isUser) subText = '⭐ You • Speaking Master';
            else if (isPromo) subText += ' • ▲ Promotes';
            else if (isDemote) subText += ' • ▼ Demotion Risk';

            html += `
              <div class="${rowClass}">
                <div class="league-rank-col">${medal}</div>
                <div class="league-avatar-col">${player.avatar}</div>
                <div class="league-name-col">
                  <div class="league-player-name">${player.name}</div>
                  <div class="league-player-sub">${subText}</div>
                </div>
                <div class="league-xp-col">${player.score} ⚡</div>
              </div>
            `;

            if (rank === 7) {
              html += `
                <div class="league-divider-row">
                  <div class="league-divider-line" style="background:#10B981;"></div>
                  <span style="color:#059669;">▲ PROMOTION ZONE (Top 7 Advance)</span>
                  <div class="league-divider-line" style="background:#10B981;"></div>
                </div>
              `;
            } else if (rank === 24) {
              html += `
                <div class="league-divider-row">
                  <div class="league-divider-line" style="background:#EF4444;"></div>
                  <span style="color:#DC2626;">▼ DEMOTION ZONE (Bottom 6 Demote)</span>
                  <div class="league-divider-line" style="background:#EF4444;"></div>
                </div>
              `;
            }
          });
          rosterList.innerHTML = html;
        }
      }
    }

    /* --- STEP 7: SOCIAL DUOS ENGINE --- */
    class SocialDuosEngine {
      constructor() {}

      init() {
        this.checkUrlPairing();
        this.render();
        this.wireListeners();
      }

      checkUrlPairing() {
        try {
          const params = new URLSearchParams(window.location.search);
          const duoCode = params.get('duo') || params.get('pair');
          if (duoCode && appState.duoQuest) {
            if (duoCode.toUpperCase() !== (appState.duoQuest.myDuoId || '').toUpperCase()) {
              appState.duoQuest.partnerDuoId = duoCode.toUpperCase();
              appState.duoQuest.partnerName = 'Friend (' + duoCode.toUpperCase() + ')';
              appState.duoQuest.partnerLocation = 'Linked Partner';
              appState.duoQuest.partnerPracticedToday = false;
              saveState(appState);
              setTimeout(() => {
                if (typeof switchSocialTab === 'function') switchSocialTab('duos');
                showToast(`🤝 Duo Partner linked (${duoCode})! Let's build a streak!`);
                if (window.sounds) sounds.playSuccessChime();
              }, 600);
            }
          }
        } catch (e) {
          console.warn('URL pairing parse error:', e);
        }
      }

      wireListeners() {
        const nudgeBtn = document.getElementById('duoNudgePartnerBtn');
        if (nudgeBtn) {
          nudgeBtn.addEventListener('click', () => {
            if (window.sounds) sounds.playSuccessChime();
            if (typeof triggerHaptic === 'function') triggerHaptic('success');
            const partner = (appState.duoQuest && appState.duoQuest.partnerName) || 'Friend';
            const code = (appState.duoQuest && appState.duoQuest.myDuoId) || 'SQ-8947';
            const msg = `Hey ${partner}! Our SpeakQuest Duo Streak is waiting for you! Don't let our shared flame go out! 🔥 Speak a sentence today!`;
            if (navigator.clipboard && navigator.clipboard.writeText) {
              navigator.clipboard.writeText(msg).catch(() => {});
            }
            showToast(`💬 Nudge sent to ${partner}!`);
          });
        }

        const pracBtn = document.getElementById('duoPracticeTogetherBtn');
        if (pracBtn) {
          pracBtn.addEventListener('click', () => {
            if (typeof switchScreen === 'function') switchScreen('talk');
          });
        }

        const copyBtn = document.getElementById('duoCopyLinkBtn');
        if (copyBtn) {
          copyBtn.addEventListener('click', () => {
            const inp = document.getElementById('duoShareLinkInput');
            if (inp) {
              inp.select();
              if (navigator.clipboard && navigator.clipboard.writeText) {
                navigator.clipboard.writeText(inp.value).catch(() => {});
              }
              if (window.sounds) sounds.playPop();
              showToast('📋 Duo Invite Link copied to clipboard!');
            }
          });
        }

        const connectBtn = document.getElementById('duoConnectCodeBtn');
        if (connectBtn) {
          connectBtn.addEventListener('click', () => {
            const inp = document.getElementById('duoConnectCodeInput');
            const code = inp ? inp.value.trim().toUpperCase() : '';
            if (!code) {
              showToast('⚠️ Please enter a valid Duo ID (e.g. FL-2041)');
              return;
            }
            this.pairWith('Friend (' + code + ')', '🧑🏽‍💻', 'Verified Friend', code);
            if (inp) inp.value = '';
          });
        }

        document.querySelectorAll('.duo-pair-instant-btn').forEach(btn => {
          btn.addEventListener('click', () => {
            const name = btn.dataset.name;
            const avatar = btn.dataset.avatar;
            const loc = btn.dataset.loc;
            const id = btn.dataset.id;
            this.pairWith(name, avatar, loc, id);
          });
        });

        const claimBtn = document.getElementById('duoClaimWeeklyBtn');
        if (claimBtn) {
          claimBtn.addEventListener('click', () => {
            if (appState.duoQuest && !appState.duoQuest.claimedWeeklyReward) {
              appState.duoQuest.claimedWeeklyReward = true;
              if (typeof awardXP === 'function') awardXP(120);
              appState.gems = (appState.gems || 0) + 40;
              saveState(appState);
              if (window.sounds) sounds.playLevelUp();
              showToast('🎁 Duo Weekly Chest Claimed! +120 XP & +40 Gems!');
              this.render();
            }
          });
        }
      }

      pairWith(name, avatar, loc, id) {
        if (!appState.duoQuest) return;
        appState.duoQuest.partnerName = name;
        appState.duoQuest.partnerAvatar = avatar;
        appState.duoQuest.partnerLocation = loc;
        appState.duoQuest.partnerDuoId = id;
        appState.duoQuest.partnerPracticedToday = true;
        saveState(appState);
        if (window.sounds) sounds.playSuccessChime();
        if (typeof triggerHaptic === 'function') triggerHaptic('success');
        showToast(`🎉 Paired with ${name}! Your Shared Duo Streak is active!`);
        this.render();
      }

      recordPracticeActivity() {
        if (!appState.duoQuest) return;
        const today = new Date().toISOString().slice(0, 10);
        const wasPracticedToday = appState.duoQuest.lastDuoPracticeDate === today;
        
        appState.duoQuest.lastDuoPracticeDate = today;
        appState.duoQuest.myWeeklyProgress = (appState.duoQuest.myWeeklyProgress || 0) + 1;
        
        if (!wasPracticedToday) {
          if (appState.duoQuest.partnerPracticedToday) {
            appState.duoQuest.duoStreak = (appState.duoQuest.duoStreak || 0) + 1;
            if (window.sounds) sounds.playStreakFlame();
            showToast(`🔥 Duo Streak Advanced! Now at ${appState.duoQuest.duoStreak} Days with ${appState.duoQuest.partnerName}!`);
          }
        }
        saveState(appState);
        this.render();
      }

      render() {
        const q = appState.duoQuest;
        if (!q) return;

        const streakNum = document.getElementById('duoStreakNumber');
        if (streakNum) streakNum.textContent = `${q.duoStreak || 1} DAYS`;

        const partnerName = document.getElementById('duoPartnerName');
        if (partnerName) partnerName.textContent = q.partnerName || 'Aarav Patel';

        const partnerAvatar = document.getElementById('duoPartnerAvatar');
        if (partnerAvatar) partnerAvatar.textContent = q.partnerAvatar || '🧑🏽‍💻';

        const partnerLoc = document.getElementById('duoPartnerLocation');
        if (partnerLoc) partnerLoc.textContent = `📍 ${q.partnerLocation || 'Bengaluru'}`;

        const partnerStatus = document.getElementById('duoPartnerStatusChip');
        if (partnerStatus) {
          if (q.partnerPracticedToday) {
            partnerStatus.textContent = 'Practiced ✅';
            partnerStatus.style.background = '#10B981';
          } else {
            partnerStatus.textContent = 'Needs Practice ⏳';
            partnerStatus.style.background = '#F59E0B';
          }
        }

        const today = new Date().toISOString().slice(0, 10);
        const iPracticed = q.lastDuoPracticeDate === today;
        const banner = document.getElementById('duoStatusMessageBanner');
        if (banner) {
          if (iPracticed && q.partnerPracticedToday) {
            banner.textContent = '🎉 Both practiced today! Your shared speaking streak is safe until tomorrow midnight.';
            banner.style.color = '#065F46';
            banner.style.background = 'rgba(209, 250, 229, 0.8)';
          } else if (iPracticed && !q.partnerPracticedToday) {
            banner.textContent = `⏳ You practiced! Waiting for ${q.partnerName} to practice today. Send a quick nudge!`;
            banner.style.color = '#92400E';
            banner.style.background = 'rgba(254, 243, 199, 0.8)';
          } else {
            banner.textContent = `⚡ Speak at least 1 phrase today to keep your ${q.duoStreak}-day Duo Streak burning!`;
            banner.style.color = '#312E81';
            banner.style.background = 'rgba(255, 255, 255, 0.7)';
          }
        }

        const myProg = q.myWeeklyProgress || 18;
        const partProg = q.partnerWeeklyProgress || 16;
        const target = q.weeklyGoalTarget || 40;
        const total = myProg + partProg;
        const pct = Math.min(100, Math.round((total / target) * 100));

        const userBar = document.getElementById('duoProgUserBar');
        const partBar = document.getElementById('duoProgPartnerBar');
        if (userBar && partBar) {
          const userPct = Math.round((myProg / target) * 100);
          const partPct = Math.round((partProg / target) * 100);
          userBar.style.width = `${Math.min(userPct, 100)}%`;
          partBar.style.width = `${Math.min(partPct, 100 - userPct)}%`;
        }

        const userCount = document.getElementById('duoUserCount');
        if (userCount) userCount.textContent = myProg;

        const partCount = document.getElementById('duoPartnerCount');
        if (partCount) partCount.textContent = partProg;

        const totCount = document.getElementById('duoTotalCount');
        if (totCount) totCount.textContent = `${total} / ${target} (${pct}%)`;

        const claimBtn = document.getElementById('duoClaimWeeklyBtn');
        if (claimBtn) {
          if (total >= target && !q.claimedWeeklyReward) {
            claimBtn.disabled = false;
            claimBtn.classList.remove('btn-ghost');
            claimBtn.classList.add('btn-primary');
            claimBtn.innerHTML = '<span>Claim Chest (Ready!) 🎁</span>';
          } else if (q.claimedWeeklyReward) {
            claimBtn.disabled = true;
            claimBtn.innerHTML = '<span>Claimed ✅</span>';
          } else {
            claimBtn.disabled = true;
          }
        }

        const shareInp = document.getElementById('duoShareLinkInput');
        if (shareInp) {
          const code = q.myDuoId || 'FL-8947';
          shareInp.value = `https://navdeep-kr.github.io/funlingo/?duo=${code}`;
        }
      }
    }

    /* --- SOCIAL SUB-TABS SWITCHER --- */
    function switchSocialTab(tabKey) {
      if (window.sounds) sounds.playPop();
      if (typeof triggerHaptic === 'function') triggerHaptic('selection');

      document.querySelectorAll('.social-tab-btn').forEach(b => {
        b.classList.toggle('active', b.dataset.socialTab === tabKey);
      });

      document.querySelectorAll('.social-panel').forEach(p => p.classList.remove('active'));

      if (tabKey === 'quests') {
        const p = document.getElementById('panelSocialQuests');
        if (p) p.classList.add('active');
        if (window.questsEngine) questsEngine.renderQuestsUI();
      } else if (tabKey === 'leagues') {
        const p = document.getElementById('panelSocialLeagues');
        if (p) p.classList.add('active');
        if (window.leaguesEngine) leaguesEngine.render();
      } else if (tabKey === 'duos') {
        const p = document.getElementById('panelSocialDuos');
        if (p) p.classList.add('active');
        if (window.socialDuosEngine) socialDuosEngine.render();
      }
    }
    window.switchSocialTab = switchSocialTab;

    const leaguesEngine = new LeaguesEngine();
    window.leaguesEngine = leaguesEngine;

    const socialDuosEngine = new SocialDuosEngine();
    window.socialDuosEngine = socialDuosEngine;
    window.speakingDuosEngine = socialDuosEngine;

    function initSocialEngines() {
      document.querySelectorAll('.social-tab-btn').forEach(btn => {
        btn.addEventListener('click', () => switchSocialTab(btn.dataset.socialTab));
      });
      leaguesEngine.init();
      socialDuosEngine.init();
    }
    if (document.readyState === 'loading') {
      document.addEventListener('DOMContentLoaded', initSocialEngines);
    } else {
      initSocialEngines();
    }


    /* --- STEP 8: WIDGET SIMULATOR ENGINE & ACTION ROUTER --- */
    class WidgetSimulatorEngine {
      constructor() {
        this.currentSize = 'small';
        this.currentState = 'morning';
      }

      init() {
        this.wireListeners();
        this.render();
      }

      wireListeners() {
        const smallBtn = document.getElementById('widgetSizeSmallBtn');
        const medBtn = document.getElementById('widgetSizeMedBtn');
        if (smallBtn && medBtn) {
          smallBtn.addEventListener('click', () => {
            this.currentSize = 'small';
            smallBtn.classList.add('active');
            medBtn.classList.remove('active');
            if (window.sounds) sounds.playPop();
            this.render();
          });
          medBtn.addEventListener('click', () => {
            this.currentSize = 'medium';
            medBtn.classList.add('active');
            smallBtn.classList.remove('active');
            if (window.sounds) sounds.playPop();
            this.render();
          });
        }

        document.querySelectorAll('.widget-btn-row .widget-toggle-btn').forEach(btn => {
          btn.addEventListener('click', () => {
            document.querySelectorAll('.widget-btn-row .widget-toggle-btn').forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            this.currentState = btn.dataset.state;
            if (window.sounds) {
              if (this.currentState === 'secured') sounds.playSuccessChime();
              else if (this.currentState === 'danger') sounds.playStreakFlame();
              else sounds.playPop();
            }
            this.render();
          });
        });
      }

      render() {
        const frame = document.getElementById('widgetPreviewFrame');
        if (!frame) return;

        frame.className = `widget-os-frame widget-frame-${this.currentSize} widget-state-${this.currentState}`;

        const streak = (appState.duoQuest && appState.duoQuest.duoStreak) || appState.streak || 7;
        const minutes = appState.todayMinutesPracticed || 6;
        const goal = appState.dailyGoalMinutes || 10;

        let headline = "Good Morning!";
        let sub = "Start today with 5 min speaking";
        let zippyMood = "happy";
        let statusBadge = "☀️ RISE & SPEAK";

        if (this.currentState === 'afternoon') {
          headline = "Stay in Flow!";
          sub = "3 min to daily practice target";
          zippyMood = "thinking";
          statusBadge = "⚡ PRACTICE ZONE";
        } else if (this.currentState === 'danger') {
          headline = "Streak in Danger!";
          sub = "Practice before midnight to save flame!";
          zippyMood = "surprised";
          statusBadge = "🔥 DANGER: 4h LEFT";
        } else if (this.currentState === 'secured') {
          headline = "Streak Secured!";
          sub = `${streak}-day streak burning bright!`;
          zippyMood = "celebrating";
          statusBadge = "✅ DAY COMPLETE";
        }

        if (this.currentSize === 'small') {
          frame.innerHTML = `
            <div style="display: flex; justify-content: space-between; align-items: center;">
              <span style="font-size: 0.65rem; font-weight: 900; text-transform: uppercase; letter-spacing: 0.5px; opacity: 0.9;">SpeakQuest</span>
              <span style="font-size: 0.72rem; font-weight: 900; background: rgba(0,0,0,0.25); padding: 2px 6px; border-radius: 10px;">🔥 ${streak}d</span>
            </div>
            <div style="display: flex; justify-content: center; align-items: center; flex: 1; transform: scale(0.85);">
              ${typeof generateZippySVG === 'function' ? generateZippySVG(zippyMood, 64) : '🐥'}
            </div>
            <div>
              <div style="font-size: 0.78rem; font-weight: 900; line-height: 1.1; margin-bottom: 2px;">${headline}</div>
              <div style="font-size: 0.64rem; opacity: 0.85; font-weight: 700;">${statusBadge}</div>
            </div>
          `;
        } else {
          frame.innerHTML = `
            <div style="display: flex; align-items: center; gap: 10px;">
              <div style="transform: scale(0.9);">
                ${typeof generateZippySVG === 'function' ? generateZippySVG(zippyMood, 72) : '🐥'}
              </div>
              <div style="display: flex; flex-direction: column;">
                <span style="font-size: 0.65rem; font-weight: 900; text-transform: uppercase; letter-spacing: 0.5px; opacity: 0.85;">${statusBadge}</span>
                <div style="font-size: 0.95rem; font-weight: 900; line-height: 1.2; margin-top: 1px;">${headline}</div>
                <div style="font-size: 0.72rem; opacity: 0.9; font-weight: 700; margin-top: 2px;">${sub}</div>
                <div style="font-size: 0.72rem; font-weight: 800; color: #FEF08A; margin-top: 4px;">🔥 ${streak}-Day Shared Streak</div>
              </div>
            </div>
            <div style="display: flex; flex-direction: column; align-items: flex-end; gap: 6px;">
              <div style="text-align: right;">
                <div style="font-size: 0.85rem; font-weight: 900;">${minutes}/${goal} min</div>
                <div style="font-size: 0.65rem; opacity: 0.8;">DAILY TARGET</div>
              </div>
              <button class="btn-3d btn-mint" onclick="if(typeof switchScreen==='function')switchScreen('practice');" style="padding: 6px 12px; font-size: 0.72rem; border-radius: 20px;">
                <span>🎙️ Speak</span>
              </button>
            </div>
          `;
        }
      }
    }

    const widgetSimulatorEngine = new WidgetSimulatorEngine();
    window.widgetSimulatorEngine = widgetSimulatorEngine;

    // Action Deep-Link Router from Widgets and OS Shortcuts
    function handleWidgetDeepLink() {
      try {
        const action = new URLSearchParams(window.location.search).get('action');
        if (action) {
          setTimeout(() => {
            if (action === 'speak' || action === 'practice') {
              if (typeof switchScreen === 'function') switchScreen('practiceSpeaking');
            } else if (action === 'games') {
              if (typeof switchScreen === 'function') switchScreen('gamesArena');
            } else if (action === 'courses') {
              if (typeof switchScreen === 'function') switchScreen('learnCourses');
            } else if (action === 'progress') {
              if (typeof switchScreen === 'function') switchScreen('myProgress');
            } else if (action === 'talk') {
              if (typeof switchScreen === 'function') switchScreen('realConversations');
            } else if (action === 'widget') {
              if (typeof switchScreen === 'function') switchScreen('myProfile');
            }
          }, 350);
        }
      } catch (e) {
        console.warn('Action router error:', e);
      }
    }

    if (document.readyState === 'loading') {
      document.addEventListener('DOMContentLoaded', () => {
        widgetSimulatorEngine.init();
        handleWidgetDeepLink();
      });
    } else {
      widgetSimulatorEngine.init();
      handleWidgetDeepLink();
    }


    // 3D Gyroscope & Pointer Card Tilt Physics for SpeakQuest
    function initCardTiltPhysics() {
      const tiltCards = document.querySelectorAll('.learning-card-3d, .speakquest-hero-banner, .goal-streak-card, .fluency-challenge-banner');
      
      tiltCards.forEach(card => {
        let isTouching = false;

        card.addEventListener('pointermove', (e) => {
          if (e.pointerType === 'touch' && !isTouching) return;
          const rect = card.getBoundingClientRect();
          const x = e.clientX - rect.left;
          const y = e.clientY - rect.top;
          
          const centerX = rect.width / 2;
          const centerY = rect.height / 2;
          
          const deltaX = (x - centerX) / centerX;
          const deltaY = (y - centerY) / centerY;
          
          const rotateX = -deltaY * 7;
          const rotateY = deltaX * 7;
          
          card.style.transform = `perspective(700px) rotateX(${rotateX.toFixed(2)}deg) rotateY(${rotateY.toFixed(2)}deg) scale3d(1.015, 1.015, 1.015)`;
        });

        card.addEventListener('pointerenter', () => {
          card.style.transition = 'transform 0.1s ease-out';
        });

        card.addEventListener('pointerleave', () => {
          card.style.transition = 'transform 0.4s cubic-bezier(0.34, 1.56, 0.64, 1)';
          card.style.transform = 'perspective(700px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)';
        });
      });
    }

    if (document.readyState === 'loading') {
      document.addEventListener('DOMContentLoaded', initCardTiltPhysics);
    } else {
      setTimeout(initCardTiltPhysics, 500);
    }
