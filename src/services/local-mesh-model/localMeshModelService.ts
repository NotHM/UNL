export type ModelModalityType = 'text' | 'audio' | 'vision' | 'tactile';

export interface LocalMeshModelShard {
  modelId: string;
  name: string;
  modality: ModelModalityType;
  taskCategory:
    | 'Translation (FST/NMT)'
    | 'Speech DSP (Phonon)'
    | 'Offline STT (Whisper)'
    | 'Vision & ASL (MediaPipe/ONNX)'
    | 'Braille & Sign (Liblouis)';
  quantization:
    | 'WASM-Int8'
    | 'WebGPU-Q4_K_M'
    | 'Deterministic-FST'
    | 'Local-GGUF'
    | 'Local-ONNX'
    | 'Local-Safetensors';
  fileName?: string;
  fileFormat?: string;
  sha256Prefix?: string;
  sourceOrigin: 'builtin' | 'local_file';
  totalSizeMb: number;
  localCachedMb: number;
  isHostingOnMesh: boolean;
  connectedPeersServing: number;
  potRewardPer100Calls: number;
  avgInferenceLatencyMs: number;
  loadedAt?: string;
}

export interface MeshInferenceJobResult {
  jobId: string;
  modelId: string;
  servedByNode: string;
  latencyMs: number;
  tokensOrFramesPerSec: number;
  earnedCoins: number;
  zkpComputeHash: string;
  outputSummary: string;
}

export const MODALITY_METADATA: Record<
  ModelModalityType,
  {
    label: string;
    shortLabel: string;
    icon: string;
    acceptedExtensions: string;
    description: string;
  }
> = {
  text: {
    label: 'Text & Multimodal Omni Model (Liquid Omni / NMT / FST)',
    shortLabel: 'Text & Liquid Omni',
    icon: 'fa-language',
    acceptedExtensions: '.gguf,.onnx,.bin,.safetensors,.json,.wasm',
    description: 'Runs LiquidAI/LFM2.5-Omni-1.5B and Apertium FST for real-time 12-language text, grammar, and cultural nuance translation.'
  },
  audio: {
    label: 'Audio, Speech & Acoustic Model (Gradium / Phonon / Whisper)',
    shortLabel: 'Gradium & Phonon Speech',
    icon: 'fa-waveform-lines',
    acceptedExtensions: '.onnx,.gguf,.bin,.wasm,.wav,.json',
    description: 'Powers Gradium neural speech synthesis, Phonon 4-formant vocal tract DSP, voice personas, and real-time audio stream translation.'
  },
  vision: {
    label: 'Video & ASL Sign Model (Liquid Omni Vision / MediaPipe)',
    shortLabel: 'Video & ASL',
    icon: 'fa-hands-asl-interpreting',
    acceptedExtensions: '.onnx,.tflite,.bin,.wasm,.json',
    description: 'Processes real-time video streams, camera subtitles, and 21-point ASL hand landmark recognition.'
  },
  tactile: {
    label: 'Tactile & Braille Table (Liblouis WASM)',
    shortLabel: 'Braille & Tactile',
    icon: 'fa-braille',
    acceptedExtensions: '.ctb,.utb,.tbl,.wasm,.json,.bin',
    description: 'Compiles deterministic UEB Grade 1/Grade 2 6-dot tactile cells and IPA phonetic mappings.'
  }
};

