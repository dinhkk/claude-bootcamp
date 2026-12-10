// Hook chạy Quality Gate khi Claude Code sắp báo xong (sự kiện Stop).
// Không có thay đổi chưa commit: Hook bỏ qua và thoát mã 0, Claude Code dừng.
// Có thay đổi: Hook chạy scripts/quality-gate.mjs.
//   Đạt: thoát mã 0.
//   Không đạt: in output của Quality Gate ra stderr rồi thoát mã 2. Claude Code không dừng, đọc lỗi và sửa tiếp.
// Mỗi phiên bị chặn tối đa MAX_BLOCKS lần (đếm theo session_id). Quá giới hạn thì Hook cho dừng và ghi log,
// để một lỗi không sửa được (ví dụ E2E treo) không giữ phiên chạy vô hạn.
// Thay đổi đã commit trước khi báo xong thì Hook không thấy. Chạy Quality Gate bằng tay trong trường hợp đó.
// Chạy được trên PowerShell, CMD và bash vì chỉ dùng Node.js.
import { spawnSync } from 'node:child_process';
import { appendFileSync, existsSync, mkdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const MAX_BLOCKS = 3;
const projectDir = process.env.CLAUDE_PROJECT_DIR || process.cwd();
const logPath = process.env.CHAY_QUALITY_GATE_LOG || resolve(projectDir, 'logs', 'chay-quality-gate.log');
const gatePath = resolve(dirname(fileURLToPath(import.meta.url)), '..', 'scripts', 'quality-gate.mjs');

async function readStdin() {
  if (process.stdin.isTTY) {
    return '';
  }
  process.stdin.setEncoding('utf8');
  let text = '';
  for await (const chunk of process.stdin) {
    text += chunk;
  }
  return text;
}

function parseEvent(text) {
  try {
    return JSON.parse(text);
  } catch {
    return null;
  }
}

function writeLog(message) {
  mkdirSync(dirname(logPath), { recursive: true });
  appendFileSync(logPath, `${new Date().toISOString()} chay-quality-gate: ${message}\n`);
}

// Không đọc được trạng thái git thì coi như có thay đổi, để Quality Gate vẫn chạy.
function hasUncommittedChanges() {
  const result = spawnSync('git', ['status', '--porcelain'], { cwd: projectDir, encoding: 'utf8' });
  return result.status !== 0 || result.stdout.trim() !== '';
}

const event = parseEvent(await readStdin());
const sessionId = String(event?.session_id ?? 'khong-ro').replace(/[^\w-]/g, '-');
const counterPath = join(tmpdir(), `vnext-khoa-quality-gate-${sessionId}.count`);
const blocks = existsSync(counterPath) ? Number(readFileSync(counterPath, 'utf8')) || 0 : 0;

if (!hasUncommittedChanges()) {
  writeLog('bỏ qua | không có thay đổi chưa commit');
} else if (blocks >= MAX_BLOCKS) {
  writeLog(`cho dừng | đã chặn ${blocks} lần trong phiên ${sessionId}`);
} else {
  const startedAt = Date.now();
  const gate = spawnSync('node', [gatePath], {
    cwd: projectDir,
    encoding: 'utf8',
    timeout: 570 * 1000,
    maxBuffer: 20 * 1024 * 1024,
  });
  const seconds = ((Date.now() - startedAt) / 1000).toFixed(1);
  if (gate.status === 0) {
    rmSync(counterPath, { force: true });
    writeLog(`đạt | ${seconds} s`);
  } else {
    writeFileSync(counterPath, String(blocks + 1));
    writeLog(`chặn lần ${blocks + 1}/${MAX_BLOCKS} | ${seconds} s`);
    process.stderr.write(`${gate.stdout ?? ''}${gate.stderr ?? ''}\n`);
    process.stderr.write('Quality Gate không đạt. Sửa code cho đến khi đạt. KHÔNG sửa test để test đạt.\n');
    process.exitCode = 2;
  }
}
