import { schema } from '../database/schema';

function sqlValue(v: any): string {
  if (v === null || v === undefined) return 'NULL';
  if (typeof v === 'number') return String(v);
  // Basic escaping for single quotes
  const s = String(v).replace(/'/g, "''");
  return `'${s}'`;
}

export function buildCreateTableSql(): string[] {
  // SQLite için basit create table jeneratörü.
  // TODO: constraints/index/foreign keys tam kapsamlı hale getirilecek.
  return schema.tables.map((t) => {
    const cols = t.columns.map((c) => {
      const parts: string[] = [`${c.name} ${c.type}`];
      if (c.primaryKey) parts.push('PRIMARY KEY AUTOINCREMENT');
      if (c.notNull) parts.push('NOT NULL');
      if (c.unique) parts.push('UNIQUE');
      if (c.references) {
        parts.push(`REFERENCES ${c.references.table}(${c.references.column})`);
        if (c.references.onDelete) parts.push(`ON DELETE ${c.references.onDelete}`);
      }
      return parts.join(' ');
    });

    const create = `CREATE TABLE IF NOT EXISTS ${t.name} (${cols.join(', ')});`;
    const idxs = (t.indexes ?? []).map((idx) => {
      const unique = idx.unique ? 'UNIQUE' : '';
      return `CREATE ${unique} INDEX IF NOT EXISTS ${idx.name} ON ${t.name}(${idx.columns.join(', ')});`.trim();
    });

    return [create, ...idxs].join('\n');
  });
}

