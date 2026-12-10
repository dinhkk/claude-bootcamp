Trạng thái: Đã duyệt
Người duyệt: Giảng viên (bản mẫu), Developer
Ngày duyệt: 25/10/2026

# Kế hoạch T-01: lọc đơn theo trạng thái

## 1. File thay đổi (3 file, dưới giới hạn 4)
1. `server/routes/leave-requests.js`, route `GET /` (dòng 40-50):
   - Thêm hằng `VALID_STATUSES = ['pending', 'approved', 'rejected']` sau `toResponse` (dòng 32). Không chèn gì phía trên `countLeaveDays`, để số dòng ghim trong `stryker.config.json` không lệch.
   - Nếu `req.query.status` khác `undefined` mà không phải chuỗi thuộc `VALID_STATUSES` (kể cả rỗng hoặc lặp tham số) thì trả `400 { error: 'Trạng thái không hợp lệ. Dùng pending, approved hoặc rejected.' }`.
   - Ghép điều kiện bằng mảng `conditions` và `params`, chỉ dùng chuỗi SQL cố định và `?` qua `db.prepare(...).all(...params)`. Nhân viên thêm `lr.user_id = ?`, có `status` thêm `lr.status = ?`. Giữ `ORDER BY lr.id DESC`.
2. `client/src/App.jsx`:
   - State `statusFilter` (`''` là Tất cả). `reload(currentUser, status = statusFilter)` gọi `/api/leave-requests` kèm `?status=` chỉ khi khác rỗng, dùng `URLSearchParams`.
   - **(Mới)** `useRef` giữ số thứ tự lần `reload` mới nhất. Phản hồi của lần gọi cũ hơn bị bỏ, không gọi `setRequests` hay `setUser`.
   - `<select>` có `<label>Trạng thái</label>` đặt ngoài `<table>`, 4 option lấy nhãn từ `STATUS_LABELS` cộng "Tất cả". `onChange` đặt state rồi `reload(user, value)`, lỗi vào `setError`.
   - `handleCreate` và `handleDecision` gọi `reload(user)` nên giữ bộ lọc. Đăng nhập mới đặt lại về Tất cả.
3. `tests/api/leave-requests-status.test.js` (file mới, không sửa test cũ):
   - Mỗi test dùng `openDb(':memory:')`, `resetDb`, `createApp`, header `X-User-Id` như test mẫu.
   - `status=pending` (quản lý, id 3): danh sách không rỗng và mọi phần tử có `status === 'pending'`.
   - Không có `status`: số phần tử bằng số dòng `leave_requests` trong DB và bằng tổng ba lần lọc.
   - `status=abc`: HTTP 400, `error` là thông báo tiếng Việt.
   - Nhân viên lọc chỉ thấy đơn của mình.

Không đụng: `countLeaveDays`, `POST /`, `approve`, `reject`, schema, `db/seed.sql`, thư viện.

## 2. Thứ tự làm
1. **(Mới)** Đọc `db/seed.sql` và `server/db.js`, xác nhận `resetDb` nạp seed và có đơn ở cả 3 trạng thái. Nếu thiếu thì dừng và hỏi, vì sửa seed nằm trong điều kiện dừng.
2. Viết test API mới, chạy `npm test`, xác nhận test `pending` và `abc` đỏ vì route chưa lọc.
3. Sửa route, chạy `npm test` cho xanh, gồm cả test cũ.
4. Sửa `App.jsx`, chạy `npm run lint`.
5. Chạy `npm run test:e2e`.
6. Kiểm tay (chạy app qua skill `run`): đăng nhập quản lý, chọn lần lượt từng trạng thái. **(Mới)** Chọn nhanh liên tiếp hai trạng thái và xác nhận bảng khớp ô chọn. Duyệt một đơn khi đang lọc "Chờ duyệt" và xác nhận bộ lọc được giữ.
7. Dán output của 3 lệnh vào báo cáo cuối.

## 3. Rủi ro
- **Stryker:** mọi dòng thêm nằm dưới dòng 8. Tôi kiểm bằng `git diff` rằng dòng 1-16 của `leave-requests.js` không đổi.
- **Giao diện không có test tự động:** bước 4 chỉ có bước kiểm tay làm bằng chứng. Tôi sẽ ghi rõ trong báo cáo cuối rằng phần này kiểm tay.
- **Phản hồi cũ ghi đè (xử lý bằng `useRef`):** kiểm tay ở bước 6.
- **Dữ liệu mẫu:** chưa xác minh, kiểm ở bước 1.
- **E2E:** [Inference] không bị ảnh hưởng vì spec dùng `getByLabel` với 'Người dùng', 'Từ ngày', 'Đến ngày', 'Lý do' và `getByRole('row'|'button')`. Nhãn "Trạng thái" và option "Từ chối" không trùng. Xác nhận bằng chạy thật.
- **Quyết định tôi tự chọn:** `status=` (rỗng) và tham số lặp trả 400. Bạn muốn coi chuỗi rỗng là "Tất cả" thì tôi đổi.
- **`status[]=x`:** [Inference] bị coi như không có `status`. Không xử lý thêm.
- **Điều kiện dừng:** phải sửa `countLeaveDays`, nghiệp vụ `POST/approve/reject`, schema hoặc seed. Hoặc test cũ hỏng ngoài code mới. Hoặc cần sửa quá 4 file.

## 4. Bằng chứng
Báo cáo cuối dán nguyên output:
1. `npm test`: không có dòng `failed`, có test mới.
2. `npm run test:e2e`: không có dòng `failed`.
3. `npm run lint`: không in gì, thoát mã 0.

Kèm `git diff --stat` chỉ gồm 3 file trên và kết quả kiểm tay, ghi rõ phần giao diện chỉ có bằng chứng kiểm tay.
