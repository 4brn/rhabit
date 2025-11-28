import { useAuth } from '../context/AuthContext';
import { Link } from 'react-router';
import { PlusCircle } from 'lucide-react';

export default function Dashboard() {
  const { user } = useAuth();

  return (
    <div className="space-y-6">
      <div className="hero min-h-[30vh] bg-base-200 rounded-box">
        <div className="hero-content text-center">
          <div className="max-w-md">
            <h1 className="text-5xl font-bold">Hello, {user?.name || 'User'}!</h1>
            <p className="py-6">
              Welcome to your Rhabit dashboard. Start tracking your habits and achievements today.
            </p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {/* Habits Widget */}
        <Link to="/dashboard/habits/create" className="card bg-base-100 shadow-xl hover:shadow-2xl transition-shadow cursor-pointer border border-base-200">
          <div className="card-body items-center text-center">
            <PlusCircle className="w-12 h-12 text-primary mb-2" />
            <h2 className="card-title">Create New Habit</h2>
            <p>Start a new journey by adding a habit to track.</p>
          </div>
        </Link>
      </div>
    </div>
  );
}
