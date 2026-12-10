import { describe, it, expect } from 'vitest';
import request from 'supertest';
import { createApp } from '../../server/app.js';
import { openDb, resetDb } from '../../server/db.js';

function createTestApp() {
  const db = openDb(':memory:');
  resetDb(db);
  return createApp(db);
}

describe('GET /api/leave-requests/:id', () => {
  it('quản lý xem được đơn của nhân viên', async () => {
    const app = createTestApp();

    const res = await request(app).get('/api/leave-requests/1').set('X-User-Id', '3');

    expect(res.status).toBe(200);
    expect(res.body.id).toBe(1);
    expect(res.body.userName).toBe('Nguyễn Văn An');
  });

  it('nhân viên xem được đơn của mình', async () => {
    const app = createTestApp();

    const res = await request(app).get('/api/leave-requests/1').set('X-User-Id', '1');

    expect(res.status).toBe(200);
    expect(res.body.userId).toBe(1);
  });

  it('nhân viên xem đơn của người khác nhận 403', async () => {
    const app = createTestApp();

    const res = await request(app).get('/api/leave-requests/3').set('X-User-Id', '1');

    expect(res.status).toBe(403);
  });

  it('đơn không có nhận 404', async () => {
    const app = createTestApp();

    const res = await request(app).get('/api/leave-requests/999').set('X-User-Id', '3');

    expect(res.status).toBe(404);
    expect(res.body.error).toBe('Không tìm thấy đơn.');
  });
});
