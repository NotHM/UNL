import React, { useEffect, useMemo, useRef, useState } from 'react';
import { ASL_ALPHABET_LIBRARY, AslSignItem } from '../data/aslAlphabetLibrary';
import {
  buildCustomCulturalSong,
  CulturalMusicPlaylist,
  culturalMusicStorageService,
  CulturalSongEntry,
  playOpenSourceMelodyAccompaniment
} from '../data/culturalMusicCatalogData';
import { GLOBAL_PULSE_COUNTRIES, GlobalPulseCountry } from '../data/globalPulseData';
import {
  AcousticTelemetry,
  buildPlayableHarmonicWavDataUrl,
  LiveAudioRecorderSession,
  playRecordedUserAudio,
  RecordedSpeechResult
} from '../services/audioRecorderAndSttService';
import {
  evaluateSinglePronunciationAttempt,
  SingleAttemptEvaluation
} from '../services/pronunciationEvaluatorService';
import {
  PlaybackSpeedOption,
  voiceAndAgentProviderService
} from '../services/voiceAndAgentProviderService';
import { PhoneticChunkPlayer } from './PhoneticChunkPlayer';

export interface CultureMusicSingAlongViewProps {
  country: GlobalPulseCountry;
  onEarnPoints: (points: number, reason: string, badge?: string) => void;
  onShowToast: (message: string) => void;
}

type AudioSourceEngine = 'synth-neural' | 'youtube' | 'open-audio';

