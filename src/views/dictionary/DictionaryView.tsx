import React, { useEffect, useMemo, useState } from 'react';
import { AlphabetPronunciationSubView } from '../../components/AlphabetPronunciationSubView';
import { PhoneticChunkPlayer } from '../../components/PhoneticChunkPlayer';
import {
  ALL_DICTIONARY_POS_FILTERS,
  AlphabetLetterCategory,
  AlphabetLetterEntry,
  doesWordMatchAlphabetLetter,
  getLanguageAlphabet
} from '../../data/alphabetAndLexiconData';
import {
  getFullDictionaryForCountry,
  RichDictionaryEntry
} from '../../data/dictionaryData';
import { GlobalPulseCountry } from '../../data/globalPulseData';
import {
  EnhancedTranslationResult,
  translateWithLiveAiFallback
} from '../../services/translationEngine';
import { voiceAndAgentProviderService } from '../../services/voiceAndAgentProviderService';

export interface DictionaryViewProps {
  country: GlobalPulseCountry;
  searchQuery: string;
  onChangeSearchQuery: (q: string) => void;
  onSendToTranslate: (text: string, srcLang: string, tgtLang: string) => void;
  onEarnPoints: (points: number, reason: string) => void;
  onShowToast: (msg: string) => void;
  initialSubTab?: 'lexicon' | 'alphabet';
}

