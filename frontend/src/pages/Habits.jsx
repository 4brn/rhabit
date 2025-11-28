import { useLiveQuery } from 'dexie-react-hooks';
import { db } from '../lib/db';
import { toggleEntry, getCompletedHabits } from '../lib/db/entries';
import { Link } from 'react-router';
import { Plus, Check, Calendar } from 'lucide-react';
import { useState, useEffect } from 'react';

export default function Habits() {
    const habits = useLiveQuery(() => db.habits.toArray());
    const categories = useLiveQuery(() => db.categories.toArray());
    const [completedHabits, setCompletedHabits] = useState(new Set());
    const today = new Date().toISOString().split('T')[0];

    useEffect(() => {
        const fetchCompleted = async () => {
            const completed = await getCompletedHabits(today);
            setCompletedHabits(completed);
        };
        fetchCompleted();
    }, [today]);

    const handleToggle = async (habitId) => {
        await toggleEntry(habitId, today);
        const completed = await getCompletedHabits(today);
        setCompletedHabits(completed);
    };

    const getCategoryName = (id) => {
        return categories?.find(c => c.id === id)?.title || 'Uncategorized';
    };

    return (
        <div className="container mx-auto p-4 max-w-4xl">
            <div className="flex justify-between items-center mb-8">
                <div>
                    <h1 className="text-3xl font-bold">My Habits</h1>
                    <p className="text-base-content/70 flex items-center gap-2 mt-1">
                        <Calendar className="w-4 h-4" /> {today}
                    </p>
                </div>
                <Link to="/dashboard/habits/create" className="btn btn-primary">
                    <Plus className="w-4 h-4 mr-2" />
                    New Habit
                </Link>
            </div>

            <div className="grid gap-4">
                {habits?.length === 0 && (
                    <div className="text-center py-12 bg-base-200 rounded-box">
                        <h3 className="text-xl font-semibold mb-2">No habits yet</h3>
                        <p className="mb-4">Start building your routine today!</p>
                        <Link to="/dashboard/habits/create" className="btn btn-primary btn-sm">
                            Create First Habit
                        </Link>
                    </div>
                )}

                {habits?.map((habit) => {
                    const isCompleted = completedHabits.has(habit.id);
                    return (
                        <div
                            key={habit.id}
                            className={`card bg-base-100 shadow-sm border transition-all ${isCompleted ? 'border-success bg-success/5' : 'border-base-200'
                                }`}
                        >
                            <div className="card-body flex-row items-center justify-between p-4">
                                <div className="flex-1">
                                    <div className="badge badge-ghost badge-sm mb-1 capitalize">
                                        {getCategoryName(habit.categoryId)}
                                    </div>
                                    <h3 className={`font-semibold text-lg ${isCompleted ? 'line-through opacity-70' : ''}`}>
                                        {habit.description}
                                    </h3>
                                </div>

                                <button
                                    className={`btn btn-circle ${isCompleted ? 'btn-success text-white' : 'btn-outline'}`}
                                    onClick={() => handleToggle(habit.id)}
                                >
                                    <Check className="w-6 h-6" />
                                </button>
                            </div>
                        </div>
                    );
                })}
            </div>
        </div>
    );
}
