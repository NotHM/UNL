# GlobalPulse Libraries, Runtime Usage & System Architecture Guide

## 1. Executive Summary
GlobalPulse is a full-stack, offline-resilient multilingual language mastery, civic field outreach, and cultural intelligence platform built with **React 19**, **TypeScript 5.8**, **Express 4**, **Vite 6**, **Tailwind CSS 4**, and the **Google GenAI SDK (`@google/genai`)**.

The platform supports **17 total language modalities**:
- **15 Spoken Languages & Country Hubs**: English (`EN` · `us`), Spanish (`ES` · `es`), French (`FR` · `fr`), German (`DE` · `de`), Italian (`IT` · `it`), Portuguese (`PT` · `br`), Japanese (`JA` · `jp`), Korean (`KO` · `kr`), Mandarin Chinese (`ZH` · `cn`), Arabic (`AR` · `sa`), Hindi (`HI` · `in`), Russian (`RU` · `ru`), Ukrainian (`UK` · `ua`), Dutch (`NL` · `nl`), and Hebrew (`HE` · `il`).
- **2 Accessible Tactile/Visual Modalities**: American Sign Language (`ASL`) and Unified Grade-1/Grade-2 6-Dot Tactile Braille (`BRL`).

---

## 2. Complete Library Catalog: How, Where & When Each Library Is Used

### 2.1 Runtime Dependencies (`dependencies` in `package.json`)

| Library | Version | Layer | Where Used | How & When It Is Used |
| :--- | :--- | :--- | :--- | :--- |
| **`react`** & **`react-dom`** | `^19.0.0` | Client UI | `/src/main.tsx`, `/src/App.tsx`, `/src/components/*`, `/src/views/*` | Powers the single-page reactive state graph (`useState`, `useMemo`, `useEffect`, `useRef`). Manages the 5 primary workspace modes (`Learn`, `Dictionary`, `Translate`, `Culture`, `Travel`), the 80 interactive CEFR sub-level studios (`UL1.1`–`C2.10`), the 15-language Voter Registration & Volunteer Studio, and the real-time acoustic equalizer UI. |
| **`@google/genai`** | `^1.29.0` | Server-Only (`server.ts`) | `/server.ts` | **Strictly server-side** (never imported in client code to protect `GEMINI_API_KEY`). Invoked on-demand in three Express routes:<br>1. `POST /api/stt/transcribe` — Calls **`gemini-3.5-transcribe`** with base64 microphone audio (`inlineData`) for multilingual speech-to-text transcription.<br>2. `POST /api/voice/synthesize` — Calls **`gemini-3.8-flash-lite-tts`** (`Modality.AUDIO`) to synthesize natural neural speech and caches the canonical `1.0×` WAV clip on disk.<br>3. `POST /api/agent/chat` — Calls **`gemini-3.8-flash`** for cultural roleplay dialogue and grammar tutoring. |
| **`express`** | `^4.21.2` | Backend Server | `/server.ts` | Hosts the unified HTTP server on port `3000`. Mounts JSON body parsing (`limit: '15mb'` for base64 audio payloads), serves `/api/health`, `/api/stt/transcribe`, `/api/voice/*`, and `/api/agent/*`, and mounts `vite.middlewares` in development or static `dist/` in production. |
| **`lucide-react`** | `^0.546.0` | Client UI | Iconography & UI controls | Provides accessible, tree-shakable vector icons alongside FontAwesome classes for audio controls, microphone indicators, and navigation badges. |
| **`motion`** | `^12.23.24` | Client UI | Smooth transitions & 3D cards | Provides hardware-accelerated layout and card flip transitions in the 3D Flashcard deck and modal drawers. |
| **`dotenv`** | `^17.2.3` | Server Config | `/server.ts`, `vite.config.ts` | Loads environment variables (`GEMINI_API_KEY`, `PORT`, optional provider keys) from `.env` at server startup before initializing Express routes. |

---

### 2.2 Build, Styling & Verification Dependencies (`devDependencies` in `package.json`)

| Library | Version | Purpose | How & When It Is Used |
| :--- | :--- | :--- | :--- |
| **`vite`** & **`@vitejs/plugin-react`** | `^6.2.0` / `^5.0.4` | Frontend Bundler & Dev Middleware | Bundles the React TypeScript application (`npm run build`) and provides hot middleware mounted inside `server.ts` during development. |
| **`tailwindcss`** & **`@tailwindcss/vite`** | `^4.1.14` | Styling Engine | Imported via `@import "tailwindcss";` in `/src/index.css`. Compiles utility classes at build time for dark-mode glassmorphism (`glass-panel`, `glass-card`), responsive grids, and extra-large tactile Braille matrices. |
| **`typescript`** | `~5.8.2` | Static Type Checker | Executed via `npm run lint` (`tsc --noEmit`) to verify strict type safety across all 80 sub-levels, 17 language schemas, and Express API payloads. |
| **`tsx`** | `^4.21.0` | TypeScript Runtime Executor | Executes `/server.ts` directly (`npm run dev`) and runs the 390+ assertion automated test suite (`npx tsx tests/app.user.test.ts`). |

