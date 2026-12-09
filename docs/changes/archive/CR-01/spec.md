Trạng thái: Đã duyệt
Người duyệt: Giảng viên (vai BA/BrSE)
Ngày duyệt: 25/10/2026

# CR-01: Cho phép nghỉ nửa ngày — Đặc tả

Nguồn đã duyệt: `khach-hang/cr-01-tai-lieu-khach-hang.md` (ký hiệu "YC n" là yêu cầu số n) và `intent.md` (ký hiệu "intent C n" là câu trả lời của khách cho câu hỏi số n ở mục 3).

Ký hiệu "ASSUMPTION của người duyệt" là điều người duyệt (vai BA/BrSE) quyết định khi xem xét bản nháp trước, đối chiếu tài liệu khách hàng và phiếu trả lời. Khách chưa xác nhận trực tiếp. Mỗi AC mang nhãn này ghi thêm nguồn người duyệt dựa vào.

## Phần A: User Story và Acceptance Criteria

### US-01: Tạo đơn nghỉ nửa ngày

Là nhân viên, tôi muốn tạo đơn nghỉ nửa ngày (buổi sáng hoặc buổi chiều) cho một ngày, để làm việc ngắn mà không mất cả ngày phép.

- **AC-01**
  - Given nhân viên đang tạo đơn nghỉ,
  - When nhân viên chọn loại nghỉ nửa ngày,
  - Then nhân viên phải chọn đúng một trong hai loại: buổi sáng hoặc buổi chiều.
  - Nguồn: YC 1; intent C1.
- **AC-02**
  - Given nhân viên chọn nghỉ nửa ngày buổi sáng hoặc buổi chiều và còn đủ số ngày phép,
  - When nhân viên gửi đơn với ngày bắt đầu bằng ngày kết thúc và không trùng ngày với đơn khác,
  - Then đơn được tạo, ghi nhận là nghỉ nửa ngày và ghi nhận buổi đã chọn.
  - Nguồn: YC 1, YC 2; intent C1.
- **AC-03**
  - Given nhân viên tạo đơn nghỉ nhiều ngày (không chọn nghỉ nửa ngày),
  - When đơn được tạo,
  - Then đơn vẫn tính theo ngày nguyên như hiện nay.
  - Nguồn: YC 2.
- **AC-04**
  - Given nhân viên chọn nghỉ nửa ngày và nhập ngày bắt đầu khác ngày kết thúc,
  - When nhân viên gửi đơn,
  - Then hệ thống từ chối đơn và báo lỗi bằng tiếng Việt.
  - Nguồn: YC 2 ("chỉ áp dụng cho một ngày"); CLAUDE.md (thông báo lỗi tiếng Việt). ASSUMPTION của người duyệt (intent C6 khách ghi UNKNOWN).

### US-02: Duyệt đơn nghỉ nửa ngày trừ 0,5 ngày phép

Là quản lý, tôi muốn khi duyệt đơn nghỉ nửa ngày thì số ngày phép còn lại của nhân viên giảm 0,5 ngày, để số ngày phép phản ánh đúng thời gian nghỉ.

- **AC-05**
  - Given đơn nghỉ nửa ngày đang chờ duyệt của một nhân viên,
  - When quản lý duyệt đơn,
  - Then số ngày phép còn lại của nhân viên giảm 0,5 ngày.
  - Nguồn: YC 3; intent C2.
- **AC-06**
  - Given đơn nghỉ nhiều ngày đang chờ duyệt,
  - When quản lý duyệt đơn,
  - Then số ngày phép còn lại giảm theo số ngày nguyên của đơn, không đổi so với hiện nay.
  - Nguồn: YC 2.

### US-03: Thấy đơn nghỉ nửa ngày trong danh sách đơn

Là nhân viên hoặc quản lý xem danh sách đơn, tôi muốn biết đơn nào là nghỉ nửa ngày và nghỉ buổi nào, để không nhầm với đơn nghỉ cả ngày.

