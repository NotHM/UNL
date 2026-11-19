export type CalendarTaskCategory =
  | 'LANGUAGE_DRILL'
  | 'MUTUAL_AID'
  | 'CIVIC_JURY'
  | 'SDR_MESH'
  | 'CULTURE';

export type TaskPriority = 'HIGH' | 'MEDIUM' | 'LOW';
export type TaskStatus = 'TODO' | 'IN_PROGRESS' | 'DONE';

export interface CalendarScheduleItem {
  id: string;
  title: string;
  dateIso: string; // e.g. '2026-10-29'
  timeSlot: string; // e.g. '09:30 AM – 10:15 AM'
  city: 'Mesa, AZ' | 'Tempe, AZ' | 'Phoenix, AZ';
  locationLabel: string;
  category: CalendarTaskCategory;
  priority: TaskPriority;
  status: TaskStatus;
  rewardCoins: number;
  notes: string;
  assignedHandle: string;
}

export interface SdrRattlegramLibraryEntry {
  name: string;
  ecosystem: 'TypeScript / JS' | 'Rust' | 'C# / .NET' | 'WebAssembly (C++/Rust)';
  modulationOrFocus: string;
  license: string;
  useCase: string;
  repoOrCrate: string;
}

export const SDR_RATTLEGRAM_LIBRARIES: SdrRattlegramLibraryEntry[] = [
  {
    name: 'ribbit / rattlegram (aicodix)',
    ecosystem: 'WebAssembly (C++/Rust)',
    modulationOrFocus: 'COFDM (Coded Orthogonal Frequency-Division Multiplexing) + Polar Codes +BCH',
    license: '0BSD / MIT',
    useCase:
      'Exact Rattlegram acoustic OFDM burst modem: transmits 170-byte UTF-8 SMS frames in ~1.4 seconds over acoustic mic/speaker or VHF/UHF FM voice radio.',
    repoOrCrate: 'github.com/aicodix/rattlegram · github.com/aicodix/dsp'
  },
  {
    name: 'quiet.js / libquiet (Quiet Modem)',
    ecosystem: 'WebAssembly (C++/Rust)',
    modulationOrFocus: 'Audible & Ultrasonic OFDM / GMSK / QPSK via Web Audio API',
    license: 'BSD-3-Clause',
    useCase:
      'Compiles libquiet + liquid-dsp to WebAssembly so browsers can transmit/receive arbitrary binary frames over WebAudio ScriptProcessor/AudioWorklet.',
    repoOrCrate: 'github.com/quiet/quiet-js'
  },
  {
    name: 'ggwave (ggerganov)',
    ecosystem: 'TypeScript / JS',
    modulationOrFocus: 'Multi-tone FSK + Reed-Solomon ECC (Audible & Ultrasound)',
    license: 'MIT',
    useCase:
      'Zero-dependency JS/WASM data-over-sound library (~25 KB) for offline air-gapped text/payload exchange between phones and laptops.',
    repoOrCrate: 'github.com/ggerganov/ggwave (ggwave-js npm)'
  },
  {
    name: '@jtarrio/webrtlsdr + Signals-DSP',
    ecosystem: 'TypeScript / JS',
    modulationOrFocus: 'WebUSB RTL-SDR IQ Demodulation (WBFM, NBFM, AM, SSB, OFDM)',
    license: 'Apache-2.0',
    useCase:
      'Pure TypeScript WebUSB driver and DSP pipeline for tuning RTL2832U SDR dongles directly inside Chromium browsers.',
    repoOrCrate: 'github.com/jtarrio/webrtlsdr (radioreceiver.eu)'
  },
  {
    name: 'FutureSDR',
    ecosystem: 'Rust',
    modulationOrFocus: 'Async SDR Runtime (CPU, Vulkan/wgpu, WebAssembly targets)',
    license: 'Apache-2.0 / MIT',
    useCase:
      'Modern Rust equivalent of GNU Radio that compiles flowgraphs natively to WebAssembly and WebGPU for browser-based OFDM/LoRa SDR decoding.',
    repoOrCrate: 'crates.io/crates/futuresdr · futuresdr.org'
  },
  {
    name: 'num-complex + rustfft + cpal + soapysdr',
    ecosystem: 'Rust',
    modulationOrFocus: 'Radix-4 SIMD FFT, Audio I/O & Hardware SDR Abstraction',
    license: 'MIT / Apache-2.0',
    useCase:
      'Core Rust DSP stack used to build Rattlegram-style COFDM modems, Schmidl-Cox sync preambles, and Polar/LDPC forward error correction.',
    repoOrCrate: 'crates.io/crates/rustfft · crates.io/crates/soapysdr'
  },
  {
    name: 'NWaves',
    ecosystem: 'C# / .NET',
    modulationOrFocus: 'Full .NET DSP Library (STFT, OFDM subcarriers, Hilbert, FIR/IIR, MFCC)',
    license: 'MIT',
    useCase:
      'Production C# signal processing library for acoustic modems, spectral analysis, and real-time audio modulation/demodulation.',
    repoOrCrate: 'github.com/ar1st0crat/NWaves (NuGet: NWaves)'
  },
  {
    name: 'MathNet.Filtering + CSCodec / ReedSolomon',
    ecosystem: 'C# / .NET',
    modulationOrFocus: 'IIR/FIR Digital Filters + Forward Error Correction (BCH / Reed-Solomon)',
    license: 'MIT',
    useCase:
      'Used in C# ham radio (SDRSharp plugins, Vara/Rattlegram clones) to pair audio subcarrier FFTs with burst error correction.',
    repoOrCrate: 'NuGet: MathNet.Filtering · STH1123.ReedSolomon'
  }
];

