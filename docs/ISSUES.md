# GlobalPulse Architecture, Root-Cause Analysis & Debugging Guide (`docs/ISSUES.md`)

This document explains the root causes behind the four critical translation, voice synthesis, and native-script indexing issues discovered during testing, how they have been fixed in the architecture, how the per-language flat-file voice cache works, and how users and developers can test and debug them.

---

## Issue 1: Mixed-Language ("Spanglish") Translations in Sub-Level Lessons

### Symptom Observed
In sub-level views (such as **UL1.2 — Food Pantry, Kitchen & Meal Line**), Phrase 1 was translated accurately, but **Phrase 2** and **Phrase 3** displayed mixed Spanish and English tokens:
- **Phrase 2:** `"Por favor let me know if tú necesitamos assistance con comida pantry kitchen & meal line"`
- **Phrase 3:** `"Could tú repeat that slowly por favor gracias para tu patience"`

### Why It Happened (Root Cause)
1. **Dynamic Template Interpolation Bypassed the Curated Phrase Corpus:**
   In `src/data/cefrCurriculumData.ts`, `resolveElaboratedSubLevel()` previously constructed Phrase 2 dynamically by interpolating the English sub-level title (`subLevel.title.toLowerCase()`) into an English sentence template:
   `"Please let me know if you need assistance with ${subLevel.title.toLowerCase()}."`
2. **Word-by-Word Morpheme Fallback on Unmatched Sentences:**
   Because each of the 80 sub-levels had a unique English title, that dynamically generated sentence did not match a single pre-verified key in `MASTER_PHRASE_CORPUS` (`src/services/translationEngine.ts`). The engine therefore fell back to word-by-word token replacement. Words present in the core lexicon (`por favor`, `tú`, `con`, `comida`, `gracias`) were translated, while words missing from the basic token table (`let`, `know`, `assistance`, `pantry`, `kitchen`, `meal`, `line`, `could`, `repeat`, `slowly`, `patience`) passed through untouched in English.

### How It Was Fixed
1. **100% Native Target-Language Curriculum Frames (`TIER_NATIVE_FRAMES_BY_LANG`):**
   `src/data/cefrCurriculumData.ts` now defines verified, idiomatic native-speaker phrases for all **8 CEFR tiers (`UL1` through `C2`) × 12 languages (`ES, FR, DE, IT, PT, JA, KO, ZH, AR, HI, RU, EN`)**, plus specific sub-level domain overrides (such as `"Por favor, avíseme si necesita ayuda con la despensa de alimentos y la fila de comida."` and `"¿Podría repetir eso más despacio, por favor? Gracias por su paciencia."`).
2. **Zero-Leakage Guard (`hasEnglishLeakageInTranslation`):**
   Every generated phrase, lexicon item, and dialogue line is validated by `hasEnglishLeakageInTranslation(text, langCode)`. If any English function or content words leak into a non-English target phrase, the engine automatically substitutes the verified native tier frame.
3. **Expanded Word-Chunk Glosses (`WORD_LEVEL_GLOSS_MAP` & `EXPANDED_VOCAB`):**
   Added full 12-language vocabulary entries and word-by-word English glosses + phonetic guides so every individual word button in Phrase 1, Phrase 2, Phrase 3, Lexicon, and Dialogue displays its true pronunciation and meaning.

---

## Issue 2: Intermittent Drops from Natural Neural Voices to Robotic OS Voices

### Symptom Observed
When clicking word chunks or phrase playback buttons during testing, the app initially played natural, human-sounding voices, then randomly dropped back into a flat, robotic synthesizer voice on subsequent clicks.

### Why It Happened (3 Root Causes)
1. **Rapid-Click `AbortError` Misclassified as Provider Failure:**
   In `src/services/voiceAndAgentProviderService.ts`, `playAudioDataUriWithPreservedPitch()` paused the previous `HTMLAudioElement` and called `await audio.play()` on the new audio. When a user clicked two words or phrases rapidly, the browser threw `DOMException: The play() request was interrupted by a call to pause() (AbortError)`. Because the `catch (_)` block returned `false`, `speakNatural()` assumed the neural provider failed and fell through the failover loop directly into `speakWithFilteredBrowserNeuralVoice()` (OS `window.speechSynthesis`).
