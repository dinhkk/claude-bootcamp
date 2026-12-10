import { test, expect } from '@playwright/test';

// Dữ liệu mẫu (db/seed.sql): đơn 1 đã duyệt, đơn 2 bị từ chối, đơn 4 chờ duyệt. Quản lý là Lê Quốc Cường.
const MANAGER = 'Lê Quốc Cường';
const DATE_PATTERN = /^\d{4}-\d{2}-\d{2}$/;

test.beforeEach(async ({ page }) => {
  await page.goto('/');
  await page.getByLabel('Người dùng').selectOption({ label: `${MANAGER} (quản lý)` });
  await page.getByRole('button', { name: 'Đăng nhập' }).click();
  await expect(page.getByTestId('request-1')).toBeVisible();
});

// Ô của một đơn theo tên cột, để test không phụ thuộc số thứ tự cột.
async function cellOf(page, requestId, columnName) {
  const headers = await page.getByRole('columnheader').allTextContents();
  const index = headers.indexOf(columnName);
  expect(index, `không có cột "${columnName}"`).toBeGreaterThan(-1);
  return page.getByTestId(`request-${requestId}`).getByRole('cell').nth(index);
}

test('bảng có cột Người duyệt và Ngày duyệt giữa Trạng thái và Thao tác', async ({ page }) => {
  const headers = await page.getByRole('columnheader').allTextContents();
  const start = headers.indexOf('Trạng thái');
  expect(headers.slice(start, start + 4)).toEqual(['Trạng thái', 'Người duyệt', 'Ngày duyệt', 'Thao tác']);
});

test('đơn đã duyệt và đơn từ chối hiện tên quản lý và ngày duyệt', async ({ page }) => {
  await expect(await cellOf(page, 1, 'Người duyệt')).toHaveText(MANAGER);
  await expect(await cellOf(page, 1, 'Ngày duyệt')).toHaveText('2026-09-02');
  await expect(await cellOf(page, 2, 'Người duyệt')).toHaveText(MANAGER);
  await expect(await cellOf(page, 2, 'Ngày duyệt')).toHaveText('2026-09-29');
});

test('đơn chờ duyệt hiện Chưa có ở cả hai cột', async ({ page }) => {
  await expect(await cellOf(page, 4, 'Người duyệt')).toHaveText('Chưa có');
  await expect(await cellOf(page, 4, 'Ngày duyệt')).toHaveText('Chưa có');
});

test('quản lý duyệt đơn chờ thì dòng đó hiện tên quản lý và ngày, không tải lại trang', async ({ page }) => {
  await page.getByTestId('request-4').getByRole('button', { name: 'Duyệt' }).click();

  await expect(await cellOf(page, 4, 'Người duyệt')).toHaveText(MANAGER);
  await expect(await cellOf(page, 4, 'Ngày duyệt')).toHaveText(DATE_PATTERN);
});