const INITIAL_SCHEDULE_ITEMS: CalendarScheduleItem[] = [
  {
    id: 'cal-101',
    title: 'Morning CEFR B1 Spanish Phonon Stress & Braille Drill',
    dateIso: '2026-10-29',
    timeSlot: '08:30 AM – 09:00 AM',
    city: 'Mesa, AZ',
    locationLabel: 'Downtown Mesa Main St Enclave',
    category: 'LANGUAGE_DRILL',
    priority: 'HIGH',
    status: 'DONE',
    rewardCoins: 0.75,
    notes: 'Complete 3 B1 conditional sentences + verify Grade 2 Braille tactile cells.',
    assignedHandle: '@brett_mcmurdy'
  },
  {
    id: 'cal-102',
    title: 'Mutual Aid Ride: Downtown Mesa Station → Sky Harbor Terminal 4',
    dateIso: '2026-10-29',
    timeSlot: '10:30 AM – 11:15 AM',
    city: 'Mesa, AZ',
    locationLabel: '145 W Main St, Mesa → 3400 E Sky Harbor Blvd, Phoenix',
    category: 'MUTUAL_AID',
    priority: 'HIGH',
    status: 'IN_PROGRESS',
    rewardCoins: 14.5,
    notes: 'Coordinate bilingual EN/ES pickup with Rosa Morales (@rosa_mesa_kitchen).',
    assignedHandle: '@brett_mcmurdy'
  },
  {
    id: 'cal-103',
    title: 'Tempe Town Lake Pool Skim & Chemical Balance Check',
    dateIso: '2026-10-29',
    timeSlot: '01:00 PM – 02:15 PM',
    city: 'Tempe, AZ',
    locationLabel: '1120 E Spence Ave, Tempe, AZ 85281',
    category: 'MUTUAL_AID',
    priority: 'MEDIUM',
    status: 'TODO',
    rewardCoins: 18.0,
    notes: 'Test free chlorine (3.0 ppm), pH (7.4), and empty monsoon leaf baskets.',
    assignedHandle: '@brett_mcmurdy'
  },
  {
    id: 'cal-104',
    title: 'East Valley Rattlegram COFDM & LoRa Mesh Net Check-In',
    dateIso: '2026-10-29',
    timeSlot: '04:00 PM – 04:30 PM',
    city: 'Tempe, AZ',
    locationLabel: 'Hayden Butte LoRa Repeater / 146.520 MHz Acoustic Burst',
    category: 'SDR_MESH',
    priority: 'MEDIUM',
    status: 'TODO',
    rewardCoins: 1.25,
    notes: 'Transmit 170-byte Ribbit COFDM status beacon + sync OPFS translation shards.',
    assignedHandle: '@brett_mcmurdy'
  },
  {
    id: 'cal-105',
    title: 'Mesa Municipal 12-Peer Petit Jury Escrow Deliberation',
    dateIso: '2026-10-30',
    timeSlot: '11:00 AM – 12:00 PM',
    city: 'Mesa, AZ',
    locationLabel: 'Mesa Civic Tribunal (#MESA-DISP-901)',
    category: 'CIVIC_JURY',
    priority: 'HIGH',
    status: 'TODO',
    rewardCoins: 1.5,
    notes: 'Review cold-chain telemetry proof for Dobson Ranch Tamale Catering dispute.',
    assignedHandle: '@brett_mcmurdy'
  },
  {
    id: 'cal-106',
    title: 'Phoenix Roosevelt Row Desert Yard & Mesquite Pruning',
    dateIso: '2026-10-30',
    timeSlot: '03:00 PM – 04:30 PM',
    city: 'Phoenix, AZ',
    locationLabel: '918 N 5th St, Phoenix, AZ 85004',
    category: 'MUTUAL_AID',
    priority: 'MEDIUM',
    status: 'TODO',
    rewardCoins: 16.0,
    notes: 'Rake decomposed granite courtyard and trim mesquite branches.',
    assignedHandle: '@brett_mcmurdy'
  },
  {
    id: 'cal-107',
    title: 'Phoenix Grand Jury (24-Peer) Solar Microgrid Audit',
    dateIso: '2026-10-31',
    timeSlot: '02:00 PM – 03:30 PM',
    city: 'Phoenix, AZ',
    locationLabel: 'Phoenix Municipal Justice Node (#PHX-DISP-903)',
    category: 'CIVIC_JURY',
    priority: 'HIGH',
    status: 'TODO',
    rewardCoins: 2.5,
    notes: 'Verify 48V LiFePO4 inverter telemetry logs for Camelback Microgrid Coop.',
    assignedHandle: '@brett_mcmurdy'
  }
];

