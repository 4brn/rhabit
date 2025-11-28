import { db } from '.';

/**
 * Creates an account
 * @param {string} username - Account username
 * @param {string} password - Account password
 * @param {string} name - Account name
 * @returns {Promise<void>}
 */
export async function createAccount(username, password, name) {
  await db.accounts.add({
    uid: crypto.randomUUID(),
    username,
    password, // In a real app, hash this!
    name: name || 'anonymous',
    streak: 0,
  });

  console.log(`Account Created`);
}

/**
 * Logs in a user
 * @param {string} username
 * @param {string} password
 * @returns {Promise<object|null>} User object or null
 */
export async function loginUser(username, password) {
  const user = await db.accounts.where('username').equals(username).first();
  if (user && user.password === password) {
    return user;
  }
  return null;
}

/**
 * Updates an account
 * @param {object} data - Any data present in an account
 * @returns {void}
 */
export async function updateAccount(data) {
  const account = await db.accounts.toCollection().first();
  const updatedAccount = {
    ...account,
    ...data,
    uid: account.uid,
  };

  await db.accounts.update(account.uid, updatedAccount);

  console.log(`Account Updated`);
}

export async function deleteAccount() {
  await db.accounts.clear();
  console.log('Account Deleted');
}
