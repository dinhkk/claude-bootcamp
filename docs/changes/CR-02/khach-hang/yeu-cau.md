# CR-02: Tính số ngày nghỉ theo lịch làm việc

Người gửi: Phòng Nhân sự, công ty ABC (công ty giả lập dùng cho khoá học).
Ngày gửi: 25/10/2026.
Liên quan: CR-01 "Cho phép nghỉ nửa ngày" ghi việc đổi cách tính ngày nghỉ là "Ngoài phạm vi" và nói Phòng Nhân sự sẽ gửi yêu cầu riêng. Đây là yêu cầu riêng đó.

## Bối cảnh

Hệ thống nghỉ phép hiện đếm số ngày nghỉ theo ngày lịch, kể cả thứ Bảy và Chủ nhật. Nhân viên xin nghỉ từ thứ Sáu đến thứ Hai bị trừ 4 ngày phép, dù chỉ nghỉ 2 ngày làm việc. Nhân viên phàn nàn về việc này.

Công ty cũng muốn quản lý nhận đơn có kế hoạch. Hiện có đơn nghỉ rất dài, và có đơn nộp sát ngày nghỉ, nên quản lý khó sắp người làm thay.

## Yêu cầu

**CR02-01.** Số ngày nghỉ của một đơn tính theo ngày làm việc, không tính theo ngày lịch. Khi quản lý duyệt đơn, số ngày phép còn lại của nhân viên giảm đúng bằng số ngày làm việc đó.

**CR02-02.** Thứ Bảy và Chủ nhật không phải ngày làm việc.

**CR02-03.** Ngày lễ của công ty không phải ngày làm việc. Ngày lễ hiện có:

| Ngày | Thứ | Tên |
|---|---|---|
| 20/11/2026 | Thứ Sáu | Ngày truyền thống công ty ABC |
| 31/12/2026 | Thứ Năm | Nghỉ cuối năm |
| 01/01/2027 | Thứ Sáu | Tết Dương lịch |

**CR02-04.** Một đơn nghỉ tối đa 5 ngày làm việc liên tiếp. Ví dụ: trong tuần không có ngày lễ, đơn nghỉ từ thứ Tư đến thứ Ba tuần sau là 5 ngày làm việc, hợp lệ.

**CR02-05.** Đơn phải nộp trước ngày bắt đầu nghỉ ít nhất 3 ngày làm việc. Khi đếm, không tính ngày nộp đơn và không tính ngày bắt đầu nghỉ. Ví dụ: trong tuần không có ngày lễ, nộp đơn vào thứ Hai thì ngày bắt đầu nghỉ sớm nhất là thứ Sáu cùng tuần.

**CR02-06.** Đơn quá 5 ngày làm việc, hoặc nộp không đủ 3 ngày làm việc, thì hệ thống từ chối đơn và cho nhân viên biết lý do.

**CR02-07.** Hai quy tắc đang có vẫn giữ nguyên: đơn không được trùng ngày với đơn khác của cùng nhân viên, và không được vượt số ngày phép còn lại. Khi so với số ngày phép còn lại, dùng số ngày làm việc của đơn.

## Ngoài phạm vi

- Nghỉ nửa ngày và nghỉ theo giờ.
- Gửi email thông báo.
- Màn hình để Phòng Nhân sự tự sửa danh sách ngày lễ.

## Chú thích

**CR02-08.** (chú thích cho CR02-03) Danh sách ngày lễ ở trên chỉ có đến tháng 01/2027. Phòng Nhân sự sẽ gửi các ngày lễ còn lại của năm 2027 sau.

**CR02-09.** (chú thích cho CR02-05) Đơn do quản lý nộp cho chính mình không phải nộp trước 3 ngày làm việc. Giới hạn 5 ngày làm việc của CR02-04 vẫn áp dụng cho các đơn này.
