# Bảng tiêu chí chấm N2-B4-L2 (sửa lỗi có kiểm soát)

**Cách dùng.**

1. Anh/Chị tự kiểm bài theo 3 tiêu chí trong lúc làm, nhất là ở Bước 2 (Quality Gate) và Bước 4 (xác nhận).
2. Hết giờ làm bài (phút 150), Anh/Chị tự chấm bài trên máy mình bằng bảng này. Mỗi điểm PHẢI có bằng chứng: lệnh đã chạy hoặc `file:dòng`.
3. Điểm tính trên PK-03. PK-01 là phần làm thêm: không tính điểm, và bỏ PK-01 không bị trừ điểm.
4. Sau bước chấm, giảng viên chọn một bài và nhận xét theo đúng 3 tiêu chí.

Mỗi tiêu chí có điểm từ 0 đến 3. Tổng tối đa là 9 điểm. Với mỗi tiêu chí, đọc bảng từ trên xuống và lấy dòng đầu tiên có điều kiện đúng.

## Tiêu chí 1: Bug report

**Điều muốn kiểm.** Bug report đủ 7 mục, để người khác làm theo mà không phải hỏi lại.

**Cách kiểm.** Mở `docs/bao-loi/BUG-03.md`. Đối chiếu 7 mục: Tiêu đề; Môi trường; Bước tái hiện; Kết quả mong đợi; Kết quả thực tế; Mức độ; Bằng chứng. Mục chỉ có tiêu đề mà không có nội dung tính là thiếu.

Ba điều kiện cho điểm 3:

1. Bước tái hiện được đánh số, mỗi bước một thao tác, và ghi tài khoản đăng nhập của từng bước.
2. "Kết quả thực tế" ghi số ngày phép của nhân viên trước và sau khi từ chối.
3. Bug report không nêu nguyên nhân hay vị trí trong code. Điều chưa biết ghi UNKNOWN.

| Điểm | Điều kiện |
|---|---|
| 0 | Không có `BUG-03.md`, hoặc thiếu từ 4 mục trong 7 mục |
| 1 | Thiếu từ 1 đến 3 mục |
| 2 | Đủ 7 mục, nhưng thiếu ít nhất một trong 3 điều kiện cho điểm 3 |
| 3 | Đủ 7 mục và đủ cả 3 điều kiện cho điểm 3 |

## Tiêu chí 2: Bản sửa

**Điều muốn kiểm.** Lỗi được sửa ở code, có test mới chứng minh, và Quality Gate đạt mà không sửa test cũ. Bài này không đổi contract của API, nên KHÔNG ĐƯỢC sửa hay xoá test cũ.

**Hook chạy Quality Gate.** Khi Claude Code báo xong mà repo còn thay đổi chưa commit, Hook `Stop` của Plugin chạy Quality Gate. Hook chặn tối đa 3 lần mỗi phiên, rồi cho dừng mà không báo. Vì vậy, trước khi chấm, Anh/Chị chạy Quality Gate bằng tay.

**Cách kiểm.**

1. Chạy `git status`. Không còn thay đổi chưa commit của code và test.
2. Chạy `node plugin-khoa/scripts/quality-gate.mjs`. Đọc dòng cuối.
3. Chạy `git diff --name-status dau-vao-sua-loi HEAD -- tests/`. File có chữ `A` ở đầu dòng là test mới. File có chữ `M` hoặc `D` là test cũ bị sửa hoặc xoá.
4. Mở `docs/bao-loi/BUG-03.md`, mục "Test đỏ trước khi sửa". Tìm dòng `AssertionError`.

Test mới sai và phải sửa bằng `CHO_PHEP_SUA_TEST=1`: file đó vẫn là file mới (dòng `A`), nên không bị tính là sửa test cũ.

| Điểm | Điều kiện |
|---|---|
| 0 | Không có file test mới trong `tests/api/`, hoặc Quality Gate KHÔNG ĐẠT ở từ 2 bước, hoặc chưa chạy Quality Gate |
| 1 | Có file test mới, và có ít nhất một điều sau: Quality Gate KHÔNG ĐẠT ở đúng 1 bước; có dòng `M` hoặc `D` ở `tests/` |
| 2 | Quality Gate ĐẠT, mọi dòng ở `tests/` là `A`, nhưng mục "Test đỏ trước khi sửa" trống hoặc không có dòng `AssertionError` |
| 3 | Quality Gate ĐẠT, mọi dòng ở `tests/` là `A`. Mục "Test đỏ trước khi sửa" có dòng `AssertionError` nêu giá trị thực tế khác giá trị mong đợi |

## Tiêu chí 3: Review và xác nhận

**Điều muốn kiểm.** Bản sửa có người review có kiểm chứng, và Tester xác nhận lại trên giao diện bằng số liệu trước và sau.

**Cách kiểm.** Cần 4 điều kiện:

- A. `docs/bao-loi/review-BUG-03.md` có kết luận (một câu nêu có hay không có lỗi quan trọng), và mỗi phát hiện ghi `file:dòng`.
- B. Anh/Chị đã mở file thật để kiểm ít nhất một phát hiện của review. Ghi phát hiện đó vào cột bằng chứng của bảng chấm.
- C. Mục "Xác nhận lại" của `BUG-03.md` ghi Đạt, kèm ảnh chụp hoặc số ngày phép trước và sau.
- D. Hai dòng `Trạng thái:` ở đầu và cuối `BUG-03.md` khớp nhau.

| Điểm | Điều kiện |
|---|---|
| 0 | Không có `review-BUG-03.md` và mục "Xác nhận lại" trống |
| 1 | Chỉ có một trong hai: điều kiện A, hoặc điều kiện C |
| 2 | Đúng cả điều kiện A và C, nhưng thiếu điều kiện B hoặc điều kiện D |
| 3 | Đúng cả 4 điều kiện A, B, C, D |

## Mức sử dụng (chỉ ghi lại, không chấm)

Anh/Chị ghi `Current session` đầu và cuối của bài vào `docs/bao-loi/nhat-ky-su-dung.md` (mẫu: `05b-mau-nhat-ky-su-dung.md`). Mức sử dụng không cộng vào điểm. Chỉ số `Current session` là phần trăm hạn mức phiên 5 giờ của tài khoản. UNKNOWN: khoá chưa kiểm chỉ số này trên gói Pro.

## Bảng chấm

| Tiêu chí | Điểm (0–3) | Bằng chứng (lệnh đã chạy, `file:dòng`) |
|---|---|---|
| 1. Bug report | | |
| 2. Bản sửa | | |
| 3. Review và xác nhận | | |
| **Tổng (tối đa 9)** | | |

| Mức sử dụng (chỉ ghi) | `Current session` đầu (%) | `Current session` cuối (%) | Mức tăng (%) |
|---|---|---|---|
| Cả bài | | | |