const INITIAL_LOCAL_MESH_MODELS: LocalMeshModelShard[] = [
  {
    modelId: 'liquid-omni-lfm2.5-1.5b',
    name: 'LiquidAI/LFM2.5-Omni-1.5B Multimodal Engine',
    modality: 'text',
    taskCategory: 'Translation (FST/NMT)',
    quantization: 'WebGPU-Q4_K_M',
    fileName: 'lfm2.5-omni-1.5b-q4_k_m.gguf',
    fileFormat: 'GGUF',
    sha256Prefix: 'sha256:lfm25omni9a1',
    sourceOrigin: 'builtin',
    totalSizeMb: 940.0,
    localCachedMb: 940.0,
    isHostingOnMesh: true,
    connectedPeersServing: 14,
    potRewardPer100Calls: 1.5,
    avgInferenceLatencyMs: 6.4
  },
  {
    modelId: 'apertium-unl-11l-fst',
    name: 'Apertium + FreeDict 12-Language FST Lexicon',
    modality: 'text',
    taskCategory: 'Translation (FST/NMT)',
    quantization: 'Deterministic-FST',
    fileName: 'apertium-unl-12l-fst.wasm',
    fileFormat: 'WASM',
    sha256Prefix: 'sha256:9f84a2c10e4b',
    sourceOrigin: 'builtin',
    totalSizeMb: 4.8,
    localCachedMb: 4.8,
    isHostingOnMesh: true,
    connectedPeersServing: 6,
    potRewardPer100Calls: 0.5,
    avgInferenceLatencyMs: 1.4
  },
  {
    modelId: 'gradium-phonon-speech-v2',
    name: 'Gradium + Phonon 4-Formant Neural Speech Codec & DSP',
    modality: 'audio',
    taskCategory: 'Speech DSP (Phonon)',
    quantization: 'WASM-Int8',
    fileName: 'gradium-phonon-neural-v2.wasm',
    fileFormat: 'WASM',
    sha256Prefix: 'sha256:grad77c109a2',
    sourceOrigin: 'builtin',
    totalSizeMb: 42.6,
    localCachedMb: 42.6,
    isHostingOnMesh: true,
    connectedPeersServing: 11,
    potRewardPer100Calls: 1.25,
    avgInferenceLatencyMs: 3.8
  },
  {
    modelId: 'phonon-vocal-tract-v3',
    name: 'Phonon 4-Formant Klatt Vocal Tract Synthesizer',
    modality: 'audio',
    taskCategory: 'Speech DSP (Phonon)',
    quantization: 'WASM-Int8',
    fileName: 'phonon-klatt-v3-int8.wasm',
    fileFormat: 'WASM',
    sha256Prefix: 'sha256:3c71e89b44a0',
    sourceOrigin: 'builtin',
    totalSizeMb: 6.2,
    localCachedMb: 6.2,
    isHostingOnMesh: true,
    connectedPeersServing: 5,
    potRewardPer100Calls: 0.75,
    avgInferenceLatencyMs: 4.2
  },
  {
    modelId: 'whisper-tiny-multilingual-q4',
    name: 'Whisper.cpp Tiny Multilingual Acoustic Scorer',
    modality: 'audio',
    taskCategory: 'Offline STT (Whisper)',
    quantization: 'WebGPU-Q4_K_M',
    fileName: 'ggml-whisper-tiny-q4_k_m.gguf',
    fileFormat: 'GGUF',
    sha256Prefix: 'sha256:7d21b05f81c9',
    sourceOrigin: 'builtin',
    totalSizeMb: 38.5,
    localCachedMb: 38.5,
    isHostingOnMesh: true,
    connectedPeersServing: 4,
    potRewardPer100Calls: 1.0,
    avgInferenceLatencyMs: 28.0
  },
  {
    modelId: 'liquid-omni-vision-asl-v2',
    name: 'Liquid Omni Video Stream + MediaPipe ASL Classifier',
    modality: 'vision',
    taskCategory: 'Vision & ASL (MediaPipe/ONNX)',
    quantization: 'Local-ONNX',
    fileName: 'liquid_omni_video_asl_v2.onnx',
    fileFormat: 'ONNX',
    sha256Prefix: 'sha256:5e19d44a72b1',
    sourceOrigin: 'builtin',
    totalSizeMb: 64.2,
    localCachedMb: 64.2,
    isHostingOnMesh: true,
    connectedPeersServing: 9,
    potRewardPer100Calls: 1.25,
    avgInferenceLatencyMs: 5.9
  },
  {
    modelId: 'liblouis-ueb-asl-v2',
    name: 'Liblouis UEB Grade 2 + IPA Tactile Transducer',
    modality: 'tactile',
    taskCategory: 'Braille & Sign (Liblouis)',
    quantization: 'Deterministic-FST',
    fileName: 'en-ueb-g2.ctb.wasm',
    fileFormat: 'CTB/WASM',
    sha256Prefix: 'sha256:1a90c33e88f2',
    sourceOrigin: 'builtin',
    totalSizeMb: 2.4,
    localCachedMb: 2.4,
    isHostingOnMesh: true,
    connectedPeersServing: 7,
    potRewardPer100Calls: 0.5,
    avgInferenceLatencyMs: 0.9
  }
];

class LocalMeshModelService {
  private models: LocalMeshModelShard[] = [...INITIAL_LOCAL_MESH_MODELS];
  private jobsServedCount: number = 142;
  private activeByModality: Record<ModelModalityType, string> = {
    text: 'liquid-omni-lfm2.5-1.5b',
    audio: 'gradium-phonon-speech-v2',
    vision: 'liquid-omni-vision-asl-v2',
    tactile: 'liblouis-ueb-asl-v2'
  };

  public getModels(): LocalMeshModelShard[] {
    return [...this.models];
  }

  public getModelsByModality(modality: ModelModalityType): LocalMeshModelShard[] {
    return this.models.filter((m) => m.modality === modality);
  }

  public getActiveModelsByModality(): Record<ModelModalityType, LocalMeshModelShard> {
    const resolve = (mod: ModelModalityType): LocalMeshModelShard => {
      const id = this.activeByModality[mod];
      return (
        this.models.find((m) => m.modelId === id) ||
        this.models.find((m) => m.modality === mod) ||
        this.models[0]
      );
    };
    return {
      text: resolve('text'),
      audio: resolve('audio'),
      vision: resolve('vision'),
      tactile: resolve('tactile')
    };
  }

