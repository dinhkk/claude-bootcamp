# Nghỉ phép

## Repo này làm gì

Hệ thống duyệt đơn nghỉ phép nội bộ: nhân viên gửi đơn, quản lý duyệt hoặc từ chối.

## Lệnh và output khi đạt

Mỗi lệnh thoát mã 0 khi đạt, mã khác 0 khi hỏng.

- `npm test`: unit test và API test. Đạt khi không có dòng `failed`, ví dụ `Tests  6 passed (6)`.
- `npm run test:e2e`: E2E, tự khởi động server và client. Đạt khi không có dòng `failed`, ví dụ `1 passed`.
- `npm run lint`: đạt khi ESLint không báo lỗi hay cảnh báo.
- `npm run seed`: nạp lại dữ liệu mẫu. Đạt khi in `Đã nạp lại dữ liệu mẫu vào <đường dẫn DB>`.

## Quy ước khác mặc định

- Tên trong code viết tiếng Anh; thông báo lỗi trên giao diện và trong API viết tiếng Việt, vì người dùng đọc tiếng Việt.
- SQL dùng `db.prepare` và truyền giá trị qua tham số `?`, để tránh SQL injection. Không ghép dữ liệu đầu vào vào câu SQL.
- Ngày là chuỗi `YYYY-MM-DD`.
- Lệnh ghi nhiều bảng chạy trong một giao dịch, như route `approve`.
- Hỏi người giao việc trước khi thêm thư viện mới.
- Hiện trạng hệ thống (quy tắc, AC, API) nằm ở `docs/specs/` và `docs/architecture/`; mục lục ở `docs/README.md`. Hỏi về hiện trạng thì đọc ở đây trước.
- File bàn giao của yêu cầu thay đổi đang làm nằm trong `docs/changes/<mã>/`. Không đọc `docs/changes/archive/` trừ khi người giao việc yêu cầu, vì hồ sơ ở đó có thể đã bị yêu cầu sau thay thế.
- Khi một yêu cầu thay đổi xong: gộp phần đổi vào `docs/specs/`, rồi chuyển thư mục vào `docs/changes/archive/` (luật ở `docs/README.md`).

## Bẫy của repo

- Luồng đơn nghỉ và SQL xử lý đơn nằm trong route `server/routes/leave-requests.js`; repo không có tầng service.
- Quy tắc nghỉ phép nằm trong `server/leave-rules.js` (`countLeaveDays` đếm ngày làm việc; mỗi đơn tối đa 5 ngày làm việc; đơn của nhân viên nộp trước ít nhất 3 ngày làm việc). Hàm ở đây không đọc DB, không dùng Express; ngày và giờ đến qua tham số, để test không phụ thuộc ngày chạy.
- Đăng nhập là giả lập: middleware đọc người dùng từ header `X-User-Id`.
- `npm run test:e2e` tự nạp lại `db/e2e.db`. `npm run seed` nạp `db/nghi-phep.db` theo mặc định; biến `DB_PATH` đổi DB đích.
- Khi Claude Code mắc cùng một lỗi lần thứ hai, ghi lỗi và cách làm đúng vào mục này.

## Kiểm tra trước khi báo xong

Chạy đủ `npm test`, `npm run test:e2e`, `npm run lint`, và dán output của từng lệnh. Nếu test hỏng, sửa code, không sửa test cho đạt: test là bằng chứng của yêu cầu. Nếu một lệnh không chạy được, nói rõ lệnh nào và vì sao.
