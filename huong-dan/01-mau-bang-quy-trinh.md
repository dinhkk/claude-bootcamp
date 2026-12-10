# N1-B1-L1: Bảng quy trình 8 bước có Claude Code

**Mục tiêu.** Anh/Chị vẽ quy trình của một dự án điển hình khi có Claude Code tham gia. Mỗi bước nêu 4 điều: Claude Code làm gì, người duyệt duyệt gì, bằng chứng gì, ghi vào file bàn giao nào.

**Hình thức.** Làm cá nhân, trên máy, 20 phút. Claude Code điền bảng từ mô tả dự án; Anh/Chị trả lời câu hỏi của Claude Code ở các ô đoán và duyệt bảng. Các bước và prompt: mục N1-B1-L1 của `00c-cac-buoc-thuc-hanh-buoi-1.md`.

## Tiêu chí hoàn thành

1. Đủ 8 bước, mỗi bước đủ 4 cột.
2. Mỗi bước ghi vai trò duyệt cụ thể.
3. Mỗi bằng chứng kiểm được: file, output, bản ghi duyệt.

> **Cảnh báo.** KHÔNG ĐƯỢC đưa tài liệu hoặc mã nguồn của dự án thật vào Claude Code. Lý do: VNEXT cần thống nhất phạm vi dữ liệu được đưa vào Claude Code. Tài khoản Pro của Anh/Chị là tài khoản cá nhân.

## Mô tả dự án mẫu (ẩn danh)

(ví dụ minh hoạ)

- Loại dự án: bảo trì và mở rộng một hệ thống quản lý đơn hàng nội bộ của một khách hàng Nhật.
- Hình thức: outsourcing. Nhóm Việt Nam nhận yêu cầu thay đổi từ khách hàng và giao bản phát hành.
- Nhóm: BA/BrSE (Bridge System Engineer), Developer, Tech Lead, PM. Dự án không có Tester/QA riêng; Developer tự viết và chạy test.
- Công nghệ: giao diện web, API backend, cơ sở dữ liệu quan hệ.
- Đầu vào: khách hàng gửi yêu cầu thay đổi bằng tài liệu. Tài liệu thường thiếu chi tiết.
- Việc điển hình: khách hàng muốn thêm bộ lọc đơn hàng theo kho và thêm chức năng xuất danh sách đơn hàng ra file CSV.
- Ràng buộc: một API hiện có đang được hệ thống khác của khách hàng gọi. Thay đổi KHÔNG ĐƯỢC làm hỏng API này.
- Kiểm thử: phần đặt hàng có test tự động; phần báo cáo chưa có.
- Review: Tech Lead là code owner của repo.
- Bàn giao: mỗi lần phát hành, khách hàng nhận một release note.

Anh/Chị CÓ THỂ thay mô tả mẫu bằng 3–5 dòng mô tả ẩn danh dự án của mình. Mô tả ẩn danh KHÔNG ĐƯỢC có tên khách hàng, tên công ty, tên người hoặc số liệu thật.

## Bảng quy trình 8 bước

| Bước | Claude Code làm gì | Người duyệt duyệt gì | Bằng chứng gì | Ghi vào file bàn giao nào |
|---|---|---|---|---|
| 1. Tài liệu khách hàng | | | | |
| 2. Bảng câu hỏi làm rõ | | | | |
| 3. User Story, Acceptance Criteria (AC) | | | | |
| 4. Thiết kế, API contract | | | | |
| 5. Code theo function slice | | | | |
| 6. Test | | | | |
| 7. Hồ sơ review | | | | |
| 8. Release note | | | | |

Bước nào của dự án còn thiếu người duyệt: ____
