Trạng thái: Đã duyệt
Người duyệt: Giảng viên (vai Developer)
Ngày duyệt: 26/10/2026

# Kế hoạch CR-02: tính số ngày nghỉ theo lịch làm việc

Đầu vào: `spec.md` phần A và phần B (cả hai `Đã duyệt`); characterization test ở `tests/unit/leave-days.test.js` (3 test) và `tests/api/leave-requests-post.test.js` (8 test). Trong 11 test đó có 4 test đổi theo AC: ca "qua cuối tháng" (AC-01) và 3 test API (AC-01, AC-05, AC-06).

Ràng buộc: hình dạng API contract KHÔNG ĐƯỢC đổi (phần B, B1.1). Hành vi đổi ở H1 đến H3. Ba lỗi từ chối mới dùng mã 400.

## 1. File thay đổi

| File | Việc | Slice |
|---|---|---|
| `server/leave-rules.js` (mới) | Hàm quy tắc nghỉ phép và 2 hằng số. KHÔNG đọc DB, KHÔNG dùng Express, KHÔNG gọi `new Date()` để lấy giờ hiện tại | 1, 2 |
| `server/routes/leave-requests.js` | Bỏ `countLeaveDays`. Luồng `POST /` gọi hàm quy tắc. Nhận `now` | 1, 2 |
| `server/app.js` | Truyền `now` vào router | 2 |
| `stryker.config.json` | `mutate` thành `["server/leave-rules.js"]` | 1 |
| `tests/unit/leave-days.test.js` | Sửa import. Ca "qua cuối tháng" từ 4 xuống 2 | 1 |
| `tests/api/leave-requests-post.test.js` | Đổi kỳ vọng của 3 test "đổi theo CR-02"; đặt `now` cố định | 1, 2 |
| `CLAUDE.md`, `.gitignore`, `docs/changes/CR-02/review.md` | Sau 2 slice | |

KHÔNG sửa: `isValidDateString`, route `approve`, `reject`, `GET /`, `client/`, bảng `leave_requests`, `db/seed.sql` (đã có `holidays`), thư viện.

## 2. Function slice

Mỗi slice là một commit. Sau mỗi slice, `npm test` và `npm run lint` PHẢI đạt trước khi commit. Cả 4 test đổi theo AC thuộc slice 1, nên mỗi test đổi đúng một lần.

### Slice 1: số ngày làm việc và giới hạn 5 ngày (BR-01 đến BR-04)

1. Tạo `server/leave-rules.js` với `MAX_LEAVE_DAYS = 5`, `isWorkingDay(date, holidays)`, `countLeaveDays(startDate, endDate, holidays = new Set())` và `exceedsMaxDays(days)`. Thứ lấy bằng `getUTCDay()`.
2. Xoá `countLeaveDays` khỏi route. Route import từ `../leave-rules.js`. KHÔNG giữ re-export.
3. Trong `POST /`, đọc bảng `holidays` thành `Set` ngay sau kiểm `endDate`. Tính `days` bằng `countLeaveDays`.
4. Nếu `days` bằng 0, trả 400 "Đơn không có ngày làm việc nào."
5. Nếu `exceedsMaxDays(days)`, trả 400 "Đơn nghỉ tối đa 5 ngày làm việc liên tiếp. Đơn của bạn có {days} ngày làm việc." Hai kiểm này đứng trước kiểm trùng ngày.
6. Sửa `stryker.config.json`: `mutate` trỏ cả file `server/leave-rules.js`.
7. Sửa 4 test đổi theo AC: ca "qua cuối tháng" thành 2 (AC-01); test API AC-01 thành `days` bằng 2; test API AC-05 thành 400; test API AC-06 thành 400. Sửa import của `leave-days.test.js`.

Xong khi: mọi test giữ nguyên vẫn đạt; 4 test đổi theo AC có kỳ vọng mới và lý do ở chú thích; đơn 5 ngày làm việc vẫn nhận.

### Slice 2: hạn nộp, ngoại lệ của quản lý, đồng hồ (BR-05 đến BR-07)

1. Thêm `MIN_NOTICE_WORKING_DAYS = 3`, `countWorkingDaysBetween`, `isNoticeExempt`, `checkNotice`, `todayInVietnam` vào `server/leave-rules.js`.
2. `createApp(db, { now })` truyền `now` vào `createLeaveRequestsRouter(db, { now })`. Mặc định `now = () => new Date()`. Lời gọi `createApp(db)` chạy như trước.
3. Trong `POST /`, sau kiểm giới hạn 5 ngày và trước kiểm trùng ngày: gọi `checkNotice` với `today = todayInVietnam(now())`. Kết quả `'too-late'` trả 400 "Đơn phải nộp trước ngày bắt đầu nghỉ ít nhất 3 ngày làm việc." Kết quả `'start-before-today'` trả 400 "Ngày bắt đầu nghỉ không được trước ngày nộp đơn."
4. `created_at` ghi `now().toISOString()`.
5. Test API đặt `now` cố định `2026-11-02T03:00:00.000Z` (thứ Hai 02/11/2026, 10:00 giờ Việt Nam). KHÔNG ĐƯỢC dùng ngày thật của máy.

Xong khi: `npm test`, `npm run lint`, `npm run test:e2e` đạt. Test cho 3 lỗi từ chối mới theo AC viết ở bước Test (`test-report.md`), không viết trong kế hoạch này.

## 3. Thứ tự làm

1. Chạy `npm test`: 19 test đạt (đã gồm characterization test).
2. Làm slice 1, chạy `npm test` và `npm run lint`, commit.
3. Làm slice 2, như bước 2, rồi chạy `npm run test:e2e`, commit.
4. Sửa `CLAUDE.md` (mục "Bẫy của repo"). Thêm `.playwright-mcp/` vào `.gitignore`.
5. Viết nháp `review.md`: mục Thay đổi, mục Phạm vi ảnh hưởng. Mục Bằng chứng để trống cho Tester.

## 4. Rủi ro và điều kiện dừng

| Rủi ro | Cách giảm |
|---|---|
| Chuyển `countLeaveDays` làm hỏng import của test cũ | Sửa import cùng commit slice 1; chạy `npm test` trước khi commit |
| Test "đổi theo CR-02" bị sửa cho đạt | Mỗi test đổi có mã AC và lý do ở chú thích và ở `review.md`; test giữ nguyên KHÔNG ĐƯỢC sửa |
| `stryker.config.json` còn ghim số dòng cũ | Sửa `mutate` ở slice 1. Chạy `npm run mutation` ở bước Test: số mutant PHẢI lớn hơn 0 |
| Kết quả `POST` phụ thuộc ngày hiện tại (H3) | Slice 2 đặt `now` cố định trong test |

Dừng và hỏi Tech Lead khi: phải đổi hình dạng contract (trường, mã trạng thái ngoài 400, 401, 409, dạng body lỗi); phải sửa `client/`; test giữ nguyên bị hỏng; hoặc phải sửa file ngoài mục 1.

Quay lui: hoàn tác từng commit slice theo thứ tự ngược (`git revert`), rồi chạy `npm run seed`.