---

### 2.3 Native Browser & Node.js Platform APIs Used

| Platform API | File(s) | How & When It Is Used |
| :--- | :--- | :--- |
| **`navigator.mediaDevices.getUserMedia` + `MediaRecorder`** | `/src/services/audioRecorderAndSttService.ts` | Activated when the user clicks **Record & Analyze** (in 3D Flashcards, Sub-Level Studio, or Voter/Volunteer Studio) or **Start Live Mic** (in Translate Live Speech). Captures real microphone audio chunks (`audio/webm;codecs=opus` or `audio/mp4`) with echo cancellation and noise suppression enabled. |
| **Web Audio API (`AudioContext`, `AnalyserNode`, `createBuffer`)** | `/src/services/audioRecorderAndSttService.ts`, `/src/services/phononEngine.ts`, `/src/services/voiceAndAgentProviderService.ts` | Used in two places:<br>1. **Input Analysis**: Computes real-time RMS volume (`dB`), autocorrelation fundamental frequency (`Hz`), voice activity ratio, and 8-band frequency bars at ~60fps during microphone recording.<br>2. **Output Synthesis**: Plays pitch-preserved neural audio (`preservesPitch = true`) at `0.25×`, `0.5×`, `0.75×`, and `1.0×` speeds, and synthesizes harmonic formant WAV buffers when running in headless/offline environments. |
| **Web Speech API (`SpeechRecognition` / `webkitSpeechRecognition` & `speechSynthesis`)** | `/src/services/audioRecorderAndSttService.ts`, `/src/services/phononEngine.ts` | Runs in parallel with `MediaRecorder` to provide instant live interim transcripts in the UI while the recorded audio blob is dispatched to `/api/stt/transcribe` (`gemini-3.5-transcribe`) for high-accuracy final verification. `speechSynthesis` provides localized neural browser voices filtered against novelty/robotic voices. |
| **`IndexedDB` (`globalpulse_voice_audio_cache_v1`)** | `/src/services/voiceAndAgentProviderService.ts` | Persists canonical `1.0×` neural voice audio blobs on the client so repeated word chunks, flashcards, and speed changes (`1/4×`–`1×`) play instantaneously with zero redundant API calls. |
| **`localStorage` (`globalpulse_profiles_v2`)** | `/src/services/profileStorageService.ts` | Persists multi-user learner profiles, Main Source Language (`EN` default), App-Level Braille toggle, earned `★ Pts`, CEFR score (`10–160`), and completed quizzes/exams. |

---

## 3. High-Level System Architecture & Data-Flow Diagrams

### 3.1 Four-Layer Full-Stack Architecture

```text
+---------------------------------------------------------------------------------------------------+
|                                   1. PRESENTATION LAYER (React 19)                                |
|  /src/App.tsx  |  SubLevelInteractiveView  |  VoterAndVolunteerToolkitView  |  TranslateView      |
|  DictionaryView (Lexicon + 3-Script JA / Hangul / Pinyin Alphabet Studio)   |  BloomsTaxonomyQuiz |
+-------------------------------------------------+-------------------------------------------------+
                                                  |
                                                  v
+---------------------------------------------------------------------------------------------------+
|                                    2. CLIENT SERVICE LAYER                                        |
|  - audioRecorderAndSttService.ts (MediaRecorder + Web Audio AnalyserNode + WAV Fallback + Replay) |
|  - voiceAndAgentProviderService.ts (2-Tier IndexedDB + Disk Cache, 1/4x-1x Pitch-Preserved Audio) |
|  - phononEngine.ts (Levenshtein + Acoustic Formant Grading, Novelty Voice Filtering)              |
|  - translationEngine.ts (17-Language UNL Morphological & Phrase-Bank Translation)                 |
+-------------------------------------------------+-------------------------------------------------+
                                                  |
                        HTTP JSON Proxy (/api/*)  |  (Zero API Keys in Browser)
                                                  v
+---------------------------------------------------------------------------------------------------+
|                              3. EXPRESS BACKEND SERVER (/server.ts)                               |
|  - POST /api/stt/transcribe   ---> @google/genai (gemini-3.5-transcribe)                          |
|  - POST /api/voice/synthesize ---> @google/genai (gemini-3.8-flash-lite-tts) + .cache/voice-audio |
|  - POST /api/agent/chat       ---> @google/genai (gemini-3.8-flash) + Local Ollama/vLLM Proxy     |
+-------------------------------------------------+-------------------------------------------------+
                                                  |
                                                  v
+---------------------------------------------------------------------------------------------------+
|                          4. DETERMINISTIC MULTILINGUAL DATA LAYER (/src/data/)                    |
|  - unlEngine.ts (17 Languages + validateAllLanguageSettings() Synchronizer)                       |
|  - globalPulseData.ts (15 Country Hubs: ES, FR, DE, IT, PT, JA, KO, ZH, AR, HI, RU, UK, NL, HE, EN)|
|  - subLevelMultilingualCorpus.ts & advancedSubLevelMultilingualCorpus.ts (80 Sub-Levels x 15 Langs)|
|  - voterAndVolunteerCurriculumData.ts (6-Step Voter Intake + 4 Volunteer Modules x 15 Languages)  |
|  - alphabetAndLexiconData.ts (Full Native Scripts: 3-System JA, Hangul, Pinyin, RU 33, AR 28, etc.)|
+---------------------------------------------------------------------------------------------------+
```

