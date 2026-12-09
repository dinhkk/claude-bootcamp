# API contract hiện hành

Tài liệu sống, lấy từ `server/app.js` và `server/routes/leave-requests.js`. Mọi lỗi trả body `{ "error": "<tiếng Việt>" }`.

Quy ước mã lỗi: 400 là lỗi ở chính dữ liệu của đơn (định dạng, thứ tự ngày, quy tắc ngày làm việc). 401 là chưa đăng nhập. 403 là không có quyền. 404 là không có đơn. 409 là xung đột với dữ liệu khác (trùng đơn, vượt số ngày phép, đơn đã xử lý). Nguồn: ADR-0003.

## Đăng nhập giả lập

| API | Request | Kết quả |
|---|---|---|
| `GET /api/users` | | Danh sách `{ id, name, role }` |
| `POST /api/login` | Body `{ userId }` | 200 `{ id, name, role, leaveBalance }`; 401 nếu không có người dùng |

Mọi API dưới đây cần header `X-User-Id`; thiếu hoặc sai thì 401.

## Người dùng và đơn

| API | Request | Kết quả |
|---|---|---|
| `GET /api/me` | | `{ id, name, role, leaveBalance }` |
| `GET /api/leave-requests` | Query `status` không bắt buộc: `pending`, `approved`, `rejected` | Danh sách đơn, mới nhất trước. Nhân viên chỉ thấy đơn của mình. `status` sai: 400 |
| `GET /api/leave-requests/:id` | | Một đơn. 404 nếu không có; 403 nếu nhân viên xem đơn của người khác |
| `POST /api/leave-requests` | Body `startDate`, `endDate` (YYYY-MM-DD), `reason` (không bắt buộc) | 201 kèm đơn. 400 theo BR-10; 409 khi trùng ngày hoặc vượt số ngày phép |
| `POST /api/leave-requests/:id/approve` | | 200 kèm đơn. 403 nếu không phải quản lý; 404; 409 nếu đơn đã xử lý hoặc không đủ ngày phép |
| `POST /api/leave-requests/:id/reject` | | 200 kèm đơn. 403, 404, 409 như trên |

## Đối tượng đơn (12 trường)

`id`, `userId`, `userName`, `startDate`, `endDate`, `days`, `reason`, `status`, `createdAt`, `decidedBy`, `decidedByName`, `decidedAt`. Đơn chờ duyệt có `decidedBy`, `decidedByName`, `decidedAt` bằng `null`. `decidedAt` là giờ UTC dạng ISO.
