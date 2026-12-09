Trạng thái: Đã duyệt
Người duyệt: Giảng viên (vai PM)
Ngày duyệt: 25/10/2026

# CR-01: Cho phép nghỉ nửa ngày — Release note

Nguồn: `spec.md`, `review.md`, `test-report.md` (cả ba Đã duyệt). "YC n" là yêu cầu số n của khách, theo `spec.md`. Cột "Review" trỏ tới mục trong `review.md`.

## 1. Có gì mới

| YC | Nội dung | Review |
|---|---|---|
| YC 1 | Form tạo đơn có ô "Loại nghỉ" với ba lựa chọn: "Cả ngày" (mặc định), "Nửa ngày buổi sáng", "Nửa ngày buổi chiều". API nhận thêm trường tuỳ chọn `halfDayPeriod` (`"morning"`, `"afternoon"`, `null`); giá trị khác bị từ chối: `Buổi nghỉ nửa ngày phải là sáng hoặc chiều.` | mục 1 (Slice 1, Slice 2), mục 2 (API, Giao diện) |
| YC 2 | Nghỉ nửa ngày chỉ áp dụng cho một ngày: nếu ngày bắt đầu khác ngày kết thúc thì từ chối với `Đơn nghỉ nửa ngày chỉ áp dụng cho một ngày.` Đơn nghỉ nhiều ngày vẫn tính theo ngày nguyên như trước. Form khoá ô "Đến ngày" bằng "Từ ngày" khi chọn nửa ngày. | mục 1 (Slice 1, Slice 2), mục 2 (API, Giao diện) |
| YC 3 | Đơn nửa ngày lưu 0,5 ngày; khi quản lý duyệt, số ngày phép còn lại của nhân viên giảm 0,5. Số ngày phép còn lại có thể là số lẻ (ví dụ 9.5). Đơn nhiều ngày trừ như cũ. | mục 2 (API), mục 3.2 |
| YC 4 | Bảng danh sách có thêm cột "Loại nghỉ" cho cả nhân viên và quản lý: "Cả ngày", "Nửa ngày (sáng)", "Nửa ngày (chiều)". Cột "Số ngày" hiển thị 0.5 cho đơn nửa ngày. Đơn tạo trước thay đổi này được coi là "Cả ngày". Mọi response một đơn có thêm `halfDayPeriod`. | mục 1 (Slice 2), mục 2 (API, Giao diện, Ai bị ảnh hưởng) |
| YC 5 | Quy tắc không vượt số ngày phép còn lại vẫn áp dụng: đơn nửa ngày bị từ chối khi số phép còn lại nhỏ hơn 0,5, được nhận khi từ 0,5 trở lên. Thông báo lỗi giữ nguyên. | mục 1 (Slice 1), mục 3.2 |
| YC 6 | Quy tắc không trùng ngày vẫn áp dụng. Hai đơn nửa ngày khác buổi trong cùng ngày nay cùng tồn tại được (hành vi mới có chủ đích). Các trường hợp trùng còn lại bị từ chối: nửa ngày với đơn cả ngày hoặc đơn nhiều ngày chứa ngày đó, hai đơn nửa ngày cùng buổi, đơn cả ngày với đơn nửa ngày có sẵn. Đơn `rejected` không chặn. | mục 1 (Slice 1), mục 2 (Hành vi mới có chủ đích), mục 3.5 |

Không đổi: duyệt và từ chối đơn (logic), đăng nhập, `data-testid` hiện có, thứ tự và thông báo của các kiểm tra cũ (mục 2 của `review.md`).

## 2. Việc người vận hành PHẢI làm trước khi dùng

