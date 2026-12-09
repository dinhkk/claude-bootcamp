import { describe, it, expect } from 'vitest';
import request from 'supertest';
import { createApp } from '../../server/app.js';
import { openDb, resetDb } from '../../server/db.js';

describe('API đơn nghỉ phép', () => {
  it('nhân viên tạo đơn, quản lý duyệt, số ngày phép còn lại giảm', async () => {
    const db = openDb(':memory:');
    resetDb(db);
    const app = createApp(db);

    const created = await request(app)
      .post('/api/leave-requests')
      .set('X-User-Id', '1')
      .send({ startDate: '2030-03-04', endDate: '2030-03-06', reason: 'Nghỉ phép năm' });
    expect(created.status).toBe(201);
    expect(created.body.days).toBe(3);
    expect(created.body.status).toBe('pending');

    const approved = await request(app)
      .post(`/api/leave-requests/${created.body.id}/approve`)
      .set('X-User-Id', '3');
    expect(approved.status).toBe(200);
    expect(approved.body.status).toBe('approved');

    const me = await request(app).get('/api/me').set('X-User-Id', '1');
    expect(me.body.leaveBalance).toBe(7);
  });
});
