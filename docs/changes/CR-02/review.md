Trạng thái: Đã duyệt
Người duyệt: Giảng viên (vai Tester)
Ngày duyệt: 26/10/2026

Phạm vi duyệt ở trên: mục "Bằng chứng" (Tester). Chờ code owner: code owner duyệt toàn bộ `review.md` ở Buổi 4, theo `REVIEW.md`. Tới lúc đó file chưa qua cổng duyệt của bước 7.

# review.md · CR-02: tính số ngày nghỉ theo lịch làm việc

Hồ sơ review của Developer, đã có mục "Bằng chứng" của Tester. Nguồn: `spec.md` phần A và phần B, `plan.md` (cả ba `Đã duyệt`). Xem diff mã nguồn bằng `git diff <mã commit>..HEAD -- . ':!docs'`, thay `<mã commit>` bằng mã của commit `n2-b3-l2 dau vao` (`git log --oneline` để tìm).

## Thay đổi

| Phần | Nội dung |
|---|---|
| Dữ liệu | `db/schema.sql`: thêm bảng `holidays` (`date`, `name`). `db/seed.sql`: 3 ngày lễ 20/11/2026, 31/12/2026, 01/01/2027. Bảng `leave_requests` không đổi |
| Hàm quy tắc | `server/leave-rules.js` (mới): `isWorkingDay`, `countLeaveDays`, `countWorkingDaysBetween`, `exceedsMaxDays`, `isNoticeExempt`, `checkNotice`, `todayInVietnam`; hằng `MAX_LEAVE_DAYS = 5`, `MIN_NOTICE_WORKING_DAYS = 3`. `countLeaveDays` chuyển từ route sang file này |
| Route `POST /api/leave-requests` | Đọc `holidays`; `days` là số ngày làm việc; thêm 3 lỗi từ chối mới, đều 400, kiểm theo thứ tự: không có ngày làm việc, quá 5 ngày làm việc, nộp không đủ hạn hoặc quản lý bắt đầu trước ngày nộp. `created_at` ghi từ `now()` |
| `server/app.js` | `createApp(db, { now })` truyền `now` vào router. Mặc định `new Date()` |
| `stryker.config.json` | `mutate` trỏ cả file `server/leave-rules.js` |
| `CLAUDE.md`, `.gitignore` | Thêm `server/leave-rules.js` vào mục "Bẫy của repo"; bỏ dòng ghim số dòng của Stryker; bỏ qua `.playwright-mcp/` |

Test đổi theo AC (4 test). Mỗi test đổi có mã AC và lý do:

| Test | Trước CR-02 | Từ CR-02 | AC | Lý do |
|---|---|---|---|---|
| `leave-days`: khoảng ngày qua cuối tuần và cuối tháng (30/01/2026 đến 02/02/2026) | 4 | 2 | AC-01 | BR-01: thứ Bảy, Chủ nhật không tính |
| API: đơn thứ Sáu đến thứ Hai (2030-03-08 đến 2030-03-11) | `days` 4 | `days` 2 | AC-01 | Như trên |
| API: đơn chỉ có thứ Bảy, Chủ nhật (2030-03-09 đến 2030-03-10) | 201, `days` 2 | 400 | AC-05 | BR-03: đơn không có ngày làm việc bị từ chối |
| API: đơn 6 ngày làm việc (2030-03-04 đến 2030-03-11) | 201, `days` 8 | 400 | AC-06 | BR-04: tối đa 5 ngày làm việc |

Test giữ nguyên (15 test), kỳ vọng không đổi: `isValidDateString` (2), `countLeaveDays` một ngày và hai đầu (2), `GET` theo trạng thái (4), `GET` người duyệt (1), tạo rồi duyệt đơn (1), `POST` hợp lệ, định dạng sai, ngày kết thúc trước ngày bắt đầu, trùng ngày, vượt số ngày phép (5). Test `POST` dùng `now` cố định thứ Hai 02/11/2026; không dùng ngày thật của máy.

