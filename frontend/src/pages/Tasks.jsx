import { useState, useEffect } from 'react';
import { useLiveQuery } from 'dexie-react-hooks';
import { db } from '../lib/db';
import { createHabit } from '../lib/db/habits';
import { generateCategories } from '../lib/db/categories';
import { useNavigate } from 'react-router';
import { Plus, Check } from 'lucide-react';

export default function Tasks() {
    const categories = useLiveQuery(() => db.categories.toArray());
    const [selectedCategory, setSelectedCategory] = useState(null);
    const [description, setDescription] = useState('');
    const [error, setError] = useState('');
    const navigate = useNavigate();

    useEffect(() => {
        // Auto-generate categories if empty
        const checkCategories = async () => {
            const count = await db.categories.count();
            if (count === 0) {
                await generateCategories();
            }
        };
        checkCategories();
    }, []);

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');

        if (!selectedCategory) {
            setError('Please select a category first.');
            return;
        }

        if (!description.trim()) {
            setError('Please enter a habit description.');
            return;
        }

        try {
            await createHabit(description, selectedCategory.id);
            navigate('/dashboard/habits'); // Redirect to habits list (or stay here?)
            // For now, let's clear the form or redirect. User asked to "create the habit".
            // Let's redirect to dashboard or show success.
            // The request said "create the habit (tasks)", implies a list might exist or just creation.
            // I'll redirect to dashboard for now as the "habits" list page isn't fully defined yet other than this creation page.
            // Wait, the request says "Crea la página de habitos (Tasks.jsx)...".
            // And "En dashboard añade un "widget" donde clickas y te mande a la página de hábitos."
            // So Tasks.jsx IS the page.
            setDescription('');
            setSelectedCategory(null);
            alert('Habit created successfully!');
        } catch (err) {
            console.error(err);
            setError('Failed to create habit.');
        }
    };

    return (
        <div className="container mx-auto max-w-2xl p-4">
            <h1 className="text-3xl font-bold mb-6">Create New Habit</h1>

            <div className="card bg-base-100 shadow-xl">
                <div className="card-body">

                    {/* Step 1: Category Selection */}
                    <div className="form-control w-full mb-6">
                        <label className="label">
                            <span className="label-text text-lg font-semibold">1. Select Category</span>
                        </label>
                        <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                            {categories?.map((cat) => (
                                <div
                                    key={cat.id}
                                    className={`cursor-pointer p-4 rounded-box border-2 transition-all flex flex-col items-center justify-center gap-2
                    ${selectedCategory?.id === cat.id
                                            ? 'border-primary bg-primary/10 text-primary'
                                            : 'border-base-300 hover:border-primary/50'
                                        }`}
                                    onClick={() => setSelectedCategory(cat)}
                                >
                                    <span className="capitalize font-medium">{cat.title}</span>
                                    {selectedCategory?.id === cat.id && <Check className="w-4 h-4" />}
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Step 2: Name/Description */}
                    <div className="form-control w-full mb-6">
                        <label className="label">
                            <span className="label-text text-lg font-semibold">2. Habit Description</span>
                        </label>
                        <input
                            type="text"
                            placeholder="e.g., Read 30 minutes, Drink water..."
                            className="input input-bordered w-full"
                            value={description}
                            onChange={(e) => setDescription(e.target.value)}
                            disabled={!selectedCategory}
                        />
                    </div>

                    {error && (
                        <div className="alert alert-error mb-4">
                            <span>{error}</span>
                        </div>
                    )}

                    <div className="card-actions justify-end mt-4">
                        <button
                            className="btn btn-primary w-full md:w-auto"
                            onClick={handleSubmit}
                            disabled={!selectedCategory || !description}
                        >
                            <Plus className="w-4 h-4 mr-2" />
                            Create Habit
                        </button>
                    </div>

                </div>
            </div>
        </div>
    );
}
