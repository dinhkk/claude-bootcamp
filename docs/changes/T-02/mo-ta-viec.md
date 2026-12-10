# T-02: Hiển thị người duyệt và ngày duyệt trong danh sách đơn

Nhân viên và quản lý xem danh sách đơn nghỉ phép. Danh sách chưa cho biết ai đã xử lý đơn và xử lý vào ngày nào. Người xem phải hỏi trực tiếp.

Việc cần làm: thêm hai cột "Người duyệt" và "Ngày duyệt" vào bảng danh sách đơn.

- Người duyệt là quản lý đã duyệt hoặc đã từ chối đơn. Ngày duyệt là ngày quản lý làm việc đó.
- Đơn Chờ duyệt chưa có người duyệt và ngày duyệt. Hai cột hiện "Chưa có".
- Ngày duyệt hiện dạng `YYYY-MM-DD`, như các cột ngày khác. Giá trị lấy từ trường `decidedAt` của API (giờ UTC).

Ghi chú: danh sách đơn lấy từ API `GET /api/leave-requests`. Test hiện có phải vẫn đạt sau khi sửa. Bộ lọc trạng thái của T-01 phải vẫn hoạt động.

## Tiêu chí

Việc đạt khi cả 5 tiêu chí đạt. Số tiêu chí chưa đạt không gồm test hỏng; đếm test hỏng riêng.

| # | Tiêu chí | Cách kiểm |
|---|---|---|
| 1 | Mỗi đơn trong kết quả của `GET /api/leave-requests` có trường `decidedByName`. Đơn Đã duyệt hoặc Từ chối: giá trị là tên quản lý. Đơn Chờ duyệt: giá trị là `null`. | Test API |
| 2 | Bảng có hai cột mới "Người duyệt" và "Ngày duyệt". Hai cột đứng giữa cột "Trạng thái" và cột "Thao tác". | Mắt trên giao diện |
| 3 | Đơn mã 1 (Đã duyệt): cột "Người duyệt" hiện "Lê Quốc Cường", cột "Ngày duyệt" hiện "2026-09-02". Đơn mã 2 (Từ chối): hiện "Lê Quốc Cường" và "2026-09-29". | Mắt trên giao diện |
| 4 | Đơn mã 4 (Chờ duyệt): cả hai cột hiện "Chưa có". Giao diện KHÔNG ĐƯỢC hiện `null`, `undefined` hoặc ô trống. | Mắt trên giao diện |
| 5 | Quản lý bấm "Duyệt" ở đơn mã 4. Dòng đó hiện "Lê Quốc Cường" và một ngày dạng `YYYY-MM-DD`, không cần tải lại trang. | Mắt trên giao diện |

Cách kiểm trên giao diện:

1. Chạy `npm run seed` để đưa dữ liệu mẫu về trạng thái ban đầu. Các tiêu chí 3, 4, 5 dùng dữ liệu này.
2. Chạy `npm run dev:server` trong một terminal.
3. Chạy `npm run dev:client` trong terminal thứ hai.
4. Mở http://localhost:5173.
5. Đăng nhập "Lê Quốc Cường (quản lý)".
6. Đối chiếu từng dòng của bảng với các tiêu chí 2 đến 5.