## Phạm vi ảnh hưởng

Hình dạng API contract không đổi (phần B, B1.1): đường dẫn, phương thức, trường request, 12 trường response, tập mã 201, 400, 401, 409, dạng body lỗi `{ "error": "<tiếng Việt>" }`. Hành vi đổi ở 3 điểm:

| # | Điểm đổi | Ai bị ảnh hưởng | Ghi chú |
|---|---|---|---|
| H1 | `days` là số ngày làm việc (trước là số ngày lịch) | `client/src/App.jsx` chỉ hiện `item.days`, không sửa. Số ngày phép bị trừ khi duyệt đơn mới | Đơn tạo trước CR-02 giữ `days` đã lưu; route `approve` trừ đúng số đã lưu và không sửa (BR-12) |
| H2 | 3 điều kiện từ chối mới, mã 400 | Đơn từng nhận (201) nay có thể bị từ chối | UNKNOWN: có client ngoài repo hay không (phần B, B5, mục 3). Có thì client nhận 400 cho đơn từng nhận |
| H3 | Kết quả `POST` phụ thuộc ngày hiện tại (giờ Việt Nam) | Người nộp đơn | Cùng một body có thể nhận hôm nay và bị từ chối ngày mai. Nguồn ngày là đồng hồ của server |

Ảnh hưởng khác:

- DB đang dùng chưa có bảng `holidays`. Chạy code mới trên DB đó, `POST /api/leave-requests` trả 500 (`no such table: holidays`) cho tới khi chạy `npm run seed`. Lệnh này nạp lại toàn bộ dữ liệu mẫu. E2E tự nạp lại `db/e2e.db` nên không bị ảnh hưởng.
- Danh sách ngày lễ chỉ có 3 ngày (đến 01/2027). Ngày khác chỉ loại thứ Bảy, Chủ nhật (BR-02). Ghi vào `release-note.md` ở bước 8.
- `stryker.config.json` không còn ghim số dòng. Số mutant của `npm run mutation` PHẢI lớn hơn 0.
- Không đổi: `client/`, route `approve`, `reject`, `GET /`, `isValidDateString`.

## Bằng chứng

Tester bổ sung ở bước Test. Chi tiết nằm ở `docs/changes/CR-02/test-report.md` (`Đã duyệt`, 26/10/2026).

| Bằng chứng | Kết quả |
|---|---|
| Test từ AC | 28 test case trong `tests/api/leave-requests-cr02-ac.test.js`, gồm 14 test phủ định. 20 trên 20 AC có test |
| `npm test` | 47 trên 47 đạt (19 test của đáp án 4B, 28 test mới) |
| `npm run lint` | Thoát mã 0 |
| Stryker, `server/leave-rules.js` | Điểm đột biến tăng từ 51,61% lên 93,55%. Còn 4 mutant sống sót, đều là mutant tương đương. Báo cáo gốc: `reports/mutation/clear-text.txt`. Báo cáo sau: `reports/mutation/clear-text-sau.txt` |
| Lỗ hổng còn lại | Phần hiển thị của AC-01, AC-18 (cần E2E). Mã HTTP của AC-17 (UNKNOWN). Chữ thông báo từ chối là đề xuất. Chưa có test đơn vị của 7 hàm. Chi tiết ở `test-report.md`, mục "Lỗ hổng" |

Test bảo vệ từng điểm đổi hành vi ở mục "Phạm vi ảnh hưởng":

| Điểm đổi | AC có test |
|---|---|
| H1: `days` là số ngày làm việc | AC-01 đến AC-04, AC-07, AC-20 |
| H2: 3 điều kiện từ chối mới | AC-05, AC-06, AC-08, AC-09, AC-12 đến AC-14, AC-18 |
| H3: kết quả phụ thuộc ngày hiện tại | AC-08 đến AC-12, AC-14, AC-19 |
