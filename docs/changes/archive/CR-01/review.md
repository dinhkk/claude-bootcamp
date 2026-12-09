Trạng thái: Đã duyệt
Người duyệt: Giảng viên (vai Code owner)
Ngày duyệt: 25/10/2026

# CR-01: Hồ sơ review (cho Code owner)

Hồ sơ này do Claude Code viết để Code owner kiểm. Hồ sơ không phải kết luận duyệt. Mọi mục dưới đây là điều người duyệt cần tự đối chiếu với diff.

Nguồn: `spec.md`, `plan.md`, `test-report.md` (cả ba Đã duyệt) và `git diff 3d7cfe2..HEAD -- . ':!docs'`.

## 1. Thay đổi gì

Phạm vi diff mã nguồn (không tính `docs/`): 3 commit, 4 file.

| Slice | Commit | Nội dung |
|---|---|---|
| Slice 1: dữ liệu, API, test API | `0926255` feat(CR-01): slice 1, cột half_day_period, API nghỉ nửa ngày và test API | `db/schema.sql`: thêm cột `half_day_period` (TEXT, NULL được, CHECK `'morning'`/`'afternoon'`). `server/routes/leave-requests.js`: đọc `halfDayPeriod` (vắng mặt thành `null`); thêm hai kiểm tra mới (buổi không hợp lệ, nửa ngày mà hai ngày khác nhau); `days = 0.5` khi nửa ngày; thêm điều kiện loại trừ `NOT (? IS NOT NULL AND half_day_period IS NOT NULL AND half_day_period <> ?)` vào SQL trùng ngày (dùng tham số `?`); thêm cột vào `INSERT`; thêm `halfDayPeriod` vào `toResponse`. `tests/api/leave-requests.test.js`: thêm test API. |
| Slice 2: giao diện | `6419cd4` feat(CR-01): slice 2, giao diện chọn loại nghỉ và cột Loại nghỉ | `client/src/App.jsx`: ô chọn "Loại nghỉ" (3 lựa chọn); khi chọn nửa ngày thì `endDate` bằng `startDate` và ô "Đến ngày" bị `disabled`; body không có `halfDayPeriod` khi chọn "Cả ngày"; thêm cột "Loại nghỉ" sau "Số ngày" (`null` hiển thị "Cả ngày"). |
| Bổ sung test | `45e7b87` test(CR-01): bổ sung test API cho đơn có sẵn đã duyệt và cập nhật test-report | `tests/api/leave-requests.test.js`: thêm test cho đơn có sẵn ở trạng thái đã duyệt. Commit này cũng sửa `test-report.md` (tài liệu). |

Commit chỉ có tài liệu trong khoảng này (`e8c95c6`, `8d35d4d`, `382283f`) không đổi mã nguồn.

Không đổi (theo diff): route `approve` và `reject`, `countLeaveDays`, `db/seed.sql`, `server/db.js`, `server/app.js`, `stryker.config.json`, `tests/unit/*`, `tests/e2e/*`.

## 2. Ảnh hưởng tới đâu

| Phạm vi | Ảnh hưởng |
|---|---|
| API | `POST /api/leave-requests`: thêm trường tuỳ chọn `halfDayPeriod` (`"morning"`, `"afternoon"`, `null`). Thêm 2 lỗi 400 mới (`Buổi nghỉ nửa ngày phải là sáng hoặc chiều.`, `Đơn nghỉ nửa ngày chỉ áp dụng cho một ngày.`). Mọi response một đơn có thêm `halfDayPeriod`. `days` có thể là `0.5`; `leaveBalance` có thể lẻ. Thứ tự và thông báo của các kiểm tra cũ giữ nguyên theo diff. |
| Hành vi mới có chủ đích | Hai đơn nửa ngày khác buổi cùng ngày nay cùng tồn tại được. Chỉ xảy ra khi request có `halfDayPeriod`. |
| Dữ liệu | Thêm 1 cột vào `leave_requests`. Không có `ALTER TABLE` hay migration (quyết định của spec B6). |
| Giao diện | Form tạo đơn có ô "Loại nghỉ"; bảng có cột "Loại nghỉ" cho mọi vai. |
| Test | Chỉ thêm test API. Không thêm hay sửa unit và E2E. |
| Tài liệu | Thêm `test-report.md`; `review.md` này. Không sửa `docs/` khác ngoài `test-report.md` (theo `git diff --stat 3d7cfe2..HEAD -- docs`). |

Ai bị ảnh hưởng:

- **DB hiện có (`db/nghi-phep.db`)**: chưa có cột `half_day_period`. Code mới chạy trên DB cũ sẽ lỗi cho tới khi người dùng chạy `npm run seed`, và lệnh này xoá toàn bộ dữ liệu cũ (spec B6, đã chấp nhận). Việc này cần ghi vào release note ở bước 8. [Inference] Tôi chưa chạy code mới trên DB cũ để xác nhận kiểu lỗi.
- **Client cũ**: không gửi `halfDayPeriod` thì nhận kết quả như trước theo thiết kế (spec B2.3). Phía code, `halfDayPeriod ?? null` cho đường này. Trường mới trong response là bổ sung. [Inference] Client cũ bỏ qua trường lạ; tôi chỉ đọc client trong repo, không có client ngoài để kiểm.
- **E2E**: `db/e2e.db` được tạo lại từ `schema.sql` mỗi lần chạy nên không cần làm gì thêm (spec B6). E2E cũ `tests/e2e/approve-leave-request.spec.js` chưa chạy lại sau khi sửa `App.jsx` và schema (xem mục 3).
- **Stryker**: `stryker.config.json` không đổi và ghim `leave-requests.js:4-8`. Hunk đầu tiên của file route bắt đầu ở dòng 23 (xem `git diff 3d7cfe2..HEAD -- server/routes/leave-requests.js`), tức không có hunk ở dòng 1 đến 8.

