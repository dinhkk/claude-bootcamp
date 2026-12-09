# ADR-0001: Quy tắc nghỉ phép nằm trong một file hàm thuần

Trạng thái: Đã chấp nhận (CR-02, Tech Lead duyệt 26/10/2026).

## Bối cảnh

CR-02 thêm 3 quy tắc: đếm ngày làm việc, giới hạn 5 ngày, hạn nộp 3 ngày làm việc. Trước CR-02, hàm đếm ngày nằm trong route, và `stryker.config.json` ghim số dòng của hàm này.

## Quyết định

Mọi hàm quy tắc nằm trong `server/leave-rules.js`. File không đọc DB, không dùng Express, không gọi `new Date()`; ngày và giờ đến qua tham số. Route giữ việc đọc DB và ánh xạ lý do sang mã HTTP.

## Hệ quả

- Test đơn vị kiểm quy tắc mà không cần DB.
- Stryker trỏ `mutate` vào cả file, không ghim số dòng.
- Thêm quy tắc mới: thêm hàm vào file này, không viết quy tắc trong route.

Nguồn: `docs/changes/archive/CR-02/spec.md` phần B, mục B2.2.
