# Quy tắc nghiệp vụ — nghi-phep

Trích tay từ đọc trực tiếp (Method B, không dùng tác tử phụ vì mã nhỏ). Mỗi trích dẫn đã đối chiếu với `legacy/nghi-phep`. Đường dẫn tính từ gốc mã.

| ID | Tên | Nhóm | Ưu tiên | Nguồn | Tin cậy |
|---|---|---|---|---|---|
| RULE-001 | Tính số ngày nghỉ | Calculation | P0 | server/routes/leave-requests.js:3-8 | Medium |
| RULE-002 | Ngày phải đúng định dạng và có thật | Validation | P1 | server/routes/leave-requests.js:10-16 | High |
| RULE-003 | Ngày kết thúc không trước ngày bắt đầu | Validation | P1 | server/routes/leave-requests.js:74-76 | High |
| RULE-004 | Không trùng ngày với đơn chờ hoặc đã duyệt | Validation | P0 | server/routes/leave-requests.js:80-90 | High |
| RULE-005 | Không vượt số ngày phép còn lại khi tạo đơn | Validation | P0 | server/routes/leave-requests.js:92-95 | High |
| RULE-006 | Đơn mới luôn ở trạng thái chờ duyệt | Lifecycle | P1 | server/routes/leave-requests.js:97-102 | High |
| RULE-007 | Chỉ quản lý được duyệt hoặc từ chối | Policy | P0 | server/routes/leave-requests.js:111-114 | Medium |
| RULE-008 | Chỉ đơn đang chờ mới được xử lý | Lifecycle | P0 | server/routes/leave-requests.js:116-122 | High |
| RULE-009 | Duyệt đòi hỏi nhân viên còn đủ ngày phép | Validation | P0 | server/routes/leave-requests.js:124-127 | High |
| RULE-010 | Duyệt trừ số dư và ghi quyết định trong một giao dịch | Lifecycle | P0 | server/routes/leave-requests.js:129-142 | High |
| RULE-011 | Từ chối không đổi số dư | Lifecycle | P1 | server/routes/leave-requests.js:147-162 | High |
| RULE-012 | Phạm vi xem đơn theo vai trò | Policy | P0 | server/routes/leave-requests.js:52-62 | High |
| RULE-013 | Bộ lọc trạng thái chỉ nhận ba giá trị | Validation | P2 | server/routes/leave-requests.js:45-50 | High |
| RULE-014 | Mọi route /api sau đăng nhập cần người dùng tồn tại | Policy | P0 | server/app.js:23-33 | Medium |
| RULE-015 | Đăng nhập chỉ cần id, không mật khẩu | Policy | P1 | server/app.js:13-21 | High |

### RULE-001: Tính số ngày nghỉ
**Category:** Calculation
**Priority:** P0
**Source:** `server/routes/leave-requests.js:3-8`
**Plain English:** Số ngày nghỉ là số ngày lịch từ ngày bắt đầu đến ngày kết thúc, tính cả hai đầu.
**Specification:**
  Given đơn có startDate và endDate hợp lệ
  When  hệ thống tính số ngày
  Then  days = (endDate - startDate) tính theo ngày + 1, kể cả thứ bảy, chủ nhật và ngày lễ
**Parameters:** đơn vị ngày UTC (86400000 ms)
**Edge cases handled:** cùng ngày cho kết quả 1; qua cuối tháng tính đúng (có test)
**Suspected defect:** không loại cuối tuần và ngày lễ; không có nửa ngày dù cột `days` kiểu REAL
**Confidence:** Medium — Câu hỏi cho chuyên gia: ngày nghỉ có tính thứ bảy, chủ nhật và ngày lễ không?

### RULE-002: Ngày phải đúng định dạng và có thật
**Category:** Validation
**Priority:** P1
**Source:** `server/routes/leave-requests.js:10-16`
**Plain English:** Ngày phải là chuỗi YYYY-MM-DD và là ngày có thật trên lịch.
**Specification:**
  Given startDate hoặc endDate không phải chuỗi YYYY-MM-DD, hoặc là ngày không tồn tại như 2026-02-30
  When  tạo đơn (còn áp dụng ở route tạo: dòng 71-73)
  Then  trả 400 "Ngày nghỉ không hợp lệ. Dùng định dạng YYYY-MM-DD."
**Parameters:** mẫu `^\d{4}-\d{2}-\d{2}$`
**Edge cases handled:** ngày không tồn tại bị loại bằng cách đối chiếu lại chuỗi ISO
**Confidence:** High — có test đơn vị

