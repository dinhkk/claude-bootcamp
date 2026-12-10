---
name: ho-so-review
description: Viết hoặc cập nhật hồ sơ review (review.md) cho một thay đổi. Dùng khi Developer xong thay đổi và cần mô tả thay đổi, phạm vi ảnh hưởng, bằng chứng. Không dùng để duyệt.
---

# Hồ sơ review

Ghi `docs/changes/<mã>/review.md` theo các bước sau.

1. Đặt 3 dòng đầu: `Trạng thái: Nháp`, `Người duyệt: (chưa có)`, `Ngày duyệt: (chưa có)`. KHÔNG ĐƯỢC đổi sang `Đã duyệt`. Chỉ người review đổi.
2. Viết mục "Mô tả thay đổi": mỗi thay đổi một dòng, nêu tên file hoặc tên hàm.
3. Viết mục "Phạm vi ảnh hưởng": liệt kê mọi hành vi bị đụng, kể cả hành vi bị đụng gián tiếp.
   - Mỗi câu "không đổi" PHẢI có bằng chứng: lệnh đã chạy hoặc dòng code.
   - Chưa có bằng chứng thì ghi "chưa kiểm".
4. Viết mục "Bằng chứng": chạy `node ${CLAUDE_PLUGIN_ROOT}/scripts/quality-gate.mjs` rồi dán output nguyên văn.
5. Viết mục "Việc người review cần quyết": các điểm về nghiệp vụ và thiết kế mà bạn không tự quyết được.
6. KHÔNG ĐƯỢC viết mục tự đánh giá kiểu "Kết luận: Đạt". Người review đọc `REVIEW.md` rồi tự kết luận.

Ví dụ phần "Phạm vi ảnh hưởng" đúng:

```text
- Route `approve`: trước đổi, `role !== 'manager'` trả 403. Sau đổi, điều kiện nằm trong `canAccessRequest`. Chưa kiểm: nhân viên gọi `approve` trên đơn của mình.
```
