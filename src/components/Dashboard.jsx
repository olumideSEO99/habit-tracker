import { getStreak, getLast7Days } from '../utils/streaks';

const COLORS = {
  violet: 'bg-violet-500',
  sky: 'bg-sky-500',
  emerald: 'bg-emerald-500',
  amber: 'bg-amber-500',
  rose: 'bg-rose-500',
  indigo: 'bg-indigo-500',
};

function StatCard({ label, value, sub }) {
  return (
    <div className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100 flex flex-col gap-1">
      <span className="text-3xl font-bold text-gray-800">{value}</span>
      <span className="text-sm font-medium text-gray-500">{label}</span>
      {sub && <span className="text-xs text-gray-400">{sub}</span>}
    </div>
  );
}

export default function Dashboard({ habits }) {
  const today = new Date().toISOString().slice(0, 10);
  const last7 = getLast7Days();

  const completedToday = habits.filter(h => h.completions.includes(today)).length;
  const bestStreak = habits.reduce((max, h) => Math.max(max, getStreak(h.completions)), 0);

  const overallRate = habits.length === 0 ? 0 : Math.round(
    habits.reduce((sum, h) => {
      const set = new Set(h.completions);
      return sum + last7.filter(d => set.has(d)).length;
    }, 0) / (habits.length * 7) * 100
  );

  return (
    <div className="mb-8">
      <h1 className="text-3xl font-bold text-gray-800 mb-1">Habit Tracker</h1>
      <p className="text-gray-400 text-sm mb-6">
        {new Date().toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' })}
      </p>

      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-6">
        <StatCard label="Total Habits" value={habits.length} />
        <StatCard
          label="Done Today"
          value={`${completedToday}/${habits.length}`}
          sub={habits.length > 0 ? `${Math.round(completedToday / habits.length * 100)}% complete` : ''}
        />
        <StatCard label="Best Streak" value={`${bestStreak}d`} sub="consecutive days" />
        <StatCard label="7-Day Rate" value={`${overallRate}%`} sub="avg completion" />
      </div>

      {habits.length > 0 && (
        <div className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100">
          <h2 className="text-sm font-semibold text-gray-500 uppercase tracking-wide mb-4">
            Last 7 Days
          </h2>
          <div className="flex flex-col gap-3">
            {habits.map(h => {
              const set = new Set(h.completions);
              const rate = last7.filter(d => set.has(d)).length / 7;
              const colorBg = COLORS[h.color] ?? 'bg-violet-500';
              return (
                <div key={h.id} className="flex items-center gap-3">
                  <div className={`w-2.5 h-2.5 rounded-full flex-shrink-0 ${colorBg}`} />
                  <span className="text-sm text-gray-700 w-40 truncate">{h.name}</span>
                  <div className="flex gap-1 flex-1">
                    {last7.map(d => (
                      <div
                        key={d}
                        title={d}
                        className={`flex-1 h-3 rounded-sm ${set.has(d) ? colorBg : 'bg-gray-100'}`}
                      />
                    ))}
                  </div>
                  <span className="text-xs text-gray-400 w-8 text-right">{Math.round(rate * 100)}%</span>
                </div>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}