## 3. Bằng chứng nào

### 3.1 Đối chiếu file trong diff với `plan.md` mục 1

Diff mã nguồn có 4 file. `plan.md` liệt kê đúng 4 file. Chiều ngược lại: không file nào trong plan thiếu trong diff.

| File trong diff | Có trong `plan.md` mục 1 | Thêm | Xoá |
|---|---|---|---|
| `db/schema.sql` | Có (mục 1) | 1 | 0 |
| `server/routes/leave-requests.js` | Có (mục 2) | 25 | 6 |
| `tests/api/leave-requests.test.js` | Có (mục 3) | 213 | 0 |
| `client/src/App.jsx` | Có (mục 4) | 39 | 4 |
| Tổng (`git diff --stat`) | 4/4 file có trong plan | 278 | 10 |

Tách theo loại:

| Loại | File | Thêm | Xoá |
|---|---|---|---|
| Code | `db/schema.sql`, `server/routes/leave-requests.js`, `client/src/App.jsx` | 65 | 10 |
| Test | `tests/api/leave-requests.test.js` | 213 | 0 |

Số liệu theo commit (`git show --numstat`): `0926255` thêm 187 dòng test API; `45e7b87` thêm 26 dòng test API (187 + 26 = 213).

Các file plan nói không đổi (`db/seed.sql`, `server/db.js`, `server/app.js`, `server/index.js`, `scripts/seed.mjs`, `stryker.config.json`, `client/src/styles.css`, `tests/unit/*`, `tests/e2e/*`) không xuất hiện trong diff.

### 3.2 Kết quả test

Xem `docs/changes/CR-01/test-report.md` (Đã duyệt): `npm test` cho `Tests  39 passed (39)`, `npm run lint` không in lỗi. Ma trận AC → test case nằm ở mục 2 của test-report. Tôi không chạy lại các lệnh này khi viết hồ sơ; số liệu ở đây lấy từ test-report.

### 3.3 Điều chưa kiểm

- **`npm run test:e2e` chưa chạy** (lệnh treo trong môi trường của lần làm việc trước, theo test-report). Chưa biết E2E cũ có bị `App.jsx` và schema mới ảnh hưởng hay không.
- **Kiểm tay giao diện chưa có kết quả nào.** Danh sách kiểm tay ở `plan.md` mục 4 chưa được thực hiện. Các hành vi chưa có kiểm tự động hay kiểm tay:
  - AC-01: ô "Loại nghỉ" chỉ có ba lựa chọn.
  - AC-07: cột "Loại nghỉ" cho cả nhân viên và quản lý.
  - AC-08: cột "Số ngày" hiển thị 0.5.
  - AC-09: đơn mẫu cũ hiển thị "Cả ngày" trên giao diện (API trả `null` đã có test).
  - Khoá ô "Đến ngày", hiển thị lỗi ở `role="alert"`, hiển thị số dư 9.5 trên giao diện.
- **AC-15**: đơn có sẵn buổi chiều đã duyệt chưa có test riêng (test-report mục 3).
- **`App.jsx` chỉ qua `npm run lint`**, chưa có kiểm tự động nào khác; tôi chưa kiểm chứng giao diện chạy được.
- **Chưa chạy Stryker.**
- Kiểm tra trùng ngày và số phép chạy ngoài giao dịch (race condition): có sẵn từ trước, không đổi trong CR-01.

### 3.4 ASSUMPTION còn chờ khách xác nhận

Từ `spec.md` (khách chưa xác nhận trực tiếp):

- AC-04: nửa ngày mà ngày bắt đầu khác ngày kết thúc thì từ chối (intent C6: UNKNOWN).
- AC-07: danh sách cho biết cả buổi, áp dụng cho cả hai vai; nhãn hiển thị cụ thể chưa quy định (intent C3: UNKNOWN).
- AC-08: cột "Số ngày" hiển thị 0.5 (intent C3: UNKNOWN).
- AC-09: đơn cũ được coi là cả ngày (intent C7: UNKNOWN).
- AC-10, AC-11: ngưỡng số phép 0.5 (intent C4: UNKNOWN).
- AC-15: hai đơn nửa ngày cùng buổi cùng ngày thì từ chối (intent C5(b) phần cùng buổi: UNKNOWN).
- AC-16: đơn nửa ngày trùng khoảng ngày của đơn nhiều ngày thì từ chối (intent C5(c): UNKNOWN).
- B3 hàng 7: đơn cả ngày mới trùng đơn nửa ngày có sẵn thì từ chối (không có AC riêng).
- Chưa quyết: số lẻ hiển thị dấu phẩy hay dấu chấm. Code hiện dùng giá trị thô (dấu chấm), theo `plan.md` Q1.

### 3.5 Điểm Code owner nên đối chiếu thủ công

- SQL trùng ngày: điều kiện loại trừ có đúng với bảng B3 hàng 1 đến 8 (đặc biệt hàng 7, và đơn `rejected` không chặn).
- `halfDayPeriod !== null` ở hai kiểm tra mới: giá trị sai kiểu (số, object, chuỗi rỗng) rơi vào lỗi dòng 3. Test `từ chối buổi nghỉ không hợp lệ %j` phủ `evening`, `""`, `1`, `{}` theo test-report.
- Không có dòng thêm hay xoá nào phía trên `countLeaveDays` (dòng 1 đến 8 của file route).

Hồ sơ này chưa là kết luận duyệt. Người duyệt (vai Code owner) tự quyết sau khi kiểm.