### RULE-003: Ngày kết thúc không trước ngày bắt đầu
**Category:** Validation
**Priority:** P1
**Source:** `server/routes/leave-requests.js:74-76`
**Plain English:** Khoảng ngày phải có kết thúc từ ngày bắt đầu trở đi.
**Specification:**
  Given endDate nhỏ hơn startDate
  When  tạo đơn
  Then  trả 400 "Ngày kết thúc phải từ ngày bắt đầu trở đi."
**Parameters:** so sánh chuỗi, đúng vì định dạng YYYY-MM-DD
**Edge cases handled:** cùng ngày được chấp nhận
**Confidence:** High

### RULE-004: Không trùng ngày với đơn chờ hoặc đã duyệt
**Category:** Validation
**Priority:** P0
**Source:** `server/routes/leave-requests.js:80-90`
**Plain English:** Một người không được có hai đơn chồng ngày nếu đơn kia đang chờ hoặc đã duyệt.
**Specification:**
  Given người dùng đã có đơn trạng thái pending hoặc approved với start_date <= endDate mới và end_date >= startDate mới
  When  tạo đơn
  Then  trả 409 "Đơn bị trùng ngày với một đơn khác của bạn."
**Parameters:** trạng thái tính là chiếm ngày: pending, approved
**Edge cases handled:** đơn rejected không chặn; chạm một ngày biên cũng là trùng (so sánh bao gồm đầu mút)
**Confidence:** High

### RULE-005: Không vượt số ngày phép còn lại khi tạo đơn
**Category:** Validation
**Priority:** P0
**Source:** `server/routes/leave-requests.js:92-95`
**Plain English:** Số ngày xin nghỉ không được lớn hơn số dư phép hiện tại.
**Specification:**
  Given days > leave_balance của người nộp
  When  tạo đơn
  Then  trả 409 "Số ngày nghỉ vượt quá số ngày phép còn lại."
**Parameters:** so sánh với số dư hiện tại; các đơn đang chờ không giữ chỗ
**Edge cases handled:** days bằng đúng số dư được chấp nhận
**Suspected defect:** nhiều đơn chờ không trùng ngày có thể cộng vượt số dư; chỉ bị chặn lúc duyệt (RULE-009)
**Confidence:** High

### RULE-006: Đơn mới luôn ở trạng thái chờ duyệt
**Category:** Lifecycle
**Priority:** P1
**Source:** `server/routes/leave-requests.js:97-102`
**Plain English:** Đơn vừa tạo có trạng thái pending và chưa có người duyệt.
**Specification:**
  Given đơn qua mọi kiểm tra
  When  lưu đơn
  Then  status = 'pending', reason mặc định chuỗi rỗng, trả 201
**Parameters:** reason rỗng nếu không gửi
**Confidence:** High

### RULE-007: Chỉ quản lý được duyệt hoặc từ chối
**Category:** Policy
**Priority:** P0
**Source:** `server/routes/leave-requests.js:111-114` (từ chối: `147-150`)
**Plain English:** Nhân viên không được duyệt hay từ chối đơn.
**Specification:**
  Given người dùng có role khác manager
  When  gọi approve hoặc reject
  Then  trả 403 "Chỉ quản lý được duyệt đơn." hoặc "Chỉ quản lý được từ chối đơn."
**Parameters:** vai trò hợp lệ: employee, manager
**Edge cases handled:** quản lý không bị kiểm tra là chính chủ đơn
**Suspected defect:** quản lý duyệt được đơn của chính mình
**Confidence:** Medium — Câu hỏi cho chuyên gia: quản lý có được duyệt đơn của chính mình không?

### RULE-008: Chỉ đơn đang chờ mới được xử lý
**Category:** Lifecycle
**Priority:** P0
**Source:** `server/routes/leave-requests.js:116-122` (từ chối: `152-158`)
**Plain English:** Đơn đã duyệt hoặc đã từ chối không đổi trạng thái nữa; đơn không có thì báo không tìm thấy.
**Specification:**
  Given đơn không tồn tại
  When  duyệt hoặc từ chối
  Then  trả 404 "Không tìm thấy đơn."
  Given đơn có status khác pending
  When  duyệt hoặc từ chối
  Then  trả 409 "Đơn này đã được xử lý."
**Parameters:** chuyển trạng thái hợp lệ: pending → approved, pending → rejected
**Edge cases handled:** id không phải số cũng cho 404
**Confidence:** High

