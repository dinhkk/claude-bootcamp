import { defineConfig } from '@playwright/test';

const apiPort = 3101;
const clientPort = 5174;
const e2eDbPath = 'db/e2e.db';

export default defineConfig({
  testDir: 'tests/e2e',
  timeout: 30_000,
  use: {
    baseURL: `http://localhost:${clientPort}`,
  },
  webServer: [
    {
      // --seed nạp lại DB e2e mỗi lần chạy.
      command: 'node server/index.js --seed',
      url: `http://localhost:${apiPort}/api/users`,
      env: { PORT: String(apiPort), DB_PATH: e2eDbPath },
      reuseExistingServer: false,
    },
    {
      command: `npm run dev:client -- --port ${clientPort} --strictPort`,
      url: `http://localhost:${clientPort}`,
      env: { API_PORT: String(apiPort) },
      reuseExistingServer: false,
    },
  ],
});
