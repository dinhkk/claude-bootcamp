# <Tên dự án>

## Repo này làm gì

<1–2 câu về mục đích của hệ thống. Không liệt kê công nghệ: Claude Code đọc được từ file cấu hình gói.>

## Lệnh và output khi đạt

Mỗi lệnh thoát mã 0 khi đạt, mã khác 0 khi hỏng.

- `<lệnh test>`: <test gì>. Output khi đạt, ví dụ: `<dòng output mẫu>`.
- `<lệnh lint>`: <lint gì>. Output khi đạt: <mô tả>.
- `node plugin-khoa/scripts/quality-gate.mjs`: Quality Gate. Chạy lint, test, test E2E, và thêm bước quét khi `package.json` có script `quet`. Output khi đạt: dòng cuối `Quality Gate: ĐẠT (<số bước> bước)`.

## Quy ước khác mặc định

- <Quy ước khác thói quen chung>, vì <lý do>.
- Hỏi người giao việc trước khi thêm thư viện mới.

## Bẫy của repo

Chỉ ghi điều code không tự nói rõ. Khi Claude Code mắc cùng một lỗi lần thứ hai, ghi vào đây: lỗi và cách làm đúng.

- `docs/changes/<mã>/`: file bàn giao của từng yêu cầu thay đổi.
- `REVIEW.md`: quy định review. Đọc file này trước khi review.
- <Chỗ dễ hiểu nhầm hoặc phải sửa kèm>: <cách làm đúng>.

## Kiểm tra trước khi báo xong

Chạy `node plugin-khoa/scripts/quality-gate.mjs` trước khi báo xong, và dán output nguyên văn.

Quy tắc:

- Nếu test hỏng, sửa code. KHÔNG ĐƯỢC sửa test để test đạt.
- Việc sửa lỗi: viết test cho lỗi trước, chạy để thấy test đỏ, rồi mới sửa code.
- KHÔNG ĐƯỢC đổi `Trạng thái` của file bàn giao sang `Đã duyệt`. Chỉ người duyệt đổi.
- Nếu một lệnh không chạy được, nói rõ lệnh nào và vì sao.
