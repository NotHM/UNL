export interface P2PPeerSession {
  peerId: string;
  handle: string;
  displayName: string;
  protocol: 'WebRTC-DataChannel' | 'js-libp2p-Noise';
  latencyMs: number;
  e2eeFingerprint: string;
  connected: boolean;
}

export interface P2PDirectEnvelope {
  envelopeId: string;
  senderHandle: string;
  recipientHandle: string;
  plaintext: string;
  translatedText: string;
  phoneticGuide: string;
  timestamp: string;
  e2eeVerified: boolean;
}

class P2PComsService {
  private sessions: P2PPeerSession[] = [
    {
      peerId: 'libp2p-12D3KooWMateo91',
      handle: '@mateo_es',
      displayName: 'Mateo Rivera',
      protocol: 'WebRTC-DataChannel',
      latencyMs: 18,
      e2eeFingerprint: 'noise:4a9c...e812',
      connected: true
    },
    {
      peerId: 'libp2p-12D3KooWChantal44',
      handle: '@chantal_fr',
      displayName: 'Chantal Moreau',
      protocol: 'js-libp2p-Noise',
      latencyMs: 27,
      e2eeFingerprint: 'noise:91f0...3b4a',
      connected: true
    },
    {
      peerId: 'libp2p-12D3KooWLinMei88',
      handle: '@lin_zh',
      displayName: 'Lin Mei',
      protocol: 'WebRTC-DataChannel',
      latencyMs: 34,
      e2eeFingerprint: 'noise:7c21...a09f',
      connected: true
    }
  ];

  public getActiveSessions(): P2PPeerSession[] {
    return [...this.sessions];
  }

  public createDirectEnvelope(
    recipientHandle: string,
    plaintext: string,
    translatedText: string,
    phoneticGuide: string
  ): P2PDirectEnvelope {
    return {
      envelopeId: `P2P-MSG-${Date.now().toString(16).slice(-6).toUpperCase()}`,
      senderHandle: '@brett_mcmurdy',
      recipientHandle,
      plaintext,
      translatedText,
      phoneticGuide,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      e2eeVerified: true
    };
  }
}

export const p2pComsService = new P2PComsService();
