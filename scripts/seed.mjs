import { openDb, resetDb, defaultDbPath } from '../server/db.js';

const dbPath = process.env.DB_PATH || defaultDbPath;
const db = openDb(dbPath);
resetDb(db);
db.close();
console.log(`Đã nạp lại dữ liệu mẫu vào ${dbPath}`);
