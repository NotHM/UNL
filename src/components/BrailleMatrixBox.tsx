import React, { useEffect, useMemo, useState } from 'react';
import { getBrailleCells, toUnicodeBraille } from '../data/unlEngine';
import { profileStorageService } from '../services/profileStorageService';

interface BrailleMatrixBoxProps {
  text: string;
  langCode: string;
  titlePrefix: 'Source' | 'Target' | 'Phrase';
  forceVisible?: boolean;
  onOpenAccessibilityWithText?: (text: string) => void;
  onCellClickFeedback?: (msg: string) => void;
}

export const BrailleMatrixBox: React.FC<BrailleMatrixBoxProps> = ({
  text,
  langCode,
  titlePrefix,
  forceVisible = false,
  onOpenAccessibilityWithText,
  onCellClickFeedback
}) => {
  const [brailleEnabled, setBrailleEnabled] = useState<boolean>(
    () => profileStorageService.getSettings().brailleEnabled
  );

  useEffect(() => {
    return profileStorageService.subscribe(() => {
      setBrailleEnabled(profileStorageService.getSettings().brailleEnabled);
    });
  }, []);

  const unicodeBraille = useMemo(() => toUnicodeBraille(text || ' ', 'g2'), [text]);
  const cells = useMemo(() => getBrailleCells(unicodeBraille, 32), [unicodeBraille]);

  // Strictly respect the app-level Braille toggle unless explicitly forced in dedicated Accessibility inspector
  if (!brailleEnabled && !forceVisible) {
    return null;
  }

  return (
    <div
      data-testid="app-level-braille-matrix"
      className="rounded-2xl bg-slate-950/95 border border-amber-500/40 p-4 space-y-3"
    >
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2 text-xs font-bold text-amber-300">
          <span className="font-mono text-lg leading-none">⠿</span>
          <span>
            {titlePrefix} Tactile Braille Matrix ({langCode}) · Liblouis UEB Grade 2
          </span>
        </div>

        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={() => {
              if (navigator.clipboard) {
                navigator.clipboard.writeText(unicodeBraille).catch(() => {});
              }
              if (onCellClickFeedback) {
                onCellClickFeedback(
                  `⠿ Copied ${titlePrefix} (${langCode}) Braille Unicode: ${unicodeBraille}`
                );
              }
            }}
            className="px-2.5 py-1 rounded-lg bg-slate-900 hover:bg-slate-800 border border-slate-700 text-xs font-semibold text-slate-200 transition"
          >
            Copy Braille
          </button>
          {onOpenAccessibilityWithText && (
            <button
              type="button"
              onClick={() => onOpenAccessibilityWithText(text)}
              className="text-xs font-bold text-sky-400 hover:underline"
            >
              Inspect →
            </button>
          )}
        </div>
      </div>

      {/* Extra-Large Physical 6-Dot Tactile Cell Matrix */}
      <div className="flex flex-wrap items-center gap-y-2 pt-1">
        {cells.map((cell, idx) =>
          cell.isSpace ? (
            <span key={`sp-${idx}`} className="inline-block w-5" />
          ) : (
            <button
              key={`brl-${titlePrefix}-${idx}`}
              type="button"
              onClick={() => {
                if (onCellClickFeedback) {
                  const activeDots =
                    cell.dots
                      .map((d, i) => (d ? i + 1 : null))
                      .filter(Boolean)
                      .join('-') || 'None';
                  onCellClickFeedback(
                    `⠿ ${titlePrefix} (${langCode}) Cell "${cell.char}" · Raised Dots: ${activeDots}`
                  );
                }
              }}
              className="braille-cell-visual hover:scale-105 transition cursor-pointer"
              title={`${titlePrefix} Braille Cell ${cell.char}`}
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

      {/* Extra-Large High-Contrast Unicode Braille Strip */}
      <div
        data-testid="large-unicode-braille-line"
        className="p-3 rounded-xl bg-slate-900/90 border border-amber-500/30 font-mono text-2xl md:text-3xl tracking-widest text-amber-300 font-bold select-all overflow-x-auto leading-relaxed"
      >
        {unicodeBraille}
      </div>
    </div>
  );
};
