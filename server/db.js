import { DatabaseSync } from 'node:sqlite';
import { readFileSync, mkdirSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const rootDir = resolve(dirname(fileURLToPath(import.meta.url)), '..');

export const defaultDbPath = resolve(rootDir, 'db', 'nghi-phep.db');

export function openDb(dbPath = process.env.DB_PATH || defaultDbPath) {
  if (dbPath !== ':memory:') {
    mkdirSync(dirname(dbPath), { recursive: true });
  }
  return new DatabaseSync(dbPath);
}

// Xoá toàn bộ bảng, tạo lại schema và nạp dữ liệu mẫu.
export function resetDb(db) {
  db.exec(readFileSync(resolve(rootDir, 'db', 'schema.sql'), 'utf8'));
  db.exec(readFileSync(resolve(rootDir, 'db', 'seed.sql'), 'utf8'));
}
