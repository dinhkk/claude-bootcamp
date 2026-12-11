# Preflight — nghi-phep (2026-12-11)

## Answers (nguyên văn)
1. Phạm vi: Toàn bộ hệ thống
2. Build & test cục bộ: Được, CI dưới 5 phút
3. Hạ tầng build riêng: Không có
4. Lần thử trước: Chưa ai thử
5. Cấm đổi: Không có gì cấm

## Scope (Check 6)
Repo độc lập (git root = thư mục này, không có solution/monorepo phía trên). Không có phụ thuộc vào/ra ngoài.

## Kết quả
| Check | Trạng thái | Chi tiết |
|---|---|---|
| 1 Stack | ✅ | Node 22 (ESM), Express 5, SQLite (node:sqlite), React 19 + Vite, Vitest, Playwright, ESLint. ~1,600 dòng gồm test/script |
| 2 Công cụ | ⚠️ | `python3` 3.12 có. Thiếu `scc`, `cloc`, `lizard`: assess dùng `find`+`wc` và đếm từ khoá rẽ nhánh (thô hơn) |
| 3 Build | ✅ | `npm test`: 4 file, 16 test đạt. Không có CI file; build chuẩn là npm. Chưa chạy e2e/lint trong preflight |
| 4 Nguồn đầy đủ | ✅ | Có `db/schema.sql`, `db/seed.sql`, không có binary-only |
| 5 Ngữ cảnh | ⚠️ | Không có telemetry; git có 14 commit |
| 6 Phạm vi | ✅ | Repo độc lập |
| 7 Bảo vệ nguồn | ⚠️ | Chưa có `legacy/`; `.claude/settings.json` không có deny `Edit(legacy/**)` |

## Vấn đề cần xử lý: `legacy/`
Mã nằm ở gốc repo. Nối `legacy/` về chính gốc repo tạo vòng lặp (legacy/legacy/...) làm `find`/`scc` có thể chạy vô hạn, nên preflight KHÔNG tạo liên kết. Cách an toàn: chạy lại với `--source` trỏ tới một bản sao (ví dụ `git worktree`/clone vào thư mục khác).

Snippet deny (khi đã có legacy/):
{ "permissions": { "deny": ["Edit(/legacy/**)"] } }
Lưu ý: rule chỉ bao Claude file tools, không phải script tự mở file.

## Verdict
- assess, map, extract-rules: Ready-with-gaps (thiếu scc/lizard; và cần `legacy/`)
- brief: Ready sau khi có artifact khám phá
- transform, reimagine: Ready-with-gaps (chưa chọn đích để kiểm chứng toolchain)
- harden: Ready-with-gaps
- uplift: Ready-with-gaps (chưa có đích)
