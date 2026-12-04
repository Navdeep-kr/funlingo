# SpeakQuest 🌟

> **Speak English Confidently** — Complete 16-screen mobile-first spoken English learning app with live speech evaluation, 4 educational mini-games, 3 fluency levels (Beginner / Intermediate / Advanced), offline PWA support, and Android packaging.

---

## 🚀 Live Demo & Launch

You can host and launch SpeakQuest on **GitHub Pages**, **Cloudflare Pages**, or **Netlify** with zero build configuration:

1. **Web App**: Runs directly in any browser (`index.html`).
2. **Offline PWA**: Installable on iOS (Safari *Add to Home Screen*) and Android (Chrome *Install App*) via `manifest.webmanifest` & `sw.js`.
3. **Flutter / Android Source**: Complete synchronized project in [`funlingo_flutter_complete.zip`](./funlingo_flutter_complete.zip).

---

## ✨ Core Features

- 🎙️ **Live Speech Recognition & Accuracy Feedback**: Uses Web Speech API (`SpeechRecognition` + `SpeechSynthesis`) with word-by-word pronunciation highlights and graceful guided fallback.
- 🎮 **Fun Learning Games Arena**: **Word Blitz**, **Sentence Scramble**, **Voice Echo**, and **Grammar Rush** across 3 fluency tiers with XP, gems, confetti, and Web Audio sound effects.
- 📚 **Multi-Level Courses, Vocabulary, Grammar & Roleplays**: 4 full course tracks, 30 flashcards, 15 grammar lessons, and 12 real-life conversation scenarios with saved progress, bookmarks, and study notes.
- 📦 **Zero External Build Dependencies**: Single vanilla HTML/CSS/JS client (`index.html`).

---

## 🛠️ Local Development

```bash
python -m http.server 8080
```
Then open `http://localhost:8080` in your browser.
