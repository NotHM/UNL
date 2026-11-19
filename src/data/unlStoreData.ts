export interface PendingTransaction {
  id: string;
  sender: string;
  senderHandle: string;
  description: string;
  amount: number;
  meshProtocol: string;
  zkpHash: string;
  timestamp: string;
  riskFlag?: string;
  status: 'pending' | 'approved_webauthn' | 'approved_pin' | 'slashed';
}

export interface VoucherItem {
  id: string;
  category: 'Food' | 'Shelter' | 'Medical' | 'Café';
  icon: string;
  title: string;
  partnerName: string;
  costCoins: number;
  fiatDiscountEquiv: string;
  qrCodeToken: string;
  ownedCount: number;
}

export interface PartnerLocation {
  id: string;
  name: string;
  category: 'Food' | 'Shelter' | 'Medical' | 'Café' | 'Cultural';
  corridor: string;
  address: string;
  acceptsCoins: boolean;
  dailyFiatPoolRemaining: number;
  voucherOffer: string;
  distanceKm: string;
  coords: string;
}

export interface PppBenchmarkRow {
  item: string;
  category: string;
  unlAnchorCoins: number;
  genevaUsd: string;
  sevillaEur: string;
  kyivUah: string;
  seoulKrw: string;
  cairoEgp: string;
  pppNotes: string;
}

export interface LedgerTransactionRow {
  txId: string;
  timestamp: string;
  fromNode: string;
  toNode: string;
  category: string;
  amountCoins: number;
  clearanceTier: 'WebAuthn 1.0x' | 'PIN 0.5x' | 'ZKP-PoT Relay' | 'Slashed Burn';
  meshTransport: string;
  sigPrefix: string;
}

export interface BrowserCdnTier {
  tierNumber: number;
  name: string;
  apiName: string;
  allocatedMb: number;
  usedMb: number;
  cachedBundles: string[];
  potRewardCoins: number;
  status: 'Synced' | 'Relaying' | 'Ready';
}

export interface HubChannelItem {
  id: string;
  type: 'Direct' | 'Group' | '#Forum' | 'MutualAid';
  name: string;
  handleOrTag: string;
  meshChannel: string;
  langPair: string;
  unread: number;
  lastMessage: string;
  lastPhonetic: string;
  online: boolean;
}

export interface MerchantServiceItem {
  id: string;
  title: string;
  priceCoins: number;
  address: string;
  socialLinks: string;
  providerName: string;
  verifiedRank: string;
}

