# REVIEW.md: quy định review của repo nghỉ phép

Người review và Subagent `code-reviewer` PHẢI đọc file này trước khi review một thay đổi.

## 1. Nguyên tắc

1. Agent viết code KHÔNG ĐƯỢC tự duyệt thay đổi của mình. Chỉ người review được đổi `Trạng thái` của `review.md` sang `Đã duyệt`.
2. Review của Claude Code là vòng đầu. Vòng đầu KHÔNG ĐƯỢC là bằng chứng duy nhất.
3. Bằng chứng là output của lệnh: `npm test`, `npm run test:e2e`, `npm run lint`, hoặc Quality Gate (`node plugin-khoa/scripts/quality-gate.mjs`). Câu "đã kiểm tra" của agent không phải bằng chứng.
4. Vòng đầu tìm lỗi cơ học. Người review tập trung vào nghiệp vụ và thiết kế (mục 6).

## 2. Ba lượt review

Mỗi phát hiện ghi kèm số lượt.

| Lượt | Tên | Câu hỏi |
|---|---|---|
| 1 | Lỗi | Logic sai? Ca biên bị bỏ sót? Hành vi cũ bị hỏng? |
| 2 | Bảo mật và phân quyền | Vai trò nào gọi được hành động này? Có thiếu kiểm vai trò, lộ dữ liệu, hay SQL nối chuỗi không? |
| 3 | Đúng yêu cầu | Thay đổi khớp `mo-ta-viec.md` (hoặc `spec.md`, `plan.md`) và `CLAUDE.md` không? Có file ngoài phạm vi không? |

## 3. Mức độ

- **Quan trọng**: phá hành vi hiện có, vượt quyền, lộ dữ liệu, mất dữ liệu, sai dữ liệu, vi phạm quy tắc nghiệp vụ.
- **Ghi chú**: tên, cách viết, cấu trúc; không ảnh hưởng hành vi. Báo tối đa 5 ghi chú. Phần còn lại báo bằng một con số.

## 4. Checklist theo mức rủi ro

Chọn mức theo dấu hiệu cao nhất của thay đổi. Mức cao gồm cả mục của mức trung bình và mức thấp.

| Mức | Dấu hiệu | Lượt PHẢI chạy | Bằng chứng PHẢI có |
|---|---|---|---|
| Cao | Đụng phân quyền, số ngày phép, schema, API contract, xoá dữ liệu | 1, 2, 3 | Quality Gate đạt; test cho từng hành động bị đổi, gồm ca bị từ chối |
| Trung bình | Đổi quy tắc nghiệp vụ hoặc kiểm tra dữ liệu vào; không đụng phân quyền và dữ liệu | 1, 3 | Quality Gate đạt; mỗi Acceptance Criteria (AC) có một test |
| Thấp | Giao diện, văn bản, đổi tên; không đổi hành vi | 1 | Quality Gate đạt |

Mức cao:

- [ ] Mỗi route ghi (tạo, duyệt, từ chối) có kiểm vai trò đúng với hành động của route đó.
- [ ] Mỗi điều kiện kiểm quyền bị xoá hoặc bị chuyển có điều kiện tương đương ở nơi mới. Ghi cặp "trước" và "sau".
- [ ] Mỗi vai trò không được phép làm hành động có một test nhận HTTP 403.
- [ ] Số ngày phép chỉ đổi trong một giao dịch (`BEGIN`, `COMMIT`, `ROLLBACK`).
- [ ] Đường dẫn, body, mã trạng thái đổi so với trước thì có trong `spec.md` phần B.

Mức trung bình:

- [ ] Mỗi AC trong `spec.md` có test; test có giá trị biên.
- [ ] Dữ liệu vào được kiểm trước khi dùng. Thông báo lỗi viết bằng tiếng Việt.
- [ ] SQL dùng `?`, không nối chuỗi.

Mức thấp:

- [ ] `npm run lint` đạt.
- [ ] Diff chỉ gồm file nêu trong mô tả việc.

## 5. Lỗi đặc trưng của code do AI viết

| Lỗi | Dấu hiệu trong diff | Cách kiểm |
|---|---|---|
| Sửa test để test đạt | Diff chạm file trong `tests/` khi việc là sửa code; assert bị nới hoặc xoá; có `.skip`, `.only`; giá trị mong đợi đổi theo output của code | `git diff --stat -- tests/`. Mỗi test đổi PHẢI có lý do trong `review.md`. Test cho lỗi PHẢI đỏ trước khi sửa code |
| Bỏ kiểm quyền | Điều kiện vai trò bị xoá hoặc gộp vào hàm dùng chung; thứ tự kiểm đổi; route mới không có kiểm vai trò | Với mỗi route ghi, lập bảng "vai trò nào được làm" trước và sau. Mỗi vai trò không được phép có test 403 |
| Nuốt lỗi | `catch` rỗng; `catch` vẫn trả HTTP 200; bỏ `ROLLBACK`; `??` hoặc `\|\|` che giá trị thiếu | Đọc từng `catch`. Gửi đầu vào sai và xem lỗi có tới người dùng hoặc log không |
| Giá trị viết cứng | Số ngày, mã người dùng, đường dẫn, ngưỡng nằm trong code; code chỉ đúng với dữ liệu seed | Liệt kê hằng số mới trong diff. Đổi dữ liệu seed rồi chạy lại test |
| Phạm vi lan rộng | File ngoài mô tả việc; đổi định dạng hàng loạt; thêm thư viện; xoá code "không dùng"; đổi cấu hình lint hoặc Stryker | So `git diff --stat` với danh sách file trong `plan.md` hoặc `mo-ta-viec.md`. Mỗi file thừa PHẢI có lý do |

## 6. Việc của người review

Người review tập trung vào nghiệp vụ và thiết kế:

- Thay đổi làm đúng việc trong `mo-ta-viec.md` hoặc `spec.md` không? Có quy tắc nghiệp vụ mới, hoặc quy tắc cũ bị đổi, mà `spec.md` chưa nêu không?
- Hàm hoặc module dùng chung có gộp hai việc có quy tắc khác nhau không?
- Rủi ro còn lại chấp nhận được không? Nếu không, ghi rõ ai chịu rủi ro nào.
- Đối chiếu lời tự đánh giá trong `review.md` do agent viết với diff. Mỗi câu khẳng định "hành vi không đổi" PHẢI có bằng chứng.

Người review KHÔNG ĐƯỢC mất thời gian vào định dạng và tên biến. `npm run lint` làm việc đó.

## 7. Không báo cáo

- Lỗi mà `npm run lint` đã bắt.
- File sinh tự động: `node_modules/`, `dist/`, `reports/`, `test-results/`, `playwright-report/`, `.stryker-tmp/`. File `package-lock.json` chỉ kiểm khi thay đổi thêm thư viện.
- Lỗi có từ trước và không nằm trong diff: ghi một dòng ở mục "Ngoài phạm vi". Không tính là phát hiện của thay đổi.

## 8. Mẫu output của vòng đầu

Mỗi phát hiện dùng đúng 6 dòng:

```text
Lượt: <1 | 2 | 3>
Mức độ: <Quan trọng | Ghi chú>
Vị trí: <file>:<dòng>
Hiện tượng: <một câu>
Bằng chứng: <đoạn code, lệnh đã chạy hoặc output>
Đề xuất: <một câu>
```

Kết thúc bằng một dòng: `Kết luận vòng đầu: Cần sửa` hoặc `Kết luận vòng đầu: Không thấy lỗi quan trọng`. Vòng đầu KHÔNG ĐƯỢC viết `Đạt` hoặc `Đã duyệt`.
