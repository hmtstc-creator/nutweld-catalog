import { RepositoryService } from './repositoryService';

export type Row = Record<string, any>;

export class BaseRepository {
  constructor(protected readonly repo: RepositoryService) {}


  protected async listWhere<T = Row>(
    table: string,
    whereClause: string,
    params: any[] = [],
    orderBy?: string
  ): Promise<T[]> {
    const order = orderBy ? ` ORDER BY ${orderBy}` : '';
    const sql = `SELECT * FROM ${table} WHERE ${whereClause}${order};`;
    return this.repo.query<T>(sql, params);
  }

  protected async getById<T = Row>(table: string, id: number): Promise<T | null> {
    const rows = await this.repo.query<T>(`SELECT * FROM ${table} WHERE id = ? LIMIT 1;`, [id]);
    return rows.length ? rows[0] : null;
  }

  protected async insert(table: string, row: Row): Promise<number> {
    const keys = Object.keys(row);
    const placeholders = keys.map(() => '?').join(', ');
    const sql = `INSERT INTO ${table} (${keys.join(', ')}) VALUES (${placeholders});`;

    // NOTE: Bu repoda henüz gerçek sqlite execute/lastInsertRowid bağlamı yapılmadı.
    // execute işlemi için query stub kullanılıyor; Faz 4’te driver ile netleştirilecek.
    await this.repo.query(sql, keys.map((k) => row[k]));

    return -1;
  }

  protected async updateById(table: string, id: number, row: Row): Promise<void> {
    const keys = Object.keys(row);
    const setSql = keys.map((k) => `${k} = ?`).join(', ');
    const sql = `UPDATE ${table} SET ${setSql} WHERE id = ?;`;
    await this.repo.query(sql, [...keys.map((k) => row[k]), id]);
  }

  protected async setActive(table: string, id: number, is_active: number): Promise<void> {
    await this.repo.query(`UPDATE ${table} SET is_active = ? WHERE id = ?;`, [is_active, id]);
  }
}