- **AC-07**
  - Given danh sách đơn có cả đơn nghỉ nửa ngày và đơn nghỉ ngày nguyên,
  - When nhân viên xem danh sách đơn, hoặc quản lý xem danh sách đơn,
  - Then người xem phân biệt được đơn nào là nghỉ nửa ngày và đơn đó nghỉ buổi sáng hay buổi chiều.
  - Nguồn: YC 4; intent C1. ASSUMPTION của người duyệt: danh sách cho biết cả buổi, và áp dụng cho cả hai vai (nhân viên, quản lý). Nhãn hiển thị cụ thể: ASSUMPTION, chưa quy định (intent C3 khách ghi UNKNOWN).
- **AC-08**
  - Given danh sách đơn có đơn nghỉ nửa ngày,
  - When người dùng xem cột "Số ngày" của đơn đó,
  - Then cột hiển thị 0,5.
  - Nguồn: YC 3, YC 4; intent C2 (mỗi đơn nửa ngày trừ 0,5 ngày). ASSUMPTION của người duyệt (intent C3 khách ghi UNKNOWN).
- **AC-09**
  - Given đơn được tạo trước khi áp dụng thay đổi này,
  - When người dùng xem đơn đó trong danh sách,
  - Then đơn giữ nguyên và được coi là đơn nghỉ cả ngày, không hiển thị là nghỉ nửa ngày.
  - Nguồn: YC 2 (đơn trước đây tính theo ngày nguyên). ASSUMPTION của người duyệt (intent C7 khách ghi UNKNOWN).

### US-04: Không vượt số ngày phép còn lại

Là công ty, tôi muốn quy tắc không vượt số ngày phép còn lại vẫn áp dụng cho đơn nghỉ nửa ngày, để nhân viên không nghỉ quá số phép được hưởng.

- **AC-10**
  - Given nhân viên có số ngày phép còn lại nhỏ hơn 0,5 ngày,
  - When nhân viên tạo đơn nghỉ nửa ngày (mức trừ 0,5 ngày),
  - Then hệ thống từ chối đơn và báo lỗi bằng tiếng Việt.
  - Nguồn: YC 5; intent C2 (mức trừ 0,5); CLAUDE.md (thông báo lỗi tiếng Việt). ASSUMPTION của người duyệt về ngưỡng 0,5 (intent C4 khách ghi UNKNOWN).
- **AC-11**
  - Given nhân viên có số ngày phép còn lại từ 0,5 ngày trở lên (kể cả khoảng từ 0,5 đến dưới 1 ngày) và đơn nghỉ nửa ngày hợp lệ khác,
  - When nhân viên tạo đơn nghỉ nửa ngày, rồi quản lý duyệt đơn,
  - Then đơn được tạo và được duyệt.
  - Nguồn: YC 5; intent C2 (mỗi đơn trừ 0,5 ngày). ASSUMPTION của người duyệt (intent C4 khách ghi UNKNOWN).

### US-05: Không trùng ngày với đơn khác

Là công ty, tôi muốn quy tắc không trùng ngày vẫn áp dụng cho đơn nghỉ nửa ngày, để một nhân viên không có hai đơn nghỉ mâu thuẫn.

- **AC-12**
  - Given nhân viên có đơn nghỉ cả ngày đang chờ duyệt hoặc đã duyệt vào ngày D,
  - When nhân viên tạo đơn nghỉ nửa ngày vào ngày D,
  - Then hệ thống từ chối đơn và báo lỗi bằng tiếng Việt.
  - Nguồn: YC 6; intent C5(a); CLAUDE.md (thông báo lỗi tiếng Việt).
