import {
  meshComsService,
  MeshTransportProtocol,
  RoutedMeshPacket
} from '../meshcoms/meshComsService';
import { p2pComsService, P2PDirectEnvelope } from '../p2p-coms/p2pComsService';

export type HybridRouteMode = 'AUTO_HYBRID' | 'P2P_WEBRTC_PRIORITY' | 'OFFLINE_LORA_MESH_ONLY';

export interface HybridDispatchResult {
  routeMode: HybridRouteMode;
  selectedTransport: string;
  p2pEnvelope?: P2PDirectEnvelope;
  meshPacket: RoutedMeshPacket;
  latencyMs: number;
  zkpTransitProof: string;
}

class HybridRouterService {
  private routeMode: HybridRouteMode = 'AUTO_HYBRID';

  public getRouteMode(): HybridRouteMode {
    return this.routeMode;
  }

  public setRouteMode(mode: HybridRouteMode): void {
    this.routeMode = mode;
  }

  public dispatchHybridMessage(
    destination: string,
    plaintext: string,
    translatedText: string,
    phoneticGuide: string,
    activeTransport: MeshTransportProtocol = 'Multiband Mesh (Meshtastic LoRa + BLE)'
  ): HybridDispatchResult {
    const p2pSessions = p2pComsService.getActiveSessions();
    const hasDirectWebRtc =
      this.routeMode !== 'OFFLINE_LORA_MESH_ONLY' &&
      p2pSessions.some((s) => s.handle === destination && s.connected);

    const p2pEnvelope = hasDirectWebRtc
      ? p2pComsService.createDirectEnvelope(
          destination,
          plaintext,
          translatedText,
          phoneticGuide
        )
      : undefined;

    const meshPacket = meshComsService.routePacket({
      destHandle: destination,
      transport: activeTransport,
      payloadType: 'DM_TEXT',
      payloadSummary: `${plaintext} -> ${translatedText}`
    });

    return {
      routeMode: this.routeMode,
      selectedTransport: hasDirectWebRtc
        ? 'Hybrid Dual-Path (WebRTC DataChannel + LoRa Backup)'
        : meshPacket.transport,
      p2pEnvelope,
      meshPacket,
      latencyMs: hasDirectWebRtc ? 19 : meshPacket.latencyMs,
      zkpTransitProof: meshPacket.zkpTransitHash
    };
  }
}

export const hybridRouterService = new HybridRouterService();
