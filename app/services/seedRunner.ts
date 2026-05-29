import { initialSeeds } from './seedData';
import { getDb } from './database';

type SqlTransaction = {
  executeSql: (sql: string, params?: any[], onResult?: any, onError?: any) => void;
};

type SQLiteDatabaseLike = {
  transaction: (
    fn: (tx: SqlTransaction) => void,
    onError?: (e: any) => void,
    onSuccess?: () => void
  ) => void;
};

function toInsertSql(table: string, row: Record<string, any>) {
  const keys = Object.keys(row);
  const placeholders = keys.map(() => '?').join(', ');
  const sql = `INSERT INTO ${table} (${keys.join(', ')}) VALUES (${placeholders});`;
  const params = keys.map((k) => row[k]);
  return { sql, params };
}

export async function seedInitialData(): Promise<void> {
  const db = getDb() as unknown as SQLiteDatabaseLike;

  // No-op / stub: expo-sqlite gerçek ortamında çalıştığında executeSql ile seed basılacak.
  await new Promise<void>((resolve, reject) => {
    db.transaction(
      (tx: SqlTransaction) => {
        for (const seedTable of initialSeeds) {
          for (const row of seedTable.rows) {
            const { sql, params } = toInsertSql(seedTable.table, row);
            tx.executeSql(sql, params);
          }
        }
      },
      (err: any) => reject(err),
      () => resolve()
    );
  });
}

