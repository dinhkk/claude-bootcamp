Trạng thái: Đã duyệt
Người duyệt: Giảng viên (vai BA/BrSE)
Ngày duyệt: 25/10/2026

# Intent CR-02: Tính số ngày nghỉ theo lịch làm việc

Nguồn: `khach-hang/yeu-cau.md` (9 ý có mã). Phiếu trả lời: có (`khach-hang/phieu-tra-loi.md`, TL-01 đến TL-19, CL-01).

## 1. Lớp 1: nguyên văn của khách
| Mã ý | Nguyên văn |
|---|---|
| CR02-01 | Số ngày nghỉ của một đơn tính theo ngày làm việc, không tính theo ngày lịch. Khi quản lý duyệt đơn, số ngày phép còn lại của nhân viên giảm đúng bằng số ngày làm việc đó. |
| CR02-02 | Thứ Bảy và Chủ nhật không phải ngày làm việc. |
| CR02-03 | Ngày lễ của công ty không phải ngày làm việc. Ngày lễ hiện có: 20/11/2026 (Thứ Sáu, Ngày truyền thống công ty ABC); 31/12/2026 (Thứ Năm, Nghỉ cuối năm); 01/01/2027 (Thứ Sáu, Tết Dương lịch) |
| CR02-04 | Một đơn nghỉ tối đa 5 ngày làm việc liên tiếp. Ví dụ: trong tuần không có ngày lễ, đơn nghỉ từ thứ Tư đến thứ Ba tuần sau là 5 ngày làm việc, hợp lệ. |
| CR02-05 | Đơn phải nộp trước ngày bắt đầu nghỉ ít nhất 3 ngày làm việc. Khi đếm, không tính ngày nộp đơn và không tính ngày bắt đầu nghỉ. Ví dụ: trong tuần không có ngày lễ, nộp đơn vào thứ Hai thì ngày bắt đầu nghỉ sớm nhất là thứ Sáu cùng tuần. |
| CR02-06 | Đơn quá 5 ngày làm việc, hoặc nộp không đủ 3 ngày làm việc, thì hệ thống từ chối đơn và cho nhân viên biết lý do. |
| CR02-07 | Hai quy tắc đang có vẫn giữ nguyên: đơn không được trùng ngày với đơn khác của cùng nhân viên, và không được vượt số ngày phép còn lại. Khi so với số ngày phép còn lại, dùng số ngày làm việc của đơn. |
| Ngoài phạm vi | Nghỉ nửa ngày và nghỉ theo giờ. / Gửi email thông báo. / Màn hình để Phòng Nhân sự tự sửa danh sách ngày lễ. |
| CR02-08 | (chú thích cho CR02-03) Danh sách ngày lễ ở trên chỉ có đến tháng 01/2027. Phòng Nhân sự sẽ gửi các ngày lễ còn lại của năm 2027 sau. |
| CR02-09 | (chú thích cho CR02-05) Đơn do quản lý nộp cho chính mình không phải nộp trước 3 ngày làm việc. Giới hạn 5 ngày làm việc của CR02-04 vẫn áp dụng cho các đơn này. |

