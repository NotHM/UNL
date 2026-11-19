# GlobalPulse Product Roadmap

## Vision
**GlobalPulse** is a Steve Jobs / Apple-simple, Zen language acquisition, cultural intelligence, interactive phonetic dictionary, multimodal translation, and travel studio. It prioritizes **natural non-robotic voices**, **interactive word-by-word phonetic chunking (`1/4×`, `1/2×`, `3/4×`, `1×` speed)**, **local-first AI agents with automatic cloud fallbacks**, and **strictly earn-only Learning Points (`★ Pts`)**.

---

## Phase 1: Zen Core & Phonetic Mastery (Current Release — Q4 2026)
- **Apple-Simple Zen Navigation**: Single top header on desktop + responsive mobile bottom tab bar (`Learn`, `Dictionary`, `Translate`, `Culture`, `Activities`, `Tests`, `Practice`, `Travel`) with zero redundant navigation footers.
- **Spanish Default & Collapsed Curriculum Drawer**: Launches cleanly into Spain/Spanish (`es` / `ES`) with the Learn curriculum drawer closed by default.
- **Interactive Phonetic Word-Chunking Player (`PhoneticChunkPlayer`)**:
  - Splits every phrase across all views into clickable word tokens with native script, phonetic transcription, IPA, syllable stress breakdown, and English gloss.
  - Pitch-preserved playback speed menu supporting **`1/4×` (`0.25x`), `1/2×` (`0.5x`), `3/4×` (`0.75x`), and `1×` (`1.0x`)** speeds.
- **Natural Neural Voice Pipeline & Settings Failover**:
  - Server-side **Gemini Neural TTS (`gemini-3.8-flash-lite-tts`)** primary, with automatic fallback and 1-click swapping in Settings for **ElevenLabs Multilingual v2**, **OpenAI HD TTS (`tts-1-hd`)**, **Local Piper Neural TTS (`http://localhost:5000`)**, and **High-Definition OS Neural Voices** (blocking all robotic novelty voices).
- **Local & Cloud AI Agent Runtime Manager**:
  - Live connection verification (`Test & Verify`) and instant swapping between **Local Ollama (`http://localhost:11434`)**, **Local OpenAI-compatible servers (`LM Studio / vLLM / llama.cpp` at `http://localhost:1234/v1`)**, **In-Browser WebLLM**, and cloud fallbacks (**Gemini 3.8 Flash**, **OpenAI**, **Anthropic**).
- **Full Searchable Phonetic Dictionary**:
  - Instant search by native word, English meaning, IPA, part of speech, and CEFR tier (`UL1–C2`), complete with grammar notes, cultural tips, and contextual sentence chunking.
- **Earn-Only Learning Points (`★ Pts`)**:
  - Zero crypto, wallets, or token spending. Users strictly earn cumulative points for learning milestones.

---

## Phase 2: Offline Travel Packs & Acoustic Pronunciation Coaching (Q1 2027)
- **Downloadable City & Regional Dialect Packs**:
  - Offline IndexedDB caching for regional Spanish (Madrid, Mexico City, Buenos Aires, Bogotá), Japanese (Tokyo, Kansai), Arabic (MSA, Levantine, Gulf), and French (Paris, Québec).
- **Real-Time Pitch-Contour Shadowing**:
  - Visual F0 pitch curve comparison between the learner's microphone input and the native neural speaker at `1/2×` and `3/4×` speeds.
- **Camera Menu & Street Sign Lens**:
  - Point-and-tap optical word chunking on physical restaurant menus, train boards, and pharmacy labels.

---

## Phase 3: Classroom, Enterprise Diplomatic & Cross-App Ecosystem Sync (Q2–Q3 2027)
- **Cross-App Earn-Only Points Bridge**:
  - Read-only signed attestation export allowing learners to carry their verified GlobalPulse Learning Points (`★ Pts`) and CEFR mastery credentials into partner ecosystem applications.
- **Study Abroad & Humanitarian Field Cohorts**:
  - Instructor dashboards for universities, medical brigades, and hospitality teams using the **Tourist Pass (`UL 1 / UL 2`)** and **CEFR `A1–C2`** curriculum tracks.
- **Expanded 24-Language Matrix**:
  - Addition of Portuguese, Italian, Swahili, Hindi, Vietnamese, Tagalog, Turkish, Polish, Thai, Indonesian, Greek, and Swedish.
