// Tracks consecutive-day visits to Pulse — a lightweight return-visit hook,
// separate from the chat-streak system in sparkFlowEngine.ts (which tracks
// per-conversation activity, not app-wide daily visits).

const STREAK_KEY = 'skrimchat_pulse_streak';

export interface PulseStreakState {
  count: number;
  lastVisitDate: string; // YYYY-MM-DD
  longestStreak: number;
  isNewToday: boolean; // true if this load just incremented the streak
  atRisk: boolean; // true if the streak will break unless Pulse is opened today (always false right after a visit)
}

function todayStr(): string {
  return new Date().toISOString().slice(0, 10);
}

function daysBetween(a: string, b: string): number {
  const dA = new Date(a + 'T00:00:00');
  const dB = new Date(b + 'T00:00:00');
  return Math.round((dB.getTime() - dA.getTime()) / 86400000);
}

/**
 * Call once per Pulse screen mount. Reads the saved streak, advances it if
 * a new day has started (or resets it if a day was missed), persists, and
 * returns the resulting state — including whether today's visit is what
 * just pushed the streak forward (for a small celebratory pulse in the UI).
 */
export function registerPulseVisit(): PulseStreakState {
  const today = todayStr();
  let saved: { count: number; lastVisitDate: string; longestStreak: number };
  try {
    saved = JSON.parse(localStorage.getItem(STREAK_KEY) || 'null') || { count: 0, lastVisitDate: '', longestStreak: 0 };
  } catch {
    saved = { count: 0, lastVisitDate: '', longestStreak: 0 };
  }

  if (saved.lastVisitDate === today) {
    // Already counted today — no change.
    return { count: saved.count, lastVisitDate: today, longestStreak: saved.longestStreak, isNewToday: false, atRisk: false };
  }

  const gap = saved.lastVisitDate ? daysBetween(saved.lastVisitDate, today) : null;
  let newCount: number;
  if (gap === 1) {
    newCount = saved.count + 1; // consecutive day
  } else {
    newCount = 1; // first visit ever, or streak broken — restart at 1
  }

  const longestStreak = Math.max(saved.longestStreak, newCount);
  const next = { count: newCount, lastVisitDate: today, longestStreak };
  try {
    localStorage.setItem(STREAK_KEY, JSON.stringify(next));
  } catch {}

  return { ...next, isNewToday: true, atRisk: false };
}
