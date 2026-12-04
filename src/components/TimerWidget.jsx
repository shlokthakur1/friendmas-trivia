import { useCallback, useEffect, useRef, useState } from 'react';
import {
  Eye,
  EyeOff,
  Flag,
  Pause,
  Play,
  RotateCcw,
  Timer,
  Volume2,
  VolumeX,
} from 'lucide-react';
import { TIMER_PRESETS } from '../data/gameData';

function playCompletionChime() {
  try {
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return;
    const ctx = new AudioCtx();
    const notes = [523.25, 659.25, 783.99, 1046.5]; // C5 E5 G5 C6 festive chord arpeggio
    notes.forEach((freq, i) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(freq, ctx.currentTime + i * 0.12);
      gain.gain.setValueAtTime(0.001, ctx.currentTime + i * 0.12);
      gain.gain.exponentialRampToValueAtTime(0.22, ctx.currentTime + i * 0.12 + 0.03);
      gain.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + i * 0.12 + 0.55);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(ctx.currentTime + i * 0.12);
      osc.stop(ctx.currentTime + i * 0.12 + 0.6);
    });
  } catch {
    // Ignore audio context restrictions
  }
}

function formatCountdown(ms, showTenths = false) {
  const clamped = Math.max(0, ms);
  const totalSeconds = Math.floor(clamped / 1000);
  const minutes = Math.floor(totalSeconds / 60);
  const seconds = totalSeconds % 60;
  const tenths = Math.floor((clamped % 1000) / 100);
  const mm = String(minutes).padStart(2, '0');
  const ss = String(seconds).padStart(2, '0');
  return showTenths ? `${mm}:${ss}.${tenths}` : `${mm}:${ss}`;
}

function formatHundredths(ms) {
  const seconds = Math.floor(ms / 1000);
  const hundredths = Math.floor((ms % 1000) / 10);
  return `${seconds}.${String(hundredths).padStart(2, '0')}s`;
}

