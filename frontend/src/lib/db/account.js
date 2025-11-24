import { db } from '.';

/**
 * Creates an account
 * @param {string} name - Account name
 * @returns {void}
 */
export async function createAccount(name) {
  await db.accounts.add({
    uid: crypto.randomUUID(),
    name: name | 'anonymous',
    streak: 0,
  });

  console.log(`Account Created`);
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
