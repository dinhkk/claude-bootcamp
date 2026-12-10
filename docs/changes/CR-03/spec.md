Trạng thái: Nháp
Người duyệt: (chưa có)
Ngày duyệt: (chưa có)

# CR-03: Bắt buộc lý do khi từ chối đơn, thêm chức năng huỷ đơn: Đặc tả (bản nháp)

Nguồn: `intent.md`. Ký hiệu "YC n" là yêu cầu số n ở mục 1. Ký hiệu "intent C n" là câu trả lời của khách cho câu hỏi số n ở mục 4.

## Phần A: User Story và Acceptance Criteria

### US-01: Từ chối đơn kèm lý do

Là quản lý, tôi muốn nhập lý do khi từ chối một đơn, để nhân viên biết vì sao đơn bị từ chối.

- **AC-01**
  - Given quản lý xem một đơn đang chờ duyệt,
  - When quản lý từ chối đơn và nhập lý do,
  - Then đơn chuyển sang trạng thái từ chối và hệ thống lưu lý do.
  - Nguồn: YC 1.
- **AC-02**
  - Given quản lý xem một đơn đang chờ duyệt,
  - When quản lý từ chối đơn mà không nhập lý do,
  - Then hệ thống từ chối thao tác, đơn vẫn đang chờ duyệt, và báo lỗi bằng tiếng Việt.
  - Nguồn: YC 1; CLAUDE.md (thông báo lỗi tiếng Việt).
- **AC-03**
  - Given đơn đã bị từ chối kèm lý do,
  - When nhân viên xem danh sách đơn của mình,
  - Then nhân viên thấy lý do từ chối của đơn đó.
  - Nguồn: intent C1.

### US-02: Huỷ đơn đang chờ duyệt

Là nhân viên, tôi muốn huỷ đơn đang chờ duyệt của mình, để rút lại đơn gửi nhầm.

- **AC-04**
  - Given nhân viên có một đơn đang chờ duyệt của mình,
  - When nhân viên huỷ đơn,
  - Then đơn chuyển sang trạng thái đã huỷ và số ngày phép còn lại không đổi.
  - Nguồn: YC 2.
- **AC-05**
  - Given nhân viên có một đơn đã huỷ vào ngày D,
  - When nhân viên tạo đơn mới có khoảng ngày chứa ngày D,
  - Then đơn mới được nhận, vì đơn đã huỷ không tính vào quy tắc không trùng ngày.
  - Nguồn: YC 3.
- **AC-06**
  - Given nhân viên có đơn đã huỷ,
  - When nhân viên xem danh sách đơn của mình,
  - Then đơn đó vẫn hiện, với trạng thái "Đã huỷ".
  - Nguồn: intent C2.

### Chưa quyết

Chưa có điểm nào.

## Phần B: Thiết kế và API contract (bản nháp)

Trạng thái: Nháp
Người duyệt: (chưa có)
Ngày duyệt: (chưa có)

Căn cứ: phần A (khi đã duyệt) và code hiện có: `db/schema.sql`, `server/routes/leave-requests.js`, `client/src/App.jsx`.

### B0. Hiện trạng để đối chiếu

| Endpoint | Request | Response thành công | Lỗi |
|---|---|---|---|
| `POST /api/leave-requests/:id/reject` | Không có body | `200`, body là một đơn (`status` là `"rejected"`) | `403` (người gọi không phải quản lý), `404` (không có đơn), `409` (đơn đã xử lý) |
| `GET /api/leave-requests?status=` | Giá trị `pending`, `approved` hoặc `rejected` | `200`, danh sách đơn | `400` (giá trị khác) |

### B1. Thay đổi dự kiến

Danh sách này chưa có contract. Nhóm viết contract ở mục B2.

1. `POST /api/leave-requests/:id/reject` nhận thêm lý do từ chối. Thiếu lý do thì trả lỗi.
2. Thêm endpoint `POST /api/leave-requests/:id/cancel`.
3. Schema: thêm cột lưu lý do từ chối (`reject_reason`) và thêm trạng thái `cancelled`.

### B2. Việc của nhóm trước khi code

Viết phần này trong một commit riêng, để Tech Lead duyệt ở bước 4 của chuỗi bàn giao.

- [ ] Contract của `reject`: tên trường, kiểu, bắt buộc hay tuỳ chọn, mã lỗi, thông báo lỗi, thứ tự kiểm tra.
- [ ] Tác động của `reject` mới lên client cũ.
- [ ] Contract của `cancel`: ai gọi được, đơn ở trạng thái nào thì huỷ được, mã lỗi, thông báo lỗi, response.
- [ ] Response của một đơn: trường mới và giá trị của đơn cũ.
- [ ] Thay đổi schema và cách áp dụng lên DB hiện có.
- [ ] Bảng truy vết: mỗi AC trỏ tới phần thiết kế.
