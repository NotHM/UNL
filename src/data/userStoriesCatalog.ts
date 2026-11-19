export type AppViewTab =
  | 'translate'
  | 'conversation'
  | 'culture'
  | 'accessibility'
  | 'learn'
  | 'hub'
  | 'merchant';

export interface UserStoryItem {
  id: string;
  viewName: string;
  targetTab: AppViewTab;
  title: string;
  userStory: string;
  howUserUsesIt: string;
  expectedOutcome: string;
  puppeteerSnippet: string;
}

export const USER_STORIES_25: UserStoryItem[] = [
  // ==================== VIEW 1: TRANSLATE STUDIO (US-01 to US-05) ====================
  {
    id: 'US-01',
    viewName: 'Translate View',
    targetTab: 'translate',
    title: 'Instant Deterministic Greeting Translation',
    userStory:
      'As a traveler arriving in Sevilla, I want to type "hello how are you" in English and immediately see the accurate Spanish translation "¡Hola! ¿Cómo estás?" with zero cloud latency.',
    howUserUsesIt:
      'I open the Translate tab, select From: English (EN) and To: Spanish (ES), and type or tap "Hello, how are you?".',
    expectedOutcome:
      'Target pane displays "¡Hola! ¿Cómo estás?" with 100% morpheme confidence in <2ms.',
    puppeteerSnippet: `await page.click('[data-testid="phrase-btn-hello-how-are-you"]');
const out = await page.$eval('[data-testid="target-translation-output"]', el => el.textContent);
expect(out).toContain('¡Hola! ¿Cómo estás?');`
  },
  {
    id: 'US-02',
    viewName: 'Translate View',
    targetTab: 'translate',
    title: 'Dual Source & Target Phonetic Stress Guides',
    userStory:
      'As a language learner, I want to see syllable-by-syllable phonetic stress guides for BOTH my source phrase and the target translation so I know which syllables carry primary stress.',
    howUserUsesIt:
      'I look under both the Source input box and Target output box to read "/OH-lah! KOH-moh ehs-TAHS/" and tap individual syllable chips like "TAHS" to hear the isolated vowel resonance.',
    expectedOutcome:
      'Both Source and Target PhoneticGuideBox components render interactive capitalized stress syllables.',
    puppeteerSnippet: `const phonBoxes = await page.$$('button[title*="Primary Stress"]');
expect(phonBoxes.length).toBeGreaterThan(2);
await phonBoxes[0].click();`
  },
  {
    id: 'US-03',
    viewName: 'Translate View',
    targetTab: 'translate',
    title: 'Dual Source & Target Tactile Braille Matrices',
    userStory:
      'As a blind or low-vision user (or accessibility educator), I want 6-dot Liblouis UEB Grade 2 Braille matrices rendered for both the Source language and Target language simultaneously.',
    howUserUsesIt:
      'I inspect the Source Tactile Braille Matrix on the left pane and the Target Tactile Braille Matrix on the right pane, clicking any 6-dot cell to inspect raised dot numbers.',
    expectedOutcome:
      'Both panes display physical 6-dot Braille cells and contracted Grade 2 Unicode Braille strings.',
    puppeteerSnippet: `const brailleCells = await page.$$('.braille-cell-visual');
expect(brailleCells.length).toBeGreaterThan(8);
await brailleCells[0].click();`
  },
  {
    id: 'US-04',
    viewName: 'Translate View',
    targetTab: 'translate',
    title: 'Dynamic Contextual Next-Phrase Recommendations',
    userStory:
      'As a user in a real conversation, after translating a greeting, I want the app to dynamically suggest natural next follow-up phrases (like "Good, thank you, my friend" or asking for water/food).',
    howUserUsesIt:
      'After entering a greeting or hospitality question, I click one of the 4 Dynamic Next-Phrase Recommendation cards at the bottom of the Translate view.',
    expectedOutcome:
      'Clicking a recommended card loads the follow-up phrase into the translator and speaks the target translation.',
    puppeteerSnippet: `const recCards = await page.$$('h3 ::-p-text(Dynamic Next-Phrase)');
expect(recCards.length).toBe(1);`
  },
  {
    id: 'US-05',
    viewName: 'Translate View',
    targetTab: 'translate',
    title: 'Number & Date Spoken Word Normalization',
    userStory:
      'As a user reading out appointments or ticket quantities, I want numerals like "20" and dates like "12/08/2026" automatically normalized into spoken target words ("veinte").',
    howUserUsesIt:
      'I keep the "Normalize numbers" checkbox enabled in the Translate control bar and type a sentence containing numbers or dates.',
    expectedOutcome:
      'Numerals and dates are expanded into natural spoken words in the target language.',
    puppeteerSnippet: `const checkbox = await page.$('input[type="checkbox"]');
expect(checkbox).not.toBeNull();`
  },

  // ==================== VIEW 2: LIVE VOICE & PRONUNCIATION COACH (US-06 to US-09) ====================
  {
    id: 'US-06',
    viewName: 'Live Voice View',
    targetTab: 'conversation',
    title: 'Live Speech Pronunciation & Stress Verification',
    userStory:
      'As a user practicing spoken Spanish, I want the app to listen to my pronunciation and score whether I hit the right words and primary syllable stress.',
    howUserUsesIt:
      'I open the Live Voice tab, tap "Tap to Speak & Check Pronunciation" (or click "✓ Native Stress (98%)"), and review my overall accuracy percentage and syllable-by-syllable Hz chips.',
    expectedOutcome:
      'Displays a 90%+ C1–C2 Native Prosody score with green syllable badges and awards +10 🪙.',
    puppeteerSnippet: `await page.click('button ::-p-text(Live Voice)');
await page.click('button ::-p-text(Native Stress)');`
  },
  {
    id: 'US-07',
    viewName: 'Live Voice View',
    targetTab: 'conversation',
    title: 'Detecting Flat Monotone Stress vs. Mispronunciation',
    userStory:
      'As a learner who speaks in a flat monotone or mispronounces a word, I want specific coaching feedback telling me which syllable needs higher pitch or clearer vowel articulation.',
    howUserUsesIt:
      'I test a flat monotone attempt or mispronounced transcript in the Live Voice coach and tap the amber/red syllable chips to hear the reference vowel formant.',
    expectedOutcome:
      'Highlights specific syllables with Stress Drift (amber) or Missed (red) and displays actionable coaching tips.',
    puppeteerSnippet: `await page.click('button ::-p-text(Flat Monotone Stress)');
await page.click('[data-testid="run-live-voice-tests-btn"]');`
  },
  {
    id: 'US-08',
    viewName: 'Live Voice View',
    targetTab: 'conversation',
    title: 'Natural Studio Voice Personas (Blocking Robotic Novelty Voices)',
    userStory:
      'As a listener, I want natural human-sounding voice personas (Nakul, Elena, Claire, Mateo) and never want ugly robotic browser novelty voices like "Eddy" or "Zarvox".',
    howUserUsesIt:
      'I select my preferred VOICE persona in the Studio deck and click "Generate speech".',
    expectedOutcome:
      'Novelty voices are strictly filtered out and speech plays cleanly without harsh oscillator drone.',
    puppeteerSnippet: `await page.click('button ::-p-text(Generate speech)');`
  },
  {
    id: 'US-09',
    viewName: 'Live Voice View',
    targetTab: 'conversation',
    title: 'Downloadable 16-Bit PCM .WAV Audio Generation',
    userStory:
      'As a traveler heading into an offline mountain corridor, I want to download a real .WAV audio file of my translated phrase so I can play it anytime without internet.',
    howUserUsesIt:
      'In the Live Voice Studio deck, I click the "Download ↓" button on the live audio player bar.',
    expectedOutcome:
      'Generates a valid 22.05kHz 16-bit PCM .WAV Blob URL ready for instant playback or file download.',
    puppeteerSnippet: `const dlLink = await page.$('a[download*=".wav"]');
expect(dlLink).not.toBeNull();`
  },

  // ==================== VIEW 3: CULTURE LEARN, EARN & SPEND (US-10 to US-13) ====================
  {
    id: 'US-10',
    viewName: 'Culture View',
    targetTab: 'culture',
    title: 'Learning Local Cultural Etiquette & Proverbs',
    userStory:
      'As a newcomer to a region, I want to learn local greeting customs, dining etiquette (like "La Sobremesa"), and traditional proverbs with phonetic audio before meeting locals.',
    howUserUsesIt:
      'I open the Culture tab, pick a culture region (Spanish, French, Mandarin, Arabic), read the etiquette cards, listen to the proverb, and answer the comprehension check.',
    expectedOutcome:
      'Verifies my cultural comprehension and awards +25 🪙 (at 1.0x hardware biometric rate).',
    puppeteerSnippet: `await page.click('button ::-p-text(Culture)');
await page.click('[data-testid="complete-culture-lesson-btn"]');`
  },
  {
    id: 'US-11',
    viewName: 'Culture View',
    targetTab: 'culture',
    title: 'Earning Social Currency via Cultural Check-Ins & Quests',
    userStory:
      'As an active community member, I want to earn Social Currency (🪙) by checking into cultural language exchange nights, verifying historic street signage, or hosting beginner tables.',
    howUserUsesIt:
      'Under Step 2 (Earn Social Currency) in the Culture tab, I click "Check In (+30 🪙)" on the Live Spanish Band & Tapas Exchange event.',
    expectedOutcome:
      'My Social Wallet balance increases immediately and records the cultural check-in.',
    puppeteerSnippet: `await page.click('[data-testid="culture-earn-checkin-btn"]');`
  },
  {
    id: 'US-12',
    viewName: 'Culture View',
    targetTab: 'culture',
    title: 'Spending Social Currency on Local Cultural Experiences & Vouchers',
    userStory:
      'As a user who earned UNL credits, I want to spend my coins directly on cultural passes, guided neighborhood dialect walks, or community café mutual aid vouchers.',
    howUserUsesIt:
      'Under Step 3 (Spend Social Currency) in the Culture tab, I click "Spend 50 🪙" on the Tapas & Live Folk Music Exchange Pass.',
    expectedOutcome:
      'Deducts 50 🪙 from my wallet, marks the cultural pass as Redeemed ✓, and logs the P2P ledger entry.',
    puppeteerSnippet: `await page.click('[data-testid="culture-spend-spend_tapas-btn"]');`
  },
  {
    id: 'US-13',
    viewName: 'Culture View',
    targetTab: 'culture',
    title: 'Inspecting "The Table" Purchasing Power Parity (PPP) & 100-Txn Ledger',
    userStory:
      'As a user traveling between Geneva, Sevilla, Kyiv, Seoul, and Cairo, I want to inspect "The Table" to see how UNL credits anchor real-world essentials at 0.00% dilution.',
    howUserUsesIt:
      'I click "View The Table (PPP & 100-Txns)" in the Culture tab or top telemetry bar to compare essential basket prices and search the 100-transaction ledger.',
    expectedOutcome:
      'Opens "The Table" modal with 6 global PPP benchmarks and 100 searchable mesh transactions.',
    puppeteerSnippet: `await page.click('[data-testid="culture-open-table-ppp-btn"]');`
  },

  // ==================== VIEW 4: ACCESSIBILITY (BRAILLE & ASL) (US-14 to US-15) ====================
  {
    id: 'US-14',
    viewName: 'Braille & ASL View',
    targetTab: 'accessibility',
    title: 'Interactive 6-Dot Tactile Braille Inspector (Grade 1 & Grade 2)',
    userStory:
      'As an accessibility user, I want to switch between Liblouis UEB Grade 2 contracted Braille and Grade 1 uncontracted Braille and tap any cell to hear tactile audio readback.',
    howUserUsesIt:
      'I open the Braille & ASL tab, type a phrase, toggle the Grade selector, and click any 6-dot cell.',
    expectedOutcome:
      'Displays the raised dot numbers (Dots 1–6) and copies Unicode Braille to clipboard on demand.',
    puppeteerSnippet: `await page.click('button ::-p-text(Braille & ASL)');`
  },
  {
    id: 'US-15',
    viewName: 'Braille & ASL View',
    targetTab: 'accessibility',
    title: 'ASL Spatial Topic-Comment Gloss & Non-Manual Marker Translation',
    userStory:
      'As a Deaf or ASL learner, I want English sentences converted into authentic ASL Topic-Comment gloss with facial non-manual markers like (brow-raise).',
    howUserUsesIt:
      'I view Section 2 of the Braille & ASL tab to read the spatial ASL gloss output for my active phrase.',
    expectedOutcome:
      'Outputs bracketed ASL sign glosses and non-manual grammatical markers.',
    puppeteerSnippet: `const aslText = await page.$eval('body', el => el.innerText);
expect(aslText).toContain('ASL');`
  },

  // ==================== VIEW 5: CEFR LEARN VIEW (A1–C2) (US-16 to US-18) ====================
  {
    id: 'US-16',
    viewName: 'CEFR Learn View',
    targetTab: 'learn',
    title: 'Interactive 6-Level CEFR Curriculum Matrix (A1 to C2)',
    userStory:
      'As a structured student, I want to compare all 6 official CEFR levels (A1, A2, B1, B2, C1, C2) across Communication Skills, Key Grammar & Vocabulary, and Exam Tasks.',
    howUserUsesIt:
      'I open the CEFR Learn tab, review the 6-level curriculum table, and click "Practice Level" on any row from A1 Beginner to C2 Mastery.',
    expectedOutcome:
      'Loads the selected CEFR level into the interactive Practice Lab.',
    puppeteerSnippet: `await page.click('button ::-p-text(CEFR Learn)');`
  },
  {
    id: 'US-17',
    viewName: 'CEFR Learn View',
    targetTab: 'learn',
    title: 'CEFR Level Mock Exam Quiz & Rank Progression',
    userStory:
      'As a learner testing my proficiency, I want to complete listening, reading, and grammar exam questions for my CEFR level to upgrade my UNL Social Rank (R6 → R16) and earn coins.',
    howUserUsesIt:
      'In the CEFR Practice Lab, I select answers for the 3 level questions and click "Grade Mock Quiz & Claim Reward".',
    expectedOutcome:
      'Grades my answers, shows explanations, upgrades my Social Rank, and credits my Social Wallet.',
    puppeteerSnippet: `const quizBtns = await page.$$('button');
expect(quizBtns.length).toBeGreaterThan(5);`
  },
  {
    id: 'US-18',
    viewName: 'CEFR Learn View',
    targetTab: 'learn',
    title: 'CEFR Writing & Speaking Rubric Evaluator with Live Phonetics',
    userStory:
      'As an intermediate/advanced learner, I want to draft a response to a CEFR writing prompt, see its live target translation and phonetic stress guide, and have my grammar rubric evaluated.',
    howUserUsesIt:
      'I switch to "2. Writing & Speaking Lab" in the CEFR Learn view, edit my response draft, click "Speak My Draft", and click "Evaluate Writing & Speaking".',
    expectedOutcome:
      'Verifies CEFR grammar checklist markers, speaks the translated draft, and awards level coins.',
    puppeteerSnippet: `const learnHeader = await page.$('h2');
expect(learnHeader).not.toBeNull();`
  },

  // ==================== VIEW 6: MESH HUB, DIRECT MESSAGES & STEGO PHOTOS (US-19 to US-22) ====================
  {
    id: 'US-19',
    viewName: 'Mesh Hub View',
    targetTab: 'hub',
    title: 'Browsing Mesh Hub Directory, #Forums & Referring Contacts (+50 🪙)',
    userStory:
      'As a community organizer, I want to browse decentralized #Forums, group channels, and refer a new friend to expand the worldwide population cap by +1,000 🪙 (0.00% dilution) and earn +50 🪙.',
    howUserUsesIt:
      'I open the Mesh Hub tab, view Sub-Tab 1 (Hub Directory & #Forums), and click "+ Add / Refer Friend (+50 🪙)".',
    expectedOutcome:
      'Adds the new peer channel to the Hub, increments active users, and awards +50 🪙 referral bonus.',
    puppeteerSnippet: `await page.click('[data-testid="hub-subtab-directory"]');`
  },
  {
    id: 'US-20',
    viewName: 'Direct Messages (Hub)',
    targetTab: 'hub',
    title: 'Sending Password-Encrypted Steganographic Photos in Direct Messages',
    userStory:
      'As a privacy-conscious user in Direct Messages, I want to encrypt a secret message/image inside a cover photo using a password and send it directly to my peer.',
    howUserUsesIt:
      'In Mesh Hub → Direct Messages, I click "Attach Encrypted Stego-Photo", pick a carrier photo, enter my secret payload and password, and click "Encrypt & Send".',
    expectedOutcome:
      'Embeds the encrypted payload into the RGBA LSB bitplane and posts the locked Stego Photo card in the DM thread.',
    puppeteerSnippet: `await page.click('[data-testid="hub-subtab-dms"]');
await page.click('[data-testid="open-stego-dm-composer-btn"]');
await page.click('[data-testid="send-stego-photo-btn"]');`
  },
  {
    id: 'US-21',
    viewName: 'Direct Messages (Hub)',
    targetTab: 'hub',
    title: 'Decrypting a Stego Photo with Password & Notifying the Sender',
    userStory:
      'As a recipient of an encrypted photo in Direct Messages, when I enter the correct password and reveal the hidden image, the sender must be automatically notified that their photo was decrypted.',
    howUserUsesIt:
      'I enter the password ("unl") on a locked Stego Photo card in Direct Messages and click "🔓 Decrypt & Reveal".',
    expectedOutcome:
      'Reveals the hidden secret canvas/payload AND dispatches a real-time Decryption Notification banner and Mesh Security Receipt to the sender.',
    puppeteerSnippet: `await page.click('[data-testid="decrypt-stego-btn-dm_init_stego_1"]');
const banner = await page.$('[data-testid="stego-decryption-notification-banner"]');
expect(banner).not.toBeNull();`
  },
  {
    id: 'US-22',
    viewName: 'Mesh Nodes & CDN (Hub)',
    targetTab: 'hub',
    title: 'Sectioned Mesh Node Discovery, Multi-Hop Ping & OPFS CDN Relaying',
    userStory:
      'As a mesh node operator, I want to switch between Meshtastic LoRa, BLE, and WebRTC transports, ping nearby peer nodes to inspect RSSI/SNR, and relay 5-Tier Browser CDN chunks for ZKP-PoT rewards.',
    howUserUsesIt:
      'I switch to Sub-Tab 3 (Mesh Nodes & OPFS CDN) inside the Mesh Hub, click "Scan & Discover Nearby Node", ping a peer node, and click "Relay (+🪙)" on a CDN tier.',
    expectedOutcome:
      'Logs the multi-hop ZKP-PoT transit hash, updates peer RSSI/latency, and credits my Social Wallet.',
    puppeteerSnippet: `await page.click('[data-testid="hub-subtab-nodes"]');
await page.click('[data-testid="discover-mesh-peer-btn"]');`
  },

  // ==================== VIEW 7: FINGERPRINT AUTH, MERCHANT & WALLET (US-23 to US-25) ====================
  {
    id: 'US-23',
    viewName: 'Fingerprint Auth Gate',
    targetTab: 'translate',
    title: 'Sectioned Hardware Fingerprint (1.0x) vs Software PIN (0.5x) & Duress Vault (9911)',
    userStory:
      'As a user securing my Social Wallet without passwords, I want to authenticate via Hardware Fingerprint for 1.0x full earning rates, fall back to a Software PIN for 0.5x rates, or enter Duress PIN 9911 under coercion to show a 45 🪙 decoy balance.',
    howUserUsesIt:
      'I click the Fingerprint icon in the top navigation bar to open the Sectioned Fingerprint Authentication Gate and test Hardware Biometric, Software PIN, or Duress Decoy mode.',
    expectedOutcome:
      'Generates an Ed25519 enclave signature, updates my clearance multiplier, or masks my wallet with 45 🪙 in Duress Mode.',
    puppeteerSnippet: `await page.click('button[title*="Biometric"]');`
  },
  {
    id: 'US-24',
    viewName: 'Social Wallet & Slashing',
    targetTab: 'translate',
    title: 'Approving Pending Mesh Claims & Slashing Fraudulent Double-Spends',
    userStory:
      'As a wallet holder, I want to approve legitimate P2P mutual aid claims and slash disputed or forged ZKP claims so network dilution remains strictly 0.00%.',
    howUserUsesIt:
      'I click my amber Social Wallet balance pill in the header, review the Inbox claims, and click "Slash Claim" on a flagged risky transaction.',
    expectedOutcome:
      'Burns the fraudulent claim in SLASH_BURN_VAULT and records the slash proof on the ledger.',
    puppeteerSnippet: `const walletPill = await page.$('header .coin-disc');
expect(walletPill).not.toBeNull();`
  },
  {
    id: 'US-25',
    viewName: 'Merchant Storefront',
    targetTab: 'merchant',
    title: 'Publishing Local Merchant Services & Distributing Daily Fiat Customer Pool',
    userStory:
      'As a local shop owner, I want to list my cultural tour or café service in UNL credits and hand out +5 🪙 from my Daily 15 🪙 Merchant Pool to walk-in customers paying in regular fiat currency.',
    howUserUsesIt:
      'I click the "Merchant" button in the top header, click "Hand Out +5 🪙 to Customer", and publish a new storefront service.',
    expectedOutcome:
      'Distributes +5 🪙 from the daily merchant pool and publishes the new service to the UNL Hub.',
    puppeteerSnippet: `await page.click('button ::-p-text(Merchant)');`
  }
];
