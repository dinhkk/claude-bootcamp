# Phiếu khách báo lỗi (N2-B4-L2)

Giảng viên phát học liệu này ở phút 60 của Buổi 4, lúc giao đề N2-B4-L2. Nhánh `n2-b4-l2-sua-loi` có cùng nội dung ở `docs/bao-loi/phieu-khach-bao.md`.

Hai phiếu dưới đây do người dùng gửi cho nhóm dự án. Mỗi phiếu là một lỗi riêng. Phiếu chỉ ghi điều người dùng thấy, không ghi nguyên nhân và không ghi vị trí trong code.

Ngày nhận phiếu: 12/12/2026.

| Mã phiếu | Loại | Người báo | Nội dung |
|---|---|---|---|
| PK-03 | Bắt buộc (phút 65–110) | Trần Thị Bình, nhân viên | Tôi được cấp 10 ngày phép. Sau khi quản lý từ chối đơn 3 ngày của tôi, số ngày phép còn lại của tôi hiện 13. |
| PK-01 | Làm thêm (phút 110–150) | Phạm Minh Tuấn, đội tích hợp phần mềm chấm công | Đội em gọi API danh sách đơn nghỉ phép nhưng chưa gửi mã người dùng. Hệ thống trả mã 500 kèm trang HTML "Internal Server Error", thay vì báo chưa đăng nhập. |

## Thông tin để tái hiện

| Mã phiếu | Tài khoản | Dữ liệu | Cách xem lỗi |
|---|---|---|---|
| PK-03 | Lê Quốc Cường (quản lý), Trần Thị Bình (nhân viên). Chọn người dùng ở đầu trang giao diện, bấm "Đăng nhập" | Chạy `npm run seed` trước mỗi lần tái hiện. Sau lệnh này Trần Thị Bình có một đơn 3 ngày đang "Chờ duyệt" | Trên giao diện, http://localhost:5173 |
| PK-01 | Không cần đăng nhập: lỗi xảy ra khi gọi API mà không gửi mã người dùng | Không cần nạp lại dữ liệu | API ở http://localhost:3001; gọi qua Playwright, không dùng `curl` |

## Việc của Anh/Chị

Mỗi phiếu đi qua 4 bước. Prompt từng bước nằm trong `huong-dan/00-cac-buoc-thuc-hanh-buoi-4.md`, mục N2-B4-L2.

1. Tester: tái hiện lỗi, viết bug report bằng Skill `viet-bug-report`, lưu thành `docs/bao-loi/BUG-<số phiếu>.md`.
2. Developer: tạo 1 file test mới trong `tests/api/`, chạy thấy test đỏ, sửa code, chạy Quality Gate tới `ĐẠT`, commit.
3. Subagent review theo `REVIEW.md`; Anh/Chị kiểm từng phát hiện với file thật.
4. Tester: khởi động lại server, làm lại các bước tái hiện, ghi mục "Xác nhận lại" của bug report.

## Điều cần nhớ

- Hook chặn `curl`. Tester gọi API bằng Playwright.
- Khởi động lại server trước Bước 4. Server cũ vẫn chạy code chưa sửa.
- Phiếu chỉ nêu điều khách thấy. Điều phiếu không nói là UNKNOWN. Anh/Chị ghi UNKNOWN trong bug report, không đoán nguyên nhân.
- Bài tính điểm trên PK-03. PK-01 là phần làm thêm.
