INSERT INTO users (id, name, role, leave_balance) VALUES
  (1, 'Nguyễn Văn An', 'employee', 10),
  (2, 'Trần Thị Bình', 'employee', 10),
  (3, 'Lê Quốc Cường', 'manager', 12);

INSERT INTO leave_requests (user_id, start_date, end_date, days, reason, status, created_at, decided_by, decided_at) VALUES
  (1, '2026-09-14', '2026-09-15', 2, 'Việc gia đình', 'approved', '2026-09-01T09:00:00.000Z', 3, '2026-09-02T09:00:00.000Z'),
  (1, '2026-10-05', '2026-10-05', 1, 'Khám sức khoẻ', 'rejected', '2026-09-28T09:00:00.000Z', 3, '2026-09-29T09:00:00.000Z'),
  (2, '2026-08-03', '2026-08-04', 2, 'Du lịch', 'approved', '2026-07-20T09:00:00.000Z', 3, '2026-07-21T09:00:00.000Z'),
  (2, '2026-11-09', '2026-11-11', 3, 'Về quê', 'pending', '2026-10-20T09:00:00.000Z', NULL, NULL);

INSERT INTO holidays (date, name) VALUES
  ('2026-11-20', 'Ngày truyền thống công ty ABC'),
  ('2026-12-31', 'Nghỉ cuối năm'),
  ('2027-01-01', 'Tết Dương lịch');
