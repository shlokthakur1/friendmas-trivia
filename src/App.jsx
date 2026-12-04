import { useEffect, useState } from 'react';
import {
  ArrowRight,
  Award,
  CheckCircle2,
  Crown,
  ExternalLink,
  Eye,
  EyeOff,
  Film,
  Flag,
  Globe,
  Maximize2,
  Music,
  Sparkles,
  Star,
  Timer,
  Users,
  X,
} from 'lucide-react';
import Scoreboard from './components/Scoreboard';
import TimerWidget from './components/TimerWidget';
import {
  MINI_GAMES_DATA,
  NAV_TABS,
  PARTY_META,
  PLAYERS,
  ROUND_1_DATA,
  ROUND_2_DATA,
  ROUND_3_DATA,
  ROUND_4_DATA,
} from './data/gameData';

const POLL_STORAGE_KEY = 'friendsmas_2026_poll_winners_v1';
const ACTIVE_TAB_KEY = 'friendsmas_2026_active_tab_v1';

const CATEGORY_STYLES = {
  Sports: 'bg-emerald-500/15 text-emerald-300 border-emerald-400/25',
  Music: 'bg-amber-500/15 text-amber-300 border-amber-400/25',
  Movies: 'bg-red-500/15 text-red-300 border-red-400/25',
  Space: 'bg-sky-500/15 text-sky-300 border-sky-400/25',
  Aussie: 'bg-amber-500/15 text-amber-200 border-amber-400/25',
  Bollywood: 'bg-rose-500/15 text-rose-300 border-rose-400/25',
  Design: 'bg-slate-200/15 text-slate-100 border-slate-300/25',
  Global: 'bg-teal-500/15 text-teal-300 border-teal-400/25',
};

function AnswerBox({ id, isVisible, hostMode, answer, subtext, revealLabel, onToggle }) {
  if (isVisible) {
    return (
      <div
        id={`${id}-revealed`}
        className="animate-reveal flex items-center justify-between gap-3 rounded-xl border border-amber-400/35 bg-amber-500/12 px-4 py-3.5"
      >
        <div>
          <span className="block text-[11px] font-bold tracking-wider text-amber-300/90 uppercase">
            Answer
          </span>
          <p className="mt-0.5 text-lg font-extrabold tracking-tight text-white sm:text-xl">
            {answer}
          </p>
          {subtext && <p className="mt-0.5 text-sm font-medium text-amber-200/90">{subtext}</p>}
        </div>

        {!hostMode && (
          <button
            id={`${id}-hide-btn`}
            type="button"
            onClick={onToggle}
            className="shrink-0 rounded-lg border border-white/15 bg-slate-900/80 px-2.5 py-1.5 text-xs font-semibold text-slate-300 transition hover:bg-slate-800 hover:text-white"
            title="Hide answer again"
          >
            Hide
          </button>
        )}
      </div>
    );
  }

  return (
    <button
      id={`${id}-reveal-btn`}
      type="button"
      onClick={onToggle}
      className="flex w-full items-center justify-center gap-2 rounded-xl border border-amber-400/30 bg-slate-900/90 px-4 py-3.5 text-sm font-bold text-amber-300 transition hover:border-amber-400/60 hover:bg-amber-500 hover:text-slate-950 active:scale-[0.99] sm:text-base"
    >
      <Eye className="h-4 w-4" />
      <span>{revealLabel || 'Reveal Answer'}</span>
    </button>
  );
}

function RoundHeader({ badge, title, pointsLabel, description, revealedCount, onHideRound, hostMode }) {
  return (
    <div className="mb-6 flex flex-col justify-between gap-4 border-b border-white/10 pb-5 sm:flex-row sm:items-end">
      <div>
        <div className="inline-flex items-center gap-2 text-xs font-bold tracking-wider text-amber-400 uppercase">
          <Sparkles className="h-3.5 w-3.5" />
          <span>{badge}</span>
          <span className="text-slate-500">·</span>
          <span className="text-red-300">{pointsLabel}</span>
        </div>
        <h2 className="mt-1.5 font-[var(--font-display)] text-2xl font-bold tracking-tight text-white sm:text-4xl">
          {title}
        </h2>
        <p className="mt-1.5 max-w-3xl text-sm leading-relaxed text-slate-300 sm:text-base">
          {description}
        </p>
      </div>

      {!hostMode && revealedCount > 0 && onHideRound && (
        <button
          type="button"
          onClick={onHideRound}
          className="inline-flex shrink-0 items-center gap-1.5 self-start rounded-xl border border-white/12 bg-slate-800/80 px-3.5 py-2 text-xs font-semibold text-slate-200 transition hover:bg-slate-700 hover:text-white sm:self-auto"
        >
          <EyeOff className="h-3.5 w-3.5" />
          <span>Hide Revealed ({revealedCount})</span>
        </button>
      )}
    </div>
  );
}

function NextMiniGameBanner({ text, onJumpToMiniGames }) {
  return (
    <div className="mt-8 flex flex-col items-start justify-between gap-3 rounded-2xl border border-amber-400/25 bg-gradient-to-r from-amber-500/10 via-slate-900/90 to-red-500/10 p-4 sm:flex-row sm:items-center sm:px-6">
      <div className="flex items-center gap-3">
        <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-amber-500/20 text-amber-300">
          <Timer className="h-5 w-5" />
        </span>
        <p className="text-sm font-semibold text-slate-100 sm:text-base">{text}</p>
      </div>
      <button
        type="button"
        onClick={onJumpToMiniGames}
        className="inline-flex shrink-0 items-center gap-1.5 rounded-xl bg-amber-500 px-4 py-2 text-xs font-extrabold text-slate-950 transition hover:bg-amber-400 sm:text-sm"
      >
        <span>Open Mini-Games &amp; Timer</span>
        <ArrowRight className="h-4 w-4" />
      </button>
    </div>
  );
}

