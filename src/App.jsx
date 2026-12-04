import { useEffect, useState } from 'react';
import { Award, Disc3, Eye, EyeOff, Sparkles, Timer } from 'lucide-react';
import Scoreboard from './components/Scoreboard';
import TimerWidget from './components/TimerWidget';
import WrappedExperience from './components/WrappedExperience';
import { MINI_GAMES_DATA, NAV_TABS, PARTY_META } from './data/gameData';

const ACTIVE_TAB_KEY = 'friendsmas_2026_active_tab_v2';

function SectionHeader({ badge, title, pointsLabel, description }) {
  return (
    <div className="mb-6 flex flex-col justify-between gap-4 border-b border-white/10 pb-5 sm:flex-row sm:items-end">
      <div>
        <div className="inline-flex items-center gap-2 text-xs font-bold tracking-wider text-amber-400 uppercase">
          <Sparkles className="h-3.5 w-3.5" />
          <span>{badge}</span>
          <span className="text-slate-500">·</span>
          <span className="text-[#1ed760]">{pointsLabel}</span>
        </div>
        <h2 className="mt-1.5 font-[var(--font-display)] text-2xl font-bold tracking-tight text-white sm:text-4xl">
          {title}
        </h2>
        <p className="mt-1.5 max-w-3xl text-sm leading-relaxed text-slate-300 sm:text-base">
          {description}
        </p>
      </div>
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
  const [timerPresetRequest, setTimerPresetRequest] = useState(null);

  useEffect(() => {
    try {
      localStorage.setItem(ACTIVE_TAB_KEY, activeTab);
    } catch {
      // Ignore storage errors
    }
  }, [activeTab]);

  const jumpToMiniGames = (presetId = null) => {
    setActiveTab('mini-games');
    if (presetId) {
      setTimerPresetRequest({ presetId, ts: Date.now() });
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen flex flex-col">
      {/* Sticky Top Header + 2-Tab Navigation + Persistent/Collapsible Live Scoreboard */}
      <header className="sticky top-0 z-40 shadow-xl shadow-slate-950/60">
        <div className="border-b border-white/10 bg-[#090e1a]/95 backdrop-blur-md">
          <div className="mx-auto max-w-7xl px-4 pt-3 pb-2.5 sm:px-6 lg:px-8">
            {/* Brand Row + Host Reveal Toggle */}
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[#1ed760]/40 bg-[#1ed760]/15 text-[#1ed760] shadow-inner">
                  <Disc3 className="h-5 w-5" />
                </div>
                <div>
                  <div className="flex flex-wrap items-center gap-2">
                    <h1 className="font-[var(--font-display)] text-xl font-bold tracking-tight text-white sm:text-2xl">
                      {PARTY_META.title}
                    </h1>
                    <span className="hidden rounded-md border border-[#1ed760]/35 bg-[#1ed760]/12 px-2 py-0.5 text-[11px] font-bold tracking-wide text-[#1ed760] uppercase sm:inline-block">
                      {PARTY_META.formatNote}
                    </span>
                  </div>
                  <p className="text-xs text-slate-400 sm:text-sm">{PARTY_META.subtitle}</p>
                </div>
              </div>

              {/* Global TV Spoiler / Host Reveal Control */}
              <div className="flex items-center gap-2">
                <button
                  id="global-host-mode-toggle"
                  type="button"
                  onClick={() => setHostMode((prev) => !prev)}
                  aria-pressed={hostMode}
                  className={`inline-flex items-center gap-2 rounded-xl border px-3.5 py-2 text-xs font-bold transition sm:text-sm ${
                    hostMode
                      ? 'border-amber-400 bg-amber-500 text-slate-950 shadow-md shadow-amber-500/20'
                      : 'border-white/15 bg-slate-800/90 text-slate-200 hover:border-[#1ed760]/40 hover:text-white'
                  }`}
                  title="Toggle Host Mode to reveal or hide quiz spoilers at once"
                >
                  {hostMode ? (
                    <>
                      <Eye className="h-4 w-4" />
                      <span>Spoilers: REVEALED</span>
                    </>
                  ) : (
                    <>
                      <EyeOff className="h-4 w-4 text-[#1ed760]" />
                      <span>TV Safe Mode</span>
                    </>
                  )}
                </button>
              </div>
            </div>

            {/* 2 Main Navigation Tabs */}
            <nav
              aria-label="Friendsmas Experience Tabs"
              className="no-scrollbar -mx-1 mt-3 flex items-center gap-2 overflow-x-auto px-1 pb-0.5"
            >
              {NAV_TABS.map((tab) => {
                const isActive = activeTab === tab.id;
                const isWrapped = tab.id === 'wrapped';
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
                    className={`shrink-0 rounded-xl px-4 py-2 text-xs font-extrabold transition sm:px-5 sm:text-sm ${
                      isActive
                        ? isWrapped
                          ? 'bg-[#1ed760] text-slate-950 shadow-md shadow-[#1ed760]/20'
                          : 'bg-amber-500 text-slate-950 shadow-md shadow-amber-500/20'
                        : 'bg-slate-900/80 text-slate-300 hover:bg-slate-800 hover:text-white'
                    }`}
                  >
                    <span className="hidden sm:inline">{tab.label}</span>
                    <span className="sm:hidden">{tab.shortLabel}</span>
                  </button>
                );
              })}
            </nav>
          </div>
        </div>

        {/* Persistent / Collapsible Live Team Scoreboard */}
        <Scoreboard />
      </header>

      {/* Main Content Area */}
      <main className="mx-auto w-full max-w-7xl flex-1 px-4 py-7 sm:px-6 sm:py-9 lg:px-8">
        {/* ================================================================
            TAB 1: 2026 FRIENDS WRAPPED (SPOTIFY WRAPPED STYLE)
            ================================================================ */}
        {activeTab === 'wrapped' && (
          <section id="panel-wrapped" aria-label="2026 Friends Wrapped">
            <WrappedExperience
              hostMode={hostMode}
              onJumpToMiniGames={() => jumpToMiniGames('candy-cane-90s')}
            />
          </section>
        )}

        {/* ================================================================
            TAB 2: MINI-GAMES & GRAND FINALE
            ================================================================ */}
        {activeTab === 'mini-games' && (
          <section id="panel-mini-games" aria-label="Mini-Games and Finale">
            <SectionHeader
              badge="Physical Challenges & Grand Finale"
              title={MINI_GAMES_DATA.title}
              pointsLabel="4 Live Showdowns + 10-pt Finale"
              description={MINI_GAMES_DATA.subtitle}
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

            {/* 4 Mini-Game Rule Cards */}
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

                  {/* Structured Setup / How to Play Grid */}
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
                      <span className="text-xs font-extrabold tracking-wider text-[#1ed760] uppercase">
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
          Friendsmas 2026 · 2026 Friends Wrapped &amp; Mini-Games · Team Scores auto-saved locally
          on this device
        </p>
      </footer>
    </div>
  );
}