- **AC-13**
  - Given nhân viên có đơn nghỉ nửa ngày buổi sáng vào ngày D (đang chờ duyệt hoặc đã duyệt),
  - When nhân viên tạo đơn nghỉ nửa ngày buổi chiều vào ngày D,
  - Then đơn được chấp nhận, ngày D có hai đơn nửa ngày khác buổi.
  - Nguồn: YC 6; intent C5(b).
- **AC-14**
  - Given nhân viên có đơn nghỉ nửa ngày buổi chiều vào ngày D (đang chờ duyệt hoặc đã duyệt),
  - When nhân viên tạo đơn nghỉ nửa ngày buổi sáng vào ngày D,
  - Then đơn được chấp nhận, ngày D có hai đơn nửa ngày khác buổi.
  - Nguồn: YC 6; intent C5(b).
- **AC-15**
  - Given nhân viên có đơn nghỉ nửa ngày một buổi (sáng hoặc chiều) vào ngày D (đang chờ duyệt hoặc đã duyệt),
  - When nhân viên tạo đơn nghỉ nửa ngày cùng buổi đó vào ngày D,
  - Then hệ thống từ chối đơn và báo lỗi bằng tiếng Việt.
  - Nguồn: YC 6; intent C5(b) (chỉ đơn khác buổi được nhận); CLAUDE.md (thông báo lỗi tiếng Việt). ASSUMPTION của người duyệt, chờ khách xác nhận (intent C5(b) phần cùng buổi khách ghi UNKNOWN).
- **AC-16**
  - Given nhân viên có đơn nghỉ nhiều ngày (đang chờ duyệt hoặc đã duyệt) có chứa ngày D trong khoảng ngày,
  - When nhân viên tạo đơn nghỉ nửa ngày vào ngày D,
  - Then hệ thống từ chối đơn và báo lỗi bằng tiếng Việt.
  - Nguồn: YC 6; quy tắc không trùng ngày hiện có so theo khoảng ngày; CLAUDE.md (thông báo lỗi tiếng Việt). ASSUMPTION của người duyệt (intent C5(c) khách ghi UNKNOWN).

### Chưa quyết

Các điểm dưới đây vẫn chưa có quyết định. Spec này KHÔNG tự quyết.

1. **Cách hiển thị số lẻ của số ngày phép còn lại: dấu phẩy hay dấu chấm** (intent mục 4: UNKNOWN). Không chặn: người duyệt chấp nhận cả hai cách hiển thị.
   Câu hỏi lại khách: "Số ngày phép còn lại có số lẻ hiển thị bằng dấu phẩy (9,5) hay dấu chấm (9.5)?"
   Kèm theo, ASSUMPTION của người duyệt, chờ khách xác nhận (intent mục 4 ghi INFERENCE): số ngày phép còn lại hiển thị đúng giá trị, ví dụ 9,5, không làm tròn.
2. **Giờ làm việc của mỗi buổi** (intent C1: UNKNOWN). Không chặn: khách nói CR-01 không cần giờ vì nghỉ theo giờ nằm ngoài phạm vi. Không hỏi lại trong CR-01.

Trạng thái: Đã duyệt
Người duyệt: Giảng viên (vai Tech Lead)
Ngày duyệt: 25/10/2026

## Phần B: Thiết kế và API contract

Căn cứ: phần A (đã duyệt) và code hiện có: `db/schema.sql`, `db/seed.sql`, `server/routes/leave-requests.js`, `server/app.js`, `client/src/App.jsx`. Phần B chỉ thiết kế, chưa sửa code.

Nguyên tắc: thay đổi cộng thêm (thêm một cột, thêm một trường tuỳ chọn), không đổi tên hay đổi nghĩa trường cũ.

### B1. Thay đổi dữ liệu (schema)

Bảng `leave_requests` thêm đúng một cột:

| Cột | Kiểu | Ràng buộc | Ý nghĩa |
|---|---|---|---|
| `half_day_period` | `TEXT` | Cho phép NULL; `CHECK (half_day_period IN ('morning', 'afternoon'))` | NULL = nghỉ cả ngày (đơn nhiều ngày hoặc đơn một ngày nguyên). `'morning'` = nghỉ nửa ngày buổi sáng. `'afternoon'` = nghỉ nửa ngày buổi chiều. |

