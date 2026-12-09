Trạng thái: Đã duyệt
Người duyệt: Giảng viên (vai BA/BrSE)
Ngày duyệt: 25/10/2026

# CR-01: Bảng câu hỏi làm rõ

Nguồn: `docs/changes/CR-01/khach-hang/cr-01-tai-lieu-khach-hang.md` (Trạng thái: Đã duyệt, 25/10/2026).
Phiếu trả lời của khách: Phòng Nhân sự, công ty ABC, ngày 25/10/2026.

## 1. Mục tiêu

Cho phép nhân viên tạo đơn nghỉ nửa ngày cho một ngày. Đơn nghỉ nửa ngày được quản lý duyệt như các đơn khác, trừ số ngày phép còn lại của nhân viên khi duyệt, hiện rõ trong danh sách đơn, và vẫn chịu quy tắc không vượt số ngày phép còn lại và quy tắc không trùng ngày. Đơn nhiều ngày giữ cách tính theo ngày nguyên.

## 2. Phạm vi

Trong phạm vi (theo mục "Yêu cầu" của tài liệu khách hàng):

- Tạo đơn nghỉ nửa ngày (yêu cầu 1), chỉ cho một ngày (yêu cầu 2).
- Duyệt đơn nghỉ nửa ngày làm giảm số ngày phép còn lại (yêu cầu 3).
- Danh sách đơn cho biết đơn nào là nghỉ nửa ngày (yêu cầu 4).
- Áp dụng quy tắc không vượt số ngày phép còn lại (yêu cầu 5) và quy tắc không trùng ngày (yêu cầu 6) cho đơn nghỉ nửa ngày.

Ngoài phạm vi (theo mục "Ngoài phạm vi" của tài liệu khách hàng):

- Nghỉ theo giờ.
- Đổi cách tính số ngày nghỉ sang ngày làm việc (Phòng Nhân sự sẽ gửi yêu cầu riêng).
- Gửi email thông báo.

## 3. Câu hỏi gửi khách hàng

1. **Yêu cầu 1.** Tài liệu không nói nửa ngày là nửa nào của ngày làm việc. Đơn có cần ghi nhận nửa nào không? Nếu có, nhân viên chọn thế nào và có những lựa chọn nào?

   Trả lời của khách: Có 2 loại đơn nghỉ nửa ngày: buổi sáng và buổi chiều. Nhân viên chọn một loại khi tạo đơn. Giờ làm việc của mỗi buổi: UNKNOWN, khách chưa nêu. CR-01 không cần giờ, vì nghỉ theo giờ nằm ngoài phạm vi.

2. **Yêu cầu 3.** Tài liệu ghi số ngày phép "giảm tương ứng" nhưng không nêu con số. Một đơn nghỉ nửa ngày làm số ngày phép còn lại giảm bao nhiêu?

   Trả lời của khách: Mỗi đơn nghỉ nửa ngày trừ 0,5 ngày phép khi quản lý duyệt.

3. **Yêu cầu 4.** Tài liệu không nói cách hiển thị. Danh sách đơn cần cho biết đơn nghỉ nửa ngày bằng cách nào (nhãn, cột riêng, hay cách khác), và cột "Số ngày" của đơn đó hiển thị giá trị nào?

   Trả lời của khách: UNKNOWN. Phiếu không trả lời câu này.

4. **Yêu cầu 5.** Tài liệu chưa nói số ngày phép còn lại có thể là số lẻ hay không. Với yêu cầu này, nhân viên có số ngày phép còn lại nhỏ hơn một ngày thì được tạo loại đơn nào?

   Trả lời của khách: UNKNOWN. Phiếu không trả lời câu này.

5. **Yêu cầu 6.** Tài liệu chưa nói cách xét trùng ngày khi có đơn nghỉ nửa ngày. Hai đơn của cùng một nhân viên, cùng một ngày, được xét trùng hay không trong từng trường hợp sau: (a) một đơn nửa ngày và một đơn cả ngày; (b) hai đơn nửa ngày; (c) một đơn nửa ngày và một đơn nhiều ngày có chứa ngày đó?

   Trả lời của khách:
   - (a) Đơn nghỉ nửa ngày KHÔNG ĐƯỢC trùng ngày với đơn nghỉ cả ngày đang chờ duyệt hoặc đã duyệt.
   - (b) Một ngày CÓ THỂ có 2 đơn nghỉ nửa ngày khác buổi: một đơn buổi sáng và một đơn buổi chiều. Hai đơn nửa ngày cùng buổi: UNKNOWN, phiếu không nêu.
   - (c) UNKNOWN. Phiếu chỉ nói về "đơn nghỉ cả ngày", không nói riêng đơn nhiều ngày.

6. **Yêu cầu 2.** Tài liệu nói đơn nghỉ nửa ngày chỉ áp dụng cho một ngày. Khi nhân viên chọn nghỉ nửa ngày nhưng nhập ngày bắt đầu khác ngày kết thúc, hệ thống cần xử lý thế nào?

   Trả lời của khách: UNKNOWN. Phiếu không trả lời câu này.

7. **Yêu cầu 3 và 4.** Tài liệu không nhắc đến các đơn đã có trước khi áp dụng thay đổi này. Các đơn đó có cần hiển thị theo cách nào khác không?

   Trả lời của khách: UNKNOWN. Phiếu không trả lời câu này.

## 4. Trả lời bổ sung

Phiếu trả lời có điều mà không câu hỏi nào ở mục 3 hỏi đến:

- Cách hiển thị số lẻ của số ngày phép còn lại (dấu phẩy hay dấu chấm): UNKNOWN, khách chưa nêu.
- INFERENCE (do phiếu ghi, chưa được khách xác nhận): số ngày phép còn lại hiển thị đúng giá trị, ví dụ 9,5, không làm tròn.
