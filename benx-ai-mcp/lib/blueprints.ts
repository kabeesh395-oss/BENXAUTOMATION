export type Beat = { name: string; share: number; purpose: string };

export function buildShortsTimeline(durationSeconds: number, beats: Beat[]) {
  let elapsed = 0;
  return beats.map((beat, index) => {
    const seconds = index === beats.length - 1
      ? durationSeconds - elapsed
      : Math.round(durationSeconds * beat.share);
    const start = elapsed;
    elapsed += seconds;
    return { start, end: elapsed, name: beat.name, purpose: beat.purpose };
  });
}

export function estimateRuntime(script: string, paceWpm = 145) {
  const words = script.trim().split(/\\s+/).filter(Boolean).length;
  const seconds = Math.round((words / paceWpm) * 60);
  return { words, paceWpm, seconds, minutes: Math.floor(seconds / 60), remainingSeconds: seconds % 60 };
}

export function clamp(value: number, min: number, max: number) {
  return Math.min(max, Math.max(min, value));
}
