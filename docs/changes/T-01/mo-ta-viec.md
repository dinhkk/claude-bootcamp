# T-01: Lọc đơn theo trạng thái

**Hiện tại.** Quản lý đăng nhập thì thấy một bảng gồm mọi đơn nghỉ phép của cả nhóm. Bảng trộn đơn chờ duyệt, đã duyệt và bị từ chối. Muốn tìm đơn cần duyệt, quản lý phải dò từng dòng.

**Sau khi xong.** Phía trên bảng đơn có ô chọn "Trạng thái". Quản lý chọn "Chờ duyệt" thì bảng chỉ còn đơn chờ duyệt.

Việc cần làm: thêm bộ lọc trạng thái cho danh sách đơn.

- Có 4 lựa chọn: Tất cả, Chờ duyệt, Đã duyệt, Từ chối.
- Chọn một trạng thái thì danh sách chỉ hiện đơn có trạng thái đó.
- Mặc định là Tất cả.

Ghi chú: danh sách đơn lấy từ API `GET /api/leave-requests`. Test hiện có phải vẫn đạt sau khi sửa.