---

### 3.2 Record & Analyze + Live Speech Translation Pipeline

```text
[User Clicks "Record & Analyze" or "Start Live Mic"]
        |
        +---> 1. navigator.mediaDevices.getUserMedia({ audio: true })
        |        - Starts MediaRecorder (captures audio/webm or audio/mp4 chunks)
        |        - Connects Web Audio API AnalyserNode (streams live RMS dB, Pitch Hz, 8-bar spectrum)
        |        - Starts parallel Browser SpeechRecognition for live interim transcript preview
        |        - Creates replayable Blob URL (or playable 16-bit PCM harmonic WAV in sandboxed CI)
        |
[User Clicks "Stop & Grade" or "Stop & Translate"]
        |
        +---> 2. Encodes recorded audio Blob to Base64
        |
        +---> 3. POST /api/stt/transcribe { audioBase64, mimeType, langCode, expectedPhrase }
        |        - Server invokes @google/genai model 'gemini-3.5-transcribe'
        |        - Returns { transcript, confidence, provider }
        |
        +---> 4A. In Pronunciation Studio (Flashcards / Sub-Level / Voter & Volunteer):
        |         - Calls phononSpeechEngine.evaluatePronunciation(expected, transcript, langCode)
        |         - Blends text similarity + acoustic voice activity + pitch contour
        |         - Enables "Replay My Recording" button and awards ★ Pts
        |
        +---> 4B. In Translate Live Speech (TranslateView Mode 2):
                  - Sets sourceText = transcript
                  - Runs translateWithFullAccuracy(transcript, srcLang, tgtLang)
                  - Automatically speaks translated target phrase via phononSpeechEngine
```

---

## 4. Language Settings Validation & 17-Language Synchronization

`validateAllLanguageSettings()` in `/src/data/unlEngine.ts` enforces five strict invariants across the entire codebase:
1. **All 17 Languages Registered**: `EN, ES, FR, DE, IT, PT, JA, KO, ZH, AR, HI, RU, UK, NL, HE, ASL, BRL` exist in `LANGUAGES` with non-empty `bcp47` locale, `script`, `prosody`, `pitch`, `rate`, and `baseHz`.
2. **All 15 Spoken Languages Linked to Country Hubs**: Every spoken language in `LANGUAGES` maps 1-to-1 to a Country Hub in `GLOBAL_PULSE_COUNTRIES` (`us, es, fr, de, it, br, jp, kr, cn, sa, in, ru, ua, nl, il`).
3. **Every Country Hub Has a Valid `langCode`**: Every entry in `GLOBAL_PULSE_COUNTRIES` resolves to a valid spoken language in `LANGUAGES`.
4. **UL1 & UL2 15-Language Completeness**: All 20 Tourist Pass sub-levels (`ul1-1`–`ul1-10`, `ul2-1`–`ul2-10`), all 6 Voter Registration steps, and all 4 Volunteer Communication modules resolve native scripts and pure ASCII hyphenated phonetics for all 15 spoken languages.
5. **UI Settings Synchronization**: Selecting a Country Hub in the sidebar, switching the Main Source Language in `ModelSettingsModal`, or switching the field language in `VoterAndVolunteerToolkitView` updates the active language state consistently across Learn, Dictionary, Translate, Culture, and Travel views.
