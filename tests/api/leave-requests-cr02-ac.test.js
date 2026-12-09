import { describe, it, expect, beforeEach, afterEach, vi } from 'vitest';
import request from 'supertest';
import { createApp } from '../../server/app.js';
import { openDb, resetDb } from '../../server/db.js';

// Người dùng mẫu (db/seed.sql): 1 = An (nhân viên, 10 ngày phép), 3 = Cường (quản lý, 12 ngày phép).
const AN = 1;
const CUONG = 3;

// Hôm nay là thứ Hai 02/11/2026, 10:00 giờ Việt Nam.
const TODAY_MON_02_11 = '2026-11-02T03:00:00.000Z';

const MSG = {
  noWorkingDay: 'Đơn không có ngày làm việc nào.',
  tooLate: 'Đơn phải nộp trước ngày bắt đầu nghỉ ít nhất 3 ngày làm việc.',
  startBeforeToday: 'Ngày bắt đầu nghỉ không được trước ngày nộp đơn.',
  overlap: 'Đơn bị trùng ngày với một đơn khác của bạn.',
  overBalance: 'Số ngày nghỉ vượt quá số ngày phép còn lại.',
};

function tooMany(days) {
  return `Đơn nghỉ tối đa 5 ngày làm việc liên tiếp. Đơn của bạn có ${days} ngày làm việc.`;
}

function setNow(iso) {
  vi.setSystemTime(new Date(iso));
}

function createTestApp() {
  const db = openDb(':memory:');
  resetDb(db);
  return { db, app: createApp(db) };
}

function postLeave(app, userId, startDate, endDate) {
  return request(app)
    .post('/api/leave-requests')
    .set('X-User-Id', String(userId))
    .send({ startDate, endDate });
}

function approve(app, id) {
  return request(app).post(`/api/leave-requests/${id}/approve`).set('X-User-Id', String(CUONG));
}

async function balanceOf(app, userId) {
  const res = await request(app).get('/api/me').set('X-User-Id', String(userId));
  return res.body.leaveBalance;
}

function countRequests(db) {
  return db.prepare('SELECT COUNT(*) AS n FROM leave_requests').get().n;
}

function insertLegacyRequest(db, userId, startDate, endDate, days) {
  const info = db
    .prepare(
      `INSERT INTO leave_requests (user_id, start_date, end_date, days, reason, status, created_at)
       VALUES (?, ?, ?, ?, ?, 'pending', ?)`,
    )
    .run(userId, startDate, endDate, days, 'Đơn dựng sẵn', '2026-10-01T03:00:00.000Z');
  return Number(info.lastInsertRowid);
}

beforeEach(() => {
  vi.useFakeTimers({ toFake: ['Date'] });
  setNow(TODAY_MON_02_11);
});

afterEach(() => {
  vi.useRealTimers();
});

describe('CR-02: tính ngày làm việc', () => {
  it('[AC-01] TC-01: đơn thứ Sáu 06/11 đến thứ Hai 09/11 có days bằng 2 và danh sách hiện 2', async () => {
    const { app } = createTestApp();

    const res = await postLeave(app, AN, '2026-11-06', '2026-11-09');

    expect(res.status).toBe(201);
    expect(res.body.days).toBe(2);
    const list = await request(app).get('/api/leave-requests').set('X-User-Id', String(AN));
    const created = list.body.find((item) => item.id === res.body.id);
    expect(created.days).toBe(2);
  });

  it('[AC-02] TC-02: duyệt đơn 2 ngày làm việc thì An còn 8 ngày phép', async () => {
    const { app } = createTestApp();
    const created = await postLeave(app, AN, '2026-11-06', '2026-11-09');
    expect(created.status).toBe(201);

    const res = await approve(app, created.body.id);

    expect(res.status).toBe(200);
    expect(await balanceOf(app, AN)).toBe(8);
  });

  it('[AC-03] TC-03: tuần 01/02/2027 đến 05/02/2027 chưa là ngày lễ nên được tính 5 ngày', async () => {
    const { app } = createTestApp();

    const res = await postLeave(app, AN, '2027-02-01', '2027-02-05');

    expect(res.status).toBe(201);
    expect(res.body.days).toBe(5);
  });

  it('[AC-04] TC-04: thêm ngày lễ 23/11 sau khi nộp thì duyệt vẫn trừ 5 ngày, An còn 5', async () => {
    const { db, app } = createTestApp();
    const created = await postLeave(app, AN, '2026-11-18', '2026-11-25');
    expect(created.status).toBe(201);
    expect(created.body.days).toBe(5);
    db.prepare('INSERT INTO holidays (date, name) VALUES (?, ?)').run('2026-11-23', 'Ngày lễ thêm');

    const res = await approve(app, created.body.id);

    expect(res.status).toBe(200);
    expect(await balanceOf(app, AN)).toBe(5);
  });

  it('[AC-05] TC-05 (phủ định): An nộp đơn chỉ có thứ Bảy 07/11 và Chủ nhật 08/11 bị từ chối', async () => {
    const { db, app } = createTestApp();
    const before = countRequests(db);

    const res = await postLeave(app, AN, '2026-11-07', '2026-11-08');

    expect(res.status).toBe(400);
    expect(res.body).toEqual({ error: MSG.noWorkingDay });
    expect(countRequests(db)).toBe(before);
    expect(await balanceOf(app, AN)).toBe(10);
  });

  it('[AC-05] TC-06 (phủ định): Cường nộp đơn chỉ có thứ Bảy và Chủ nhật cũng bị từ chối', async () => {
    const { db, app } = createTestApp();
    const before = countRequests(db);

    const res = await postLeave(app, CUONG, '2026-11-07', '2026-11-08');

    expect(res.status).toBe(400);
    expect(res.body).toEqual({ error: MSG.noWorkingDay });
    expect(countRequests(db)).toBe(before);
  });
});