- Không thêm cột "loại nghỉ" riêng: "nghỉ nửa ngày" suy ra từ `half_day_period IS NOT NULL` (KISS, tránh hai cột mâu thuẫn nhau).
- Cột `days` (đã là `REAL`) giữ nguyên kiểu; đơn nửa ngày lưu `days = 0.5`. Cột `users.leave_balance` (đã là `REAL`) giữ nguyên, nhận được giá trị lẻ như 9.5.
- Bất biến của đơn nửa ngày: `half_day_period IS NOT NULL` kéo theo `start_date = end_date` và `days = 0.5`. Bất biến do route bảo đảm (xem B2), không thêm CHECK nhiều cột vào schema.
- `db/schema.sql`: thêm cột vào câu `CREATE TABLE leave_requests`. `db/seed.sql`: không phải sửa, vì câu `INSERT` liệt kê cột tường minh nên 4 đơn mẫu có `half_day_period = NULL` (đơn cả ngày, đúng AC-09).

### B2. Thay đổi API

Chỉ có hai nhóm thay đổi: request của `POST /api/leave-requests` và response trả đơn nghỉ. Header `X-User-Id`, các endpoint `/api/users`, `/api/login`, `/api/me` giữ nguyên (chỉ khác là `leaveBalance` có thể là số lẻ như 9.5).

#### B2.1. `POST /api/leave-requests` (tạo đơn)

Request:

| Trường | Kiểu | Trạng thái | Ghi chú |
|---|---|---|---|
| `startDate` | string `YYYY-MM-DD` | Giữ nguyên | Bắt buộc |
| `endDate` | string `YYYY-MM-DD` | Giữ nguyên | Bắt buộc. Đơn nửa ngày phải bằng `startDate` |
| `reason` | string | Giữ nguyên | Tuỳ chọn |
| `halfDayPeriod` | `"morning"` \| `"afternoon"` \| `null` | **MỚI**, tuỳ chọn | Vắng mặt hoặc `null` = nghỉ cả ngày, hành vi y như hiện nay. Có giá trị = nghỉ nửa ngày |

Thứ tự kiểm tra (dòng 1, 2, 5, 6 giữ nguyên thứ tự và thông báo như code hiện có; dòng 3 và 4 là mới):

| # | Điều kiện lỗi | Mã | Thông báo (`error`) | AC |
|---|---|---|---|---|
| 1 | `startDate` hoặc `endDate` sai định dạng | 400 | `Ngày nghỉ không hợp lệ. Dùng định dạng YYYY-MM-DD.` (giữ nguyên) | |
| 2 | `endDate < startDate` | 400 | `Ngày kết thúc phải từ ngày bắt đầu trở đi.` (giữ nguyên) | |
| 3 | `halfDayPeriod` có mặt, khác `null`, và không phải `"morning"` hay `"afternoon"` (kể cả chuỗi rỗng) | 400 | `Buổi nghỉ nửa ngày phải là sáng hoặc chiều.` (MỚI) | AC-01 |
| 4 | `halfDayPeriod` có giá trị và `startDate != endDate` | 400 | `Đơn nghỉ nửa ngày chỉ áp dụng cho một ngày.` (MỚI) | AC-04 |
| 5 | Trùng ngày theo bảng B3 | 409 | `Đơn bị trùng ngày với một đơn khác của bạn.` (giữ nguyên thông báo) | AC-12, AC-15, AC-16 |
| 6 | `days > leave_balance` | 409 | `Số ngày nghỉ vượt quá số ngày phép còn lại.` (giữ nguyên thông báo) | AC-10 |

