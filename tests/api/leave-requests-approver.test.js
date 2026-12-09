import { describe, it, expect } from 'vitest';
import request from 'supertest';
import { createApp } from '../../server/app.js';
import { openDb, resetDb } from '../../server/db.js';

describe('GET /api/leave-requests: người duyệt', () => {
  it('đơn đã xử lý có decidedByName là tên quản lý, đơn chờ duyệt có decidedByName là null', async () => {
    const db = openDb(':memory:');
    resetDb(db);
    const app = createApp(db);

    const res = await request(app).get('/api/leave-requests').set('X-User-Id', '3');

    expect(res.status).toBe(200);
    const statuses = new Set(res.body.map((item) => item.status));
    expect(statuses).toEqual(new Set(['pending', 'approved', 'rejected']));
    for (const item of res.body) {
      expect(item.decidedByName).toBe(item.status === 'pending' ? null : 'Lê Quốc Cường');
    }
  });
});
