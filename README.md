# Nghỉ phép: repo mẫu của khoá Claude Code (nhánh `dap-an-final`)

Hệ thống duyệt đơn nghỉ phép nội bộ. Nhân viên tạo đơn, quản lý duyệt hoặc từ chối.

Nhánh `dap-an-final` là kết quả cuối của cả 4 buổi khoá "Ứng dụng Claude Code trong quy trình dự án phần mềm": code, hồ sơ bàn giao, Skill, Subagent, Plugin có Hook, Quality Gate. Dữ liệu là giả lập (công ty ABC); file `.env` không có trong repo.

Repo có 2 nhánh:

| Nhánh | Nội dung | Lấy về |
|---|---|---|
| `hoc-vien-base` | Bản học viên nhận đầu Buổi 1: app nghỉ phép, test, chưa có code các lab | `git clone -b hoc-vien-base https://gitlab.com/dinhkk/claude-bootcamp.git` |
| `dap-an-final` | Kết quả cuối khoá, có đáp án mọi lab | `git clone -b dap-an-final https://gitlab.com/dinhkk/claude-bootcamp.git` |

Hai nhánh dựng riêng, không chung lịch sử Git. Clone mỗi nhánh vào một thư mục riêng.

## Có gì trong repo

| Thư mục, file | Nội dung |
|---|---|
| `docs/` | Tài liệu sống (`specs/`, `architecture/`) và hồ sơ thay đổi (`changes/`, `changes/archive/`). Bắt đầu đọc ở [docs/README.md](docs/README.md) |
| `CLAUDE.md`, `server/CLAUDE.md`, `client/CLAUDE.md` | Hướng dẫn cho Claude Code: chung cho repo, và riêng cho từng phần |
| `.claude/skills/` | 4 Skill: rà tài liệu khách hàng, phân tích ảnh hưởng, viết spec phần A, thiết kế test |
| `.claude/agents/` | 2 Subagent: `codebase-researcher`, `test-engineer` |
| `plugin-khoa/` | Plugin `vnext-khoa`: Subagent `code-reviewer`, Skill `ho-so-review`, `ky-luat-test`, 3 Hook (chặn lệnh nguy hiểm, chặn sửa test, chạy Quality Gate khi Claude Code dừng) |
| `REVIEW.md` | Tiêu chí review của code owner |
| `npm run mutation` | Chạy mutation testing (Stryker) cho `server/leave-rules.js`; báo cáo sinh ra ở `reports/mutation/`, Git bỏ qua thư mục này |

## Plugin và Hook

`.claude/settings.json` khai báo marketplace `vnext-noi-bo` (chính thư mục gốc repo) và bật Plugin `vnext-khoa`. Lần đầu mở repo bằng Claude Code, Claude Code hỏi Anh/Chị có tin thư mục này và có cài Plugin không.

Nếu Claude Code không hỏi, cài bằng tay trong Claude Code, chạy từ thư mục gốc repo:

```
/plugin marketplace add ./
/plugin install vnext-khoa@vnext-noi-bo
```

Hook `chay-quality-gate` chạy Quality Gate (`npm run lint`, `npm test`, `npm run test:e2e`) khi Claude Code sắp báo xong và repo có thay đổi chưa commit. Quality Gate không đạt thì Claude Code sửa tiếp, tối đa 3 lần mỗi phiên. Muốn tắt: đặt `"vnext-khoa@vnext-noi-bo": false` trong `.claude/settings.local.json`.

Lưu ý sau khi clone:

- `npm install` có thể đổi `package-lock.json`. Khi đó repo có thay đổi chưa commit, nên Hook chạy Quality Gate ở mọi lần Claude Code dừng, kể cả khi Anh/Chị chỉ hỏi đáp. Muốn tránh: chạy `git checkout package-lock.json` sau khi cài.
- Với `claude -p`, câu trả lời cuối có thể là phần Claude Code trả lời Hook, không phải kết quả việc Anh/Chị giao. Muốn xem đủ các lượt: thêm `--output-format stream-json --verbose`.
- Quality Gate chạy E2E ở cổng 3101 và 5174. Cổng đang bận thì E2E hỏng; tắt tiến trình giữ cổng rồi chạy lại.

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
