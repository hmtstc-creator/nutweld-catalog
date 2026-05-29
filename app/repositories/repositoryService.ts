import { getDb } from '../services/database';

export type QueryResultRow = Record<string, any>;

export class RepositoryService {
  async runInTransaction<T>(work: (tx: any) => Promise<T>): Promise<T> {
    const db = getDb();

    return new Promise<T>((resolve, reject) => {
      db.transaction(
        (tx: any) => {
          work(tx)
            .then(resolve)
            .catch(reject);
        },
        (err: any) => reject(err),
        () => {
          // Commit handled by expo-sqlite
        }
      );
    });
  }

  async query<T = QueryResultRow>(sql: string, params: any[] = []): Promise<T[]> {
    const db = getDb();

    return new Promise<T[]>((resolve, reject) => {
      db.transaction((tx: any) => {
        tx.executeSql(
          sql,
          params,
          (_: any, result: any) => {
            const rows = result?.rows;
            const out: T[] = [];
            if (rows) {
              for (let i = 0; i < rows.length; i++) out.push(rows.item(i));
            }
            resolve(out);
          },
          (_: any, err: any) => reject(err)
        );
      });
    });
  }
}

