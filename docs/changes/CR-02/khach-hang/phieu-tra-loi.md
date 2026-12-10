# CR-02: Phiếu trả lời của khách hàng

Người trả lời: Phòng Nhân sự, công ty ABC (công ty giả lập dùng cho khoá học).
Ngày trả lời: 25/10/2026.
Trả lời cho: tài liệu CR-02 "Tính số ngày nghỉ theo lịch làm việc", gửi ngày 25/10/2026.

Mỗi câu trả lời có một mã `TL-nn`. Chúng tôi xếp câu trả lời theo chủ đề, không theo số thứ tự câu hỏi của bên phát triển. Câu nào chưa trả lời được thì ghi ở mục 5.

## 1. Chỗ chưa rõ trong CR02-04

| Mã | Chủ đề | Trả lời của khách |
|---|---|---|
| TL-01 | Ngày lễ nằm giữa đơn và giới hạn 5 ngày (CR02-04) | Một đơn là một khoảng ngày liền nhau, từ ngày bắt đầu đến ngày kết thúc. Ngày lễ nằm giữa đơn KHÔNG làm đứt đơn và KHÔNG tính vào 5 ngày. Hệ thống đếm các ngày làm việc trong khoảng đó; thứ Bảy, Chủ nhật và ngày lễ không đếm. Đếm được không quá 5 ngày thì nhận. Ví dụ: đơn từ thứ Tư 18/11/2026 đến thứ Tư 25/11/2026 có ngày lễ 20/11. Đếm được 5 ngày làm việc (18, 19, 23, 24, 25), nên nhận. Đơn từ 18/11 đến 26/11 đếm được 6 ngày làm việc, nên từ chối |

## 2. Xác nhận ngoại lệ ở chú thích CR02-09

| Mã | Chủ đề | Trả lời của khách |
|---|---|---|
| TL-02 | Phạm vi miễn | Đúng. Đơn do quản lý nộp cho chính mình không phải nộp trước 3 ngày làm việc (CR02-05). Chỉ miễn quy tắc này. Đơn của quản lý vẫn phải đạt: tối đa 5 ngày làm việc (CR02-04), không trùng ngày với đơn khác, không vượt số ngày phép còn lại. Nhân viên thường không được miễn |
| TL-03 | Ai là quản lý | Mọi người dùng có vai trò "quản lý" trong hệ thống. Không phân biệt quản lý có hay không có nhân viên dưới quyền. Hệ thống hiện chỉ cho người dùng nộp đơn cho chính mình; chúng tôi không cần thêm chức năng nộp thay người khác |
| TL-04 | Ngày bắt đầu của đơn quản lý | Ngày bắt đầu nghỉ của mọi đơn không được trước ngày nộp. Quản lý được bắt đầu nghỉ ngay từ ngày nộp. Nhân viên thường vẫn phải nộp trước 3 ngày làm việc |
| TL-05 | Ai duyệt đơn của quản lý | Giữ như hiện nay: quản lý duyệt đơn. Việc quản lý có được tự duyệt đơn của mình hay không không thuộc CR-02 |

## 3. Cách đếm ngày và xử lý đơn

