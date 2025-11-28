import { db } from '.';

/**
 * Toggles a habit entry for a specific date
 * @param {number} habitId - ID of the habit
 * @param {string} date - Date string (YYYY-MM-DD)
 * @returns {Promise<boolean>} True if completed, false if removed
 */
export async function toggleEntry(habitId, date) {
    const existing = await db.entries
        .where({ habitId, date })
        .first();

    if (existing) {
        await db.entries.delete(existing.id);
        return false;
    } else {
        await db.entries.add({
            habitId,
            date,
            completed: true
        });
        return true;
    }
}

/**
 * Gets all completed habit IDs for a specific date
 * @param {string} date - Date string (YYYY-MM-DD)
 * @returns {Promise<Set<number>>} Set of completed habit IDs
 */
export async function getCompletedHabits(date) {
    const entries = await db.entries.where('date').equals(date).toArray();
    return new Set(entries.map(e => e.habitId));
}