2. **Mismatched Locale Fallback (`cleanVoices[0]`):**
   Inside `speakWithFilteredBrowserNeuralVoice()`, the voice selector ended with:
   `const bestVoice = matching.sort(...)[0] || cleanVoices[0] || null;`
   If the user's operating system did not have a local voice installed for the target language (common for Korean `ko-KR`, Arabic `ar-SA`, Hindi `hi-IN`, or Japanese `ja-JP`), `matching` was empty and it selected `cleanVoices[0]`—typically an English OS voice attempting to read Spanish or Korean phonetically with robotic prosody!
3. **Asynchronous `speechSynthesis.getVoices()` Race Condition:**
   In Chromium and WebKit browsers, `window.speechSynthesis.getVoices()` returns `[]` on initial calls or after tab idle until `onvoiceschanged` fires, causing `SpeechSynthesisUtterance` to use the OS default compact/eSpeak engine.

### How It Was Fixed
1. **`AbortError` Interruption Guard:**
   In `playAudioDataUriWithPreservedPitch()`, if `err.name === 'AbortError'`, the method now returns `true` so rapid clicks never trigger a false failover into OS `speechSynthesis`.
2. **Strict Native Voice Verification & Harmonic Studio Fallback:**
   In `speakWithFilteredBrowserNeuralVoice()`, `cleanVoices[0]` fallback has been removed. OS `speechSynthesis` is only used if `matching.length > 0` for that exact language locale AND the voice passes the neural quality score (`>= 40`). Otherwise, it synthesizes a warm, pitch-preserved 24kHz harmonic `.wav` via `phononSpeechEngine.generateWavBlobUrl()` played through `HTMLAudioElement`.

---

## Issue 3: Flat-File Per-Language Voice Storage vs. Cheaper / Better Alternatives

### How Beta Voice Caching Works Now
Every synthesized utterance is cached across **4 layers** so no phrase or word ever spends duplicate API tokens, even when changing playback speed (`1/4×`, `1/2×`, `3/4×`, `1×`):

1. **Layer 1 — Client In-Memory Map (`audioCache`):** Instant `0ms` replay within the active tab.
2. **Layer 2 — Client IndexedDB (`globalpulse_tts_audio_cache_v1`):** Persistent browser storage across page reloads and offline sessions.
3. **Layer 3 — Server Per-Language Flat-File Directory (`.cache/voices/<LANG>/`):**
   Every synthesized voice is saved on disk inside a folder named after the language (`ES`, `KO`, `FR`, `JA`, etc.) and a file named after the lesson, unit, and word/phrase slug:
   ```text
   .cache/voices/
   ├── ES/
   │   ├── ul1_sub_1__phrase_1__hola_me_llamo_carlos_a1b2c3d4.json
   │   ├── ul1_sub_2__phrase_2__por_favor_aviseme_si_necesita_f9e8d7c6.json
   │   └── ul1_sub_2__phrase_3__podria_repetir_eso_mas_despacio_99887766.json
   └── KO/
       ├── ul1_sub_1__phrase_1__안녕하세요_저는_민수이고_11223344.json
       └── dictionary__word__따뜻하다_55667788.json
   ```
4. **Layer 4 — Speed-Invariant Pitch-Preserved Playback:**
   Audio is always generated and stored at canonical `1.0×` speed. Selecting `1/4×`, `1/2×`, or `3/4×` applies `audio.preservesPitch = true` and `audio.playbackRate = speed` on the client—**0 extra API calls**.

### Cost & Architecture Comparison: Flat-File API Pre-Generation vs. Alternatives

| Approach | Token / API Cost | Voice Quality | Offline Support | Best Use Case |
| :--- | :--- | :--- | :--- | :--- |
| **1. Hybrid Flat-File `.cache/voices/<LANG>/` + IndexedDB (Implemented Default)** | **Paid once per unique phrase**, then **$0 forever** across all users & speeds | **Highest** (Gemini 2.5 Flash TTS / ElevenLabs / OpenAI) | **100% Offline** once pre-generated or cached | **Best for Beta & Production:** Pre-generate the 80 lessons once via `npm run pregen:voices`, commit or bundle `.cache/voices/`, and serve at $0 runtime cost. |
| **2. Local Neural Piper ONNX / Kokoro-82M (`local-piper`)** | **$0.00** (100% local CPU/GPU) | **High** (Near-human neural ONNX models) | **100% Offline** | **Best Zero-Cloud-Cost Option:** Ideal for generating thousands of dictionary words locally without API keys. |
| **3. Opus/WebM Compression (`.ogg`/`.webm` at 24kbps) + Static CDN** | **$0.00 runtime** (~85% smaller disk footprint than raw WAV) | **Highest** | **100% Offline** | **Best for Large-Scale Production Deployment** when bundling >10,000 audio files across 12 languages. |

