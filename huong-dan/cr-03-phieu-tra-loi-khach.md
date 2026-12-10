# CR-03: phiếu trả lời của khách hàng

Phòng Nhân sự trả lời các câu hỏi làm rõ của bên phát triển. Mã TL-nn dùng để trỏ nguồn trong `intent.md` và `spec.md`.

| Mã | Câu hỏi | Khách trả lời |
|---|---|---|
| TL-01 | Lý do từ chối tối thiểu và tối đa bao nhiêu ký tự? Lý do chỉ gồm khoảng trắng có hợp lệ không? | Cắt khoảng trắng đầu và cuối. Lý do hợp lệ khi còn từ 1 ký tự trở lên và không quá 500 ký tự |
| TL-02 | Nhân viên có huỷ được đơn đã duyệt không? Nếu có, ngày phép đã trừ có hoàn lại không? | Nhân viên KHÔNG huỷ được đơn đã duyệt. Trường hợp này hệ thống báo HTTP 409 |
| TL-03 | Ngoài người nộp đơn, ai huỷ được đơn đang chờ duyệt? Đơn đã qua ngày bắt đầu có huỷ được không? | Chỉ người nộp đơn huỷ đơn đang chờ duyệt; người khác nhận HTTP 403. Đơn đang chờ duyệt huỷ được bất kể ngày bắt đầu |

Câu hỏi không có trong phiếu: khách chưa quyết. Bên phát triển ghi ASSUMPTION kèm lý do và làm tiếp.
