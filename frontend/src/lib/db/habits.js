import { db } from '.';

/**
 * Creates a new habit
 * @param {string} description - Habit description/name
 * @param {number} categoryId - ID of the category
 * @returns {Promise<number>} ID of the created habit
 */
export async function createHabit(description, categoryId) {
    const id = await db.habits.add({
        description,
        categoryId,
    });
    console.log(`Habit Created: ${description}`);
    return id;
}

/**
 * Gets all habits
 * @returns {Promise<Array>} List of habits
 */
export async function getHabits() {
    return await db.habits.toArray();
}
