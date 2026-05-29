import { buildCreateTableSql } from './migrations';

// NOTE: Bu repoda expo-sqlite bağımlılığı kurulmamış olabileceği için,
// çalışır DB implementasyonu gelene kadar "DB interface" üzerinden taşınır.
// Expo projesi hazır olduğunda migrate, gerçek SQLiteDatabase implementasyonuna uyar.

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

export async function migrate(db: SQLiteDatabaseLike): Promise<void> {
  const statements = buildCreateTableSql();

  await new Promise<void>((resolve, reject) => {
    db.transaction(
      (tx: SqlTransaction) => {
        for (const stmt of statements) {
          const lines = stmt
            .split(/\n/)
            .map((s) => s.trim())
            .filter(Boolean);
          for (const line of lines) {
            tx.executeSql(line);
          }
        }
      },
      (err: any) => reject(err),
      () => resolve()
    );
  });
}

