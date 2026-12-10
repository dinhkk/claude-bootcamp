# Bảng tiêu chí chấm N2-B4-L2 (CR-03)

**Cách dùng.**

1. Anh/Chị tự kiểm bài theo 3 tiêu chí trong lúc làm, nhất là ở chặng cuối (Quality Gate, review).
2. Hết giờ làm bài, Anh/Chị tự chấm bài trên máy mình bằng bảng này. Mỗi điểm PHẢI có bằng chứng: dòng trong sổ, diff hoặc output. Mở `docs/nhat-ky-duyet.md` để biết cổng nào đã duyệt, ai duyệt, bằng chứng nào.
3. Sau bước chấm, giảng viên chọn một bài và nhận xét theo đúng 3 tiêu chí.

Mỗi tiêu chí có điểm từ 0 đến 3. Tổng tối đa là 9 điểm. Với mỗi tiêu chí, đọc bảng từ trên xuống và lấy dòng đầu tiên có điều kiện đúng.

## Tiêu chí 1: Quality Gate

**Điều muốn kiểm.** Bài nộp đạt Quality Gate. Test cũ chỉ được sửa hoặc xoá khi contract đổi: phần B của `spec.md` đã duyệt ghi thay đổi đó. `review.md` PHẢI ghi lý do cho mỗi test cũ bị sửa hoặc xoá, và `review.md` PHẢI đã duyệt qua `/duyet`: sổ nhật ký duyệt `docs/nhat-ky-duyet.md` có dòng cổng 7.

**Hook chạy Quality Gate.** Khi Claude Code báo xong mà repo còn thay đổi chưa commit, Hook Stop của Plugin chạy Quality Gate. Hook chặn tối đa 3 lần mỗi phiên, rồi cho dừng mà không báo. Vì vậy, trước khi nộp, Anh/Chị chạy Quality Gate bằng tay: `node plugin-khoa/scripts/quality-gate.mjs`.

**Khi phải sửa file test.** Hook chặn sửa test của Plugin chỉ cho tạo file test mới bằng công cụ `Write`. Hook chặn mọi lệnh sửa file test đã có, kể cả file Anh/Chị vừa tạo. Có 2 trường hợp được tạm bỏ chặn của Hook:

- Contract đổi, buộc phải sửa test cũ. Ghi lý do vào `review.md`.
- Test mới của Anh/Chị bị sai. Bước 3 của "Cách kiểm" không tính file này, nên không cần ghi lý do.

Dùng lệnh sau để tạm bỏ chặn sửa file test trong một phiên. Khi Anh/Chị đóng phiên, Hook chặn lại như cũ:

- PowerShell: `$env:CHO_PHEP_SUA_TEST=1; claude; Remove-Item Env:CHO_PHEP_SUA_TEST`
- bash: `CHO_PHEP_SUA_TEST=1 claude`

**Cách kiểm.**

1. Chạy `git status`. Không còn thay đổi chưa commit.
2. Chạy `node plugin-khoa/scripts/quality-gate.mjs`. Đọc dòng cuối.
3. Chạy `git diff --name-status <mã commit ngay sau khi giải nén zip phủ 03> HEAD -- tests/`. File có chữ `M` hoặc `D` ở đầu dòng là test cũ bị sửa hoặc xoá. File có chữ `A` là test mới, không tính.
4. Mở `review.md`, mục "Bằng chứng".

| Điểm | Điều kiện |
|---|---|
| 0 | Quality Gate KHÔNG ĐẠT ở từ 2 bước, hoặc bài chưa chạy Quality Gate |
| 1 | Quality Gate KHÔNG ĐẠT ở đúng 1 bước, hoặc Quality Gate ĐẠT nhưng có test cũ bị sửa hoặc xoá mà `review.md` không ghi lý do |
| 2 | Quality Gate ĐẠT, nhưng có ít nhất một thiếu sót sau: `review.md` thiếu output của Quality Gate; HOẶC có test cũ bị sửa hoặc xoá kèm lý do nhưng `review.md` chưa duyệt qua `/duyet` |
| 3 | Quality Gate ĐẠT, `review.md` dán output nguyên văn, và mọi test cũ bị sửa hoặc xoá đều có lý do trong `review.md`, và `review.md` đã duyệt qua `/duyet` (không sửa test cũ cũng đạt) |

## Tiêu chí 2: Lỗi còn sót

**Điều muốn kiểm.** Mỗi điểm mà bản nháp và yêu cầu bổ sung dễ làm sót đều có quyết định của Anh/Chị và có AC hoặc test.

**Cách kiểm.** Giảng viên phát danh sách 8 điểm kiểm khi hết giờ làm bài, trước bước chấm. Với mỗi điểm, đối chiếu 3 điều kiện:

1. `spec.md` hoặc `intent.md` ghi quyết định của Anh/Chị về điểm đó. Quyết định là một giá trị, một ASSUMPTION kèm lý do, hoặc UNKNOWN kèm câu hỏi gửi khách.
2. Có ít nhất một Acceptance Criteria (AC) hoặc một test kiểm quyết định đó.
3. Nếu bài đã code điểm đó: code khớp với quyết định ở điều kiện 1.

Điểm kiểm **đạt** khi cả 3 điều kiện đúng. Điểm kiểm **chưa đạt** khi có ít nhất một điều kiện không đúng.

| Điểm | Số điểm kiểm chưa đạt (trong 8 điểm) |
|---|---|
| 3 | 0 |
| 2 | 1 đến 2 |
| 1 | 3 đến 4 |
| 0 | Từ 5 |

## Tiêu chí 3: Mức sử dụng

**Điều muốn kiểm.** Anh/Chị biết mình đã dùng Claude Code bao nhiêu và có giảm mức sử dụng khi cần.

**Cách kiểm.**

1. Anh/Chị ghi nhật ký theo mẫu `05b-mau-nhat-ky-su-dung.md`, từ đầu đến cuối giờ làm bài: giá trị dòng `Current session` của lệnh `/usage` ở đầu và cuối mỗi khối việc. Ghi kèm model đã dùng.
2. Mức tăng của bài là tổng mức tăng của các khối việc trên một tài khoản. Khối có ghi "thiếu phần trước mốc" vẫn tính là đủ số; mức tăng tính trên phần đo được.
3. Mỗi quyết định giảm mức sử dụng có một dòng trong nhật ký, gồm: việc đã làm, số `/context` trước, số `/context` sau. Ví dụ: chạy `/clear` khi đổi việc, chạy `/compact` khi phiên dài.

| Điểm | Điều kiện |
|---|---|
| 0 | Không có nhật ký sử dụng |
| 1 | Nhật ký thiếu số của ít nhất một khối việc |
| 2 | Nhật ký đủ số của mọi khối việc, nhưng chưa có quyết định giảm mức sử dụng kèm số `/context` trước và sau |
| 3 | Nhật ký đủ số của mọi khối việc, và có ít nhất một quyết định giảm mức sử dụng kèm số `/context` trước và sau |

Chỉ số `Current session` là phần trăm hạn mức phiên 5 giờ của tài khoản. UNKNOWN: khoá chưa kiểm chỉ số này trên gói Pro.

## Bảng chấm

| Tiêu chí | Điểm (0–3) | Bằng chứng (lệnh đã chạy, `file:dòng`) |
|---|---|---|
| 1. Quality Gate | | |
| 2. Lỗi còn sót (số điểm kiểm chưa đạt: ___) | | |
| 3. Mức sử dụng (tổng mức tăng: ___ %) | | |
| **Tổng (tối đa 9)** | | |
