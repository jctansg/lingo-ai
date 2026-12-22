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
English, 中文, हिन्दी, Español, Français, Bahasa Indonesia, Português, Русский, العربية, 日本語, 한국어, Tiếng Việt — pick a language in the topbar. English lives at `/`; the other 11 languages get their own routes (`/zh/`, `/hi/`, `/es/`, `/fr/`, `/id/`, `/pt/`, `/ru/`, `/ar/`, `/ja/`, `/ko/`, `/vi/`). `vn` is the internal code; it maps to the ISO `vi` prefix.

## How it works
- Runs entirely in the browser; no backend of its own
- Bring your own key: point it at any OpenAI-compatible `/chat/completions` endpoint — the API key stays in localStorage (`lingo-ai`) and requests go straight from your browser to your endpoint
- Speech output uses the browser's built-in voices; dictation downloads a small Whisper model once and runs on-device via transformers.js (cached by the service worker)

## Stack
- Astro 7 with `output: 'static'`
- Vanilla JavaScript for client behaviour
- No React, no Tailwind, no backend services

## Requirements
- Node.js `>=22.23.4`
- npm

## Commands
Run these from the project root:

```sh
npm install
npm run dev       # local dev server at localhost:4321/lingo-ai/
npm run build     # production build into dist/
npm run preview   # preview dist/ locally
npm run astro ... # run Astro CLI commands
```

The deployable site is the `dist/` directory. It is deployed at `https://jctansg.github.io/lingo-ai/`, so `astro.config.mjs` sets `site` and `base`.

## Project structure
```text
src/
├── components/       Topbar, roleplay, story, words, grammar, footer and sheets
├── pageComponents/   Lingo page body (intro, tabs, panes)
├── layouts/          Base HTML document and head metadata
├── lib/              i18n dictionaries, locale helpers, SEO, sitemap
├── pages/            Routes (/ and /[locale]/), 404 and sitemap.xml endpoint
├── scripts/          Vanilla client entrypoint (app.js)
└── styles/           Global CSS
public/
├── icon.svg
├── og-image.png
├── manifest.webmanifest
└── sw.js             Service worker (PWA offline cache)
```

## Updating content
- Site identity and canonical URL: `SITE` in `src/content.js`
- Languages and URL prefixes: `src/lib/locales.js`
- Translations: `STR` in `src/lib/i18n.js`
- Page copy and markup: `src/components/*.astro`
- AI prompts and app logic: `src/scripts/app.js`

## Deployment
1. Run `npm run build`.
2. Upload the contents of `dist/` to the static host.
3. Confirm `SITE.url` in `src/content.js` and `base` in `astro.config.mjs` match the final public URL.
