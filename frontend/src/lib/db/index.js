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
//     color: string (hex)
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
//   Settings:
//     theme: string

// export const db = new Dexie('rhabitDB');

export const db = new Dexie('rhabitDB');
db.version(1).stores({
  accounts: 'uid, name',
  categories: '++id, name, counter',
  habits: '++id, description, categoryId',
  entries: '++id, date, completion',
});

db.version(2).stores({
  accounts: 'uid, &username, password, name',
});

db.version(3).stores({
  entries: '++id, habitId, date, [habitId+date]',
});
