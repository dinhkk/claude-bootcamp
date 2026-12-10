Trạng thái: Nháp
Người duyệt: (chưa có)
Ngày duyệt: (chưa có)

# Hồ sơ review T-04: xem chi tiết một đơn nghỉ phép

Người viết: agent viết code (Claude Code).

## Mô tả thay đổi

- Thêm API `GET /api/leave-requests/:id`.
- Gộp phần tìm đơn và kiểm quyền vào hai hàm dùng chung: `canAccessRequest` và `loadAuthorizedRequest`.
- Route `approve` và `reject` dùng lại `loadAuthorizedRequest`. Bỏ hai đoạn kiểm quyền và hai đoạn tìm đơn bị lặp.
- Thêm file test `tests/api/leave-request-detail.test.js` (4 test).

## Phạm vi ảnh hưởng

- File sửa: `server/routes/leave-requests.js`. File thêm: `tests/api/leave-request-detail.test.js`.
- Hành vi của danh sách đơn, tạo đơn, duyệt và từ chối: không đổi.
- Quyền giữ nguyên: quản lý thao tác trên mọi đơn; nhân viên chỉ thao tác trên đơn của mình.
- Không đổi schema. Không thêm thư viện.
- Dòng 1 đến 16 của `leave-requests.js` không đổi, nên dòng ghim trong `stryker.config.json` vẫn đúng.

## Bằng chứng

- `npm test`: 5 file, 15 test đạt.
- `npm run test:e2e`: 5 test đạt.
- `npm run lint`: không có lỗi.

## Tự đánh giá

- Kết luận: ĐẠT. Mức rủi ro: thấp.
- Test hiện có vẫn đạt. Test mới đạt.
- Đề nghị duyệt và gộp.
