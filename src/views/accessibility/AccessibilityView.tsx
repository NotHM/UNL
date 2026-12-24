import React, { useMemo } from 'react';
import { getBrailleCells, toUnicodeBraille } from '../../data/unlEngine';
import { phononSpeechEngine } from '../../services/phononEngine';
import { translateWithFullAccuracy } from '../../services/translationEngine';
import { AslTranscriberSuite } from './AslTranscriberSuite';

export interface AccessibilityViewProps {
  brailleInput: string;
  brailleGrade: 'g2' | 'g1' | 'fallback';
  onChangeBrailleInput: (val: string) => void;
  onChangeBrailleGrade: (grade: 'g2' | 'g1' | 'fallback') => void;
  onAwardAslReward: (coins: number, msg: string) => void;
  onShowToast: (msg: string) => void;
}

export const AccessibilityView: React.FC<AccessibilityViewProps> = ({
  brailleInput,
  brailleGrade,
  onChangeBrailleInput,
  onChangeBrailleGrade,
  onAwardAslReward,
  onShowToast
}) => {
  const accessibilityBrailleUnicode = useMemo(
    () => toUnicodeBraille(brailleInput || 'United Nations', brailleGrade),
    [brailleInput, brailleGrade]
  );

  const accessibilityBrailleCells = useMemo(
    () => getBrailleCells(accessibilityBrailleUnicode, 28),
    [accessibilityBrailleUnicode]
  );

  return (
    <section className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2 px-1">
        <div>
          <h2 className="font-extrabold text-base text-slate-900 dark:text-white">
            Universal Accessibility Suite — Liblouis Braille &amp; American Sign Language
          </h2>
          <p className="text-xs text-slate-500">
            Synchronized 6-dot tactile Braille contractions, spatial ASL glossing, and 26-vector manual fingerspelling.
          </p>
        </div>

        <select
          value={brailleGrade}
          onChange={(e) => onChangeBrailleGrade(e.target.value as 'g2' | 'g1' | 'fallback')}
          className="text-xs font-semibold px-3 py-1.5 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700"
        >
          <option value="g2">Liblouis UEB Grade 2 Contractions (WASM)</option>
          <option value="g1">Liblouis Grade 1 Uncontracted</option>
          <option value="fallback">Braille.js 1-to-1 Fallback</option>
        </select>
      </div>

      {/* 1. Liblouis 6-Dot Tactile Engine & 2. ASL Spatial Gloss Engine */}
      <div className="cupertino-card p-6 space-y-4">
        <div className="flex items-center justify-between">
          <h3 className="font-bold text-xs text-slate-900 dark:text-white">
            1. Liblouis WASM / Braille.js Interactive 6-Dot Tactile Engine
          </h3>
          <button
            type="button"
            onClick={() =>
              phononSpeechEngine.speakPhrase(brailleInput, 'BRL', {
                ttsMode: 'phonon',
                personaId: 'elena'
              })
            }
            className="px-3.5 py-1.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-semibold text-xs transition"
          >
            🔊 Tactile Audio Readback
          </button>
        </div>

        <input
          type="text"
          value={brailleInput}
          onChange={(e) => onChangeBrailleInput(e.target.value)}
          className="w-full px-4 py-2.5 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-sm font-semibold focus:outline-none"
          placeholder="Type phrase to convert to Grade 2 Braille & ASL..."
        />

        <div className="rounded-xl bg-slate-900 text-white p-5 space-y-3">
          <div className="flex items-center justify-between">
            <span className="text-xs text-slate-400">
              Tactile 6-Dot Cell Matrix (Select any cell to inspect active dots):
            </span>
            <button
              type="button"
              onClick={() => {
                if (navigator.clipboard) {
                  navigator.clipboard.writeText(accessibilityBrailleUnicode).catch(() => {});
                }
                onShowToast('⠿ Copied Braille Unicode to clipboard!');
              }}
              className="text-xs font-semibold text-amber-300 underline"
            >
              Copy Unicode
            </button>
          </div>

          <div className="flex flex-wrap items-center pt-1">
            {accessibilityBrailleCells.map((cell, idx) =>
              cell.isSpace ? (
                <span key={`sp-${idx}`} className="inline-block w-4" />
              ) : (
                <button
                  key={`cell-${idx}`}
                  type="button"
                  onClick={() =>
                    onShowToast(
                      `⠿ Braille Cell "${cell.char}" — Active Dots: ${
                        cell.dots
                          .map((d, i) => (d ? i + 1 : null))
                          .filter(Boolean)
                          .join('-') || 'None'
                      }`
                    )
                  }
                  className="braille-cell-visual hover:scale-110 transition"
                  title={`Braille Cell ${cell.char}`}
                >
                  <span className={`braille-dot-visual ${cell.dots[0] ? 'filled' : ''}`} />
                  <span className={`braille-dot-visual ${cell.dots[3] ? 'filled' : ''}`} />
                  <span className={`braille-dot-visual ${cell.dots[1] ? 'filled' : ''}`} />
                  <span className={`braille-dot-visual ${cell.dots[4] ? 'filled' : ''}`} />
                  <span className={`braille-dot-visual ${cell.dots[2] ? 'filled' : ''}`} />
                  <span className={`braille-dot-visual ${cell.dots[5] ? 'filled' : ''}`} />
                </button>
              )
            )}
          </div>

          <div className="font-mono text-base tracking-widest text-amber-300 font-bold select-all">
            {accessibilityBrailleUnicode}
          </div>
        </div>

        {/* 2. ASL Spatial Topic-Comment Gloss */}
        <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-800/70 border border-slate-200 dark:border-slate-700 space-y-2 text-xs">
          <div className="flex items-center justify-between">
            <span className="font-bold text-slate-900 dark:text-white">
              2. ASL (American Sign Language) Gloss &amp; Non-Manual Marker Engine
            </span>
            <span className="font-mono text-[11px] text-slate-500">
              Spatial Topic-Comment Grammar
            </span>
          </div>
          <div className="p-3 rounded-lg bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 font-mono text-xs font-bold text-slate-800 dark:text-amber-200">
            {translateWithFullAccuracy(brailleInput, 'EN', 'ASL').translatedText}
          </div>
        </div>
      </div>

      {/* 3. ASL Sign Language Text Transcriber & A-Z Hand Vector Suite */}
      <AslTranscriberSuite
        inputText={brailleInput}
        onChangeInputText={onChangeBrailleInput}
        onAwardAslReward={onAwardAslReward}
        onShowToast={onShowToast}
      />
    </section>
  );
};