export default function TimerWidget({ initialPresetId = TIMER_PRESETS[0].id }) {
  const [selectedPresetId, setSelectedPresetId] = useState(initialPresetId);
  const [isRunning, setIsRunning] = useState(false);
  const [elapsedMs, setElapsedMs] = useState(0);
  const [blindMaskEnabled, setBlindMaskEnabled] = useState(true);
  const [soundEnabled, setSoundEnabled] = useState(true);
  const [laps, setLaps] = useState([]);
  const [hasFinished, setHasFinished] = useState(false);

  const rafRef = useRef(null);
  const startPerfRef = useRef(0);
  const accumulatedMsRef = useRef(0);
  const soundEnabledRef = useRef(soundEnabled);

  useEffect(() => {
    soundEnabledRef.current = soundEnabled;
  }, [soundEnabled]);

  const activePreset =
    TIMER_PRESETS.find((p) => p.id === selectedPresetId) || TIMER_PRESETS[0];
  const isBlindCountMode = activePreset.mode === 'blind-count';

  const stopLoop = useCallback(() => {
    if (rafRef.current) {
      cancelAnimationFrame(rafRef.current);
      rafRef.current = null;
    }
  }, []);

  const selectPreset = useCallback(
    (presetId) => {
      stopLoop();
      setSelectedPresetId(presetId);
      setIsRunning(false);
      setElapsedMs(0);
      accumulatedMsRef.current = 0;
      setLaps([]);
      setHasFinished(false);
      if (presetId === 'blind-count-10s') {
        setBlindMaskEnabled(true);
      }
    },
    [stopLoop]
  );

  useEffect(() => {
    if (!isRunning) {
      stopLoop();
      return undefined;
    }

    startPerfRef.current = performance.now();

    const tick = (now) => {
      const nextElapsed = accumulatedMsRef.current + (now - startPerfRef.current);

      if (!isBlindCountMode && nextElapsed >= activePreset.durationMs) {
        setElapsedMs(activePreset.durationMs);
        accumulatedMsRef.current = activePreset.durationMs;
        setIsRunning(false);
        setHasFinished(true);
        if (soundEnabledRef.current) {
          playCompletionChime();
        }
        return;
      }

      setElapsedMs(nextElapsed);
      rafRef.current = requestAnimationFrame(tick);
    };

    rafRef.current = requestAnimationFrame(tick);
    return stopLoop;
  }, [isRunning, isBlindCountMode, activePreset.durationMs, stopLoop]);

  const handleStartPause = () => {
    if (isRunning) {
      accumulatedMsRef.current = elapsedMs;
      setIsRunning(false);
      return;
    }

    // If countdown already completed, restart cleanly from 0
    if (!isBlindCountMode && elapsedMs >= activePreset.durationMs) {
      accumulatedMsRef.current = 0;
      setElapsedMs(0);
      setHasFinished(false);
    }
    setIsRunning(true);
  };

  const handleReset = () => {
    stopLoop();
    setIsRunning(false);
    setElapsedMs(0);
    accumulatedMsRef.current = 0;
    setLaps([]);
    setHasFinished(false);
  };

  const handleMarkStandUp = () => {
    if (!isBlindCountMode) return;
    const currentMs = elapsedMs;
    const diffMs = Math.abs(currentMs - activePreset.targetMs);
    setLaps((prev) => [
      ...prev,
      {
        id: `${Date.now()}-${prev.length + 1}`,
        order: prev.length + 1,
        timeMs: currentMs,
        diffMs,
      },
    ]);
  };

  const remainingMs = isBlindCountMode
    ? 0
    : Math.max(0, activePreset.durationMs - elapsedMs);

  const progressPct = isBlindCountMode
    ? Math.min(100, (elapsedMs / (activePreset.targetMs * 1.5)) * 100)
    : Math.min(100, (elapsedMs / activePreset.durationMs) * 100);

  const showTenths = !isBlindCountMode && activePreset.durationMs <= 120 * 1000;
  const digitsHidden = isBlindCountMode && isRunning && blindMaskEnabled;

  // Determine closest stand-up attempt in 10.00s Blind Count
  const bestLapId =
    laps.length > 0
      ? laps.reduce((best, item) => (item.diffMs < best.diffMs ? item : best), laps[0]).id
      : null;

  return (
    <section
      id="mini-game-timer-widget"
      aria-label="Mini-Game Countdown and Stopwatch Timer"
      className="festive-surface overflow-hidden rounded-2xl p-5 sm:p-7"
    >
      {/* Header & Preset Selector Buttons */}
      <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-center">
        <div>
          <div className="flex items-center gap-2 text-xs font-bold tracking-wider text-amber-400 uppercase">
            <Timer className="h-4 w-4" />
            <span>Built-In Arena Timer &amp; Precision Stopwatch</span>
          </div>
          <p className="mt-1 text-sm text-slate-300">{activePreset.description}</p>
        </div>

        {/* Preset Selector Pills */}
        <div className="flex flex-wrap gap-2" role="group" aria-label="Timer presets">
          {TIMER_PRESETS.map((preset) => {
            const isSelected = preset.id === selectedPresetId;
            return (
              <button
                key={preset.id}
                id={`timer-preset-${preset.id}`}
                type="button"
                onClick={() => selectPreset(preset.id)}
                className={`rounded-xl px-3.5 py-2 text-xs font-bold transition sm:text-sm ${
                  isSelected
                    ? 'bg-amber-500 text-slate-950 shadow-md shadow-amber-500/20'
                    : 'border border-white/12 bg-slate-900/80 text-slate-200 hover:border-amber-400/40 hover:text-white'
                }`}
              >
                {preset.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Giant TV-Friendly Clock Display */}
      <div
        className={`mt-5 rounded-2xl border px-6 py-7 text-center transition sm:py-9 ${
          hasFinished
            ? 'border-red-400/50 bg-red-500/15'
            : 'border-white/10 bg-slate-950/75'
        }`}
      >
        {digitsHidden ? (
          <div className="py-3">
            <p className="font-mono text-3xl font-bold tracking-tight text-amber-300 sm:text-5xl">
              ??.??s — COUNTING LIVE
            </p>
            <p className="mt-2 text-sm font-medium text-slate-300 sm:text-base">
              Eyes closed! Stand up at exact <span className="font-bold text-white">10.00s</span>.
              Pause or toggle &ldquo;Show Clock&rdquo; when everyone is standing!
            </p>
          </div>
        ) : (
          <div>
            <div
              id="timer-main-readout"
              className={`font-mono text-6xl font-bold tracking-tight tabular-nums sm:text-7xl md:text-8xl ${
                hasFinished ? 'text-red-300' : 'text-white'
              }`}
            >
              {isBlindCountMode
                ? formatHundredths(elapsedMs)
                : formatCountdown(remainingMs, showTenths)}
            </div>
            {hasFinished && (
              <p className="mt-2 text-lg font-extrabold tracking-wide text-amber-300 uppercase sm:text-xl">
                Time&rsquo;s Up! Hands Off / Tools Down!
              </p>
            )}
            {isBlindCountMode && !isRunning && elapsedMs > 0 && (
              <p className="mt-2 font-mono text-sm font-semibold text-amber-300 sm:text-base">
                Target: 10.00s · Difference:{' '}
                {(Math.abs(elapsedMs - activePreset.targetMs) / 1000).toFixed(2)}s
              </p>
            )}
          </div>
        )}

        {/* Progress Bar (hidden while Blind Mask is active so nobody gauges progress) */}
        {!digitsHidden && (
          <div className="mx-auto mt-5 h-2.5 max-w-2xl overflow-hidden rounded-full bg-slate-800">
            <div
              className={`h-full rounded-full transition-[width] duration-75 ${
                hasFinished ? 'bg-red-500' : 'bg-amber-400'
              }`}
              style={{ width: `${progressPct}%` }}
            />
          </div>
        )}

        {/* Primary Action Controls */}
        <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
          <button
            id="timer-start-pause-btn"
            type="button"
            onClick={handleStartPause}
            className={`inline-flex items-center gap-2 rounded-xl px-6 py-3 text-base font-extrabold transition active:scale-95 sm:px-8 sm:text-lg ${
              isRunning
                ? 'bg-red-500 text-white hover:bg-red-400'
                : 'bg-amber-500 text-slate-950 hover:bg-amber-400'
            }`}
          >
            {isRunning ? (
              <>
                <Pause className="h-5 w-5" />
                <span>{isBlindCountMode ? 'Stop & Reveal' : 'Pause'}</span>
              </>
            ) : (
              <>
                <Play className="h-5 w-5" />
                <span>
                  {elapsedMs > 0 && !hasFinished
                    ? 'Resume'
                    : isBlindCountMode
                      ? 'Start "GO!"'
                      : 'Start Timer'}
                </span>
              </>
            )}
          </button>

          {isBlindCountMode && (
            <button
              id="timer-mark-standup-btn"
              type="button"
              onClick={handleMarkStandUp}
              disabled={!isRunning && elapsedMs === 0}
              className="inline-flex items-center gap-2 rounded-xl border border-emerald-400/35 bg-emerald-500/20 px-5 py-3 text-base font-bold text-emerald-200 transition hover:bg-emerald-500 hover:text-slate-950 disabled:cursor-not-allowed disabled:opacity-40"
            >
              <Flag className="h-5 w-5" />
              <span>Mark Stand-Up</span>
            </button>
          )}

          <button
            id="timer-reset-btn"
            type="button"
            onClick={handleReset}
            className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-slate-800/90 px-5 py-3 text-base font-semibold text-slate-200 transition hover:bg-slate-700 hover:text-white"
          >
            <RotateCcw className="h-4 w-4" />
            <span>Reset</span>
          </button>

          {isBlindCountMode ? (
            <button
              id="timer-blind-mask-toggle"
              type="button"
              onClick={() => setBlindMaskEnabled((prev) => !prev)}
              className={`inline-flex items-center gap-2 rounded-xl border px-4 py-3 text-sm font-semibold transition ${
                blindMaskEnabled
                  ? 'border-amber-400/35 bg-amber-500/15 text-amber-200'
                  : 'border-white/15 bg-slate-800/80 text-slate-300 hover:text-white'
              }`}
              title="Hide live stopwatch numbers on TV while players count to 10.00s"
            >
              {blindMaskEnabled ? (
                <>
                  <EyeOff className="h-4 w-4" />
                  <span>Blind TV Screen: ON</span>
                </>
              ) : (
                <>
                  <Eye className="h-4 w-4" />
                  <span>Show Live Digits</span>
                </>
              )}
            </button>
          ) : (
            <button
              id="timer-sound-toggle"
              type="button"
              onClick={() => setSoundEnabled((prev) => !prev)}
              className="inline-flex items-center gap-2 rounded-xl border border-white/12 bg-slate-800/80 px-4 py-3 text-sm font-semibold text-slate-300 transition hover:bg-slate-700 hover:text-white"
              title="Toggle completion bell sound"
            >
              {soundEnabled ? (
                <>
                  <Volume2 className="h-4 w-4 text-amber-400" />
                  <span>Chime On</span>
                </>
              ) : (
                <>
                  <VolumeX className="h-4 w-4 text-slate-400" />
                  <span>Muted</span>
                </>
              )}
            </button>
          )}
        </div>
      </div>

      {/* Recorded Stand-Up Timestamps for 10.00s Blind Count */}
      {isBlindCountMode && laps.length > 0 && !digitsHidden && (
        <div className="mt-4 rounded-xl border border-white/10 bg-slate-900/75 p-4">
          <div className="mb-2.5 flex items-center justify-between">
            <span className="text-xs font-bold tracking-wider text-slate-300 uppercase">
              Recorded Stand-Up Timestamps (Closest to 10.00s Wins)
            </span>
            <span className="text-xs text-slate-400">{laps.length} marked</span>
          </div>
          <div className="flex flex-wrap gap-2">
            {laps.map((lap) => {
              const isClosest = lap.id === bestLapId;
              return (
                <div
                  key={lap.id}
                  className={`inline-flex items-center gap-2 rounded-lg border px-3 py-1.5 font-mono text-sm ${
                    isClosest
                      ? 'border-amber-400/50 bg-amber-500/20 font-bold text-amber-200'
                      : 'border-white/10 bg-slate-950/70 text-slate-200'
                  }`}
                >
                  <span className="text-xs text-slate-400">#{lap.order}</span>
                  <span>{formatHundredths(lap.timeMs)}</span>
                  <span className="text-xs text-slate-400">
                    (Δ {(lap.diffMs / 1000).toFixed(2)}s)
                  </span>
                  {isClosest && (
                    <span className="rounded bg-amber-400 px-1.5 py-0.5 font-sans text-[10px] font-extrabold text-slate-950 uppercase">
                      Closest
                    </span>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      )}
    </section>
  );
}
