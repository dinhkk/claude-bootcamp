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

## Cổng duyệt

Dùng từ Buổi 3. Khi một file bàn giao trong `docs/changes/<mã>/` đã xong, gõ trong Claude Code:

```
/duyet CR-02
```

Claude Code rà file theo vai duyệt của bước đó và hỏi Anh/Chị. Anh/Chị trả lời một tin nhắn, ví dụ `1B 2A, E2, Duyệt` hoặc `Trả về 2, thiếu nguồn`. Người duyệt là Anh/Chị; tên lấy từ `git config user.name`.

Quyết định được ghi vào khối `Trạng thái` ở đầu file và vào sổ `docs/nhat-ky-duyet.md`. Mở sổ để xem mỗi mã đang ở bước nào. Không sửa tay sổ và khối `Trạng thái`.