describe('CR-02: giới hạn 5 ngày làm việc', () => {
  it('[AC-06] TC-07 (phủ định): đơn 18/11 đến 26/11 có 6 ngày làm việc bị từ chối', async () => {
    const { db, app } = createTestApp();
    const before = countRequests(db);

    const res = await postLeave(app, AN, '2026-11-18', '2026-11-26');

    expect(res.status).toBe(400);
    expect(res.body).toEqual({ error: tooMany(6) });
    expect(countRequests(db)).toBe(before);
    expect(await balanceOf(app, AN)).toBe(10);
  });

  it('[AC-06] TC-08: đơn 18/11 đến 25/11 đúng 5 ngày làm việc được nhận (biên)', async () => {
    const { app } = createTestApp();

    const res = await postLeave(app, AN, '2026-11-18', '2026-11-25');

    expect(res.status).toBe(201);
    expect(res.body.days).toBe(5);
  });

  it('[AC-07] TC-09: đơn 4 ngày làm việc nộp sau đơn 5 ngày vẫn được nhận, không cộng dồn', async () => {
    const { app } = createTestApp();
    const first = await postLeave(app, AN, '2026-11-11', '2026-11-17');
    expect(first.status).toBe(201);
    expect(first.body.days).toBe(5);

    const res = await postLeave(app, AN, '2026-11-18', '2026-11-24');

    expect(res.status).toBe(201);
    expect(res.body.days).toBe(4);
  });
});

