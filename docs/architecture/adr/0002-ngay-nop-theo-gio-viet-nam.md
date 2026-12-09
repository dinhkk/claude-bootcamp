# ADR-0002: Ngày nộp lấy từ đồng hồ server, theo giờ Việt Nam, đồng hồ thay được

Trạng thái: Đã chấp nhận (CR-02, Tech Lead duyệt 26/10/2026).

## Bối cảnh

Hạn nộp (BR-05) phụ thuộc "hôm nay". Khách trả lời: ngày nộp là ngày hệ thống nhận đơn, theo giờ Việt Nam; nhân viên không tự chọn (TL-06).

## Quyết định

- Ngày nộp lấy từ đồng hồ server lúc nhận request, đổi sang UTC+7 bằng `todayInVietnam(now)`, chỉ xét phần ngày.
- Đồng hồ truyền vào qua `createApp(db, { now })`; mặc định `now = () => new Date()`.

## Hệ quả

- Test đặt `now` cố định; test không được dùng ngày thật của máy.
- Cùng một body có thể được nhận hôm nay và bị từ chối ngày mai. Client không đoán trước kết quả nếu không biết hạn nộp.

Nguồn: `docs/changes/archive/CR-02/spec.md` phần B, mục B2.3, B1.2.