1. **Chạy `npm run seed` trước khi dùng bản mới với `db/nghi-phep.db`.** DB hiện có chưa có cột `half_day_period`. Theo quyết định của spec B6, không có `ALTER TABLE` và không có script migration (`review.md` mục 2, "Dữ liệu").
2. **Dữ liệu cũ sẽ mất.** `npm run seed` bắt đầu bằng `DROP TABLE`, nên toàn bộ đơn nghỉ và người dùng hiện có bị xoá. DB chỉ còn dữ liệu mẫu trong `db/seed.sql` (4 đơn cả ngày, `half_day_period = NULL`). Nếu cần giữ dữ liệu cũ, sao lưu `db/nghi-phep.db` TRƯỚC khi chạy; spec không có bước chuyển dữ liệu cũ sang schema mới.
3. **Chưa chạy `npm run seed` thì bản mới chạy trên DB cũ sẽ lỗi vì thiếu cột** (spec B6, đã chấp nhận). [Inference] Kiểu lỗi cụ thể chưa được xác nhận: `review.md` ghi chưa chạy code mới trên DB cũ.
4. `db/e2e.db` được tạo lại mỗi lần chạy E2E từ `schema.sql`, không cần làm gì thêm.
5. Client bên ngoài repo (nếu có): nhìn đơn nửa ngày chỉ thấy `days = 0.5`, không phân biệt buổi (spec B6). [Inference] Client cũ bỏ qua trường `halfDayPeriod` mới; `review.md` không có client ngoài để kiểm.

## 3. Điều chưa kiểm và điều còn chờ khách xác nhận

### 3.1 Điều chưa kiểm (theo `review.md` mục 3.3 và `test-report.md`)

- **`npm run test:e2e` chưa chạy** (lệnh treo trong môi trường lần làm việc trước). Chưa biết E2E hiện có bị `App.jsx` và schema mới ảnh hưởng hay không.
- **Chưa có kiểm tay giao diện nào.** Các AC sau không có kiểm tự động và chưa có kết quả kiểm tay:
  - AC-01: ô "Loại nghỉ" chỉ có ba lựa chọn.
  - AC-07: cột "Loại nghỉ" cho cả nhân viên và quản lý.
  - AC-08: cột "Số ngày" hiển thị 0.5.
  - AC-09: đơn mẫu cũ hiển thị "Cả ngày" trên giao diện (API trả `null` đã có test).
  - Khoá ô "Đến ngày", hiển thị lỗi ở `role="alert"`, hiển thị số dư 9.5 trên giao diện.
- `App.jsx` chỉ qua `npm run lint`; chưa kiểm chứng giao diện chạy được.
- AC-15: đơn có sẵn buổi chiều đã duyệt chưa có test riêng.
- Chưa chạy Stryker.
- Đã có kết quả: `npm test` `Tests  39 passed (39)`, `npm run lint` không in lỗi (theo `test-report.md`). Đây là test API; không có test UI hay E2E cho nửa ngày.
- Có sẵn từ trước, không đổi: kiểm tra trùng ngày và số phép chạy ngoài giao dịch, hai request song song có thể cùng qua kiểm tra.

### 3.2 Điều còn chờ khách xác nhận (ASSUMPTION của người duyệt, khách chưa xác nhận; `review.md` mục 3.4)

- AC-04: nửa ngày mà ngày bắt đầu khác ngày kết thúc thì từ chối.
- AC-07: danh sách cho biết cả buổi, áp dụng cho cả hai vai; nhãn hiển thị cụ thể chưa quy định.
- AC-08: cột "Số ngày" hiển thị 0.5.
- AC-09: đơn cũ được coi là cả ngày.
- AC-10, AC-11: ngưỡng số phép 0,5.
- AC-15: hai đơn nửa ngày cùng buổi cùng ngày thì từ chối.
- AC-16: đơn nửa ngày trùng khoảng ngày của đơn nhiều ngày thì từ chối.
- Đơn cả ngày mới trùng đơn nửa ngày có sẵn thì từ chối (không có AC riêng).
- Chưa quyết: số lẻ hiển thị dấu phẩy (9,5) hay dấu chấm (9.5). Hiện hiển thị giá trị thô, dấu chấm.
