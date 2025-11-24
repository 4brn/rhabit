import Dexie from 'dexie';

// Schema:
//   Account:
//     uid: string (primary key),
//     name: string
//     streak: number
//
//   Categories:
//     id: number,
//     name: string,
//     counter: number
//
//   Habits:
//     id: number (primary key),
//     categoryId: number
//     description: string,
//
//   Entries:
//     id: number (primary key),
//     date: date,
//     completed: boolean
//
// };

export const db = new Dexie('rhabitDB');
db.version(1).stores({
  accounts: 'uid',
  categories: '++id, name',
  habits: '++id, description, categoryId',
  entries: '++id, date, completion',
});
