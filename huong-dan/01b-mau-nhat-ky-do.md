# Mẫu nhật ký đo trước, sau (N1-B2-L1, N1-B2-L2)

**Mục tiêu.** Anh/Chị ghi 4 chỉ số của task T-02 hai lần: trước khi áp dụng checklist (N1-B2-L1) và sau khi áp dụng (N1-B2-L2). Hai lần dùng cùng các lệnh đo.

**Cách dùng.**
1. N1-B2-L1: điền các dòng điều kiện. Sau đó điền cột "Trước" của 4 chỉ số. Phần này là nhật ký trước.
2. N1-B2-L2: điền cột "Sau" và cột "Ghi chú". Bảng có đủ cột "Trước" và cột "Sau" là nhật ký so sánh.
3. Ghi số đúng như hiện trên màn hình, kèm đơn vị.

> **Cảnh báo.** Đóng mọi phiên Claude Code khác và đóng claude.ai trong lúc đo. Lý do: Claude Code, tiện ích IDE và chat claude.ai dùng chung hạn mức của gói Pro, nên số đo của `/usage` sẽ lẫn việc ngoài Lab.

## 1. Điều kiện so sánh

So sánh chỉ đúng khi cùng task, cùng model và cùng điểm bắt đầu của repo. Nếu một điều kiện khác nhau giữa N1-B2-L1 và N1-B2-L2, KHÔNG ĐƯỢC kết luận từ số đo.

| Điều kiện | Lệnh đo | Trước (N1-B2-L1) | Sau (N1-B2-L2) | Ghi chú |
|---|---|---|---|---|
| Task | không có lệnh | T-02 | T-02 | |
| Model | `/status` | | | |
| Phiên | không có lệnh | ☐ mới ☐ cũ | ☐ mới ☐ cũ | N1-B2-L2 PHẢI là phiên mới |
| Điểm bắt đầu của repo | `git log -1 --format=%h` | | | Hai mã commit PHẢI trùng nhau |

## 2. Số đo

N1-B2-L1 và N1-B2-L2 cùng dừng ở phút 15, dù task xong hay chưa.

| Chỉ số | Lệnh đo | Trước (N1-B2-L1) | Sau (N1-B2-L2) | Ghi chú |
|---|---|---|---|---|
| Mức sử dụng tăng thêm | `/usage` lúc giao việc và lúc dừng; lấy số cuối trừ số đầu | đầu: ____ cuối: ____ tăng: ____ | đầu: ____ cuối: ____ tăng: ____ | Ghi phần trăm hạn mức của gói hiện trên `/usage`. Không ghi dòng `Estimated cost` (trước 11/2026 tên là `Total cost`): dòng này dành cho người dùng API |
| Context cuối lượt | `/context` ngay trước khi đóng phiên | | | Ghi số `Tokens`, ví dụ `100.2k`, không ghi phần trăm. Ghi thêm số `/context` lúc đầu phiên (mục 5 của checklist). Nếu có chạy `/clear` hoặc `/compact`, ghi thêm hai số trước và sau lệnh đó (mục 8, 9) |
| Thời gian | Đồng hồ: giờ gửi prompt đầu tiên, giờ dừng | ____ phút | ____ phút | Tối đa 15 phút |
| Lỗi còn lại | `npm test`, `npm run test:e2e`; đối chiếu tiêu chí của T-02 | test không đạt: ____ tiêu chí chưa đạt: ____ tổng: ____ | test không đạt: ____ tiêu chí chưa đạt: ____ tổng: ____ | Tiêu chí của T-02 nằm trong `docs/changes/T-02/mo-ta-viec.md` |

## 3. Kết luận so sánh

Điền sau khi cột "Trước" và cột "Sau" đã đủ.

1. Ba điều kiện (task, model, điểm bắt đầu của repo) giống nhau: ☐ có ☐ không.
2. Nếu "không": ghi điều kiện khác nhau và dừng ở đây: ____
3. Nếu "có": ghi chỉ số nào giảm, chỉ số nào tăng, chỉ số nào không đổi: ____
4. Mục nào của checklist theo Anh/Chị ảnh hưởng nhiều nhất: ____