class CalendarTaskService {
  private items: CalendarScheduleItem[] = [...INITIAL_SCHEDULE_ITEMS];

  public getAllItems(): CalendarScheduleItem[] {
    return [...this.items];
  }

  public toggleTaskStatus(id: string): {
    item: CalendarScheduleItem | null;
    completedJustNow: boolean;
  } {
    let updatedItem: CalendarScheduleItem | null = null;
    let completedJustNow = false;

    this.items = this.items.map((item) => {
      if (item.id !== id) return item;
      const nextStatus: TaskStatus =
        item.status === 'TODO'
          ? 'IN_PROGRESS'
          : item.status === 'IN_PROGRESS'
          ? 'DONE'
          : 'TODO';
      if (nextStatus === 'DONE' && item.status !== 'DONE') {
        completedJustNow = true;
      }
      updatedItem = { ...item, status: nextStatus };
      return updatedItem;
    });

    return { item: updatedItem, completedJustNow };
  }

  public addScheduleItem(input: {
    title: string;
    dateIso: string;
    timeSlot: string;
    city: 'Mesa, AZ' | 'Tempe, AZ' | 'Phoenix, AZ';
    locationLabel: string;
    category: CalendarTaskCategory;
    priority: TaskPriority;
    rewardCoins: number;
    notes: string;
  }): CalendarScheduleItem {
    const created: CalendarScheduleItem = {
      id: `cal-${Date.now().toString(36)}`,
      ...input,
      status: 'TODO',
      assignedHandle: '@brett_mcmurdy'
    };
    this.items = [created, ...this.items];
    return created;
  }
}

export const calendarTaskService = new CalendarTaskService();
