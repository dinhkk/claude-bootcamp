# N1-B2-L4: Ma trận dữ liệu, quyền, người duyệt

**Mục tiêu.** Anh/Chị lập một ma trận cho dự án điển hình. Mỗi dòng của ma trận trả lời 3 câu: loại dữ liệu này có được đưa vào Claude Code không; nếu có, Claude Code được đọc, sửa, chạy lệnh đến đâu; vai trò nào duyệt.

**Hình thức.** Làm cá nhân, trên máy, 12 phút. Claude Code điền phiếu, Anh/Chị quyết các ô ĐOÁN.

> **Cảnh báo.** KHÔNG ĐƯỢC dùng dữ liệu thật của dự án thật. KHÔNG ĐƯỢC dán tài liệu, mã nguồn, secret hay thông tin người dùng thật vào Claude Code hoặc vào bảng này. Lý do: VNEXT chưa thống nhất phạm vi dữ liệu được đưa vào Claude Code, và tài khoản Pro của Anh/Chị là tài khoản cá nhân. Dữ liệu đã đưa vào có thể không lấy lại được.

## Mô tả dự án mẫu (ẩn danh)

(ví dụ minh hoạ)

- Loại dự án: bảo trì và mở rộng một hệ thống quản lý đơn hàng nội bộ của một khách hàng Nhật. Đây là dự án mẫu của N1-B1-L1.
- Nhóm: BA/BrSE, Developer, Tech Lead, PM. Dự án không có Tester/QA riêng.
- Hệ thống hiện có các loại dữ liệu sau:
  - mã nguồn của hệ thống, nằm trong repo của nhóm;
  - tài liệu yêu cầu thay đổi do khách hàng gửi;
  - tài liệu thiết kế và API contract của nhóm, nằm trong `docs/`;
  - dữ liệu test do nhóm tự tạo;
  - file `.env` chứa chuỗi kết nối cơ sở dữ liệu và khoá API;
  - cơ sở dữ liệu thật trên production, có tên, địa chỉ và số điện thoại người mua;
  - log lỗi lấy từ production;
  - hợp đồng và bảng giá giữa VNEXT và khách hàng.
- Review: Tech Lead là code owner của repo.
- Ràng buộc: khách hàng chưa trả lời bằng văn bản: có cho phép dùng công cụ AI với mã nguồn của khách hàng hay không.

Anh/Chị CÓ THỂ thay mô tả mẫu bằng 3–5 dòng mô tả ẩn danh dự án của mình. Mô tả ẩn danh KHÔNG ĐƯỢC có tên khách hàng, tên công ty, tên người hoặc số liệu thật.

## Cách điền

1. Cột "Loại dữ liệu": ghi từng loại dữ liệu của dự án. Mỗi dòng một loại cụ thể.
2. Cột "Được đưa vào Claude Code không": ghi `Có`, `Không`, hoặc `Có điều kiện`. Nếu ghi `Có điều kiện`, ghi luôn điều kiện kiểm được.
3. Ba cột quyền: ghi `Cho phép`, `Hỏi` hoặc `Chặn`. Ba giá trị này khớp với `allow`, `ask`, `deny` của `permissions` (N1-B2-L3 đặt các rule này vào `settings.json`).
4. Cột "Người duyệt": ghi một vai trò cụ thể. KHÔNG ĐƯỢC ghi "cả nhóm" hoặc "Claude Code".

| Cột quyền | Nghĩa |
|---|---|
| Đọc | Claude Code mở hoặc in nội dung dữ liệu |
| Sửa | Claude Code ghi, đổi hoặc xoá dữ liệu |
| Chạy lệnh | Claude Code chạy lệnh có đọc, ghi hoặc gửi dữ liệu đi, ví dụ chạy test, truy vấn cơ sở dữ liệu, gọi mạng |

## Kiểm lại trước khi nộp

1. Mỗi dòng có đủ 6 cột.
2. Dòng ghi `Không` ở cột 2 có ba cột quyền đều là `Chặn`.
3. Dòng ghi `Có điều kiện` ở cột 2 đã ghi rõ điều kiện.

## Ma trận dữ liệu, quyền, người duyệt

| Loại dữ liệu | Được đưa vào Claude Code không | Đọc | Sửa | Chạy lệnh | Người duyệt |
|---|---|---|---|---|---|
| &nbsp; | | | | | |
| &nbsp; | | | | | |
| &nbsp; | | | | | |
| &nbsp; | | | | | |
| &nbsp; | | | | | |
| &nbsp; | | | | | |
| &nbsp; | | | | | |
| &nbsp; | | | | | |

Giá trị ô: cột 2 ghi `Có`, `Không` hoặc `Có điều kiện`; ba cột quyền ghi `Cho phép`, `Hỏi` hoặc `Chặn`; cột người duyệt ghi một vai trò.
