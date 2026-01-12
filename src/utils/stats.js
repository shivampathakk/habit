import { lastNDaysKeys } from "./date";

/**
 * completions: array of {habitId, userId, date, done}
 */
export function habitCompletionMap(completions) {
  const map = {};
  for (const c of completions || []) {
    if (!map[c.habitId]) map[c.habitId] = {};
    map[c.habitId][c.date] = !!c.done;
  }
  return map;
}

export function currentStreakForHabit(habitId, completionMap) {
  const keys = lastNDaysKeys(365); // enough for streak
  let streak = 0;
  for (let i = 0; i < keys.length; i++) {
    const day = keys[i];
    const done = completionMap?.[habitId]?.[day];
    if (done) streak += 1;
    else break;
  }
  return streak;
}

export function bestStreakForHabit(habitId, completionMap) {
  const keys = lastNDaysKeys(365).slice().reverse(); // oldest -> newest
  let best = 0;
  let cur = 0;
  for (const day of keys) {
    const done = completionMap?.[habitId]?.[day];
    if (done) {
      cur += 1;
      if (cur > best) best = cur;
    } else {
      cur = 0;
    }
  }
  return best;
}

export function completionRateForHabit(habitId, completionMap, days) {
  const keys = lastNDaysKeys(days);
  let done = 0;
  for (const day of keys) {
    if (completionMap?.[habitId]?.[day]) done += 1;
  }
  return { done, total: days, pct: days ? Math.round((done / days) * 100) : 0 };
}
