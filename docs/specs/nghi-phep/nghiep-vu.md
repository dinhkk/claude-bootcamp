# Nghiệp vụ nghỉ phép: hiện trạng

Tài liệu sống. File này mô tả hệ thống **hiện nay**, gộp từ các hồ sơ đã xong: CR-02, T-01, T-02, T-04 (xem `docs/changes/archive/`). Khi một yêu cầu thay đổi xong, BA/BrSE gộp phần đổi vào file này.

## 1. Chức năng

| Mã | Chức năng | Ai dùng | Nguồn |
|---|---|---|---|
| F-01 | Đăng nhập giả lập: chọn một người dùng có sẵn, không có mật khẩu | Mọi người | Có từ đầu |
| F-02 | Tạo đơn nghỉ | Nhân viên, quản lý | CR-02 (quy tắc tính ngày, hạn nộp) |
| F-03 | Xem danh sách đơn. Nhân viên thấy đơn của mình; quản lý thấy mọi đơn | Mọi người | Có từ đầu |
| F-04 | Lọc danh sách theo trạng thái: Tất cả (mặc định), Chờ duyệt, Đã duyệt, Từ chối | Mọi người | T-01 |
| F-05 | Cột "Người duyệt", "Ngày duyệt" trong danh sách; đơn chờ duyệt hiện "Chưa có" | Mọi người | T-02 |
| F-06 | Xem chi tiết một đơn | Mọi người | T-04 |
| F-07 | Duyệt, từ chối đơn đang chờ duyệt | Quản lý | Có từ đầu |

## 2. Quy tắc nghiệp vụ

Mã BR giữ nguyên mã trong `docs/changes/archive/CR-02/spec.md`, để truy được lý do gốc.

| Mã | Quy tắc |
|---|---|
| BR-01 | Ngày làm việc là thứ Hai đến thứ Sáu, trừ ngày lễ. Số ngày của đơn bằng số ngày làm việc từ ngày bắt đầu đến ngày kết thúc, gồm cả hai đầu. Thứ Bảy, Chủ nhật, ngày lễ không được đếm và không làm đứt đơn |
| BR-02 | Ngày lễ nằm trong bảng `holidays`. Ngày chưa có trong bảng chỉ bị loại khi là thứ Bảy hoặc Chủ nhật. Thêm ngày lễ không đổi số ngày của đơn đã nộp |
| BR-03 | Đơn không có ngày làm việc nào bị từ chối |
| BR-04 | Một đơn có tối đa 5 ngày làm việc. Hai đơn nối tiếp không cộng dồn |
| BR-05 | Đơn của nhân viên phải có ít nhất 3 ngày làm việc nằm giữa ngày nộp và ngày bắt đầu (không đếm hai ngày này) |
| BR-06 | Ngày nộp là ngày hệ thống nhận đơn, theo giờ Việt Nam (UTC+7). Người nộp không tự chọn. Nộp vào ngày nghỉ vẫn được nhận |
| BR-07 | Quản lý nộp đơn cho chính mình không theo BR-05, nhưng ngày bắt đầu không được trước ngày nộp. Quản lý vẫn theo BR-03, BR-04, BR-08, BR-09 |
| BR-08 | Đơn không được trùng ngày với đơn khác của cùng người nộp, xét theo ngày lịch |
| BR-09 | Số ngày của đơn không được vượt số ngày phép còn lại, kiểm lúc nộp và lúc duyệt |
| BR-10 | Đơn vi phạm bị từ chối với đúng một lý do tiếng Việt, theo thứ tự: định dạng ngày, thứ tự ngày, BR-03, BR-04, BR-05 (BR-07 với quản lý), BR-08, BR-09 |
| BR-11 | BR-04, BR-05 chỉ kiểm lúc nộp; lúc duyệt không kiểm lại |
| BR-12 | Duyệt đơn trừ đúng số ngày đã lưu của đơn. Đơn tạo trước CR-02 giữ số ngày lịch đã lưu |
| BR-13 | Chỉ quản lý được duyệt, từ chối. Chỉ đơn đang chờ duyệt mới duyệt, từ chối được |
| BR-14 | Nhân viên chỉ xem được đơn của mình (danh sách và chi tiết). Quản lý xem mọi đơn (T-04) |

## 3. Acceptance Criteria đang hiệu lực

Mỗi AC có test mang cùng mã trong tên test. Tìm test của một AC: `grep -rn "\[AC-08\]" tests/`.

| Nhóm | AC | Test |
|---|---|---|
| Tính ngày, ngày lễ (BR-01, BR-02, BR-12) | AC-01 đến AC-05 trong `docs/changes/archive/CR-02/spec.md` mục 4 | `tests/api/leave-requests-cr02-ac.test.js`, `tests/unit/leave-days.test.js` |
| Giới hạn 5 ngày (BR-04) | AC-06, AC-07 | `tests/api/leave-requests-cr02-ac.test.js` |
| Hạn nộp, giờ Việt Nam (BR-05, BR-06) | AC-08 đến AC-10, AC-14 | `tests/api/leave-requests-cr02-ac.test.js` |
| Quản lý tự nộp (BR-07) | AC-11 đến AC-13 | `tests/api/leave-requests-cr02-ac.test.js` |
| Trùng ngày, số ngày phép, thứ tự lỗi (BR-08 đến BR-11) | AC-15 đến AC-20 | `tests/api/leave-requests-cr02-ac.test.js` |
| Lọc trạng thái (F-04) | Tiêu chí trong `docs/changes/archive/T-01/` | `tests/api/leave-requests-status.test.js` |
| Người duyệt, ngày duyệt (F-05) | 5 tiêu chí trong `docs/changes/archive/T-02/mo-ta-viec.md` | `tests/api/leave-requests-approver.test.js`, `tests/e2e/approver-columns.spec.js` |
| Xem chi tiết, kiểm quyền (F-06, BR-14) | Yêu cầu trong `docs/changes/archive/T-04/mo-ta-viec.md` | `tests/api/leave-request-detail.test.js` |

Chi tiết Given/When/Then của AC-01 đến AC-20 nằm ở `docs/changes/archive/CR-02/spec.md` mục 4. Khi một yêu cầu mới đổi quy tắc ở đây, sửa bảng này cùng lúc với test.

## 4. Ngoài phạm vi hiện nay

- Nghỉ nửa ngày, nghỉ theo giờ (CR-01 chỉ là hồ sơ demo; code không có trong nhánh này).
- Màn hình sửa danh sách ngày lễ; gửi email.
- Huỷ đơn, lý do từ chối: đang làm ở `docs/changes/CR-03/`.
