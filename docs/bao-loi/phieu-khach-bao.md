# Phiếu khách báo lỗi

Hai phiếu dưới đây do người dùng gửi cho nhóm dự án. Mỗi phiếu là một lỗi riêng. Phiếu chỉ ghi điều người dùng thấy, không ghi nguyên nhân.

Ngày nhận phiếu: 2026-12-12.

| Mã phiếu | Người báo | Nội dung |
|---|---|---|
| PK-01 | Phạm Minh Tuấn, đội tích hợp phần mềm chấm công | Đội em gọi API danh sách đơn nghỉ phép nhưng chưa gửi mã người dùng. Hệ thống trả mã 500 kèm trang HTML "Internal Server Error", thay vì báo chưa đăng nhập. |
| PK-03 | Trần Thị Bình, nhân viên | Tôi được cấp 10 ngày phép. Sau khi quản lý từ chối đơn 3 ngày của tôi, số ngày phép còn lại của tôi hiện 13. |

## Lưu ý khi làm bài

- Tester gọi API bằng Playwright, không dùng `curl` (Hook chặn `curl`).
- Khởi động lại server trước bước xác nhận.
