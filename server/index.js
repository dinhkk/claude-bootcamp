import { createApp } from './app.js';
import { openDb, resetDb } from './db.js';

const port = Number(process.env.PORT) || 3001;
const db = openDb();

// --seed: nạp lại DB trước khi chạy (dùng cho Playwright).
if (process.argv.includes('--seed')) {
  resetDb(db);
}

createApp(db).listen(port, () => {
  console.log(`Server chạy tại http://localhost:${port}`);
});
