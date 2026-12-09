Trạng thái: Đã duyệt
Người duyệt: Giảng viên (vai Developer)
Ngày duyệt: 25/10/2026

# CR-01: kế hoạch code theo function slice

Nguồn: `docs/changes/CR-01/spec.md` (phần A và phần B, Đã duyệt). Kế hoạch do Claude Code lập trong Plan Mode (`--permission-mode plan`), người duyệt trả lời 3 câu hỏi rồi lưu bản cuối.

Hiện trạng đã đo: `npm test` cho `Tests  6 passed (6)`, `npm run lint` không in gì. Tôi chưa chạy `npm run test:e2e`.

Đã giữ nguyên các quyết định của `spec.md`:
- Chỉ thêm một cột `half_day_period`, không `ALTER TABLE`, không migration.
- 6 dòng kiểm tra ở B2.1 giữ đúng thứ tự và thông báo.
- Quy tắc trùng ngày theo B3, trong đó hàng 7 là từ chối.
- `days = 0.5` tính ở route, không đổi `countLeaveDays`.
- Route approve không thêm logic.
- Cột "Số ngày" dùng dấu chấm (Q1).

## 1. File thay đổi

Đây là phạm vi được duyệt, không làm ngoài danh sách.

1. `db/schema.sql`: thêm cột `half_day_period TEXT CHECK (half_day_period IN ('morning','afternoon'))` vào `leave_requests` (B1).
2. `server/routes/leave-requests.js`: các việc sau, đều nằm dưới dòng 8.
   - Đọc `halfDayPeriod`.
   - Thêm kiểm tra dòng 3 và dòng 4.
   - Đặt `days = 0.5` khi nửa ngày.
   - Thêm điều kiện loại trừ B3 vào SQL trùng ngày, dùng tham số `?`.
   - Thêm cột vào `INSERT`.
   - Thêm `halfDayPeriod` vào `toResponse`.
3. `tests/api/leave-requests.test.js`: thêm test API cho các AC phía server.
4. `client/src/App.jsx`: thêm ô "Loại nghỉ", khoá "Đến ngày" khi nửa ngày, thêm cột "Loại nghỉ" ngay sau cột "Số ngày" (Q3).

Không đổi và không thêm:
- `db/seed.sql`, `server/db.js`, `server/app.js`, `server/index.js`, `scripts/seed.mjs`.
- `stryker.config.json`, `client/src/styles.css`, `docs/`.
- `tests/unit/*` và `tests/e2e/*`: không thêm, không sửa E2E (Q2). File `tests/e2e/half-day-leave-request.spec.js` đã bị loại khỏi danh sách.
- Không chạy `npm run seed` trên `db/nghi-phep.db`, vì lệnh đó xoá dữ liệu cũ (B6).

## 2. Thứ tự làm

**Slice 1: dữ liệu, API, test API**

Các bước:
1. Sửa `schema.sql`.
2. Sửa route theo thứ tự: validate dòng 3, rồi dòng 4, tính `days`, SQL trùng ngày với điều kiện loại trừ `NOT (? IS NOT NULL AND half_day_period IS NOT NULL AND half_day_period <> ?)`, rồi `INSERT`, rồi `toResponse`. Đổi `halfDayPeriod` vắng mặt thành `null` trước khi truyền vào SQL.
3. Viết test API. Mỗi test dùng một DB `:memory:`. Số dư chỉnh bằng `UPDATE users` trong test cho AC-10 và AC-11.

Test cần có:
- Buổi sai (`"evening"`, `""`) trả 400 với thông báo B2.1 dòng 3.
- Nửa ngày hợp lệ trả 201 với `days = 0.5` và `halfDayPeriod` đúng.
- Đơn nhiều ngày, vắng trường hoặc `null`: `halfDayPeriod = null`, `days` nguyên.
- Nửa ngày mà ngày khác nhau trả 400 với thông báo dòng 4.
- Duyệt đơn nửa ngày làm số dư giảm từ 10 xuống 9.5. Duyệt đơn nhiều ngày giảm theo số ngày nguyên.
- GET sau `resetDb`: 4 đơn mẫu có `halfDayPeriod: null`.
- Số dư 0.4 bị từ chối 409. Số dư 0.5 thì tạo và duyệt được, số dư còn 0.
- Đủ B3 hàng 1 đến 6, hàng 7 (cả ngày vào ngày đã có đơn nửa ngày thì 409), và đơn `rejected` không chặn.

Lệnh kiểm khi xong slice 1:
- `npm test`
- `npm run lint`
- `git diff -U0 server/routes/leave-requests.js` không có hunk nào ở dòng 1 đến 8.

`npm run test:e2e` không chạy được trong môi trường này (Q2), nên không nằm trong lệnh kiểm.

**Slice 2: giao diện**

Các bước:
1. Thêm `halfDayPeriod` vào state form. Giá trị rỗng nghĩa là "Cả ngày", và khi đó body không có trường `halfDayPeriod`.
2. Ô chọn "Loại nghỉ" có đúng 3 lựa chọn: "Cả ngày", "Nửa ngày buổi sáng", "Nửa ngày buổi chiều".
3. Khi chọn nửa ngày: `endDate` luôn bằng `startDate` (kể cả khi đổi "Từ ngày") và ô "Đến ngày" bị `disabled`.
4. Thêm cột "Loại nghỉ" sau "Số ngày", với nhãn "Cả ngày", "Nửa ngày (sáng)", "Nửa ngày (chiều)". `halfDayPeriod = null` hiển thị "Cả ngày".
5. Giữ `data-testid` (`current-user`, `leave-balance`, `request-<id>`) và `role="alert"`.

