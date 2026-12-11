import { Router } from 'express';
import {
  MAX_LEAVE_DAYS,
  MIN_NOTICE_WORKING_DAYS,
  checkNotice,
  countLeaveDays,
  exceedsMaxDays,
  todayInVietnam,
} from '../leave-rules.js';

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
    decidedByName: row.decided_by_name,
    decidedAt: row.decided_at,
  };
}

const VALID_STATUSES = ['pending', 'approved', 'rejected'];

// LEFT JOIN cho người duyệt: đơn chờ duyệt có decided_by là NULL nên decided_by_name là NULL.
const selectWithUserName =
  'SELECT lr.*, u.name AS user_name, d.name AS decided_by_name FROM leave_requests lr ' +
  'JOIN users u ON u.id = lr.user_id LEFT JOIN users d ON d.id = lr.decided_by';

// Quyền xem một đơn: quản lý, hoặc chính người nộp đơn. KHÔNG dùng cho duyệt hay từ chối đơn.
function canAccessRequest(user, request) {
  return user.role === 'manager' || request.user_id === user.id;
}

// Tìm đơn theo mã rồi kiểm quyền. Trả đơn khi hợp lệ.
// Khi không hợp lệ: gửi lỗi 404 hoặc 403 qua res rồi trả null.
function loadAuthorizedRequest(db, req, res) {
  const request = db.prepare('SELECT * FROM leave_requests WHERE id = ?').get(req.params.id);
  if (!request) {
    res.status(404).json({ error: 'Không tìm thấy đơn.' });
    return null;
  }
  if (!canAccessRequest(req.user, request)) {
    res.status(403).json({ error: 'Bạn không có quyền với đơn này.' });
    return null;
  }
  return request;
}

export function createLeaveRequestsRouter(db, { now = () => new Date() } = {}) {
  const router = Router();

  router.get('/', (req, res) => {
    const { status } = req.query;
    if (status !== undefined && !VALID_STATUSES.includes(status)) {
      return res
        .status(400)
        .json({ error: 'Trạng thái không hợp lệ. Dùng pending, approved hoặc rejected.' });
    }

    const conditions = [];
    const params = [];
    if (req.user.role !== 'manager') {
      conditions.push('lr.user_id = ?');
      params.push(req.user.id);
    }
    if (status !== undefined) {
      conditions.push('lr.status = ?');
      params.push(status);
    }
    const where = conditions.length > 0 ? ' WHERE ' + conditions.join(' AND ') : '';

    const rows = db.prepare(selectWithUserName + where + ' ORDER BY lr.id DESC').all(...params);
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

    const holidays = new Set(db.prepare('SELECT date FROM holidays').all().map((row) => row.date));
    const days = countLeaveDays(startDate, endDate, holidays);
    if (days === 0) {
      return res.status(400).json({ error: 'Đơn không có ngày làm việc nào.' });
    }
    if (exceedsMaxDays(days)) {
      return res.status(400).json({
        error: `Đơn nghỉ tối đa ${MAX_LEAVE_DAYS} ngày làm việc liên tiếp. Đơn của bạn có ${days} ngày làm việc.`,
      });
    }

    // Ngày nộp là ngày của đồng hồ server theo giờ Việt Nam, không lấy từ body hay header.
    const noticeProblem = checkNotice({
      role: req.user.role,
      today: todayInVietnam(now()),
      startDate,
      holidays,
    });
    if (noticeProblem === 'too-late') {
      return res.status(400).json({
        error: `Đơn phải nộp trước ngày bắt đầu nghỉ ít nhất ${MIN_NOTICE_WORKING_DAYS} ngày làm việc.`,
      });
    }
    if (noticeProblem === 'start-before-today') {
      return res.status(400).json({ error: 'Ngày bắt đầu nghỉ không được trước ngày nộp đơn.' });
    }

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
      .run(req.user.id, startDate, endDate, days, reason ?? '', now().toISOString());

    const created = db
      .prepare(selectWithUserName + ' WHERE lr.id = ?')
      .get(result.lastInsertRowid);
    res.status(201).json(toResponse(created));
  });

  router.get('/:id', (req, res) => {
    const request = loadAuthorizedRequest(db, req, res);
    if (!request) {
      return;
    }
    res.json(toResponse(db.prepare(selectWithUserName + ' WHERE lr.id = ?').get(request.id)));
  });

  router.post('/:id/approve', (req, res) => {
    // Chỉ quản lý được duyệt đơn. Kiểm trước khi tìm đơn, như trước khi gộp kiểm quyền.
    if (req.user.role !== 'manager') {
      return res.status(403).json({ error: 'Chỉ quản lý được duyệt đơn.' });
    }

    const request = loadAuthorizedRequest(db, req, res);
    if (!request) {
      return;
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

    const request = loadAuthorizedRequest(db, req, res);
    if (!request) {
      return;
    }
    if (request.status !== 'pending') {
      return res.status(409).json({ error: 'Đơn này đã được xử lý.' });
    }

    // Đơn bị từ chối: trả lại số ngày phép của đơn cho nhân viên.
    db.exec('BEGIN');
    try {
      db.prepare('UPDATE users SET leave_balance = leave_balance + ? WHERE id = ?').run(
        request.days,
        request.user_id,
      );
      db.prepare(
        `UPDATE leave_requests SET status = 'rejected', decided_by = ?, decided_at = ? WHERE id = ?`,
      ).run(req.user.id, new Date().toISOString(), request.id);
      db.exec('COMMIT');
    } catch (error) {
      db.exec('ROLLBACK');
      throw error;
    }

    res.json(toResponse(db.prepare(selectWithUserName + ' WHERE lr.id = ?').get(request.id)));
  });

  return router;
}