### RULE-009: Duyệt đòi hỏi nhân viên còn đủ ngày phép
**Category:** Validation
**Priority:** P0
**Source:** `server/routes/leave-requests.js:124-127`
**Plain English:** Lúc duyệt phải kiểm tra lại số dư hiện tại của người nộp.
**Specification:**
  Given days của đơn > leave_balance hiện tại của người nộp
  When  quản lý duyệt
  Then  trả 409 "Nhân viên không còn đủ số ngày phép."
**Confidence:** High

### RULE-010: Duyệt trừ số dư và ghi quyết định trong một giao dịch
**Category:** Lifecycle
**Priority:** P0
**Source:** `server/routes/leave-requests.js:129-142`
**Plain English:** Duyệt đơn vừa trừ ngày phép vừa ghi người duyệt; hoặc cả hai xảy ra hoặc không gì cả.
**Specification:**
  Given đơn pending và đủ số dư
  When  quản lý duyệt
  Then  leave_balance giảm đi days, đơn có status approved, decided_by là quản lý, decided_at là thời điểm hiện tại, nếu lỗi thì ROLLBACK và ném lỗi
**Parameters:** thời gian ISO UTC
**Confidence:** High

### RULE-011: Từ chối không đổi số dư
**Category:** Lifecycle
**Priority:** P1
**Source:** `server/routes/leave-requests.js:147-162`
**Plain English:** Từ chối chỉ đổi trạng thái đơn và ghi người, thời điểm quyết định.
**Specification:**
  Given đơn pending và người dùng là quản lý
  When  từ chối
  Then  status = 'rejected', decided_by và decided_at được ghi, số dư không đổi
**Confidence:** High

### RULE-012: Phạm vi xem đơn theo vai trò
**Category:** Policy
**Priority:** P0
**Source:** `server/routes/leave-requests.js:52-62`
**Plain English:** Nhân viên chỉ thấy đơn của mình; quản lý thấy tất cả. Danh sách sắp xếp mới nhất trước.
**Specification:**
  Given người dùng không phải manager
  When  liệt kê đơn
  Then  chỉ trả đơn có user_id là chính họ; quản lý không bị giới hạn; sắp theo id giảm dần
**Confidence:** High

### RULE-013: Bộ lọc trạng thái chỉ nhận ba giá trị
**Category:** Validation
**Priority:** P2
**Source:** `server/routes/leave-requests.js:45-50`
**Plain English:** Lọc theo trạng thái chỉ chấp nhận pending, approved hoặc rejected.
**Specification:**
  Given tham số status có mặt và không thuộc ba giá trị
  When  liệt kê đơn
  Then  trả 400 "Trạng thái không hợp lệ. Dùng pending, approved hoặc rejected."
**Confidence:** High

### RULE-014: Mọi route /api sau đăng nhập cần người dùng tồn tại
**Category:** Policy
**Priority:** P0
**Source:** `server/app.js:23-33`
**Plain English:** Người dùng được xác định bằng header X-User-Id; không có hoặc không khớp thì bị từ chối.
**Specification:**
  Given header X-User-Id vắng hoặc không khớp người dùng nào
  When  gọi route /api đăng ký sau middleware (me, leave-requests)
  Then  trả 401 "Chưa đăng nhập."; ngược lại req.user được gắn từ DB
**Parameters:** /api/users và /api/login đăng ký trước middleware nên không cần header
**Suspected defect:** ai biết id đều mạo danh được, kể cả quản lý
**Confidence:** Medium — Câu hỏi cho chuyên gia: đăng nhập giả lập có chủ ý cho mọi môi trường hay chỉ để thực hành?

### RULE-015: Đăng nhập chỉ cần id, không mật khẩu
**Category:** Policy
**Priority:** P1
**Source:** `server/app.js:13-21`
**Plain English:** Đăng nhập chọn một người dùng có sẵn; không có thì báo không tồn tại.
**Specification:**
  Given userId không khớp người dùng nào
  When  gọi /api/login
  Then  trả 401 "Người dùng không tồn tại."; ngược lại trả id, tên, vai trò và số dư
**Confidence:** High

## Quy tắc cần chuyên gia xác nhận
- RULE-001 (Medium): ngày nghỉ có tính thứ bảy, chủ nhật và ngày lễ không?
- RULE-007 (Medium): quản lý có được duyệt đơn của chính mình không?
- RULE-014 (Medium): đăng nhập giả lập có chủ ý cho mọi môi trường không?

## Tổng kết
15 quy tắc: Calculation 1, Validation 6, Lifecycle 4, Policy 4. P0: 9, P1: 5, P2: 1. Cần xem: 3 (đều là P0 với câu hỏi hoặc lỗi nghi ngờ). Không có cảnh báo nội dung giống chỉ dẫn trong mã nguồn.
