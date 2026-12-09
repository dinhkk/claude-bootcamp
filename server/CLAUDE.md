# server/

- Test API tạo app bằng `createApp(db, { now })` và đặt `now` cố định. Không dùng ngày thật của máy trong test (ADR-0002).
- Lỗi dữ liệu của đơn trả 400; xung đột với dữ liệu khác trả 409 (ADR-0003). Body lỗi là `{ "error": "<tiếng Việt>" }`.
- Bảng `holidays` được đọc ở mỗi lần tạo đơn; thêm ngày lễ không cần khởi động lại server.
- Kiểm quyền xem đơn dùng chung `loadAuthorizedRequest` trong `routes/leave-requests.js`; không viết lại ở từng route.
