import { Router } from 'express';

// Số ngày nghỉ = số ngày lịch từ startDate đến endDate, tính cả hai đầu.
export function countLeaveDays(startDate, endDate) {
  const start = Date.parse(startDate + 'T00:00:00Z');
  const end = Date.parse(endDate + 'T00:00:00Z');
  return Math.round((end - start) / 86400000) + 1;
}

export function isValidDateString(value) {
  if (typeof value !== 'string' || !/^\d{4}-\d{2}-\d{2}$/.test(value)) {
    return false;
  }
  const time = Date.parse(value + 'T00:00:00Z');
  return !Number.isNaN(time) && new Date(time).toISOString().slice(0, 10) === value;
}

function toResponse(row) {
  return {
    id: row.id,
    userId: row.user_id,
    userName: row.user_name,
    startDate: row.start_date,
    endDate: row.end_date,
    days: row.days,
    reason: row.reason,
    status: row.status,
    createdAt: row.created_at,
    decidedBy: row.decided_by,
    decidedAt: row.decided_at,
  };
}

const selectWithUserName =
  'SELECT lr.*, u.name AS user_name FROM leave_requests lr JOIN users u ON u.id = lr.user_id';

export function createLeaveRequestsRouter(db) {
  const router = Router();

  router.get('/', (req, res) => {
    let rows;
    if (req.user.role === 'manager') {
      rows = db.prepare(selectWithUserName + ' ORDER BY lr.id DESC').all();
    } else {
      rows = db
        .prepare(selectWithUserName + ' WHERE lr.user_id = ? ORDER BY lr.id DESC')
        .all(req.user.id);
    }
    res.json(rows.map(toResponse));
  });

  router.post('/', (req, res) => {
    const { startDate, endDate, reason } = req.body ?? {};

    if (!isValidDateString(startDate) || !isValidDateString(endDate)) {
      return res.status(400).json({ error: 'Ngày nghỉ không hợp lệ. Dùng định dạng YYYY-MM-DD.' });
    }
    if (endDate < startDate) {
      return res.status(400).json({ error: 'Ngày kết thúc phải từ ngày bắt đầu trở đi.' });
    }

    const days = countLeaveDays(startDate, endDate);

    // Quy tắc: không trùng ngày với đơn đang chờ hoặc đã duyệt của cùng một người.
    const overlap = db
      .prepare(
        `SELECT id FROM leave_requests
         WHERE user_id = ? AND status IN ('pending', 'approved')
           AND start_date <= ? AND end_date >= ?`,
      )
      .get(req.user.id, endDate, startDate);
    if (overlap) {
      return res.status(409).json({ error: 'Đơn bị trùng ngày với một đơn khác của bạn.' });
    }

    // Quy tắc: không vượt số ngày phép còn lại.
    if (days > req.user.leave_balance) {
      return res.status(409).json({ error: 'Số ngày nghỉ vượt quá số ngày phép còn lại.' });
    }

    const result = db
      .prepare(
        `INSERT INTO leave_requests (user_id, start_date, end_date, days, reason, status, created_at)
         VALUES (?, ?, ?, ?, ?, 'pending', ?)`,
      )
      .run(req.user.id, startDate, endDate, days, reason ?? '', new Date().toISOString());

    const created = db
      .prepare(selectWithUserName + ' WHERE lr.id = ?')
      .get(result.lastInsertRowid);
    res.status(201).json(toResponse(created));
  });

  router.post('/:id/approve', (req, res) => {
    // Chỉ quản lý được duyệt đơn.
    if (req.user.role !== 'manager') {
      return res.status(403).json({ error: 'Chỉ quản lý được duyệt đơn.' });
    }

    const request = db.prepare('SELECT * FROM leave_requests WHERE id = ?').get(req.params.id);
    if (!request) {
      return res.status(404).json({ error: 'Không tìm thấy đơn.' });
    }
    if (request.status !== 'pending') {
      return res.status(409).json({ error: 'Đơn này đã được xử lý.' });
    }

    const applicant = db.prepare('SELECT leave_balance FROM users WHERE id = ?').get(request.user_id);
    if (request.days > applicant.leave_balance) {
      return res.status(409).json({ error: 'Nhân viên không còn đủ số ngày phép.' });
    }

    db.exec('BEGIN');
    try {
      db.prepare('UPDATE users SET leave_balance = leave_balance - ? WHERE id = ?').run(
        request.days,
        request.user_id,
      );
      db.prepare(
        `UPDATE leave_requests SET status = 'approved', decided_by = ?, decided_at = ? WHERE id = ?`,
      ).run(req.user.id, new Date().toISOString(), request.id);
      db.exec('COMMIT');
    } catch (error) {
      db.exec('ROLLBACK');
      throw error;
    }

    res.json(toResponse(db.prepare(selectWithUserName + ' WHERE lr.id = ?').get(request.id)));
  });

  router.post('/:id/reject', (req, res) => {
    if (req.user.role !== 'manager') {
      return res.status(403).json({ error: 'Chỉ quản lý được từ chối đơn.' });
    }

    const request = db.prepare('SELECT * FROM leave_requests WHERE id = ?').get(req.params.id);
    if (!request) {
      return res.status(404).json({ error: 'Không tìm thấy đơn.' });
    }
    if (request.status !== 'pending') {
      return res.status(409).json({ error: 'Đơn này đã được xử lý.' });
    }

    db.prepare(
      `UPDATE leave_requests SET status = 'rejected', decided_by = ?, decided_at = ? WHERE id = ?`,
    ).run(req.user.id, new Date().toISOString(), request.id);

    res.json(toResponse(db.prepare(selectWithUserName + ' WHERE lr.id = ?').get(request.id)));
  });

  return router;
}