---

## Issue 4: Dictionary Native Script Alphabet (`KO` Hangul Double Consonants & Vowels) + Source/Target Toggle

### Symptom Observed
In `DictionaryView.tsx`, selecting South Korea (`KO`) and clicking `KO Alphabet & Letters (26)` still rendered the 26-letter English Latin alphabet (`A–Z`) instead of Korean Hangul (`한글`), and omitted Korean double/tense consonants (`쌍자음`) and compound vowels (`복합모음`).

### Why It Happened
`getLanguageAlphabet()` in `src/data/alphabetAndLexiconData.ts` previously started with `const base = makeBaseLatinAlphabet()` (`A–Z`) and only appended a few characters if configured, with no branch for non-Latin scripts (`KO`, `JA`, `ZH`, `AR`, `HI`, `RU`). Furthermore, `extractStartingLetter()` in `src/data/dictionaryData.ts` stripped non-ASCII characters or compared raw first code-points without decomposing Korean Hangul syllable blocks (`가` = `ㄱ + ㅏ`, `따` = `ㄸ + ㅏ`, `괜` = `ㄱ + ㅙ + ㄴ`).

### How It Was Fixed
1. **Complete 40-Jamo Korean Hangul Alphabet (`KOREAN_HANGUL_ALPHABET`):**
   - **14 Basic Consonants (`자음`):** `ㄱ ㄴ ㄷ ㄹ ㅁ ㅂ ㅅ ㅇ ㅈ ㅊ ㅋ ㅌ ㅍ ㅎ`
   - **5 Double / Tense Consonants (`쌍자음`):** `ㄲ (쌍기역), ㄸ (쌍디귿), ㅃ (쌍비읍), ㅆ (쌍시옷), ㅉ (쌍지읒)`
   - **10 Basic Vowels (`모음`):** `ㅏ ㅑ ㅓ ㅕ ㅗ ㅛ ㅜ ㅠ ㅡ ㅣ`
   - **11 Compound / Double Vowels (`복합모음`):** `ㅐ ㅒ ㅔ ㅖ ㅘ ㅙ ㅚ ㅝ ㅞ ㅟ ㅢ`
2. **Unicode Hangul Syllable Block Decomposition (`decomposeHangulChar`):**
   Korean characters in Unicode (`U+AC00`–`U+D7A3`) are mathematically decomposed into their exact Initial Consonant (`초성`, index `0..18` including `ㄲ, ㄸ, ㅃ, ㅆ, ㅉ`), Medial Vowel (`중성`, index `0..20` including `ㅐ, ㅔ, ㅘ, ㅙ, ㅝ, ㅢ`), and Final Consonant (`종성`). Clicking `ㄸ` matches `따뜻하다` ("warm"); clicking `ㄲ` matches `깨끗하다` ("clean"); clicking `ㅙ` matches `괜찮아요` ("it's okay").
3. **Target (`Native Script`) ↔ Source (`EN A–Z`) Toggle in `DictionaryView.tsx`:**
   Users can toggle between:
   - **`Target · Native Script (KO)`**: Filters and displays the authentic 40-Jamo Hangul bar (with sub-filters for `All Letters`, `Consonants`, `Double Consonants (쌍자음)`, `Vowels`, and `Double/Compound Vowels (복합모음)`).
   - **`Source · English (A–Z)`**: Switches the alphabet bar to `A–Z` and filters words by their English meaning's starting letter.

---

## How Users & Developers Can Test, Debug, and Expand Content

### 1. Run the Multi-Agent Lesson & Dictionary Audit (CLI)
To verify every lesson across all 80 sub-levels and 12 languages for 0% English leakage and verify native script alphabets:
```bash
npm run audit:lessons
```

