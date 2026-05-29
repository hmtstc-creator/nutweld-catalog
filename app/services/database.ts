// NOTE:
// Bu repoda Node.js/npm kurmak mümkün değil.
// Bu nedenle çalıştırılabilir Expo ortamı olmadan expo-sqlite import edemiyoruz.
// Bu dosya; TipScript derleme ve mimari iskelet için "minimal" bir DB interface’i sağlar.
// Expo/React Native projesi hazır olduğunda bu implementation expo-sqlite ile değiştirilecektir.

type SqlTransaction = {
  executeSql: (sql: string, params?: any[], onResult?: any, onError?: any) => void;
};

type SQLiteDatabaseLike = {
  transaction: (fn: (tx: SqlTransaction) => void, onError?: (e: any) => void, onSuccess?: () => void) => void;
};

// DB file name
const DB_NAME = 'nutweld_catalog.db';

let db: SQLiteDatabaseLike | null = null;

export function getDb(): SQLiteDatabaseLike {
  if (!db) {
    // Placeholder: Çalışan DB implementasyonu Expo ortamında sağlanacak.
    // Şimdilik "boş" bir objeye hata vermeden dönüyoruz.
    db = {
      transaction: (fn: (tx: SqlTransaction) => void) => {
        const tx: SqlTransaction = {
          executeSql: () => {
            // no-op
          },
        };
        fn(tx);
      },
    };
  }
  return db;
}

export function initDb(dbInstance: SQLiteDatabaseLike): Promise<void> {
  // SQLite pragmaları gerçek ortamda çalışır.
  // Stub DB’de transaction/no-op olduğu için problem çıkarmaz.
  return new Promise((resolve, reject) => {
    try {
      dbInstance.transaction(
        (tx: SqlTransaction) => {
          tx.executeSql('PRAGMA foreign_keys = ON;');
          tx.executeSql('PRAGMA journal_mode = WAL;');
          tx.executeSql('PRAGMA synchronous = NORMAL;');
        },
        (err: any) => reject(err),
        () => resolve()
      );
    } catch (e) {
      reject(e);
    }
  });
}