Lệnh kiểm khi xong slice 2:
- `npm test`
- `npm run lint`
- Kiểm tay các bước ở mục 3, vì E2E không chạy được.

**Bảng AC → slice** (phần A, đủ 16 AC)

| AC | Slice | Cách kiểm |
|---|---|---|
| AC-01 | 1 (server từ chối buổi sai); 2 (ô chọn đúng ba lựa chọn) | Test API; kiểm tay |
| AC-02 | 1 (201, `days = 0.5`, ghi buổi); 2 (khoá "Đến ngày") | Test API; kiểm tay |
| AC-03 | 1 | Test API |
| AC-04 | 1 (400, thông báo dòng 4); 2 (hiển thị lỗi) | Test API; kiểm tay |
| AC-05 | 1 (trừ 0.5); 2 (hiển thị 9.5) | Test API; kiểm tay |
| AC-06 | 1 | Test API |
| AC-07 | 2 (cột "Loại nghỉ", cả hai vai); dữ liệu từ slice 1 | Kiểm tay |
| AC-08 | 1 (`days = 0.5` trong response); 2 (cột "Số ngày" hiển thị 0.5) | Test API; kiểm tay |
| AC-09 | 1 (NULL cho đơn mẫu); 2 (nhãn "Cả ngày") | Test API; kiểm tay |
| AC-10 | 1 | Test API |
| AC-11 | 1 | Test API |
| AC-12 | 1 | Test API |
| AC-13 | 1 | Test API |
| AC-14 | 1 | Test API |
| AC-15 | 1 | Test API |
| AC-16 | 1 | Test API |

## 3. Rủi ro

- **Khoảng trống kiểm thử UI (Q2).** Không có E2E cho nửa ngày, và môi trường này không chạy được `npm run test:e2e`. Vì vậy các hành vi sau của slice 2 chưa có kiểm thử tự động:
  - ô "Loại nghỉ" và khoá "Đến ngày";
  - cột "Loại nghỉ";
  - hiển thị 0.5 và 9.5;
  - hiển thị lỗi.
  - Chúng chỉ được kiểm tay. Người duyệt cần biết đây là khoảng trống.
- **E2E cũ không được chạy lại.** [Inference] Sửa `App.jsx` và schema có thể ảnh hưởng `tests/e2e/approve-leave-request.spec.js`. Tôi chưa kiểm chứng điều này. Theo `CLAUDE.md` tôi sẽ báo rõ lệnh nào không chạy được và vì sao.
- **Kiểm tay cần DB riêng.** Để không xoá `db/nghi-phep.db`, nên nạp một DB tạm bằng `DB_PATH=<đường dẫn tạm> npm run seed`, rồi chạy server với cùng `DB_PATH`. Kiểm tay cần người chạy trình duyệt.
- **Stryker.** `stryker.config.json` ghim `leave-requests.js:4-8`. Không thêm hay xoá dòng phía trên `countLeaveDays`. Kiểm bằng `git diff -U0`.
- **DB cũ thiếu cột.** `db/nghi-phep.db` cũ thiếu cột mới, code mới sẽ lỗi cho tới khi người dùng tự chạy `npm run seed`. Spec B6 đã chấp nhận điều này. Release note ở bước 8, không làm ở bước 5.
- **Bind `undefined`.** [Inference] `node:sqlite` không nhận `undefined` làm tham số bind. Vì vậy `halfDayPeriod` phải đổi thành `null` trước khi truyền vào SQL. Tôi chưa chạy thử, test API sẽ kiểm chứng.
- **`halfDayPeriod` sai kiểu** (số, object): dòng 3 coi là không hợp lệ, khớp B2.1.
- **Race condition.** Hai request song song có thể cùng qua kiểm tra trùng ngày và số phép. Đã có sẵn, ngoài phạm vi (B6).
- **Test cũ.** Test hiện có dùng `days = 3` và số dư `7`, vẫn là số nguyên. Sẽ xác nhận bằng chạy `npm test`.

## 4. Bằng chứng

| Khi nào | Lệnh | Kết quả mong đợi |
|---|---|---|
| Sau slice 1 | `npm test` | `Tests  N passed (N)`, N = 6 + số test API mới; không có dòng `failed` |
| Sau slice 1 | `npm run lint` | không in gì, thoát mã 0 |
| Sau slice 1 | `git diff -U0 server/routes/leave-requests.js` | không hunk ở dòng 1 đến 8 |
| Sau slice 2 | `npm test` | như trên, `failed` không xuất hiện |
| Sau slice 2 | `npm run lint` | không in gì |
| Sau slice 2 | Kiểm tay trên DB tạm | xem danh sách dưới |
| Cuối | `npm run test:e2e` | không chạy được trong môi trường này; sẽ ghi rõ lệnh và lý do khi báo xong |

Danh sách kiểm tay:
- Chọn "Nửa ngày buổi sáng": "Đến ngày" bị khoá và bằng "Từ ngày".
- Tạo đơn nửa ngày: bảng hiện "Nửa ngày (sáng)" và "Số ngày" là 0.5.
- Duyệt đơn: số ngày phép còn lại hiện 9.5.
- Đơn mẫu cũ hiện "Cả ngày".
- Tạo đơn nửa ngày cùng buổi: hiện lỗi tiếng Việt ở `role="alert"`.
- Tạo đơn nửa ngày buổi còn lại: được chấp nhận.

Khi báo xong, tôi dán output từng lệnh. Nếu test hỏng, tôi sửa code, không sửa test.
