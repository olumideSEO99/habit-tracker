export function toDateString(date = new Date()) {
  return date.toISOString().slice(0, 10);
}

export function getStreak(completions) {
  if (!completions.length) return 0;
  const set = new Set(completions);
  const today = toDateString();
  const yesterday = toDateString(new Date(Date.now() - 86400000));

  // Start from today if completed, otherwise from yesterday (grace period)
  let cursor = set.has(today) ? today : (set.has(yesterday) ? yesterday : null);
  if (!cursor) return 0;

  let count = 0;
  let d = new Date(cursor + 'T00:00:00');
  while (set.has(toDateString(d))) {
    count++;
    d = new Date(d.getTime() - 86400000);
  }
  return count;
}

export function getLast7Days() {
  return Array.from({ length: 7 }, (_, i) =>
    toDateString(new Date(Date.now() - (6 - i) * 86400000))
  );
}

export function getCompletionRate(completions, days = 7) {
  const window = getLast7Days();
  const set = new Set(completions);
  const completed = window.filter(d => set.has(d)).length;
  return Math.round((completed / days) * 100);
}
