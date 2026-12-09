---
name: ky-luat-test
description: Kỷ luật test khi sửa lỗi hoặc đổi code đã có test. Dùng khi nhận việc sửa lỗi, khi test đang đỏ, hoặc trước khi báo xong. Viết test đỏ trước; KHÔNG sửa test để test đạt.
---

# Kỷ luật test

Làm theo thứ tự khi sửa lỗi:

1. Viết test tái hiện lỗi trong một file test mới. Chạy test. Xác nhận test đỏ vì đúng lỗi cần sửa.
2. Báo cho người giao việc: tên test đỏ và lý do đỏ. Chờ người giao việc đồng ý nếu việc có rủi ro cao theo `REVIEW.md`.
3. Sửa code. KHÔNG ĐƯỢC sửa test để test đạt. KHÔNG ĐƯỢC thêm `.skip` hoặc `.only`. KHÔNG ĐƯỢC nới giá trị mong đợi.
4. Chạy `node ${CLAUDE_PLUGIN_ROOT}/scripts/quality-gate.mjs`. Dán output nguyên văn.
5. Nếu test sai thật sự, dừng và báo người giao việc: nêu test nào sai, sai ở đâu, và đề xuất sửa. Người giao việc quyết.

Skill chỉ nhắc agent làm đúng. Hook `chan-sua-test` chặn việc sửa file test trong phạm vi nó khai báo.
