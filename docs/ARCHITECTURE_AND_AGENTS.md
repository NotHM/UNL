# Architecture & Hierarchical Multi-Agent System

## 1. Architectural Overview
GlobalPulse is architected as a modular full-stack TypeScript application (`server.ts` + Vite React 19 SPA) designed for deterministic offline resilience, 17-language synchronization, civic voter/volunteer field readiness, and real-time neural voice/agent extensibility:

- **Presentation Layer (`/src/App.tsx`, `/src/views/`, `/src/components/`)**:
  - Enforces a Zen, non-redundant layout with a single top navigation bar on desktop and a compact bottom bar on mobile/tablet.
  - Embeds `<PhoneticChunkPlayer />` across all linguistic surfaces so any phrase can be decomposed into clickable word chunks and played at `1/4×`, `1/2×`, `3/4×`, or `1×` speed.
  - Embeds `<VoterAndVolunteerToolkitView />` inside the UL 1 / UL 2 Tourist Pass curriculum so field organizers and volunteers can register a voter (6-step non-partisan workflow) and coordinate community outreach (4 volunteer modules) in any of the 15 spoken languages.
- **Service Layer (`/src/services/`)**:
  - `audioRecorderAndSttService.ts`: Captures real microphone audio via `MediaRecorder` + Web Audio API `AnalyserNode` (live RMS dB level, fundamental pitch Hz, 8-bar frequency spectrum, and replayable audio URL) and dispatches base64 audio to `POST /api/stt/transcribe` (`gemini-3.5-transcribe`).
  - `voiceAndAgentProviderService.ts`: Manages the 2-tier persistent audio cache (Client `IndexedDB` + Server `.cache/voice-audio` disk cache), the natural voice synthesis cascade (`gemini-tts` → `elevenlabs` → `openai-tts` → `local-piper` → `browser-neural`), and the AI agent runtime cascade (`ollama-local` → `openai-local` → `gemini-cloud` → `openai-cloud` → `anthropic-cloud` → `webllm-browser`).
  - `phononEngine.ts` & `translationEngine.ts`: Provide prosody analysis, novelty-voice filtering, acoustic + Levenshtein pronunciation grading, and deterministic 17-language morphological translation.
- **Backend Proxy Layer (`/server.ts`)**:
  - Keeps all cloud API credentials strictly server-side.
  - Exposes `POST /api/stt/transcribe` (`gemini-3.5-transcribe`), `POST /api/voice/synthesize` (`gemini-3.8-flash-lite-tts`), and `POST /api/agent/chat` (`gemini-3.8-flash`).
- **Data Layer (`/src/data/`)**:
  - `unlEngine.ts`: Defines all 17 languages (`EN, ES, FR, DE, IT, PT, JA, KO, ZH, AR, HI, RU, UK, NL, HE, ASL, BRL`) and exports `validateAllLanguageSettings()`.
  - `cefrCurriculumData.ts`, `subLevelMultilingualCorpus.ts`, & `advancedSubLevelMultilingualCorpus.ts`: Complete 80-sub-level curriculum (`UL 1.1–1.10`, `UL 2.1–2.10`, `A1.1–C2.10`) across all 15 spoken languages.
  - `voterAndVolunteerCurriculumData.ts`: Complete 6-step Voter Registration intake workflow and 4-module Volunteer Communication field playbook across all 15 spoken languages.
  - `alphabetAndLexiconData.ts` & `dictionaryData.ts`: Complete native scripts (including Japanese 3-writing-system Hiragana/Katakana/Kanji studio, Korean Hangul Jamo + syllable composition, Mandarin Pinyin initials/finals/tones, Russian 33-letter Cyrillic, Arabic 28-letter abjad, Hebrew 22-letter aleph-bet) and `chunkPhraseIntoPhoneticWords()`.
  - `globalPulseData.ts`: 15 global country hubs (`kr, jp, cn, es, fr, de, nl, us, sa, ru, il, ua, it, br, in`) with Hofstede cultural matrices, roleplay activities, quizzes, and travel briefings.

For a complete library-by-library breakdown and data-flow diagrams, see **`/docs/LIBRARIES_AND_ARCHITECTURE_GUIDE.md`**.

---

## 2. Background Hierarchical Multi-Agent System (`/src/agents/hierarchy.ts`)

All agents run strictly in the background (`window.__GLOBALPULSE_AGENTS__`) with zero UI clutter. Every domain agent manages two dedicated sub-agents:
1. **`AppReviewSubAgent`**: Continuously audits domain invariants and executes self-healing remediations (`applyStateChange`).
2. **`ProgressiveChangelogSubAgent`**: Records structured, timestamped progressive changelog entries for every state change, provider swap, and review remediation.

### Agent Hierarchy Tree (20 Domain Agents + 40 Sub-Agents = 60 Total Agents)
- **`GlobalPulseOrchestratorAgent` (`agent.root.orchestrator`)**
  - **`ViewLayerAgent` (`agent.layer.views`)**
    - `LearnViewAgent` (`agent.view.learn`) — Enforces Spanish (`es`) default, Learn bar closed by default, and 80-sub-level + Voter/Volunteer studio integrity.
    - `DictionaryViewAgent` (`agent.view.dictionary`) — Audits searchable lexicon, POS/CEFR filters, full native alphabets, and word chunking.
    - `TranslateViewAgent` (`agent.view.translate`) — Supervises Text/Live Speech/Audio/Video translation, real `MediaRecorder` + STT pipeline, and Source/Target Braille toggles.
    - `CultureViewAgent` (`agent.view.culture`) — Supervises 6 cultural sub-views and Hofstede dimensions across 15 country hubs.
    - `ActivitiesViewAgent` (`agent.view.activities`) — Supervises cultural roleplay scenarios.
    - `PracticeTestViewAgent` (`agent.view.practice_test`) — Supervises 50-question CEFR section exams, 2-level milestone exams, and live AI partner conversation.
    - `TravelViewAgent` (`agent.view.travel`) — Supervises destination briefings and survival phrasebooks.
  - **`ServiceLayerAgent` (`agent.layer.services`)**
    - `VoiceSynthesisServiceAgent` (`agent.service.voice_tts`) — Guarantees natural non-robotic voices, pitch-preserved speed scaling, and 2-tier audio caching.
    - `LocalLLMServiceAgent` (`agent.service.local_llm`) — Manages local Ollama, LM Studio/vLLM, WebLLM, and cloud agent failover.
    - `DictionaryServiceAgent` (`agent.service.dictionary`) — Manages word-level phonetic tokenization and IPA lookup.
    - `PointsLedgerServiceAgent` (`agent.service.points_ledger`) — Enforces strictly earn-only Learning Points (`★ Pts`) and blocks any crypto/spending mechanics.
  - **`ComponentLayerAgent` (`agent.layer.components`)**
    - `PhoneticChunkPlayerAgent` (`agent.component.phonetic_chunk_player`) — Verifies `1/4×`, `1/2×`, `3/4×`, and `1×` speed menu and word-chunk click handlers.
    - `BrailleAslAccessibilityAgent` (`agent.component.braille_asl`) — Audits 6-dot tactile Braille and ASL fingerspelling components.
    - `TopNavBarAgent` (`agent.component.top_navbar`) — Prevents redundant navigation bars.
    - `ProviderSettingsAgent` (`agent.component.provider_settings`) — Audits live provider health checks, 17-language synchronization, and instant swapping.
  - **`DataLayerAgent` (`agent.layer.data`)** — Verifies CEFR `A1–C2`, Tourist Pass `UL 1 / UL 2`, Voter Registration & Volunteer modules, and 15-country cultural datasets.
