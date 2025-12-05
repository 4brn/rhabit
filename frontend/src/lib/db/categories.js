import { db } from '.';

const categories = ['Work', 'Mental', 'Physical', 'Personal', 'Health', 'Social'];

/**
 * Creates a Category
 * @param {string} title - Cagetory title
 * @returns {void}
 */
export async function createCategory(title) {
  await db.categories.add({
    title,
    counter: 0,
  });

  console.log(`Category Created: ${title}`);
}

export async function generateCategories() {
  categories.forEach((title) => createCategory(title));
}

export async function deleteAllCategories() {
  await db.categories.clear();
  console.log('Categories Deleted');
}
