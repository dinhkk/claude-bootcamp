import { describe, it, expect } from 'vitest';
import request from 'supertest';
import { createApp } from '../../server/app.js';
import { openDb, resetDb } from '../../server/db.js';

function createTestApp() {
  const db = openDb(':memory:');
  resetDb(db);
  return { db, app: createApp(db) };
}

describe('GET /api/leave-requests?status=', () => {
  it('status=pending chỉ trả đơn chờ duyệt', async () => {
    const { app } = createTestApp();

    const res = await request(app).get('/api/leave-requests?status=pending').set('X-User-Id', '3');

    expect(res.status).toBe(200);
    expect(res.body.length).toBeGreaterThan(0);
    expect(res.body.every((item) => item.status === 'pending')).toBe(true);
  });

  it('không có status thì trả đủ đơn như trước', async () => {
    const { db, app } = createTestApp();
    const total = db.prepare('SELECT COUNT(*) AS n FROM leave_requests').get().n;

    const all = await request(app).get('/api/leave-requests').set('X-User-Id', '3');
    expect(all.status).toBe(200);
    expect(all.body).toHaveLength(total);

    let filteredTotal = 0;
    for (const status of ['pending', 'approved', 'rejected']) {
      const res = await request(app).get(`/api/leave-requests?status=${status}`).set('X-User-Id', '3');
      filteredTotal += res.body.length;
    }
    expect(filteredTotal).toBe(total);
  });

  it('status=abc trả 400 kèm thông báo tiếng Việt', async () => {
    const { app } = createTestApp();

    const res = await request(app).get('/api/leave-requests?status=abc').set('X-User-Id', '3');

    expect(res.status).toBe(400);
    expect(res.body.error).toBe('Trạng thái không hợp lệ. Dùng pending, approved hoặc rejected.');
  });

  it('nhân viên lọc theo status chỉ thấy đơn của mình', async () => {
    const { app } = createTestApp();

    const res = await request(app).get('/api/leave-requests?status=approved').set('X-User-Id', '1');

    expect(res.status).toBe(200);
    expect(res.body.length).toBeGreaterThan(0);
    expect(res.body.every((item) => item.status === 'approved' && item.userId === 1)).toBe(true);
  });
});
