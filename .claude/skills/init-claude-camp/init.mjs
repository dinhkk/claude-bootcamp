#!/usr/bin/env node
// Dựng project base của khoá trong một lần: CLAUDE.md, .claude/settings.json, Hook chặn lệnh, docs/changes/,
// bảng quy trình 8 bước và việc giả T-00 để thử /duyet.
// Chạy từ gốc repo: node .claude/skills/init-claude-camp/init.mjs
// File đã có thì giữ nguyên, không ghi đè.
import { copyFileSync, existsSync, mkdirSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const MAU = join(dirname(fileURLToPath(import.meta.url)), 'mau');
const GOC = process.cwd();

if (!existsSync(join(GOC, 'package.json')) || !existsSync(join(GOC, 'scripts', 'ghi-duyet.mjs'))) {
  console.error('DỪNG: chạy lệnh này ở gốc repo nghi-phep (thư mục có package.json và scripts/ghi-duyet.mjs).');
  process.exit(1);
}

const VIEC = [
  ['CLAUDE.md', 'CLAUDE.md'],
  ['settings.json', '.claude/settings.json'],
  ['chan-lenh.mjs', '.claude/hooks/chan-lenh.mjs'],
  ['quy-trinh-8-buoc.md', 'docs/quy-trinh-8-buoc.md'],
  ['T-00-plan.md', 'docs/changes/T-00/plan.md'],
];

for (const [nguon, dich] of VIEC) {
  const duongDan = join(GOC, dich);
  if (existsSync(duongDan)) {
    console.log(`GIỮ  ${dich} (đã có)`);
    continue;
  }
  mkdirSync(dirname(duongDan), { recursive: true });
  copyFileSync(join(MAU, nguon), duongDan);
  console.log(`TẠO  ${dich}`);
}

const gitkeep = join(GOC, 'docs', 'changes', '.gitkeep');
if (!existsSync(gitkeep)) {
  writeFileSync(gitkeep, '');
  console.log('TẠO  docs/changes/.gitkeep');
}
console.log('XONG: project base đã sẵn sàng.');
