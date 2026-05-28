import { useState } from 'react';
import { getStreak, getLast7Days } from '../utils/streaks';

const COLOR_BG = {
  violet: 'bg-violet-500',
  sky: 'bg-sky-500',
  emerald: 'bg-emerald-500',
  amber: 'bg-amber-500',
  rose: 'bg-rose-500',
  indigo: 'bg-indigo-500',
};

const COLOR_RING = {
  violet: 'ring-violet-400',
  sky: 'ring-sky-400',
  emerald: 'ring-emerald-400',
  amber: 'ring-amber-400',
  rose: 'ring-rose-400',
  indigo: 'ring-indigo-400',
};

const COLOR_CHECK = {
  violet: 'bg-violet-500 border-violet-500',
  sky: 'bg-sky-500 border-sky-500',
  emerald: 'bg-emerald-500 border-emerald-500',
  amber: 'bg-amber-500 border-amber-500',
  rose: 'bg-rose-500 border-rose-500',
  indigo: 'bg-indigo-500 border-indigo-500',
};

export default function HabitCard({ habit, onToggle, onDelete }) {
  const [hovered, setHovered] = useState(false);
  const today = new Date().toISOString().slice(0, 10);
  const done = habit.completions.includes(today);
  const streak = getStreak(habit.completions);
  const last7 = getLast7Days();
  const set = new Set(habit.completions);

  const colorBg = COLOR_BG[habit.color] ?? 'bg-violet-500';
  const colorRing = COLOR_RING[habit.color] ?? 'ring-violet-400';
  const colorCheck = COLOR_CHECK[habit.color] ?? 'bg-violet-500 border-violet-500';

  return (
    <div
      className="bg-white rounded-2xl px-5 py-4 shadow-sm border border-gray-100 flex items-center gap-4 group"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      {/* Completion checkbox */}
      <button
        onClick={() => onToggle(habit.id)}
        className={`w-7 h-7 rounded-full border-2 flex items-center justify-center flex-shrink-0 transition-all duration-150
          ${done ? `${colorCheck} shadow-sm` : `border-gray-300 hover:${colorRing} hover:ring-2 hover:ring-offset-1`}`}
        aria-label={done ? 'Mark incomplete' : 'Mark complete'}
      >
        {done && (
          <svg className="w-4 h-4 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
          </svg>
        )}
      </button>

      {/* Name */}
      <div className="flex items-center gap-2 flex-1 min-w-0">
        <div className={`w-2.5 h-2.5 rounded-full flex-shrink-0 ${colorBg}`} />
        <span className={`text-base font-medium truncate ${done ? 'line-through text-gray-400' : 'text-gray-800'}`}>
          {habit.name}
        </span>
      </div>

      {/* 7-day dots */}
      <div className="hidden sm:flex gap-1 items-center">
        {last7.map(d => (
          <div
            key={d}
            title={d}
            className={`w-3 h-3 rounded-full ${set.has(d) ? colorBg : 'bg-gray-100'}`}
          />
        ))}
      </div>

      {/* Streak */}
      <div className="flex items-center gap-1 flex-shrink-0 w-14 justify-end">
        {streak > 0 && <span className="text-sm">🔥</span>}
        <span className="text-sm font-semibold text-gray-500">{streak > 0 ? `${streak}d` : '—'}</span>
      </div>

      {/* Delete */}
      <button
        onClick={() => onDelete(habit.id)}
        className={`flex-shrink-0 text-gray-300 hover:text-rose-400 transition-opacity duration-150 ${hovered ? 'opacity-100' : 'opacity-0'}`}
        aria-label="Delete habit"
      >
        <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
        </svg>
      </button>
    </div>
  );
}
