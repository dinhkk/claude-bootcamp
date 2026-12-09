import { describe, it, expect } from 'vitest';
import request from 'supertest';
import { createApp } from '../../server/app.js';
import { openDb, resetDb } from '../../server/db.js';

// Giờ cố định: thứ Hai 02/11/2026, 10:00 giờ Việt Nam. Test KHÔNG ĐƯỢC dùng ngày thật của máy.
const NOW = new Date('2026-11-02T03:00:00.000Z');

// Ngày nghỉ nằm ở năm 2030 nên luôn đủ hạn nộp so với NOW.
// 2030-03-04 là thứ Hai; 2030-03-08 là thứ Sáu; 2030-03-09 là thứ Bảy; 2030-03-11 là thứ Hai.
const RESPONSE_FIELDS = [
  'createdAt',
  'days',
  'decidedAt',
  'decidedBy',
  'decidedByName',
  'endDate',
  'id',
  'reason',
  'startDate',
  'status',
  'userId',
  'userName',
];

function createTestApp() {
  const db = openDb(':memory:');
  resetDb(db);
  return { db, app: createApp(db, { now: () => NOW }) };
}

function postLeave(app, userId, body) {
  return request(app).post('/api/leave-requests').set('X-User-Id', String(userId)).send(body);
}

// Hành vi hiện tại KHÔNG đổi sau CR-02: test phải vẫn đạt sau khi sửa.
describe('POST /api/leave-requests: hành vi giữ nguyên', () => {
  it('đơn hợp lệ trả 201 với đủ 12 trường và trạng thái chờ duyệt', async () => {
    const { app } = createTestApp();

    const res = await postLeave(app, 1, { startDate: '2030-03-04', endDate: '2030-03-06', reason: 'Nghỉ phép năm' });

    expect(res.status).toBe(201);
    expect(Object.keys(res.body).sort()).toEqual(RESPONSE_FIELDS);
    expect(res.body).toMatchObject({ days: 3, status: 'pending', userId: 1, reason: 'Nghỉ phép năm' });
    expect(res.body.decidedBy).toBeNull();
  });

  it('ngày sai định dạng trả 400', async () => {
    const { app } = createTestApp();

    const res = await postLeave(app, 1, { startDate: '2030-3-4', endDate: '2030-03-06' });

    expect(res.status).toBe(400);
    expect(res.body).toEqual({ error: 'Ngày nghỉ không hợp lệ. Dùng định dạng YYYY-MM-DD.' });
  });

  it('ngày kết thúc trước ngày bắt đầu trả 400', async () => {
    const { app } = createTestApp();

    const res = await postLeave(app, 1, { startDate: '2030-03-06', endDate: '2030-03-04' });

    expect(res.status).toBe(400);
    expect(res.body).toEqual({ error: 'Ngày kết thúc phải từ ngày bắt đầu trở đi.' });
  });

  it('đơn trùng ngày với đơn khác của cùng người trả 409', async () => {
    const { app } = createTestApp();
    const first = await postLeave(app, 1, { startDate: '2030-03-04', endDate: '2030-03-06' });
    expect(first.status).toBe(201);

    const res = await postLeave(app, 1, { startDate: '2030-03-06', endDate: '2030-03-08' });

    expect(res.status).toBe(409);
    expect(res.body).toEqual({ error: 'Đơn bị trùng ngày với một đơn khác của bạn.' });
  });

  it('đơn vượt số ngày phép còn lại trả 409 và không tạo đơn mới', async () => {
    const { db, app } = createTestApp();
    db.prepare('UPDATE users SET leave_balance = 2 WHERE id = 1').run();
    const before = db.prepare('SELECT COUNT(*) AS n FROM leave_requests').get().n;

    const res = await postLeave(app, 1, { startDate: '2030-03-04', endDate: '2030-03-06' });

    expect(res.status).toBe(409);
    expect(res.body).toEqual({ error: 'Số ngày nghỉ vượt quá số ngày phép còn lại.' });
    expect(db.prepare('SELECT COUNT(*) AS n FROM leave_requests').get().n).toBe(before);
  });
});

// Hành vi đã đổi theo AC của CR-02. Mỗi test ghi mã AC, kết quả trước CR-02 và lý do đổi.
// Lý do đổi cũng nằm ở docs/changes/archive/CR-02/review.md.
describe('POST /api/leave-requests: hành vi đổi theo CR-02', () => {
  // AC-01: trước CR-02 `days` bằng 4 (4 ngày lịch); từ CR-02 `days` là số ngày làm việc.
  it('đơn từ thứ Sáu đến thứ Hai tính 2 ngày làm việc', async () => {
    const { app } = createTestApp();

    const res = await postLeave(app, 1, { startDate: '2030-03-08', endDate: '2030-03-11' });

    expect(res.status).toBe(201);
    expect(res.body.days).toBe(2);
  });

  // AC-05: trước CR-02 đơn chỉ có thứ Bảy, Chủ nhật được nhận (201, `days` bằng 2); từ CR-02 bị từ chối.
  it('đơn chỉ có thứ Bảy và Chủ nhật bị từ chối vì không có ngày làm việc', async () => {
    const { app } = createTestApp();

    const res = await postLeave(app, 1, { startDate: '2030-03-09', endDate: '2030-03-10' });

    expect(res.status).toBe(400);
    expect(res.body).toEqual({ error: 'Đơn không có ngày làm việc nào.' });
  });

  // AC-06: trước CR-02 đơn 6 ngày làm việc được nhận (201, `days` bằng 8); từ CR-02 bị từ chối.
  it('đơn 6 ngày làm việc bị từ chối vì quá 5 ngày', async () => {
    const { app } = createTestApp();

    const res = await postLeave(app, 1, { startDate: '2030-03-04', endDate: '2030-03-11' });

    expect(res.status).toBe(400);
    expect(res.body.error).toBe(
      'Đơn nghỉ tối đa 5 ngày làm việc liên tiếp. Đơn của bạn có 6 ngày làm việc.',
    );
  });
});
