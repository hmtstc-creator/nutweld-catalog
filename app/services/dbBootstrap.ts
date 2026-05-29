import { getDb } from './database';
import { migrate } from './migrateRunner';
import { seedInitialData } from './seedRunner';

// Bootstrapping: schema init -> seed data
// Not: Gerçek SQLite ortamı gelince execute edilecek.
// Şimdilik stub DB implementasyonunda no-op davranır.
export async function dbBootstrap(): Promise<void> {
  const db = getDb() as any;
  await migrate(db);
  await seedInitialData();
}