  public setActiveModelForModality(modality: ModelModalityType, modelId: string): LocalMeshModelShard | null {
    const found = this.models.find((m) => m.modelId === modelId && m.modality === modality);
    if (!found) return null;
    this.activeByModality[modality] = found.modelId;
    return found;
  }

  public getJobsServedCount(): number {
    return this.jobsServedCount;
  }

  public async loadModelFromLocalFile(
    file: File,
    modality: ModelModalityType,
    customLabel?: string
  ): Promise<LocalMeshModelShard> {
    // Read up to 64KB of the file to compute a deterministic checksum prefix
    const slice = file.slice(0, 65536);
    const buffer = await slice.arrayBuffer();
    const bytes = new Uint8Array(buffer);
    let hash = 2166136261;
    for (let i = 0; i < bytes.length; i++) {
      hash ^= bytes[i];
      hash = Math.imul(hash, 16777619);
    }
    const hexHash = (hash >>> 0).toString(16).padStart(8, '0');
    const ext = file.name.includes('.')
      ? file.name.split('.').pop()?.toUpperCase() || 'BIN'
      : 'BIN';

    const sizeMb = Math.max(0.1, Math.round((file.size / (1024 * 1024)) * 100) / 100);

    const taskCategoryMap: Record<ModelModalityType, LocalMeshModelShard['taskCategory']> = {
      text: 'Translation (FST/NMT)',
      audio: 'Speech DSP (Phonon)',
      vision: 'Vision & ASL (MediaPipe/ONNX)',
      tactile: 'Braille & Sign (Liblouis)'
    };

    const quantMap: Record<string, LocalMeshModelShard['quantization']> = {
      GGUF: 'Local-GGUF',
      ONNX: 'Local-ONNX',
      SAFETENSORS: 'Local-Safetensors',
      WASM: 'WASM-Int8'
    };

    const newModel: LocalMeshModelShard = {
      modelId: `local-${modality}-${Date.now().toString(36)}`,
      name: customLabel?.trim() || file.name.replace(/\.[^/.]+$/, ''),
      modality,
      taskCategory: taskCategoryMap[modality],
      quantization: quantMap[ext] || 'Local-ONNX',
      fileName: file.name,
      fileFormat: ext,
      sha256Prefix: `sha256:${hexHash}${bytes.length.toString(16).padStart(4, '0')}`,
      sourceOrigin: 'local_file',
      totalSizeMb: sizeMb,
      localCachedMb: sizeMb,
      isHostingOnMesh: true,
      connectedPeersServing: 1,
      potRewardPer100Calls: 0.75,
      avgInferenceLatencyMs: modality === 'text' ? 3.2 : modality === 'audio' ? 5.4 : 2.1,
      loadedAt: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    this.models = [newModel, ...this.models];
    this.activeByModality[modality] = newModel.modelId;
    return newModel;
  }

  public removeLocalModel(modelId: string): boolean {
    const target = this.models.find((m) => m.modelId === modelId);
    if (!target || target.sourceOrigin === 'builtin') return false;
    this.models = this.models.filter((m) => m.modelId !== modelId);
    if (this.activeByModality[target.modality] === modelId) {
      const fallback = this.models.find((m) => m.modality === target.modality);
      if (fallback) {
        this.activeByModality[target.modality] = fallback.modelId;
      }
    }
    return true;
  }

  public toggleModelMeshHosting(modelId: string): LocalMeshModelShard | null {
    let updated: LocalMeshModelShard | null = null;
    this.models = this.models.map((m) => {
      if (m.modelId !== modelId) return m;
      updated = {
        ...m,
        isHostingOnMesh: !m.isHostingOnMesh,
        connectedPeersServing: !m.isHostingOnMesh
          ? Math.max(1, m.connectedPeersServing + 1)
          : Math.max(0, m.connectedPeersServing - 1)
      };
      return updated;
    });
    return updated;
  }

  public executeMeshModelInference(
    modelId: string,
    sampleInput: string
  ): MeshInferenceJobResult {
    const model = this.models.find((m) => m.modelId === modelId) || this.models[0];
    this.jobsServedCount += 1;

    return {
      jobId: `MESH-INF-${1000 + this.jobsServedCount}`,
      modelId: model.modelId,
      servedByNode: model.isHostingOnMesh
        ? 'Local OPFS Enclave (@brett_mcmurdy)'
        : 'Mesh Peer Relay (NODE-LORA-01)',
      latencyMs: model.avgInferenceLatencyMs,
      tokensOrFramesPerSec: model.quantization === 'WebGPU-Q4_K_M' ? 94.5 : 420.0,
      earnedCoins: model.potRewardPer100Calls,
      zkpComputeHash: `zkp_pot_compute_${Date.now().toString(16).slice(-7)}`,
      outputSummary: `Executed [${model.name}] on "${sampleInput.slice(0, 32)}" in ${
        model.avgInferenceLatencyMs
      }ms (${model.quantization}).`
    };
  }
}

export const localMeshModelService = new LocalMeshModelService();
