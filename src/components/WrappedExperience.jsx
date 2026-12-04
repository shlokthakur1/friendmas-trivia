import { useCallback, useEffect, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Award,
  BarChart3,
  Calendar,
  Camera,
  Clock,
  Crown,
  Eye,
  EyeOff,
  Flame,
  Heart,
  Layers,
  Maximize2,
  MessageSquare,
  Minimize2,
  Moon,
  Pause,
  Play,
  Quote,
  Sparkles,
  Users,
  Volume2,
  VolumeX,
  X,
  Zap,
} from 'lucide-react';
import {
  BUSIEST_DAYS,
  FRIEND_PROFILES,
  FUN_FACTS_DEEP_CUTS,
  GROUP_IDENTITY_ERAS,
  HOURLY_ACTIVITY,
  MONTHLY_ACTIVITY,
  MULTIVERSE_CHATS,
  REACTION_BREAKDOWN,
  WEEKDAY_ACTIVITY,
  WHO_TYPED_IT_QUIZ,
  WRAPPED_HERO,
} from '../data/wrappedData';

const AURA_STYLES = {
  emerald: {
    badge: 'bg-[#1ed760]/18 text-[#1ed760] border-[#1ed760]/35',
    bar: 'bg-[#1ed760]',
    statText: 'text-[#1ed760]',
    stage: 'wrapped-stage-emerald',
  },
  amber: {
    badge: 'bg-amber-500/18 text-amber-300 border-amber-400/35',
    bar: 'bg-amber-400',
    statText: 'text-amber-300',
    stage: 'wrapped-stage-solar',
  },
  solar: {
    badge: 'bg-orange-500/18 text-orange-300 border-orange-400/35',
    bar: 'bg-orange-400',
    statText: 'text-orange-300',
    stage: 'wrapped-stage-solar',
  },
  crimson: {
    badge: 'bg-red-500/18 text-red-300 border-red-400/35',
    bar: 'bg-red-400',
    statText: 'text-red-300',
    stage: 'wrapped-stage-crimson',
  },
  teal: {
    badge: 'bg-teal-500/18 text-teal-300 border-teal-400/35',
    bar: 'bg-teal-400',
    statText: 'text-teal-300',
    stage: 'wrapped-stage-teal',
  },
  lime: {
    badge: 'bg-lime-500/18 text-lime-300 border-lime-400/35',
    bar: 'bg-lime-400',
    statText: 'text-lime-300',
    stage: 'wrapped-stage-lime',
  },
};

const STORY_SLIDES = [
  { id: 'intro', label: '01 · 2026 Wrapped', stage: 'wrapped-stage-emerald' },
  { id: 'eras', label: '02 · Name Evolution', stage: 'wrapped-stage-solar' },
  { id: 'seasons', label: '03 · Peak Season', stage: 'wrapped-stage-crimson' },
  { id: 'podium', label: '04 · Top Yappers', stage: 'wrapped-stage-emerald' },
  { id: 'clock', label: '05 · Night Owls', stage: 'wrapped-stage-teal' },
  { id: 'reactions', label: '06 · Glaze & Roasts', stage: 'wrapped-stage-solar' },
  { id: 'multiverse', label: '07 · 10 Side-Chats', stage: 'wrapped-stage-lime' },
  { id: 'superlatives-1', label: '08 · Personas Pt. 1', stage: 'wrapped-stage-emerald' },
  { id: 'superlatives-2', label: '09 · Personas Pt. 2', stage: 'wrapped-stage-crimson' },
  { id: 'who-typed-it', label: '10 · Who Typed It?', stage: 'wrapped-stage-solar' },
  { id: 'deep-cuts', label: '11 · Unhinged Lore', stage: 'wrapped-stage-teal' },
  { id: 'poster', label: '12 · Final Receipt', stage: 'wrapped-stage-emerald' },
];

const EXPLORER_SECTIONS = [
  { id: 'all', label: 'All Wrapped Highlights' },
  { id: 'friends', label: 'All 9 Friend Superlatives' },
  { id: 'quotes', label: 'Who Typed It? & Quote Vault' },
  { id: 'charts', label: 'Activity & Side-Chat Multiverse' },
  { id: 'facts', label: 'Deep-Cut Fun Facts' },
];

function playSlideSynth(slideIndex) {
  try {
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return;
    const ctx = new AudioCtx();
    const scale = [261.63, 293.66, 329.63, 392.0, 440.0, 523.25];
    const root = scale[slideIndex % scale.length];
    [root, root * 1.25].forEach((freq, idx) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, ctx.currentTime + idx * 0.05);
      gain.gain.setValueAtTime(0.001, ctx.currentTime + idx * 0.05);
      gain.gain.exponentialRampToValueAtTime(0.08, ctx.currentTime + idx * 0.05 + 0.03);
      gain.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + idx * 0.05 + 0.28);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(ctx.currentTime + idx * 0.05);
      osc.stop(ctx.currentTime + idx * 0.05 + 0.3);
    });
  } catch {
    // Ignore browser autoplay restrictions
  }
}

