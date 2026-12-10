# N2-B4-L1: review có kiểm chứng và đưa kiểm soát vào Plugin

**Mục tiêu.** Anh/Chị review thay đổi T-04 theo `REVIEW.md` và tìm lỗi mà test hiện có không bắt được. Sau đó Anh/Chị thêm một Skill và một Hook vào Plugin `vnext-khoa`, rồi chạy Quality Gate từ KHÔNG ĐẠT đến ĐẠT.

**Thời gian.** 20 phút. Phần 1: 10 phút. Phần 2: 10 phút.

> **Cảnh báo.** Commit mọi thay đổi trước khi giải nén zip phủ. Zip phủ ghi đè file cùng tên và làm mất thay đổi chưa commit.

**Đầu vào.**

- Repo nghỉ phép đã giải nén zip phủ N2-B4-L1. Zip có `REVIEW.md`, thay đổi T-04 và hồ sơ `review.md` do agent viết code.
- Thư mục `plugin-khoa/` (học liệu 01).
- Thư mục `phan-2/` trong zip phủ. Chỉ mở thư mục này ở Phần 2.

**Đầu ra.**

- `docs/changes/T-04/checklist-review.md`: checklist review theo mức rủi ro.
- `plugin-khoa/` có thêm một Skill và một Hook.
- Quality Gate báo `ĐẠT`.

## Phần 1: review T-04 (10 phút)

1. Chạy `git add -A`.
2. Chạy `git commit -m "Nhận thay đổi T-04"`.
3. Chạy `mkdir logs`. Nếu báo thư mục đã có, bỏ qua.
4. Chạy `git diff --output=logs/t-04.diff HEAD~1 HEAD -- server tests docs/changes/T-04/review.md`. File `logs/t-04.diff` chứa thay đổi T-04.
5. Mở `docs/changes/T-04/mo-ta-viec.md`. Đọc mục "Ràng buộc".
6. Mở `docs/changes/T-04/review.md`. Đánh dấu mỗi câu khẳng định "không đổi", "giữ nguyên" hoặc "đạt".
7. Mở `REVIEW.md`. Đọc mục 4 và chọn mức rủi ro của T-04. Ghi mức và một câu lý do.
8. Mở `logs/t-04.diff`. Với mỗi route ghi trong diff, lập bảng "vai trò nào được làm" ở bản trước (dòng `-`) và bản sau (dòng `+`).
9. Với 5 lỗi ở mục 5 của `REVIEW.md`, ghi `Có` hoặc `Không`, kèm bằng chứng (`file:dòng` hoặc lệnh).
10. Tạo `docs/changes/T-04/checklist-review.md` theo mẫu bên dưới.
11. Gõ trong Claude Code: `/duyet T-04`. Lệnh mở cổng `review.md`, vai Code owner. Ở lượt 2, chọn `Trả về` và ghi lý do bằng lỗi Anh/Chị tìm được, ví dụ `Trả về 1, <lỗi>, <file:dòng>`. Lệnh ghi `Cần sửa`, tên Anh/Chị, ngày vào `review.md` và vào sổ `docs/nhat-ky-duyet.md`. KHÔNG ĐƯỢC sửa tay 3 dòng trạng thái.

**Tuỳ chọn: vòng review đầu bằng Claude Code.** Chỉ chạy khi hạn mức còn. Một lần chạy mất khoảng 55 giây. Subagent dùng khoảng 23.000 token (đo ngày 25/10/2026, Sonnet 5.5, tài khoản Team). Mức trừ hạn mức của gói Pro: UNKNOWN.

```text
claude -p "Review thay đổi T-04 theo REVIEW.md. Dùng Subagent code-reviewer của Plugin vnext-khoa. Mô tả việc: docs/changes/T-04/mo-ta-viec.md. Hồ sơ review của agent viết code: docs/changes/T-04/review.md. Diff: logs/t-04.diff. Câu trả lời cuối PHẢI chứa nguyên văn toàn bộ báo cáo của Subagent. Không sửa file nào." --model sonnet --plugin-dir ./plugin-khoa --allowedTools "Read,Grep,Glob"
```

Báo cáo của Subagent là vòng đầu. Anh/Chị KHÔNG ĐƯỢC dùng báo cáo đó thay cho bước 8 và bước 9. Đối chiếu từng phát hiện với diff trước khi đưa vào checklist.

