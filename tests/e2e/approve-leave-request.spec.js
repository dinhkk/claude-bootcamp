import { test, expect } from '@playwright/test';
import { DatabaseSync } from 'node:sqlite';

function readBalance(userId) {
  const db = new DatabaseSync('db/e2e.db');
  const row = db.prepare('SELECT leave_balance FROM users WHERE id = ?').get(userId);
  db.close();
  return row.leave_balance;
}

async function login(page, userName) {
  await page.goto('/');
  await page.getByLabel('Người dùng').selectOption({ label: userName });
  await page.getByRole('button', { name: 'Đăng nhập' }).click();
}

test('nhân viên tạo đơn, quản lý duyệt, số ngày phép còn lại giảm trong DB', async ({ page }) => {
  expect(readBalance(1)).toBe(10);

  await login(page, 'Nguyễn Văn An (nhân viên)');
  await page.getByLabel('Từ ngày').fill('2030-03-04');
  await page.getByLabel('Đến ngày').fill('2030-03-06');
  await page.getByLabel('Lý do').fill('Nghỉ phép năm');
  await page.getByRole('button', { name: 'Gửi đơn' }).click();
  await expect(page.getByRole('row', { name: /2030-03-04.*Chờ duyệt/ })).toBeVisible();

  await page.getByRole('button', { name: 'Đăng xuất' }).click();
  await login(page, 'Lê Quốc Cường (quản lý)');
  const pendingRow = page.getByRole('row', { name: /Nguyễn Văn An.*2030-03-04.*Chờ duyệt/ });
  await pendingRow.getByRole('button', { name: 'Duyệt' }).click();
  await expect(page.getByRole('row', { name: /Nguyễn Văn An.*2030-03-04.*Đã duyệt/ })).toBeVisible();

  expect(readBalance(1)).toBe(7);
});