export default function WrappedExperience({ hostMode, onJumpToMiniGames }) {
  const [slideIndex, setSlideIndex] = useState(0);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [isAutoPlaying, setIsAutoPlaying] = useState(false);
  const [soundOn, setSoundOn] = useState(false);
  const [leaderboardScope, setLeaderboardScope] = useState('group'); // 'group' | 'multiverse'
  const [podiumRevealed, setPodiumRevealed] = useState(false);
  const [revealedQuotes, setRevealedQuotes] = useState({});
  const [selectedFriend, setSelectedFriend] = useState(null);
  const [explorerFilter, setExplorerFilter] = useState('all');
  const [quoteAuthorFilter, setQuoteAuthorFilter] = useState('All');

  const totalSlides = STORY_SLIDES.length;
  const activeSlide = STORY_SLIDES[slideIndex];

  const goToSlide = useCallback(
    (nextIdx) => {
      const clamped = Math.max(0, Math.min(totalSlides - 1, nextIdx));
      setSlideIndex(clamped);
      if (soundOn) {
        playSlideSynth(clamped);
      }
    },
    [totalSlides, soundOn]
  );

  const nextSlide = useCallback(() => {
    if (slideIndex < totalSlides - 1) {
      goToSlide(slideIndex + 1);
    } else {
      setIsAutoPlaying(false);
    }
  }, [slideIndex, totalSlides, goToSlide]);

  const prevSlide = useCallback(() => {
    if (slideIndex > 0) {
      goToSlide(slideIndex - 1);
    }
  }, [slideIndex, goToSlide]);

  // Auto-advance timer when auto-play is enabled
  useEffect(() => {
    if (!isAutoPlaying) return undefined;
    const timer = setTimeout(() => {
      nextSlide();
    }, 10000);
    return () => clearTimeout(timer);
  }, [isAutoPlaying, slideIndex, nextSlide]);

  // Keyboard shortcuts for TV remote / laptop casting
  useEffect(() => {
    const handleKey = (e) => {
      if (selectedFriend) {
        if (e.key === 'Escape') setSelectedFriend(null);
        return;
      }
      const tag = e.target?.tagName?.toLowerCase();
      if (tag === 'input' || tag === 'textarea') return;

      if (e.key === 'ArrowRight') {
        e.preventDefault();
        nextSlide();
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault();
        prevSlide();
      } else if (e.key === 'Escape' && isFullscreen) {
        setIsFullscreen(false);
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [nextSlide, prevSlide, isFullscreen, selectedFriend]);

  const toggleQuoteReveal = (id) => {
    setRevealedQuotes((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const isQuoteShown = (id) => hostMode || Boolean(revealedQuotes[id]);

  // Sorted leaderboard for group chat vs multiverse
  const rankedFriends = [...FRIEND_PROFILES].sort((a, b) =>
    leaderboardScope === 'group'
      ? b.gcMessages - a.gcMessages
      : b.multiverseMessages - a.multiverseMessages
  );
  const maxLeaderboardVal =
    leaderboardScope === 'group' ? rankedFriends[0].gcMessages : rankedFriends[0].multiverseMessages;

  const maxMonthlyCount = Math.max(...MONTHLY_ACTIVITY.map((m) => m.count));
  const maxHourlyCount = Math.max(...HOURLY_ACTIVITY.map((h) => h.count));

  // Flatten all quotes across all 9 friends for the browsable Quote Vault
  const allFriendQuotes = FRIEND_PROFILES.flatMap((friend) =>
    friend.iconicQuotes.map((q, idx) => ({
      id: `${friend.id}-q-${idx}`,
      author: friend.name,
      nickname: friend.nickname,
      auraColor: friend.auraColor,
      text: q.text,
      meta: q.meta,
    }))
  );

  const filteredVaultQuotes =
    quoteAuthorFilter === 'All'
      ? allFriendQuotes
      : allFriendQuotes.filter((q) => q.author === quoteAuthorFilter);

  const showPodiumNumbers = hostMode || podiumRevealed;

  // Render active Spotify Wrapped Story Slide body
  const renderStorySlideContent = () => {
    switch (activeSlide.id) {
      case 'intro':
        return (
          <div key="slide-intro" className="animate-stage-in flex flex-col justify-between gap-8">
            <div>
              <div className="inline-flex items-center gap-2.5 rounded-full border border-[#1ed760]/35 bg-[#1ed760]/12 px-3.5 py-1.5 text-xs font-extrabold tracking-widest text-[#1ed760] uppercase">
                <span className="inline-flex h-3 items-end gap-0.5" aria-hidden="true">
                  <span className="eq-bar-1 h-full w-0.5 rounded-full bg-[#1ed760]" />
                  <span className="eq-bar-2 h-full w-0.5 rounded-full bg-[#1ed760]" />
                  <span className="eq-bar-3 h-full w-0.5 rounded-full bg-[#1ed760]" />
                </span>
                <span>{WRAPPED_HERO.eyebrow}</span>
              </div>

              <h2 className="mt-4 font-[var(--font-display)] text-4xl font-black tracking-[-0.03em] text-white sm:text-6xl lg:text-7xl">
                “{WRAPPED_HERO.title}”
              </h2>
              <p className="mt-3 max-w-3xl text-base leading-relaxed text-slate-200 sm:text-xl">
                {WRAPPED_HERO.subtitle}
              </p>
            </div>

            <div className="grid grid-cols-2 gap-3.5 sm:grid-cols-3 lg:grid-cols-5">
              {WRAPPED_HERO.headlineStats.map((stat) => {
                const aura = AURA_STYLES[stat.accent] || AURA_STYLES.emerald;
                return (
                  <div
                    key={stat.id}
                    className="rounded-2xl border border-white/10 bg-slate-950/65 p-4 backdrop-blur-sm sm:p-5"
                  >
                    <p
                      className={`font-mono text-3xl font-extrabold tracking-tight tabular-nums sm:text-4xl ${aura.statText}`}
                    >
                      {stat.value}
                    </p>
                    <p className="mt-1.5 text-sm font-bold text-white">{stat.label}</p>
                    <p className="mt-1 text-xs leading-snug text-slate-400">{stat.sublabel}</p>
                  </div>
                );
              })}
            </div>
          </div>
        );

      case 'eras':
        return (
          <div key="slide-eras" className="animate-stage-in space-y-6">
            <div>
              <span className="text-xs font-extrabold tracking-widest text-amber-300 uppercase">
                Chapter 02 · How Did We Get This Name?
              </span>
              <h2 className="mt-1.5 font-[var(--font-display)] text-3xl font-black tracking-[-0.025em] text-white sm:text-5xl">
                3 Eras of One Unhinged Group Chat
              </h2>
              <p className="mt-2 text-sm text-slate-300 sm:text-lg">
                From polite Christmas potluck RSVPs to 1:24 AM Secret Hitler allegations.
              </p>
            </div>

            <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
              {GROUP_IDENTITY_ERAS.map((item, idx) => (
                <div
                  key={item.era}
                  className="flex flex-col justify-between rounded-2xl border border-white/12 bg-slate-950/70 p-5"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span className="rounded-lg bg-amber-500/20 px-2.5 py-1 font-mono text-xs font-extrabold text-amber-300">
                        {item.era}
                      </span>
                      <span className="font-mono text-xs text-slate-400">{item.date}</span>
                    </div>
                    <p className="mt-3 font-[var(--font-display)] text-2xl font-bold text-white sm:text-3xl">
                      “{item.name}”
                    </p>
                    <p className="mt-3 rounded-xl border border-white/8 bg-slate-900/80 p-3 text-xs leading-relaxed text-slate-200 italic sm:text-sm">
                      {item.quote}
                    </p>
                  </div>
                  <p className="mt-3 text-xs font-medium leading-relaxed text-amber-200/90 sm:text-sm">
                    {idx === 2 ? '🔥 ' : ''}
                    {item.note}
                  </p>
                </div>
              ))}
            </div>
          </div>
        );

      case 'seasons':
        return (
          <div key="slide-seasons" className="animate-stage-in space-y-6">
            <div className="flex flex-wrap items-end justify-between gap-3">
              <div>
                <span className="text-xs font-extrabold tracking-widest text-red-300 uppercase">
                  Chapter 03 · Peak Yapping Season
                </span>
                <h2 className="mt-1.5 font-[var(--font-display)] text-3xl font-black tracking-[-0.025em] text-white sm:text-5xl">
                  March &amp; April Owned 49% of 2026
                </h2>
                <p className="mt-1.5 text-sm text-slate-300 sm:text-base">
                  766 messages in 60 days—fueled by Peninsula Hot Springs, Mumma’s lasagna, and one
                  notorious Saturday on Airbnb.
                </p>
              </div>
              <div className="rounded-xl border border-red-400/30 bg-red-500/15 px-4 py-2 text-right">
                <span className="block text-[11px] font-bold tracking-wider text-red-200 uppercase">
                  #1 Wildest Day
                </span>
                <span className="font-mono text-lg font-extrabold text-white">
                  Mar 14 · 119 Msgs
                </span>
              </div>
            </div>

            <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
              <div className="rounded-2xl border border-white/10 bg-slate-950/70 p-4 sm:p-5 lg:col-span-7">
                <p className="mb-3 text-xs font-bold tracking-wider text-slate-400 uppercase">
                  Monthly Messages in “fascists &amp; liberals”
                </p>
                <div className="space-y-2">
                  {MONTHLY_ACTIVITY.map((m) => {
                    const widthPct = Math.max(4, Math.round((m.count / maxMonthlyCount) * 100));
                    return (
                      <div key={m.month} className="grid grid-cols-12 items-center gap-2 text-xs">
                        <span className="col-span-2 font-mono font-bold text-slate-300">
                          {m.month}
                        </span>
                        <div className="col-span-7 h-5 overflow-hidden rounded-md bg-slate-900">
                          <div
                            className={`animate-bar-grow h-full rounded-md ${
                              m.isPeak ? 'bg-[#1ed760]' : 'bg-amber-400/85'
                            }`}
                            style={{ width: `${widthPct}%` }}
                          />
                        </div>
                        <span className="col-span-3 text-right font-mono font-bold text-white">
                          {m.count}
                          {m.isPeak ? ' 🔥' : ''}
                        </span>
                      </div>
                    );
                  })}
                </div>
              </div>

              <div className="space-y-3 lg:col-span-5">
                {BUSIEST_DAYS.slice(0, 3).map((d) => (
                  <div
                    key={d.date}
                    className="rounded-2xl border border-white/10 bg-slate-950/70 p-4"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-mono text-xs font-bold text-amber-300">{d.date}</span>
                      <span className="rounded-full bg-[#1ed760]/18 px-2.5 py-0.5 font-mono text-xs font-extrabold text-[#1ed760]">
                        {d.count} msgs
                      </span>
                    </div>
                    <p className="mt-1.5 text-sm font-bold text-white">{d.title}</p>
                    <p className="mt-1 text-xs leading-relaxed text-slate-300">{d.summary}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        );

      case 'podium':
        return (
          <div key="slide-podium" className="animate-stage-in space-y-6">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <span className="text-xs font-extrabold tracking-widest text-[#1ed760] uppercase">
                  Chapter 04 · Interactive TV Drumroll
                </span>
                <h2 className="mt-1 font-[var(--font-display)] text-3xl font-black tracking-[-0.025em] text-white sm:text-5xl">
                  The 2026 Yapper Leaderboard
                </h2>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                <div className="inline-flex rounded-xl border border-white/12 bg-slate-950/80 p-1">
                  <button
                    id="scope-btn-group"
                    type="button"
                    onClick={() => setLeaderboardScope('group')}
                    className={`rounded-lg px-3 py-1.5 text-xs font-bold transition ${
                      leaderboardScope === 'group'
                        ? 'bg-[#1ed760] text-slate-950'
                        : 'text-slate-300 hover:text-white'
                    }`}
                  >
                    Group Chat (Priority)
                  </button>
                  <button
                    id="scope-btn-multiverse"
                    type="button"
                    onClick={() => setLeaderboardScope('multiverse')}
                    className={`rounded-lg px-3 py-1.5 text-xs font-bold transition ${
                      leaderboardScope === 'multiverse'
                        ? 'bg-amber-400 text-slate-950'
                        : 'text-slate-300 hover:text-white'
                    }`}
                  >
                    All 11 Chats
                  </button>
                </div>

                {!hostMode && (
                  <button
                    id="toggle-podium-reveal-btn"
                    type="button"
                    onClick={() => setPodiumRevealed((prev) => !prev)}
                    className="inline-flex items-center gap-1.5 rounded-xl border border-amber-400/35 bg-amber-500/15 px-3.5 py-2 text-xs font-extrabold text-amber-200 transition hover:bg-amber-400 hover:text-slate-950"
                  >
                    {showPodiumNumbers ? <EyeOff className="h-3.5 w-3.5" /> : <Eye className="h-3.5 w-3.5" />}
                    <span>{showPodiumNumbers ? 'Mask Top 3' : 'Reveal Podium!'}</span>
                  </button>
                )}
              </div>
            </div>

            {!showPodiumNumbers ? (
              <div className="rounded-2xl border border-amber-400/30 bg-slate-950/75 p-8 text-center">
                <Crown className="mx-auto h-10 w-10 text-amber-400" />
                <p className="mt-3 font-[var(--font-display)] text-2xl font-bold text-white sm:text-3xl">
                  Teams: Lock In Your Top 3 Yapper Predictions!
                </p>
                <p className="mx-auto mt-2 max-w-xl text-sm text-slate-300 sm:text-base">
                  Who sent the most messages in{' '}
                  <span className="font-bold text-white">
                    {leaderboardScope === 'group'
                      ? '“fascists & liberals”'
                      : 'all 11 friend-group chats combined'}
                  </span>
                  ? Award +2 pts on the Scoreboard for an exact Top-3 order!
                </p>
                <button
                  id="reveal-podium-cta-btn"
                  type="button"
                  onClick={() => setPodiumRevealed(true)}
                  className="mt-5 inline-flex items-center gap-2 rounded-xl bg-[#1ed760] px-6 py-3 text-sm font-extrabold text-slate-950 transition hover:brightness-110 sm:text-base"
                >
                  <Eye className="h-4 w-4" />
                  <span>Drop the 2026 Leaderboard</span>
                </button>
              </div>
            ) : (
              <div className="animate-reveal space-y-2.5">
                {rankedFriends.map((f, idx) => {
                  const val = leaderboardScope === 'group' ? f.gcMessages : f.multiverseMessages;
                  const words = leaderboardScope === 'group' ? f.gcWords : f.multiverseWords;
                  const pct = Math.max(3, Math.round((val / Math.max(1, maxLeaderboardVal)) * 100));
                  const aura = AURA_STYLES[f.auraColor] || AURA_STYLES.emerald;
                  return (
                    <button
                      key={f.id}
                      type="button"
                      onClick={() => setSelectedFriend(f)}
                      className="flex w-full items-center gap-3 rounded-xl border border-white/10 bg-slate-950/70 px-4 py-2.5 text-left transition hover:border-white/25 hover:bg-slate-900/90"
                    >
                      <span
                        className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-lg font-mono text-xs font-extrabold ${
                          idx === 0
                            ? 'bg-amber-400 text-slate-950'
                            : idx === 1
                              ? 'bg-slate-200 text-slate-950'
                              : idx === 2
                                ? 'bg-orange-400 text-slate-950'
                                : 'bg-slate-800 text-slate-300'
                        }`}
                      >
                        #{idx + 1}
                      </span>
                      <div className="min-w-0 flex-1">
                        <div className="flex items-baseline justify-between gap-2">
                          <span className="truncate text-sm font-extrabold text-white sm:text-base">
                            {f.name}{' '}
                            <span className="text-xs font-normal text-slate-400">
                              · {f.nickname}
                            </span>
                          </span>
                          <span className="shrink-0 font-mono text-sm font-extrabold text-white sm:text-base">
                            {val === 0 ? 'VIP Guest Aura' : `${val} msgs`}
                            {words > 0 && (
                              <span className="ml-1.5 hidden text-xs font-medium text-slate-400 sm:inline">
                                ({words.toLocaleString()}w)
                              </span>
                            )}
                          </span>
                        </div>
                        <div className="mt-1.5 h-2 overflow-hidden rounded-full bg-slate-900">
                          <div
                            className={`animate-bar-grow h-full rounded-full ${aura.bar}`}
                            style={{ width: `${val === 0 ? 100 : pct}%`, opacity: val === 0 ? 0.3 : 1 }}
                          />
                        </div>
                      </div>
                    </button>
                  );
                })}
              </div>
            )}
          </div>
        );

      case 'clock':
        return (
          <div key="slide-clock" className="animate-stage-in space-y-6">
            <div>
              <span className="text-xs font-extrabold tracking-widest text-teal-300 uppercase">
                Chapter 05 · Circadian Chaos (Melbourne Time)
              </span>
              <h2 className="mt-1.5 font-[var(--font-display)] text-3xl font-black tracking-[-0.025em] text-white sm:text-5xl">
                5:00 PM &amp; 11:00 PM Tied at 194 Messages Each
              </h2>
              <p className="mt-1.5 text-sm text-slate-300 sm:text-lg">
                Peak scheming right as work ends—and peak unhinged debriefs right before midnight.
              </p>
            </div>

            <div className="rounded-2xl border border-white/10 bg-slate-950/70 p-5">
              <div className="flex h-40 items-end gap-1 sm:gap-2">
                {HOURLY_ACTIVITY.map((h) => {
                  const heightPct = Math.max(6, Math.round((h.count / maxHourlyCount) * 100));
                  return (
                    <div key={h.hour} className="flex flex-1 flex-col items-center gap-1.5">
                      <span className="hidden font-mono text-[10px] font-bold text-slate-400 md:block">
                        {h.count}
                      </span>
                      <div className="flex h-28 w-full items-end rounded-t-md bg-slate-900/90">
                        <div
                          className={`w-full rounded-t-md transition-all ${
                            h.isPeak
                              ? 'bg-[#1ed760]'
                              : h.hour < 5
                                ? 'bg-amber-400'
                                : 'bg-teal-400/75'
                          }`}
                          style={{ height: `${heightPct}%` }}
                          title={`${h.label}: ${h.count} messages`}
                        />
                      </div>
                      <span className="font-mono text-[9px] font-semibold text-slate-400 sm:text-[11px]">
                        {h.hour % 3 === 0 || h.isPeak ? h.label : ''}
                      </span>
                    </div>
                  );
                })}
              </div>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
              <div className="rounded-2xl border border-white/10 bg-slate-950/70 p-4">
                <span className="text-xs font-bold tracking-wider text-amber-300 uppercase">
                  12 AM – 5 AM Gremlin Crown
                </span>
                <p className="mt-1 font-mono text-2xl font-extrabold text-white">
                  Vedha · 23 Msgs
                </p>
                <p className="mt-1 text-xs text-slate-300">
                  More post-midnight texts than Havish (0), Kan (0), Shlok (0), Aanshi (0), Vihaan
                  (2) &amp; Prachi (4) combined.
                </p>
              </div>
              <div className="rounded-2xl border border-white/10 bg-slate-950/70 p-4">
                <span className="text-xs font-bold tracking-wider text-[#1ed760] uppercase">
                  Busiest Day of Week
                </span>
                <p className="mt-1 font-mono text-2xl font-extrabold text-white">
                  Saturday · 319 Msgs
                </p>
                <p className="mt-1 text-xs text-slate-300">
                  Followed by Friday (252) &amp; Sunday (242). Wednesday was the quietest (159).
                </p>
              </div>
              <div className="rounded-2xl border border-white/10 bg-slate-950/70 p-4">
                <span className="text-xs font-bold tracking-wider text-teal-300 uppercase">
                  Speed-Demon Replier
                </span>
                <p className="mt-1 font-mono text-2xl font-extrabold text-white">
                  Prachi (18s) · Vihaan (22s)
                </p>
                <p className="mt-1 text-xs text-slate-300">
                  Median active reply time—while Aanshi flexed a serene 7m 48s celebrity schedule.
                </p>
              </div>
            </div>
          </div>
        );

      case 'reactions':
        return (
          <div key="slide-reactions" className="animate-stage-in space-y-6">
            <div>
              <span className="text-xs font-extrabold tracking-widest text-amber-300 uppercase">
                Chapter 06 · The Reaction Economy
              </span>
              <h2 className="mt-1.5 font-[var(--font-display)] text-3xl font-black tracking-[-0.025em] text-white sm:text-5xl">
                779 Reactions: 49% Wholesome Love, 32% Pure Roast
              </h2>
            </div>

            <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
              <div className="space-y-3 rounded-2xl border border-white/10 bg-slate-950/70 p-5">
                <p className="text-xs font-bold tracking-wider text-slate-400 uppercase">
                  Emoji Breakdown &amp; Sniper Efficiency
                </p>
                <div className="grid grid-cols-3 gap-2.5">
                  {REACTION_BREAKDOWN.emojis.map((item) => (
                    <div
                      key={item.label}
                      className="rounded-xl border border-white/8 bg-slate-900/90 p-3 text-center"
                    >
                      <span className="text-2xl">{item.emoji}</span>
                      <p className="mt-1 font-mono text-lg font-extrabold text-white">
                        {item.count}
                      </p>
                      <p className="text-[11px] text-slate-400">{item.label}</p>
                    </div>
                  ))}
                </div>
                <div className="rounded-xl border border-amber-400/25 bg-amber-500/10 p-3.5 text-xs text-amber-100 sm:text-sm">
                  <span className="font-extrabold text-amber-300">Highest ROI Snipers:</span> Aanshi
                  (0.75 rxn/msg) · Vihaan (0.72) · Arnav (0.68, including a record{' '}
                  <span className="font-extrabold text-white">63 laugh reactions</span>!).
                </div>
              </div>

              <div className="space-y-2.5 rounded-2xl border border-white/10 bg-slate-950/70 p-5">
                <p className="text-xs font-bold tracking-wider text-slate-400 uppercase">
                  Top Mutual Hype Pairings (Who Reacts to Whom)
                </p>
                {REACTION_BREAKDOWN.topHypePairs.slice(0, 6).map((pair) => (
                  <div
                    key={`${pair.from}-${pair.to}`}
                    className="flex items-center justify-between gap-2 rounded-xl border border-white/8 bg-slate-900/80 px-3.5 py-2.5"
                  >
                    <div>
                      <p className="text-sm font-extrabold text-white">
                        {pair.from} <span className="text-amber-400">→</span> {pair.to}
                      </p>
                      <p className="text-xs text-slate-400">{pair.vibe}</p>
                    </div>
                    <span className="rounded-lg bg-amber-500/20 px-2.5 py-1 font-mono text-xs font-extrabold text-amber-300">
                      {pair.count} rxns
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        );

      case 'multiverse':
        return (
          <div key="slide-multiverse" className="animate-stage-in space-y-6">
            <div>
              <span className="text-xs font-extrabold tracking-widest text-lime-300 uppercase">
                Chapter 07 · Side-Chat Audit
              </span>
              <h2 className="mt-1.5 font-[var(--font-display)] text-3xl font-black tracking-[-0.025em] text-white sm:text-5xl">
                1 Friend Group, 10 Splinter Chats, 3,924 Messages
              </h2>
              <p className="mt-1.5 text-sm text-slate-300 sm:text-base">
                Plot twist: Shlok only sent 57 messages in the main chat—because he was busy sending
                354 messages across every single splinter chat below.
              </p>
            </div>

            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              {MULTIVERSE_CHATS.slice(0, 8).map((chat, i) => (
                <div
                  key={chat.name}
                  className="flex items-center justify-between gap-3 rounded-2xl border border-white/10 bg-slate-950/70 px-4 py-3.5"
                >
                  <div className="min-w-0">
                    <div className="flex items-center gap-2">
                      <span className="font-mono text-xs font-bold text-lime-300">#{i + 1}</span>
                      <p className="truncate text-sm font-extrabold text-white sm:text-base">
                        {chat.name}
                      </p>
                    </div>
                    <p className="mt-0.5 truncate text-xs text-slate-300">{chat.vibe}</p>
                    <p className="mt-0.5 truncate font-mono text-[11px] text-slate-400">
                      {chat.topYappers}
                    </p>
                  </div>
                  <span className="shrink-0 rounded-xl bg-lime-400/15 px-3 py-1.5 font-mono text-xs font-extrabold text-lime-300">
                    {chat.msgs2026}
                  </span>
                </div>
              ))}
            </div>
          </div>
        );

      case 'superlatives-1':
      case 'superlatives-2': {
        const subset =
          activeSlide.id === 'superlatives-1'
            ? FRIEND_PROFILES.slice(0, 5)
            : FRIEND_PROFILES.slice(5, 9);
        return (
          <div key={activeSlide.id} className="animate-stage-in space-y-5">
            <div className="flex flex-wrap items-end justify-between gap-2">
              <div>
                <span className="text-xs font-extrabold tracking-widest text-[#1ed760] uppercase">
                  {activeSlide.id === 'superlatives-1'
                    ? 'Chapter 08 · Official 2026 Superlatives (1–5)'
                    : 'Chapter 09 · Official 2026 Superlatives (6–9)'}
                </span>
                <h2 className="mt-1 font-[var(--font-display)] text-3xl font-black tracking-[-0.025em] text-white sm:text-4xl">
                  Tap Any Friend Card to Inspect Their Full Receipt
                </h2>
              </div>
            </div>

            <div
              className={`grid grid-cols-1 gap-4 ${
                subset.length === 5 ? 'md:grid-cols-2 lg:grid-cols-3' : 'md:grid-cols-2'
              }`}
            >
              {subset.map((friend) => {
                const aura = AURA_STYLES[friend.auraColor] || AURA_STYLES.emerald;
                return (
                  <button
                    key={friend.id}
                    type="button"
                    onClick={() => setSelectedFriend(friend)}
                    className="flex flex-col justify-between rounded-2xl border border-white/12 bg-slate-950/75 p-4 text-left transition hover:-translate-y-0.5 hover:border-white/25 hover:bg-slate-900/90 sm:p-5"
                  >
                    <div>
                      <div className="flex items-center justify-between gap-2">
                        <span
                          className={`rounded-full border px-2.5 py-0.5 text-[11px] font-extrabold ${aura.badge}`}
                        >
                          {friend.nickname}
                        </span>
                        <span className={`font-mono text-sm font-extrabold ${aura.statText}`}>
                          {friend.headlineStat}
                        </span>
                      </div>
                      <h3 className="mt-2.5 font-[var(--font-display)] text-2xl font-bold text-white">
                        {friend.name}
                      </h3>
                      <p className="mt-1 text-xs font-bold text-amber-200 sm:text-sm">
                        {friend.superlative}
                      </p>
                      <p className="mt-2 line-clamp-3 text-xs leading-relaxed text-slate-300">
                        {friend.bio}
                      </p>
                    </div>
                    <div className="mt-3 flex items-center justify-between border-t border-white/8 pt-2.5 font-mono text-[11px] text-slate-400">
                      <span>
                        {friend.gcMessages > 0
                          ? `${friend.gcMessages} GC · ${friend.multiverseMessages} Multi`
                          : '3 VIP Summonings'}
                      </span>
                      <span className="font-sans font-bold text-white">Open Card →</span>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        );
      }

      case 'who-typed-it':
        return (
          <div key="slide-who-typed" className="animate-stage-in space-y-5">
            <div className="flex flex-wrap items-end justify-between gap-2">
              <div>
                <span className="text-xs font-extrabold tracking-widest text-amber-300 uppercase">
                  Chapter 10 · Live TV Mini-Quiz (+1 Pt Per Quote!)
                </span>
                <h2 className="mt-1 font-[var(--font-display)] text-3xl font-black tracking-[-0.025em] text-white sm:text-4xl">
                  Who Typed This Iconic 2026 Text?
                </h2>
              </div>
              {!hostMode && Object.values(revealedQuotes).some(Boolean) && (
                <button
                  type="button"
                  onClick={() => setRevealedQuotes({})}
                  className="rounded-xl border border-white/15 bg-slate-900 px-3 py-1.5 text-xs font-bold text-slate-200 hover:bg-slate-800"
                >
                  Hide All Answers
                </button>
              )}
            </div>

            <div className="grid grid-cols-1 gap-3.5 md:grid-cols-2">
              {WHO_TYPED_IT_QUIZ.slice(0, 6).map((item, idx) => {
                const shown = isQuoteShown(item.id);
                return (
                  <div
                    key={item.id}
                    className="flex flex-col justify-between rounded-2xl border border-white/12 bg-slate-950/75 p-4"
                  >
                    <p className="text-sm font-bold leading-snug text-white sm:text-base">
                      <span className="mr-2 font-mono text-xs text-amber-400">#{idx + 1}</span>
                      {item.quote}
                    </p>
                    <div className="mt-3">
                      {shown ? (
                        <div className="animate-reveal flex items-center justify-between gap-2 rounded-xl border border-[#1ed760]/35 bg-[#1ed760]/12 px-3.5 py-2">
                          <div>
                            <p className="text-sm font-extrabold text-[#1ed760]">{item.author}</p>
                            <p className="text-[11px] text-slate-300">{item.context}</p>
                          </div>
                          {!hostMode && (
                            <button
                              type="button"
                              onClick={() => toggleQuoteReveal(item.id)}
                              className="text-xs font-bold text-slate-300 hover:text-white"
                            >
                              Hide
                            </button>
                          )}
                        </div>
                      ) : (
                        <button
                          type="button"
                          onClick={() => toggleQuoteReveal(item.id)}
                          className="flex w-full items-center justify-center gap-1.5 rounded-xl border border-amber-400/30 bg-slate-900/90 py-2 text-xs font-extrabold text-amber-300 transition hover:bg-amber-400 hover:text-slate-950"
                        >
                          <Eye className="h-3.5 w-3.5" />
                          <span>Reveal Sender</span>
                        </button>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        );

      case 'deep-cuts':
        return (
          <div key="slide-deep-cuts" className="animate-stage-in space-y-5">
            <div>
              <span className="text-xs font-extrabold tracking-widest text-teal-300 uppercase">
                Chapter 11 · Forensic Messenger Deep Cuts
              </span>
              <h2 className="mt-1 font-[var(--font-display)] text-3xl font-black tracking-[-0.025em] text-white sm:text-4xl">
                6 Fun Facts Nobody Realized Were Being Logged
              </h2>
            </div>

            <div className="grid grid-cols-1 gap-3.5 md:grid-cols-2 lg:grid-cols-3">
              {FUN_FACTS_DEEP_CUTS.map((fact) => (
                <div
                  key={fact.title}
                  className="rounded-2xl border border-white/10 bg-slate-950/75 p-4"
                >
                  <span className="inline-block rounded-md bg-teal-500/20 px-2.5 py-0.5 font-mono text-[11px] font-extrabold text-teal-300">
                    {fact.badge}
                  </span>
                  <h3 className="mt-2 text-base font-extrabold text-white">{fact.title}</h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-slate-300">{fact.detail}</p>
                </div>
              ))}
            </div>
          </div>
        );

      case 'poster':
      default:
        return (
          <div key="slide-poster" className="animate-stage-in grid grid-cols-1 items-center gap-6 lg:grid-cols-12">
            <div className="rounded-3xl border border-[#1ed760]/35 bg-slate-950/85 p-6 shadow-2xl lg:col-span-7">
              <div className="flex items-center justify-between border-b border-white/10 pb-3">
                <span className="font-mono text-xs font-extrabold tracking-widest text-[#1ed760] uppercase">
                  SPOTIFY WRAPPED RECEIPT · 2026
                </span>
                <span className="font-mono text-xs text-slate-400">MELB · 9 FRIENDS</span>
              </div>

              <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <p className="text-[11px] font-bold tracking-wider text-slate-400 uppercase">
                    Top Yappers (Main Chat)
                  </p>
                  <ol className="mt-1.5 space-y-1 font-mono text-sm font-bold text-white">
                    <li>1. Prachi Mehta (346)</li>
                    <li>2. Vedha “Rassi Vada” (201)</li>
                    <li>3. Arnav Mehta (174)</li>
                    <li>4. Havish “Havi Nawaab” (94)</li>
                    <li>5. Vihaan Nambi (87)</li>
                  </ol>
                </div>
                <div>
                  <p className="text-[11px] font-bold tracking-wider text-slate-400 uppercase">
                    Specialists &amp; Icons
                  </p>
                  <ul className="mt-1.5 space-y-1 font-mono text-xs font-semibold text-slate-200">
                    <li>📸 Kan: 54 Photos (73% Ratio)</li>
                    <li>🕵️ Shlok: 11/11 Chats (354 Msgs)</li>
                    <li>👑 Aanshi: #1 0.75 Rxn/Msg ROI</li>
                    <li>✈️ Adhithi: 6-Wk Melbs VIP Star</li>
                  </ul>
                </div>
              </div>

              <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-white/10 pt-3 font-mono text-xs text-amber-300">
                <span>TOP GENRE: SECRET HITLER &amp; HOT SPRINGS</span>
                <span>3,924 TOTAL MSGS</span>
              </div>
            </div>

            <div className="space-y-4 lg:col-span-5">
              <span className="text-xs font-extrabold tracking-widest text-amber-300 uppercase">
                Wrapped Complete · Up Next
              </span>
              <h2 className="font-[var(--font-display)] text-3xl font-black text-white sm:text-4xl">
                Ready for Physical Showdowns &amp; Gingerbread Auction?
              </h2>
              <p className="text-sm leading-relaxed text-slate-300 sm:text-base">
                Browse every single friend’s full card, chart, and quote vault right below—or launch
                straight into the 4 Mini-Games &amp; Prachi’s Gingerbread House Finale!
              </p>
              <button
                id="wrapped-finish-to-minigames-btn"
                type="button"
                onClick={onJumpToMiniGames}
                className="inline-flex items-center gap-2 rounded-2xl bg-[#1ed760] px-6 py-3.5 text-sm font-extrabold text-slate-950 shadow-lg transition hover:brightness-110 sm:text-base"
              >
                <span>Open Mini-Games &amp; Finale</span>
                <ArrowRight className="h-5 w-5" />
              </button>
            </div>
          </div>
        );
    }
  };

  return (
    <div className="space-y-10">
      {/* ====================================================================
          INTERACTIVE SPOTIFY WRAPPED STORY STAGE (EMBEDDED OR FULLSCREEN TV)
          ==================================================================== */}
      <div
        id="wrapped-story-stage"
        className={
          isFullscreen
            ? `fixed inset-0 z-[60] flex flex-col justify-between overflow-y-auto p-5 sm:p-10 ${activeSlide.stage} wrapped-grain`
            : `relative overflow-hidden rounded-3xl border border-white/12 p-5 shadow-2xl sm:p-8 ${activeSlide.stage} wrapped-grain`
        }
      >
        {/* Top Segmented Spotify Story Progress Bars + Controls */}
        <div className="relative z-10 space-y-3">
          <div className="grid grid-cols-12 gap-1.5" role="tablist" aria-label="Wrapped Story Slides">
            {STORY_SLIDES.map((s, idx) => {
              const isPast = idx < slideIndex;
              const isCurrent = idx === slideIndex;
              return (
                <button
                  key={s.id}
                  id={`story-bar-${s.id}`}
                  type="button"
                  role="tab"
                  aria-selected={isCurrent}
                  aria-label={s.label}
                  onClick={() => goToSlide(idx)}
                  className="group py-1.5 focus:outline-none"
                  title={s.label}
                >
                  <span className="block h-1.5 w-full overflow-hidden rounded-full bg-white/18 transition group-hover:bg-white/30">
                    <span
                      className={`block h-full rounded-full transition-all duration-300 ${
                        isCurrent
                          ? 'w-full bg-[#1ed760]'
                          : isPast
                            ? 'w-full bg-white/85'
                            : 'w-0 bg-transparent'
                      }`}
                    />
                  </span>
                </button>
              );
            })}
          </div>

          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <span className="rounded-lg bg-black/35 px-2.5 py-1 font-mono text-xs font-bold text-slate-200">
                Slide {slideIndex + 1} / {totalSlides}
              </span>
              <span className="hidden text-xs font-semibold text-slate-300 sm:inline">
                {activeSlide.label}
              </span>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <button
                id="wrapped-autoplay-toggle"
                type="button"
                onClick={() => setIsAutoPlaying((prev) => !prev)}
                className={`inline-flex items-center gap-1.5 rounded-xl border px-3 py-1.5 text-xs font-bold transition ${
                  isAutoPlaying
                    ? 'border-[#1ed760] bg-[#1ed760] text-slate-950'
                    : 'border-white/15 bg-slate-950/60 text-slate-200 hover:border-white/30 hover:text-white'
                }`}
              >
                {isAutoPlaying ? <Pause className="h-3.5 w-3.5" /> : <Play className="h-3.5 w-3.5" />}
                <span>{isAutoPlaying ? 'Auto-Play ON' : 'Auto-Play'}</span>
              </button>

              <button
                id="wrapped-sound-toggle"
                type="button"
                onClick={() => setSoundOn((prev) => !prev)}
                className="inline-flex items-center gap-1.5 rounded-xl border border-white/15 bg-slate-950/60 px-3 py-1.5 text-xs font-bold text-slate-200 transition hover:border-white/30 hover:text-white"
                title="Toggle slide synth chime"
              >
                {soundOn ? (
                  <Volume2 className="h-3.5 w-3.5 text-[#1ed760]" />
                ) : (
                  <VolumeX className="h-3.5 w-3.5 text-slate-400" />
                )}
                <span className="hidden sm:inline">{soundOn ? 'Synth ON' : 'Muted'}</span>
              </button>

              <button
                id="wrapped-fullscreen-toggle"
                type="button"
                onClick={() => setIsFullscreen((prev) => !prev)}
                className="inline-flex items-center gap-1.5 rounded-xl border border-[#1ed760]/40 bg-[#1ed760]/15 px-3 py-1.5 text-xs font-extrabold text-[#1ed760] transition hover:bg-[#1ed760] hover:text-slate-950"
              >
                {isFullscreen ? (
                  <>
                    <Minimize2 className="h-3.5 w-3.5" />
                    <span>Exit TV Fullscreen</span>
                  </>
                ) : (
                  <>
                    <Maximize2 className="h-3.5 w-3.5" />
                    <span>TV Cinema Mode</span>
                  </>
                )}
              </button>
            </div>
          </div>
        </div>

        {/* Center Story Slide Body */}
        <div className="relative z-10 my-6 flex-1 flex flex-col justify-center">
          {renderStorySlideContent()}
        </div>

        {/* Bottom Story Navigation Bar */}
        <div className="relative z-10 flex items-center justify-between gap-3 border-t border-white/10 pt-4">
          <button
            id="wrapped-prev-slide-btn"
            type="button"
            onClick={prevSlide}
            disabled={slideIndex === 0}
            className="inline-flex items-center gap-1.5 rounded-xl border border-white/15 bg-slate-950/70 px-4 py-2.5 text-xs font-bold text-slate-200 transition hover:bg-slate-900 hover:text-white disabled:cursor-not-allowed disabled:opacity-35 sm:text-sm"
          >
            <ArrowLeft className="h-4 w-4" />
            <span>Previous</span>
          </button>

          <span className="hidden text-xs text-slate-400 md:inline">
            Tip: Use <kbd className="rounded bg-white/10 px-1.5 py-0.5 font-mono text-slate-200">←</kbd>{' '}
            <kbd className="rounded bg-white/10 px-1.5 py-0.5 font-mono text-slate-200">→</kbd> arrow keys when casting to TV
          </span>

          <button
            id="wrapped-next-slide-btn"
            type="button"
            onClick={nextSlide}
            disabled={slideIndex === totalSlides - 1}
            className="inline-flex items-center gap-1.5 rounded-xl bg-[#1ed760] px-5 py-2.5 text-xs font-extrabold text-slate-950 transition hover:brightness-110 disabled:cursor-not-allowed disabled:opacity-35 sm:text-sm"
          >
            <span>Next Chapter</span>
            <ArrowRight className="h-4 w-4" />
          </button>
        </div>
      </div>

      {/* ====================================================================
          BROWSABLE WRAPPED EXPLORER (JUMP DIRECTLY TO ANY STAT, PERSONA, QUOTE)
          ==================================================================== */}
      <div className="space-y-8">
        <div className="flex flex-col gap-4 border-b border-white/10 pb-4 xl:flex-row xl:items-end xl:justify-between">
          <div>
            <div className="flex items-center gap-2 text-xs font-extrabold tracking-wider text-[#1ed760] uppercase">
              <Sparkles className="h-3.5 w-3.5" />
              <span>Full Interactive Archive · Explore At Your Own Pace</span>
            </div>
            <h3 className="mt-1 font-[var(--font-display)] text-2xl font-bold text-white sm:text-3xl">
              2026 Friends Wrapped Explorer
            </h3>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {EXPLORER_SECTIONS.map((sec) => {
              const active = explorerFilter === sec.id;
              return (
                <button
                  key={sec.id}
                  id={`explorer-filter-${sec.id}`}
                  type="button"
                  onClick={() => setExplorerFilter(sec.id)}
                  className={`rounded-xl px-3.5 py-2 text-xs font-bold transition ${
                    active
                      ? 'bg-[#1ed760] text-slate-950'
                      : 'border border-white/10 bg-slate-900/80 text-slate-300 hover:border-white/25 hover:text-white'
                  }`}
                >
                  {sec.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* SECTION A: ALL 9 FRIEND SUPERLATIVE SPOTLIGHT CARDS */}
        {(explorerFilter === 'all' || explorerFilter === 'friends') && (
          <section aria-label="All 9 Friendsmas Wrapped Superlatives" className="space-y-4">
            <div className="flex flex-wrap items-end justify-between gap-2">
              <div>
                <div className="flex items-center gap-2 text-xs font-bold tracking-wider text-amber-400 uppercase">
                  <Users className="h-4 w-4" />
                  <span>9 Confirmed Friends · Individual 2026 Wrapped Cards</span>
                </div>
                <h4 className="mt-1 font-[var(--font-display)] text-xl font-bold text-white sm:text-2xl">
                  Superlatives, Verified Stats &amp; Signature Habits
                </h4>
              </div>
              <span className="text-xs text-slate-400">
                Click any card to open full quotes &amp; multiverse receipts
              </span>
            </div>

            <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
              {FRIEND_PROFILES.map((friend) => {
                const aura = AURA_STYLES[friend.auraColor] || AURA_STYLES.emerald;
                return (
                  <article
                    key={friend.id}
                    id={`friend-wrapped-card-${friend.id}`}
                    onClick={() => setSelectedFriend(friend)}
                    role="button"
                    tabIndex={0}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
                        setSelectedFriend(friend);
                      }
                    }}
                    className="festive-surface festive-surface-hover flex flex-col justify-between rounded-2xl p-5"
                  >
                    <div>
                      <div className="flex items-center justify-between gap-2">
                        <span
                          className={`rounded-full border px-3 py-0.5 text-xs font-extrabold ${aura.badge}`}
                        >
                          {friend.nickname}
                        </span>
                        <span className="font-mono text-xs text-slate-400">
                          Reply: {friend.medianReply}
                        </span>
                      </div>

                      <div className="mt-3 flex items-baseline justify-between gap-2">
                        <h5 className="font-[var(--font-display)] text-2xl font-bold text-white">
                          {friend.name}
                        </h5>
                        <div className="text-right">
                          <span className={`font-mono text-xl font-extrabold ${aura.statText}`}>
                            {friend.headlineStat}
                          </span>
                        </div>
                      </div>
                      <p className="text-[11px] font-medium text-slate-400">
                        {friend.headlineStatLabel}
                      </p>

                      <div className="mt-3 rounded-xl border border-white/8 bg-slate-950/65 p-3">
                        <span className="block text-[10px] font-extrabold tracking-wider text-amber-300 uppercase">
                          2026 Superlative
                        </span>
                        <p className="mt-0.5 text-sm font-bold text-white">{friend.superlative}</p>
                      </div>

                      <p className="mt-3 text-xs leading-relaxed text-slate-300 sm:text-sm">
                        {friend.bio}
                      </p>
                    </div>

                    <div className="mt-4 border-t border-white/10 pt-3">
                      <div className="grid grid-cols-3 gap-2 text-center font-mono text-xs">
                        <div className="rounded-lg bg-slate-950/70 py-1.5">
                          <span className="block font-extrabold text-white">
                            {friend.gcMessages}
                          </span>
                          <span className="text-[10px] text-slate-400">Main Msgs</span>
                        </div>
                        <div className="rounded-lg bg-slate-950/70 py-1.5">
                          <span className="block font-extrabold text-white">
                            {friend.multiverseMessages}
                          </span>
                          <span className="text-[10px] text-slate-400">All Chats</span>
                        </div>
                        <div className="rounded-lg bg-slate-950/70 py-1.5">
                          <span className="block font-extrabold text-white">
                            {friend.id === 'adhithi' ? 'VIP' : friend.reactionsReceived}
                          </span>
                          <span className="text-[10px] text-slate-400">Rxns Earned</span>
                        </div>
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          </section>
        )}

        {/* SECTION B: INTERACTIVE "WHO TYPED IT?" + FILTERABLE ICONIC QUOTES VAULT */}
        {(explorerFilter === 'all' || explorerFilter === 'quotes') && (
          <section aria-label="Who Typed It and Iconic Quotes Vault" className="space-y-6">
            <div className="festive-surface rounded-2xl p-5 sm:p-7">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <div className="flex items-center gap-2 text-xs font-bold tracking-wider text-amber-400 uppercase">
                    <Quote className="h-4 w-4" />
                    <span>TV Party Challenge · 8 Real Unhinged Quotes</span>
                  </div>
                  <h4 className="mt-1 font-[var(--font-display)] text-xl font-bold text-white sm:text-2xl">
                    “Who Typed This?” — Guess Before Revealing!
                  </h4>
                </div>

                {!hostMode && Object.values(revealedQuotes).some(Boolean) && (
                  <button
                    type="button"
                    onClick={() => setRevealedQuotes({})}
                    className="inline-flex items-center gap-1.5 rounded-xl border border-white/15 bg-slate-900 px-3.5 py-2 text-xs font-bold text-slate-200 hover:bg-slate-800"
                  >
                    <EyeOff className="h-3.5 w-3.5" />
                    <span>Reset All Quote Reveals</span>
                  </button>
                )}
              </div>

              <div className="mt-5 grid grid-cols-1 gap-4 md:grid-cols-2">
                {WHO_TYPED_IT_QUIZ.map((item, idx) => {
                  const shown = isQuoteShown(item.id);
                  return (
                    <div
                      key={item.id}
                      id={`quiz-quote-${item.id}`}
                      className="flex flex-col justify-between rounded-xl border border-white/10 bg-slate-950/70 p-4"
                    >
                      <p className="text-base font-bold leading-snug text-white sm:text-lg">
                        <span className="mr-2 font-mono text-xs font-extrabold text-[#1ed760]">
                          Q{idx + 1}
                        </span>
                        {item.quote}
                      </p>

                      <div className="mt-4">
                        {shown ? (
                          <div className="animate-reveal flex items-center justify-between gap-2 rounded-xl border border-[#1ed760]/35 bg-[#1ed760]/12 px-4 py-2.5">
                            <div>
                              <span className="text-xs font-extrabold tracking-wider text-[#1ed760] uppercase">
                                Sent By {item.author}
                              </span>
                              <p className="text-xs text-slate-300">{item.context}</p>
                            </div>
                            {!hostMode && (
                              <button
                                type="button"
                                onClick={() => toggleQuoteReveal(item.id)}
                                className="rounded-lg border border-white/15 bg-slate-900 px-2.5 py-1 text-xs font-semibold text-slate-300 hover:text-white"
                              >
                                Hide
                              </button>
                            )}
                          </div>
                        ) : (
                          <button
                            id={`reveal-${item.id}-btn`}
                            type="button"
                            onClick={() => toggleQuoteReveal(item.id)}
                            className="flex w-full items-center justify-center gap-2 rounded-xl border border-amber-400/30 bg-slate-900 px-4 py-2.5 text-xs font-extrabold text-amber-300 transition hover:bg-amber-400 hover:text-slate-950 sm:text-sm"
                          >
                            <Eye className="h-4 w-4" />
                            <span>Reveal Author &amp; Receipt</span>
                          </button>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Filterable Hall of Fame Quote Wall */}
            <div className="space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <h4 className="font-[var(--font-display)] text-xl font-bold text-white sm:text-2xl">
                  2026 Hall of Fame Receipts (Filter by Friend)
                </h4>
                <div className="no-scrollbar flex items-center gap-1.5 overflow-x-auto pb-1">
                  {['All', ...FRIEND_PROFILES.map((f) => f.name)].map((name) => (
                    <button
                      key={name}
                      type="button"
                      onClick={() => setQuoteAuthorFilter(name)}
                      className={`shrink-0 rounded-full px-3 py-1 text-xs font-bold transition ${
                        quoteAuthorFilter === name
                          ? 'bg-amber-400 text-slate-950'
                          : 'border border-white/12 bg-slate-900 text-slate-300 hover:text-white'
                      }`}
                    >
                      {name}
                    </button>
                  ))}
                </div>
              </div>

              <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
                {filteredVaultQuotes.map((q) => {
                  const aura = AURA_STYLES[q.auraColor] || AURA_STYLES.emerald;
                  return (
                    <div
                      key={q.id}
                      className="festive-surface flex flex-col justify-between rounded-2xl p-4 sm:p-5"
                    >
                      <p className="text-sm font-semibold leading-relaxed text-white sm:text-base">
                        “{q.text}”
                      </p>
                      <div className="mt-4 flex items-center justify-between gap-2 border-t border-white/8 pt-3">
                        <span
                          className={`rounded-full border px-2.5 py-0.5 text-xs font-extrabold ${aura.badge}`}
                        >
                          {q.author}
                        </span>
                        <span className="truncate font-mono text-[11px] text-slate-400">
                          {q.meta}
                        </span>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </section>
        )}

        {/* SECTION C: ACTIVITY CHARTS & 10-CHAT MULTIVERSE BREAKDOWN */}
        {(explorerFilter === 'all' || explorerFilter === 'charts') && (
          <section aria-label="Activity Charts and Side-Chat Multiverse" className="space-y-6">
            <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
              {/* Top 5 Busiest Days */}
              <div className="festive-surface rounded-2xl p-5 sm:p-6">
                <div className="flex items-center gap-2 text-xs font-bold tracking-wider text-[#1ed760] uppercase">
                  <Calendar className="h-4 w-4" />
                  <span>Top 5 Wildest Days in “fascists &amp; liberals”</span>
                </div>
                <div className="mt-4 space-y-3">
                  {BUSIEST_DAYS.map((day) => (
                    <div
                      key={day.date}
                      className="rounded-xl border border-white/8 bg-slate-950/65 p-3.5"
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="font-mono text-xs font-bold text-amber-300">
                          #{day.rank} · {day.date}
                        </span>
                        <span className="rounded-md bg-[#1ed760]/18 px-2 py-0.5 font-mono text-xs font-extrabold text-[#1ed760]">
                          {day.count} msgs
                        </span>
                      </div>
                      <p className="mt-1 text-sm font-bold text-white">{day.title}</p>
                      <p className="mt-1 text-xs leading-relaxed text-slate-300">{day.summary}</p>
                    </div>
                  ))}
                </div>
              </div>

              {/* 10-Chat Multiverse Table */}
              <div className="festive-surface rounded-2xl p-5 sm:p-6">
                <div className="flex items-center gap-2 text-xs font-bold tracking-wider text-amber-400 uppercase">
                  <Layers className="h-4 w-4" />
                  <span>The 10-Chat Friend Group Multiverse (2026)</span>
                </div>
                <div className="mt-4 space-y-2.5">
                  {MULTIVERSE_CHATS.map((chat) => (
                    <div
                      key={chat.name}
                      className="flex items-center justify-between gap-3 rounded-xl border border-white/8 bg-slate-950/65 px-3.5 py-2.5"
                    >
                      <div className="min-w-0">
                        <p className="truncate text-sm font-bold text-white">{chat.name}</p>
                        <p className="truncate text-xs text-slate-400">{chat.vibe}</p>
                        <p className="truncate font-mono text-[11px] text-amber-200/80">
                          {chat.topYappers}
                        </p>
                      </div>
                      <span className="shrink-0 font-mono text-sm font-extrabold text-[#1ed760]">
                        {chat.msgs2026}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Day of Week Strip */}
            <div className="festive-surface rounded-2xl p-5 sm:p-6">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2 text-xs font-bold tracking-wider text-teal-300 uppercase">
                  <BarChart3 className="h-4 w-4" />
                  <span>Messages By Day of Week (Melbourne Time)</span>
                </div>
                <span className="font-mono text-xs text-slate-400">
                  Weekend Trio (Fri–Sun) = 813 Messages (54%)
                </span>
              </div>
              <div className="mt-4 grid grid-cols-7 gap-2 sm:gap-3">
                {WEEKDAY_ACTIVITY.map((d) => (
                  <div
                    key={d.day}
                    className={`rounded-xl border p-3 text-center ${
                      d.isPeak
                        ? 'border-[#1ed760]/40 bg-[#1ed760]/12'
                        : 'border-white/8 bg-slate-950/65'
                    }`}
                  >
                    <span className="block text-xs font-bold text-slate-400">{d.day}</span>
                    <span
                      className={`mt-1 block font-mono text-lg font-extrabold sm:text-2xl ${
                        d.isPeak ? 'text-[#1ed760]' : 'text-white'
                      }`}
                    >
                      {d.count}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </section>
        )}

        {/* SECTION D: DEEP-CUT FUN FACTS */}
        {(explorerFilter === 'all' || explorerFilter === 'facts') && (
          <section aria-label="Deep-Cut Messenger Fun Facts" className="space-y-4">
            <div className="flex items-center gap-2 text-xs font-bold tracking-wider text-amber-400 uppercase">
              <Flame className="h-4 w-4" />
              <span>Forensic Fun Facts &amp; Hidden Gems</span>
            </div>
            <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
              {FUN_FACTS_DEEP_CUTS.map((fact) => (
                <div key={fact.title} className="festive-surface rounded-2xl p-5">
                  <span className="inline-block rounded-md bg-amber-500/20 px-2.5 py-1 font-mono text-xs font-extrabold text-amber-300">
                    {fact.badge}
                  </span>
                  <h5 className="mt-3 font-[var(--font-display)] text-lg font-bold text-white">
                    {fact.title}
                  </h5>
                  <p className="mt-1.5 text-sm leading-relaxed text-slate-300">{fact.detail}</p>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Bottom Handoff Banner to Tab 2: Mini-Games & Finale */}
        <div className="flex flex-col items-start justify-between gap-4 rounded-2xl border border-[#1ed760]/30 bg-slate-900/90 p-5 sm:flex-row sm:items-center sm:px-7">
          <div className="flex items-center gap-3.5">
            <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#1ed760]/18 text-[#1ed760]">
              <Zap className="h-5 w-5" />
            </span>
            <div>
              <p className="text-base font-extrabold text-white sm:text-lg">
                Done Roasting Each Other’s 2026 Chat Receipts?
              </p>
              <p className="text-xs text-slate-300 sm:text-sm">
                Head to Tab 2 for the 90s Candy Cane Relay, 10.00s Blind Count, Silent Line-Up &amp;
                Prachi’s Gingerbread House Showdown!
              </p>
            </div>
          </div>
          <button
            id="bottom-jump-minigames-btn"
            type="button"
            onClick={onJumpToMiniGames}
            className="inline-flex shrink-0 items-center gap-2 rounded-xl bg-[#1ed760] px-5 py-3 text-xs font-extrabold text-slate-950 transition hover:brightness-110 sm:text-sm"
          >
            <span>Go to Mini-Games &amp; Finale</span>
            <ArrowRight className="h-4 w-4" />
          </button>
        </div>
      </div>

      {/* ====================================================================
          FRIEND SPOTLIGHT MODAL (FULL WRAPPED PERSONA CARD ON TV)
          ==================================================================== */}
      {selectedFriend && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`${selectedFriend.name} 2026 Wrapped Profile`}
          onClick={() => setSelectedFriend(null)}
          className="fixed inset-0 z-[70] flex items-center justify-center bg-slate-950/90 p-4 backdrop-blur-md sm:p-6"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className={`relative max-h-[92vh] w-full max-w-3xl overflow-y-auto rounded-3xl border border-white/15 p-6 shadow-2xl sm:p-8 ${
              (AURA_STYLES[selectedFriend.auraColor] || AURA_STYLES.emerald).stage
            } wrapped-grain`}
          >
            <div className="relative z-10 space-y-6">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <span
                    className={`inline-block rounded-full border px-3 py-1 text-xs font-extrabold ${
                      (AURA_STYLES[selectedFriend.auraColor] || AURA_STYLES.emerald).badge
                    }`}
                  >
                    2026 WRAPPED SPOTLIGHT · {selectedFriend.nickname}
                  </span>
                  <h3 className="mt-2.5 font-[var(--font-display)] text-3xl font-black text-white sm:text-5xl">
                    {selectedFriend.fullName}
                  </h3>
                  <p className="mt-1 text-sm font-bold text-amber-300 sm:text-lg">
                    <Award className="mr-1.5 inline h-4 w-4" />
                    {selectedFriend.superlative}
                  </p>
                </div>

                <button
                  id="close-friend-modal-btn"
                  type="button"
                  onClick={() => setSelectedFriend(null)}
                  className="inline-flex items-center gap-1 rounded-xl border border-white/15 bg-slate-950/80 px-3 py-1.5 text-xs font-bold text-slate-200 hover:bg-slate-900 hover:text-white"
                >
                  <X className="h-4 w-4" />
                  <span>Close</span>
                </button>
              </div>

              <p className="text-sm leading-relaxed text-slate-200 sm:text-base">
                {selectedFriend.bio}
              </p>

              {/* Key Verified Metrics Grid */}
              <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
                <div className="rounded-2xl border border-white/10 bg-slate-950/75 p-3.5">
                  <MessageSquare className="h-4 w-4 text-[#1ed760]" />
                  <p className="mt-1.5 font-mono text-2xl font-extrabold text-white">
                    {selectedFriend.gcMessages}
                  </p>
                  <p className="text-xs text-slate-400">
                    Main Chat Msgs ({selectedFriend.gcWords.toLocaleString()}w)
                  </p>
                </div>

                <div className="rounded-2xl border border-white/10 bg-slate-950/75 p-3.5">
                  <Layers className="h-4 w-4 text-amber-400" />
                  <p className="mt-1.5 font-mono text-2xl font-extrabold text-white">
                    {selectedFriend.multiverseMessages}
                  </p>
                  <p className="text-xs text-slate-400">
                    Multiverse ({selectedFriend.chatsCount} chats)
                  </p>
                </div>

                <div className="rounded-2xl border border-white/10 bg-slate-950/75 p-3.5">
                  <Heart className="h-4 w-4 text-red-400" />
                  <p className="mt-1.5 font-mono text-2xl font-extrabold text-white">
                    {selectedFriend.reactionsReceived}
                  </p>
                  <p className="text-xs text-slate-400">
                    Reactions Earned ({selectedFriend.laughsReceived} 😆)
                  </p>
                </div>

                <div className="rounded-2xl border border-white/10 bg-slate-950/75 p-3.5">
                  <Clock className="h-4 w-4 text-teal-400" />
                  <p className="mt-1.5 font-mono text-xl font-extrabold text-white">
                    {selectedFriend.medianReply}
                  </p>
                  <p className="text-xs text-slate-400">
                    Median Reply · {selectedFriend.lateNightMsgs} Night-Owl
                  </p>
                </div>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-2 rounded-2xl border border-white/10 bg-slate-950/70 px-4 py-3 text-xs">
                <div className="flex items-center gap-2 text-slate-300">
                  <Camera className="h-4 w-4 text-amber-400" />
                  <span>
                    Media Shared: <strong className="text-white">{selectedFriend.photosShared}</strong>{' '}
                    photos · <strong className="text-white">{selectedFriend.videosShared}</strong>{' '}
                    videos
                  </span>
                </div>
                <div className="flex items-center gap-1.5">
                  <Moon className="h-3.5 w-3.5 text-[#1ed760]" />
                  <span className="text-slate-400">Signature Reactions Given:</span>
                  {selectedFriend.topEmojis.map((em) => (
                    <span
                      key={em}
                      className="rounded-md bg-white/10 px-2 py-0.5 font-mono font-bold text-white"
                    >
                      {em}
                    </span>
                  ))}
                </div>
              </div>

              {/* Verbatim Quotes */}
              <div className="space-y-2.5">
                <p className="text-xs font-extrabold tracking-wider text-amber-300 uppercase">
                  Iconic 2026 Receipts
                </p>
                {selectedFriend.iconicQuotes.map((q) => (
                  <div
                    key={q.text}
                    className="rounded-xl border border-white/10 bg-slate-950/80 p-3.5"
                  >
                    <p className="text-sm font-semibold text-white sm:text-base">“{q.text}”</p>
                    <p className="mt-1 font-mono text-[11px] text-slate-400">{q.meta}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