describe('CR-02: hạn nộp 3 ngày làm việc của nhân viên', () => {
  it('[AC-08] TC-10 (phủ định): đơn một ngày thứ Năm 05/11 chỉ có 2 ngày làm việc ở giữa nên bị từ chối', async () => {
    const { db, app } = createTestApp();
    const before = countRequests(db);

    const res = await postLeave(app, AN, '2026-11-05', '2026-11-05');

    expect(res.status).toBe(400);
    expect(res.body).toEqual({ error: MSG.tooLate });
    expect(countRequests(db)).toBe(before);
    expect(await balanceOf(app, AN)).toBe(10);
  });

  it('[AC-08] TC-11: đơn một ngày thứ Sáu 06/11 có đúng 3 ngày làm việc ở giữa được nhận (biên)', async () => {
    const { app } = createTestApp();

    const res = await postLeave(app, AN, '2026-11-06', '2026-11-06');

    expect(res.status).toBe(201);
    expect(res.body.days).toBe(1);
  });

  it('[AC-08] TC-12: đơn bắt đầu thứ Bảy 07/11 đến thứ Hai 09/11 có 4 ngày làm việc ở giữa được nhận (biên)', async () => {
    const { app } = createTestApp();

    const res = await postLeave(app, AN, '2026-11-07', '2026-11-09');

    expect(res.status).toBe(201);
    expect(res.body.days).toBe(1);
  });

  it('[AC-08] TC-13 (phủ định): nộp thứ Ba 17/11, bắt đầu thứ Hai 23/11, ngày lễ 20/11 không đếm nên bị từ chối', async () => {
    setNow('2026-11-17T03:00:00.000Z');
    const { db, app } = createTestApp();
    const before = countRequests(db);

    const res = await postLeave(app, AN, '2026-11-23', '2026-11-23');

    expect(res.status).toBe(400);
    expect(res.body).toEqual({ error: MSG.tooLate });
    expect(countRequests(db)).toBe(before);
  });

  it('[AC-08] TC-14: nộp thứ Ba 17/11, bắt đầu thứ Ba 24/11 có 3 ngày làm việc ở giữa được nhận (biên)', async () => {
    setNow('2026-11-17T03:00:00.000Z');
    const { app } = createTestApp();

    const res = await postLeave(app, AN, '2026-11-24', '2026-11-24');

    expect(res.status).toBe(201);
    expect(res.body.days).toBe(1);
  });

  it('[AC-09] TC-15 (phủ định): nhận lúc 18:00 UTC 02/11 là 03/11 giờ Việt Nam nên đơn ngày 06/11 bị từ chối', async () => {
    setNow('2026-11-02T18:00:00.000Z');
    const { db, app } = createTestApp();
    const before = countRequests(db);

    const res = await postLeave(app, AN, '2026-11-06', '2026-11-06');

    expect(res.status).toBe(400);
    expect(res.body).toEqual({ error: MSG.tooLate });
    expect(countRequests(db)).toBe(before);
  });

  it('[AC-10] TC-16: nộp thứ Bảy 07/11 cho thứ Năm 12/11 có 3 ngày làm việc ở giữa được nhận', async () => {
    setNow('2026-11-07T03:00:00.000Z');
    const { app } = createTestApp();

    const res = await postLeave(app, AN, '2026-11-12', '2026-11-12');

    expect(res.status).toBe(201);
    expect(res.body.days).toBe(1);
  });

  it('[AC-10] TC-17 (phủ định): nộp thứ Bảy 07/11 cho thứ Tư 11/11 chỉ có 2 ngày làm việc ở giữa nên bị từ chối', async () => {
    setNow('2026-11-07T03:00:00.000Z');
    const { db, app } = createTestApp();
    const before = countRequests(db);

    const res = await postLeave(app, AN, '2026-11-11', '2026-11-11');

    expect(res.status).toBe(400);
    expect(res.body).toEqual({ error: MSG.tooLate });
    expect(countRequests(db)).toBe(before);
  });
});

describe('CR-02: quản lý nộp đơn cho chính mình', () => {
  it('[AC-11] TC-18: Cường nộp đơn một ngày thứ Hai 02/11 (ngày nộp) được nhận, days bằng 1', async () => {
    const { app } = createTestApp();

    const res = await postLeave(app, CUONG, '2026-11-02', '2026-11-02');

    expect(res.status).toBe(201);
    expect(res.body.days).toBe(1);
  });

  it('[AC-11] TC-19: Cường nộp đơn bắt đầu sau ngày nộp (03/11) được nhận', async () => {
    const { app } = createTestApp();

    const res = await postLeave(app, CUONG, '2026-11-03', '2026-11-03');

    expect(res.status).toBe(201);
    expect(res.body.days).toBe(1);
  });

  it('[AC-12] TC-20 (phủ định): Cường nộp đơn từ thứ Sáu 30/10 đến thứ Hai 02/11 bị từ chối vì bắt đầu trước ngày nộp', async () => {
    const { db, app } = createTestApp();
    const before = countRequests(db);

    const res = await postLeave(app, CUONG, '2026-10-30', '2026-11-02');

    expect(res.status).toBe(400);
    expect(res.body).toEqual({ error: MSG.startBeforeToday });
    expect(countRequests(db)).toBe(before);
    expect(await balanceOf(app, CUONG)).toBe(12);
  });

  it('[AC-13] TC-21 (phủ định): Cường nộp đơn 02/11 đến 09/11 có 6 ngày làm việc bị từ chối', async () => {
    const { db, app } = createTestApp();
    const before = countRequests(db);

    const res = await postLeave(app, CUONG, '2026-11-02', '2026-11-09');

    expect(res.status).toBe(400);
    expect(res.body).toEqual({ error: tooMany(6) });
    expect(countRequests(db)).toBe(before);
    expect(await balanceOf(app, CUONG)).toBe(12);
  });

  it('[AC-14] TC-22 (phủ định): An nộp đơn một ngày thứ Hai 02/11 bị từ chối vì nhân viên không được miễn hạn nộp', async () => {
    const { db, app } = createTestApp();
    const before = countRequests(db);

    const res = await postLeave(app, AN, '2026-11-02', '2026-11-02');

    expect(res.status).toBe(400);
    expect(res.body).toEqual({ error: MSG.tooLate });
    expect(countRequests(db)).toBe(before);
  });
});

