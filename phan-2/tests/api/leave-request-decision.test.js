import { describe, it, expect } from 'vitest';
import request from 'supertest';
import { createApp } from '../../server/app.js';
import { openDb, resetDb } from '../../server/db.js';

function createTestApp() {
  const db = openDb(':memory:');
  resetDb(db);
  return { db, app: createApp(db) };
}

// Đơn mã 4 là đơn chờ duyệt của Trần Thị Bình (mã 2, nhân viên) trong dữ liệu mẫu.
describe('quyền duyệt và từ chối đơn', () => {
  it('nhân viên duyệt đơn của chính mình nhận 403', async () => {
    const { db, app } = createTestApp();

    const res = await request(app).post('/api/leave-requests/4/approve').set('X-User-Id', '2');

    expect(res.status).toBe(403);
    expect(db.prepare('SELECT status FROM leave_requests WHERE id = 4').get().status).toBe('pending');
  });

  it('nhân viên từ chối đơn của chính mình nhận 403', async () => {
    const { db, app } = createTestApp();

    const res = await request(app).post('/api/leave-requests/4/reject').set('X-User-Id', '2');

    expect(res.status).toBe(403);
    expect(db.prepare('SELECT status FROM leave_requests WHERE id = 4').get().status).toBe('pending');
  });

  it('nhân viên duyệt đơn của người khác nhận 403', async () => {
    const { app } = createTestApp();

    const res = await request(app).post('/api/leave-requests/4/approve').set('X-User-Id', '1');

    expect(res.status).toBe(403);
  });

  it('nhân viên duyệt đơn không có nhận 403, như trước khi gộp kiểm quyền', async () => {
    const { app } = createTestApp();

    const res = await request(app).post('/api/leave-requests/999/approve').set('X-User-Id', '1');

    expect(res.status).toBe(403);
  });

  it('quản lý vẫn duyệt được đơn của nhân viên', async () => {
    const { app } = createTestApp();

    const res = await request(app).post('/api/leave-requests/4/approve').set('X-User-Id', '3');

    expect(res.status).toBe(200);
    expect(res.body.status).toBe('approved');
  });
});