export const CultureMusicSingAlongView: React.FC<CultureMusicSingAlongViewProps> = ({
  country,
  onEarnPoints,
  onShowToast
}) => {
  const [songs, setSongs] = useState<CulturalSongEntry[]>(() =>
    culturalMusicStorageService.getAllSongs()
  );
  const [playlists, setPlaylists] = useState<CulturalMusicPlaylist[]>(() =>
    culturalMusicStorageService.getAllPlaylists()
  );

  // Scope & Discovery Filters
  const [languageScope, setLanguageScope] = useState<'hub' | 'all'>('hub');
  const [activePlaylistId, setActivePlaylistId] = useState<string>('playlist-all-heritage');
  const [searchQuery, setSearchQuery] = useState<string>('');

  // Active Song & Synchronized Line State
  const [activeSongId, setActiveSongId] = useState<string>(() => {
    const initialList = culturalMusicStorageService.getAllSongs();
    const hubMatch = initialList.find((s) => s.countryId === country.id);
    return hubMatch?.id || initialList[0]?.id || 'song-es-cielito-lindo';
  });
  const [activeLineIdx, setActiveLineIdx] = useState<number>(0);
  const [audioSource, setAudioSource] = useState<AudioSourceEngine>('synth-neural');
  const [tempoSpeed, setTempoSpeed] = useState<PlaybackSpeedOption>(1.0);
  const [loopActiveLine, setLoopActiveLine] = useState<boolean>(false);
  const [isAutoPlaying, setIsAutoPlaying] = useState<boolean>(false);

  // ASL Sign-Along Interactive State
  const [customSignFocusWord, setCustomSignFocusWord] = useState<string | null>(null);
  const [activeSignLetterIdx, setActiveSignLetterIdx] = useState<number>(0);
  const [isAnimatingSign, setIsAnimatingSign] = useState<boolean>(false);

  // Add Free Song & Create Playlist Drawers
  const [showAddSongDrawer, setShowAddSongDrawer] = useState<boolean>(false);
  const [showNewPlaylistInput, setShowNewPlaylistInput] = useState<boolean>(false);
  const [newPlaylistName, setNewPlaylistName] = useState<string>('');

  // Add Free Song Form Fields
  const [draftTitle, setDraftTitle] = useState<string>('');
  const [draftArtist, setDraftArtist] = useState<string>('');
  const [draftCountryId, setDraftCountryId] = useState<string>(country.id);
  const [draftYoutubeUrl, setDraftYoutubeUrl] = useState<string>('');
  const [draftOpenAudioUrl, setDraftOpenAudioUrl] = useState<string>('');
  const [draftLyricsText, setDraftLyricsText] = useState<string>('');
  const [draftLyricsInEnglish, setDraftLyricsInEnglish] = useState<boolean>(false);
  const [draftTargetPlaylistId, setDraftTargetPlaylistId] = useState<string>('playlist-my-favorites');

  // Live Microphone Sing-Along Recorder State
  const recorderRef = useRef<LiveAudioRecorderSession | null>(null);
  const autoPlayTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const signAnimTimerRef = useRef<ReturnType<typeof setInterval> | null>(null);

  const [isRecordingSingAlong, setIsRecordingSingAlong] = useState<boolean>(false);
  const [liveTelemetry, setLiveTelemetry] = useState<AcousticTelemetry | null>(null);
  const [interimSingTranscript, setInterimSingTranscript] = useState<string>('');
  const [lastRecordingResult, setLastRecordingResult] = useState<RecordedSpeechResult | null>(null);
  const [singAlongEval, setSingAlongEval] = useState<SingleAttemptEvaluation | null>(null);

  // Keep draftCountryId synced when user switches global country hub
  useEffect(() => {
    setDraftCountryId(country.id);
    if (languageScope === 'hub') {
      const matching = songs.find((s) => s.countryId === country.id);
      if (matching) {
        setActiveSongId(matching.id);
        setActiveLineIdx(0);
        setCustomSignFocusWord(null);
        setSingAlongEval(null);
        setLastRecordingResult(null);
      }
    }
  }, [country.id, languageScope, songs]);

  // Clean up timers and active mic on unmount
  useEffect(() => {
    return () => {
      if (autoPlayTimerRef.current) clearTimeout(autoPlayTimerRef.current);
      if (signAnimTimerRef.current) clearInterval(signAnimTimerRef.current);
      if (recorderRef.current) {
        void recorderRef.current.stop();
      }
    };
  }, []);

  const activePlaylist = useMemo(
    () => playlists.find((p) => p.id === activePlaylistId) || playlists[0],
    [playlists, activePlaylistId]
  );

  const filteredSongs = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return songs.filter((song) => {
      if (languageScope === 'hub' && song.countryId !== country.id) {
        return false;
      }
      if (
        activePlaylist &&
        activePlaylist.id !== 'playlist-all-heritage' &&
        !activePlaylist.songIds.includes(song.id)
      ) {
        return false;
      }
      if (!q) return true;
      const inHeader =
        song.titleNative.toLowerCase().includes(q) ||
        song.titleEn.toLowerCase().includes(q) ||
        song.artistOrTradition.toLowerCase().includes(q) ||
        song.genre.toLowerCase().includes(q) ||
        song.langName.toLowerCase().includes(q);
      if (inHeader) return true;
      return song.lyrics.some(
        (l) =>
          l.nativeText.toLowerCase().includes(q) ||
          l.phoneticText.toLowerCase().includes(q) ||
          l.englishText.toLowerCase().includes(q)
      );
    });
  }, [songs, languageScope, country.id, activePlaylist, searchQuery]);

  const activeSong: CulturalSongEntry = useMemo(() => {
    const direct = songs.find((s) => s.id === activeSongId);
    if (direct) return direct;
    return filteredSongs[0] || songs[0];
  }, [songs, activeSongId, filteredSongs]);

  const activeLine = useMemo(() => {
    if (!activeSong || activeSong.lyrics.length === 0) return null;
    return activeSong.lyrics[Math.min(activeLineIdx, activeSong.lyrics.length - 1)] || activeSong.lyrics[0];
  }, [activeSong, activeLineIdx]);

  const isRtlScript = activeSong.langCode === 'AR' || activeSong.langCode === 'HE';

  // Build open-source playable WAV fallback URL when open-audio tab is selected and song has no external MP3/OGG URL
  const openAudioPlayableUrl = useMemo(() => {
    if (activeSong.openAudioStreamUrl) {
      return activeSong.openAudioStreamUrl;
    }
    const firstHz = activeLine?.melodyHz?.[0] || 293.66;
    return buildPlayableHarmonicWavDataUrl(firstHz, 2.2).dataUrl;
  }, [activeSong.openAudioStreamUrl, activeLine]);

  // Resolve active ASL handshape sequence for the line's keySignWord (or user-clicked word)
  const resolvedSignWord = useMemo(() => {
    const raw = (customSignFocusWord || activeLine?.keySignWord || 'SONG')
      .toUpperCase()
      .replace(/[^A-Z]/g, '');
    return raw.slice(0, 10) || 'SONG';
  }, [customSignFocusWord, activeLine]);

  const signHandshapes: AslSignItem[] = useMemo(() => {
    return resolvedSignWord
      .split('')
      .map((ch) => ASL_ALPHABET_LIBRARY[ch])
      .filter((item): item is AslSignItem => Boolean(item));
  }, [resolvedSignWord]);

  const playSingleLyricLine = (lineIndex: number, continueAutoPlay = false) => {
    const targetLine = activeSong.lyrics[lineIndex];
    if (!targetLine) {
      setIsAutoPlaying(false);
      return;
    }
    setActiveLineIdx(lineIndex);
    setCustomSignFocusWord(null);
    setActiveSignLetterIdx(0);

    playOpenSourceMelodyAccompaniment(targetLine.melodyHz, tempoSpeed);
    void voiceAndAgentProviderService.speakNatural(targetLine.nativeText, activeSong.langCode, {
      speed: tempoSpeed,
      onEnd: () => {
        if (!continueAutoPlay) return;
        if (autoPlayTimerRef.current) clearTimeout(autoPlayTimerRef.current);
        autoPlayTimerRef.current = setTimeout(() => {
          const nextIdx = loopActiveLine ? lineIndex : lineIndex + 1;
          if (nextIdx < activeSong.lyrics.length) {
            playSingleLyricLine(nextIdx, true);
          } else {
            setIsAutoPlaying(false);
            onEarnPoints(
              8,
              `Completed Cultural Sing-Along: ${activeSong.titleNative}`,
              '🎵 Cultural Vocalist'
            );
            onShowToast(`🎵 Finished "${activeSong.titleNative}" Sing-Along! +8 ★`);
          }
        }, 550);
      }
    });
  };

  const handleToggleAutoSingAlong = () => {
    if (isAutoPlaying) {
      setIsAutoPlaying(false);
      if (autoPlayTimerRef.current) clearTimeout(autoPlayTimerRef.current);
      return;
    }
    setIsAutoPlaying(true);
    playSingleLyricLine(activeLineIdx, true);
  };

  const handleStepAslSignAnimation = () => {
    if (signHandshapes.length === 0) return;
    if (signAnimTimerRef.current) {
      clearInterval(signAnimTimerRef.current);
      signAnimTimerRef.current = null;
    }
    setIsAnimatingSign(true);
    setActiveSignLetterIdx(0);

    if (activeLine) {
      playOpenSourceMelodyAccompaniment(activeLine.melodyHz.slice(0, 4), tempoSpeed);
      void voiceAndAgentProviderService.speakNatural(activeLine.nativeText, activeSong.langCode, {
        speed: tempoSpeed
      });
    }

    let step = 0;
    signAnimTimerRef.current = setInterval(() => {
      step += 1;
      if (step >= signHandshapes.length) {
        if (signAnimTimerRef.current) clearInterval(signAnimTimerRef.current);
        signAnimTimerRef.current = null;
        setIsAnimatingSign(false);
        onEarnPoints(3, `Practiced ASL Sign-Along: ${resolvedSignWord}`);
        return;
      }
      setActiveSignLetterIdx(step);
    }, 620);
  };

  const handleStartMicSingAlong = async () => {
    if (!activeLine) return;
    setSingAlongEval(null);
    setInterimSingTranscript('');
    const session = new LiveAudioRecorderSession();
    recorderRef.current = session;
    setIsRecordingSingAlong(true);
    playOpenSourceMelodyAccompaniment(activeLine.melodyHz, tempoSpeed);
    await session.start({
      langCode: activeSong.langCode,
      expectedText: activeLine.nativeText,
      onTelemetry: (tel) => setLiveTelemetry(tel),
      onInterimTranscript: (txt) => setInterimSingTranscript(txt)
    });
  };

  const handleStopMicSingAlong = async () => {
    if (!recorderRef.current || !activeLine) {
      setIsRecordingSingAlong(false);
      return;
    }
    const res = await recorderRef.current.stop();
    recorderRef.current = null;
    setIsRecordingSingAlong(false);
    setLastRecordingResult(res);

    const evaluation = evaluateSinglePronunciationAttempt(
      1,
      activeLine.nativeText,
      activeLine.phoneticText,
      res.transcript
    );
    setSingAlongEval(evaluation);
    const earned = evaluation.overallAccuracyPct >= 80 ? 6 : 3;
    onEarnPoints(
      earned,
      `Sing-Along Mic Practice (${evaluation.overallAccuracyPct}%): ${activeSong.titleNative}`
    );
    onShowToast(
      `🎙️ Sing-Along Accuracy: ${evaluation.overallAccuracyPct}% · Pitch Match ${res.pitchMatchPercent}% (+${earned} ★)`
    );
  };

  const handleToggleSaveToFavorites = (songId: string) => {
    const targetPlId =
      activePlaylist && activePlaylist.isCustom ? activePlaylist.id : 'playlist-my-favorites';
    const updated = culturalMusicStorageService.toggleSongInPlaylist(targetPlId, songId);
    setPlaylists(updated);
    const targetPl = updated.find((p) => p.id === targetPlId);
    const isNowSaved = targetPl?.songIds.includes(songId);
    onShowToast(
      isNowSaved
        ? `⭐ Saved song to "${targetPl?.name || 'My Saved Sing-Along Playlist'}"`
        : `Removed song from "${targetPl?.name || 'My Saved Sing-Along Playlist'}"`
    );
  };

  const handleCreatePlaylist = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newPlaylistName.trim()) return;
    const updated = culturalMusicStorageService.createCustomPlaylist(newPlaylistName.trim());
    setPlaylists(updated);
    const newest = updated[updated.length - 1];
    if (newest) {
      setActivePlaylistId(newest.id);
      setDraftTargetPlaylistId(newest.id);
    }
    setNewPlaylistName('');
    setShowNewPlaylistInput(false);
    onEarnPoints(4, `Created free music playlist: ${newPlaylistName.trim()}`);
    onShowToast(`🎶 Created free playlist "${newPlaylistName.trim()}"`);
  };

  const handleAddFreeSong = (e: React.FormEvent) => {
    e.preventDefault();
    if (!draftTitle.trim() && !draftLyricsText.trim()) {
      onShowToast('Please enter a song title or lyric lines to create your sing-along.');
      return;
    }

    const createdSong = buildCustomCulturalSong({
      title: draftTitle,
      artist: draftArtist,
      countryId: draftCountryId,
      youtubeUrlOrId: draftYoutubeUrl,
      openAudioStreamUrl: draftOpenAudioUrl,
      rawLyricsText:
        draftLyricsText.trim() ||
        'Hello my friend, let us sing together in harmony\nPeace, joy, and bright sunshine across the land',
      lyricsAreInEnglish: draftLyricsInEnglish
    });

    const nextSongs = culturalMusicStorageService.addCustomSong(
      createdSong,
      draftTargetPlaylistId
    );
    setSongs(nextSongs);
    setPlaylists(culturalMusicStorageService.getAllPlaylists());
    setActiveSongId(createdSong.id);
    setActiveLineIdx(0);
    if (createdSong.countryId !== country.id) {
      setLanguageScope('all');
    }
    if (draftYoutubeUrl.trim()) {
      setAudioSource('youtube');
    } else if (draftOpenAudioUrl.trim()) {
      setAudioSource('open-audio');
    } else {
      setAudioSource('synth-neural');
    }

    setDraftTitle('');
    setDraftArtist('');
    setDraftYoutubeUrl('');
    setDraftOpenAudioUrl('');
    setDraftLyricsText('');
    setShowAddSongDrawer(false);

    onEarnPoints(10, `Added Free Cultural Sing-Along: ${createdSong.titleNative}`, '🎶 Song Curator');
    onShowToast(`🎶 Added "${createdSong.titleNative}" with Phonetics, Translation & ASL Signs!`);
  };

  const handleDeleteCustomSong = (songId: string) => {
    const updated = culturalMusicStorageService.deleteCustomSong(songId);
    setSongs(updated);
    if (activeSongId === songId && updated[0]) {
      setActiveSongId(updated[0].id);
      setActiveLineIdx(0);
    }
    onShowToast('Removed custom song from your local library.');
  };

  const englishWordsForSigning = useMemo(() => {
    if (!activeLine) return [];
    return activeLine.englishText
      .split(/\s+/)
      .map((token) => ({
        display: token,
        clean: token.replace(/[^a-zA-Z]/g, '').toUpperCase()
      }))
      .filter((w) => w.clean.length >= 2);
  }, [activeLine]);

  const savedPlaylistCheckId =
    activePlaylist && activePlaylist.isCustom ? activePlaylist.id : 'playlist-my-favorites';
  const savedPlaylistObj = playlists.find((p) => p.id === savedPlaylistCheckId);

  return (
    <div className="space-y-5" data-testid="culture-music-singalong-view">
      {/* TOP DISCOVERY, FREE SEARCH & PLAYLIST BAR */}
      <div className="glass-panel rounded-3xl p-5 border border-slate-800 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <div className="text-xs font-semibold text-emerald-400">
              Multimodal Cultural Sing-Along &amp; Sign-Along Studio · Free Open Library
            </div>
            <h4 className="text-lg font-extrabold text-white mt-0.5">
              {country.flag} {country.langName} Music, Phonetics, Audio &amp; ASL Sign-Along
            </h4>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {/* Language Scope Switcher */}
            <div className="inline-flex items-center rounded-xl bg-slate-900 p-1 border border-slate-800">
              <button
                type="button"
                data-testid="music-scope-hub-btn"
                onClick={() => setLanguageScope('hub')}
                className={`px-3 py-1.5 rounded-lg text-xs font-bold transition whitespace-nowrap ${
                  languageScope === 'hub'
                    ? 'bg-sky-500 text-slate-950 font-extrabold'
                    : 'text-slate-300 hover:text-white'
                }`}
              >
                {country.flag} {country.langName} Only
              </button>
              <button
                type="button"
                data-testid="music-scope-all-btn"
                onClick={() => setLanguageScope('all')}
                className={`px-3 py-1.5 rounded-lg text-xs font-bold transition whitespace-nowrap ${
                  languageScope === 'all'
                    ? 'bg-sky-500 text-slate-950 font-extrabold'
                    : 'text-slate-300 hover:text-white'
                }`}
              >
                🌍 All 15 Languages
              </button>
            </div>

            <button
              type="button"
              data-testid="create-playlist-btn"
              onClick={() => setShowNewPlaylistInput((prev) => !prev)}
              className="px-3.5 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 border border-slate-700 text-xs font-bold text-slate-200 transition whitespace-nowrap"
            >
              + New Playlist
            </button>

            <button
              type="button"
              data-testid="open-add-song-modal-btn"
              onClick={() => setShowAddSongDrawer((prev) => !prev)}
              className="px-4 py-2 rounded-xl bg-sky-500 hover:bg-sky-400 text-slate-950 text-xs font-extrabold transition shadow-sm whitespace-nowrap"
            >
              {showAddSongDrawer ? '✕ Close Song Importer' : '+ Add Free Song / YouTube URL'}
            </button>
          </div>
        </div>

        {/* Search Input + Playlist Selector Strip */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-3 items-center">
          <div className="lg:col-span-5 relative">
            <i className="fa-solid fa-magnifying-glass absolute left-3.5 top-1/2 -translate-y-1/2 text-xs text-slate-400"></i>
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              data-testid="culture-music-search-input"
              placeholder={`Search ${
                languageScope === 'hub' ? country.langName : 'all 15-language'
              } songs, lyrics, phonetics, or genres...`}
              className="w-full pl-9 pr-8 py-2 rounded-xl bg-slate-950 border border-slate-800 text-xs text-slate-100 focus:outline-none focus:border-sky-500"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery('')}
                className="absolute right-2.5 top-1/2 -translate-y-1/2 text-xs text-slate-400 hover:text-white"
                aria-label="Clear music search"
              >
                ✕
              </button>
            )}
          </div>

          <div
            className="lg:col-span-7 flex flex-wrap items-center gap-1.5"
            data-testid="culture-music-playlist-bar"
          >
            {playlists.map((pl) => {
              const isSelected = pl.id === activePlaylistId;
              return (
                <button
                  key={pl.id}
                  type="button"
                  onClick={() => setActivePlaylistId(pl.id)}
                  className={`px-3 py-1.5 rounded-xl text-xs font-bold transition whitespace-nowrap ${
                    isSelected
                      ? 'bg-amber-500 text-slate-950 font-extrabold'
                      : 'bg-slate-900 hover:bg-slate-800 text-slate-300 border border-slate-800'
                  }`}
                >
                  {pl.name} ({pl.songIds.length})
                </button>
              );
            })}
          </div>
        </div>

        {/* Inline Free Playlist Creator */}
        {showNewPlaylistInput && (
          <form
            onSubmit={handleCreatePlaylist}
            data-testid="new-playlist-form"
            className="p-3.5 rounded-2xl bg-slate-950 border border-slate-800 flex flex-wrap items-center gap-2.5"
          >
            <input
              type="text"
              value={newPlaylistName}
              onChange={(e) => setNewPlaylistName(e.target.value)}
              placeholder="Playlist name (e.g., Spanish Folk Sing-Alongs, Morning Study)..."
              className="flex-1 min-w-[220px] px-3 py-2 rounded-xl bg-slate-900 border border-slate-700 text-xs text-slate-100 focus:outline-none focus:border-sky-500"
            />
            <button
              type="submit"
              className="px-4 py-2 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 text-xs font-extrabold whitespace-nowrap"
            >
              Save Free Playlist
            </button>
          </form>
        )}

        {/* Free Song & YouTube / Open-Audio Importer Drawer */}
        {showAddSongDrawer && (
          <form
            onSubmit={handleAddFreeSong}
            data-testid="add-free-song-form"
            className="p-4 rounded-2xl bg-slate-950 border border-sky-500/40 space-y-3.5"
          >
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="text-sm font-extrabold text-white">
                Add Any Song or YouTube Sing-Along for Free
              </div>
              <div className="text-xs text-slate-400">
                Auto-generates Native Script · Phonetics · IPA · English Meaning · ASL Signs
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
              <div>
                <label className="block text-[11px] font-bold text-slate-300 mb-1">
                  Song Title
                </label>
                <input
                  type="text"
                  value={draftTitle}
                  onChange={(e) => setDraftTitle(e.target.value)}
                  data-testid="add-song-title-input"
                  placeholder="e.g., Guantanamera"
                  className="w-full px-3 py-2 rounded-xl bg-slate-900 border border-slate-700 text-xs text-slate-100"
                />
              </div>

              <div>
                <label className="block text-[11px] font-bold text-slate-300 mb-1">
                  Artist / Tradition
                </label>
                <input
                  type="text"
                  value={draftArtist}
                  onChange={(e) => setDraftArtist(e.target.value)}
                  placeholder="e.g., Joseíto Fernández · Folk"
                  className="w-full px-3 py-2 rounded-xl bg-slate-900 border border-slate-700 text-xs text-slate-100"
                />
              </div>

              <div>
                <label className="block text-[11px] font-bold text-slate-300 mb-1">
                  Language Hub
                </label>
                <select
                  value={draftCountryId}
                  onChange={(e) => setDraftCountryId(e.target.value)}
                  data-testid="add-song-language-select"
                  className="w-full px-3 py-2 rounded-xl bg-slate-900 border border-slate-700 text-xs text-slate-100"
                >
                  {GLOBAL_PULSE_COUNTRIES.map((c) => (
                    <option key={c.id} value={c.id}>
                      {c.flag} {c.langName} ({c.name})
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-[11px] font-bold text-slate-300 mb-1">
                  Save to Playlist
                </label>
                <select
                  value={draftTargetPlaylistId}
                  onChange={(e) => setDraftTargetPlaylistId(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl bg-slate-900 border border-slate-700 text-xs text-slate-100"
                >
                  {playlists.map((pl) => (
                    <option key={pl.id} value={pl.id}>
                      {pl.name}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              <div>
                <label className="block text-[11px] font-bold text-slate-300 mb-1">
                  YouTube Video URL or 11-Char Video ID (Optional)
                </label>
                <input
                  type="text"
                  value={draftYoutubeUrl}
                  onChange={(e) => setDraftYoutubeUrl(e.target.value)}
                  data-testid="add-song-youtube-input"
                  placeholder="https://www.youtube.com/watch?v=... or youtu.be/..."
                  className="w-full px-3 py-2 rounded-xl bg-slate-900 border border-slate-700 text-xs text-slate-100 font-mono"
                />
              </div>

              <div>
                <label className="block text-[11px] font-bold text-slate-300 mb-1">
                  Open-Source Audio URL — Wikimedia / Archive.org .mp3 / .ogg (Optional)
                </label>
                <input
                  type="text"
                  value={draftOpenAudioUrl}
                  onChange={(e) => setDraftOpenAudioUrl(e.target.value)}
                  placeholder="https://upload.wikimedia.org/...ogg"
                  className="w-full px-3 py-2 rounded-xl bg-slate-900 border border-slate-700 text-xs text-slate-100 font-mono"
                />
              </div>
            </div>

            <div>
              <div className="flex flex-wrap items-center justify-between gap-2 mb-1">
                <label className="text-[11px] font-bold text-slate-300">
                  Sing-Along Lyric Lines (One line per row)
                </label>
                <label className="inline-flex items-center gap-1.5 text-xs text-slate-300 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={draftLyricsInEnglish}
                    onChange={(e) => setDraftLyricsInEnglish(e.target.checked)}
                    className="rounded border-slate-700"
                  />
                  <span>Input is in English — auto-translate into target language</span>
                </label>
              </div>
              <textarea
                rows={3}
                value={draftLyricsText}
                onChange={(e) => setDraftLyricsText(e.target.value)}
                data-testid="add-song-lyrics-textarea"
                placeholder={
                  draftLyricsInEnglish
                    ? 'Hello my friend, how are you today?\nLet us sing together under the bright sun'
                    : 'Paste native lyrics here (one verse line per row)...'
                }
                className="w-full px-3 py-2 rounded-xl bg-slate-900 border border-slate-700 text-xs text-slate-100"
              />
            </div>

            <div className="flex justify-end gap-2">
              <button
                type="button"
                onClick={() => setShowAddSongDrawer(false)}
                className="px-3.5 py-2 rounded-xl bg-slate-900 border border-slate-700 text-xs font-bold text-slate-300"
              >
                Cancel
              </button>
              <button
                type="submit"
                data-testid="submit-add-free-song-btn"
                className="px-4 py-2 rounded-xl bg-sky-500 hover:bg-sky-400 text-slate-950 text-xs font-extrabold whitespace-nowrap"
              >
                + Create Sing-Along Song
              </button>
            </div>
          </form>
        )}
      </div>

      {/* TWO-ZONE MULTIMODAL WORKSPACE: 5-COL AUDIO/VIDEO DECK + 7-COL SING-ALONG & SIGN-ALONG TELEPROMPTER */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
        {/* LEFT ZONE (5 COLS): TRI-ENGINE MEDIA PLAYER + TRANSPORT + SONG QUEUE */}
        <div className="lg:col-span-5 space-y-4">
          <div className="glass-card rounded-2xl p-4 border border-slate-800 space-y-3.5">
            <div className="flex items-start justify-between gap-2">
              <div>
                <div className="text-xs text-slate-400">
                  {activeSong.flag} {activeSong.langName} · {activeSong.genre} ·{' '}
                  <span className="font-mono tabular-nums">{activeSong.tempoBpm} BPM</span> · CEFR{' '}
                  {activeSong.cefr}
                </div>
                <h5 className="text-lg font-extrabold text-white mt-0.5">
                  {activeSong.titleNative}
                </h5>
                <div className="text-xs text-slate-300">
                  {activeSong.titleEn} · <span className="text-slate-400">{activeSong.artistOrTradition}</span>
                </div>
              </div>

              <button
                type="button"
                onClick={() => handleToggleSaveToFavorites(activeSong.id)}
                data-testid="save-active-song-btn"
                className={`px-3 py-1.5 rounded-xl text-xs font-bold border transition whitespace-nowrap ${
                  savedPlaylistObj?.songIds.includes(activeSong.id)
                    ? 'bg-amber-500/20 border-amber-400 text-amber-300'
                    : 'bg-slate-900 border-slate-700 text-slate-300 hover:text-white'
                }`}
                title="Save or remove from playlist"
              >
                {savedPlaylistObj?.songIds.includes(activeSong.id) ? '★ Saved' : '☆ Save'}
              </button>
            </div>

            {/* Audio Source Mode Switcher */}
            <div
              className="grid grid-cols-3 gap-1.5 p-1 rounded-xl bg-slate-950 border border-slate-800"
              data-testid="music-audio-source-tabs"
            >
              <button
                type="button"
                onClick={() => setAudioSource('synth-neural')}
                className={`px-2.5 py-1.5 rounded-lg text-[11px] font-bold transition whitespace-nowrap ${
                  audioSource === 'synth-neural'
                    ? 'bg-sky-500 text-slate-950 font-extrabold'
                    : 'text-slate-300 hover:text-white'
                }`}
              >
                🎹 Synth + Voice
              </button>
              <button
                type="button"
                onClick={() => setAudioSource('youtube')}
                className={`px-2.5 py-1.5 rounded-lg text-[11px] font-bold transition whitespace-nowrap ${
                  audioSource === 'youtube'
                    ? 'bg-sky-500 text-slate-950 font-extrabold'
                    : 'text-slate-300 hover:text-white'
                }`}
              >
                📺 YouTube
              </button>
              <button
                type="button"
                onClick={() => setAudioSource('open-audio')}
                className={`px-2.5 py-1.5 rounded-lg text-[11px] font-bold transition whitespace-nowrap ${
                  audioSource === 'open-audio'
                    ? 'bg-sky-500 text-slate-950 font-extrabold'
                    : 'text-slate-300 hover:text-white'
                }`}
              >
                🎧 Open Audio
              </button>
            </div>

            {/* Active Engine Viewport */}
            {audioSource === 'youtube' && (
              <div className="space-y-2" data-testid="youtube-embed-container">
                <div className="aspect-video w-full rounded-xl overflow-hidden border border-slate-800 bg-slate-950">
                  <iframe
                    title={`${activeSong.titleNative} YouTube Sing-Along`}
                    src={`https://www.youtube-nocookie.com/embed/${activeSong.youtubeVideoId}?rel=0`}
                    className="w-full h-full"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                  />
                </div>
                <div className="text-[11px] text-slate-400 flex items-center justify-between">
                  <span>YouTube ID: {activeSong.youtubeVideoId}</span>
                  <button
                    type="button"
                    onClick={() => setAudioSource('synth-neural')}
                    className="text-sky-400 hover:underline font-semibold"
                  >
                    Video restricted? Switch to Open Synth + Voice →
                  </button>
                </div>
              </div>
            )}

            {audioSource === 'open-audio' && (
              <div
                className="p-3.5 rounded-xl bg-slate-950 border border-slate-800 space-y-2.5"
                data-testid="open-audio-stream-container"
              >
                <div className="text-xs font-bold text-slate-200">
                  {activeSong.openAudioStreamUrl
                    ? 'Open-Source External Audio Stream'
                    : 'Open-Source Web Audio Harmonic Preview + Neural Vocal'}
                </div>
                <audio
                  controls
                  src={openAudioPlayableUrl}
                  className="w-full h-9"
                  onPlay={() => {
                    if (activeLine && !activeSong.openAudioStreamUrl) {
                      playOpenSourceMelodyAccompaniment(activeLine.melodyHz, tempoSpeed);
                      void voiceAndAgentProviderService.speakNatural(
                        activeLine.nativeText,
                        activeSong.langCode,
                        { speed: tempoSpeed }
                      );
                    }
                  }}
                />
                <div className="text-[11px] text-slate-400">
                  Supports public-domain Wikimedia Commons, Internet Archive, or custom `.ogg`/`.mp3` URLs.
                </div>
              </div>
            )}

            {audioSource === 'synth-neural' && activeLine && (
              <div
                className="p-3.5 rounded-xl bg-slate-950 border border-slate-800 space-y-2.5"
                data-testid="synth-neural-stage"
              >
                <div className="flex items-center justify-between text-xs">
                  <span className="font-bold text-emerald-400">
                    Open-Source Melodic Synth + Neural Vocalizer
                  </span>
                  <span className="font-mono tabular-nums text-slate-400">
                    Line {activeLineIdx + 1} / {activeSong.lyrics.length}
                  </span>
                </div>
                <div className="flex items-end gap-1.5 h-10 pt-1">
                  {activeLine.melodyHz.map((hz, i) => {
                    const barHeight = Math.max(22, Math.min(100, Math.round(((hz - 200) / 360) * 100)));
                    return (
                      <div
                        key={`${hz}-${i}`}
                        className={`flex-1 rounded-t transition-all ${
                          isAutoPlaying ? 'bg-amber-400 animate-pulse' : 'bg-sky-500/75'
                        }`}
                        style={{ height: `${barHeight}%` }}
                        title={`${hz.toFixed(0)} Hz`}
                      />
                    );
                  })}
                </div>
              </div>
            )}

            {/* Transport & Tempo Controls */}
            <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  data-testid="music-autoplay-btn"
                  onClick={handleToggleAutoSingAlong}
                  className={`px-3.5 py-2 rounded-xl text-xs font-extrabold transition whitespace-nowrap ${
                    isAutoPlaying
                      ? 'bg-amber-500 text-slate-950'
                      : 'bg-sky-500 hover:bg-sky-400 text-slate-950'
                  }`}
                >
                  {isAutoPlaying ? '⏹ Stop Sing-Along' : '▶ Auto Sing-Along'}
                </button>

                <button
                  type="button"
                  onClick={() =>
                    playSingleLyricLine(
                      (activeLineIdx - 1 + activeSong.lyrics.length) % activeSong.lyrics.length
                    )
                  }
                  className="px-2.5 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 border border-slate-700 text-xs font-bold text-slate-200"
                  title="Previous lyric line"
                >
                  ⏮
                </button>

                <button
                  type="button"
                  onClick={() =>
                    playSingleLyricLine((activeLineIdx + 1) % activeSong.lyrics.length)
                  }
                  className="px-2.5 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 border border-slate-700 text-xs font-bold text-slate-200"
                  title="Next lyric line"
                >
                  ⏭
                </button>

                <button
                  type="button"
                  onClick={() => setLoopActiveLine((prev) => !prev)}
                  className={`px-2.5 py-2 rounded-xl border text-xs font-bold transition whitespace-nowrap ${
                    loopActiveLine
                      ? 'bg-amber-500/20 border-amber-400 text-amber-300'
                      : 'bg-slate-900 border-slate-700 text-slate-300'
                  }`}
                  title="Loop current lyric line"
                >
                  🔁 Loop
                </button>
              </div>

              <div className="flex items-center gap-1 bg-slate-950 p-1 rounded-xl border border-slate-800">
                {([0.5, 0.75, 1.0] as PlaybackSpeedOption[]).map((spd) => (
                  <button
                    key={spd}
                    type="button"
                    onClick={() => setTempoSpeed(spd)}
                    className={`px-2 py-1 rounded-lg text-[11px] font-mono font-bold tabular-nums transition ${
                      tempoSpeed === spd
                        ? 'bg-sky-500 text-slate-950'
                        : 'text-slate-400 hover:text-white'
                    }`}
                  >
                    {spd}×
                  </button>
                ))}
              </div>
            </div>

            <p className="text-xs text-slate-300 leading-relaxed pt-1 border-t border-slate-800/80">
              {activeSong.culturalOriginNote}
            </p>
          </div>

          {/* Filtered Song Queue */}
          <div className="glass-card rounded-2xl p-4 border border-slate-800 space-y-2.5">
            <div className="flex items-center justify-between">
              <h6 className="text-xs font-extrabold uppercase tracking-wider text-slate-300">
                Playlist Queue ({filteredSongs.length}{' '}
                {filteredSongs.length === 1 ? 'Song' : 'Songs'})
              </h6>
              {languageScope === 'hub' && filteredSongs.length <= 2 && (
                <button
                  type="button"
                  onClick={() => setLanguageScope('all')}
                  className="text-[11px] font-bold text-sky-400 hover:underline"
                >
                  Browse all 15 languages →
                </button>
              )}
            </div>

            {filteredSongs.length === 0 ? (
              <div className="p-4 rounded-xl bg-slate-950 border border-slate-800 text-xs text-slate-400 space-y-2">
                <div>No songs matched your current filter in this playlist.</div>
                <div className="flex flex-wrap gap-2">
                  <button
                    type="button"
                    onClick={() => {
                      setSearchQuery('');
                      setLanguageScope('all');
                      setActivePlaylistId('playlist-all-heritage');
                    }}
                    className="px-3 py-1.5 rounded-lg bg-slate-900 border border-slate-700 text-slate-200 font-bold"
                  >
                    Reset Filters
                  </button>
                  <button
                    type="button"
                    onClick={() => setShowAddSongDrawer(true)}
                    className="px-3 py-1.5 rounded-lg bg-sky-500 text-slate-950 font-extrabold"
                  >
                    + Add Free Song
                  </button>
                </div>
              </div>
            ) : (
              <div className="space-y-2 max-h-[340px] overflow-y-auto pr-1">
                {filteredSongs.map((song) => {
                  const isCurrent = song.id === activeSong.id;
                  const isStarred = savedPlaylistObj?.songIds.includes(song.id);
                  return (
                    <div
                      key={song.id}
                      data-testid={`song-queue-item-${song.id}`}
                      className={`p-3 rounded-xl border transition flex items-center justify-between gap-2 ${
                        isCurrent
                          ? 'bg-sky-500/15 border-sky-400'
                          : 'bg-slate-950/85 hover:bg-slate-900 border-slate-800'
                      }`}
                    >
                      <button
                        type="button"
                        onClick={() => {
                          setActiveSongId(song.id);
                          setActiveLineIdx(0);
                          setCustomSignFocusWord(null);
                          setSingAlongEval(null);
                        }}
                        className="text-left flex-1 min-w-0"
                      >
                        <div className="text-xs font-extrabold text-white truncate">
                          {song.flag} {song.titleNative}{' '}
                          <span className="font-normal text-slate-400">({song.titleEn})</span>
                        </div>
                        <div className="text-[11px] text-slate-400 truncate mt-0.5">
                          {song.langName} · {song.genre} ·{' '}
                          <span className="font-mono tabular-nums">{song.tempoBpm} BPM</span> ·{' '}
                          {song.cefr}
                        </div>
                      </button>

                      <div className="flex items-center gap-1.5 shrink-0">
                        <button
                          type="button"
                          onClick={() => handleToggleSaveToFavorites(song.id)}
                          className={`px-2 py-1 rounded-lg text-xs font-bold ${
                            isStarred ? 'text-amber-400' : 'text-slate-400 hover:text-white'
                          }`}
                          title="Save to playlist"
                        >
                          {isStarred ? '★' : '☆'}
                        </button>
                        {song.isCustom && (
                          <button
                            type="button"
                            onClick={() => handleDeleteCustomSong(song.id)}
                            className="px-2 py-1 rounded-lg text-xs text-rose-400 hover:bg-rose-500/10"
                            title="Delete custom song"
                          >
                            ✕
                          </button>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        </div>

        {/* RIGHT ZONE (7 COLS): 5-LAYER SYNCHRONIZED SING-ALONG, PHONETICS, ASL SIGN-ALONG & MIC STUDIO */}
        <div className="lg:col-span-7 space-y-4">
          {/* Synchronized Teleprompter Lyric Deck */}
          <div
            className="glass-card rounded-2xl p-5 border border-slate-800 space-y-3"
            data-testid="music-singalong-teleprompter"
          >
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div>
                <div className="text-xs font-bold text-sky-400">
                  Synchronized Lyric Teleprompter · Written {activeSong.langName} + Phonetics + Meaning
                </div>
                <h5 className="text-base font-extrabold text-white">
                  Click any verse line to hear the melody, inspect word phonetics, sign, and sing along
                </h5>
              </div>
              <span className="text-xs font-mono tabular-nums text-slate-400">
                Verse {activeLineIdx + 1} of {activeSong.lyrics.length}
              </span>
            </div>

            <div className="space-y-2.5">
              {activeSong.lyrics.map((line, idx) => {
                const isActive = idx === activeLineIdx;
                return (
                  <div
                    key={`${activeSong.id}-line-${idx}`}
                    data-testid={`singalong-lyric-line-${idx}`}
                    onClick={() => {
                      setActiveLineIdx(idx);
                      setCustomSignFocusWord(null);
                      setSingAlongEval(null);
                    }}
                    className={`p-3.5 rounded-2xl border cursor-pointer transition space-y-1.5 ${
                      isActive
                        ? 'bg-sky-500/15 border-sky-400 shadow-sm'
                        : 'bg-slate-950/80 hover:bg-slate-900 border-slate-800'
                    }`}
                  >
                    <div className="flex items-start justify-between gap-3">
                      <div
                        dir={isRtlScript ? 'rtl' : 'ltr'}
                        className={`text-base sm:text-lg font-extrabold leading-snug ${
                          isActive ? 'text-white' : 'text-slate-200'
                        }`}
                      >
                        {line.nativeText}
                      </div>

                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          playSingleLyricLine(idx, false);
                        }}
                        data-testid={`play-lyric-line-btn-${idx}`}
                        className="px-3 py-1.5 rounded-xl bg-sky-500 hover:bg-sky-400 text-slate-950 text-xs font-extrabold shrink-0 whitespace-nowrap"
                      >
                        🔊 Sing Line
                      </button>
                    </div>

                    <div className="text-xs font-mono text-amber-300">
                      {line.phoneticText}{' '}
                      <span className="text-slate-400">· {line.ipaText}</span>
                    </div>

                    <div className="text-xs font-semibold text-emerald-300">
                      &ldquo;{line.englishText}&rdquo;
                    </div>

                    <div className="text-[11px] font-mono text-indigo-300">
                      ASL Gloss: {line.aslGloss}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Word-by-Word Phonetic Breakdown for Active Line */}
          {activeLine && (
            <PhoneticChunkPlayer
              text={activeLine.nativeText}
              langCode={activeSong.langCode}
              explicitPhonetic={activeLine.phoneticText}
              englishMeaning={activeLine.englishText}
              compact
              label={`Hear ${activeSong.langName} Verse`}
              onEarnPoints={onEarnPoints}
              onShowToast={onShowToast}
            />
          )}

          {/* ASL SIGN-ALONG VISUALIZER PANEL */}
          {activeLine && (
            <div
              className="glass-card rounded-2xl p-5 border border-slate-800 space-y-3.5"
              data-testid="music-asl-sign-along-panel"
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div>
                  <div className="text-xs font-bold text-indigo-400">
                    🤟 Sign-Along Studio · Spatial ASL Gloss &amp; Handshape Choreography
                  </div>
                  <div className="text-sm font-extrabold text-white mt-0.5">
                    Line Gloss: <span className="font-mono text-amber-300">{activeLine.aslGloss}</span>
                  </div>
                </div>

                <button
                  type="button"
                  data-testid="animate-asl-sign-btn"
                  onClick={handleStepAslSignAnimation}
                  className="px-3.5 py-2 rounded-xl bg-indigo-500 hover:bg-indigo-400 text-slate-950 text-xs font-extrabold transition whitespace-nowrap"
                >
                  {isAnimatingSign ? '🤟 Signing...' : `🤟 Sign "${resolvedSignWord}" + Audio`}
                </button>
              </div>

              {/* Word Picker to Sign Any Lyric Concept */}
              <div className="flex flex-wrap items-center gap-1.5 text-xs">
                <span className="text-slate-400 font-semibold">Tap any lyric word to sign:</span>
                <button
                  type="button"
                  onClick={() => {
                    setCustomSignFocusWord(null);
                    setActiveSignLetterIdx(0);
                  }}
                  className={`px-2.5 py-1 rounded-lg font-mono text-[11px] font-bold transition ${
                    !customSignFocusWord
                      ? 'bg-amber-500 text-slate-950'
                      : 'bg-slate-900 border border-slate-700 text-slate-300'
                  }`}
                >
                  Key Sign: {activeLine.keySignWord}
                </button>
                {englishWordsForSigning.map((w, idx) => (
                  <button
                    key={`${w.clean}-${idx}`}
                    type="button"
                    onClick={() => {
                      setCustomSignFocusWord(w.clean);
                      setActiveSignLetterIdx(0);
                    }}
                    className={`px-2.5 py-1 rounded-lg text-[11px] font-bold transition ${
                      customSignFocusWord === w.clean
                        ? 'bg-sky-500 text-slate-950'
                        : 'bg-slate-900 hover:bg-slate-800 border border-slate-800 text-slate-300'
                    }`}
                  >
                    {w.display}
                  </button>
                ))}
              </div>

              {/* Handshape Vector Strip */}
              <div className="grid grid-cols-3 sm:grid-cols-5 md:grid-cols-6 gap-2.5">
                {signHandshapes.map((signItem, idx) => {
                  const isHighlighted = idx === activeSignLetterIdx;
                  return (
                    <button
                      key={`${signItem.char}-${idx}`}
                      type="button"
                      onClick={() => setActiveSignLetterIdx(idx)}
                      className={`p-2.5 rounded-xl border text-center transition flex flex-col items-center ${
                        isHighlighted
                          ? 'bg-indigo-500/20 border-indigo-400'
                          : 'bg-slate-950 border-slate-800 hover:border-slate-700'
                      }`}
                    >
                      <svg
                        viewBox="0 0 200 200"
                        className="w-12 h-12"
                        aria-label={`ASL handshape ${signItem.char}`}
                        dangerouslySetInnerHTML={{ __html: signItem.svgInner }}
                      />
                      <span className="text-xs font-extrabold font-mono text-white mt-1">
                        {signItem.char}
                      </span>
                      <span className="text-[10px] text-slate-400 line-clamp-1">
                        {signItem.palmOrientation}
                      </span>
                    </button>
                  );
                })}
              </div>

              {signHandshapes[activeSignLetterIdx] && (
                <div className="text-xs text-slate-300 bg-slate-950 p-3 rounded-xl border border-slate-800">
                  <strong className="text-white">
                    Handshape {signHandshapes[activeSignLetterIdx].char}:
                  </strong>{' '}
                  {signHandshapes[activeSignLetterIdx].desc} ·{' '}
                  <span className="text-emerald-400">
                    {signHandshapes[activeSignLetterIdx].proTip}
                  </span>
                </div>
              )}
            </div>
          )}

          {/* LIVE MICROPHONE SING-ALONG GRADER */}
          {activeLine && (
            <div
              className="glass-card rounded-2xl p-5 border border-slate-800 space-y-3.5"
              data-testid="music-mic-singalong-grader"
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div>
                  <div className="text-xs font-bold text-emerald-400">
                    🎙️ Live Microphone Sing-Along &amp; Pitch Coach
                  </div>
                  <div className="text-sm font-extrabold text-white mt-0.5">
                    Sing the highlighted {activeSong.langName} line aloud to check pronunciation &amp; pitch
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-2">
                  {!isRecordingSingAlong ? (
                    <button
                      type="button"
                      data-testid="start-mic-singalong-btn"
                      onClick={() => void handleStartMicSingAlong()}
                      className="px-4 py-2 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 text-xs font-extrabold transition whitespace-nowrap"
                    >
                      🎙️ Sing Along (Mic)
                    </button>
                  ) : (
                    <button
                      type="button"
                      data-testid="stop-mic-singalong-btn"
                      onClick={() => void handleStopMicSingAlong()}
                      className="px-4 py-2 rounded-xl bg-rose-500 hover:bg-rose-400 text-white text-xs font-extrabold transition animate-pulse whitespace-nowrap"
                    >
                      ⏹ Stop &amp; Score Singing
                    </button>
                  )}

                  {lastRecordingResult && (
                    <button
                      type="button"
                      onClick={() =>
                        playRecordedUserAudio(
                          lastRecordingResult.audioUrl,
                          activeLine.nativeText,
                          activeSong.langCode
                        )
                      }
                      className="px-3.5 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 border border-slate-700 text-xs font-bold text-slate-200 whitespace-nowrap"
                    >
                      🔊 Replay My Singing
                    </button>
                  )}
                </div>
              </div>

              {isRecordingSingAlong && liveTelemetry && (
                <div className="p-3 rounded-xl bg-slate-950 border border-emerald-500/40 space-y-2">
                  <div className="flex items-center justify-between text-xs font-mono tabular-nums text-slate-300">
                    <span>Vocal Pitch: {liveTelemetry.peakHz} Hz</span>
                    <span>Level: {liveTelemetry.rmsDb} dB</span>
                  </div>
                  <div className="flex items-end gap-1.5 h-8">
                    {liveTelemetry.waveformBins.map((val, idx) => (
                      <div
                        key={idx}
                        className="flex-1 bg-emerald-400 rounded-t transition-all"
                        style={{ height: `${val}%` }}
                      />
                    ))}
                  </div>
                  {interimSingTranscript && (
                    <div className="text-xs text-sky-300">
                      Heard so far: &ldquo;{interimSingTranscript}&rdquo;
                    </div>
                  )}
                </div>
              )}

              {singAlongEval && lastRecordingResult && (
                <div
                  className="p-3.5 rounded-xl bg-slate-950 border border-slate-800 space-y-2.5"
                  data-testid="singalong-evaluation-summary"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                    <span className="font-extrabold text-white">
                      Lyric Pronunciation:{' '}
                      <span className="font-mono tabular-nums text-emerald-400">
                        {singAlongEval.overallAccuracyPct}%
                      </span>
                    </span>
                    <span className="font-mono tabular-nums text-amber-300">
                      Pitch Contour Match: {lastRecordingResult.pitchMatchPercent}% · Cadence:{' '}
                      {lastRecordingResult.cadenceScorePercent}%
                    </span>
                  </div>

                  <div className="flex flex-wrap gap-1.5">
                    {singAlongEval.wordBreakdown.map((wb, i) => (
                      <span
                        key={`${wb.expectedWord}-${i}`}
                        className={`px-2.5 py-1 rounded-lg text-xs font-bold border ${
                          wb.status === 'exact'
                            ? 'bg-emerald-500/15 border-emerald-500/40 text-emerald-300'
                            : wb.status === 'close'
                              ? 'bg-amber-500/15 border-amber-500/40 text-amber-300'
                              : 'bg-rose-500/15 border-rose-500/40 text-rose-300'
                        }`}
                      >
                        {wb.expectedWord} ({wb.accuracyPct}%)
                      </span>
                    ))}
                  </div>

                  <p className="text-xs text-slate-300">{singAlongEval.critiqueSummary}</p>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
