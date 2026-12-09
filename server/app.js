import express from 'express';
import { createLeaveRequestsRouter } from './routes/leave-requests.js';

// now: hàm trả về đối tượng Date của lúc này. Test thay bằng giờ cố định.
export function createApp(db, { now } = {}) {
  const app = express();
  app.use(express.json());

  // Đăng nhập giả lập: chọn một người dùng có sẵn, không có mật khẩu.
  app.get('/api/users', (req, res) => {
    res.json(db.prepare('SELECT id, name, role FROM users ORDER BY id').all());
  });

  app.post('/api/login', (req, res) => {
    const user = db
      .prepare('SELECT id, name, role, leave_balance FROM users WHERE id = ?')
      .get(req.body?.userId);
    if (!user) {
      return res.status(401).json({ error: 'Người dùng không tồn tại.' });
    }
    res.json({ id: user.id, name: user.name, role: user.role, leaveBalance: user.leave_balance });
  });

  // Các route còn lại đọc người dùng từ header X-User-Id.
  app.use('/api', (req, res, next) => {
    const user = db
      .prepare('SELECT id, name, role, leave_balance FROM users WHERE id = ?')
      .get(req.get('x-user-id'));
    if (!user) {
      return res.status(401).json({ error: 'Chưa đăng nhập.' });
    }
    req.user = user;
    next();
  });

  app.get('/api/me', (req, res) => {
    const { id, name, role, leave_balance: leaveBalance } = req.user;
    res.json({ id, name, role, leaveBalance });
  });

  app.use('/api/leave-requests', createLeaveRequestsRouter(db, { now }));

  return app;
}