## 2. Lớp 2: diễn giải của BA
| Mã | Diễn giải | Nguồn | Nhãn |
|---|---|---|---|
| D-01 | Số ngày của đơn = số ngày làm việc trong khoảng từ ngày bắt đầu đến ngày kết thúc; ngày làm việc là thứ Hai đến thứ Sáu, trừ ngày lễ. | CR02-01, 02, 03, TL-17 | FACT |
| D-02 | Khi quản lý duyệt, số phép còn lại giảm đúng bằng số ngày đã lưu của đơn. Với đơn nộp sau CR-02, số ngày này là số ngày làm việc tính lúc nộp (xem D-15). | CR02-01, TL-15 | FACT |
| D-03 | Ví dụ T6 đến T2 trong Bối cảnh là 2 ngày làm việc (T6, T2). | Bối cảnh, CR02-02, TL-17 | FACT |
| D-04 | Danh sách ngày lễ hiện có đúng 3 ngày. Ngày lễ áp dụng cho mọi nhân viên như nhau; không có nghỉ bù, không có thứ Bảy làm bù. | CR02-03, TL-17 | FACT |
| D-05 | Đơn là một khoảng ngày liền nhau. Giới hạn 5 là số ngày làm việc đếm được trong khoảng; T7, CN và ngày lễ ở giữa không làm đứt đơn và không tính vào 5. Ví dụ: 18/11 đến 25/11/2026 là 5 ngày, nhận; 18/11 đến 26/11/2026 là 6 ngày, từ chối. | CR02-04, TL-01 | FACT |
| D-06 | Số ngày làm việc ở giữa ngày nộp và ngày bắt đầu (không gồm hai đầu) phải từ 3 trở lên. | CR02-05 | FACT |
| D-07 | Ngày nộp hoặc ngày bắt đầu/kết thúc là T7, CN, ngày lễ đều được. Ngày nộp vẫn không đếm, đếm 3 ngày làm việc sau ngày nộp (nộp T7 07/11/2026 thì bắt đầu sớm nhất T5 12/11/2026). Đơn T7 07/11 đến T3 10/11/2026 là 2 ngày, nhận. Đơn không có ngày làm việc nào (chỉ T7/CN, hoặc chỉ một ngày lễ) bị từ chối kèm thông báo đơn không có ngày làm việc. | CR02-02, 03, 05, TL-07, TL-08, TL-09 | FACT |
| D-08 | Đơn vi phạm một trong hai quy tắc (quá 5, hoặc nộp thiếu 3 ngày) thì bị từ chối kèm lý do. Hệ thống không tạo đơn. | CR02-06, TL-12 | FACT |
| D-09 | Đơn vi phạm nhiều quy tắc: hệ thống báo một lý do theo thứ tự (1) không có ngày làm việc; (2) quá 5 ngày làm việc; (3) nộp thiếu 3 ngày làm việc, hoặc với đơn của quản lý, ngày bắt đầu trước ngày nộp; (4) trùng ngày; (5) vượt số ngày phép. | CR02-06, 07, TL-11 | FACT |
| D-10 | Quy tắc trùng ngày và vượt số ngày phép vẫn giữ; vượt phép so sánh bằng số ngày làm việc. | CR02-07 | FACT |
| D-11 | "Trùng ngày" xét theo ngày lịch, kể cả T7, CN, ngày lễ. Đơn A kết thúc T6 06/11 và đơn B bắt đầu T7 07/11 không trùng; cùng chứa T7 07/11 thì trùng. | CR02-07, TL-10 | FACT |
| D-12 | Ngày chưa có trong danh sách ngày lễ (sau 01/2027): chỉ loại T7 và CN. Khi có ngày lễ mới, đơn đã nộp giữ nguyên số ngày đã tính. Phòng Nhân sự gửi danh sách cho bên phát triển cập nhật. | CR02-08, TL-16 | FACT |
| D-13 | Ngoại lệ CR02-09: quy tắc bị đổi = CR02-05 (nộp trước 3 ngày làm việc); nhóm được miễn = người dùng có vai trò "quản lý" (có hay không có nhân viên dưới quyền), với đơn nộp cho chính mình; phạm vi miễn = chỉ CR02-05. Đơn của quản lý vẫn phải đạt tối đa 5 ngày làm việc, không trùng ngày, không vượt số phép. Nhân viên thường không được miễn. | CR02-09, TL-02, TL-03 | FACT |
| D-14 | Chú thích CR02-08 là lời hứa gửi sau, chưa phải quy tắc; trong lúc chờ, hệ thống chỉ biết 3 ngày lễ và loại T7/CN (xem D-12). | CR02-08, TL-16 | FACT |
| D-15 | Đơn tạo trước khi CR-02 chạy (đã duyệt hoặc chờ duyệt) giữ nguyên số ngày đã lưu; duyệt đơn cũ đang chờ thì trừ đúng số ngày đã lưu. Câu "giảm đúng bằng số ngày làm việc" ở CR02-01, quy tắc 5 ngày và quy tắc 3 ngày chỉ áp dụng cho đơn nộp sau khi CR-02 chạy. | CR02-01, TL-15 | FACT |
| D-16 | Ngày nộp đơn là ngày hệ thống nhận đơn theo giờ Việt Nam (UTC+7). Nhân viên không tự chọn ngày nộp. | CR02-05, TL-06 | FACT |
| D-17 | Ngoài phạm vi: nghỉ nửa ngày/giờ, email, màn hình sửa ngày lễ. Danh sách ngày lễ cố định ở phía hệ thống, không có giao diện sửa. | Ngoài phạm vi, TL-16, TL-19 | FACT |
| D-18 | Cột "Số ngày" trong danh sách đơn hiện số ngày làm việc. Thông báo từ chối hiện ở chỗ báo lỗi như hiện nay. Không thêm màn hình. | CR02-01, TL-18 | FACT |
| D-19 | Đơn của quản lý do quản lý duyệt, giữ như hiện nay. Việc quản lý có được tự duyệt đơn của mình hay không không thuộc CR-02. | CR02-09, TL-05 | FACT |
| D-20 | Quy tắc mới: ngày bắt đầu nghỉ của mọi đơn không được trước ngày nộp. Quản lý được bắt đầu nghỉ ngay từ ngày nộp; nhân viên thường vẫn phải nộp trước 3 ngày làm việc. | CR02-09, TL-04 | FACT |
| D-21 | Quy tắc 5 ngày và 3 ngày chỉ kiểm tra lúc nộp đơn, không kiểm tra lại lúc duyệt. | CR02-04, 05, TL-13 | FACT |
| D-22 | Giới hạn 5 ngày xét riêng từng đơn, hai đơn nối tiếp không cộng dồn. | CR02-04, TL-14 | FACT |
| D-23 | Thông báo từ chối bằng tiếng Việt, nêu rõ lý do; chữ cụ thể do bên phát triển soạn. | CR02-06, TL-12 | FACT |
| D-24 | Khách nói hệ thống hiện chỉ cho người dùng nộp đơn cho chính mình và không cần thêm chức năng nộp thay người khác. Đây là lời khách về hệ thống, chưa đối chiếu; để Skill `ba-phan-tich-anh-huong` kiểm. | CR02-09, TL-03 | FACT (lời khách, chưa đối chiếu hệ thống) |
| D-25 | Ngày Phòng Nhân sự gửi danh sách ngày lễ còn lại của 2027 chưa biết; khách ghi không chặn CR-02. | CR02-08, CL-01 | UNKNOWN |
| D-26 | CR-02 không xét nghỉ nửa ngày. Nếu CR-01 chạy sau thì hai bên bàn lại cách tính nửa ngày với quy tắc 5 ngày và 3 ngày. | Ngoài phạm vi, TL-19 | FACT |

