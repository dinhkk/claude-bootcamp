// Hook chặn agent sửa file test (sự kiện PreToolUse).
// Mục đích: khi sửa code, agent KHÔNG ĐƯỢC sửa test để test đạt.
// Claude Code gửi JSON của sự kiện qua stdin trước mỗi lần gọi Edit, Write, MultiEdit hoặc Bash.
// Việc bị chặn: sửa một file test đã có; tạo file ghi đè một file test đã có; lệnh Bash ghi vào file test.
// Việc được phép: tạo một file test mới (viết test đỏ trước khi sửa code).
// Bị chặn: Hook ghi một dòng vào logs/chan-sua-test.log, in lý do ra stderr và thoát mã 2.
// Lệnh Bash chỉ được kiểm bằng mẫu dưới đây, nên kiểm này không phủ hết mọi cách ghi file.
// Đặt biến CHO_PHEP_SUA_TEST=1 khi khởi động Claude Code để tắt Hook, nếu việc thật sự cần đổi test.
// Chạy được trên PowerShell, CMD và bash vì chỉ dùng Node.js.
import { appendFileSync, existsSync, mkdirSync } from 'node:fs';
import { dirname, isAbsolute, relative, resolve } from 'node:path';

const projectDir = process.env.CLAUDE_PROJECT_DIR || process.cwd();
const logPath = process.env.CHAN_SUA_TEST_LOG || resolve(projectDir, 'logs', 'chan-sua-test.log');

// Đường dẫn (tương đối so với dự án, dấu /) là file test khi nằm trong thư mục tests hoặc có đuôi .test, .spec.
const TEST_FILE = /(^|\/)(tests?|__tests__)\/|\.(test|spec)\.[cm]?[jt]sx?$/;
// Lệnh Bash ghi vào file test: sed -i, tee, mv, rm, cp hoặc chuyển hướng > rồi một đường dẫn test.
const BASH_WRITES_TEST = /(\bsed\s+-i|\btee\b|\bmv\b|\brm\b|\bcp\b|>>?)[^|;&]*(\btests?\/|\.(test|spec)\.[cm]?[jt]sx?)/;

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

function toProjectPath(filePath) {
  const absolute = isAbsolute(filePath) ? filePath : resolve(projectDir, filePath);
  return relative(projectDir, absolute).split('\\').join('/');
}

// Trả về lý do chặn, hoặc null khi được phép.
function findBlockReason(event) {
  const { tool_name: tool, tool_input: input } = event ?? {};
  if (tool === 'Bash' && typeof input?.command === 'string') {
    return BASH_WRITES_TEST.test(input.command) ? `lệnh Bash ghi vào file test: ${input.command}` : null;
  }
  if (!['Edit', 'MultiEdit', 'Write'].includes(tool) || typeof input?.file_path !== 'string') {
    return null;
  }
  const projectPath = toProjectPath(input.file_path);
  if (!TEST_FILE.test(projectPath)) {
    return null;
  }
  const isNewFile = tool === 'Write' && !existsSync(resolve(projectDir, projectPath));
  return isNewFile ? null : `${tool} sửa file test đã có: ${projectPath}`;
}

if (process.env.CHO_PHEP_SUA_TEST !== '1') {
  const reason = findBlockReason(parseEvent(await readStdin()));
  if (reason) {
    mkdirSync(dirname(logPath), { recursive: true });
    appendFileSync(logPath, `${new Date().toISOString()} chan-sua-test: chặn | ${reason}\n`);
    process.stderr.write(
      `Hook chan-sua-test đã chặn: ${reason}.\n` +
        'KHÔNG sửa test để test đạt. Hãy sửa code. Nếu test sai thật sự, báo người giao việc để họ quyết.\n',
    );
    process.exitCode = 2;
  }
}
