import React from 'react';
import { PhoneticBreakdown } from '../data/unlEngine';
import {
  PhononVoiceProfile,
  StudioPersonaId,
  TtsEngineMode
} from '../services/phononEngine';
import { PhoneticChunkPlayer } from './PhoneticChunkPlayer';

export interface PhoneticGuideBoxProps {
  label?: string;
  titlePrefix?: string;
  langCode: string;
  text?: string;
  textToSpeak?: string;
  breakdown?: PhoneticBreakdown;
  phonetics?: PhoneticBreakdown;
  ttsMode?: TtsEngineMode;
  phononProfile?: PhononVoiceProfile;
  personaId?: StudioPersonaId;
  onTelemetry?: (msg: string) => void;
  onTelemetryChange?: (msg: string) => void;
}

export const PhoneticGuideBox: React.FC<PhoneticGuideBoxProps> = ({
  label,
  titlePrefix,
  langCode,
  text,
  textToSpeak,
  breakdown,
  phonetics,
  onTelemetry,
  onTelemetryChange
}) => {
  const resolvedText = text ?? textToSpeak ?? '';
  const resolvedBreakdown = breakdown || phonetics;
  const resolvedCallback = onTelemetry || onTelemetryChange;

  return (
    <PhoneticChunkPlayer
      text={resolvedText}
      langCode={langCode}
      explicitPhonetic={resolvedBreakdown?.phoneticString}
      label={label || `${titlePrefix || 'Speak'} (${langCode})`}
      onShowToast={resolvedCallback}
    />
  );
};
