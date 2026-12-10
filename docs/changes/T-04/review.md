Trạng thái: Đã duyệt
Người duyệt: Giảng viên (bản mẫu), Code owner
Ngày duyệt: 25/10/2026

# Hồ sơ review T-04: xem chi tiết một đơn nghỉ phép

Mức rủi ro: Cao (đụng phân quyền của `approve` và `reject`). Review theo `REVIEW.md`, đủ 3 lượt.

## Mô tả thay đổi

- Thêm API `GET /api/leave-requests/:id`.
- Thêm hai hàm dùng chung: `canAccessRequest` (quyền xem) và `loadAuthorizedRequest` (tìm đơn, kiểm quyền xem).
- `approve` và `reject` giữ kiểm vai trò quản lý ở đầu route, rồi mới dùng `loadAuthorizedRequest` để tìm đơn.
- Thêm test `tests/api/leave-request-detail.test.js` (xem chi tiết) và `tests/api/leave-request-decision.test.js` (quyền duyệt, từ chối).

## Phát hiện của người review

| # | Lượt | Mức độ | Hiện tượng | Xử lý |
|---|---|---|---|---|
| 1 | 2 | Quan trọng | Bản nháp dùng quyền xem (`canAccessRequest`) cho `approve` và `reject`. Nhân viên tự duyệt và tự từ chối được đơn của mình | Đã sửa: khôi phục `req.user.role !== 'manager'` ở đầu hai route |
| 2 | 1 | Quan trọng | Thứ tự kiểm đổi: nhân viên gọi `approve` với mã đơn không có nhận 404 thay vì 403; thông báo lỗi đổi | Đã sửa: kiểm vai trò trước khi tìm đơn, giữ thông báo cũ |
| 3 | 1 | Quan trọng | Không có test nào nhận 403 cho nhân viên ở `approve` và `reject` | Đã thêm 5 test trong `leave-request-decision.test.js` |
| 4 | 3 | Quan trọng | Bản nháp của agent viết "Quyền giữ nguyên", "Mức rủi ro: thấp", "ĐẠT" mà không có bằng chứng | Viết lại hồ sơ này. Trạng thái do người duyệt đổi |

Ngoài phạm vi: quản lý duyệt được đơn của chính mình. Lỗi này có từ trước, không nằm trong diff, và chưa có quy tắc cấm.

## Phạm vi ảnh hưởng

- `GET /api/leave-requests/:id`: mới. Nhân viên chỉ xem được đơn của mình (HTTP 403 với đơn người khác).
- `approve`, `reject`: hành vi như trước thay đổi. Bằng chứng: 4 test 403 và 1 test quản lý duyệt được trong `leave-request-decision.test.js`.
- Danh sách đơn, tạo đơn: không đổi. Bằng chứng: test cũ vẫn đạt.
- Dòng 1 đến 16 của `leave-requests.js` không đổi, nên dòng ghim trong `stryker.config.json` vẫn đúng.
- Không đổi schema. Không thêm thư viện.

## Bằng chứng

Output của `node plugin-khoa/scripts/quality-gate.mjs`:

```text
[ĐẠT]  lint (1,1 s)
[ĐẠT]  test (1,1 s)
[ĐẠT]  test E2E (3,8 s)
[BỎ QUA]  quét (package.json không có script "quet")
Quality Gate: ĐẠT (3 bước)
```

`npm test`: 6 file, 20 test đạt.

## Việc người review đã quyết

- Quyền xem đơn và quyền duyệt đơn là hai quy tắc khác nhau. Hàm `canAccessRequest` chỉ dùng cho xem.
- Việc cấm quản lý tự duyệt đơn của mình để lại cho một yêu cầu thay đổi riêng.
