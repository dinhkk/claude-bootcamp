// Hook mẫu: đọc JSON từ stdin, ghi một dòng log, thoát với mã 0.
// Chạy được trên PowerShell, CMD và macOS vì chỉ dùng Node.js.
import { appendFileSync, mkdirSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const defaultLogPath = resolve(dirname(fileURLToPath(import.meta.url)), '..', '..', 'logs', 'hook-mau.log');
const logPath = process.env.HOOK_MAU_LOG || defaultLogPath;

async function readStdin() {
  if (process.stdin.isTTY) {
    return '';
  }
  let text = '';
  for await (const chunk of process.stdin) {
    text += chunk;
  }
  return text;
}

function describeInput(text) {
  if (!text.trim()) {
    return 'không có dữ liệu stdin';
  }
  try {
    const data = JSON.parse(text);
    const event = data.hook_event_name ?? 'không rõ sự kiện';
    const tool = data.tool_name ? `, công cụ ${data.tool_name}` : '';
    return `sự kiện ${event}${tool}`;
  } catch {
    return 'stdin không phải JSON hợp lệ';
  }
}

const description = describeInput(await readStdin());
mkdirSync(dirname(logPath), { recursive: true });
appendFileSync(logPath, `${new Date().toISOString()} hook-mau: ${description}\n`);
process.exit(0);
