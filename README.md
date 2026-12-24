# UNL · GlobalPulse Studio

**United Nations Languages (UNL)** — a local-first, offline-resilient 17-language learning, cultural intelligence, phonetic dictionary, real-time translation, and civic travel studio built with React 19, TypeScript, Tailwind CSS v4, and Vite.

**[Live Interactive Demo on GitHub Pages →](https://nothm.github.io/UNL/)**

---

## Key Capabilities

- **17 Synchronized Languages**: 15 spoken country hubs (`EN, ES, FR, DE, IT, PT, JA, KO, ZH, AR, HI, RU, UK, NL, HE`) plus **American Sign Language (ASL)** handshape vectors and **Unified English Braille (BRL)** matrices.
- **80-Sub-Level Curriculum (`UL 1` · `UL 2` · `A1–C2`)**: 10 elaborated sub-levels per tier covering Tourist Pass survival phrases, CEFR fluency tracks, situational dialogues, 10-question sub-level quests, 50-question Bloom's Taxonomy section exams, and 2-level Milestone Mastery exams.
- **Interactive Phonetic Word-Chunking (`1/4×`, `1/2×`, `3/4×`, `1×`)**: Tap any word in a phrase for native script, Latinized phonetic transcription, IPA, syllable stress breakdown, English gloss, and pitch-preserved playback speed control.
- **Searchable Multilingual Dictionary & Writing-System Studios**: Native A–Z / script guides (including Japanese Hiragana/Katakana/Kanji, Korean 40-Jamo Hangul Composer, Mandarin Pinyin/Radicals, Arabic/Hebrew RTL, Cyrillic, and Devanagari) with 10 part-of-speech filters.
- **Culture Music & Sing-Along / Sign-Along Studio**: Curated folk and cultural songs across all 15 hubs with synchronized native lyrics, phonetics, English translations, ASL sign-along glosses/handshapes, Web Audio melody + vocal playback, YouTube embeds, and custom playlist creation.
- **Civic Voter & Volunteer Field Toolkit**: Non-partisan 6-step voter registration intake workflow and 4 community outreach volunteer modules localized across all 15 spoken languages inside the Tourist Pass (`UL 1` / `UL 2`).
- **Offline-First Translation & Multi-Profile Progress**: Deterministic 17-language morphological translation engine, multi-user persistent profiles (`localStorage` + JSON export/import), 7-day streak tracker, and earn-only Learning Points (`★ Pts`).
- **Local-First Voice & AI Agent Cascade**:
  - **GitHub Pages Static Demo**: Runs 100% client-side using filtered OS neural voices (`window.speechSynthesis`), Web Audio API, and deterministic offline translation/linguistic agents with zero backend required.
  - **Full Local Server (`npm run dev`)**: Connects to local Kokoro-82M (`:8880`), Piper ONNX (`:5000`), macOS native 24 kHz speech, Ollama (`:11434`), OpenAI-compatible local servers (`:1234/v1`), and optional cloud API keys (Gemini, ElevenLabs, OpenAI, Anthropic).

---

## Run Locally

**Prerequisites:** Node.js 22+

```bash
# 1. Install dependencies
npm install

# 2. Optional: configure cloud or local endpoints in .env.local
cp .env.example .env.local

# 3. Start full-stack dev server (Vite + Express API)
npm run dev
```

### Build & Verify

```bash
# Typecheck
npm run lint

# Run automated 25-suite user & curriculum test harness
npm test

# Build production bundle
npm run build

# Build static GitHub Pages bundle (/UNL/ base path)
npm run build:pages
```

---

## Architecture & Documentation

- [Architecture & Multi-Agent System](docs/ARCHITECTURE_AND_AGENTS.md)
- [Libraries & Architecture Guide](docs/LIBRARIES_AND_ARCHITECTURE_GUIDE.md)
- [Local Agents Setup (macOS & Linux)](docs/LOCAL_AGENTS_MAC_LINUX_GUIDE.md)
- [Debugging & Root-Cause Analysis](docs/ISSUES.md)
- [Product Roadmap](docs/ROADMAP.md)
