import { useHabits } from './hooks/useHabits';
import Dashboard from './components/Dashboard';
import HabitList from './components/HabitList';
import './index.css';

export default function App() {
  const { habits, addHabit, toggleCompletion, deleteHabit } = useHabits();

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-2xl mx-auto px-4 py-10">
        <Dashboard habits={habits} />
        <HabitList
          habits={habits}
          onToggle={toggleCompletion}
          onAdd={addHabit}
          onDelete={deleteHabit}
        />
      </div>
    </div>
  );
}
