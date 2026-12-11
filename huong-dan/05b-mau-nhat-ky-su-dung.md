# Mẫu nhật ký sử dụng (N2-B4-L2, PK-03 và PK-01)

Nhật ký này ghi mức sử dụng của bài (xem mục "Mức sử dụng" của học liệu 05). Mức sử dụng chỉ ghi lại, không chấm điểm.

## Cách ghi

> **Cảnh báo.** Đóng claude.ai và các phiên Claude Code khác của cùng tài khoản trong lúc đo. Phiên khác làm số `/usage` tăng theo, nên mức sử dụng của khối bị ghi sai.

1. Anh/Chị dùng tài khoản Claude của chính mình và ghi một bảng.
2. Lưu nhật ký ở `docs/bao-loi/nhat-ky-su-dung.md`. Commit cùng bài PK-03.
3. Ghi một dòng cho mỗi lỗi: PK-03 (phút 65–110) và PK-01 (phút 110–150). KHÔNG ĐƯỢC ghi từng prompt. Bỏ PK-01 thì chỉ ghi dòng PK-03.
4. Đầu khối: chạy `/usage`. Ghi giá trị dòng `Current session`. Số cuối của PK-03 cũng là số đầu của PK-01.
5. Cuối khối: chạy `/usage` lần nữa. Ghi giá trị dòng `Current session`.
6. Mức sử dụng của khối bằng số cuối trừ số đầu.
7. Tổng mức sử dụng của bài bằng tổng mức sử dụng của các khối.
8. CÓ THỂ ghi mỗi quyết định giảm mức sử dụng thành một dòng ở bảng 2, kèm số `/context` trước và sau khi làm. Ví dụ: chạy `/clear` khi đổi việc. Bảng 2 không tính điểm.

**Mốc "resets" của phiên 5 giờ.**

1. Khi bắt đầu làm bài, đọc mốc "resets" trong `/usage`.
2. Nếu mốc này rơi trước khi hết giờ làm bài: chạy `/usage` ngay trước mốc để kết thúc dòng đang ghi. Sau mốc, bắt đầu dòng mới.
3. Nếu đã qua mốc mà chưa đo, số cuối có thể nhỏ hơn số đầu. Khi đó ghi mức sử dụng của khối bằng số cuối. Ghi "thiếu phần trước mốc" vào cột "Ghi chú". KHÔNG ĐƯỢC ghi số âm.

## Bảng 1: các khối việc

Người làm: `<tên>`. Cột "Bước, vai, mã" ghi cả vai Anh/Chị đang làm (Tester, Developer, người review).

| Giờ bắt đầu | Giờ dừng | Bước, vai, mã | Model | `Current session` đầu (%) | `Current session` cuối (%) | Mức sử dụng (%) | Ghi chú |
|---|---|---|---|---|---|---|---|
| | | Bước 1 đến 4, PK-03 | | | | | |
| | | Bước 1 đến 4, PK-01 | | | | | |

## Bảng 2: quyết định giảm mức sử dụng (CÓ THỂ)

| Việc đã làm | `/context` trước (%) | `/context` sau (%) |
|---|---|---|
| | | |

## Tổng của bài

| Mục | Mức sử dụng (%) |
|---|---|
| **Tổng các khối việc** | |
