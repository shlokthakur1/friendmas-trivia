import { useEffect, useState } from 'react';
import {
  ChevronDown,
  ChevronUp,
  Check,
  Crown,
  Pencil,
  RotateCcw,
  Trophy,
} from 'lucide-react';
import { DEFAULT_TEAMS } from '../data/gameData';

const STORAGE_KEY = 'friendsmas_2026_scoreboard_v1';
const COLLAPSED_KEY = 'friendsmas_2026_scoreboard_collapsed_v1';

const TEAM_THEMES = [
  {
    badgeBg: 'bg-red-500/15 text-red-300 border-red-400/25',
    scoreText: 'text-white',
    dot: 'bg-red-400',
  },
  {
    badgeBg: 'bg-emerald-500/15 text-emerald-300 border-emerald-400/25',
    scoreText: 'text-white',
    dot: 'bg-emerald-400',
  },
  {
    badgeBg: 'bg-amber-500/15 text-amber-300 border-amber-400/25',
    scoreText: 'text-white',
    dot: 'bg-amber-400',
  },
];

function formatScore(score) {
  return Number.isInteger(score) ? String(score) : score.toFixed(1).replace(/\.0$/, '');
}

export default function Scoreboard() {
  const [teams, setTeams] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed) && parsed.length === 3) {
          return parsed;
        }
      }
    } catch {
      // Fallback to defaults if storage is unavailable
    }
    return DEFAULT_TEAMS;
  });

  const [isCollapsed, setIsCollapsed] = useState(() => {
    try {
      const saved = localStorage.getItem(COLLAPSED_KEY);
      if (saved !== null) return saved === 'true';
    } catch {
      // Ignore storage read errors
    }
    return typeof window !== 'undefined' ? window.innerWidth < 768 : false;
  });

  const [editingId, setEditingId] = useState(null);
  const [draftName, setDraftName] = useState('');
  const [confirmReset, setConfirmReset] = useState(false);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(teams));
    } catch {
      // Ignore storage quota errors
    }
  }, [teams]);

  useEffect(() => {
    try {
      localStorage.setItem(COLLAPSED_KEY, String(isCollapsed));
    } catch {
      // Ignore storage quota errors
    }
  }, [isCollapsed]);

  const maxScore = Math.max(...teams.map((t) => t.score));
  const hasLeader = maxScore > 0;

  const adjustScore = (teamId, delta) => {
    setTeams((prev) =>
      prev.map((team) => {
        if (team.id !== teamId) return team;
        const nextScore = Math.round((team.score + delta) * 10) / 10;
        return { ...team, score: nextScore };
      })
    );
  };

  const startEditing = (team) => {
    setEditingId(team.id);
    setDraftName(team.name);
  };

  const commitName = (teamId, index) => {
    const trimmed = draftName.trim();
    const fallbackName = DEFAULT_TEAMS[index]?.name || `Team ${index + 1}`;
    setTeams((prev) =>
      prev.map((team) =>
        team.id === teamId ? { ...team, name: trimmed || fallbackName } : team
      )
    );
    setEditingId(null);
  };

  const handleResetScores = () => {
    if (!confirmReset) {
      setConfirmReset(true);
      return;
    }
    setTeams((prev) => prev.map((team) => ({ ...team, score: 0 })));
    setConfirmReset(false);
  };

  return (
    <section
      id="live-team-scoreboard"
      aria-label="Live Team Scoreboard"
      className="border-b border-white/10 bg-[#0d1627]/95 backdrop-blur-md"
    >
      <div className="mx-auto max-w-7xl px-4 py-2.5 sm:px-6 lg:px-8">
        {/* Top bar of scoreboard drawer */}
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-3">
            <div className="flex items-center gap-2 text-xs font-semibold tracking-wider text-amber-400 uppercase">
              <Trophy className="h-4 w-4 text-amber-400" />
              <span>Live Team Scoreboard</span>
            </div>

            {/* Compact pill summary when collapsed */}
            {isCollapsed && (
              <div className="flex flex-wrap items-center gap-2 sm:gap-3">
                {teams.map((team, idx) => {
                  const isLeading = hasLeader && team.score === maxScore;
                  const theme = TEAM_THEMES[idx % TEAM_THEMES.length];
                  return (
                    <div
                      key={team.id}
                      className={`inline-flex items-center gap-2 rounded-lg border px-2.5 py-1 text-xs font-semibold sm:text-sm ${
                        isLeading
                          ? 'border-amber-400/40 bg-amber-500/15 text-amber-100'
                          : 'border-white/10 bg-slate-800/75 text-slate-200'
                      }`}
                    >
                      <span className={`h-2 w-2 rounded-full ${theme.dot}`} />
                      <span className="max-w-[110px] truncate">{team.name}</span>
                      <span className="font-mono font-bold text-white">
                        {formatScore(team.score)}
                      </span>
                      {isLeading && <Crown className="h-3.5 w-3.5 text-amber-400" />}
                    </div>
                  );
                })}
              </div>
            )}
          </div>

          <div className="flex items-center gap-2">
            {!isCollapsed && (
              <div className="flex items-center gap-1.5">
                {confirmReset ? (
                  <>
                    <button
                      id="confirm-reset-scores-btn"
                      type="button"
                      onClick={handleResetScores}
                      className="inline-flex items-center gap-1.5 rounded-lg bg-red-500 px-3 py-1.5 text-xs font-bold text-white shadow-sm transition hover:bg-red-400"
                    >
                      Confirm Reset?
                    </button>
                    <button
                      id="cancel-reset-scores-btn"
                      type="button"
                      onClick={() => setConfirmReset(false)}
                      className="rounded-lg border border-white/15 bg-slate-800 px-2.5 py-1.5 text-xs font-semibold text-slate-300 transition hover:bg-slate-700 hover:text-white"
                    >
                      Cancel
                    </button>
                  </>
                ) : (
                  <button
                    id="reset-scores-btn"
                    type="button"
                    onClick={handleResetScores}
                    className="inline-flex items-center gap-1.5 rounded-lg border border-white/10 bg-slate-800/70 px-2.5 py-1.5 text-xs font-medium text-slate-300 transition hover:border-red-400/40 hover:bg-red-500/15 hover:text-red-200"
                    title="Reset all team scores to 0"
                  >
                    <RotateCcw className="h-3.5 w-3.5" />
                    <span>Reset Scores</span>
                  </button>
                )}
              </div>
            )}

            <button
              id="toggle-scoreboard-drawer-btn"
              type="button"
              onClick={() => {
                setIsCollapsed((prev) => !prev);
                setConfirmReset(false);
              }}
              className="inline-flex items-center gap-1.5 rounded-lg border border-white/10 bg-slate-800/80 px-2.5 py-1.5 text-xs font-semibold text-slate-200 transition hover:bg-slate-700 hover:text-white"
              aria-expanded={!isCollapsed}
            >
              <span>{isCollapsed ? 'Expand Scores' : 'Collapse'}</span>
              {isCollapsed ? (
                <ChevronDown className="h-3.5 w-3.5" />
              ) : (
                <ChevronUp className="h-3.5 w-3.5" />
              )}
            </button>
          </div>
        </div>

        {/* Expanded 3-team interactive grid */}
        {!isCollapsed && (
          <div className="mt-2.5 grid grid-cols-1 gap-3 md:grid-cols-3">
            {teams.map((team, idx) => {
              const isLeading = hasLeader && team.score === maxScore;
              const isEditing = editingId === team.id;
              const theme = TEAM_THEMES[idx % TEAM_THEMES.length];

              return (
                <div
                  key={team.id}
                  id={`scoreboard-card-${team.id}`}
                  className={`flex flex-col justify-between rounded-xl border px-4 py-3 transition ${
                    isLeading
                      ? 'border-amber-400/35 bg-gradient-to-b from-amber-500/10 to-slate-900/90 shadow-lg shadow-black/30'
                      : 'border-white/10 bg-slate-900/75'
                  }`}
                >
                  <div className="flex items-center justify-between gap-3">
                    <div className="min-w-0 flex-1">
                      {isEditing ? (
                        <form
                          onSubmit={(e) => {
                            e.preventDefault();
                            commitName(team.id, idx);
                          }}
                          className="flex items-center gap-1.5"
                        >
                          <input
                            id={`edit-team-input-${team.id}`}
                            type="text"
                            value={draftName}
                            maxLength={28}
                            autoFocus
                            onChange={(e) => setDraftName(e.target.value)}
                            onBlur={() => commitName(team.id, idx)}
                            onKeyDown={(e) => {
                              if (e.key === 'Escape') setEditingId(null);
                            }}
                            className="w-full rounded-lg border border-amber-400/60 bg-slate-950 px-2.5 py-1 text-base font-bold text-white outline-none focus:ring-2 focus:ring-amber-400/40"
                          />
                          <button
                            type="submit"
                            className="rounded-lg bg-amber-500 p-1.5 text-slate-950 hover:bg-amber-400"
                            aria-label="Save team name"
                          >
                            <Check className="h-4 w-4" />
                          </button>
                        </form>
                      ) : (
                        <div className="flex items-center gap-2">
                          <span
                            className={`inline-block h-2.5 w-2.5 shrink-0 rounded-full ${theme.dot}`}
                          />
                          <button
                            id={`edit-team-name-${team.id}`}
                            type="button"
                            onClick={() => startEditing(team)}
                            className="group inline-flex max-w-full items-center gap-1.5 text-left text-base font-bold tracking-tight text-white transition hover:text-amber-300 sm:text-lg"
                            title="Click to rename team"
                          >
                            <span className="truncate">{team.name}</span>
                            <Pencil className="h-3.5 w-3.5 shrink-0 text-slate-400 opacity-60 transition group-hover:text-amber-300 group-hover:opacity-100" />
                          </button>
                          {isLeading && (
                            <span className="inline-flex items-center gap-1 rounded-full bg-amber-500/20 px-2 py-0.5 text-[11px] font-bold text-amber-300">
                              <Crown className="h-3 w-3" />
                              1st
                            </span>
                          )}
                        </div>
                      )}
                    </div>

                    <div
                      className={`font-mono text-3xl font-bold tracking-tight tabular-nums sm:text-4xl ${theme.scoreText}`}
                    >
                      {formatScore(team.score)}
                    </div>
                  </div>

                  {/* Quick Score Adjustment Controls */}
                  <div className="mt-2.5 flex flex-wrap items-center justify-between gap-1.5 border-t border-white/8 pt-2.5">
                    <div className="flex flex-wrap items-center gap-1.5">
                      {[1, 2, 5].map((pts) => (
                        <button
                          key={pts}
                          id={`score-add-${pts}-${team.id}`}
                          type="button"
                          onClick={() => adjustScore(team.id, pts)}
                          className="rounded-lg border border-amber-400/25 bg-amber-500/15 px-2.5 py-1 font-mono text-xs font-bold text-amber-200 transition hover:bg-amber-500 hover:text-slate-950 active:scale-95 sm:px-3 sm:text-sm"
                        >
                          +{pts}
                        </button>
                      ))}
                      <button
                        id={`score-add-half-${team.id}`}
                        type="button"
                        onClick={() => adjustScore(team.id, 0.5)}
                        className="rounded-lg border border-white/12 bg-slate-800/90 px-2 py-1 font-mono text-xs font-semibold text-slate-200 transition hover:bg-slate-700 hover:text-white active:scale-95"
                        title="Add 0.5 pt (handy for 2.5 pt Silent Line-Up)"
                      >
                        +0.5
                      </button>
                    </div>

                    <button
                      id={`score-sub-1-${team.id}`}
                      type="button"
                      onClick={() => adjustScore(team.id, -1)}
                      className="rounded-lg border border-red-400/25 bg-red-500/12 px-2.5 py-1 font-mono text-xs font-bold text-red-300 transition hover:bg-red-500 hover:text-white active:scale-95 sm:px-3 sm:text-sm"
                    >
                      -1
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}