| Mã | Chủ đề | Trả lời của khách |
|---|---|---|
| TL-06 | "Ngày nộp đơn" | Là ngày hệ thống nhận đơn, theo giờ Việt Nam (UTC+7). Nhân viên không tự chọn ngày nộp |
| TL-07 | Nộp đơn vào thứ Bảy, Chủ nhật hoặc ngày lễ | Nhận đơn. Ngày nộp vẫn là ngày nộp và không đếm. Hệ thống đếm 3 ngày làm việc sau ngày nộp. Ví dụ: nộp thứ Bảy 07/11/2026 thì các ngày làm việc kế tiếp là thứ Hai 09/11, thứ Ba 10/11, thứ Tư 11/11. Ngày bắt đầu nghỉ sớm nhất là thứ Năm 12/11/2026 |
| TL-08 | Ngày bắt đầu hoặc ngày kết thúc là ngày không làm việc | Được. Ví dụ: đơn từ thứ Bảy 07/11/2026 đến thứ Ba 10/11/2026 có 2 ngày làm việc (09/11 và 10/11), nên nhận và tính 2 ngày. Quy tắc 3 ngày vẫn đếm các ngày làm việc nằm giữa ngày nộp và ngày bắt đầu nghỉ |
| TL-09 | Đơn không có ngày làm việc nào | Từ chối. Ví dụ: đơn chỉ gồm thứ Bảy và Chủ nhật, hoặc chỉ gồm một ngày lễ. Thông báo cho nhân viên biết đơn không có ngày làm việc nào |
| TL-10 | Quy tắc không trùng ngày (CR02-07) | Giữ như hiện nay: xét theo ngày lịch, kể cả thứ Bảy, Chủ nhật và ngày lễ. Ví dụ: đơn A kết thúc thứ Sáu 06/11 và đơn B bắt đầu thứ Bảy 07/11 thì không trùng. Đơn A kết thúc thứ Bảy 07/11 và đơn B bắt đầu thứ Bảy 07/11 thì trùng |
| TL-11 | Đơn vi phạm nhiều quy tắc cùng lúc | Hệ thống báo một lý do, theo thứ tự: (1) đơn không có ngày làm việc nào; (2) quá 5 ngày làm việc; (3) nộp không đủ 3 ngày làm việc, hoặc, với đơn của quản lý, ngày bắt đầu nghỉ trước ngày nộp; (4) trùng ngày với đơn khác; (5) vượt số ngày phép còn lại |
| TL-12 | Đơn bị từ chối | Hệ thống không tạo đơn và báo lý do cho nhân viên, như hai trường hợp trùng ngày và vượt số ngày phép hiện nay. Thông báo viết bằng tiếng Việt và nêu rõ lý do. Bên phát triển soạn chữ cụ thể |
| TL-13 | Lúc nào kiểm tra | Quy tắc 5 ngày và quy tắc 3 ngày chỉ kiểm tra lúc nộp đơn. Lúc quản lý duyệt không kiểm tra lại |
| TL-14 | Hai đơn nối tiếp nhau | Không cộng dồn. Giới hạn 5 ngày làm việc xét riêng từng đơn |

## 4. Đơn cũ, ngày lễ, giao diện

| Mã | Chủ đề | Trả lời của khách |
|---|---|---|
| TL-15 | Đơn đã tạo trước khi CR-02 chạy | Giữ nguyên số ngày đã lưu, cả đơn đã duyệt và đơn đang chờ duyệt. Khi duyệt đơn cũ đang chờ, trừ đúng số ngày đã lưu. Câu "giảm đúng bằng số ngày làm việc" ở CR02-01, quy tắc 5 ngày và quy tắc 3 ngày chỉ áp dụng cho đơn nộp sau khi CR-02 chạy |
| TL-16 | Ngày sau 01/2027 khi chưa có danh sách ngày lễ | Hệ thống chỉ loại thứ Bảy và Chủ nhật cho các ngày chưa có trong danh sách ngày lễ. Khi chúng tôi gửi thêm ngày lễ, đơn đã nộp giữ nguyên số ngày đã tính. Phòng Nhân sự gửi danh sách cho bên phát triển cập nhật; CR-02 không cần màn hình sửa danh sách |
| TL-17 | Ngày lễ rơi vào thứ Bảy hoặc Chủ nhật; ngày làm bù | Không có nghỉ bù và không có thứ Bảy làm bù. Ngày lễ áp dụng cho mọi nhân viên như nhau. Ngày làm việc là thứ Hai đến thứ Sáu, trừ ngày lễ |
| TL-18 | Giao diện | Cột "Số ngày" trong danh sách đơn hiện số ngày làm việc. Thông báo từ chối hiện ở chỗ báo lỗi như hiện nay. Chúng tôi không cần thêm màn hình nào |
| TL-19 | Nghỉ nửa ngày (CR-01) | CR-02 không xét nghỉ nửa ngày. Nếu CR-01 chạy sau, hai bên bàn lại cách tính nửa ngày với quy tắc 5 ngày và 3 ngày |

## 5. Chưa trả lời

| Mã | Nội dung | Trạng thái |
|---|---|---|
| CL-01 | Ngày Phòng Nhân sự gửi danh sách ngày lễ còn lại của năm 2027 | UNKNOWN; không chặn CR-02 |