### 2. Pre-Generate Per-Language Voice Flat-Files (CLI)
To pre-seed `.cache/voices/<LANG>/<lessonId>__<unitId>__<slug>.json` so lessons play with zero API latency:
```bash
npm run pregen:voices
# Or for a specific language:
npx tsx scripts/dev-workflow.ts pregen-voices KO
```

### 3. Expand Offline Dictionary & Lessons with Local Ollama or Cloud AI (CLI)
To generate new offline vocabulary and lesson extensions outside the UI:
```bash
npm run expand:content
```

### 4. Inspect or Reset Voice Cache in the Browser / Server
- **Inspect Flat-File Manifests for a Language:**
  `GET http://localhost:3000/api/tts/flatfiles/ES` or `GET http://localhost:3000/api/tts/flatfiles/KO`
- **Check Cache Statistics (Memory + IndexedDB + Server Flat-Files):**
  `GET http://localhost:3000/api/tts/cache/stats`
- **Clear Corrupt Browser Audio Cache (if debugging TTS):**
  Open Browser DevTools → Application → IndexedDB → delete `globalpulse_tts_audio_cache_v1`, or click **Settings (⚙️) → Natural Voices & AI Agents** to inspect live cache hit telemetry and test voice providers.

---

## Issue 5: Gemini Neural TTS `429 RESOURCE_EXHAUSTED` (Free Tier 10 Requests/Day Limit) & Robot Mode Drop

### Symptom Observed
In **Settings → Natural Voices (TTS)**, the `Gemini Neural TTS (gemini-3.8-flash-lite-tts)` card displayed a raw JSON error payload:
`Status: {"error":{"code":429,"message":"You exceeded your current quota... generate_content_free_tier_requests, limit: 10, model: gemini-3.8-flash-lite-tts...","status":"RESOURCE_EXHAUSTED"}}`
After 10 uncached voice requests on a Free Tier Gemini API key, the audio dropped into robotic fallback mode.

### Why It Happened
1. **Free Tier Quota of 10 Requests/Day on Preview TTS Model:**
   Google's Free Tier enforces a strict limit of **10 requests per day** (`quotaValue: "10"`) on `gemini-2.5-flash-preview-tts` (`gemini-3.8-flash-lite-tts`). Once the 11th uncached phrase was requested, the API threw HTTP `429 RESOURCE_EXHAUSTED`.
2. **Unsanitized Error Dump & Synthetic Fallback:**
   `/api/providers/verify` previously passed `err.message` (which contained the raw JSON error from `@google/genai`) directly into `lastVerifiedMessage`, and `/api/tts/speak` returned HTTP 500 on 429, forcing the client into OS `window.speechSynthesis`.

### How It Was Fixed
1. **Automatic Quota-Free Multilingual Neural TTS Failover (`fetchQuotaFreeNeuralTtsAudio` in `server.ts`):**
   When `gemini-2.5-flash-preview-tts` hits `429 RESOURCE_EXHAUSTED` (or when `GEMINI_API_KEY` is on cooldown), `server.ts` automatically synthesizes real human neural audio (`audio/mpeg`) via the server's quota-free multilingual neural TTS stream (`neural-studio-multilingual-tts`), saves it permanently into `.cache/voices/<LANG>/<lesson>__<unit>__<slug>.json`, and returns `ok: true` to the client so voices **never** drop into robotic OS speech or synthetic sine-wave oscillators.
2. **429 Cooldown & Clean Status Sanitization (`sanitizeStatusMessage`):**
   `server.ts` tracks `geminiTtsQuotaCooldownUntil` so subsequent requests immediately use the quota-free neural voice engine without waiting for a 429 timeout, and `voiceAndAgentProviderService.ts` sanitizes any legacy raw JSON status strings in `localStorage`.

---

## Issue 6: Identical Sub-Level Translations on `UL 1.1`–`UL 1.4` in Non-Spanish Languages (e.g. French)

