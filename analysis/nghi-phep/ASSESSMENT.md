# Đánh giá — nghi-phep

Mã nguồn: `legacy/nghi-phep` là junction tới `nghi-phep-src` (git worktree, commit 350aef1). Công cụ đo: không có `scc`/`cloc`, dùng `wc -l` và đếm từ khoá rẽ nhánh. Ba tác tử phân tích được thay bằng đọc trực tiếp, vì toàn bộ mã ứng dụng chỉ khoảng 500 dòng. Không chạy `npm audit`; không đọc `.env` (bị chặn bởi quy tắc deny của dự án).

## Tóm tắt
Hệ thống duyệt đơn nghỉ phép nội bộ nhỏ (Express 5, React 19, SQLite), đã dùng phiên bản mới và có 16 test đạt. Rủi ro kỹ thuật thấp, rủi ro bảo mật cao nếu đưa ra ngoài môi trường thực hành, vì đăng nhập chỉ là header `X-User-Id`. Đề xuất: không cần di chuyển công nghệ; làm Refactor nhẹ (tách tầng nghiệp vụ, thay đăng nhập thật) khi có yêu cầu.

## Kiểm kê
| Hạng mục | Giá trị |
|---|---|
| Ngôn ngữ | JavaScript (ESM): server ~232 dòng, client `App.jsx` 205 dòng; CSS 245; SQL ~32 |
| Tệp nguồn ứng dụng | `server/` 4, `client/src/` 3, `db/` 2 SQL, `scripts/seed.mjs` |
| Runtime | Node >= 22.13 (đang dùng 22.16), `node:sqlite` (thử nghiệm, có cảnh báo) |
| Thư viện chạy | `express ^5.3.0` (duy nhất) |
| Dev | Vite 8, Vitest 5, Playwright 1.64, ESLint 9, Stryker 10 |
| Kho dữ liệu | SQLite: bảng `users`, `leave_requests` (`db/schema.sql`) |
| Điểm tích hợp | 7 route HTTP; không có hàng đợi, batch hay hệ thống ngoài |
| Kiểm thử | 16 test Vitest (4 tệp), 2 spec Playwright, mutation test Stryker |

## Kiến trúc
Sơ đồ: `ARCHITECTURE.mmd`.
| Miền | Tệp | Ghi chú |
|---|---|---|
| Giao diện | `client/src/App.jsx` | Một tệp: đăng nhập, danh sách, tạo đơn, duyệt |
| Xác thực giả lập | `server/app.js:9-37` | `/api/users`, `/api/login`, middleware header |
| Nghiệp vụ đơn nghỉ + SQL | `server/routes/leave-requests.js` | Không có tầng service |
| Truy cập dữ liệu | `server/db.js`, `db/*.sql` | Mở DB, reset, schema, seed |
| Kiểm thử | `tests/` | unit, API, E2E |
Không có tham chiếu treo; các tệp trong `docs/` và `huong-dan/` là tài liệu khoá học, không phải mã chạy.

## Telemetry
Không có telemetry.

## Nợ kỹ thuật (top 10)
| # | Vấn đề | Vị trí |
|---|---|---|
| 1 | Nghiệp vụ và SQL lẫn trong route, không có service | `server/routes/leave-requests.js` |
| 2 | Đăng nhập giả lập, không mật khẩu hay phiên | `server/app.js:13-37` |
| 3 | Số ngày phép tính theo ngày lịch, gồm cuối tuần và lễ; không hỗ trợ nửa ngày dù cột `days` là REAL | `leave-requests.js:4-8`, `db/schema.sql` |
| 4 | Kiểm tra trạng thái và số dư nằm ngoài giao dịch của `approve` (an toàn nhờ một tiến trình đồng bộ, dễ vỡ khi đổi DB) | `leave-requests.js` (route approve) |
| 5 | Đơn đang chờ không giữ số ngày: nhiều đơn chờ có thể cộng vượt số dư, chỉ chặn lúc duyệt | route POST `/` và approve |
| 6 | Quản lý duyệt được đơn của chính mình | route approve, không so `user_id` với người duyệt |
| 7 | `toResponse` và lệnh SELECT lặp lại nhiều nơi trong cùng route | `leave-requests.js` |
| 8 | `node:sqlite` còn thử nghiệm; ghim `engines` >= 22.13 | `server/db.js`, `package.json` |
| 9 | Không có middleware xử lý lỗi chung và không kiểm kiểu `reason` | route POST `/` |
| 10 | `App.jsx` 205 dòng một tệp, chưa tách thành phần | `client/src/App.jsx` |

## Bảo mật
| CWE | Mô tả | Vị trí | Mức |
|---|---|---|---|
| CWE-287 / CWE-306 | Xác thực chỉ bằng header `X-User-Id`; ai biết id cũng mạo danh được, kể cả quản lý | `server/app.js:24-35` | Cao (nếu ra ngoài lớp học) |
| CWE-200 | `/api/users` công khai, liệt kê id, tên, vai trò | `server/app.js:9-11` | Trung bình |
| CWE-20 | `reason` không kiểm kiểu/độ dài; giá trị object có thể gây lỗi 500 | route POST `/` | Thấp |
| CWE-770 | Không giới hạn tần suất, không giới hạn kích thước body ngoài mặc định Express | `server/app.js` | Thấp |
| CWE-89 | Không phát hiện: mọi câu SQL dùng `?` | toàn bộ route | Đạt |
| CWE-79 | Không phát hiện: React escape đầu ra, không dùng `dangerouslySetInnerHTML` | `client/src/App.jsx` | Đạt |
Thông tin xác thực: không thấy trong mã đã đọc. `.env` bị gitignore và không có trong git, chưa đọc nội dung. Thư viện: chưa kiểm CVE, nên chạy `npm audit`.

## Khoảng trống tài liệu (top 5)
1. Cách tính ngày nghỉ (ngày lịch, gồm cuối tuần) chỉ nằm trong một dòng chú thích.
2. Quy tắc trùng ngày và vượt số dư, mã trạng thái 409 và thứ tự kiểm tra.
3. Đơn chờ không giữ số dư; số dư chỉ trừ lúc duyệt.
4. Đăng nhập giả lập: ai được làm gì theo vai trò, không có ma trận quyền chính thức.
5. Tại sao dùng `node:sqlite` và hai tệp DB (`nghi-phep.db`, `e2e.db`) dùng khi nào.

## Quy mô tương đối
Khoảng 0,5 KSLOC mã ứng dụng (không tính test, CSS, tài liệu). Chỉ số 2,94 × KSLOC^1,10 ≈ 1,4. Đây chỉ là thước đo tương đối để xếp hạng hệ thống, không phải thời gian hay chi phí.

## Mẫu hiện đại hoá đề xuất: Refactor (nhẹ)
Hệ thống đã ở bản mới nhất của chính công nghệ nó dùng, nên không cần `uplift`, `transform` hay `reimagine`. Việc đáng làm là cải thiện trong cùng stack: tách tầng service khỏi route, thay đăng nhập giả lập bằng xác thực thật nếu triển khai thật, và xử lý các quy tắc ở mục nợ 4-6 theo yêu cầu thay đổi riêng. Phân tích vẫn có ích: `map` và `extract-rules` ghi lại nghiệp vụ đang nằm trong route thành tiêu chí nghiệm thu cho mọi thay đổi sau này. Nếu bạn vẫn muốn chuyển công nghệ, báo mục tiêu để chọn `transform` hoặc `reimagine`.