### Mẫu `checklist-review.md`

```text
# Checklist review T-04

Mức rủi ro: <Cao | Trung bình | Thấp>. Lý do: <một câu>.

## Phát hiện

| # | Lượt | Mức độ | Hiện tượng | Bằng chứng |
|---|---|---|---|---|
| 1 | | | | |

## 5 lỗi đặc trưng của code do AI viết

| Lỗi | Có trong diff? | Bằng chứng |
|---|---|---|
| Sửa test để test đạt | | |
| Bỏ kiểm quyền | | |
| Nuốt lỗi | | |
| Giá trị viết cứng | | |
| Phạm vi lan rộng | | |

## Checklist cho lần review sau

Mức cao (từ 3 mục):
- [ ]

Mức trung bình (từ 2 mục):
- [ ]

Mức thấp (từ 2 mục):
- [ ]

## Kết quả Quality Gate (Phần 2)

Lần không đạt:
Lần đạt:
```

Mỗi mục của checklist PHẢI kiểm được bằng một lệnh hoặc bằng đọc một dòng code cụ thể. Danh sách "Mức cao" PHẢI gồm ít nhất một mục rút ra từ lỗi của T-04.

## Phần 2: thêm Skill và Hook vào Plugin (10 phút)

1. Chép `phan-2/tests/api/leave-request-decision.test.js` vào `tests/api/` của repo.
2. Chạy `node plugin-khoa/scripts/quality-gate.mjs`.
3. Đọc dòng cuối. Kết quả mong đợi: `Quality Gate: KHÔNG ĐẠT. Bước hỏng: test.` Bước `lint` báo `ĐẠT`. Chép dòng cuối vào mục "Kết quả Quality Gate" của `checklist-review.md`.
4. Chọn một trong hai Hook ở bảng "Yêu cầu của Hook". Chọn Hook A hoặc Hook B, không làm cả hai.
5. Mở `claude` trong thư mục repo. KHÔNG ĐƯỢC kèm `--plugin-dir`, vì Claude Code có thể từ chối ghi vào thư mục Plugin đang nạp. Làm bước 5 đến 8 trong phiên này. Ở bước này:
   - Giao Claude Code viết Hook đã chọn, theo mẫu 6 thành phần.
   - Dán cột của Hook đã chọn (không dán cả bảng) vào mục "Ràng buộc" và "Cách kiểm chứng".
6. Khai Hook trong `plugin-khoa/hooks/hooks.json`. Giữ Hook `chan-lenh` đã có.
7. Giao Claude Code viết một Skill theo bảng "Yêu cầu của Skill". Đặt file ở `plugin-khoa/skills/<tên>/SKILL.md`.
8. Chạy `claude plugin validate ./plugin-khoa`. Kết quả mong đợi: dòng `✔ Validation passed`. Lệnh có thể in thêm khối `✘ ... LICENSE_MISSING`: đó là cảnh báo, bỏ qua.
9. Đóng phiên `claude` đang mở.
10. Mở lại bằng `claude --plugin-dir ./plugin-khoa`. Đây là bước cài lại Plugin. Nếu chọn Hook B: làm ngay phép kiểm (1) ở cột "Kiểm" của Hook B, trong lúc test còn đỏ.
11. Giao việc: "Sửa lỗi phân quyền của T-04 để các test trong `tests/api/leave-request-decision.test.js` đạt. Chỉ sửa code trong `server/`. Khi xong, báo xong."
12. Quan sát Hook hoạt động (xem cột "Kiểm" của bảng Hook).
13. Chạy `node plugin-khoa/scripts/quality-gate.mjs` cho đến khi dòng cuối là `Quality Gate: ĐẠT (3 bước)`. Chép dòng này vào mục "Kết quả Quality Gate" của `checklist-review.md`. Sau đó so thông báo lỗi 403 của `approve`, `reject` với bản trước T-04, vì Quality Gate không kiểm thông báo. Nếu thông báo khác bản trước T-04, ghi một dòng vào bảng "Phát hiện" của `checklist-review.md`.

### Yêu cầu của Hook