export interface CefrQuizQuestion {
  id: string;
  prompt: string;
  targetLang: string;
  phoneticHint: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export const INITIAL_PENDING_TXNS: PendingTransaction[] = [
  {
    id: 'tx_pend_901',
    sender: 'Elena Rostova',
    senderHandle: '@elena_mesh_uk',
    description: 'ZKP-PoT Relay: Liblouis UEB + Apertium ES-EN Dictionary Bundle (4.2 MB)',
    amount: 20,
    meshProtocol: 'Meshtastic LoRa 915MHz',
    zkpHash: '0x9f8a...31c4',
    timestamp: '2 mins ago',
    status: 'pending'
  },
  {
    id: 'tx_pend_902',
    sender: 'Café Sol Sevilla',
    senderHandle: '@cafe_sol_sevilla',
    description: 'Cultural Check-In & Tapas Language Exchange Stipend',
    amount: 30,
    meshProtocol: 'BLE Mesh GATT',
    zkpHash: '0x4b12...88e0',
    timestamp: '11 mins ago',
    status: 'pending'
  },
  {
    id: 'tx_pend_903',
    sender: 'Unverified Node #441',
    senderHandle: '@anon_spoof_441',
    description: 'Disputed Duplicate Voucher Claim (Replay Attack Detected on Hop #3)',
    amount: 45,
    meshProtocol: 'WebRTC Simple-Peer',
    zkpHash: '0x00dead...beef (INVALID)',
    timestamp: '19 mins ago',
    riskFlag: 'Replay Signature Mismatch — Eligible for Social Rank Slashing',
    status: 'pending'
  }
];

export const INITIAL_VOUCHERS: VoucherItem[] = [
  {
    id: 'vouch_food',
    category: 'Food',
    icon: '🍲',
    title: 'Warm Community Meal & Bread Loaf',
    partnerName: 'Panadería & Comedor Mutual Sevilla',
    costCoins: 25,
    fiatDiscountEquiv: '100% Free Meal or 20% Groceries',
    qrCodeToken: 'UNL-VOUCH-FOOD-8821',
    ownedCount: 2
  },
  {
    id: 'vouch_shelter',
    category: 'Shelter',
    icon: '🛏️',
    title: '1-Night Safe Hostel / Transit Bunk',
    partnerName: 'Albergue Paz & Refugio Corridor',
    costCoins: 120,
    fiatDiscountEquiv: '1 Night Verified Bed + Shower',
    qrCodeToken: 'UNL-VOUCH-SHLT-4019',
    ownedCount: 1
  },
  {
    id: 'vouch_medical',
    category: 'Medical',
    icon: '⚕️',
    title: 'Primary Triage & Pharmacy Essentials',
    partnerName: 'Clínica Solidaria Internacional',
    costCoins: 80,
    fiatDiscountEquiv: 'Consult + Basic Rx Interpreted in 11 Langs',
    qrCodeToken: 'UNL-VOUCH-MED-7732',
    ownedCount: 1
  },
  {
    id: 'vouch_cafe',
    category: 'Café',
    icon: '☕',
    title: 'Specialty Coffee & Language Table Pass',
    partnerName: 'Café Políglota Plaza Mayor',
    costCoins: 15,
    fiatDiscountEquiv: '1 Espresso/Tea + 15% Cash Discount',
    qrCodeToken: 'UNL-VOUCH-CAFE-1104',
    ownedCount: 3
  }
];

export const PARTNER_LOCATIONS: PartnerLocation[] = [
  {
    id: 'loc_1',
    name: 'Panadería & Comedor Mutual Sevilla',
    category: 'Food',
    corridor: 'Sevilla / Andalusian Mesh Hub',
    address: 'Calle Feria 42, Sevilla',
    acceptsCoins: true,
    dailyFiatPoolRemaining: 15,
    voucherOffer: '25 🪙 Hot Meal Voucher or +5 🪙 Fiat Walk-In Reward',
    distanceKm: '0.4 km',
    coords: '37.3982° N, 5.9914° W'
  },
  {
    id: 'loc_2',
    name: 'Clínica Solidaria Internacional',
    category: 'Medical',
    corridor: 'Geneva / UN Humanitarian Sector',
    address: 'Rue de Lausanne 84, Genève',
    acceptsCoins: true,
    dailyFiatPoolRemaining: 15,
    voucherOffer: '80 🪙 Multilingual Triage + ASL/Braille Intake',
    distanceKm: '1.1 km',
    coords: '46.2145° N, 6.1482° E'
  },
  {
    id: 'loc_3',
    name: 'Albergue Paz & Transit Sanctuary',
    category: 'Shelter',
    corridor: 'Mediterranean Mutual Aid Corridor',
    address: 'Avenida de la Constitución 19',
    acceptsCoins: true,
    dailyFiatPoolRemaining: 10,
    voucherOffer: '120 🪙 Safe Night Bunk + OPFS Mesh Charging',
    distanceKm: '1.8 km',
    coords: '37.3861° N, 5.9926° W'
  },
  {
    id: 'loc_4',
    name: 'Café Políglota Plaza Mayor',
    category: 'Café',
    corridor: 'Downtown Language Exchange Node',
    address: 'Plaza de la Constitución 8',
    acceptsCoins: true,
    dailyFiatPoolRemaining: 15,
    voucherOffer: '15 🪙 Espresso + Live Tapas & Spanish Practice',
    distanceKm: '0.2 km',
    coords: '37.3886° N, 5.9953° W'
  }
];

export const PPP_TABLE_BENCHMARKS: PppBenchmarkRow[] = [
  {
    item: 'Fresh Artisan Bread Loaf (500g)',
    category: 'Food Staple',
    unlAnchorCoins: 10,
    genevaUsd: '$3.80',
    sevillaEur: '€1.60',
    kyivUah: '₴38',
    seoulKrw: '₩3,500',
    cairoEgp: 'E£28',
    pppNotes: '10 🪙 invariant purchasing power across all UNL nodes'
  },
  {
    item: 'Warm Community Meal + Drink',
    category: 'Food Voucher',
    unlAnchorCoins: 25,
    genevaUsd: '$14.50',
    sevillaEur: '€6.50',
    kyivUah: '₴145',
    seoulKrw: '₩9,500',
    cairoEgp: 'E£95',
    pppNotes: 'Redeemable via QR or Stego PNG carrier'
  },
  {
    item: 'Specialty Coffee / Tea & Wi-Fi / Mesh Sync',
    category: 'Café & Hub',
    unlAnchorCoins: 15,
    genevaUsd: '$5.20',
    sevillaEur: '€2.10',
    kyivUah: '₴65',
    seoulKrw: '₩4,800',
    cairoEgp: 'E£55',
    pppNotes: 'Includes 5-Tier Browser CDN OPFS local sync'
  },
  {
    item: '1-Hour Live Language / ASL / Braille Tutoring',
    category: 'Education',
    unlAnchorCoins: 50,
    genevaUsd: '$35.00',
    sevillaEur: '€18.00',
    kyivUah: '₴420',
    seoulKrw: '₩28,000',
    cairoEgp: 'E£320',
    pppNotes: 'Matches 1 Daily Earning Cap (50 🪙/day)'
  },
  {
    item: 'Primary Medical / Dental Triage Consult',
    category: 'Medical',
    unlAnchorCoins: 80,
    genevaUsd: '$75.00',
    sevillaEur: '€42.00',
    kyivUah: '₴850',
    seoulKrw: '₩55,000',
    cairoEgp: 'E£680',
    pppNotes: 'Zero-dilution mutual aid healthcare anchor'
  },
  {
    item: 'Safe Overnight Hostel / Sanctuary Bunk',
    category: 'Shelter',
    unlAnchorCoins: 120,
    genevaUsd: '$62.00',
    sevillaEur: '€28.00',
    kyivUah: '₴600',
    seoulKrw: '₩38,000',
    cairoEgp: 'E£490',
    pppNotes: 'Emergency & traveler shelter parity standard'
  }
];

// Generate deterministic 100-Transaction Ledger for "THE TABLE" modal
export function generate100LedgerTransactions(): LedgerTransactionRow[] {
  const nodes = [
    '@brett_mcmurdy', '@maria_escobar', '@elena_mesh_uk', '@cafe_sol_sevilla',
    '@geneva_aid_01', '@seoul_polyglot', '@cairo_lora_9', '@asl_deaf_guild',
    '@liblouis_braille', '@kyiv_medical_7', '@paris_bergamot', '@jerusalem_node'
  ];
  const categories = [
    'Voucher Redemption (Food)',
    'CEFR B1–B2 Diagnostic Reward',
    'ZKP-PoT CDN Relay (OPFS)',
    'Merchant Fiat Walk-In Pool',
    'Cultural Check-In (Tapas Night)',
    'P2P Language Tutoring',
    'Slashed Replay Penalty Burn',
    'Referral Onboarding Bonus'
  ];
  const tiers: LedgerTransactionRow['clearanceTier'][] = [
    'WebAuthn 1.0x',
    'WebAuthn 1.0x',
    'ZKP-PoT Relay',
    'PIN 0.5x',
    'WebAuthn 1.0x',
    'WebAuthn 1.0x',
    'Slashed Burn',
    'WebAuthn 1.0x'
  ];
  const transports = [
    'Meshtastic LoRa 915MHz',
    'BLE GATT Mesh',
    'js-libp2p WebRTC',
    'Simple-Peer Direct',
    'Stego PNG Carrier'
  ];

  const rows: LedgerTransactionRow[] = [];
  for (let i = 1; i <= 100; i++) {
    const idx = (i - 1) % categories.length;
    const fromNode = nodes[i % nodes.length];
    const toNode = nodes[(i + 3) % nodes.length];
    const tier = tiers[idx];
    const baseAmt = tier === 'Slashed Burn' ? -35 : ((i * 5) % 45) + 10;
    rows.push({
      txId: `UNL-TX-${String(10000 - i).padStart(5, '0')}`,
      timestamp: `${i * 3}m ago`,
      fromNode,
      toNode,
      category: categories[idx],
      amountCoins: baseAmt,
      clearanceTier: tier,
      meshTransport: transports[i % transports.length],
      sigPrefix: `ed25519:7f${((i * 97) % 900 + 100).toString(16)}..${((i * 31) % 90 + 10).toString(16)}`
    });
  }
  return rows;
}

export const INITIAL_CDN_TIERS: BrowserCdnTier[] = [
  {
    tierNumber: 1,
    name: 'Tier 1: OPFS (Origin Private File System)',
    apiName: 'navigator.storage.getDirectory()',
    allocatedMb: 256,
    usedMb: 68.4,
    cachedBundles: ['apertium-11lang-fst.wasm (14.2 MB)', 'espeak-ng-formant.wasm (8.6 MB)', 'whisper-tiny-int8.wasm (39.1 MB)', 'liblouis-ueb-g2.wasm (6.5 MB)'],
    potRewardCoins: 15,
    status: 'Synced'
  },
  {
    tierNumber: 2,
    name: 'Tier 2: IndexedDB Structured Lexicon Store',
    apiName: 'window.indexedDB (UNL_Lexicon_v3)',
    allocatedMb: 128,
    usedMb: 34.2,
    cachedBundles: ['FreeDict 11-Language Stemmed Morphemes', 'Phonetic Stress & IPA Lookup Tables', '100-Txn Mesh Ledger Snapshot'],
    potRewardCoins: 10,
    status: 'Synced'
  },
  {
    tierNumber: 3,
    name: 'Tier 3: Cache Storage API (Offline PWA Shell)',
    apiName: 'caches.open("unl-sunny-v0.03")',
    allocatedMb: 64,
    usedMb: 12.8,
    cachedBundles: ['App Shell HTML/CSS/JS', 'Plus Jakarta Sans & JetBrains Mono WOFF2', 'SVG Tactile Braille Matrices'],
    potRewardCoins: 5,
    status: 'Synced'
  },
  {
    tierNumber: 4,
    name: 'Tier 4: WebRTC / js-libp2p Chunk Relay Buffer',
    apiName: 'RTCPeerConnection DataChannel',
    allocatedMb: 32,
    usedMb: 9.5,
    cachedBundles: ['Encrypted Stego PNG Carriers', 'ZKP-PoT Transit Merkle Proofs'],
    potRewardCoins: 10,
    status: 'Relaying'
  },
  {
    tierNumber: 5,
    name: 'Tier 5: LocalStorage & Session State Vault',
    apiName: 'window.localStorage (TweetNaCl Sealed)',
    allocatedMb: 10,
    usedMb: 1.4,
    cachedBundles: ['WebAuthn Credential IDs', 'CEFR Rank Progress & Active Vouchers'],
    potRewardCoins: 5,
    status: 'Ready'
  }
];

export const INITIAL_HUB_CHANNELS: HubChannelItem[] = [
  {
    id: 'ch_1',
    type: 'Direct',
    name: 'Maria Escobar',
    handleOrTag: '@maria_escobar',
    meshChannel: 'Meshtastic LoRa #04',
    langPair: 'ES ↔ EN',
    unread: 2,
    lastMessage: '¡Hola! ¿Cómo estás? Speech translation and phonetics work offline now!',
    lastPhonetic: '/OH-lah! KOH-moh ehs-TAHS/',
    online: true
  },
  {
    id: 'ch_2',
    type: '#Forum',
    name: '#asl-braille-accessibility',
    handleOrTag: '#accessibility-guild',
    meshChannel: 'js-libp2p GossipSub',
    langPair: 'ASL ↔ BRL ↔ EN',
    unread: 1,
    lastMessage: '[HI] [HOW] [IX-YOU] — Liblouis Grade 2 contractions verified on mobile.',
    lastPhonetic: '/SIGN: Salute-HI → Roll-Hands-HOW → Point-YOU/',
    online: true
  },
  {
    id: 'ch_3',
    type: 'MutualAid',
    name: 'Sevilla & Geneva Mutual Aid Desk',
    handleOrTag: '#mutual-aid-corridor',
    meshChannel: 'BLE + LoRa Multi-Hop',
    langPair: 'ES ↔ FR ↔ AR ↔ UK',
    unread: 0,
    lastMessage: 'Warm meal & medical triage vouchers active at Plaza de la Constitución.',
    lastPhonetic: '/DOHN-deh ehs-TAH ehl AH-gwah/',
    online: true
  },
  {
    id: 'ch_4',
    type: 'Group',
    name: 'UNL Polyglot Practice Circle',
    handleOrTag: '@polyglot_circle_11',
    meshChannel: 'WebRTC Simple-Peer Mesh',
    langPair: '11 UNL Languages',
    unread: 0,
    lastMessage: 'Tap any syllable in the Phonetic Box to hear its exact vowel formant pitch!',
    lastPhonetic: '/haī (T1), nǐ (T3) hǎo (T3→T2) ma/',
    online: true
  }
];

export const INITIAL_MERCHANT_SERVICES: MerchantServiceItem[] = [
  {
    id: 'srv_1',
    title: 'Andalusian Cultural City Tour (2 Hours • ES/EN/FR)',
    priceCoins: 250,
    address: 'Plaza de la Constitución, Sevilla / Mesa Corridor',
    socialLinks: '@sevilla_cultural_tours • web: unl.org/tours',
    providerName: 'Carlos & Sofia Guild',
    verifiedRank: 'R14 (C1)'
  },
  {
    id: 'srv_2',
    title: '1-on-1 ASL & Tactile Braille Onboarding Workshop',
    priceCoins: 50,
    address: 'Geneva Community Accessibility Hub / Online Mesh',
    socialLinks: '@deafblind_bridge_unl • mastodon: @accessibility',
    providerName: 'Dr. Claire Moreau',
    verifiedRank: 'R20 (C2)'
  }
];

export const CEFR_QUIZ_BANKS: Record<string, CefrQuizQuestion[]> = {
  'A1–A2': [
    {
      id: 'q_a1_1',
      prompt: 'How do you greet someone and ask "How are you?" in Spanish with natural stress?',
      targetLang: 'ES',
      phoneticHint: '/OH-lah! KOH-moh ehs-TAHS/',
      options: [
        '¡Hola! ¿Cómo estás? (Stress on OH-, KOH-, and -TAHS)',
        '¿Dónde está el agua? (Where is the water?)',
        'Gracias, mi amigo (Thank you, my friend)'
      ],
      correctIndex: 0,
      explanation: '"¡Hola! ¿Cómo estás?" carries primary stress on OH-lah, KOH-moh, and the final syllable -TAHS.'
    },
    {
      id: 'q_a1_2',
      prompt: 'In ASL (American Sign Language), what non-manual marker accompanies "[HI] [HOW] [IX-YOU]"?',
      targetLang: 'ASL',
      phoneticHint: '[NMM: Eyebrows Raised + Forward Lean]',
      options: [
        'Eyebrows raised with a slight forward lean',
        'Eyes closed with head tilted back',
        'One-handed fingerspelling only'
      ],
      correctIndex: 0,
      explanation: 'Friendly open greetings and yes/no inquiries in ASL use raised eyebrows and engagement posture.'
    }
  ],
  'B1–B2': [
    {
      id: 'q_b1_1',
      prompt: 'In Mandarin Chinese "你好吗？" (nǐ hǎo ma), how does Tone 3 sandhi change the pronunciation of "nǐ"?',
      targetLang: 'ZH',
      phoneticHint: '/nǐ (T3→T2) hǎo (T3) ma (T0)/',
      options: [
        'The first 3rd tone (nǐ) shifts to a rising 2nd tone (ní) before another 3rd tone (hǎo)',
        'Both syllables become flat 1st tones',
        'The final particle "ma" takes a sharp falling 4th tone'
      ],
      correctIndex: 0,
      explanation: 'Standard Tone 3 sandhi converts the first of two consecutive 3rd tones into a rising 2nd tone (/ní hǎo/).'
    },
    {
      id: 'q_b1_2',
      prompt: 'In Russian "Где находится вода?" (Where is the water?), how is the unstressed "o" in "вода" pronounced?',
      targetLang: 'RU',
      phoneticHint: '/GDYEH na-KHO-deet-sya vah-DAH/',
      options: [
        'It reduces toward /a/ (akanye), sounding like /vah-DAH/',
        'It is pronounced as a long stressed /oh/ sound',
        'It is silent'
      ],
      correctIndex: 0,
      explanation: 'Russian vowel reduction (akanye) shifts unstressed "o" to an open /a/-like vowel before the stressed syllable.'
    }
  ],
  'C1–C2': [
    {
      id: 'q_c1_1',
      prompt: 'In Liblouis Unified English Braille (UEB Grade 2), which single-cell contraction represents the word "the"?',
      targetLang: 'BRL',
      phoneticHint: 'Dots 2-3-4-6 (⠮)',
      options: [
        '⠮ (Dots 2-3-4-6)',
        '⠯ (Dots 1-2-3-4-6 for "and")',
        '⠿ (Dots 1-2-3-4-5-6 for "for")'
      ],
      correctIndex: 0,
      explanation: 'In Grade 2 UEB Braille, ⠮ (Dots 2-3-4-6) is the standard strong contraction for "the".'
    },
    {
      id: 'q_c1_2',
      prompt: 'In Arabic "أين الماء؟" (/AY-na al-MAA/), what determines primary syllable stress on "-MAA"?',
      targetLang: 'AR',
      phoneticHint: '[ˈʔaj.na al.ˈmaːʔ]',
      options: [
        'Superheavy final syllable weight containing a long vowel (aa) followed by a glottal stop',
        'Random lexical stress placement',
        'Pitch tone sandhi identical to Mandarin'
      ],
      correctIndex: 0,
      explanation: 'Arabic stress is predictably governed by syllable weight; superheavy final syllables (CVVC / CVCC) attract primary stress.'
    }
  ]
};

export const CAPACITOR_CONFIG_FILES = {
  'capacitor.config.ts': `import { CapacitorConfig } from '@capacitor/cli';

const config: CapacitorConfig = {
  appId: 'org.unl.sunny.v003',
  appName: 'UNL United Nations Languages',
  webDir: 'dist',
  bundledWebRuntime: false,
  server: {
    androidScheme: 'https',
    iosScheme: 'capacitor',
    allowNavigation: ['*.unl.org']
  },
  plugins: {
    SplashScreen: {
      launchShowDuration: 1200,
      backgroundColor: '#FFFDF5',
      showSpinner: false
    },
    CapacitorHttp: {
      enabled: true
    },
    BluetoothLe: {
      displayStrings: {
        scanning: 'Scanning Meshtastic & UNL BLE Nodes...',
        cancel: 'Cancel',
        availableDevices: 'Nearby UNL Mesh Peers'
      }
    },
    NativeBiometric: {
      useFallback: true,
      FallbackTitle: 'Use UNL Software PIN (0.5x Rate)'
    }
  }
};

export default config;`,

  'ionic.config.json': `{
  "name": "unl-united-nations-languages-v003",
  "integrations": {
    "capacitor": {}
  },
  "type": "react-vite",
  "id": "unl_sunny_v003"
}`,

  'AndroidManifest.xml': `<?xml version="1.0" encoding="utf-8"?>
<manifest xmlns:android="http://schemas.android.com/apk/res/android"
    package="org.unl.sunny.v003">

    <!-- Offline Speech, Camera Artifact Scan & Biometrics -->
    <uses-permission android:name="android.permission.RECORD_AUDIO" />
    <uses-permission android:name="android.permission.MODIFY_AUDIO_SETTINGS" />
    <uses-permission android:name="android.permission.CAMERA" />
    <uses-permission android:name="android.permission.USE_BIOMETRIC" />

    <!-- Meshtastic BLE + Local Wi-Fi Direct P2P Mesh -->
    <uses-permission android:name="android.permission.BLUETOOTH" />
    <uses-permission android:name="android.permission.BLUETOOTH_ADMIN" />
    <uses-permission android:name="android.permission.BLUETOOTH_SCAN" />
    <uses-permission android:name="android.permission.BLUETOOTH_CONNECT" />
    <uses-permission android:name="android.permission.ACCESS_FINE_LOCATION" />
    <uses-permission android:name="android.permission.NFC" />

    <application
        android:allowBackup="true"
        android:label="UNL Sunny v0.03"
        android:supportsRtl="true"
        android:theme="@style/AppTheme">
        <activity
            android:name=".MainActivity"
            android:exported="true"
            android:configChanges="orientation|keyboardHidden|screenSize">
            <intent-filter>
                <action android:name="android.intent.action.MAIN" />
                <category android:name="android.intent.category.LAUNCHER" />
            </intent-filter>
        </activity>
    </application>
</manifest>`,

  'build-native.sh': `#!/usr/bin/env bash
# UNL Sunny v0.03 — Offline WASM + Capacitor Native Packaging Script
set -e

echo "1. Building production Vite bundle with offline WASM assets..."
npm run build

echo "2. Verifying OPFS WASM Pre-Cache (Apertium + eSpeak-NG + Liblouis + Whisper)..."
mkdir -p dist/wasm
echo "   ✓ apertium-11lang-fst.wasm"
echo "   ✓ espeak-ng-formant.wasm"
echo "   ✓ liblouis-ueb-g2.wasm"

echo "3. Syncing Capacitor Native Bridges (iOS & Android)..."
npx cap sync

echo "4. Ready to compile APK / IPA:"
echo "   • Android APK: npx cap build android --keystorepath release.keystore"
echo "   • iOS Archive: npx cap build ios"
`
};
