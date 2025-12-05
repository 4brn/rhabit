import { useLiveQuery } from 'dexie-react-hooks';
import { db } from '../lib/db';
import { toggleEntry, getCompletedHabits } from '../lib/db/entries';
import { deleteHabit } from '../lib/db/habits';
import { Link } from 'react-router';
import { Plus, Check, Calendar, Trash2, Edit, Trophy, Star } from 'lucide-react';
import { useState, useEffect } from 'react';

export default function Habits() {
    const habits = useLiveQuery(() => db.habits.toArray());
    const categories = useLiveQuery(() => db.categories.toArray());
    const [completedHabits, setCompletedHabits] = useState(new Set());
    const today = new Date().toISOString().split('T')[0];

    const completedCount = completedHabits.size;
    const totalHabits = habits?.length || 0;
    const allCompleted = totalHabits > 0 && completedCount === totalHabits;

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

    const handleDelete = async (id) => {
        if (window.confirm('Are you sure you want to delete this habit?')) {
            await deleteHabit(id);
        }
    };

    const getCategoryName = (id) => {
        return categories?.find(c => c.id === id)?.title || 'Uncategorized';
    };

    const getCategoryColorClass = (id) => {
        const colors = [
            'bg-orange-100 text-orange-700 border-orange-200',
            'bg-blue-100 text-blue-700 border-blue-200',
            'bg-emerald-100 text-emerald-700 border-emerald-200',
            'bg-purple-100 text-purple-700 border-purple-200',
            'bg-rose-100 text-rose-700 border-rose-200',
            'bg-cyan-100 text-cyan-700 border-cyan-200',
            'bg-amber-100 text-amber-700 border-amber-200',
            'bg-indigo-100 text-indigo-700 border-indigo-200',
        ];
        // Use the ID to select a color consistently
        return colors[(id || 0) % colors.length];
    };

    return (
        <div className="container mx-auto p-4 max-w-2xl"> {/* Reduced max-w for a better list look */}
            <div className="mb-8">
                <div className="flex justify-between items-end mb-2">
                    <div>
                        <h1 className="text-4xl font-extrabold tracking-tight text-base-content">My Day</h1>
                        <p className="text-base-content/60 font-medium flex items-center gap-2 mt-1">
                            {new Date().toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' })}
                        </p>
                    </div>
                </div>

                {/* Progress Bar */}
                {totalHabits > 0 && (
                    <div className="mt-4">
                        <div className="flex justify-between text-sm font-medium text-base-content/60 mb-1">
                            <span>Daily Progress</span>
                            <span>{Math.round((completedCount / totalHabits) * 100)}%</span>
                        </div>
                        <div className="h-2 w-full bg-base-200 rounded-full overflow-hidden">
                            <div
                                className="h-full bg-primary transition-all duration-700 ease-out rounded-full"
                                style={{ width: `${(completedCount / totalHabits) * 100}%` }}
                            />
                        </div>
                    </div>
                )}
            </div>

            {/* Motivational Banner */}
            {allCompleted && (
                <div className="alert bg-gradient-to-r from-green-500 to-emerald-600 border-none shadow-xl mb-8 text-white animate-in slide-in-from-top-4 duration-500">
                    <Trophy className="w-8 h-8 text-yellow-300 drop-shadow-sm" />
                    <div>
                        <h3 className="font-bold text-xl">Outstanding!</h3>
                        <div className="opacity-95">You've completed all your habits for today. Enjoy your free time!</div>
                    </div>
                    <Star className="w-6 h-6 text-yellow-300 ml-auto animate-pulse" />
                </div>
            )}

            <div className="space-y-3">
                {habits?.length === 0 && (
                    <div className="text-center py-16 bg-base-200/50 rounded-3xl border-2 border-dashed border-base-300">
                        <div className="bg-base-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4 shadow-sm">
                            <Calendar className="w-8 h-8 text-primary" />
                        </div>
                        <h3 className="text-xl font-bold mb-2">No habits yet</h3>
                        <p className="text-base-content/60 mb-6 max-w-xs mx-auto">Add positive habits to your daily routine to start tracking your progress.</p>
                        <Link to="/dashboard/habits/create" className="btn btn-primary rounded-full px-8">
                            <Plus className="w-4 h-4 mr-2" />
                            Create my first habit
                        </Link>
                    </div>
                )}

                {habits?.map((habit) => {
                    const isCompleted = completedHabits.has(habit.id);
                    return (
                        <div
                            key={habit.id}
                            className={`group relative flex items-center p-4 rounded-2xl border transition-all duration-300 ${isCompleted
                                ? 'bg-base-200/40 border-transparent'
                                : 'bg-base-100 border-base-200 hover:border-primary/20 hover:shadow-lg hover:shadow-primary/5'
                                }`}
                        >
                            <button
                                onClick={() => handleToggle(habit.id)}
                                className={`flex-shrink-0 w-8 h-8 rounded-full border-2 flex items-center justify-center mr-4 transition-all duration-300 ${isCompleted
                                    ? 'bg-green-500 border-green-500 text-white scale-110'
                                    : 'border-base-300 hover:border-primary text-transparent hover:bg-primary/5'
                                    }`}
                            >
                                <Check className={`w-5 h-5 transition-transform duration-300 ${isCompleted ? 'scale-100' : 'scale-0'}`} />
                            </button>

                            <div className="flex-1 min-w-0" onClick={() => handleToggle(habit.id)}>
                                <h3 className={`font-semibold text-lg truncate cursor-pointer select-none transition-colors duration-300 ${isCompleted ? 'text-base-content/40' : 'text-base-content'
                                    }`}>
                                    {habit.description}
                                </h3>
                                <div className="flex items-center gap-2 mt-0.5">
                                    <span
                                        className={`text-xs font-bold px-2.5 py-1 rounded-full border transition-colors duration-300 ${isCompleted
                                                ? 'bg-base-200 text-base-content/40 border-transparent'
                                                : getCategoryColorClass(habit.categoryId)
                                            }`}
                                    >
                                        {getCategoryName(habit.categoryId)}
                                    </span>
                                </div>
                            </div>

                            <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-all duration-200 translate-x-2 group-hover:translate-x-0">
                                <Link
                                    to={`/dashboard/habits/edit/${habit.id}`}
                                    className="btn btn-ghost btn-sm btn-circle text-base-content/60 hover:text-primary hover:bg-primary/10"
                                >
                                    <Edit className="w-4 h-4" />
                                </Link>
                                <button
                                    className="btn btn-ghost btn-sm btn-circle text-base-content/60 hover:text-error hover:bg-error/10"
                                    onClick={(e) => {
                                        e.stopPropagation();
                                        handleDelete(habit.id);
                                    }}
                                >
                                    <Trash2 className="w-4 h-4" />
                                </button>
                            </div>
                        </div>
                    );
                })}
            </div>

            {/* Floating Action Button for mobile mostly, but good for desktop too */}
            {
                habits?.length > 0 && (
                    <Link
                        to="/dashboard/habits/create"
                        className="fixed bottom-8 right-8 btn btn-primary btn-lg btn-circle shadow-lg hover:shadow-primary/40 hover:scale-105 transition-all duration-300 z-50"
                    >
                        <Plus className="w-8 h-8" />
                    </Link>
                )
            }
        </div >
    );
}