## 3. Câu hỏi gửi khách
| Mã | Loại | Câu hỏi | Nguồn | Hệ quả nếu đoán sai | Chặn spec | Trả lời của khách |
|---|---|---|---|---|---|---|
| Q-01 | Mơ hồ | Giới hạn "5 ngày làm việc liên tiếp": đơn có ngày lễ nằm giữa thì tính thế nào? | CR02-04 | Đơn hợp lệ bị từ chối hoặc đơn quá giới hạn được duyệt | Có | TL-01 |
| Q-02 | Thiếu | Ngày bắt đầu/kết thúc hoặc ngày nộp rơi vào T7/CN/lễ; đơn 0 ngày làm việc. | CR02-02, 03, 05 | Đơn 0 ngày được duyệt hoặc bị từ chối sai | Có | TL-07, TL-08, TL-09 |
| Q-03 | Thiếu | "Ngày nộp đơn" theo múi giờ nào, mốc giờ cắt ngày. | CR02-05 | Đơn nộp gần nửa đêm bị tính lệch một ngày | Có | TL-06 |
| Q-04 | Thiếu | Đơn vi phạm cả hai quy tắc: báo lý do nào; thông báo nêu gì. | CR02-06 | Nhân viên nhận lý do thiếu hoặc sai | Không | TL-11, TL-12 |
| Q-05 | Mơ hồ | Đơn vi phạm quy tắc mới cùng lúc với trùng ngày hoặc vượt số phép: báo lý do nào. | CR02-06, 07 | Lý do hiển thị khác kỳ vọng | Không | TL-11 |
| Q-06 | Mơ hồ | "Trùng ngày" xét theo ngày lịch hay ngày làm việc. | CR02-07 | Đơn hợp lệ bị từ chối hoặc đơn trùng được duyệt | Có | TL-10 |
| Q-07 | Thiếu | Ngày sau 01/2027 khi chưa có danh sách ngày lễ. | CR02-08 | Số ngày trừ phép sai cho cả năm 2027 | Có | TL-16 |
| Q-08 | Phạm vi | Đơn đã nộp hoặc đã duyệt trước CR-02: giữ hay tính lại. | CR02-01 | Số phép của nhân viên lệch so với kỳ vọng | Có | TL-15 |
| Q-09 | Mơ hồ | "Quản lý" là ai; "nộp cho chính mình" nghĩa là gì; quản lý nộp thay nhân viên. | CR02-09 | Miễn sai nhóm người dùng | Có | TL-03 |
| Q-10 | Ngoại lệ | Việc miễn của CR02-09 có gồm đơn có ngày bắt đầu đã qua không. | CR02-09 | Cho phép hoặc cấm đơn nộp bù sai | Có | TL-04 |
| Q-11 | Phạm vi | Ai duyệt đơn của quản lý; còn thay đổi nào khác không. | CR02-09 | Làm thiếu hoặc thừa việc | Không | TL-05 |
| Q-12 | Phạm vi | Hiển thị số ngày làm việc có nằm trong CR-02 không. | CR02-01 | Giao diện không khớp kỳ vọng | Không | TL-18 |

