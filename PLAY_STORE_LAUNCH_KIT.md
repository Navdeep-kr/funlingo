# SpeakQuest — Google Play Store Launch Kit & Real-Device QA Guide (v1.2.3)

## 1. Release Artifacts (`com.speakquest.app` • v1.2.3+6)
- **Release App Bundle (AAB)**: `d:\funlingo\SpeakQuest.aab` (signed with release keystore, stripped native libs + `BUNDLE-METADATA` debug symbols)
- **Direct Phone Install APKs**: `d:\funlingo\SpeakQuest-arm64.apk` (recommended for modern Android phones) & `d:\funlingo\SpeakQuest.apk` (universal)
- **Live Web / Privacy Policy URL**: `https://speakquest-phi.vercel.app/` and `https://speakquest-phi.vercel.app/privacy.html`

---

## 2. Store Listing Copy (Copy-Paste into Play Console)
- **App Name (max 30 chars)**: `SpeakQuest: Learn & Speak` (25/30 chars)
- **Short Description (max 80 chars)**:
  `Learn & speak English + 7 languages daily with voice coaching and real dialogues.` (80/80 chars)
- **Full Description**:
  SpeakQuest helps everyday learners practice speaking, build practical vocabulary, master grammar, and rehearse real-life conversations across multiple languages at their own pace.

  **Key Features**
  - **Quick Language Switcher & Multi-Language Study**: Switch app UI between English, Hindi, Marathi, Tamil, Bengali, and Telugu, and study multiple languages side by side (English, Hindi, Spanish, French, Marathi, Tamil, Bengali, and Telugu) with native voice playback.
  - **Courses & Synchronized Dialogue Lessons**: Interactive real-life modules with two-voice dialogue playback, timeline scrubber seeking, inline checks, and lesson notes.
  - **Practice Speaking & Instant Pronunciation Breakdown**: Live mic capture, Accuracy/Fluency/Pronunciation scoring, slow `0.72×` word drill playback, and **Hear Yourself** audio self-playback.
  - **Smart AI Roleplay Coach**: Interactive scenario practice (Cafe, Job Interview, Doctor, Airport, Directions) with suggested replies, contextual follow-ups, and spaced-repetition mistake review.
  - **Daily Vocabulary, Grammar Made Easy & Real-Life Conversations**: Practical everyday words, clear grammar structures, and 72+ daily scenarios.
  - **Daily Streak, My Plan & Quest Points Rewards**: Track weekly/monthly/overall progress dynamically and redeem Quest Points for Streak Freeze Shields, 2× XP Boosts, and Progress Certificates.
  - **Offline Ready & Privacy-First**: Enable **Download for Offline** inside Settings to cache lessons locally; zero third-party ad or tracking SDKs.

- **Category**: `Education`
- **Tags**: `Language Learning`, `English Speaking`, `Vocabulary`, `Pronunciation`

---

## 3. Store Graphics Checklist
- **App Icon (`512 × 512`)**: `d:\funlingo\icon-512.png`
- **Phone Screenshots**: Re-capture updated 24-screen showcase / fresh mobile phone screenshots (`screenshot-1.png`, `screenshot-2.png`, and any `9:16` Play Console screenshots matching the clean white-and-purple UI).

---

## 4. Google Play Data Safety Form Guide
Aligned with `privacy.html`:
- **Does your app collect or share any required user data types?**: **No** (Accounts, XP, progress, recordings, and reminders stay locally on-device unless a user enters their own optional Cloud AI key).
- **Microphone (`RECORD_AUDIO`)**: Used solely during active speaking challenges and local playback; never uploaded to developer servers.
- **Notifications (`POST_NOTIFICATIONS`)**: Local on-device AlarmManager daily reminder only; zero push tracking SDKs.
- **Ads**: Contains ads? **No**.

---

## 5. Real Android Phone Pre-Launch QA Checklist (`v1.2.3+6`)
Install `SpeakQuest-arm64.apk` on a physical Android phone and verify:
- [ ] **Clean White Background & Theme**: Confirm light mode renders crisp `#FFFFFF` background across onboarding cards, Home, Learn, Speaking, Profile, and Settings (even if Android System Dark Mode is enabled), and test Dark Mode toggle inside Settings.
- [ ] **Quick Language Switcher (`🌐 EN`) & Multi-Language Learning**: Switch UI language and turn on 2–3 study languages; verify Vocab, Speaking, Grammar, and Conversations play native audio across languages.
- [ ] **Hardware Mic & Self-Playback**: Tap Mic -> grant `RECORD_AUDIO` -> speak sentence -> verify **Speaking Result** shows scores + **Your Recording -> ▶ Hear Yourself** playback.
- [ ] **Offline Mode (Airplane Mode)**: Turn on **Download for Offline** in Settings -> enable Airplane Mode -> relaunch app and verify lessons, vocab, and UI load cleanly.
- [ ] **Profile Avatar & Rewards Store**: Upload a profile photo, earn XP, and redeem a Streak Freeze inside Rewards.
