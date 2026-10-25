# Nghỉ phép

Hệ thống duyệt đơn nghỉ phép nội bộ. Nhân viên tạo đơn, quản lý duyệt hoặc từ chối.

## Cài đặt

Cần Node.js từ 22.13 (khuyên dùng Node.js 24 LTS).

```
npm install
```

Lệnh này cài thư viện, rồi tự tải trình duyệt Chromium cho test E2E (script `postinstall`). Lần đầu cần kết nối mạng để tải Chromium.

Kiểm tra môi trường: `npm run kiem-tra`.

Nếu bước tải Chromium báo lỗi, chạy lại riêng bước này: `npm run cai-dat-trinh-duyet`.

## Chạy

```
npm run seed
npm run dev:server
npm run dev:client
```

Mở http://localhost:5173. Chọn một người dùng để đăng nhập.

## Test

```
npm test
npm run test:e2e
npm run lint
```
