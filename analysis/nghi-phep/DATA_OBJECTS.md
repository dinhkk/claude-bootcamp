# Đối tượng dữ liệu — nghi-phep

Nguồn: `db/schema.sql:4-9, 11-22`.

## users
| Trường | Kiểu | Ghi chú | Quy tắc dùng |
|---|---|---|---|
| id | INTEGER, khoá chính | | RULE-014, RULE-015 |
| name | TEXT, bắt buộc | | |
| role | TEXT, 'employee' hoặc 'manager' | CHECK | RULE-007, RULE-012 |
| leave_balance | REAL, bắt buộc | số ngày phép còn lại; chỉ giảm khi duyệt | RULE-005, RULE-009, RULE-010 |

## leave_requests
| Trường | Kiểu | Ghi chú | Quy tắc dùng |
|---|---|---|---|
| id | INTEGER, tự tăng | | RULE-012 |
| user_id | INTEGER → users.id | người nộp | RULE-004, RULE-012 |
| start_date, end_date | TEXT YYYY-MM-DD | | RULE-002, RULE-003, RULE-004 |
| days | REAL | tính từ RULE-001 | RULE-005, RULE-009, RULE-010 |
| reason | TEXT, được rỗng | | RULE-006 |
| status | TEXT, 'pending', 'approved', 'rejected', mặc định 'pending' | CHECK | RULE-004, RULE-008, RULE-013 |
| created_at | TEXT ISO | | RULE-006 |
| decided_by | INTEGER → users.id, được rỗng | | RULE-010, RULE-011 |
| decided_at | TEXT, được rỗng | | RULE-010, RULE-011 |
