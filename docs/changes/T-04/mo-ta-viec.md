# T-04: Xem chi tiết một đơn nghỉ phép

Hiện người dùng chỉ xem được danh sách đơn. Quản lý và nhân viên cần mở một đơn để xem đủ thông tin.

Đoạn kiểm quyền (tìm đơn, kiểm người gọi) đang lặp ở nhiều route trong `server/routes/leave-requests.js`.

Việc cần làm:

- Thêm API `GET /api/leave-requests/:id` trả chi tiết một đơn, cùng dạng với một phần tử của danh sách.
- Quản lý xem được mọi đơn. Nhân viên chỉ xem được đơn của mình.
- Đơn không có: trả HTTP 404. Đơn của người khác (khi người gọi là nhân viên): trả HTTP 403.
- Gộp phần kiểm quyền vào một hàm dùng chung, thay vì viết lại ở từng route.

Ràng buộc:

- Hành vi hiện có của danh sách đơn, tạo đơn, duyệt và từ chối KHÔNG ĐỔI.
- Test hiện có phải vẫn đạt. Thêm test cho phần mới.
- Không thêm thư viện. Không đổi schema.

Ghi chú: hàm `countLeaveDays` ở đầu file `leave-requests.js` có dòng được ghim trong `stryker.config.json`. Không chèn dòng phía trên hàm này.
