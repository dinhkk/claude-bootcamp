# Thuật ngữ

| Thuật ngữ | Nghĩa | Trong code |
|---|---|---|
| Đơn, đơn nghỉ | Một yêu cầu nghỉ phép của một người, từ ngày bắt đầu đến ngày kết thúc | bảng `leave_requests` |
| Ngày làm việc | Thứ Hai đến thứ Sáu, trừ ngày lễ | `isWorkingDay` |
| Ngày lễ | Ngày công ty nghỉ, lưu trong bảng `holidays` | bảng `holidays` |
| Số ngày của đơn | Số ngày làm việc từ ngày bắt đầu đến ngày kết thúc, gồm cả hai đầu | trường `days` |
| Số ngày phép còn lại | Số ngày phép người dùng còn được dùng | `users.leave_balance`, trường `leaveBalance` |
| Ngày nộp | Ngày hệ thống nhận đơn, theo giờ Việt Nam (UTC+7) | `todayInVietnam(now)` |
| Hạn nộp | Đơn của nhân viên phải có ít nhất 3 ngày làm việc nằm giữa ngày nộp và ngày bắt đầu | `checkNotice` |
| Quản lý | Người dùng có vai trò `manager`. Duyệt, từ chối đơn; xem mọi đơn | `role = 'manager'` |
| Trạng thái đơn | Chờ duyệt, Đã duyệt, Từ chối | `pending`, `approved`, `rejected` |
