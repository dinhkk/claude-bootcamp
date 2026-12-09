// Kiểm tra môi trường cài đặt. Chạy bằng: npm run kiem-tra
// Mỗi điều kiện in một dòng [ĐẠT] hoặc [HỎNG]. Thoát với mã 1 nếu có điều kiện hỏng.
import { spawnSync } from 'node:child_process';
import { existsSync, mkdtempSync, readFileSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const rootDir = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const packageJson = JSON.parse(readFileSync(join(rootDir, 'package.json'), 'utf8'));
const minNode = packageJson.engines.node.replace('>=', '');

const requiredPackages = [
  'express',
  'react',
  'vite',
  'vitest',
  'supertest',
  '@playwright/test',
  '@stryker-mutator/core',
];

function isVersionAtLeast(actual, minimum) {
  const a = actual.split('.').map(Number);
  const m = minimum.split('.').map(Number);
  for (let i = 0; i < m.length; i++) {
    if ((a[i] ?? 0) !== m[i]) {
      return (a[i] ?? 0) > m[i];
    }
  }
  return true;
}

function runShell(command, options = {}) {
  return spawnSync(command, { cwd: rootDir, shell: true, encoding: 'utf8', ...options });
}

const checks = [
  {
    name: 'Phiên bản Node.js',
    async run() {
      const version = process.versions.node;
      if (!isVersionAtLeast(version, minNode)) {
        throw new Error(`Node.js ${version} quá cũ. Cần từ ${minNode} trở lên. Cài bản mới từ https://nodejs.org.`);
      }
      return `Node.js ${version} (cần từ ${minNode})`;
    },
  },
  {
    name: 'Dependency',
    async run() {
      const missing = [];
      for (const name of requiredPackages) {
        try {
          import.meta.resolve(name);
        } catch {
          missing.push(name);
        }
      }
      if (missing.length > 0) {
        throw new Error(`Thiếu gói: ${missing.join(', ')}. Chạy "npm install".`);
      }
      return `đủ ${requiredPackages.length} gói chính`;
    },
  },
  {
    name: 'SQLite',
    async run() {
      let DatabaseSync;
      try {
        ({ DatabaseSync } = await import('node:sqlite'));
      } catch {
        throw new Error('Node.js này không có module node:sqlite. Cài Node.js từ ' + minNode + ' trở lên.');
      }
      const db = new DatabaseSync(':memory:');
      const row = db.prepare('SELECT sqlite_version() AS version').get();
      db.close();
      return `SQLite ${row.version} (module node:sqlite có sẵn trong Node.js, không cần build C++)`;
    },
  },
  {
    name: 'Trình duyệt Playwright',
    async run() {
      const { chromium } = await import('@playwright/test');
      const executablePath = chromium.executablePath();
      if (!existsSync(executablePath)) {
        throw new Error('Chưa tải trình duyệt Chromium. Chạy "npm run cai-dat-trinh-duyet".');
      }
      return 'đã tải Chromium';
    },
  },
  {
    name: 'Stryker',
    async run() {
      const result = runShell('npx stryker run --dryRunOnly --reporters clear-text');
      if (result.status !== 0) {
        throw new Error('Stryker không chạy được. Chạy "npm run mutation" để xem lỗi chi tiết.');
      }
      return 'chạy thử (dry run) thành công';
    },
  },
  {
    name: 'Hook mẫu',
    async run() {
      const tempDir = mkdtempSync(join(tmpdir(), 'hook-mau-'));
      const logPath = join(tempDir, 'hook-mau.log');
      try {
        const result = spawnSync(process.execPath, [join(rootDir, 'scripts', 'hook-mau', 'hook-mau.mjs')], {
          input: JSON.stringify({ hook_event_name: 'kiem-tra', tool_name: 'Bash' }),
          env: { ...process.env, HOOK_MAU_LOG: logPath },
          encoding: 'utf8',
        });
        if (result.status !== 0) {
          throw new Error(`Hook mẫu thoát với mã ${result.status}. Mong đợi mã 0.`);
        }
        if (!existsSync(logPath) || !readFileSync(logPath, 'utf8').includes('kiem-tra')) {
          throw new Error('Hook mẫu không ghi dòng log.');
        }
        return 'đọc stdin, ghi log, thoát mã 0';
      } finally {
        rmSync(tempDir, { recursive: true, force: true });
      }
    },
  },
  {
    name: 'Claude Code',
    async run() {
      const result = runShell('claude --version');
      if (result.status !== 0) {
        throw new Error('Không chạy được "claude --version". Cài Claude Code theo tài liệu tự học.');
      }
      return `${result.stdout.trim()} (chưa kiểm đăng nhập gói Pro; mở "claude" để đăng nhập)`;
    },
  },
];

let failed = 0;
for (const check of checks) {
  try {
    const detail = await check.run();
    console.log(`[ĐẠT]  ${check.name}: ${detail}`);
  } catch (error) {
    failed += 1;
    console.log(`[HỎNG] ${check.name}: ${error.message}`);
  }
}

console.log('');
if (failed === 0) {
  console.log(`Đạt ${checks.length}/${checks.length} điều kiện. Môi trường sẵn sàng.`);
} else {
  console.log(`Hỏng ${failed}/${checks.length} điều kiện. Sửa các dòng [HỎNG] rồi chạy lại "npm run kiem-tra".`);
  process.exitCode = 1;
}
