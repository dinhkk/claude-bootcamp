# Tổng quan kiến trúc

| Phần | Nơi | Việc |
|---|---|---|
| Giao diện | `client/` (React, Vite) | Một trang: đăng nhập giả lập, form tạo đơn, bảng danh sách có bộ lọc trạng thái |
| API | `server/app.js` | Tạo app Express, đăng nhập giả lập, middleware đọc `X-User-Id` |
| Luồng đơn nghỉ | `server/routes/leave-requests.js` | Đọc, ghi DB bằng `db.prepare`; kiểm quyền; ánh xạ lý do từ chối sang mã HTTP. Repo không có tầng service |
| Quy tắc nghỉ phép | `server/leave-rules.js` | Hàm thuần: không đọc DB, không dùng Express, không gọi `new Date()` (ADR-0001) |
| Dữ liệu | `db/schema.sql`, `db/seed.sql` | SQLite. Bảng `users`, `leave_requests`, `holidays` |
| Test | `tests/unit`, `tests/api`, `tests/e2e` | Vitest, supertest, Playwright. Test API đặt "hôm nay" qua `createApp(db, { now })` (ADR-0002) |
| Kiểm soát đầu ra | `.claude/`, `plugin-khoa/`, `REVIEW.md` | Skill, Subagent, Hook, Quality Gate của khoá (xem `README.md` ở gốc repo) |

Quyết định kiến trúc: [adr/](adr/).