Phiếu không làm nảy sinh câu hỏi mới và không mâu thuẫn với `yeu-cau.md`.

## 4. Lớp 3: đã xác nhận
| Mã | Nội dung khách xác nhận | Nguồn | Trả lời cho |
|---|---|---|---|
| XN-01 | Ngày lễ nằm giữa đơn không làm đứt đơn và không tính vào 5 ngày; đếm các ngày làm việc trong khoảng, đếm được không quá 5 thì nhận. 18/11 đến 25/11/2026 nhận (5 ngày); 18/11 đến 26/11/2026 từ chối (6 ngày). | TL-01 | Q-01 |
| XN-02 | CR02-09 đúng: quản lý nộp cho chính mình được miễn quy tắc 3 ngày làm việc, chỉ quy tắc này. Vẫn phải đạt tối đa 5 ngày, không trùng ngày, không vượt phép. Nhân viên thường không được miễn. | TL-02 | CR02-09 (xác nhận D-13) |
| XN-03 | "Quản lý" là mọi người dùng có vai trò "quản lý", có hay không có nhân viên dưới quyền. Hệ thống hiện chỉ cho nộp đơn cho chính mình; không cần chức năng nộp thay người khác. | TL-03 | Q-09 |
| XN-04 | Ngày bắt đầu nghỉ của mọi đơn không được trước ngày nộp. Quản lý được bắt đầu nghỉ ngay từ ngày nộp. Nhân viên thường phải nộp trước 3 ngày làm việc. | TL-04 | Q-10 |
| XN-05 | Giữ như hiện nay: quản lý duyệt đơn. Việc tự duyệt đơn của mình không thuộc CR-02. | TL-05 | Q-11 |
| XN-06 | Ngày nộp đơn là ngày hệ thống nhận đơn theo giờ Việt Nam (UTC+7). Nhân viên không tự chọn ngày nộp. | TL-06 | Q-03 |
| XN-07 | Nộp vào T7, CN hoặc ngày lễ thì nhận đơn. Ngày nộp không đếm; đếm 3 ngày làm việc sau ngày nộp. Nộp T7 07/11/2026 thì bắt đầu sớm nhất T5 12/11/2026. | TL-07 | Q-02 |
| XN-08 | Ngày bắt đầu hoặc kết thúc là ngày không làm việc thì được. Đơn T7 07/11 đến T3 10/11/2026 có 2 ngày làm việc, nhận, tính 2 ngày. Quy tắc 3 ngày đếm các ngày làm việc giữa ngày nộp và ngày bắt đầu. | TL-08 | Q-02 |
| XN-09 | Đơn không có ngày làm việc nào (chỉ T7 và CN, hoặc chỉ một ngày lễ) thì từ chối, thông báo đơn không có ngày làm việc nào. | TL-09 | Q-02 |
| XN-10 | Trùng ngày xét theo ngày lịch, kể cả T7, CN, ngày lễ. A kết thúc T6 06/11 và B bắt đầu T7 07/11: không trùng. A kết thúc T7 07/11 và B bắt đầu T7 07/11: trùng. | TL-10 | Q-06 |
| XN-11 | Vi phạm nhiều quy tắc: báo một lý do theo thứ tự (1) không có ngày làm việc; (2) quá 5 ngày làm việc; (3) nộp không đủ 3 ngày làm việc, hoặc với đơn của quản lý, ngày bắt đầu trước ngày nộp; (4) trùng ngày; (5) vượt số phép. | TL-11 | Q-04, Q-05 |
| XN-12 | Đơn bị từ chối: không tạo đơn, báo lý do cho nhân viên như trường hợp trùng ngày và vượt phép hiện nay. Thông báo tiếng Việt, nêu rõ lý do; bên phát triển soạn chữ cụ thể. | TL-12 | Q-04 |
| XN-13 | Quy tắc 5 ngày và 3 ngày chỉ kiểm tra lúc nộp đơn; lúc duyệt không kiểm tra lại. | TL-13 | Khách nêu thêm |
| XN-14 | Hai đơn nối tiếp không cộng dồn; giới hạn 5 ngày xét riêng từng đơn. | TL-14 | Khách nêu thêm |
| XN-15 | Đơn tạo trước khi CR-02 chạy giữ nguyên số ngày đã lưu (đã duyệt và chờ duyệt). Duyệt đơn cũ đang chờ thì trừ đúng số ngày đã lưu. Câu "giảm đúng bằng số ngày làm việc" ở CR02-01, quy tắc 5 ngày và quy tắc 3 ngày chỉ áp dụng cho đơn nộp sau khi CR-02 chạy. | TL-15 | Q-08 |
| XN-16 | Ngày chưa có trong danh sách ngày lễ: chỉ loại T7 và CN. Khi có thêm ngày lễ, đơn đã nộp giữ nguyên số ngày đã tính. Phòng Nhân sự gửi danh sách cho bên phát triển cập nhật; không cần màn hình sửa danh sách. | TL-16 | Q-07 |
| XN-17 | Không có nghỉ bù, không có thứ Bảy làm bù. Ngày lễ áp dụng cho mọi nhân viên như nhau. Ngày làm việc là T2 đến T6, trừ ngày lễ. | TL-17 | Khách nêu thêm |
| XN-18 | Cột "Số ngày" trong danh sách đơn hiện số ngày làm việc. Thông báo từ chối hiện ở chỗ báo lỗi như hiện nay. Không cần thêm màn hình. | TL-18 | Q-12 |
| XN-19 | CR-02 không xét nghỉ nửa ngày. Nếu CR-01 chạy sau, hai bên bàn lại cách tính nửa ngày với quy tắc 5 ngày và 3 ngày. | TL-19 | Khách nêu thêm |

Khách nêu thêm (không khớp câu hỏi nào): XN-13 (TL-13), XN-14 (TL-14), XN-17 (TL-17), XN-19 (TL-19). Chưa trả lời: CL-01 (ngày Phòng Nhân sự gửi danh sách ngày lễ 2027).

## 5. Điều còn chặn bước sau
- Cả 12 câu hỏi đã có trả lời, không có câu hỏi mới và không có mâu thuẫn với tài liệu gốc. Không còn câu hỏi nào chặn `spec.md`.
- Còn chờ BA đọc `intent.md` và đổi `Trạng thái` sang `Đã duyệt`. Skill này không tự đổi.
- CL-01 (D-25) là UNKNOWN nhưng khách ghi không chặn CR-02.
- D-24 là lời khách về hệ thống hiện có; cần đối chiếu bằng Skill `ba-phan-tich-anh-huong`, không phải ở bước này.