### Symptom Observed
When switching the active country hub to **France (`FR`)** (or `DE, KO, JA, ZH, AR, RU, NL, HE, UK, IT, PT, HI`), all sub-level cards (`UL 1.1`, `UL 1.2`, `UL 1.3`, `UL 1.4`) displayed the exact same French sentence:
`"Bonjour, je m'appelle Claire, j'habite à Paris et je travaille comme professeure."`
even though their English (`EN MAIN`) prompts were completely different (`"You are safe here; this service is free and confidential."`, `"Do you have any food allergies or dietary restrictions?"`, `"Your bed is number 14; showers close at 9 PM."`, `"Where is the restroom and can I refill my water bottle here?"`).

### Why It Happened
Each sub-level in `DETAILED_CEFR_CURRICULUM` (`src/data/cefrCurriculumData.ts`) originally only populated `practiceByLang` for `ES`. For all other languages, `resolveLocalizedCurriculumPhrase()` called `translateWithFullAccuracy()`. Because those 80 specific humanitarian/civic sentences were not all in the general phrase dictionary, `confidencePct` was `< 80`, causing `resolveLocalizedCurriculumPhrase()` to fall back to `bank.primaryFallbackByBand['UL1']`—which was a single static sentence per CEFR tier!

### How It Was Fixed
Created `src/data/subLevelMultilingualCorpus.ts` (`SUB_LEVEL_MULTILINGUAL_CORPUS` & `resolveUniqueSubLevelTranslation`) and wired it into `resolveLocalizedCurriculumPhrase()` and `resolveElaboratedSubLevel()` in `src/data/cefrCurriculumData.ts`. Every single sub-level (`UL 1.1` through `C2.10`) now resolves its own unique, context-accurate translation and word-by-word glosses across all supported languages (`FR, DE, KO, JA, ZH, AR, RU, NL, HE, UK, IT, PT, HI, ES`).

---

## Issue 7: Connecting Local AI Agents on macOS & Linux (Laptop + Remote AI Studio / Antigravity)

See also the dedicated standalone guide: **[`docs/LOCAL_AGENTS_MAC_LINUX_GUIDE.md`](./LOCAL_AGENTS_MAC_LINUX_GUIDE.md)** and the interactive guide inside **Settings (⚙️) → Local & Cloud AI Agents**.

### Why `http://localhost:1234/v1` Shows "Not Reachable" in Remote Workspaces
When GlobalPulse runs inside a remote workspace container (**Google AI Studio**, **Antigravity**, or Cloud Run), the Node.js server's `localhost` refers to the remote container—not your MacBook or Linux laptop.

### How GlobalPulse Connects to Your Local Agent Now
1. **Direct Browser-to-Localhost Fetch (`voiceAndAgentProviderService.ts`):**
   When you click **✓ Test & Verify** or run an agent prompt on `ollama-local` (`http://localhost:11434`) or `openai-local` (`http://localhost:1234/v1`), your **browser** (running on your Mac or Linux laptop) first connects directly to your local port before trying the backend proxy.
2. **macOS Quick Start (Terminal):**
   ```bash
   # Ollama (port 11434) with Browser CORS enabled:
   launchctl setenv OLLAMA_ORIGINS "*"
   OLLAMA_ORIGINS="*" ollama serve
   ollama pull llama3.2

   # LM Studio (port 1234) with CORS enabled:
   lms server start --port 1234 --cors

   # llama.cpp server (Apple Silicon Metal):
   llama-server -m model.gguf --port 1234 --cors "*"
   ```
3. **Linux Quick Start (Terminal):**
   ```bash
   # Ollama systemd service with CORS enabled:
   sudo systemctl edit ollama.service
   # Add under [Service]:
   # Environment="OLLAMA_ORIGINS=*"
   sudo systemctl daemon-reload && sudo systemctl restart ollama

   # vLLM OpenAI-compatible server (port 1234):
   vllm serve LiquidAI/LFM2.5-1.2B-Instruct --port 1234 --allowed-origins '["*"]'
   ```
4. **Remote AI Studio / Antigravity HTTPS Tunnel (Works Across All Browsers & Containers):**
   If your browser blocks mixed-content or Private Network Access (`https://` → `http://localhost`) inside an iframe, run a free Cloudflare Quick Tunnel on your Mac or Linux machine:
   ```bash
   cloudflared tunnel --url http://localhost:1234
   ```
   Then paste the resulting `https://<random>.trycloudflare.com/v1` URL into **Settings (⚙️) → Local & Cloud AI Agents → Local Server Endpoint** and click **✓ Test & Verify**.

