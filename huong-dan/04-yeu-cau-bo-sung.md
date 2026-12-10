# CR-03: yêu cầu bổ sung từ khách hàng

Giảng viên phát học liệu này giữa N2-B4-L2. Anh/Chị làm trong 15 phút.

## Yêu cầu bổ sung (nguyên văn)

Người gửi: Phòng Nhân sự, công ty ABC. Ngày gửi: 25/10/2026.

> Chúng tôi cần thêm hai điểm cho chức năng huỷ đơn:
> 1. Quản lý cũng huỷ được đơn đã duyệt.
> 2. Khi huỷ đơn đã duyệt, hệ thống hoàn lại số ngày phép đã trừ khi duyệt.

## Việc của Anh/Chị

Anh/Chị KHÔNG phải code lại toàn bộ. Anh/Chị làm 5 việc theo thứ tự:

1. Ghi yêu cầu bổ sung vào `intent.md`, mục "Trả lời bổ sung" (số mục có thể khác sau khi BA thêm câu hỏi). Giữ nguyên văn, không diễn giải.
2. Lập bảng ảnh hưởng theo mẫu bên dưới. Lưu bảng ở cuối `spec.md` phần A, mục "Phân tích ảnh hưởng".
3. Cập nhật `spec.md` phần A: thêm hoặc sửa User Story và Acceptance Criteria (AC). Mỗi AC mới ghi nguồn là yêu cầu bổ sung.
4. Cập nhật `spec.md` phần B: sửa API contract và schema nếu bảng ảnh hưởng có hạng mục bị đụng. Commit phần B riêng.
5. Cập nhật `plan.md`: thêm hoặc đổi các bước. Nếu Anh/Chị không kịp code phần nào, ghi chữ `Hoãn` trong tiêu đề mục hoặc cột Mức của phần đó, ở cả `spec.md` và `plan.md`, để bước review sau không báo lệch. KHÔNG ĐƯỢC viết dòng bắt đầu bằng `Trạng thái:` trong thân file: lệnh `/duyet` sẽ dừng.

File đã duyệt mà đổi nội dung thì cổng của file đó hết hiệu lực. Sửa xong file nào thì duyệt lại file đó trước khi sửa file kế tiếp, để file sau chỉ dựa vào file đã duyệt. Sau khi sửa một file, Anh/Chị gõ `/duyet CR-03`. Với file sửa đầu tiên (`intent.md`), lệnh báo `Hết hiệu lực`, đưa file về `Trạng thái: Nháp` và hỏi duyệt ngay trong lượt đó. Anh/Chị trả lời một dòng như mọi cổng. Khi `intent.md` đã duyệt, lệnh mở lại các cổng sau (sổ ghi `Mở lại`). Với mỗi file sau, lệnh hiện `Chờ duyệt` và hỏi duyệt; lệnh không in `Hết hiệu lực`. Chỉ gõ lại `/duyet CR-03` sau khi Trả về và sửa file. KHÔNG ĐƯỢC sửa tay 3 dòng trạng thái.

Lệnh `/duyet` chỉ phát hiện file có nội dung đổi. Đối chiếu bảng ảnh hưởng với các file còn `Đã duyệt`. Nếu bảng ảnh hưởng ghi một file bị ảnh hưởng mà nội dung file không cần đổi, ghi một dòng vào cuối file đó (với `spec.md`: cuối phần A hoặc cuối phần B): `Đã rà theo yêu cầu bổ sung: không đổi, vì <lý do>`. Dòng này làm cổng của file hết hiệu lực, để Anh/Chị duyệt lại có chủ đích.

## Mẫu bảng ảnh hưởng

| Hạng mục | Bị đụng? (Có / Không) | Thay đổi cần làm | Bằng chứng (file:dòng hoặc AC) |
|---|---|---|---|
| AC trong `spec.md` phần A | | | |
| API contract (`cancel`) | | | |
| Schema (`db/schema.sql`) | | | |
| Code route | | | |
| Dữ liệu người dùng (`leave_balance`) | | | |
| Test | | | |
| Giao diện (`client/src/App.jsx`) | | | |

Cột "Bằng chứng" PHẢI trỏ tới một dòng code hoặc một AC. Ô ghi "Không" cũng PHẢI có bằng chứng.

## Điều cần nhớ

- Yêu cầu bổ sung chỉ nêu điều khách muốn, không nêu cách làm. Anh/Chị tự quyết cách làm và ghi lý do.
- Điều yêu cầu bổ sung không nói là UNKNOWN. Anh/Chị ghi UNKNOWN, hoặc ghi ASSUMPTION kèm lý do, rồi ghi câu hỏi gửi lại khách vào `intent.md`.
- Sau khi cập nhật, chạy `node plugin-khoa/scripts/quality-gate.mjs` để kiểm phần đã code chưa hỏng.
