# Lingo AI

A language practice partner that runs entirely in your browser — roleplay real scenes, read short stories, drill vocabulary and get grammar coaching, with corrections and explanations in your own language.

**Live:** https://jctansg.github.io/lingo-ai/

## Features
- Levelled roleplay scenes with an in-character AI partner — type or speak
- Short stories with quizzes, full translations and tap-for-meaning words
- Vocabulary lists with nuance notes and flashcards
- Grammar coaching on tense, structure, politeness, articles and particles
- On-device speech: browser voices for playback, Whisper for dictation — audio never leaves the machine
- BYOK settings panel: any OpenAI-compatible `/chat/completions` endpoint
- Dark/light theme, installable PWA; twelve UI languages

## Languages
English, 中文, हिन्दी, Español, Français, Bahasa Indonesia, Português, Русский, العربية, 日本語, 한국어, Tiếng Việt — pick a language in the topbar.

## How it works
- Runs entirely in the browser; no backend of its own
- Bring your own key: point it at any OpenAI-compatible `/chat/completions` endpoint — the API key stays in localStorage (`lingo-ai`) and requests go straight from your browser to your endpoint
- Speech output uses the browser's built-in voices; dictation downloads a small Whisper model once and runs on-device via transformers.js (cached by the service worker)

## Run locally
Any static server from the repo root or this folder:
```bash
python3 -m http.server 8000
# → http://localhost:8000/lingo-ai/index.html
```
