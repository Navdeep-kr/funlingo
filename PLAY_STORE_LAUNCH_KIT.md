# SpeakQuest — Google Play Store Launch Kit & Real-Device QA Guide

## 1. Ready-to-Upload Release Artifacts
- **Release App Bundle (AAB)**: `d:\funlingo\SpeakQuest.aab` (`com.speakquest.app`, signed with release keystore, stripped debug symbols included inside `BUNDLE-METADATA`)
- **Direct Phone Install APKs**: `d:\funlingo\SpeakQuest-arm64.apk` (recommended for modern phones) & `d:\funlingo\SpeakQuest.apk` (universal)
- **Live Web / Privacy Policy URL**: `https://speakquest-phi.vercel.app/` and `https://speakquest-phi.vercel.app/privacy.html`

---

## 2. Store Listing Copy (Copy-Paste into Play Console)
- **App Name (max 30 chars)**: `SpeakQuest: Kids & Daily English` (Wait: `30` chars exact is `SpeakQuest: Speak & Play` -> 24 chars, crisp & compliant!)
  - Recommended Title: **`SpeakQuest: Speak & Play`** (24/30 chars)
- **Short Description (max 80 chars)**:
  `Fun cartoon English speaking, picture words, stories, and 8 voice & word games!` (80/80 chars)
- **Full Description**:
  SpeakQuest turns daily spoken English practice into a colorful, motivating adventure with Zippy the Owl and 12 collectible Treehouse Buddies!

  **Why Learners & Families Love SpeakQuest**
  - **Speak & Roar Mic Coach**: Practice everyday sentences aloud with a live sound-power meter, word-by-word match highlighting, and tappable `0.72x` slow word pronunciation drills.
  - **Storyland & Ear Studio**: Listen to real-life stories, toggle slower playback or blind mode, fill in story blanks, and master polite everyday replies.
  - **Words & Pics**: Switch smoothly between Kids Picture Words (tap-to-complete adventures) and Today's Practical Word with `Don't say → Say this` tips.
  - **Playroom & Arcade (8 Games)**: Bubble Pop, Hungry Dino, Sound Safari, Word Blitz, Sentence Scramble, Voice Echo, Grammar Rush, and the 60s Survival Boss!
  - **40-Level Winding Map & 72+ Everyday Dialogues**: Bite-sized paths covering greetings, school, metro travel, doctors, cafés, UPI/shops, and interviews.
  - **Mystery Eggs, Zippy's Closet & 3-Star Daily Chest**: Earn Gems, hatch all 12 illustrated buddies, and unlock outfits.
  - **Parent Controls & Weekly Report**: Optional 4-digit PIN lock on Settings, smart spaced-repetition mistake review, and a privacy-first offline design.

- **Category**: `Education`
- **Tags**: `Language Learning`, `English Speaking`, `Educational Games`
- **Contact Email**: `support@speakquest.app`

---

## 3. Store Graphics Checklist (All in `d:\funlingo\play_store_assets\`)
- **App Icon (`512 × 512`)**: `d:\funlingo\icon-512.png`
- **Feature Graphic (`1024 × 500`)**: `d:\funlingo\play_store_assets\play_store_feature_graphic.png`
- **Phone Screenshots**:
  1. `screenshot_1_home.png` (Home + Zippy Castle Hero + Daily Quests)
  2. `screenshot_2_vocab.png` (Words & Pics + Picture Word Puzzle)
  3. `screenshot_3_speaking.png` (Speak & Roar + Sound Power Meter)
  4. `screenshot_4_playroom.png` (Bubble Pop + Playroom Arcade)
  5. `screenshot_5_progress.png` (Fluency Ring + 7-Day XP + Insights)

---

## 4. Google Play Data Safety Form Guide
Aligned with `privacy.html`:
- **Does your app collect or share any required user data types?**: **No** (All accounts, XP, progress, and reminders stay locally on-device unless a user enters their own optional AI endpoint key or Supabase vault credentials).
- **Microphone (`RECORD_AUDIO`)**: Used solely during active speaking challenges via on-device OS speech recognition / Web Audio metering; never recorded or uploaded to developer servers.
- **Notifications (`POST_NOTIFICATIONS`)**: Local on-device AlarmManager daily reminder only; zero push tracking SDKs.
- **Ads**: Contains ads? **No**.

---

## 5. Optional Live Cloud Sync Table (Supabase Free Tier)
To enable **Settings → Cross-Device & Cloud Sync → Push Up / Pull Down**, create one table in your Supabase SQL Editor and paste your Project URL + Anon Key in the app:

```sql
create table if not exists public.speakquest_sync (
  sync_id text primary key,
  payload text not null,
  updated_at timestamptz default now()
);
alter table public.speakquest_sync enable row level security;
create policy "Allow sync read/write" on public.speakquest_sync
  for all using (true) with check (true);
```

---

## 6. Real Android Phone Pre-Launch QA Checklist
Install `SpeakQuest-arm64.apk` on a physical Android phone and verify:
- [ ] **Fresh Sign Up / Guest Flow**: Auth gate displays cleanly, Guest trial locks correctly after 2 levels, Sign Up migrates XP/buddies.
- [ ] **Speak & Roar Hardware Mic**: Tap Mic -> grant `RECORD_AUDIO` -> live Sound Power Meter bounces while talking -> tap individual highlighted words for `0.72x` audio drill.
- [ ] **Audio & SFX Volume**: Hear Zippy Giggle on avatar tap, progressive Egg Cracks, Dino Chomp, and Storyland TTS speed toggle (`0.8x / 1.0x / 1.2x`).
- [ ] **All 12 Treehouse Buddies**: Unlock buddy egg -> tap hatched buddy portrait -> hear buddy voice greeting.
- [ ] **Parent PIN Gate & Backup**: Set 4-digit PIN in `Profile → Parent Controls & Weekly Report` -> verify Settings asks for PIN -> Export & re-import JSON backup cleanly.
- [ ] **Offline Airplane Mode**: Turn off Wi-Fi/Mobile Data -> relaunch app -> verify lessons, Bubble Pop, Picture Words, and UI render with zero blank screens.
