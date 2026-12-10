# Mẫu nhật ký sử dụng (N2-B4-L2, CR-03)

Nhật ký này là bằng chứng cho tiêu chí 3 "Mức sử dụng" của bảng tiêu chí chấm (học liệu 05).

## Cách ghi

> **Cảnh báo.** Đóng claude.ai và các phiên Claude Code khác của cùng tài khoản trong lúc đo. Phiên khác làm số `/usage` tăng theo, nên mức sử dụng của khối bị ghi sai.

1. Anh/Chị dùng tài khoản Claude của chính mình và ghi một bảng.
2. Lưu nhật ký ở `docs/changes/CR-03/nhat-ky-su-dung.md`. Commit cùng bài CR-03.
3. Ghi một dòng cho mỗi khối việc dài từ 15 phút, ví dụ một chặng của bài. KHÔNG ĐƯỢC ghi từng prompt.
4. Đầu khối: chạy `/usage`. Ghi giá trị dòng `Current session`.
5. Cuối khối: chạy `/usage` lần nữa. Ghi giá trị dòng `Current session`.
6. Mức sử dụng của khối bằng số cuối trừ số đầu.
7. Tổng mức sử dụng của bài bằng tổng mức sử dụng của mọi khối việc. So sánh tổng này với ngân sách giảng viên công bố khi giao đề.
8. Ghi mỗi quyết định giảm mức sử dụng thành một dòng ở bảng 2, kèm số `/context` ngay trước và ngay sau khi làm. Ví dụ: chạy `/clear` khi đổi việc, chạy `/compact` khi phiên dài.

**Mốc "resets" của phiên 5 giờ.**

1. Khi bắt đầu làm bài, đọc mốc "resets" trong `/usage`.
2. Nếu mốc này rơi trước khi hết giờ làm bài: chạy `/usage` ngay trước mốc để kết thúc dòng đang ghi. Sau mốc, bắt đầu dòng mới.
3. Nếu đã qua mốc mà chưa đo, số cuối có thể nhỏ hơn số đầu. Khi đó ghi mức sử dụng của khối bằng số cuối. Ghi "thiếu phần trước mốc" vào cột "Ghi chú". KHÔNG ĐƯỢC ghi số âm.

## Bảng 1: các khối việc

Người làm: `<tên>`. Cột "Bước, vai, mã" ghi cả vai Anh/Chị đang làm (BA, Tech Lead, Developer, QA, PM).

| Giờ bắt đầu | Giờ dừng | Bước, vai, mã | Model | `Current session` đầu (%) | `Current session` cuối (%) | Mức sử dụng (%) | Ghi chú |
|---|---|---|---|---|---|---|---|
| | | | | | | | |

## Bảng 2: quyết định giảm mức sử dụng

| Việc đã làm | `/context` trước (%) | `/context` sau (%) |
|---|---|---|
| | | |

## Tổng của bài

| Mục | Mức sử dụng (%) |
|---|---|
| **Tổng các khối việc** | |
| **Ngân sách giảng viên công bố** | |
