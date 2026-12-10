---
name: init-claude-camp
description: Dựng project base của khoá Claude Code trong một lệnh cho repo nghi-phep. Tạo CLAUDE.md 5 mục, .claude/settings.json (cho phép lệnh test, chặn đọc .env, Hook chặn rm -rf và git push), docs/changes/, bảng quy trình 8 bước và việc giả T-00 để thử /duyet; chạy test, lint; commit. Chỉ chạy khi người dùng gõ /init-claude-camp.
disable-model-invocation: true
---

# Dựng project base của khoá

Gọi người dùng là "Anh/Chị". Làm đúng 5 bước, theo thứ tự. Không sửa file nào ngoài các file script tạo ra.

1. Chạy `node .claude/skills/init-claude-camp/init.mjs`. Nếu script in `DỪNG`: báo nguyên văn rồi dừng.
2. Chạy `npm test`, rồi `npm run lint`. Ghi lại dòng tổng kết của mỗi lệnh.
3. Commit: `git add -A`, rồi `git commit -m "init claude camp: project base"`. Nếu git báo thiếu `user.name` hoặc `user.email`: dừng, nhắc Anh/Chị đặt bằng `git config user.name "<Họ tên>"` và `git config user.email "<email>"`, rồi gõ lại `/init-claude-camp`.
4. Báo kết quả theo đúng khung sau:

```
Đã dựng project base:
- CLAUDE.md: 5 mục (Repo này làm gì; Lệnh và output khi đạt; Quy ước khác mặc định; Bẫy của repo; Kiểm tra trước khi báo xong)
- .claude/settings.json: cho phép npm test, npm run test:e2e, npm run lint; chặn đọc .env
- .claude/hooks/chan-lenh.mjs: Hook chặn lệnh rm -rf và git push, ghi vào logs/chan-lenh.log
- docs/changes/: nơi để file bàn giao của từng việc
- docs/quy-trinh-8-buoc.md: bảng quy trình 8 bước (ví dụ cho dự án mẫu)
- docs/changes/T-00/plan.md: việc giả để thử /duyet
npm test: <dòng tổng kết>
npm run lint: <đạt hoặc lỗi>
Commit: <mã commit> init claude camp: project base
```

5. Kết thúc bằng đúng 2 dòng:

```
Bước tiếp theo: gõ /exit, rồi gõ claude để mở phiên mới. Phiên mới mới nạp .claude/settings.json.
Sau đó làm kịch bản kiểm sẵn sàng ở file các bước thực hành (N1-B1-L2).
```
