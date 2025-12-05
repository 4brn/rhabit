import { useState, useEffect } from 'react';
import { useLiveQuery } from 'dexie-react-hooks';
import { db } from '../lib/db';
import { createHabit, getHabit, updateHabit } from '../lib/db/habits';
import { generateCategories, deleteAllCategories } from '../lib/db/categories';
import { useNavigate, useParams } from 'react-router';
import { Plus, Check, Save } from 'lucide-react';

export default function Tasks() {
    const categories = useLiveQuery(() => db.categories.toArray());
    const [selectedCategory, setSelectedCategory] = useState(null);
    const [description, setDescription] = useState('');
    const [error, setError] = useState('');
    const navigate = useNavigate();
    const { id } = useParams();
    const isEditMode = !!id;

    useEffect(() => {
        // Auto-generate categories if empty or mismatched
        const checkCategories = async () => {
            const currentCats = await db.categories.toArray();
            // Check if we have the new "Work" category. If not, we likely have old data.
            const hasNewData = currentCats.some(c => c.title === 'Work');

            if (currentCats.length === 0 || !hasNewData) {
                if (currentCats.length > 0) {
                    await deleteAllCategories();
                }
                await generateCategories();
            }
        };
        checkCategories();

        if (isEditMode) {
            const fetchHabit = async () => {
                try {
                    const habit = await getHabit(id);
                    if (habit) {
                        setDescription(habit.description);
                        // We need to wait for categories to be loaded, but useLiveQuery might not be ready instantly.
                        // However, since categories fetches from db, we can just find it from the list if available.
                        // Ideally we depend on categories being loaded.
                    } else {
                        setError('Habit not found');
                    }
                } catch (err) {
                    setError('Failed to fetch habit details');
                }
            };
            fetchHabit();
        }
    }, [isEditMode, id]);

    // Update selected category when categories are loaded and we have a habit to edit
    useEffect(() => {
        const setCategoryForEdit = async () => {
            if (isEditMode && categories && !selectedCategory) {
                const habit = await getHabit(id);
                if (habit) {
                    const cat = categories.find(c => c.id === habit.categoryId);
                    if (cat) setSelectedCategory(cat);
                }
            }
        }
        setCategoryForEdit();
    }, [categories, isEditMode, id, selectedCategory]);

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
            if (isEditMode) {
                await updateHabit(id, {
                    description,
                    categoryId: selectedCategory.id
                });
                alert('Habit updated successfully!');
            } else {
                await createHabit(description, selectedCategory.id);
                alert('Habit created successfully!');
            }
            navigate('/dashboard/habits');
            setDescription('');
            setSelectedCategory(null);
        } catch (err) {
            console.error(err);
            setError(isEditMode ? 'Failed to update habit.' : 'Failed to create habit.');
        }
    };

    return (
        <div className="container mx-auto max-w-2xl p-4">
            <h1 className="text-3xl font-bold mb-6">{isEditMode ? 'Edit Habit' : 'Create New Habit'}</h1>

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
                            {isEditMode ? <Save className="w-4 h-4 mr-2" /> : <Plus className="w-4 h-4 mr-2" />}
                            {isEditMode ? 'Save Changes' : 'Create Habit'}
                        </button>
                    </div>

                </div>
            </div>
        </div>
    );
}
