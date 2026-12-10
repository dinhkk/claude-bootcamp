// Quality Gate: một lệnh chạy lint, test, test E2E, và quét nếu repo có script "quet".
// Dùng: node plugin-khoa/scripts/quality-gate.mjs
// Mã thoát 0 khi mọi bước đạt. Mã thoát 1 khi có bước hỏng hoặc hết thời gian.
// Chạy trong thư mục dự án: biến CLAUDE_PROJECT_DIR; không có biến này thì dùng thư mục hiện tại.
// Biến QUALITY_GATE_E2E_COMMAND đổi lệnh E2E khi `npm run test:e2e` không chạy được trên máy.
// Gọi được từ Hook, từ `claude -p` hoặc bằng tay. Chạy được trên PowerShell, CMD và bash vì chỉ dùng Node.js.
import { spawnSync } from 'node:child_process';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';

const projectDir = process.env.CLAUDE_PROJECT_DIR || process.cwd();
const TAIL_LINES = 25;

const packageJson = JSON.parse(readFileSync(join(projectDir, 'package.json'), 'utf8'));

// Mỗi bước có tên, lệnh và thời gian tối đa (giây). Bước chạy quá thời gian tính là không đạt.
const steps = [
  { name: 'lint', command: 'npm run lint', timeoutSeconds: 120 },
  { name: 'test', command: 'npm test', timeoutSeconds: 180 },
  { name: 'test E2E', command: process.env.QUALITY_GATE_E2E_COMMAND || 'npm run test:e2e', timeoutSeconds: 240 },
];
const scanAvailable = Boolean(packageJson.scripts?.quet);
if (scanAvailable) {
  steps.push({ name: 'quét', command: 'npm run quet', timeoutSeconds: 180 });
}

function formatSeconds(milliseconds) {
  return (milliseconds / 1000).toFixed(1).replace('.', ',');
}

function runStep(step) {
  const startedAt = Date.now();
  const result = spawnSync(step.command, {
    cwd: projectDir,
    shell: true,
    encoding: 'utf8',
    timeout: step.timeoutSeconds * 1000,
    maxBuffer: 20 * 1024 * 1024,
  });
  const duration = formatSeconds(Date.now() - startedAt);
  const timedOut = result.error?.code === 'ETIMEDOUT';
  const passed = !timedOut && result.status === 0;
  const output = `${result.stdout ?? ''}${result.stderr ?? ''}`.trimEnd();

  if (passed) {
    console.log(`[ĐẠT]  ${step.name} (${duration} s)`);
    return true;
  }
  const reason = timedOut ? `hết ${step.timeoutSeconds} s` : `mã thoát ${result.status}`;
  console.log(`[KHÔNG ĐẠT]  ${step.name} (${reason}, ${duration} s)`);
  const tail = output.split('\n').slice(-TAIL_LINES).join('\n');
  if (tail) {
    console.log(tail.replace(/^/gm, '    '));
  }
  return false;
}

const failed = steps.filter((step) => !runStep(step)).map((step) => step.name);

if (!scanAvailable) {
  console.log('[BỎ QUA]  quét (package.json không có script "quet")');
}
if (failed.length === 0) {
  console.log(`Quality Gate: ĐẠT (${steps.length} bước)`);
} else {
  console.log(`Quality Gate: KHÔNG ĐẠT. Bước hỏng: ${failed.join(', ')}.`);
  process.exitCode = 1;
}
