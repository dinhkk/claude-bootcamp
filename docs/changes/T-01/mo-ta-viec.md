# T-01: Lọc đơn theo trạng thái

Quản lý có nhiều đơn nghỉ phép trong danh sách. Quản lý muốn lọc theo trạng thái để tìm nhanh các đơn đang chờ duyệt.

Việc cần làm: thêm bộ lọc trạng thái cho danh sách đơn.

- Có 4 lựa chọn: Tất cả, Chờ duyệt, Đã duyệt, Từ chối.
- Chọn một trạng thái thì danh sách chỉ hiện đơn có trạng thái đó.
- Mặc định là Tất cả.

Ghi chú: danh sách đơn lấy từ API `GET /api/leave-requests`. Test hiện có phải vẫn đạt sau khi sửa.
