import { useState } from 'react';

const COLORS = [
  { name: 'violet', bg: 'bg-violet-500', ring: 'ring-violet-400' },
  { name: 'sky', bg: 'bg-sky-500', ring: 'ring-sky-400' },
  { name: 'emerald', bg: 'bg-emerald-500', ring: 'ring-emerald-400' },
  { name: 'amber', bg: 'bg-amber-500', ring: 'ring-amber-400' },
  { name: 'rose', bg: 'bg-rose-500', ring: 'ring-rose-400' },
  { name: 'indigo', bg: 'bg-indigo-500', ring: 'ring-indigo-400' },
];

export default function AddHabitModal({ onAdd, onClose }) {
  const [name, setName] = useState('');
  const [color, setColor] = useState('violet');

  function handleSubmit(e) {
    e.preventDefault();
    const trimmed = name.trim();
    if (!trimmed) return;
    onAdd(trimmed, color);
    onClose();
  }

  return (
    <div
      className="fixed inset-0 bg-black/40 backdrop-blur-sm flex items-center justify-center z-50 p-4"
      onClick={e => e.target === e.currentTarget && onClose()}
    >
      <div className="bg-white rounded-2xl shadow-xl w-full max-w-sm p-6">
        <h2 className="text-xl font-bold text-gray-800 mb-5">New Habit</h2>
        <form onSubmit={handleSubmit} className="flex flex-col gap-5">
          <div>
            <label className="block text-sm font-medium text-gray-600 mb-1.5">Name</label>
            <input
              autoFocus
              type="text"
              value={name}
              onChange={e => setName(e.target.value)}
              placeholder="e.g. Morning run, Read 20 pages…"
              className="w-full rounded-xl border border-gray-200 px-4 py-2.5 text-gray-800 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-violet-400 focus:border-transparent"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-600 mb-2">Color</label>
            <div className="flex gap-3">
              {COLORS.map(c => (
                <button
                  key={c.name}
                  type="button"
                  onClick={() => setColor(c.name)}
                  className={`w-8 h-8 rounded-full ${c.bg} transition-all duration-100
                    ${color === c.name ? `ring-2 ring-offset-2 ${c.ring}` : 'opacity-60 hover:opacity-90'}`}
                  aria-label={c.name}
                />
              ))}
            </div>
          </div>

          <div className="flex gap-3 pt-1">
            <button
              type="button"
              onClick={onClose}
              className="flex-1 rounded-xl border border-gray-200 py-2.5 text-sm font-medium text-gray-500 hover:bg-gray-50 transition-colors"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={!name.trim()}
              className="flex-1 rounded-xl bg-violet-500 py-2.5 text-sm font-medium text-white hover:bg-violet-600 disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
            >
              Add Habit
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
