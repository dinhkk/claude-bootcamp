# Mục lục tài liệu

Tài liệu của repo chia 2 loại:

| Loại | Thư mục | Chứa gì | Khi nào đọc |
|---|---|---|---|
| Tài liệu sống | `specs/`, `architecture/` | Hệ thống **hiện nay** chạy thế nào. Luôn khớp với code của nhánh này | Hỏi về hiện trạng: đọc ở đây trước |
| Hồ sơ thay đổi | `changes/<mã>/` | Một yêu cầu thay đổi đang làm: 8 khâu, 7 file bàn giao | Đang làm yêu cầu đó |
| Hồ sơ đã lưu trữ | `changes/archive/<mã>/` | Yêu cầu đã xong. Nội dung đã gộp vào tài liệu sống | Chỉ khi cần lịch sử: vì sao quyết định như vậy |

## Tài liệu sống

| File | Nội dung |
|---|---|
| [specs/nghi-phep/nghiep-vu.md](specs/nghi-phep/nghiep-vu.md) | Chức năng, quy tắc nghiệp vụ, Acceptance Criteria đang hiệu lực |
| [specs/nghi-phep/api.md](specs/nghi-phep/api.md) | API contract hiện hành |
| [architecture/tong-quan.md](architecture/tong-quan.md) | Cấu trúc code, nơi đặt quy tắc, cách test |
| [architecture/adr/](architecture/adr/) | Quyết định kiến trúc, mỗi quyết định 1 file |
| [glossary.md](glossary.md) | Thuật ngữ nghiệp vụ |

## Hồ sơ thay đổi

| Mã | Tên | Trạng thái | Thư mục |
|---|---|---|---|
| CR-03 | Bắt buộc lý do khi từ chối, thêm huỷ đơn | Đang làm: `spec.md` bản nháp | [changes/CR-03/](changes/CR-03/) |
| CR-02 | Tính số ngày nghỉ theo lịch làm việc | Đã xong, đã gộp vào `specs/` | [changes/archive/CR-02/](changes/archive/CR-02/) |
| T-04 | Xem chi tiết một đơn | Đã xong, đã gộp vào `specs/` | [changes/archive/T-04/](changes/archive/T-04/) |
| T-02 | Người duyệt và ngày duyệt trong danh sách | Đã xong, đã gộp vào `specs/` | [changes/archive/T-02/](changes/archive/T-02/) |
| T-01 | Lọc đơn theo trạng thái | Đã xong, đã gộp vào `specs/` | [changes/archive/T-01/](changes/archive/T-01/) |
| CR-01 | Cho phép nghỉ nửa ngày | Hồ sơ mẫu của demo N1-B1-D2. Code CR-01 KHÔNG có trong nhánh này, nên không gộp vào `specs/` | [changes/archive/CR-01/](changes/archive/CR-01/) |

## Luật khi một yêu cầu thay đổi xong (khâu 8)

1. Gộp phần thay đổi của `spec.md` vào `specs/` (và `architecture/adr/` nếu có quyết định kiến trúc mới). BA/BrSE duyệt việc gộp.
2. Chuyển `changes/<mã>/` vào `changes/archive/<mã>/`.
3. Cập nhật bảng trên.

Việc nhỏ (bug, chỉnh nhỏ có test bảo vệ) không tạo thư mục: ghi mã việc trong commit message.