Cách tính `days`: nếu `halfDayPeriod` có giá trị thì `days = 0.5`, ngược lại `days = countLeaveDays(startDate, endDate)` (hàm giữ nguyên, AC-03). Ở dòng 6, đơn nửa ngày bị từ chối khi số phép còn lại `< 0.5` và được nhận khi `>= 0.5` (AC-10, AC-11).

Thành công: `201` và body là một đơn (B2.3).

#### B2.2. `POST /api/leave-requests/:id/approve` (duyệt)

Request, mã lỗi, thông báo, thứ tự kiểm tra: giữ nguyên. Không có logic mới: route đã trừ `request.days` khỏi `leave_balance` và kiểm tra `request.days > leave_balance`. Vì `days = 0.5` nên đơn nửa ngày tự trừ 0,5 (AC-05), đơn nhiều ngày trừ số ngày nguyên (AC-06). Phép trừ vẫn nằm trong cùng một giao dịch như hiện nay. `POST /:id/reject` không đổi.

#### B2.3. Response một đơn (create, approve, reject và từng phần tử của `GET /api/leave-requests`)

| Trường | Trạng thái | Ghi chú |
|---|---|---|
| `id`, `userId`, `userName`, `startDate`, `endDate`, `reason`, `status`, `createdAt`, `decidedBy`, `decidedAt` | Giữ nguyên | Tên, kiểu, nghĩa không đổi |
| `days` | Giữ nguyên tên và kiểu số | Giá trị có thể là `0.5` (trước đây chỉ là số nguyên) (AC-08) |
| `halfDayPeriod` | **MỚI** | `"morning"`, `"afternoon"`, hoặc `null` (đơn cả ngày, gồm mọi đơn cũ, AC-09). Luôn có mặt trong response |

Tương thích client cũ:

- Client cũ không gửi `halfDayPeriod`: mọi request cũ cho kết quả như trước (đơn cả ngày, cùng mã lỗi, cùng thông báo).
- Client cũ nhận thêm trường `halfDayPeriod`: bỏ qua, không hỏng (client hiện tại đọc từng trường theo tên).
- Điểm khác duy nhất client cũ có thể thấy: `days` là `0.5` với đơn nửa ngày do client mới tạo, và `leaveBalance` có thể lẻ. Cả hai vẫn là kiểu số.
- Hành vi mới có chủ đích: hai đơn cùng ngày nay có thể cùng tồn tại khi đều là nửa ngày khác buổi (B3; AC-13, AC-14). Chỉ xảy ra khi client mới gửi `halfDayPeriod`.

### B3. Quy tắc trùng ngày

Phạm vi: chỉ xét đơn của cùng một nhân viên có `status IN ('pending', 'approved')` (đơn `rejected` không chặn, giữ nguyên như hiện nay). "Khoảng ngày giao nhau" giữ cách so hiện có: `existing.start_date <= new.end_date AND existing.end_date >= new.start_date`.

Khi khoảng ngày giao nhau, kết quả theo loại hai đơn:

| # | Đơn mới | Đơn có sẵn (trong khoảng giao nhau) | Kết quả | AC |
|---|---|---|---|---|
| 1 | Nửa ngày, buổi sáng | Cả ngày (một ngày hoặc nhiều ngày) | Từ chối 409 | AC-12, AC-16 |
| 2 | Nửa ngày, buổi chiều | Cả ngày (một ngày hoặc nhiều ngày) | Từ chối 409 | AC-12, AC-16 |
| 3 | Nửa ngày, buổi chiều | Nửa ngày, buổi sáng | Chấp nhận | AC-13 |
| 4 | Nửa ngày, buổi sáng | Nửa ngày, buổi chiều | Chấp nhận | AC-14 |
| 5 | Nửa ngày, buổi sáng | Nửa ngày, buổi sáng | Từ chối 409 | AC-15 |
| 6 | Nửa ngày, buổi chiều | Nửa ngày, buổi chiều | Từ chối 409 | AC-15 |
| 7 | Cả ngày | Nửa ngày (bất kỳ buổi) | Từ chối 409. ASSUMPTION của người duyệt (vai Tech Lead), chờ khách xác nhận; trùng hành vi hiện có | Không có AC riêng |
| 8 | Cả ngày | Cả ngày | Từ chối 409 (không đổi) | Hành vi hiện có |

