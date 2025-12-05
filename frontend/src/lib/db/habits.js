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

/**
 * Gets a single habit by ID
 * @param {number} id - Habit ID
 * @returns {Promise<Object>} Habit object
 */
export async function getHabit(id) {
    return await db.habits.get(parseInt(id));
}

/**
 * Updates a habit
 * @param {number} id - Habit ID
 * @param {Object} updates - Object of updates
 * @returns {Promise<number>}
 */
export async function updateHabit(id, updates) {
    return await db.habits.update(parseInt(id), updates);
}

/**
 * Deletes a habit
 * @param {number} id - Habit ID
 * @returns {Promise<void>}
 */
export async function deleteHabit(id) {
    await db.habits.delete(parseInt(id));
    // Also delete associated entries if needed, but for now we keep it simple
    console.log(`Habit Deleted: ${id}`);
}
