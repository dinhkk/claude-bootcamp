# Checklist quản lý context cho N1-B2-L2

**Mục tiêu.** Anh/Chị làm lại task T-02 trong phiên mới, theo 10 mục dưới đây, rồi đo bằng đúng các lệnh đo của N1-B2-L1.

**Cách dùng.**
1. Làm lần lượt từ mục 1 đến mục 10.
2. Sau mỗi mục, chạy phép kiểm ở cột "Kiểm".
3. Đánh dấu ô "Xong" khi phép kiểm đạt.
4. Ghi số đo vào mẫu nhật ký `01b-mau-nhat-ky-do`.

> **Cảnh báo.** Commit kết quả của N1-B2-L1 trước khi làm mục 1. Lý do: đưa repo về điểm bắt đầu có thể làm mất thay đổi chưa commit.

## A. Trước khi mở phiên (mục 1–4)

> **Cảnh báo trước mục 4.** KHÔNG ĐƯỢC dùng `claude mcp remove` ở mục này. Lệnh đó xoá cấu hình và token đăng nhập đã lưu của server. Tắt trong `/mcp` thì giữ nguyên cấu hình; bật lại trong `/mcp` sau N1-B2-L2 nếu còn cần server đó.

| # | Làm | Kiểm | Xong |
|---|---|---|---|
| 1 | Đưa repo về commit điểm bắt đầu của N1-B2-L1, theo lệnh giảng viên hướng dẫn ở đầu N1-B2-L2 | `git status` không báo thay đổi chưa commit. `git log -1 --format=%h` trùng mã commit ở dòng "Điểm bắt đầu của repo" trong nhật ký trước | ☐ |
| 2 | Thêm hai rule vào `permissions.deny` trong `.claude/settings.json`: `Read(./node_modules/**)` (thư mục thư viện) và `Read(./client/dist/**)` (thư mục build của Vite). Giữ các rule đã có, ví dụ `Read(./.env)` | `/permissions` liệt kê cả hai rule mới | ☐ |
| 3 | Cắt `CLAUDE.md` còn một trang theo 5 mục của Buổi 1. Bỏ dòng Claude Code đọc được ngay từ repo, ví dụ bản đồ thư mục, danh sách thư viện. Giữ dòng Claude Code phải mất công tìm lại ở mọi phiên. Chi tiết dài để lại cho Skill (Buổi 3) | `CLAUDE.md` đủ 5 mục và không quá một trang. Mức một trang chặt hơn mức dưới 200 dòng mà tài liệu Claude Code khuyên | ☐ |
| 4 | Chạy `claude mcp list` để xem MCP server đang khai. Mở `claude` trong thư mục repo, chạy `/mcp`, tắt từng server không cần cho T-02, rồi thoát bằng `/exit`. Ghi tên server đã tắt vào cột "Ghi chú" của nhật ký | `/mcp` hiện các server đó ở trạng thái đã tắt. Nếu một server không tắt được, ghi tên server vào "Ghi chú" và báo giảng viên | ☐ |

## B. Khi mở phiên (mục 5–7)

| # | Làm | Kiểm | Xong |
|---|---|---|---|
| 5 | Mở phiên mới cho T-02: chạy `claude` trong thư mục repo. Không dùng lại phiên của N1-B2-L1 | Chạy `/context` ngay đầu phiên. Ghi số `/context` vào cột "Ghi chú" của dòng "Context cuối lượt" trong nhật ký | ☐ |
| 6 | Dùng đúng model của N1-B2-L1. KHÔNG ĐƯỢC đổi model trong N1-B2-L2 | `/status` hiện model; model này trùng ô "Model" trong nhật ký trước | ☐ |
| 7 | Viết prompt đầu tiên với đường dẫn của từng file cần sửa (T-02 sửa khoảng 3 file). Không viết "đọc cả repo" | Đọc lại prompt: có đường dẫn file; không có câu yêu cầu đọc cả repo | ☐ |

## C. Trong phiên (mục 8–10)

| # | Làm | Kiểm | Xong |
|---|---|---|---|
| 8 | Nếu cần làm việc khác ngoài T-02, chạy `/clear` trước, rồi mới giao việc mới | Chạy `/context` ngay trước và ngay sau `/clear`. Ghi hai số vào cột "Ghi chú" của dòng "Context cuối lượt" trong nhật ký | ☐ |
| 9 | Nếu phiên đã dài và bước tiếp theo còn cần mạch của các bước trước, chạy `/compact` trước khi giao bước tiếp theo | Chạy `/context` ngay trước và ngay sau `/compact`. Ghi hai số vào cột "Ghi chú" của dòng "Context cuối lượt" trong nhật ký | ☐ |
| 10 | Chạy `npm run lint` trong terminal của Anh/Chị, không nhờ Claude Code format hay lint. Chỉ đưa output lỗi cho Claude Code khi lint không đạt | Lịch sử hội thoại không có yêu cầu Claude Code chạy format hoặc lint | ☐ |

## Ghi chú

- Mục 8 và mục 9 bắt đầu bằng "Nếu". Khi điều kiện không xảy ra, ghi "Không áp dụng" vào cột "Xong".
- N1-B2-L2 giữ nguyên model của N1-B2-L1 để so sánh đúng. Cách chọn model theo việc áp dụng cho công việc thật sau khoá, không áp dụng trong lab này.
- Số đo của `/context` và `/usage` ghi đúng như hiện trên màn hình, kèm đơn vị.
