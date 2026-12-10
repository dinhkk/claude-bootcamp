// Hook chặn lệnh Bash (sự kiện PreToolUse).
// Claude Code gửi JSON của sự kiện qua stdin trước mỗi lệnh Bash.
// Lệnh khớp một mẫu trong BLOCKED_PATTERNS: Hook ghi một dòng vào logs/chan-lenh.log,
// in lý do ra stderr và thoát mã 2. Claude Code chặn lệnh đó.
// Lệnh không khớp mẫu nào: Hook thoát mã 0 và lệnh chạy bình thường.
// Chạy được trên PowerShell, CMD và bash vì chỉ dùng Node.js.
import { appendFileSync, mkdirSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

// Danh sách mẫu cấm: mỗi mẫu một dòng, là một biểu thức chính quy (regex) JavaScript.
const BLOCKED_PATTERNS = [
  /rm\s+-rf/,
  /git\s+push/,
  // SỬA Ở ĐÂY: thêm mẫu cho lệnh gọi mạng, mỗi mẫu một dòng. Ví dụ dạng mẫu: /git\s+push\s+--force/,
];

// File log nằm ở logs/ của repo. Biến CHAN_LENH_LOG đổi đường dẫn khi cần thử riêng.
const defaultLogPath = resolve(dirname(fileURLToPath(import.meta.url)), '..', '..', 'logs', 'chan-lenh.log');
const logPath = process.env.CHAN_LENH_LOG || defaultLogPath;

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

const event = parseEvent(await readStdin());
const command = event?.tool_name === 'Bash' ? event.tool_input?.command : undefined;
const matched = typeof command === 'string' ? BLOCKED_PATTERNS.find((pattern) => pattern.test(command)) : undefined;

if (matched) {
  const reason = `lệnh khớp mẫu cấm ${matched}`;
  mkdirSync(dirname(logPath), { recursive: true });
  appendFileSync(logPath, `${new Date().toISOString()} chan-lenh: chặn | lệnh: ${JSON.stringify(command)} | lý do: ${reason}\n`);
  process.stderr.write(`Hook chan-lenh đã chặn lệnh: ${reason}. KHÔNG chạy lệnh này.\n`);
  process.exitCode = 2;
}