export default function App() {
  const [activeTab, setActiveTab] = useState(() => {
    try {
      const saved = localStorage.getItem(ACTIVE_TAB_KEY);
      if (saved && NAV_TABS.some((t) => t.id === saved)) return saved;
    } catch {
      // Ignore storage errors
    }
    return NAV_TABS[0].id;
  });

  const [hostMode, setHostMode] = useState(false);
  const [revealedIds, setRevealedIds] = useState({});
  const [selectedPlayerChip, setSelectedPlayerChip] = useState(null);
  const [openPickerPromptId, setOpenPickerPromptId] = useState(null);
  const [pollWinners, setPollWinners] = useState(() => {
    try {
      const saved = localStorage.getItem(POLL_STORAGE_KEY);
      return saved ? JSON.parse(saved) : {};
    } catch {
      return {};
    }
  });
  const [spotlightItem, setSpotlightItem] = useState(null);
  const [timerPresetRequest, setTimerPresetRequest] = useState(null);

  useEffect(() => {
    try {
      localStorage.setItem(ACTIVE_TAB_KEY, activeTab);
    } catch {
      // Ignore storage errors
    }
  }, [activeTab]);

  useEffect(() => {
    try {
      localStorage.setItem(POLL_STORAGE_KEY, JSON.stringify(pollWinners));
    } catch {
      // Ignore storage errors
    }
  }, [pollWinners]);

  useEffect(() => {
    if (!spotlightItem) return undefined;
    const handleKey = (e) => {
      if (e.key === 'Escape') setSpotlightItem(null);
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [spotlightItem]);

  const toggleReveal = (id) => {
    setRevealedIds((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const isAnswerShown = (id) => hostMode || Boolean(revealedIds[id]);

  const clearRevealedForPrefix = (prefix) => {
    setRevealedIds((prev) => {
      const next = { ...prev };
      Object.keys(next).forEach((key) => {
        if (key.startsWith(prefix)) delete next[key];
      });
      return next;
    });
  };

  const countRevealedForPrefix = (prefix) =>
    Object.keys(revealedIds).filter((k) => k.startsWith(prefix) && revealedIds[k]).length;

  const togglePollWinner = (promptId, playerName) => {
    setPollWinners((prev) => {
      const existing = prev[promptId] || [];
      const exists = existing.includes(playerName);
      const updated = exists
        ? existing.filter((p) => p !== playerName)
        : [...existing, playerName];
      return { ...prev, [promptId]: updated };
    });
  };

  const jumpToMiniGameTimer = (presetId = null) => {
    setActiveTab('mini-games');
    if (presetId) {
      setTimerPresetRequest({ presetId, ts: Date.now() });
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Count how many Group Poll prompts each player has won
  const playerWinCounts = PLAYERS.reduce((acc, player) => {
    acc[player] = Object.values(pollWinners).filter(
      (arr) => Array.isArray(arr) && arr.includes(player)
    ).length;
    return acc;
  }, {});

  return (
    <div className="min-h-screen flex flex-col">
      {/* Sticky Top Header + Navigation + Persistent/Collapsible Live Scoreboard */}
      <header className="sticky top-0 z-40 shadow-xl shadow-slate-950/60">
        <div className="border-b border-white/10 bg-[#0b1324]/95 backdrop-blur-md">
          <div className="mx-auto max-w-7xl px-4 pt-3 pb-2.5 sm:px-6 lg:px-8">
            {/* Brand Row + Host Mode Toggle */}
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-amber-400/35 bg-amber-500/15 text-amber-400 shadow-inner">
                  <Star className="h-5 w-5 fill-amber-400 text-amber-400" />
                </div>
                <div>
                  <div className="flex flex-wrap items-center gap-2">
                    <h1 className="font-[var(--font-display)] text-xl font-bold tracking-tight text-white sm:text-2xl">
                      {PARTY_META.title}
                    </h1>
                    <span className="hidden rounded-md border border-red-400/30 bg-red-500/15 px-2 py-0.5 text-[11px] font-bold tracking-wide text-red-300 uppercase sm:inline-block">
                      {PARTY_META.formatNote}
                    </span>
                  </div>
                  <p className="text-xs text-slate-400 sm:text-sm">{PARTY_META.subtitle}</p>
                </div>
              </div>

              {/* Global Host Mode Control */}
              <div className="flex items-center gap-2">
                <button
                  id="global-host-mode-toggle"
                  type="button"
                  onClick={() => setHostMode((prev) => !prev)}
                  aria-pressed={hostMode}
                  className={`inline-flex items-center gap-2 rounded-xl border px-3.5 py-2 text-xs font-bold transition sm:text-sm ${
                    hostMode
                      ? 'border-amber-400 bg-amber-500 text-slate-950 shadow-md shadow-amber-500/20'
                      : 'border-white/15 bg-slate-800/90 text-slate-200 hover:border-amber-400/40 hover:text-white'
                  }`}
                  title="Toggle Host Mode to reveal or hide all answers at once"
                >
                  {hostMode ? (
                    <>
                      <Eye className="h-4 w-4" />
                      <span>Host Mode: ON</span>
                    </>
                  ) : (
                    <>
                      <EyeOff className="h-4 w-4 text-amber-400" />
                      <span>Host Mode: OFF (TV Safe)</span>
                    </>
                  )}
                </button>
              </div>
            </div>

            {/* 5 Main Navigation Tabs */}
            <nav
              aria-label="Game Rounds Navigation"
              className="no-scrollbar -mx-1 mt-3 flex items-center gap-1.5 overflow-x-auto px-1 pb-0.5"
            >
              {NAV_TABS.map((tab) => {
                const isActive = activeTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    id={`nav-tab-${tab.id}`}
                    type="button"
                    onClick={() => {
                      setActiveTab(tab.id);
                      window.scrollTo({ top: 0, behavior: 'smooth' });
                    }}
                    aria-current={isActive ? 'page' : undefined}
                    className={`shrink-0 rounded-xl px-3.5 py-2 text-xs font-bold transition sm:px-4 sm:text-sm ${
                      isActive
                        ? 'bg-red-500 text-white shadow-md shadow-red-500/25'
                        : 'bg-slate-900/70 text-slate-300 hover:bg-slate-800 hover:text-white'
                    }`}
                  >
                    <span className="hidden lg:inline">{tab.label}</span>
                    <span className="lg:hidden">{tab.shortLabel}</span>
                  </button>
                );
              })}
            </nav>
          </div>
        </div>

        {/* Persistent / Collapsible Live Team Scoreboard */}
        <Scoreboard />
      </header>

      {/* Host Mode Caution Banner when active */}
      {hostMode && (
        <div className="border-b border-amber-400/30 bg-amber-500/15 px-4 py-2 text-center text-xs font-bold text-amber-200 sm:text-sm">
          Host Mode is ON — all answers are currently visible on this screen. Turn OFF before casting to the living room TV!
        </div>
      )}

      {/* Main Tab Content */}
      <main className="mx-auto w-full max-w-7xl flex-1 px-4 py-7 sm:px-6 sm:py-9 lg:px-8">
        {/* ================================================================
            TAB 1: ROUND 1 — 2026 WRAPPED
            ================================================================ */}
        {activeTab === 'round-1' && (
          <section id="panel-round-1" aria-label="Round 1: 2026 Wrapped">
            <RoundHeader
              badge="Trivia Round 1"
              title={ROUND_1_DATA.title}
              pointsLabel={ROUND_1_DATA.pointsLabel}
              description={ROUND_1_DATA.description}
              revealedCount={countRevealedForPrefix('r1-')}
              onHideRound={() => clearRevealedForPrefix('r1-')}
              hostMode={hostMode}
            />

            <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
              {ROUND_1_DATA.questions.map((q) => {
                const shown = isAnswerShown(q.id);
                const catStyle =
                  CATEGORY_STYLES[q.category] ||
                  'bg-slate-700/40 text-slate-200 border-white/15';

                return (
                  <article
                    key={q.id}
                    id={`card-${q.id}`}
                    className="festive-surface festive-surface-hover flex flex-col justify-between rounded-2xl p-5 sm:p-6"
                  >
                    <div>
                      <div className="flex items-center justify-between gap-2">
                        <div className="flex items-center gap-2.5">
                          <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-amber-500/20 font-mono text-sm font-bold text-amber-300">
                            #{q.number}
                          </span>
                          <span
                            className={`rounded-full border px-3 py-0.5 text-xs font-bold tracking-wide ${catStyle}`}
                          >
                            {q.category}
                          </span>
                        </div>

                        <div className="flex items-center gap-2">
                          <span className="font-mono text-xs font-semibold text-slate-400">
                            1 pt
                          </span>
                          <button
                            type="button"
                            onClick={() =>
                              setSpotlightItem({
                                id: q.id,
                                eyebrow: `Round 1 · Question #${q.number} · ${q.category}`,
                                prompt: q.prompt,
                                answer: q.answer,
                              })
                            }
                            className="rounded-lg p-1.5 text-slate-400 transition hover:bg-white/10 hover:text-white"
                            title="Expand fullscreen for TV"
                            aria-label={`Expand Question ${q.number} fullscreen`}
                          >
                            <Maximize2 className="h-4 w-4" />
                          </button>
                        </div>
                      </div>

                      <p className="mt-4 text-lg font-semibold leading-snug text-white sm:text-xl md:text-2xl">
                        {q.prompt}
                      </p>
                    </div>

                    <div className="mt-6">
                      <AnswerBox
                        id={q.id}
                        isVisible={shown}
                        hostMode={hostMode}
                        answer={q.answer}
                        onToggle={() => toggleReveal(q.id)}
                      />
                    </div>
                  </article>
                );
              })}
            </div>

            <NextMiniGameBanner
              text={ROUND_1_DATA.nextMiniGameHint}
              onJumpToMiniGames={() => jumpToMiniGameTimer('candy-cane-90s')}
            />
          </section>
        )}

        {/* ================================================================
            TAB 2: ROUND 2 — NAME THAT TUNE
            ================================================================ */}
        {activeTab === 'round-2' && (
          <section id="panel-round-2" aria-label="Round 2: Name That Tune">
            <RoundHeader
              badge="Audio Round 2"
              title={ROUND_2_DATA.title}
              pointsLabel={ROUND_2_DATA.pointsLabel}
              description={ROUND_2_DATA.description}
              revealedCount={countRevealedForPrefix('r2-')}
              onHideRound={() => clearRevealedForPrefix('r2-')}
              hostMode={hostMode}
            />

            <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
              {ROUND_2_DATA.tracks.map((track) => {
                const shown = isAnswerShown(track.id);

                return (
                  <article
                    key={track.id}
                    id={`card-${track.id}`}
                    className="festive-surface festive-surface-hover flex flex-col justify-between rounded-2xl p-5 sm:p-6"
                  >
                    <div>
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <div className="flex items-center gap-2.5">
                          <span className="inline-flex items-center gap-1.5 rounded-lg bg-red-500/20 px-2.5 py-1 font-mono text-sm font-bold text-red-300">
                            <Music className="h-3.5 w-3.5" />
                            Track #{track.number}
                          </span>
                          <span className="rounded-full border border-amber-400/25 bg-amber-500/15 px-3 py-0.5 text-xs font-bold text-amber-200">
                            {track.vibe}
                          </span>
                        </div>

                        <span className="font-mono text-xs font-semibold text-slate-400">
                          1 pt Title + 1 pt Artist
                        </span>
                      </div>

                      {/* Mystery Vinyl Bar + Direct Spotify Launcher */}
                      <div className="mt-4 flex flex-col justify-between gap-3 rounded-xl border border-white/8 bg-slate-950/65 p-4 sm:flex-row sm:items-center">
                        <div>
                          <p className="text-base font-bold text-white sm:text-lg">
                            Mystery Track #{track.number}
                          </p>
                          <p className="text-xs text-slate-400 sm:text-sm">
                            Cue the intro snippet, then reveal Title &amp; Artist below
                          </p>
                        </div>

                        <a
                          id={`spotify-link-${track.id}`}
                          href={track.spotifyUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex shrink-0 items-center justify-center gap-2 rounded-xl bg-emerald-500 px-4 py-2.5 text-xs font-extrabold text-slate-950 transition hover:bg-emerald-400 sm:text-sm"
                        >
                          <span>Open in Spotify</span>
                          <ExternalLink className="h-4 w-4" />
                        </a>
                      </div>
                    </div>

                    <div className="mt-4">
                      <AnswerBox
                        id={track.id}
                        isVisible={shown}
                        hostMode={hostMode}
                        answer={`“${track.title}” — ${track.artist}`}
                        subtext={track.note ? `From: ${track.note}` : null}
                        revealLabel="Reveal Song & Artist"
                        onToggle={() => toggleReveal(track.id)}
                      />
                    </div>
                  </article>
                );
              })}
            </div>

            <NextMiniGameBanner
              text={ROUND_2_DATA.nextMiniGameHint}
              onJumpToMiniGames={() => jumpToMiniGameTimer('blind-count-10s')}
            />
          </section>
        )}

        {/* ================================================================
            TAB 3: ROUND 3 — GROUP POLL ("WHO IN THE ROOM?")
            ================================================================ */}
        {activeTab === 'round-3' && (
          <section id="panel-round-3" aria-label="Round 3: Group Poll">
            <RoundHeader
              badge="Majority Rules Poll"
              title={ROUND_3_DATA.title}
              pointsLabel={ROUND_3_DATA.pointsLabel}
              description={ROUND_3_DATA.description}
              revealedCount={0}
              hostMode={hostMode}
            />

            {/* 9 Confirmed Players Roster Bar */}
            <div className="festive-surface mb-7 rounded-2xl p-4 sm:p-5">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2 text-xs font-bold tracking-wider text-amber-400 uppercase">
                  <Users className="h-4 w-4" />
                  <span>Confirmed Room Roster (9 Players) — Tap a Player to Quick-Tag</span>
                </div>

                {Object.values(pollWinners).some((arr) => arr?.length > 0) && (
                  <button
                    id="clear-poll-winners-btn"
                    type="button"
                    onClick={() => setPollWinners({})}
                    className="text-xs font-semibold text-slate-400 underline decoration-slate-600 underline-offset-4 transition hover:text-red-300"
                  >
                    Clear All Winner Tags
                  </button>
                )}
              </div>

              <div className="mt-3 flex flex-wrap gap-2">
                {PLAYERS.map((player) => {
                  const isSelected = selectedPlayerChip === player;
                  const wins = playerWinCounts[player] || 0;
                  return (
                    <button
                      key={player}
                      id={`player-chip-${player.toLowerCase()}`}
                      type="button"
                      onClick={() =>
                        setSelectedPlayerChip((prev) => (prev === player ? null : player))
                      }
                      aria-pressed={isSelected}
                      className={`inline-flex items-center gap-2 rounded-full border px-4 py-2 text-sm font-bold transition sm:text-base ${
                        isSelected
                          ? 'border-amber-400 bg-amber-500 text-slate-950 shadow-md shadow-amber-500/20'
                          : 'border-white/15 bg-slate-900/85 text-white hover:border-amber-400/50 hover:text-amber-200'
                      }`}
                    >
                      <span>{player}</span>
                      {wins > 0 && (
                        <span
                          className={`inline-flex items-center gap-1 rounded-full px-2 py-0.5 font-mono text-xs font-extrabold ${
                            isSelected
                              ? 'bg-slate-950/20 text-slate-950'
                              : 'bg-amber-500/20 text-amber-300'
                          }`}
                        >
                          <Crown className="h-3 w-3" />
                          {wins}
                        </span>
                      )}
                    </button>
                  );
                })}
              </div>

              {selectedPlayerChip && (
                <p className="mt-2.5 text-xs font-medium text-amber-200/90">
                  Quick-Tag active for <span className="font-bold">{selectedPlayerChip}</span> —
                  click &ldquo;Tag {selectedPlayerChip}&rdquo; on any prompt card below, or pick any
                  name per card.
                </p>
              )}
            </div>

            {/* 8 Large TV-Friendly Group Poll Prompt Cards */}
            <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
              {ROUND_3_DATA.prompts.map((item) => {
                const winners = pollWinners[item.id] || [];
                const isPickerOpen = openPickerPromptId === item.id;

                return (
                  <article
                    key={item.id}
                    id={`card-${item.id}`}
                    className="festive-surface festive-surface-hover flex flex-col justify-between rounded-2xl p-5 sm:p-6"
                  >
                    <div>
                      <div className="flex items-center justify-between gap-2">
                        <span className="inline-flex items-center gap-1.5 rounded-lg bg-amber-500/20 px-3 py-1 font-mono text-xs font-bold text-amber-300 sm:text-sm">
                          Poll #{item.number}
                        </span>
                        <div className="flex items-center gap-2">
                          <span className="font-mono text-xs font-semibold text-slate-400">
                            2 pts majority match
                          </span>
                          <button
                            type="button"
                            onClick={() =>
                              setSpotlightItem({
                                id: item.id,
                                eyebrow: `Round 3 · Group Poll #${item.number}`,
                                prompt: item.prompt,
                                answer:
                                  winners.length > 0
                                    ? `Room Majority: ${winners.join(' & ')}`
                                    : 'Vote on 3 - 2 - 1!',
                                isPoll: true,
                              })
                            }
                            className="rounded-lg p-1.5 text-slate-400 transition hover:bg-white/10 hover:text-white"
                            title="Expand fullscreen for TV"
                            aria-label={`Expand Poll ${item.number} fullscreen`}
                          >
                            <Maximize2 className="h-4 w-4" />
                          </button>
                        </div>
                      </div>

                      <p className="mt-4 text-xl font-bold leading-snug text-white sm:text-2xl">
                        {item.prompt}
                      </p>
                    </div>

                    {/* Winner Tagging Footer */}
                    <div className="mt-6 border-t border-white/10 pt-4">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <div className="flex flex-wrap items-center gap-1.5">
                          {winners.length > 0 ? (
                            winners.map((winner) => (
                              <button
                                key={winner}
                                type="button"
                                onClick={() => togglePollWinner(item.id, winner)}
                                className="inline-flex items-center gap-1.5 rounded-full border border-amber-400/50 bg-amber-500/20 px-3 py-1 text-xs font-extrabold text-amber-200 transition hover:bg-red-500/25 hover:text-red-200 sm:text-sm"
                                title="Click to remove winner tag"
                              >
                                <Crown className="h-3.5 w-3.5 text-amber-400" />
                                <span>{winner}</span>
                                <X className="h-3 w-3 opacity-70" />
                              </button>
                            ))
                          ) : (
                            <span className="text-xs font-medium text-slate-400">
                              No majority winner marked yet
                            </span>
                          )}
                        </div>

                        <div className="flex items-center gap-2">
                          {selectedPlayerChip && !winners.includes(selectedPlayerChip) && (
                            <button
                              type="button"
                              onClick={() => togglePollWinner(item.id, selectedPlayerChip)}
                              className="inline-flex items-center gap-1 rounded-lg bg-amber-500 px-3 py-1.5 text-xs font-extrabold text-slate-950 transition hover:bg-amber-400"
                            >
                              <CheckCircle2 className="h-3.5 w-3.5" />
                              <span>Tag {selectedPlayerChip}</span>
                            </button>
                          )}

                          <button
                            id={`mark-winner-toggle-${item.id}`}
                            type="button"
                            onClick={() =>
                              setOpenPickerPromptId((prev) =>
                                prev === item.id ? null : item.id
                              )
                            }
                            className="rounded-lg border border-white/15 bg-slate-900/90 px-3 py-1.5 text-xs font-bold text-slate-200 transition hover:border-amber-400/40 hover:text-white"
                          >
                            {isPickerOpen ? 'Done' : 'Mark Winner'}
                          </button>
                        </div>
                      </div>

                      {isPickerOpen && (
                        <div className="animate-reveal mt-3 flex flex-wrap gap-1.5 rounded-xl border border-white/10 bg-slate-950/80 p-3">
                          {PLAYERS.map((player) => {
                            const active = winners.includes(player);
                            return (
                              <button
                                key={player}
                                type="button"
                                onClick={() => togglePollWinner(item.id, player)}
                                className={`rounded-full px-3 py-1 text-xs font-bold transition ${
                                  active
                                    ? 'bg-amber-500 text-slate-950'
                                    : 'border border-white/12 bg-slate-900 text-slate-300 hover:border-amber-400/40 hover:text-white'
                                }`}
                              >
                                {player}
                              </button>
                            );
                          })}
                        </div>
                      )}
                    </div>
                  </article>
                );
              })}
            </div>

            <NextMiniGameBanner
              text={ROUND_3_DATA.nextMiniGameHint}
              onJumpToMiniGames={() => jumpToMiniGameTimer(null)}
            />
          </section>
        )}

        {/* ================================================================
            TAB 4: ROUND 4 — VISUAL & PUZZLE FINALE
            ================================================================ */}
        {activeTab === 'round-4' && (
          <section id="panel-round-4" aria-label="Round 4: Visual Finale">
            <RoundHeader
              badge="Visual Finale · 3 Stages"
              title={ROUND_4_DATA.title}
              pointsLabel={ROUND_4_DATA.pointsLabel}
              description={ROUND_4_DATA.description}
              revealedCount={countRevealedForPrefix('r4-')}
              onHideRound={() => clearRevealedForPrefix('r4-')}
              hostMode={hostMode}
            />

            {/* Quick Sub-Section Jump Bar */}
            <div className="mb-8 flex flex-wrap gap-2">
              <a
                href="#part-a-emojis"
                className="inline-flex items-center gap-2 rounded-xl border border-white/12 bg-slate-900/80 px-3.5 py-2 text-xs font-bold text-slate-200 transition hover:border-amber-400/40 hover:text-white sm:text-sm"
              >
                <Film className="h-4 w-4 text-amber-400" />
                <span>Part A: Emoji Movie Decoder</span>
              </a>
              <a
                href="#part-b-flags"
                className="inline-flex items-center gap-2 rounded-xl border border-white/12 bg-slate-900/80 px-3.5 py-2 text-xs font-bold text-slate-200 transition hover:border-amber-400/40 hover:text-white sm:text-sm"
              >
                <Flag className="h-4 w-4 text-red-400" />
                <span>Part B: The Flag Game</span>
              </a>
              <a
                href="#part-c-europe"
                className="inline-flex items-center gap-2 rounded-xl border border-white/12 bg-slate-900/80 px-3.5 py-2 text-xs font-bold text-slate-200 transition hover:border-amber-400/40 hover:text-white sm:text-sm"
              >
                <Globe className="h-4 w-4 text-emerald-400" />
                <span>Part C: Where in Europe?</span>
              </a>
            </div>

            {/* PART A: EMOJI MOVIE DECODER */}
            <div id="part-a-emojis" className="scroll-mt-44">
              <div className="mb-4 flex items-center justify-between">
                <div>
                  <h3 className="font-[var(--font-display)] text-xl font-bold text-white sm:text-2xl">
                    Part A: Emoji Movie Decoder
                  </h3>
                  <p className="text-sm text-slate-400">
                    Name the film from the 4-emoji sequence · 2 pts each
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                {ROUND_4_DATA.emojiMovies.map((item) => {
                  const shown = isAnswerShown(item.id);
                  return (
                    <article
                      key={item.id}
                      id={`card-${item.id}`}
                      className="festive-surface festive-surface-hover flex flex-col justify-between rounded-2xl p-5 sm:p-6"
                    >
                      <div>
                        <div className="flex items-center justify-between">
                          <span className="rounded-lg bg-amber-500/20 px-2.5 py-1 font-mono text-xs font-bold text-amber-300">
                            Movie #{item.number}
                          </span>
                          <div className="flex items-center gap-2">
                            <span className="font-mono text-xs font-semibold text-slate-400">
                              2 pts
                            </span>
                            <button
                              type="button"
                              onClick={() =>
                                setSpotlightItem({
                                  id: item.id,
                                  eyebrow: `Part A · Emoji Movie #${item.number}`,
                                  emojis: item.emojis,
                                  answer: item.answer,
                                })
                              }
                              className="rounded-lg p-1.5 text-slate-400 transition hover:bg-white/10 hover:text-white"
                              title="Expand fullscreen for TV"
                              aria-label={`Expand Emoji Movie ${item.number} fullscreen`}
                            >
                              <Maximize2 className="h-4 w-4" />
                            </button>
                          </div>
                        </div>

                        <div className="my-5 flex items-center justify-center rounded-2xl border border-white/8 bg-slate-950/75 px-4 py-8 text-center">
                          <span
                            role="img"
                            aria-label={`Emoji Movie Clue ${item.number}`}
                            className="text-5xl leading-relaxed tracking-widest select-none sm:text-6xl"
                          >
                            {item.emojis}
                          </span>
                        </div>
                      </div>

                      <AnswerBox
                        id={item.id}
                        isVisible={shown}
                        hostMode={hostMode}
                        answer={item.answer}
                        revealLabel="Reveal Movie"
                        onToggle={() => toggleReveal(item.id)}
                      />
                    </article>
                  );
                })}
              </div>
            </div>

            {/* PART B: THE FLAG GAME */}
            <div id="part-b-flags" className="mt-12 scroll-mt-44">
              <div className="mb-4">
                <h3 className="font-[var(--font-display)] text-xl font-bold text-white sm:text-2xl">
                  Part B: The Flag Game
                </h3>
                <p className="text-sm text-slate-400">
                  Identify the sovereign nation from its flag · 2 pts each
                </p>
              </div>

              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                {ROUND_4_DATA.flags.map((item) => {
                  const shown = isAnswerShown(item.id);
                  return (
                    <article
                      key={item.id}
                      id={`card-${item.id}`}
                      className="festive-surface festive-surface-hover flex flex-col justify-between rounded-2xl p-5 sm:p-6"
                    >
                      <div>
                        <div className="flex items-center justify-between">
                          <span className="rounded-lg bg-red-500/20 px-2.5 py-1 font-mono text-xs font-bold text-red-300">
                            Flag #{item.number}
                          </span>
                          <div className="flex items-center gap-2">
                            <span className="font-mono text-xs font-semibold text-slate-400">
                              2 pts
                            </span>
                            <button
                              type="button"
                              onClick={() =>
                                setSpotlightItem({
                                  id: item.id,
                                  eyebrow: `Part B · Mystery Flag #${item.number}`,
                                  imageUrl: item.flagUrl,
                                  isFlag: true,
                                  answer: item.answer,
                                })
                              }
                              className="rounded-lg p-1.5 text-slate-400 transition hover:bg-white/10 hover:text-white"
                              title="Expand fullscreen for TV"
                              aria-label={`Expand Flag ${item.number} fullscreen`}
                            >
                              <Maximize2 className="h-4 w-4" />
                            </button>
                          </div>
                        </div>

                        <div
                          onClick={() =>
                            setSpotlightItem({
                              id: item.id,
                              eyebrow: `Part B · Mystery Flag #${item.number}`,
                              imageUrl: item.flagUrl,
                              isFlag: true,
                              answer: item.answer,
                            })
                          }
                          role="button"
                          tabIndex={0}
                          onKeyDown={(e) => {
                            if (e.key === 'Enter') {
                              setSpotlightItem({
                                id: item.id,
                                eyebrow: `Part B · Mystery Flag #${item.number}`,
                                imageUrl: item.flagUrl,
                                isFlag: true,
                                answer: item.answer,
                              });
                            }
                          }}
                          className="my-5 flex h-52 items-center justify-center rounded-2xl border border-white/8 bg-slate-950/75 p-5 sm:h-60"
                        >
                          <img
                            src={item.flagUrl}
                            alt={shown ? `Flag of ${item.answer}` : `Mystery Flag #${item.number}`}
                            loading="lazy"
                            draggable={false}
                            className="max-h-full max-w-full rounded-md object-contain shadow-lg shadow-black/50"
                          />
                        </div>
                      </div>

                      <AnswerBox
                        id={item.id}
                        isVisible={shown}
                        hostMode={hostMode}
                        answer={item.answer}
                        revealLabel="Reveal Country"
                        onToggle={() => toggleReveal(item.id)}
                      />
                    </article>
                  );
                })}
              </div>
            </div>

            {/* PART C: WHERE IN EUROPE IS THIS PHOTO? */}
            <div id="part-c-europe" className="mt-12 scroll-mt-44">
              <div className="mb-4">
                <h3 className="font-[var(--font-display)] text-xl font-bold text-white sm:text-2xl">
                  Part C: Where in Europe Is This Photo?
                </h3>
                <p className="text-sm text-slate-400">
                  Name both the iconic destination and country · 2 pts each (tap any photo to zoom on TV)
                </p>
              </div>

              <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                {ROUND_4_DATA.landmarks.map((item) => {
                  const shown = isAnswerShown(item.id);
                  return (
                    <article
                      key={item.id}
                      id={`card-${item.id}`}
                      className="festive-surface festive-surface-hover flex flex-col justify-between rounded-2xl p-5 sm:p-6"
                    >
                      <div>
                        <div className="flex items-center justify-between">
                          <span className="rounded-lg bg-emerald-500/20 px-2.5 py-1 font-mono text-xs font-bold text-emerald-300">
                            Europe Photo #{item.number}
                          </span>
                          <div className="flex items-center gap-2">
                            <span className="font-mono text-xs font-semibold text-slate-400">
                              2 pts
                            </span>
                            <button
                              type="button"
                              onClick={() =>
                                setSpotlightItem({
                                  id: item.id,
                                  eyebrow: `Part C · Where in Europe? #${item.number}`,
                                  imageUrl: item.imageUrl,
                                  answer: item.answer,
                                })
                              }
                              className="rounded-lg p-1.5 text-slate-400 transition hover:bg-white/10 hover:text-white"
                              title="Expand photo fullscreen for TV"
                              aria-label={`Expand Europe Photo ${item.number} fullscreen`}
                            >
                              <Maximize2 className="h-4 w-4" />
                            </button>
                          </div>
                        </div>

                        <div
                          onClick={() =>
                            setSpotlightItem({
                              id: item.id,
                              eyebrow: `Part C · Where in Europe? #${item.number}`,
                              imageUrl: item.imageUrl,
                              answer: item.answer,
                            })
                          }
                          role="button"
                          tabIndex={0}
                          onKeyDown={(e) => {
                            if (e.key === 'Enter') {
                              setSpotlightItem({
                                id: item.id,
                                eyebrow: `Part C · Where in Europe? #${item.number}`,
                                imageUrl: item.imageUrl,
                                answer: item.answer,
                              });
                            }
                          }}
                          className="group relative my-4 aspect-video overflow-hidden rounded-2xl border border-white/10 bg-slate-950"
                        >
                          <img
                            src={item.imageUrl}
                            alt={
                              shown
                                ? item.answer
                                : `Mystery European Landmark Photo #${item.number}`
                            }
                            loading="lazy"
                            draggable={false}
                            className="h-full w-full object-cover transition duration-300 group-hover:scale-[1.02]"
                          />
                          <span className="pointer-events-none absolute right-3 bottom-3 inline-flex items-center gap-1.5 rounded-lg bg-slate-950/80 px-2.5 py-1 text-xs font-semibold text-slate-200 backdrop-blur-sm">
                            <Maximize2 className="h-3.5 w-3.5 text-amber-400" />
                            TV Zoom
                          </span>
                        </div>
                      </div>

                      <AnswerBox
                        id={item.id}
                        isVisible={shown}
                        hostMode={hostMode}
                        answer={item.answer}
                        revealLabel="Reveal Location"
                        onToggle={() => toggleReveal(item.id)}
                      />
                    </article>
                  );
                })}
              </div>
            </div>

            <NextMiniGameBanner
              text={ROUND_4_DATA.nextMiniGameHint}
              onJumpToMiniGames={() => jumpToMiniGameTimer('gingerbread-20m')}
            />
          </section>
        )}

        {/* ================================================================
            TAB 5: MINI-GAMES & GRAND FINALE
            ================================================================ */}
        {activeTab === 'mini-games' && (
          <section id="panel-mini-games" aria-label="Mini-Games and Finale">
            <RoundHeader
              badge="Physical Challenges & Grand Finale"
              title={MINI_GAMES_DATA.title}
              pointsLabel="Between-Round Showdowns + 10-pt Finale"
              description={MINI_GAMES_DATA.subtitle}
              revealedCount={0}
              hostMode={hostMode}
            />

            {/* Interactive Countdown / Stopwatch Timer Widget */}
            <TimerWidget
              key={
                timerPresetRequest
                  ? `${timerPresetRequest.presetId}-${timerPresetRequest.ts}`
                  : 'default'
              }
              initialPresetId={timerPresetRequest?.presetId}
            />

            {/* Mini-Game Rule Cards */}
            <div className="mt-8 grid grid-cols-1 gap-6">
              {MINI_GAMES_DATA.games.map((game) => (
                <article
                  key={game.id}
                  id={`card-${game.id}`}
                  className={`rounded-2xl p-6 sm:p-7 ${
                    game.isFinale
                      ? 'border border-amber-400/35 bg-gradient-to-b from-amber-500/12 via-slate-900/95 to-slate-950 shadow-2xl shadow-black/50'
                      : 'festive-surface'
                  }`}
                >
                  <div className="flex flex-wrap items-start justify-between gap-3 border-b border-white/10 pb-4">
                    <div>
                      <div className="flex flex-wrap items-center gap-2">
                        <span
                          className={`rounded-full px-3 py-1 text-xs font-extrabold tracking-wide uppercase ${
                            game.isFinale
                              ? 'bg-amber-500 text-slate-950'
                              : 'border border-red-400/30 bg-red-500/15 text-red-300'
                          }`}
                        >
                          {game.whenBadge}
                        </span>
                        {game.isFinale && (
                          <span className="inline-flex items-center gap-1 rounded-full border border-amber-400/30 bg-amber-500/15 px-3 py-1 text-xs font-bold text-amber-300">
                            <Award className="h-3.5 w-3.5" />
                            10 Points Max
                          </span>
                        )}
                      </div>
                      <h3 className="mt-2.5 font-[var(--font-display)] text-2xl font-bold text-white sm:text-3xl">
                        {game.title}
                      </h3>
                    </div>

                    {game.timerPresetId && (
                      <div className="flex flex-wrap gap-2">
                        <button
                          type="button"
                          onClick={() => {
                            setTimerPresetRequest({
                              presetId: game.timerPresetId,
                              ts: Date.now(),
                            });
                            document
                              .getElementById('mini-game-timer-widget')
                              ?.scrollIntoView({ behavior: 'smooth', block: 'center' });
                          }}
                          className="inline-flex items-center gap-1.5 rounded-xl border border-amber-400/35 bg-amber-500/15 px-3.5 py-2 text-xs font-bold text-amber-200 transition hover:bg-amber-500 hover:text-slate-950 sm:text-sm"
                        >
                          <Timer className="h-4 w-4" />
                          <span>Load Preset in Timer ↑</span>
                        </button>

                        {game.isFinale && (
                          <button
                            type="button"
                            onClick={() => {
                              setTimerPresetRequest({
                                presetId: 'auction-pitch-30s',
                                ts: Date.now(),
                              });
                              document
                                .getElementById('mini-game-timer-widget')
                                ?.scrollIntoView({ behavior: 'smooth', block: 'center' });
                            }}
                            className="inline-flex items-center gap-1.5 rounded-xl border border-white/15 bg-slate-800/90 px-3.5 py-2 text-xs font-bold text-slate-200 transition hover:bg-slate-700 hover:text-white sm:text-sm"
                          >
                            <Timer className="h-4 w-4 text-amber-400" />
                            <span>30s Pitch Timer ↑</span>
                          </button>
                        )}
                      </div>
                    )}
                  </div>

                  {/* Structured Setup / How to Play / Scoring Grid */}
                  <div className="mt-5 grid grid-cols-1 gap-4 lg:grid-cols-3">
                    <div className="rounded-xl border border-white/8 bg-slate-950/60 p-4">
                      <span className="text-xs font-extrabold tracking-wider text-amber-400 uppercase">
                        Setup
                      </span>
                      <p className="mt-1.5 text-sm leading-relaxed text-slate-200 sm:text-base">
                        {game.setup}
                      </p>
                    </div>

                    <div className="rounded-xl border border-white/8 bg-slate-950/60 p-4 lg:col-span-2">
                      <span className="text-xs font-extrabold tracking-wider text-emerald-400 uppercase">
                        How to Play
                      </span>
                      <p className="mt-1.5 whitespace-pre-line text-sm leading-relaxed text-slate-100 sm:text-base">
                        {game.howToPlay}
                      </p>
                    </div>
                  </div>

                  {/* Scoring Breakdown */}
                  <div className="mt-4 rounded-xl border border-amber-400/20 bg-amber-500/8 p-4">
                    <span className="text-xs font-extrabold tracking-wider text-amber-300 uppercase">
                      Scoring
                    </span>
                    <p className="mt-1 text-base font-bold text-white sm:text-lg">{game.scoring}</p>

                    {game.rubric && (
                      <div className="mt-3.5 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
                        {game.rubric.map((criterion) => (
                          <div
                            key={criterion.label}
                            className="rounded-xl border border-white/10 bg-slate-950/80 p-3.5"
                          >
                            <div className="flex items-baseline justify-between gap-2">
                              <span className="text-sm font-bold text-white">
                                {criterion.label}
                              </span>
                              <span className="shrink-0 font-mono text-sm font-extrabold text-amber-400">
                                {criterion.points}
                              </span>
                            </div>
                            <p className="mt-1 text-xs leading-relaxed text-slate-400">
                              {criterion.detail}
                            </p>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                </article>
              ))}
            </div>
          </section>
        )}
      </main>

      {/* Subtle Footer */}
      <footer className="border-t border-white/8 bg-slate-950/60 py-5 text-center text-xs text-slate-400">
        <p>
          Friendsmas 2026 Trivia &amp; Mini-Games · Scores &amp; Poll Winners auto-saved locally on
          this device
        </p>
      </footer>

      {/* ====================================================================
          TV SPOTLIGHT FULLSCREEN MODAL (Questions, Polls, Flags, Landmarks)
          ==================================================================== */}
      {spotlightItem && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="TV Fullscreen Spotlight"
          onClick={() => setSpotlightItem(null)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/92 p-4 backdrop-blur-md sm:p-8"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="festive-surface relative max-h-[92vh] w-full max-w-5xl overflow-y-auto rounded-3xl p-6 sm:p-10"
          >
            <div className="flex items-center justify-between gap-4">
              <span className="text-xs font-extrabold tracking-wider text-amber-400 uppercase sm:text-sm">
                {spotlightItem.eyebrow}
              </span>
              <button
                id="close-tv-spotlight-btn"
                type="button"
                onClick={() => setSpotlightItem(null)}
                className="inline-flex items-center gap-1.5 rounded-xl border border-white/15 bg-slate-900 px-3 py-1.5 text-xs font-bold text-slate-200 transition hover:bg-slate-800 hover:text-white"
              >
                <X className="h-4 w-4" />
                <span>Close (Esc)</span>
              </button>
            </div>

            {spotlightItem.prompt && (
              <p className="my-8 text-2xl font-extrabold leading-snug text-white sm:text-4xl md:text-5xl">
                {spotlightItem.prompt}
              </p>
            )}

            {spotlightItem.emojis && (
              <div className="my-8 rounded-2xl border border-white/10 bg-slate-950/80 py-12 text-center">
                <span className="text-6xl tracking-widest sm:text-8xl">{spotlightItem.emojis}</span>
              </div>
            )}

            {spotlightItem.imageUrl && (
              <div className="my-6 flex justify-center overflow-hidden rounded-2xl border border-white/10 bg-slate-950 p-2 sm:p-4">
                <img
                  src={spotlightItem.imageUrl}
                  alt={
                    isAnswerShown(spotlightItem.id)
                      ? spotlightItem.answer
                      : spotlightItem.eyebrow
                  }
                  className={
                    spotlightItem.isFlag
                      ? 'max-h-[52vh] w-auto rounded-lg object-contain'
                      : 'max-h-[58vh] w-full rounded-xl object-contain'
                  }
                />
              </div>
            )}

            {spotlightItem.isPoll ? (
              <div className="rounded-2xl border border-amber-400/35 bg-amber-500/12 px-5 py-4 text-center">
                <p className="text-xl font-extrabold text-amber-200 sm:text-2xl">
                  {spotlightItem.answer}
                </p>
              </div>
            ) : (
              <AnswerBox
                id={`spotlight-${spotlightItem.id}`}
                isVisible={isAnswerShown(spotlightItem.id)}
                hostMode={hostMode}
                answer={spotlightItem.answer}
                onToggle={() => toggleReveal(spotlightItem.id)}
              />
            )}
          </div>
        </div>
      )}
    </div>
  );
}