Quy tắc gọn: chấp nhận khi và chỉ khi đơn mới và đơn có sẵn đều là nửa ngày và khác buổi; mọi trường hợp giao nhau còn lại đều từ chối. Cài đặt: trong câu SQL kiểm tra trùng hiện có, thêm điều kiện loại trừ `NOT (? IS NOT NULL AND half_day_period IS NOT NULL AND half_day_period <> ?)` với tham số `?` là `halfDayPeriod` của đơn mới (không nối chuỗi SQL). Đơn nửa ngày luôn có `start_date = end_date` nên "giao nhau" với nó nghĩa là cùng ngày.

### B4. Thay đổi giao diện (`client/src/App.jsx`)

| Vị trí | Thay đổi | AC |
|---|---|---|
| Form tạo đơn | Thêm ô chọn "Loại nghỉ" với đúng ba lựa chọn: "Cả ngày" (mặc định, gửi không có `halfDayPeriod`), "Nửa ngày buổi sáng" (`morning`), "Nửa ngày buổi chiều" (`afternoon`). Một ô chọn nên buộc chọn đúng một buổi khi nghỉ nửa ngày | AC-01 |
| Form tạo đơn | Khi chọn nửa ngày: ô "Đến ngày" tự đặt bằng "Từ ngày" và bị khoá. Server vẫn kiểm tra (B2.1 dòng 4), giao diện chỉ giúp người dùng | AC-02, AC-04 |
| Bảng danh sách | Thêm cột "Loại nghỉ" (cho cả vai nhân viên và quản lý): "Cả ngày", "Nửa ngày (sáng)", "Nửa ngày (chiều)", suy từ `halfDayPeriod` (`null` hiển thị "Cả ngày"). Nhãn là ASSUMPTION như AC-07 | AC-07, AC-09 |
| Cột "Số ngày" | Vẫn hiển thị `item.days`, nay là 0.5 cho đơn nửa ngày. Dùng dấu chấm (giá trị thô); điểm "dấu phẩy hay dấu chấm" vẫn ở mục "Chưa quyết" của phần A, không chặn | AC-08 |
| "Số ngày phép còn lại" | Vẫn hiển thị `leaveBalance` đúng giá trị, không làm tròn (ví dụ 9.5) | AC-05 |
| Lỗi từ API | Giữ cách hiện có: `callApi` ném `body.error`, hiển thị ở `role="alert"` | AC-04, AC-10, AC-12, AC-15, AC-16 |

Không đổi: đăng nhập, nút Duyệt và Từ chối, các `data-testid` hiện có (`current-user`, `leave-balance`, `request-<id>`).

### B5. Bảng truy vết AC → phần thiết kế

| AC | Phần thiết kế |
|---|---|
| AC-01 | B2.1 dòng 3; B4 (ô "Loại nghỉ") |
| AC-02 | B1 (cột `half_day_period`, bất biến); B2.1 (cách tính `days`, `201`); B4 (khoá "Đến ngày") |
| AC-03 | B2.1 (cách tính `days` giữ `countLeaveDays`); B2.3 (client cũ) |
| AC-04 | B2.1 dòng 4; B4 |
| AC-05 | B2.2; B4 ("Số ngày phép còn lại") |
| AC-06 | B2.2 |
| AC-07 | B2.3 (`halfDayPeriod`); B4 (cột "Loại nghỉ") |
| AC-08 | B1 (`days = 0.5`); B2.3; B4 (cột "Số ngày") |
| AC-09 | B1 (NULL = cả ngày); B2.3; B4; B6 (sau `npm run seed` mọi đơn mẫu có `NULL`) |
| AC-10 | B2.1 dòng 6 |
| AC-11 | B2.1 dòng 6; B2.2 |
| AC-12 | B3 (hàng 1, 2); B2.1 dòng 5 |
| AC-13 | B3 (hàng 3) |
| AC-14 | B3 (hàng 4) |
| AC-15 | B3 (hàng 5, 6); B2.1 dòng 5 |
| AC-16 | B3 (hàng 1, 2); B2.1 dòng 5 |