export const DictionaryView: React.FC<DictionaryViewProps> = ({
  country,
  searchQuery,
  onChangeSearchQuery,
  onSendToTranslate,
  onEarnPoints,
  onShowToast,
  initialSubTab = 'alphabet'
}) => {
  const [activeTab, setActiveTab] = useState<'lexicon' | 'alphabet'>(initialSubTab);
  const [alphabetScriptMode, setAlphabetScriptMode] = useState<'target' | 'source'>('target');
  const [letterCategoryFilter, setLetterCategoryFilter] = useState<
    'ALL' | 'consonant' | 'double-consonant' | 'vowel' | 'double-vowel'
  >('ALL');
  const [subviewCategoryFilter, setSubviewCategoryFilter] = useState<
    'ALL' | AlphabetLetterCategory
  >('ALL');
  const [selectedPos, setSelectedPos] = useState<string>('ALL');
  const [selectedCefr, setSelectedCefr] = useState<string>('ALL');
  const [selectedLetter, setSelectedLetter] = useState<string>('ALL');
  const [expandedEntryId, setExpandedEntryId] = useState<string | null>(null);
  const [selectedAlphabetLetter, setSelectedAlphabetLetter] =
    useState<AlphabetLetterEntry | null>(null);
  const [liveAiEntry, setLiveAiEntry] = useState<EnhancedTranslationResult | null>(null);
  const [isResolvingLiveAi, setIsResolvingLiveAi] = useState<boolean>(false);

  // Sync initialSubTab if changed by parent
  useEffect(() => {
    if (initialSubTab) {
      setActiveTab(initialSubTab);
    }
  }, [initialSubTab]);

  // Reset selected letter when country or script mode changes
  useEffect(() => {
    setSelectedLetter('ALL');
    setLetterCategoryFilter('ALL');
    setSubviewCategoryFilter('ALL');
    setSelectedAlphabetLetter(null);
  }, [country.id, alphabetScriptMode]);

  const allEntries = useMemo(
    () => getFullDictionaryForCountry(country.id),
    [country.id]
  );

  const fullLanguageAlphabet = useMemo(
    () => getLanguageAlphabet(country.langCode, alphabetScriptMode),
    [country.langCode, alphabetScriptMode]
  );

  const languageAlphabet = useMemo(() => {
    if (letterCategoryFilter === 'ALL') return fullLanguageAlphabet;
    return fullLanguageAlphabet.filter((item) => {
      const cat = (item.category || item.letterCategory || '').toLowerCase();
      if (letterCategoryFilter === 'double-consonant') {
        return (
          item.letterCategory === 'double_consonant' ||
          cat.includes('double consonant') ||
          cat.includes('double_consonant') ||
          cat.includes('tense') ||
          cat.includes('digraph') ||
          cat.includes('geminate') ||
          cat.includes('dakuon') ||
          cat.includes('shadda') ||
          cat.includes('conjunct') ||
          cat.includes('retroflex')
        );
      }
      if (letterCategoryFilter === 'double-vowel') {
        return (
          item.letterCategory === 'double_vowel' ||
          cat.includes('compound vowel') ||
          cat.includes('double_vowel') ||
          (cat.includes('double') && cat.includes('vowel')) ||
          cat.includes('diphthong') ||
          cat.includes('ligature') ||
          cat.includes('nasal') ||
          cat.includes('umlaut') ||
          cat.includes('yōon') ||
          cat.includes('tone')
        );
      }
      if (letterCategoryFilter === 'consonant') {
        return (
          item.letterCategory === 'consonant' ||
          cat.includes('consonant') ||
          cat.includes('sibilant') ||
          cat.includes('stop') ||
          cat.includes('trill')
        );
      }
      if (letterCategoryFilter === 'vowel') {
        return (
          item.letterCategory === 'vowel' ||
          cat.includes('vowel') ||
          cat.includes('gojūon')
        );
      }
      return true;
    });
  }, [fullLanguageAlphabet, letterCategoryFilter]);

  const filteredEntries = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    const matched = allEntries.filter((entry) => {
      if (selectedPos !== 'ALL' && entry.pos !== selectedPos) return false;
      if (selectedCefr !== 'ALL' && entry.cefr !== selectedCefr) return false;
      if (selectedLetter !== 'ALL') {
        const textToMatch =
          alphabetScriptMode === 'source' ? entry.en : entry.native;
        const langForMatch =
          alphabetScriptMode === 'source' ? 'EN' : country.langCode;
        const matches = doesWordMatchAlphabetLetter(
          textToMatch,
          selectedLetter,
          langForMatch,
          alphabetScriptMode
        );
        if (!matches) return false;
      }
      if (!q) return true;
      return (
        entry.native.toLowerCase().includes(q) ||
        entry.en.toLowerCase().includes(q) ||
        entry.phonetic.toLowerCase().includes(q) ||
        entry.ipa.toLowerCase().includes(q) ||
        entry.category.toLowerCase().includes(q) ||
        entry.grammarNote.toLowerCase().includes(q)
      );
    });

    if (!q) return matched;

    const scoreEntry = (entry: RichDictionaryEntry): number => {
      const nativeLow = entry.native.toLowerCase();
      const enLow = entry.en.toLowerCase();
      const phonLow = entry.phonetic.toLowerCase();
      if (nativeLow === q || enLow === q) return 100;
      if (
        nativeLow.split(/[\s/,()]+/).includes(q) ||
        enLow.split(/[\s/,()]+/).includes(q)
      ) {
        return 90;
      }
      if (nativeLow.startsWith(q) || enLow.startsWith(q)) return 80;
      if (nativeLow.includes(q) || enLow.includes(q)) return 70;
      if (phonLow.includes(q)) return 50;
      return 20;
    };

    return [...matched].sort((a, b) => scoreEntry(b) - scoreEntry(a));
  }, [
    allEntries,
    searchQuery,
    selectedPos,
    selectedCefr,
    selectedLetter,
    alphabetScriptMode,
    country.langCode
  ]);

  useEffect(() => {
    const trimmed = searchQuery.trim();
    if (!trimmed || filteredEntries.length > 0) {
      setLiveAiEntry(null);
      setIsResolvingLiveAi(false);
      return;
    }

    let cancelled = false;
    setIsResolvingLiveAi(true);
    const timer = setTimeout(() => {
      void translateWithLiveAiFallback(trimmed, 'EN', country.langCode)
        .then((res) => {
          if (!cancelled) {
            setLiveAiEntry(res);
            setIsResolvingLiveAi(false);
          }
        })
        .catch(() => {
          if (!cancelled) {
            setIsResolvingLiveAi(false);
          }
        });
    }, 180);

    return () => {
      cancelled = true;
      clearTimeout(timer);
    };
  }, [searchQuery, filteredEntries.length, country.langCode]);

  const handleSpeakLetter = (letterItem: AlphabetLetterEntry) => {
    setSelectedAlphabetLetter(letterItem);
    const targetSpeakLang =
      alphabetScriptMode === 'source' ? 'EN' : country.langCode;
    const spokenText = `${letterItem.letter}. ${letterItem.exampleWordNative}`;
    void voiceAndAgentProviderService.speakNatural(spokenText, targetSpeakLang, {
      speed: 0.75,
      onStart: (provider) => {
        onShowToast(
          `🔤 Letter "${letterItem.uppercase}" (${letterItem.letterName} · /${letterItem.phoneticName}/) — Example: ${letterItem.exampleWordNative} (${letterItem.exampleWordEn}) · ${provider}`
        );
      }
    });
    onEarnPoints(
      2,
      `Practiced ${
        alphabetScriptMode === 'source' ? 'English (Source)' : country.langName
      } Alphabet Letter ${letterItem.uppercase} (${letterItem.letterName})`
    );
  };

  return (
    <div className="max-w-6xl mx-auto space-y-5" data-testid="dictionary-view">
      {/* Zen Dictionary Header, Sub-Mode Toggle & Search Bar */}
      <div className="glass-panel rounded-3xl p-6 border border-slate-800 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-2 text-xs text-slate-400">
              <span className="font-semibold text-sky-400">
                Interactive Phonetic &amp; Cultural Dictionary
              </span>
              <span>·</span>
              <span className="font-mono">
                {filteredEntries.length} of {allEntries.length} entries
              </span>
              <span>·</span>
              <span className="font-mono text-amber-300">
                {fullLanguageAlphabet.length}{' '}
                {alphabetScriptMode === 'target'
                  ? `${country.langCode} Native Script Letters`
                  : 'Source EN (A–Z) Letters'}
              </span>
            </div>
            <h3 className="text-xl font-extrabold text-white mt-1">
              {country.flag} {country.langName} ({country.name}) Lexicon, Alphabet &amp; Word Chunker
            </h3>
            <p className="text-xs text-slate-400">
              Toggle between{' '}
              <span className="text-sky-300 font-semibold">
                {country.langName} Native Script ({country.scriptType})
              </span>{' '}
              (including double consonants &amp; compound vowels) and{' '}
              <span className="text-emerald-300 font-semibold">
                Source Language (English A–Z)
              </span>{' '}
              to search, filter, and hear native pronunciation.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {/* Alphabet & Pronunciation Studio (Primary) vs Word Lexicon Toggle */}
            <div className="flex items-center bg-slate-900 p-1 rounded-xl border border-slate-800">
              <button
                type="button"
                data-testid="dict-tab-alphabet"
                onClick={() => setActiveTab('alphabet')}
                className={`px-3.5 py-1.5 rounded-lg text-xs font-bold transition whitespace-nowrap ${
                  activeTab === 'alphabet'
                    ? 'bg-sky-500 text-slate-950 font-extrabold'
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                🔤 {alphabetScriptMode === 'target' ? country.langCode : 'EN'} Alphabet &amp; Pronunciation ({fullLanguageAlphabet.length})
              </button>
              <button
                type="button"
                data-testid="dict-tab-lexicon"
                onClick={() => setActiveTab('lexicon')}
                className={`px-3.5 py-1.5 rounded-lg text-xs font-bold transition whitespace-nowrap ${
                  activeTab === 'lexicon'
                    ? 'bg-sky-500 text-slate-950 font-extrabold'
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                📖 Word Lexicon ({allEntries.length})
              </button>
            </div>

            {/* Source (EN A-Z) vs Target (Native Script) Toggle */}
            <div
              className="flex items-center bg-slate-900 p-1 rounded-xl border border-slate-800"
              data-testid="dictionary-script-mode-toggle"
            >
              <button
                type="button"
                data-testid="dict-script-target-btn"
                onClick={() => setAlphabetScriptMode('target')}
                className={`px-3 py-1.5 rounded-lg text-xs font-bold transition whitespace-nowrap ${
                  alphabetScriptMode === 'target'
                    ? 'bg-amber-500 text-slate-950 font-extrabold'
                    : 'text-slate-400 hover:text-white'
                }`}
                title={`Filter and inspect ${country.langName} native script (${country.scriptType}) including double consonants & vowels`}
              >
                {country.flag} Target ({country.langCode})
              </button>
              <button
                type="button"
                data-testid="dict-script-source-btn"
                onClick={() => setAlphabetScriptMode('source')}
                className={`px-3 py-1.5 rounded-lg text-xs font-bold transition whitespace-nowrap ${
                  alphabetScriptMode === 'source'
                    ? 'bg-emerald-500 text-slate-950 font-extrabold'
                    : 'text-slate-400 hover:text-white'
                }`}
                title="Filter and search by English (Main Source Language) A–Z alphabet"
              >
                🇺🇸 Source (EN A–Z)
              </button>
            </div>

            <div className="w-full sm:w-64 relative">
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => onChangeSearchQuery(e.target.value)}
                placeholder={`Search ${country.langName}, English, IPA...`}
                aria-label="Dictionary Search Input"
                data-testid="dictionary-search-input"
                className="w-full pl-9 pr-14 py-2 rounded-xl bg-slate-900 border border-slate-700 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-sky-500"
              />
              <i className="fa-solid fa-magnifying-glass text-xs text-slate-500 absolute left-3.5 top-2.5"></i>
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => onChangeSearchQuery('')}
                  className="absolute right-2.5 top-2 text-[11px] font-semibold text-slate-400 hover:text-white"
                >
                  Clear
                </button>
              )}
            </div>
          </div>
        </div>

        {/* Bidirectional Quick Search Starters (English & Target Script) */}
        <div
          className="flex flex-wrap items-center gap-1.5 text-xs"
          data-testid="dictionary-quick-search-bar"
        >
          <span className="text-[11px] font-semibold text-slate-400 mr-1">
            Quick Search:
          </span>
          {[
            'brave',
            'water',
            'doctor',
            ...(allEntries
              .slice(0, 3)
              .map((e) => e.native.split('/')[0].trim())
              .filter(Boolean))
          ].map((term) => (
            <button
              key={term}
              type="button"
              onClick={() => {
                setActiveTab('lexicon');
                setSelectedLetter('ALL');
                setSelectedPos('ALL');
                setSelectedCefr('ALL');
                onChangeSearchQuery(term);
              }}
              className={`px-2.5 py-1 rounded-lg text-xs font-semibold transition whitespace-nowrap ${
                searchQuery.toLowerCase() === term.toLowerCase()
                  ? 'bg-sky-500 text-slate-950 font-extrabold'
                  : 'bg-slate-900 text-slate-300 hover:text-white border border-slate-800'
              }`}
            >
              {term}
            </button>
          ))}
        </div>

        {/* Language-Specific Native Script or Source A–Z Alphabet Filter Bar (Lexicon Mode Only — No Duplicate Bar in Alphabet Studio) */}
        {activeTab === 'lexicon' && (
        <div
          data-testid="dictionary-alphabet-filter-bar"
          className="pt-3 border-t border-slate-800/80 space-y-2.5"
        >
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex flex-wrap items-center gap-2">
              <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
                {alphabetScriptMode === 'target'
                  ? `${country.langName} Native Alphabet (${country.scriptType}):`
                  : 'Source Language Alphabet (English A–Z):'}
              </span>

              {/* Sub-filter pills for Consonants, Double Consonants, Vowels, Double/Compound Vowels */}
              {alphabetScriptMode === 'target' && (
                <div
                  className="flex flex-wrap items-center gap-1"
                  data-testid="alphabet-category-subfilter"
                >
                  {(
                    [
                      { id: 'ALL', label: 'All Letters' },
                      { id: 'consonant', label: 'Consonants' },
                      {
                        id: 'double-consonant',
                        label:
                          country.langCode === 'KO'
                            ? 'Double Consonants (쌍자음 ㄲ·ㄸ·ㅃ·ㅆ·ㅉ)'
                            : 'Double Consonants & Digraphs'
                      },
                      { id: 'vowel', label: 'Vowels' },
                      {
                        id: 'double-vowel',
                        label:
                          country.langCode === 'KO'
                            ? 'Double / Compound Vowels (복합모음 ㅐ·ㅔ·ㅘ·ㅝ·ㅢ)'
                            : 'Double Vowels & Diphthongs'
                      }
                    ] as const
                  ).map((catBtn) => (
                    <button
                      key={catBtn.id}
                      type="button"
                      data-testid={`alphabet-cat-${catBtn.id}`}
                      onClick={() => setLetterCategoryFilter(catBtn.id)}
                      className={`px-2 py-0.5 rounded-md text-[10px] font-bold transition ${
                        letterCategoryFilter === catBtn.id
                          ? 'bg-sky-500/25 text-sky-300 border border-sky-500/50'
                          : 'bg-slate-900/90 text-slate-400 hover:text-white border border-slate-800'
                      }`}
                    >
                      {catBtn.label}
                    </button>
                  ))}
                </div>
              )}
            </div>

            {selectedLetter !== 'ALL' && (
              <button
                type="button"
                onClick={() => setSelectedLetter('ALL')}
                className="text-[11px] font-semibold text-sky-400 hover:underline"
              >
                Reset Letter Filter ({selectedLetter})
              </button>
            )}
          </div>

          <div className="flex flex-wrap items-center gap-1">
            <button
              type="button"
              onClick={() => {
                setSelectedLetter('ALL');
                setActiveTab('lexicon');
              }}
              className={`px-2.5 py-1 rounded-lg text-xs font-mono font-bold transition ${
                selectedLetter === 'ALL'
                  ? 'bg-sky-500 text-slate-950'
                  : 'bg-slate-900 text-slate-400 hover:text-white border border-slate-800'
              }`}
            >
              ALL
            </button>
            {languageAlphabet.map((item) => {
              const isSelected = selectedLetter === item.letter;
              return (
                <button
                  key={item.letter}
                  type="button"
                  data-testid={`alphabet-filter-${item.letter}`}
                  onClick={() => {
                    setSelectedLetter(isSelected ? 'ALL' : item.letter);
                  }}
                  className={`px-2.5 py-1 rounded-lg text-xs font-mono font-bold transition ${
                    isSelected
                      ? 'bg-sky-500 text-slate-950 font-extrabold'
                      : item.isSpecialCharacter
                        ? 'bg-amber-500/15 text-amber-300 border border-amber-500/30 hover:bg-amber-500/25'
                        : 'bg-slate-900 text-slate-300 hover:text-white border border-slate-800'
                  }`}
                  title={`${item.uppercase} (${item.letterName}) — /${item.phoneticName}/ · ${item.category || 'Letter'} · Example: ${item.exampleWordNative} (${item.exampleWordEn})`}
                >
                  {item.letter}
                </button>
              );
            })}
          </div>
        </div>
        )}

        {/* Complete 10-Category Part of Speech & CEFR Tier Filter Row */}
        {activeTab === 'lexicon' && (
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3 pt-3 border-t border-slate-800/80">
            <div className="flex flex-wrap items-center gap-1.5" data-testid="dictionary-pos-filter-bar">
              <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 mr-1">
                Part of Speech:
              </span>
              {ALL_DICTIONARY_POS_FILTERS.map((pos) => (
                <button
                  key={pos}
                  type="button"
                  data-testid={`pos-filter-${pos}`}
                  onClick={() => setSelectedPos(pos)}
                  className={`px-2.5 py-1 rounded-lg text-xs font-bold transition whitespace-nowrap ${
                    selectedPos === pos
                      ? 'bg-sky-500 text-slate-950 font-extrabold'
                      : 'bg-slate-900 text-slate-400 hover:text-white border border-slate-800'
                  }`}
                >
                  {pos}
                </button>
              ))}
            </div>

            <div className="flex flex-wrap items-center gap-1.5">
              <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 mr-1">
                CEFR Tier:
              </span>
              {['ALL', 'UL1', 'UL2', 'A1', 'A2', 'B1', 'B2', 'C1', 'C2'].map((tier) => (
                <button
                  key={tier}
                  type="button"
                  onClick={() => setSelectedCefr(tier)}
                  className={`px-2.5 py-1 rounded-lg text-xs font-mono font-bold transition ${
                    selectedCefr === tier
                      ? 'bg-indigo-500 text-white'
                      : 'bg-slate-900 text-slate-400 hover:text-white border border-slate-800'
                  }`}
                >
                  {tier}
                </button>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* ==================== VIEW A: INTERACTIVE ALPHABET & LETTER PRONUNCIATION GUIDE ==================== */}
      {activeTab === 'alphabet' && (
        <AlphabetPronunciationSubView
          country={country}
          alphabetScriptMode={alphabetScriptMode}
          onChangeScriptMode={setAlphabetScriptMode}
          alphabetCategoryFilter={subviewCategoryFilter}
          onChangeCategoryFilter={(cat) => {
            setSubviewCategoryFilter(cat);
            if (cat === 'ALL') setLetterCategoryFilter('ALL');
            else if (cat === 'double_consonant') setLetterCategoryFilter('double-consonant');
            else if (cat === 'double_vowel') setLetterCategoryFilter('double-vowel');
            else if (cat === 'consonant') setLetterCategoryFilter('consonant');
            else if (cat === 'vowel') setLetterCategoryFilter('vowel');
          }}
          fullLanguageAlphabet={fullLanguageAlphabet}
          filteredAlphabet={languageAlphabet}
          allDictionaryEntries={allEntries}
          selectedLetterObj={selectedAlphabetLetter || languageAlphabet[0] || fullLanguageAlphabet[0] || null}
          onSelectLetterObj={(letterObj) => {
            setSelectedAlphabetLetter(letterObj);
          }}
          onFilterLexiconByLetter={(letter) => {
            setSelectedLetter(letter);
            setActiveTab('lexicon');
            onShowToast(
              `📖 Filtered ${country.langName} Lexicon by letter "${letter}"`
            );
          }}
          onInspectWordInStudio={(entry) => {
            onSendToTranslate(entry.native, country.langCode, 'EN');
          }}
          onEarnPoints={onEarnPoints}
          onShowToast={onShowToast}
        />
      )}

      {/* ==================== VIEW B: DICTIONARY LEXICON ENTRIES GRID ==================== */}
      {activeTab === 'lexicon' && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          {filteredEntries.map((entry: RichDictionaryEntry) => {
            const isExpanded = expandedEntryId === entry.id;
            return (
              <div
                key={entry.id}
                data-testid={`dictionary-entry-${entry.id}`}
                className="glass-card rounded-3xl p-5 border border-slate-800 flex flex-col justify-between space-y-4"
              >
                <div className="space-y-3">
                  {/* Clean Unboxed Metadata Line */}
                  <div className="flex items-center justify-between gap-2 text-xs text-slate-400">
                    <div className="flex items-center gap-1.5">
                      <span className="font-semibold text-sky-400">{entry.category}</span>
                      <span>·</span>
                      <span className="font-mono text-slate-300">{entry.pos}</span>
                      <span>·</span>
                      <span className="font-mono font-bold text-indigo-300">{entry.cefr}</span>
                      <span>·</span>
                      <span className="font-mono text-amber-300">Letter {entry.startingLetter}</span>
                    </div>

                    <button
                      type="button"
                      onClick={() =>
                        onSendToTranslate(entry.native, country.langCode, 'EN')
                      }
                      className="text-[11px] font-semibold text-slate-400 hover:text-sky-400 transition"
                    >
                      Open in Studio →
                    </button>
                  </div>

                  {/* Headword + IPA + English (Source) Definition */}
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <div>
                      <h4 className="text-2xl font-extrabold text-white tracking-tight">
                        {entry.native}
                      </h4>
                      <div className="flex items-center gap-2 mt-0.5">
                        <span className="text-xs font-mono text-sky-400">
                          /{entry.phonetic}/
                        </span>
                        <span className="text-xs font-mono text-slate-500">
                          {entry.ipa}
                        </span>
                      </div>
                    </div>
                    <div className="text-sm font-bold text-emerald-300">
                      EN: {entry.en}
                    </div>
                  </div>

                  {/* Interactive Word-Chunking Player for Headword (Includes English meaning) */}
                  <PhoneticChunkPlayer
                    text={entry.native}
                    langCode={country.langCode}
                    explicitPhonetic={entry.phonetic}
                    englishMeaning={entry.en}
                    compact
                    label="Speak Entry"
                    onEarnPoints={onEarnPoints}
                    onShowToast={onShowToast}
                  />

                  {/* Grammar Note */}
                  <div className="p-3 rounded-2xl bg-slate-950/70 border border-slate-800/80 text-xs text-slate-300 leading-relaxed">
                    <span className="font-bold text-indigo-400">Grammar &amp; Usage: </span>
                    {entry.grammarNote}
                  </div>

                  {/* Expandable Example Sentence with Word-by-Word Phonetic Chunker */}
                  <div className="pt-1">
                    <button
                      type="button"
                      onClick={() =>
                        setExpandedEntryId(isExpanded ? null : entry.id)
                      }
                      className="text-xs font-bold text-sky-400 hover:underline flex items-center gap-1.5"
                    >
                      <span>
                        {isExpanded
                          ? '▾ Hide Contextual Example & Word Chunks'
                          : '▸ View Contextual Example & Word Chunks'}
                      </span>
                    </button>

                    {isExpanded && (
                      <div className="mt-3 p-3.5 rounded-2xl bg-slate-950/90 border border-slate-800 space-y-2.5">
                        <div className="text-xs font-bold text-white">
                          Example: &ldquo;{entry.exampleNative}&rdquo;
                        </div>
                        <PhoneticChunkPlayer
                          text={entry.exampleNative}
                          langCode={country.langCode}
                          explicitPhonetic={entry.examplePhonetic}
                          englishMeaning={entry.exampleEn}
                          compact
                          label="Speak Example"
                          onEarnPoints={onEarnPoints}
                          onShowToast={onShowToast}
                        />
                        {entry.culturalTip && (
                          <div className="text-[11px] text-amber-300/90 pt-1">
                            Cultural Insight: {entry.culturalTip}
                          </div>
                        )}
                      </div>
                    )}
                  </div>
                </div>
              </div>
            );
          })}

          {filteredEntries.length === 0 && searchQuery.trim().length > 0 && (
            <div
              data-testid="dictionary-live-ai-fallback-card"
              className="lg:col-span-2 glass-card rounded-3xl p-6 border border-sky-500/40 space-y-4"
            >
              <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                <span className="font-mono font-bold text-sky-400">
                  {isResolvingLiveAi
                    ? '⚡ Resolving Live AI Lexicon Entry...'
                    : '✨ Live AI Lexicon & Phonetic Synthesis'}
                </span>
                {liveAiEntry && (
                  <button
                    type="button"
                    onClick={() =>
                      onSendToTranslate(
                        liveAiEntry.translatedText,
                        country.langCode,
                        'EN'
                      )
                    }
                    className="text-xs font-bold text-sky-400 hover:underline"
                  >
                    Open in Studio →
                  </button>
                )}
              </div>

              {liveAiEntry && (
                <div className="space-y-3">
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <div>
                      <h4 className="text-2xl font-extrabold text-white">
                        {liveAiEntry.translatedText}
                      </h4>
                      <div className="text-xs font-mono text-sky-400 mt-0.5">
                        {liveAiEntry.tgtPhonetics.phoneticString}
                      </div>
                    </div>
                    <div className="text-sm font-bold text-emerald-300">
                      EN: {searchQuery.trim()}
                    </div>
                  </div>

                  <PhoneticChunkPlayer
                    text={liveAiEntry.translatedText}
                    langCode={country.langCode}
                    explicitPhonetic={liveAiEntry.tgtPhonetics.phoneticString.replace(
                      /^\/|\/$/g,
                      ''
                    )}
                    englishMeaning={searchQuery.trim()}
                    compact
                    label="Speak Live Lexicon Entry"
                    onEarnPoints={onEarnPoints}
                    onShowToast={onShowToast}
                  />
                </div>
              )}
            </div>
          )}
        </div>
      )}
    </div>
  );
};
