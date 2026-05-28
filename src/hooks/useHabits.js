import { useState, useEffect } from 'react';
import { toDateString } from '../utils/streaks';

const STORAGE_KEY = 'habit-tracker-habits';

function load() {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEY)) ?? [];
  } catch {
    return [];
  }
}

export function useHabits() {
  const [habits, setHabits] = useState(load);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(habits));
  }, [habits]);

  function addHabit(name, color) {
    setHabits(prev => [...prev, {
      id: crypto.randomUUID(),
      name,
      color,
      createdAt: toDateString(),
      completions: [],
    }]);
  }

  function toggleCompletion(id) {
    const today = toDateString();
    setHabits(prev => prev.map(h => {
      if (h.id !== id) return h;
      const has = h.completions.includes(today);
      return {
        ...h,
        completions: has
          ? h.completions.filter(d => d !== today)
          : [...h.completions, today],
      };
    }));
  }

  function deleteHabit(id) {
    setHabits(prev => prev.filter(h => h.id !== id));
  }

  return { habits, addHabit, toggleCompletion, deleteHabit };
}
