import { RepositoryService } from './repositoryService';
import { BaseRepository } from './baseRepository';

export class ThicknessRepository extends BaseRepository {
  constructor(repo: RepositoryService) {
    super(repo);
  }

  async listActive(): Promise<{ id: number; value_mm: number; description?: string }[]> {
    return this.repo.query(
      `SELECT id, value_mm, description FROM thicknesses WHERE is_active = 1 ORDER BY value_mm ASC;`
    );
  }

  async create(row: { value_mm: number; description?: string; is_active?: number }): Promise<void> {
    const now = new Date().toISOString();
    const payload = {
      value_mm: row.value_mm,
      description: row.description ?? null,
      is_active: row.is_active ?? 1,
      created_at: now,
      updated_at: now,
    };

    await this.repo.query(
      `INSERT INTO thicknesses (value_mm, description, is_active, created_at, updated_at) VALUES (?, ?, ?, ?, ?);`,
      [
        payload.value_mm,
        payload.description,
        payload.is_active,
        payload.created_at,
        payload.updated_at,
      ]
    );
  }

  async update(
    id: number,
    row: { value_mm?: number; description?: string | null; is_active?: number }
  ): Promise<void> {
    const now = new Date().toISOString();

    const updates: Record<string, any> = {
      updated_at: now,
    };

    if (typeof row.value_mm === 'number') updates.value_mm = row.value_mm;
    if (row.description !== undefined) updates.description = row.description;
    if (typeof row.is_active === 'number') updates.is_active = row.is_active;

    const keys = Object.keys(updates);
    const setSql = keys.map((k) => `${k} = ?`).join(', ');
    const sql = `UPDATE thicknesses SET ${setSql} WHERE id = ?;`;

    await this.repo.query(sql, [...keys.map((k) => updates[k]), id]);
  }

  async getThicknessById(
    id: number
  ): Promise<{ id: number; value_mm: number; description?: string } | null> {
    const rows = await this.repo.query<{ id: number; value_mm: number; description?: string }>(
      `SELECT id, value_mm, description FROM thicknesses WHERE id = ? LIMIT 1;`,
      [id]
    );
    return rows.length ? rows[0] : null;
  }

}