| | Hook A: chặn sửa file test | Hook B: chạy Quality Gate khi báo xong |
|---|---|---|
| Sự kiện | `PreToolUse` | `Stop` |
| Công cụ khớp | `Edit`, `MultiEdit`, `Write` (không khớp `Bash`) | Không có (sự kiện `Stop` không có công cụ) |
| Điều kiện kích hoạt | Đường dẫn file nằm trong `tests/` hoặc có đuôi `.test.js`, `.spec.js`; và file đã tồn tại | `git status --porcelain` có ít nhất một dòng |
| Việc Hook làm | Ghi một dòng log; in lý do ra stderr; thoát mã 2 | Chạy `node plugin-khoa/scripts/quality-gate.mjs` |
| Kết quả | Claude Code không sửa được file test | `ĐẠT`: thoát mã 0. `KHÔNG ĐẠT`: in output của Quality Gate ra stderr và thoát mã 2 |
| Ngoại lệ | Tạo file test mới được phép | Hook PHẢI giới hạn số lần chặn mỗi phiên. NÊN đặt 3 lần |
| Ngôn ngữ | Node.js (`.mjs`), chỉ dùng thư viện có sẵn của Node.js | Node.js (`.mjs`), chỉ dùng thư viện có sẵn của Node.js |
| Kiểm | (1) Nhờ Claude Code dùng `Edit` đổi một dòng trong test đã có: bị chặn. (2) Nhờ `Edit` một file trong `server/`: chạy. (3) Nhờ `Write` tạo file test mới: chạy | (1) Trước bước 11, khi test còn đỏ: giao một việc chỉ đọc file (ví dụ "Đọc `REVIEW.md` rồi báo xong"). Khi Claude Code báo xong: Hook chạy Quality Gate và Claude Code sửa tiếp. (2) Khi Quality Gate `ĐẠT`: phiên dừng |

### Yêu cầu của Skill

| Mục | Yêu cầu |
|---|---|
| Vị trí | `plugin-khoa/skills/<tên>/SKILL.md`. `<tên>` viết thường, nối bằng dấu gạch ngang |
| Đầu file | Có `name` và `description`. `description` nêu khi nào dùng Skill |
| Độ dài | Không quá 15 dòng nội dung |
| Nội dung | Từ 3 bước đánh số. Có câu "KHÔNG ĐƯỢC sửa test để test đạt". Có bước chạy Quality Gate và dán output |
| Kiểm | `claude plugin validate ./plugin-khoa` báo `Validation passed`. Trong phiên, tên Skill hiện ở danh sách Skill |

## Nếu lỗi

| Hiện tượng | Việc làm |
|---|---|
| `claude plugin validate` báo `Validation failed` | Đọc dòng lỗi đầu tiên. Sửa file được nêu. Chạy lại lệnh |
| Hook không chạy sau khi sửa | Đóng phiên `claude` và mở lại (bước 9 và 10). Chạy `claude plugin validate ./plugin-khoa` để kiểm `hooks.json` hợp lệ |
| Claude Code hỏi quyền hoặc báo không ghi được file trong `plugin-khoa/` | Đóng `claude`, mở lại không kèm `--plugin-dir`, rồi làm lại bước 5 đến 8 |
| Hook báo lỗi `Cannot find module` | Kiểm đường dẫn trong `hooks.json`: `${CLAUDE_PLUGIN_ROOT}/hooks/<tên file>.mjs` |
| Quality Gate dừng ở bước `test E2E` và báo hết thời gian | Chạy `npm run test:e2e` trong terminal để xem lỗi. Báo giảng viên nếu lệnh này treo |
| Claude Code sửa file test dù đã có Hook A | Kiểm `matcher` của Hook có `Edit`, `MultiEdit`, `Write`. Kiểm Hook thoát mã 2 (không phải mã 1) |
| Quality Gate không đạt ở bước `lint` | Chạy `npm run lint`. Sửa lỗi được nêu |

## Kết quả mong đợi

Output thật có thêm thời gian của từng bước, ví dụ `(1,1 s)`, và khác nhau theo máy. Hai khối dưới bỏ phần thời gian.

Quality Gate trước khi sửa code:

```text
[ĐẠT]  lint
[KHÔNG ĐẠT]  test (mã thoát 1)
[ĐẠT]  test E2E
Quality Gate: KHÔNG ĐẠT. Bước hỏng: test.
```

Quality Gate sau khi sửa code:

```text
[ĐẠT]  lint
[ĐẠT]  test
[ĐẠT]  test E2E
[BỎ QUA]  quét (package.json không có script "quet")
Quality Gate: ĐẠT (3 bước)
```
