import React, { useEffect, useMemo, useState } from 'react';
import {
  chunkPhraseIntoPhoneticWords,
  PhoneticWordChunk
} from '../data/dictionaryData';
import { profileStorageService } from '../services/profileStorageService';
import { translateWithFullAccuracy } from '../services/translationEngine';
import {
  PLAYBACK_SPEED_MENU,
  PlaybackSpeedOption,
  voiceAndAgentProviderService
} from '../services/voiceAndAgentProviderService';
import { BrailleMatrixBox } from './BrailleMatrixBox';

export interface PhoneticChunkPlayerProps {
  text: string;
  langCode: string;
  explicitPhonetic?: string;
  englishMeaning?: string;
  compact?: boolean;
  label?: string;
  onEarnPoints?: (points: number, reason: string) => void;
  onShowToast?: (msg: string) => void;
}

export const PhoneticChunkPlayer: React.FC<PhoneticChunkPlayerProps> = ({
  text,
  langCode,
  explicitPhonetic,
  englishMeaning,
  compact = false,
  label,
  onEarnPoints,
  onShowToast
}) => {
  const [selectedSpeed, setSelectedSpeed] = useState<PlaybackSpeedOption>(() =>
    voiceAndAgentProviderService.getState().defaultPlaybackSpeed
  );
  const [activeWordIdx, setActiveWordIdx] = useState<number | null>(null);
  const [isPlayingPhrase, setIsPlayingPhrase] = useState<boolean>(false);
  const [isPlayingSourceEn, setIsPlayingSourceEn] = useState<boolean>(false);
  const [brailleEnabled, setBrailleEnabled] = useState<boolean>(
    () => profileStorageService.getSettings().brailleEnabled
  );
  const [nativeSourceLang, setNativeSourceLang] = useState<string>(
    () => profileStorageService.getSettings().nativeLanguage || 'EN'
  );

  useEffect(() => {
    return profileStorageService.subscribe(() => {
      const settings = profileStorageService.getSettings();
      setBrailleEnabled(settings.brailleEnabled);
      setNativeSourceLang(settings.nativeLanguage || 'EN');
    });
  }, []);

  const wordChunks = useMemo(
    () => chunkPhraseIntoPhoneticWords(text, langCode, explicitPhonetic),
    [text, langCode, explicitPhonetic]
  );

  // Always resolve what the phrase says in the user's Main/Source language (English by default)
  const resolvedSourceMeaning = useMemo(() => {
    if (englishMeaning && englishMeaning.trim()) {
      return englishMeaning.trim();
    }
    if (langCode.toUpperCase() === 'EN') {
      return text;
    }
    const tr = translateWithFullAccuracy(text, langCode.toUpperCase(), nativeSourceLang || 'EN');
    return tr.translatedText || text;
  }, [englishMeaning, text, langCode, nativeSourceLang]);

  const selectedChunk: PhoneticWordChunk | null =
    activeWordIdx !== null && wordChunks[activeWordIdx] ? wordChunks[activeWordIdx] : null;

  const handleSpeedChange = (speed: PlaybackSpeedOption) => {
    setSelectedSpeed(speed);
    voiceAndAgentProviderService.setDefaultPlaybackSpeed(speed);
    onShowToast?.(
      `🎚️ Playback speed set to ${
        speed === 0.25 ? '1/4×' : speed === 0.5 ? '1/2×' : speed === 0.75 ? '3/4×' : '1×'
      } (pitch-preserved)`
    );
  };

  const handlePlayFullPhrase = (overrideSpeed?: PlaybackSpeedOption) => {
    const speedToUse = overrideSpeed ?? selectedSpeed;
    if (overrideSpeed) {
      setSelectedSpeed(overrideSpeed);
      voiceAndAgentProviderService.setDefaultPlaybackSpeed(overrideSpeed);
    }
    setIsPlayingPhrase(true);
    void voiceAndAgentProviderService.speakNatural(text, langCode, {
      speed: speedToUse,
      onStart: (providerLabel) => {
        onShowToast?.(`🔊 ${providerLabel}: "${text}"`);
      },
      onEnd: () => {
        setIsPlayingPhrase(false);
      }
    });
    onEarnPoints?.(2, `Practiced phrase (${speedToUse}×): ${text.slice(0, 32)}`);
  };

  const handlePlaySourceEnglish = () => {
    if (!resolvedSourceMeaning) return;
    setIsPlayingSourceEn(true);
    void voiceAndAgentProviderService.speakNatural(resolvedSourceMeaning, nativeSourceLang || 'EN', {
      speed: 1.0,
      onStart: (providerLabel) => {
        onShowToast?.(`🔊 Source (${nativeSourceLang}): "${resolvedSourceMeaning}" · ${providerLabel}`);
      },
      onEnd: () => {
        setIsPlayingSourceEn(false);
      }
    });
  };

  const handleClickWordChunk = (chunk: PhoneticWordChunk) => {
    setActiveWordIdx(chunk.index);
    void voiceAndAgentProviderService.speakNatural(chunk.cleanWord, langCode, {
      speed: selectedSpeed,
      onStart: (providerLabel) => {
        onShowToast?.(
          `🔊 Word "${chunk.cleanWord}" [/${chunk.phonetic}/] (${chunk.meaning}) · ${providerLabel}`
        );
      }
    });
    onEarnPoints?.(1, `Practiced word chunk: "${chunk.cleanWord}"`);
  };

  if (!text || !text.trim()) return null;

  return (
    <div
      data-testid="phonetic-chunk-player"
      className={`rounded-2xl bg-slate-900/80 border border-slate-800/90 ${
        compact ? 'p-3.5 space-y-2.5' : 'p-4 space-y-3'
      } transition-all`}
    >
      {/* Top Bar: Play Target Phrase + Play Source (English) + Speed Selector Menu (1/4, 1/2, 3/4, 1x) */}
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => handlePlayFullPhrase()}
            data-testid="play-phrase-btn"
            className="px-3.5 py-1.5 rounded-xl bg-sky-500 hover:bg-sky-400 text-slate-950 font-extrabold text-xs transition flex items-center gap-1.5 shadow-sm whitespace-nowrap"
            title={`Listen to full phrase at ${selectedSpeed}x speed`}
          >
            <i
              className={`fa-solid ${
                isPlayingPhrase ? 'fa-volume-high animate-pulse' : 'fa-play'
              } text-[10px]`}
            ></i>
            <span>{label || 'Speak Phrase'}</span>
          </button>

          {resolvedSourceMeaning && langCode.toUpperCase() !== (nativeSourceLang || 'EN') && (
            <button
              type="button"
              onClick={handlePlaySourceEnglish}
              data-testid="play-source-en-btn"
              className="px-2.5 py-1.5 rounded-xl bg-slate-950 hover:bg-slate-800 border border-slate-700 text-slate-200 text-xs font-bold transition flex items-center gap-1.5 whitespace-nowrap"
              title={`Hear meaning in your main language (${nativeSourceLang})`}
            >
              <i
                className={`fa-solid ${
                  isPlayingSourceEn ? 'fa-volume-high text-emerald-400 animate-pulse' : 'fa-volume-low text-emerald-400'
                } text-[10px]`}
              ></i>
              <span>Speak {nativeSourceLang}</span>
            </button>
          )}

          <span className="text-[11px] text-slate-400 hidden xl:inline">
            Tap any word below to hear it individually
          </span>
        </div>

        {/* Speed Control Menu: Dropdown + Quick Segmented Buttons (1/4, 1/2, 3/4, 1x) */}
        <div className="flex items-center gap-1.5">
          <label className="text-[10px] font-semibold uppercase tracking-wider text-slate-400">
            Speed:
          </label>
          <select
            aria-label="Playback Speed Menu"
            data-testid="speed-select-menu"
            value={String(selectedSpeed)}
            onChange={(e) => handleSpeedChange(Number(e.target.value) as PlaybackSpeedOption)}
            className="px-2.5 py-1 rounded-lg bg-slate-950 border border-slate-700 text-xs font-mono font-bold text-sky-300 focus:outline-none focus:border-sky-500"
          >
            {PLAYBACK_SPEED_MENU.map((opt) => (
              <option key={opt.speed} value={String(opt.speed)}>
                {opt.label}
              </option>
            ))}
          </select>

          <div className="hidden sm:flex items-center bg-slate-950 p-0.5 rounded-lg border border-slate-800">
            {PLAYBACK_SPEED_MENU.map((opt) => {
              const isSelected = selectedSpeed === opt.speed;
              return (
                <button
                  key={opt.speed}
                  type="button"
                  onClick={() => handlePlayFullPhrase(opt.speed)}
                  className={`px-2 py-0.5 rounded-md text-[10px] font-mono font-bold transition ${
                    isSelected
                      ? 'bg-sky-500 text-slate-950'
                      : 'text-slate-400 hover:text-white'
                  }`}
                  title={opt.description}
                >
                  {opt.fractionLabel}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Prominent Source Language (English / Main Language) Translation Bar — ALWAYS VISIBLE */}
      {resolvedSourceMeaning && (
        <div
          data-testid="source-language-meaning-banner"
          className="px-3 py-2 rounded-xl bg-slate-950/90 border border-slate-800/90 flex flex-wrap items-center justify-between gap-2 text-xs"
        >
          <div className="flex items-center gap-2">
            <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-emerald-400 shrink-0">
              {nativeSourceLang || 'EN'} (Main):
            </span>
            <span className="font-semibold text-slate-100 leading-snug">
              &ldquo;{resolvedSourceMeaning}&rdquo;
            </span>
          </div>
        </div>
      )}

      {/* Interactive Word-by-Word Phonetic Chunks */}
      <div className="flex flex-wrap items-stretch gap-1.5" data-testid="word-chunks-container">
        {wordChunks.map((chunk) => {
          const isSelected = activeWordIdx === chunk.index;
          return (
            <button
              key={`${chunk.word}-${chunk.index}`}
              type="button"
              onClick={() => handleClickWordChunk(chunk)}
              data-testid={`word-chunk-${chunk.index}`}
              className={`group px-2.5 py-1.5 rounded-xl border text-left transition flex flex-col justify-between min-w-[64px] ${
                isSelected
                  ? 'bg-sky-500/20 border-sky-400 text-white shadow-sm shadow-sky-500/10'
                  : 'bg-slate-950/80 hover:bg-slate-800/90 border-slate-800 hover:border-slate-700 text-slate-100'
              }`}
              title={`Click to hear "${chunk.cleanWord}" (${chunk.phonetic}) — ${chunk.meaning}`}
            >
              <div className="flex items-center justify-between gap-1.5">
                <span className="text-xs sm:text-sm font-bold tracking-tight text-white group-hover:text-sky-300">
                  {chunk.word}
                </span>
                <i className="fa-solid fa-volume-low text-[9px] text-sky-400 opacity-75 group-hover:opacity-100"></i>
              </div>
              <span className="text-[10px] font-mono text-amber-300/90 mt-0.5">
                {chunk.phonetic}
              </span>
              {chunk.meaning && chunk.meaning.toLowerCase() !== chunk.cleanWord.toLowerCase() && (
                <span className="text-[10px] text-emerald-300/85 truncate max-w-[110px]">
                  {chunk.meaning}
                </span>
              )}
            </button>
          );
        })}
      </div>

      {/* Selected Word Phonetic & Syllable Inspector */}
      {selectedChunk && (
        <div
          data-testid="selected-word-phonetic-inspector"
          className="px-3.5 py-2.5 rounded-xl bg-slate-950 border border-sky-500/40 flex flex-wrap items-center justify-between gap-3 text-xs"
        >
          <div className="flex flex-wrap items-center gap-2.5">
            <span className="font-extrabold text-white text-sm">
              &ldquo;{selectedChunk.cleanWord}&rdquo;
            </span>
            <span className="px-2 py-0.5 rounded bg-sky-500/15 text-sky-300 font-mono text-[11px]">
              /{selectedChunk.phonetic}/
            </span>
            <span className="text-slate-400 font-mono text-[11px]">
              IPA: {selectedChunk.ipa}
            </span>
            <span className="text-slate-300">
              Syllables:{' '}
              <strong className="font-mono text-amber-300">
                {selectedChunk.syllables.join(' · ')}
              </strong>
            </span>
            {selectedChunk.meaning && (
              <span className="text-emerald-300 font-semibold">
                {nativeSourceLang || 'EN'}: &ldquo;{selectedChunk.meaning}&rdquo;
              </span>
            )}
          </div>

          <div className="flex items-center gap-1.5">
            {PLAYBACK_SPEED_MENU.map((opt) => (
              <button
                key={opt.speed}
                type="button"
                onClick={() => {
                  setSelectedSpeed(opt.speed);
                  void voiceAndAgentProviderService.speakNatural(
                    selectedChunk.cleanWord,
                    langCode,
                    { speed: opt.speed }
                  );
                }}
                className={`px-2 py-0.5 rounded text-[10px] font-mono font-bold transition ${
                  selectedSpeed === opt.speed
                    ? 'bg-sky-500 text-slate-950'
                    : 'bg-slate-900 text-slate-300 hover:bg-slate-800'
                }`}
              >
                🔊 {opt.fractionLabel}
              </button>
            ))}
          </div>
        </div>
      )}

      {/* App-Level Braille Output: Hidden unless enabled in global settings */}
      {brailleEnabled && (
        <BrailleMatrixBox
          text={text}
          langCode={langCode}
          titlePrefix="Phrase"
          onCellClickFeedback={onShowToast}
        />
      )}
    </div>
  );
};
