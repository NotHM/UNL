import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  ASL_ALPHABET_LIBRARY,
  ASL_ALPHABET_LIST,
  ASL_FINGERSPELL_QUIZZES,
  AslSignItem
} from '../data/aslAlphabetLibrary';
import { toUnicodeBraille } from '../data/unlEngine';
import { phononSpeechEngine } from '../services/phononEngine';

interface AslTranscriberSuiteProps {
  inputText: string;
  onChangeInputText: (nextText: string) => void;
  onAwardAslReward?: (coins: number, message: string) => void;
  onShowToast: (msg: string) => void;
}

type AslSubTab = 'transcriber' | 'library' | 'quiz';

export const AslTranscriberSuite: React.FC<AslTranscriberSuiteProps> = ({
  inputText,
  onChangeInputText,
  onAwardAslReward,
  onShowToast
}) => {
  const [subTab, setSubTab] = useState<AslSubTab>('transcriber');
  const [animSpeedMs, setAnimSpeedMs] = useState<number>(800);
  const [isPlaying, setIsPlaying] = useState<boolean>(false);
  const [loopPlayback, setLoopPlayback] = useState<boolean>(false);
  const [speakOnStep, setSpeakOnStep] = useState<boolean>(true);
  const [activeSignIndex, setActiveSignIndex] = useState<number | null>(null);
  const [inspectedLetter, setInspectedLetter] = useState<string>('A');

  // Fingerspelling Recognition Quiz state
  const [quizIndex, setQuizIndex] = useState<number>(0);
  const [hideQuizLetters, setHideQuizLetters] = useState<boolean>(true);
  const [solvedQuizIds, setSolvedQuizIds] = useState<string[]>([]);

  const timerRef = useRef<number | null>(null);

  const normalizedChars = useMemo(() => {
    const raw = (inputText || '').toUpperCase();
    return raw.split('');
  }, [inputText]);

  // Stop timer on unmount
  useEffect(() => {
    return () => {
      if (timerRef.current) {
        window.clearInterval(timerRef.current);
      }
    };
  }, []);

  // Handle sequential animation timer
  useEffect(() => {
    if (!isPlaying) {
      if (timerRef.current) {
        window.clearInterval(timerRef.current);
        timerRef.current = null;
      }
      return;
    }

    if (normalizedChars.length === 0) {
      setIsPlaying(false);
      setActiveSignIndex(null);
      return;
    }

    timerRef.current = window.setInterval(() => {
      setActiveSignIndex((prev) => {
        const nextIdx = prev === null ? 0 : prev + 1;
        if (nextIdx >= normalizedChars.length) {
          if (loopPlayback) {
            const firstChar = normalizedChars[0];
            if (speakOnStep && firstChar && firstChar !== ' ') {
              phononSpeechEngine.speakPhrase(firstChar, 'ASL', {
                ttsMode: 'phonon',
                personaId: 'elena'
              });
            }
            return 0;
          }
          setIsPlaying(false);
          return null;
        }
        const ch = normalizedChars[nextIdx];
        if (speakOnStep && ch && ch !== ' ') {
          phononSpeechEngine.speakPhrase(ch, 'ASL', {
            ttsMode: 'phonon',
            personaId: 'elena'
          });
        }
        return nextIdx;
      });
    }, animSpeedMs);

    return () => {
      if (timerRef.current) {
        window.clearInterval(timerRef.current);
        timerRef.current = null;
      }
    };
  }, [isPlaying, animSpeedMs, normalizedChars, loopPlayback, speakOnStep]);

  const handleStartAnimation = (customText?: string) => {
    const targetStr = (customText !== undefined ? customText : inputText).toUpperCase();
    if (!targetStr.trim()) {
      onShowToast('⚠️ Enter a word or phrase first to animate ASL fingerspelling.');
      return;
    }
    setActiveSignIndex(0);
    setIsPlaying(true);
    const firstChar = targetStr[0];
    if (speakOnStep && firstChar && firstChar !== ' ') {
      phononSpeechEngine.speakPhrase(firstChar, 'ASL', {
        ttsMode: 'phonon',
        personaId: 'elena'
      });
    }
  };

  const handleStopAnimation = () => {
    setIsPlaying(false);
    setActiveSignIndex(null);
  };

  const handleStep = (delta: number) => {
    if (normalizedChars.length === 0) return;
    setIsPlaying(false);
    const current = activeSignIndex === null ? 0 : activeSignIndex;
    const next = (current + delta + normalizedChars.length) % normalizedChars.length;
    setActiveSignIndex(next);
    const ch = normalizedChars[next];
    if (speakOnStep && ch && ch !== ' ') {
      phononSpeechEngine.speakPhrase(ch, 'ASL', {
        ttsMode: 'phonon',
        personaId: 'elena'
      });
    }
  };

  const handlePreset = (presetText: string) => {
    onChangeInputText(presetText);
    setSubTab('transcriber');
    setTimeout(() => {
      handleStartAnimation(presetText);
    }, 60);
  };

  // Spotlight Sign Data
  const spotlightChar =
    activeSignIndex !== null && normalizedChars[activeSignIndex]
      ? normalizedChars[activeSignIndex]
      : normalizedChars.find((c) => c !== ' ') || 'A';

  const spotlightSign: AslSignItem =
    ASL_ALPHABET_LIBRARY[spotlightChar] || ASL_ALPHABET_LIBRARY.A;

  const inspectedSign: AslSignItem =
    ASL_ALPHABET_LIBRARY[inspectedLetter] || ASL_ALPHABET_LIBRARY.A;

  const activeQuiz = ASL_FINGERSPELL_QUIZZES[quizIndex] || ASL_FINGERSPELL_QUIZZES[0];
  const isQuizSolved = solvedQuizIds.includes(activeQuiz.id);

  return (
    <div className="sunny-outer-card p-6 space-y-5">
      {/* Header & Sub-Navigation */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200/80 dark:border-slate-800 pb-4">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-2xl bg-indigo-600 text-white flex items-center justify-center shadow-md shadow-indigo-500/20">
            <i className="fa-solid fa-hands-asl-interpreting text-base"></i>
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h3 className="font-extrabold text-sm sm:text-base text-slate-900 dark:text-white">
                3. ASL Sign Language Text Transcriber &amp; A–Z Hand Vector Suite
              </h3>
              <span className="px-2 py-0.5 rounded-full bg-indigo-100 dark:bg-indigo-950/80 text-indigo-700 dark:text-indigo-300 font-mono text-[10px] font-extrabold">
                26 SVG Vectors + Braille Sync
              </span>
            </div>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Real-time manual alphabet fingerspelling, step-by-step animated spotlight, biomechanics guide, and recognition practice.
            </p>
          </div>
        </div>

        <div className="flex items-center gap-1.5 bg-slate-100 dark:bg-slate-900 p-1 rounded-xl border border-slate-200 dark:border-slate-800">
          <button
            type="button"
            onClick={() => setSubTab('transcriber')}
            className={`px-3 py-1.5 rounded-lg text-xs font-extrabold transition ${
              subTab === 'transcriber'
                ? 'bg-indigo-600 text-white shadow-xs'
                : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
            }`}
          >
            ✋ Transcriber ({normalizedChars.length})
          </button>
          <button
            type="button"
            onClick={() => setSubTab('library')}
            className={`px-3 py-1.5 rounded-lg text-xs font-extrabold transition ${
              subTab === 'library'
                ? 'bg-indigo-600 text-white shadow-xs'
                : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
            }`}
          >
            🔤 A–Z Library
          </button>
          <button
            type="button"
            onClick={() => setSubTab('quiz')}
            className={`px-3 py-1.5 rounded-lg text-xs font-extrabold transition ${
              subTab === 'quiz'
                ? 'bg-indigo-600 text-white shadow-xs'
                : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
            }`}
          >
            🎯 Practice Quiz (+🪙)
          </button>
        </div>
      </div>

      {/* ==================== SUB-TAB 1: FINGERSPELLING TRANSCRIBER ==================== */}
      {subTab === 'transcriber' && (
        <div className="space-y-5">
          {/* Input & Sequencer Controls */}
          <div className="rounded-2xl bg-slate-950 text-slate-100 border border-slate-800 p-5 space-y-4 shadow-lg relative overflow-hidden">
            <div className="flex flex-col md:flex-row gap-3">
              <div className="relative flex-grow">
                <input
                  type="text"
                  value={inputText}
                  onChange={(e) => {
                    onChangeInputText(e.target.value);
                    setActiveSignIndex(null);
                    setIsPlaying(false);
                  }}
                  placeholder="Type any word or phrase to transcribe into ASL + Braille..."
                  className="w-full bg-slate-900 border border-slate-700 rounded-xl px-4 py-3 text-slate-100 placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-indigo-500 text-base font-extrabold tracking-wider uppercase"
                />
              </div>
              <div className="flex flex-wrap items-center gap-2">
                {!isPlaying ? (
                  <button
                    type="button"
                    onClick={() => handleStartAnimation()}
                    className="bg-indigo-600 hover:bg-indigo-500 text-white font-extrabold px-5 py-3 rounded-xl transition flex items-center gap-2 text-xs shadow-md shadow-indigo-600/20 cursor-pointer"
                  >
                    <i className="fa-solid fa-play"></i>
                    <span>Animate</span>
                  </button>
                ) : (
                  <button
                    type="button"
                    onClick={handleStopAnimation}
                    className="bg-amber-500 hover:bg-amber-400 text-slate-950 font-extrabold px-5 py-3 rounded-xl transition flex items-center gap-2 text-xs cursor-pointer"
                  >
                    <i className="fa-solid fa-stop"></i>
                    <span>Stop</span>
                  </button>
                )}

                <button
                  type="button"
                  onClick={() => handleStep(-1)}
                  title="Previous Sign"
                  className="bg-slate-800 hover:bg-slate-700 text-slate-200 font-bold px-3 py-3 rounded-xl text-xs transition cursor-pointer"
                >
                  ⏮
                </button>
                <button
                  type="button"
                  onClick={() => handleStep(1)}
                  title="Next Sign"
                  className="bg-slate-800 hover:bg-slate-700 text-slate-200 font-bold px-3 py-3 rounded-xl text-xs transition cursor-pointer"
                >
                  ⏭
                </button>
                <button
                  type="button"
                  onClick={() => {
                    onChangeInputText('');
                    handleStopAnimation();
                  }}
                  className="bg-slate-800 hover:bg-slate-700 text-slate-300 font-bold px-3.5 py-3 rounded-xl text-xs transition cursor-pointer"
                >
                  Clear
                </button>
              </div>
            </div>

            {/* Quick Presets & Playback Settings Row */}
            <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
              <div className="flex flex-wrap items-center gap-1.5 text-xs">
                <span className="font-bold text-slate-400 mr-1">Quick Try:</span>
                {[
                  { label: 'ALL LETTERS (A-Z)', text: 'ABCDEFGHIJKLMNOPQRSTUVWXYZ' },
                  { label: 'HELLO', text: 'HELLO' },
                  { label: 'THANK YOU', text: 'THANK YOU' },
                  { label: 'I LOVE YOU', text: 'I LOVE YOU' },
                  { label: 'UNITED NATIONS', text: 'UNITED NATIONS' }
                ].map((preset) => (
                  <button
                    key={preset.label}
                    type="button"
                    onClick={() => handlePreset(preset.text)}
                    className="bg-slate-900 hover:bg-indigo-950/80 border border-slate-800 hover:border-indigo-500/60 px-2.5 py-1 rounded-lg transition text-indigo-300 font-bold text-[11px] cursor-pointer"
                  >
                    {preset.label}
                  </button>
                ))}
              </div>

              <div className="flex flex-wrap items-center gap-3 text-xs">
                <label className="flex items-center gap-1.5 text-slate-300 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={speakOnStep}
                    onChange={(e) => setSpeakOnStep(e.target.checked)}
                    className="rounded accent-indigo-500"
                  />
                  <span>🔊 Speak Letters</span>
                </label>
                <label className="flex items-center gap-1.5 text-slate-300 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={loopPlayback}
                    onChange={(e) => setLoopPlayback(e.target.checked)}
                    className="rounded accent-indigo-500"
                  />
                  <span>🔁 Loop</span>
                </label>
                <div className="flex items-center gap-1.5">
                  <span className="text-slate-400 font-semibold">Speed:</span>
                  <select
                    value={animSpeedMs}
                    onChange={(e) => setAnimSpeedMs(Number(e.target.value))}
                    className="bg-slate-900 border border-slate-700 text-xs text-slate-200 rounded-lg px-2.5 py-1 font-bold"
                  >
                    <option value={1200}>Slow (1.2s)</option>
                    <option value={800}>Normal (0.8s)</option>
                    <option value={400}>Fast (0.4s)</option>
                    <option value={250}>Fluent (0.25s)</option>
                  </select>
                </div>
              </div>
            </div>
          </div>

          {/* Live Active Sign Spotlight Banner */}
          {normalizedChars.length > 0 && (
            <div className="rounded-2xl bg-slate-900 text-slate-100 border border-slate-800 p-4 flex flex-col sm:flex-row items-center justify-between gap-4">
              <div className="flex items-center gap-4">
                <div className="w-24 h-24 rounded-2xl bg-slate-950 border-2 border-indigo-500/80 p-2 shrink-0 flex items-center justify-center shadow-md">
                  <svg
                    viewBox="0 0 200 200"
                    className="w-full h-full"
                    style={{ filter: 'drop-shadow(0px 0px 2px rgba(255,255,255,0.85))' }}
                    dangerouslySetInnerHTML={{ __html: spotlightSign.svgInner }}
                  />
                </div>
                <div className="space-y-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="px-2.5 py-0.5 rounded-md bg-indigo-600 text-white text-xs font-extrabold">
                      {activeSignIndex !== null
                        ? `Sign #${activeSignIndex + 1} of ${normalizedChars.length}`
                        : 'Spotlight Sign'}
                    </span>
                    <span className="font-extrabold text-base text-white">
                      {spotlightSign.title}
                    </span>
                    <span className="px-2 py-0.5 rounded-md bg-slate-800 text-amber-300 font-mono text-xs font-bold">
                      Braille: {toUnicodeBraille(spotlightSign.char, 'g1')}
                    </span>
                    {spotlightSign.isDynamic && (
                      <span className="px-2 py-0.5 rounded-md bg-sky-950 text-sky-300 border border-sky-700 text-[10px] font-bold">
                        ✨ Dynamic Trajectory Sign
                      </span>
                    )}
                  </div>
                  <p className="text-xs text-slate-300 font-medium">{spotlightSign.desc}</p>
                  <p className="text-[11px] text-indigo-300">
                    <strong>Palm:</strong> {spotlightSign.palmOrientation} ·{' '}
                    <strong>Coach Tip:</strong> {spotlightSign.proTip}
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={() =>
                  phononSpeechEngine.speakPhrase(
                    spotlightSign.char === ' ' ? 'space' : spotlightSign.char,
                    'ASL',
                    { ttsMode: 'phonon', personaId: 'elena' }
                  )
                }
                className="px-3.5 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-amber-300 font-bold text-xs shrink-0 cursor-pointer"
              >
                🔊 Speak &ldquo;{spotlightSign.char === ' ' ? 'SPACE' : spotlightSign.char}&rdquo;
              </button>
            </div>
          )}

          {/* Multi-Card Fingerspelling Output Grid */}
          <div className="rounded-2xl bg-slate-900 border border-slate-800 p-5 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-slate-800">
              <div>
                <h4 className="font-extrabold text-sm text-slate-100">
                  Fingerspelling Output Stage ({normalizedChars.length} signs)
                </h4>
                <p className="text-xs text-indigo-400">
                  {activeSignIndex !== null
                    ? `Highlighting sign #${activeSignIndex + 1} of ${normalizedChars.length} ("${
                        normalizedChars[activeSignIndex] === ' '
                          ? 'SPACE'
                          : normalizedChars[activeSignIndex]
                      }")`
                    : 'Showing all signs simultaneously — click any sign card to inspect & hear'}
                </p>
              </div>
              <span className="text-[11px] font-mono text-slate-400">
                Includes synchronized 6-dot Braille glyph per letter
              </span>
            </div>

            {normalizedChars.length === 0 ? (
              <div className="py-12 text-center text-slate-400 text-sm">
                Type any word or select a preset above to render the ASL fingerspelling cards.
              </div>
            ) : (
              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-3.5">
                {normalizedChars.map((char, idx) => {
                  const signData = ASL_ALPHABET_LIBRARY[char];
                  const isHighlighted = activeSignIndex === idx;
                  const isDimmed = activeSignIndex !== null && activeSignIndex !== idx;
                  const brailleGlyph = char === ' ' ? '⠀' : toUnicodeBraille(char, 'g1');

                  return (
                    <button
                      key={`${char}-${idx}`}
                      type="button"
                      onClick={() => {
                        setIsPlaying(false);
                        setActiveSignIndex(idx);
                        if (char !== ' ') {
                          phononSpeechEngine.speakPhrase(char, 'ASL', {
                            ttsMode: 'phonon',
                            personaId: 'elena'
                          });
                        }
                      }}
                      className={`rounded-xl p-3 flex flex-col items-center justify-between relative transition-all duration-200 cursor-pointer border text-left ${
                        isHighlighted
                          ? 'bg-indigo-950/50 border-indigo-400 ring-2 ring-indigo-500/60 scale-105 shadow-lg'
                          : isDimmed
                          ? 'bg-slate-950/70 border-slate-800/80 opacity-45 hover:opacity-90'
                          : 'bg-slate-950 border-slate-800 hover:border-indigo-500/60 hover:-translate-y-1'
                      }`}
                    >
                      <div className="w-full flex items-center justify-between text-[10px] font-mono">
                        <span className="text-indigo-400 font-bold">#{idx + 1}</span>
                        <span
                          className="text-amber-300 font-bold"
                          title={`Braille glyph for ${char}`}
                        >
                          {brailleGlyph}
                        </span>
                      </div>

                      <div className="w-24 h-24 my-1 flex items-center justify-center">
                        {signData ? (
                          <svg
                            viewBox="0 0 200 200"
                            className="w-full h-full"
                            style={{
                              filter: 'drop-shadow(0px 0px 2px rgba(255,255,255,0.85))'
                            }}
                            dangerouslySetInnerHTML={{ __html: signData.svgInner }}
                          />
                        ) : (
                          <div className="w-full h-full flex items-center justify-center text-xl font-extrabold text-slate-400 border border-dashed border-slate-700 rounded-xl">
                            {char}
                          </div>
                        )}
                      </div>

                      <span className="text-xs font-extrabold text-slate-100 tracking-wider bg-slate-900 px-3 py-0.5 rounded-md border border-slate-800">
                        {char === ' ' ? 'SPACE' : char}
                      </span>
                    </button>
                  );
                })}
              </div>
            )}
          </div>
        </div>
      )}

      {/* ==================== SUB-TAB 2: COMPLETE A-Z LIBRARY & INSPECTOR ==================== */}
      {subTab === 'library' && (
        <div className="space-y-5">
          {/* Detailed Inspector for Selected Letter */}
          <div className="rounded-2xl bg-slate-950 text-slate-100 border border-slate-800 p-5 flex flex-col md:flex-row items-center justify-between gap-5">
            <div className="flex items-center gap-4">
              <div className="w-28 h-28 rounded-2xl bg-slate-900 border-2 border-indigo-500 p-2 shrink-0 flex items-center justify-center">
                <svg
                  viewBox="0 0 200 200"
                  className="w-full h-full"
                  style={{ filter: 'drop-shadow(0px 0px 2px rgba(255,255,255,0.85))' }}
                  dangerouslySetInnerHTML={{ __html: inspectedSign.svgInner }}
                />
              </div>
              <div className="space-y-1.5">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="px-2.5 py-0.5 rounded-md bg-indigo-600 text-white text-xs font-extrabold">
                    ASL Manual Alphabet
                  </span>
                  <h4 className="text-lg font-extrabold text-white">{inspectedSign.title}</h4>
                  <span className="px-2.5 py-0.5 rounded-md bg-slate-800 text-amber-300 font-mono text-xs font-bold">
                    Braille: {toUnicodeBraille(inspectedSign.char, 'g1')}
                  </span>
                </div>
                <p className="text-xs text-slate-300">{inspectedSign.desc}</p>
                <div className="text-xs text-indigo-300 space-y-0.5">
                  <div>
                    <strong>Palm Orientation:</strong> {inspectedSign.palmOrientation}
                  </div>
                  <div>
                    <strong>Biomechanics Pro Tip:</strong> {inspectedSign.proTip}
                  </div>
                </div>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2 shrink-0">
              <button
                type="button"
                onClick={() => {
                  onChangeInputText(
                    inputText ? `${inputText}${inspectedSign.char}` : inspectedSign.char
                  );
                  onShowToast(`✋ Appended "${inspectedSign.char}" to phrase!`);
                }}
                className="px-3.5 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-100 font-bold text-xs cursor-pointer"
              >
                + Append &ldquo;{inspectedSign.char}&rdquo;
              </button>
              <button
                type="button"
                onClick={() => {
                  onChangeInputText(inspectedSign.char);
                  setSubTab('transcriber');
                }}
                className="px-4 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-extrabold text-xs cursor-pointer"
              >
                Open in Transcriber →
              </button>
            </div>
          </div>

          {/* 26-Letter Grid */}
          <div className="rounded-2xl bg-slate-900 border border-slate-800 p-5">
            <div className="mb-4 flex items-center justify-between">
              <div>
                <h4 className="font-extrabold text-sm text-slate-100">
                  ASL Complete Alphabet Library (A – Z)
                </h4>
                <p className="text-xs text-slate-400">
                  Click any letter card to inspect its finger mechanics and hear its phonetic readback.
                </p>
              </div>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-3.5">
              {ASL_ALPHABET_LIST.map((item) => {
                const isSelected = inspectedLetter === item.char;
                return (
                  <button
                    key={item.char}
                    type="button"
                    onClick={() => {
                      setInspectedLetter(item.char);
                      phononSpeechEngine.speakPhrase(item.char, 'ASL', {
                        ttsMode: 'phonon',
                        personaId: 'elena'
                      });
                    }}
                    className={`rounded-xl p-3.5 flex flex-col items-center transition cursor-pointer border ${
                      isSelected
                        ? 'bg-indigo-950/60 border-indigo-400 ring-2 ring-indigo-500/50 scale-105'
                        : 'bg-slate-950 border-slate-800 hover:border-indigo-500/60 hover:-translate-y-1'
                    }`}
                  >
                    <div className="w-20 h-20 mb-2">
                      <svg
                        viewBox="0 0 200 200"
                        className="w-full h-full"
                        style={{ filter: 'drop-shadow(0px 0px 2px rgba(255,255,255,0.85))' }}
                        dangerouslySetInnerHTML={{ __html: item.svgInner }}
                      />
                    </div>
                    <div className="flex items-center gap-1.5">
                      <span className="text-sm font-extrabold text-white">{item.char}</span>
                      <span className="text-xs font-mono text-amber-300">
                        {toUnicodeBraille(item.char, 'g1')}
                      </span>
                    </div>
                    <span className="text-[10px] text-slate-400 text-center mt-1 line-clamp-1">
                      {item.desc}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      )}

      {/* ==================== SUB-TAB 3: FINGERSPELLING RECOGNITION QUIZ ==================== */}
      {subTab === 'quiz' && (
        <div className="rounded-2xl bg-slate-900 text-slate-100 border border-slate-800 p-5 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-800 pb-3">
            <div>
              <span className="text-[11px] font-mono uppercase text-indigo-400 font-bold">
                ASL Sight-Reading Drill · Challenge {quizIndex + 1} of {ASL_FINGERSPELL_QUIZZES.length}
              </span>
              <h4 className="font-extrabold text-base text-white mt-0.5">
                Decode the ASL Fingerspelled Word (+{activeQuiz.rewardCoins} 🪙)
              </h4>
              <p className="text-xs text-slate-400">Hint: {activeQuiz.hint}</p>
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setHideQuizLetters((h) => !h)}
                className="px-3 py-1.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-xs font-bold text-slate-200 cursor-pointer"
              >
                {hideQuizLetters ? '👁️ Reveal Letter Labels' : '🙈 Hide Letter Labels'}
              </button>
              <button
                type="button"
                onClick={() =>
                  setQuizIndex((i) => (i + 1) % ASL_FINGERSPELL_QUIZZES.length)
                }
                className="px-3 py-1.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-xs font-extrabold text-white cursor-pointer"
              >
                Next Word →
              </button>
            </div>
          </div>

          {/* Mystery Hand Signs Row */}
          <div className="grid grid-cols-2 sm:grid-cols-5 gap-3">
            {activeQuiz.word.split('').map((letter, idx) => {
              const sign = ASL_ALPHABET_LIBRARY[letter];
              return (
                <div
                  key={`${activeQuiz.id}-${idx}`}
                  className="bg-slate-950 border border-slate-800 rounded-xl p-3 flex flex-col items-center"
                >
                  <span className="text-[10px] font-mono text-indigo-400 self-start font-bold">
                    Sign #{idx + 1}
                  </span>
                  <div className="w-24 h-24 my-1">
                    {sign && (
                      <svg
                        viewBox="0 0 200 200"
                        className="w-full h-full"
                        style={{ filter: 'drop-shadow(0px 0px 2px rgba(255,255,255,0.85))' }}
                        dangerouslySetInnerHTML={{ __html: sign.svgInner }}
                      />
                    )}
                  </div>
                  <span className="text-xs font-extrabold px-2.5 py-0.5 rounded bg-slate-900 border border-slate-800 text-amber-300 font-mono">
                    {hideQuizLetters && !isQuizSolved ? '?' : letter}
                  </span>
                </div>
              );
            })}
          </div>

          {/* Multiple Choice Options */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 pt-2">
            {activeQuiz.options.map((opt) => {
              const isCorrect = opt === activeQuiz.word;
              return (
                <button
                  key={opt}
                  type="button"
                  onClick={() => {
                    if (isCorrect) {
                      if (!isQuizSolved) {
                        setSolvedQuizIds((prev) => [...prev, activeQuiz.id]);
                        if (onAwardAslReward) {
                          onAwardAslReward(
                            activeQuiz.rewardCoins,
                            `🤟 Decoded ASL Fingerspelling "${activeQuiz.word}"! Earned +${activeQuiz.rewardCoins} 🪙`
                          );
                        } else {
                          onShowToast(
                            `🤟 Correct! "${activeQuiz.word}" decoded (+${activeQuiz.rewardCoins} 🪙)`
                          );
                        }
                      } else {
                        onShowToast(`✓ "${activeQuiz.word}" already solved! Try Next Word →`);
                      }
                      phononSpeechEngine.speakPhrase(activeQuiz.word, 'ASL', {
                        ttsMode: 'phonon',
                        personaId: 'elena'
                      });
                    } else {
                      onShowToast(`❌ "${opt}" doesn't match those handshapes — inspect each finger position!`);
                    }
                  }}
                  className={`py-2.5 px-4 rounded-xl font-extrabold text-xs border transition cursor-pointer ${
                    isQuizSolved && isCorrect
                      ? 'bg-emerald-600 border-emerald-400 text-white'
                      : 'bg-slate-950 hover:bg-slate-800 border-slate-700 text-slate-100'
                  }`}
                >
                  {opt} {isQuizSolved && isCorrect ? '✓' : ''}
                </button>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
};
