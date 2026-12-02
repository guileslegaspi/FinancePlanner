
import { drizzle } from 'drizzle-orm/expo-sqlite';
import * as SQLite from 'expo-sqlite';

import * as schema from './schema';

let dbPromise: Promise<ReturnType<typeof drizzle<typeof schema>>> | null = null;

export async function getDatabase() {
  if (!dbPromise) {
    dbPromise = SQLite.openDatabaseAsync('financeplanner.db').then(
      async (sqlite) => {
        await sqlite.execAsync('PRAGMA foreign_keys = ON;');
        return drizzle(sqlite, { schema });
      }
    );
  }

  return dbPromise;
}