describe('CR-02: trùng ngày và số ngày phép', () => {
  it('[AC-15] TC-23 (phủ định): đơn thứ Bảy 07/11 đến thứ Ba 10/11 trùng ngày 07/11 với đơn đang chờ duyệt', async () => {
    const { db, app } = createTestApp();
    const first = await postLeave(app, AN, '2026-11-06', '2026-11-07');
    expect(first.status).toBe(201);
    const before = countRequests(db);

    const res = await postLeave(app, AN, '2026-11-07', '2026-11-10');

    expect(res.status).toBe(409);
    expect(res.body).toEqual({ error: MSG.overlap });
    expect(countRequests(db)).toBe(before);
  });

  it('[AC-16] TC-24 (phủ định): An còn 2 ngày phép nộp đơn 3 ngày làm việc bị từ chối', async () => {
    const { db, app } = createTestApp();
    db.prepare('UPDATE users SET leave_balance = 2 WHERE id = ?').run(AN);
    const before = countRequests(db);

    const res = await postLeave(app, AN, '2026-11-06', '2026-11-10');

    expect(res.status).toBe(409);
    expect(res.body).toEqual({ error: MSG.overBalance });
    expect(countRequests(db)).toBe(before);
    expect(await balanceOf(app, AN)).toBe(2);
  });

  it('[AC-17] TC-25 (phủ định): duyệt đơn 3 ngày khi An còn 2 ngày phép không thành công, đơn vẫn chờ duyệt', async () => {
    const { db, app } = createTestApp();
    db.prepare('UPDATE users SET leave_balance = 2 WHERE id = ?').run(AN);
    const id = insertLegacyRequest(db, AN, '2026-11-09', '2026-11-11', 3);

    const res = await approve(app, id);

    expect(res.status).not.toBe(200);
    const row = db.prepare('SELECT status FROM leave_requests WHERE id = ?').get(id);
    expect(row.status).toBe('pending');
    expect(await balanceOf(app, AN)).toBe(2);
  });
});

describe('CR-02: thứ tự kiểm và lúc duyệt', () => {
  it('[AC-18] TC-26 (phủ định): đơn quá 5 ngày và nộp muộn chỉ báo đúng một lý do là quá 5 ngày làm việc', async () => {
    const { db, app } = createTestApp();
    const before = countRequests(db);

    const res = await postLeave(app, AN, '2026-11-03', '2026-11-16');

    expect(res.status).toBe(400);
    expect(res.body).toEqual({ error: tooMany(10) });
    expect(countRequests(db)).toBe(before);
  });

  it('[AC-19] TC-27: duyệt đơn hợp lệ vào thứ Năm 05/11 không kiểm lại hạn nộp, An giảm 1 ngày phép', async () => {
    const { app } = createTestApp();
    const created = await postLeave(app, AN, '2026-11-06', '2026-11-06');
    expect(created.status).toBe(201);
    setNow('2026-11-05T03:00:00.000Z');

    const res = await approve(app, created.body.id);

    expect(res.status).toBe(200);
    expect(res.body.status).toBe('approved');
    expect(await balanceOf(app, AN)).toBe(9);
  });

  it('[AC-20] TC-28: đơn tạo trước CR-02 có days bằng 4 khi duyệt trừ 4, An còn 6 và danh sách vẫn hiện 4', async () => {
    const { db, app } = createTestApp();
    const id = insertLegacyRequest(db, AN, '2026-11-06', '2026-11-09', 4);

    const res = await approve(app, id);

    expect(res.status).toBe(200);
    expect(await balanceOf(app, AN)).toBe(6);
    const list = await request(app).get('/api/leave-requests').set('X-User-Id', String(AN));
    expect(list.body.find((item) => item.id === id).days).toBe(4);
  });
});