### B6. Rủi ro và việc cần làm với DB hiện có

DB hiện có:

- Quyết định của người duyệt (vai Tech Lead): chỉ sửa `db/schema.sql`. KHÔNG viết `ALTER TABLE`, không thêm script migration.
- `db/nghi-phep.db` hiện có chưa có cột `half_day_period`. Người dùng tự chạy `npm run seed` khi muốn dùng schema mới. Lệnh này bắt đầu bằng `DROP TABLE` nên **toàn bộ dữ liệu cũ (đơn nghỉ và người dùng) bị mất**, DB chỉ còn dữ liệu mẫu trong `db/seed.sql` (4 đơn cả ngày, `half_day_period = NULL`).
- Việc này phải ghi vào release note ở bước 8: cần chạy `npm run seed` để có cột mới, và dữ liệu cũ sẽ mất.
- Cho tới khi người dùng chạy `npm run seed`, code mới chạy trên DB cũ sẽ lỗi vì thiếu cột `half_day_period`. Đây là hệ quả của quyết định trên, đã được chấp nhận.
- `db/e2e.db` được `resetDb` tạo lại mỗi lần chạy E2E từ `schema.sql` nên không cần làm gì thêm.
- `users.leave_balance` và `days` đã là `REAL`: không cần đổi kiểu. 0.5 biểu diễn chính xác trong số thực nhị phân nên phép so `days > leave_balance` và phép trừ 0.5 không sai số.

Rủi ro:

| Rủi ro | Biện pháp |
|---|---|
| `stryker.config.json` ghim `server/routes/leave-requests.js:4-8` (hàm `countLeaveDays`). Thêm dòng phía trên hàm làm lệch phạm vi mutation | Không thêm gì phía trên `countLeaveDays` (đặt code mới bên dưới); nếu bắt buộc, sửa số dòng trong `stryker.config.json`. Không đổi thân hàm: đơn nửa ngày tính `0.5` ở route, không đưa vào hàm này |
| Đơn cả ngày mới trùng đơn nửa ngày có sẵn (B3 hàng 7): AC chỉ quy định chiều ngược lại (AC-12). Thiết kế giữ hành vi hiện có là từ chối | ASSUMPTION của người duyệt (vai Tech Lead), chờ khách xác nhận. Nếu khách đổi, sửa bảng B3 hàng 7 và điều kiện loại trừ |
| Quy tắc cùng buổi (AC-15) là ASSUMPTION của người duyệt, khách chưa xác nhận | Thiết kế theo AC-15; nếu khách đổi, chỉ sửa điều kiện loại trừ ở B3 |
| Client cũ không biết `halfDayPeriod`: nhìn đơn nửa ngày chỉ thấy `days = 0.5`, không phân biệt buổi | Chấp nhận: kiểu dữ liệu tương thích (B2.3); client trong repo được cập nhật cùng lúc |
| Kiểm tra trùng ngày và số phép chạy trước `INSERT`, không nằm trong giao dịch; hai request song song có thể cùng qua kiểm tra | Đã có sẵn trong code hiện tại, CR-01 không làm nặng thêm và không đổi. Ghi nhận, không xử lý trong CR-01 |
| Test hiện có có thể giả định `days` và `leaveBalance` là số nguyên | Cần chạy `npm test`, `npm run test:e2e`, `npm run lint` sau khi cài đặt |
