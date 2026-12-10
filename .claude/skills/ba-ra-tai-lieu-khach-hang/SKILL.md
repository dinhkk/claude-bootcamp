---
name: ba-ra-tai-lieu-khach-hang
description: Rà tài liệu khách hàng của một yêu cầu thay đổi (CR) trong docs/changes/<mã>/khach-hang/ rồi lập hoặc cập nhật intent.md. Tìm chỗ thiếu, chỗ mơ hồ, chỗ mâu thuẫn và ngoại lệ ở chú thích. Tách 3 lớp (nguyên văn, diễn giải, đã xác nhận). Mỗi điều chưa biết thành một câu hỏi gửi khách. Dùng khi nhận tài liệu CR mới hoặc khi có phiếu trả lời của khách cần đưa vào intent.md. Không trả lời thay khách.
argument-hint: "<mã CR, ví dụ CR-02>"
---

# Rà tài liệu khách hàng

Mục đích: biến tài liệu của khách thành `intent.md`. File này tách rõ điều khách đã viết, điều BA hiểu và điều khách đã xác nhận. Mọi điều chưa biết thành câu hỏi gửi khách.

## Đầu vào

1. Mã CR (ví dụ `CR-02`). Người dùng không nêu mã thì hỏi người dùng.
2. `docs/changes/<mã>/khach-hang/README.md`. File này PHẢI có dòng `Trạng thái: Đã duyệt`. Không có dòng đó thì dừng và báo người dùng.
3. Mọi file còn lại trong `khach-hang/`: `yeu-cau.md`, và `phieu-tra-loi.md` nếu có.

Skill này KHÔNG ĐƯỢC đọc mã nguồn. Đối chiếu với hệ thống là việc của Skill `ba-phan-tich-anh-huong`.

## Chọn chế độ

| Điều kiện | Chế độ |
|---|---|
| Chưa có `intent.md` | A: rà tài liệu và tạo `intent.md` |
| Đã có `intent.md` và có `khach-hang/phieu-tra-loi.md` | B: cập nhật `intent.md` theo phiếu |
| Đã có `intent.md`, chưa có phiếu | Dừng. Báo người dùng: chưa có gì để cập nhật |

## 3 lớp

| Lớp | Nội dung | Quy tắc |
|---|---|---|
| 1. Nguyên văn | Trích từ tài liệu của khách, kèm mã ý | KHÔNG ĐƯỢC sửa chữ. Mỗi ý một dòng |
| 2. Diễn giải | Điều BA hiểu | Mỗi dòng ghi mã ý nguồn và một nhãn: FACT, INFERENCE, ASSUMPTION hoặc UNKNOWN |
| 3. Đã xác nhận | Điều khách đã trả lời | Chỉ ghi từ phiếu trả lời, kèm mã câu trả lời. Chưa có phiếu thì lớp này rỗng |

- Một nội dung chỉ sang lớp 3 khi khách đã trả lời.
- KHÔNG ĐƯỢC chọn giá trị thay khách. Ví dụ: tài liệu không nêu múi giờ thì ghi UNKNOWN và hỏi, không tự chọn một múi giờ.
- KHÔNG ĐƯỢC dùng nhãn FACT cho điều tài liệu không viết.

## Chế độ A: các bước

1. Đọc `README.md` và kiểm trạng thái.
2. Đọc `yeu-cau.md` từ dòng đầu tới dòng cuối. Đọc cả mục Ngoài phạm vi và mục Chú thích. Đếm số ý có mã.
3. Lập lớp 1: mỗi ý có mã là một dòng, chép nguyên văn. Ý của khách ở dạng bảng thì giữ nguyên bảng ở lớp 1; KHÔNG ĐƯỢC ghép bảng thành một câu.
4. Lập lớp 2: mỗi ý một hoặc nhiều dòng diễn giải. Gắn nhãn.
5. Tìm điểm cần hỏi. Kiểm từng ý theo 5 loại:

   | Loại | Dấu hiệu |
   |---|---|
   | Thiếu | Quy tắc chưa nêu giá trị, điều kiện hoặc trường hợp biên. Ví dụ: đầu vào rỗng, đầu vào ở đúng ngưỡng, đầu vào nằm ngoài danh sách |
   | Mơ hồ | Một câu đọc được theo 2 nghĩa. Từ chỉ khoảng, thứ tự hoặc giới hạn mà chưa nói cách đếm. Quy tắc mới chạm quy tắc khác trong cùng tài liệu mà chưa nói kết quả khi hai quy tắc cùng áp dụng |
   | Mâu thuẫn | Hai ý cho 2 kết quả khác nhau với cùng một trường hợp |
   | Ngoại lệ | Câu có "trừ", "riêng", "không áp dụng cho"; hoặc ý nằm ở chú thích, ghi chú cuối tài liệu và đổi một quy tắc ở trên |
   | Phạm vi | Việc liên quan mà tài liệu không nói là trong hay ngoài phạm vi |

6. Kiểm chéo. Lập danh sách khái niệm mà tài liệu đã định nghĩa hoặc loại trừ (một loại ngày, một loại người dùng, một trạng thái). Với mỗi quy tắc đếm hoặc giới hạn, và mỗi khái niệm trong danh sách, hỏi 3 điều:
   - Khái niệm đó nằm giữa phạm vi được đếm thì tính thế nào?
   - Khái niệm đó nằm ở đầu hoặc cuối phạm vi thì tính thế nào?
   - Khái niệm đó có làm phạm vi đứt đoạn không?

   Một ví dụ của khách chỉ trả lời cho đúng trường hợp trong ví dụ. Khái niệm khác chưa có trong ví dụ vẫn chưa được trả lời: thành câu hỏi, không suy từ ví dụ.
7. Với mỗi ngoại lệ, lập một dòng ở lớp 2. Ghi 3 điều: quy tắc bị đổi, nhóm được miễn, phạm vi miễn. Phạm vi miễn chưa rõ thì ghi UNKNOWN và hỏi khách.
8. Đọc lại các dòng cuối tài liệu một lần nữa. Ngoại lệ hay nằm ở đó.
9. Hỏi ngược theo vòng. Với mỗi ý, tự trả lời 2 câu: "Điều gì đã chắc?" và "Điều gì đang đoán?". Mỗi điều đang đoán thành một câu hỏi.
   - Vòng 1: các câu hỏi không phụ thuộc câu trả lời nào khác.
   - Vòng 2: câu hỏi mới nảy sinh khi mỗi câu ở vòng 1 có từng đáp án khả dĩ.
   - Dừng khi một vòng không sinh câu mới. Tối đa 3 vòng.
   - Dòng INFERENCE hoặc ASSUMPTION ở lớp 2 mà làm đổi kết quả chấp nhận hoặc từ chối của một trường hợp cũng thành câu hỏi. KHÔNG ĐƯỢC để nó thành diễn giải im lặng.
10. Viết câu hỏi gửi khách:
    - Mỗi câu một ý. Khách trả lời được bằng một giá trị hoặc bằng việc chọn một phương án.
    - Có thể nêu phương án để khách chọn. KHÔNG ĐƯỢC đánh dấu phương án nào là mặc định.
    - KHÔNG ĐƯỢC hỏi điều tài liệu đã nêu rõ.
    - Gộp các câu cùng chủ đề.
    - Mỗi câu ghi: loại, mã ý nguồn, hệ quả nếu đoán sai, và có chặn bước viết `spec.md` hay không.
11. Ghi `docs/changes/<mã>/intent.md` theo mẫu bên dưới.
12. Báo người dùng trong chat: số ý, số câu hỏi, các câu hỏi chặn `spec.md`, các ngoại lệ đã tìm thấy.

## Chế độ B: các bước

1. Đọc `khach-hang/phieu-tra-loi.md`. Mỗi câu trả lời có mã (ví dụ `TL-01`).
2. Với mỗi câu hỏi ở mục 3 của `intent.md`, tìm câu trả lời tương ứng.
   - Có câu trả lời: ghi mã `TL` vào cột "Trả lời của khách". Chép nội dung sang lớp 3. Sửa dòng lớp 2 liên quan: UNKNOWN thành FACT, và sửa diễn giải nếu khác.
   - Chưa có: ghi "Chưa trả lời". Dòng lớp 2 giữ UNKNOWN.
3. Câu trả lời không khớp câu hỏi nào: ghi vào lớp 3 mục "Khách nêu thêm", kèm mã `TL`.
4. Câu trả lời làm nảy sinh câu hỏi mới: thêm câu hỏi mới ở mục 3.
5. Câu trả lời mâu thuẫn với tài liệu gốc: ghi mâu thuẫn và hỏi lại khách. KHÔNG ĐƯỢC chọn bên nào.
6. Cập nhật mục 5 "Điều còn chặn bước sau".
7. Giữ `Trạng thái: Nháp`. BA đọc rồi đổi sang `Đã duyệt`; Skill KHÔNG ĐƯỢC tự đổi.

## Mẫu `intent.md`

```
Trạng thái: Nháp
Người duyệt: BA/BrSE (chưa duyệt)
Ngày duyệt: chưa có

# Intent <mã CR>: <tên CR>

Nguồn: `khach-hang/yeu-cau.md` (<n> ý có mã). Phiếu trả lời: có | chưa có.

## 1. Lớp 1: nguyên văn của khách
| Mã ý | Nguyên văn |

## 2. Lớp 2: diễn giải của BA
| Mã | Diễn giải | Nguồn | Nhãn |
(mã D-01, D-02, ...)

## 3. Câu hỏi gửi khách
| Mã | Loại | Câu hỏi | Nguồn | Hệ quả nếu đoán sai | Chặn spec | Trả lời của khách |
(mã Q-01, Q-02, ...)

## 4. Lớp 3: đã xác nhận
| Mã | Nội dung khách xác nhận | Nguồn | Trả lời cho |
(mã XN-01, ...; chưa có phiếu thì ghi "Chưa có")

## 5. Điều còn chặn bước sau
```

## Kiểm trước khi báo xong

1. Mọi ý có mã trong tài liệu của khách có mặt ở lớp 1.
2. Không dòng lớp 3 nào thiếu mã câu trả lời.
3. Mọi dòng lớp 2 có nhãn và nguồn.
4. Mọi ngoại lệ và mọi chú thích của khách có dòng riêng ở lớp 2.
5. Mọi dòng UNKNOWN, và mọi dòng INFERENCE hoặc ASSUMPTION làm đổi kết quả, có một câu hỏi tương ứng.
6. Mọi quy tắc đếm hoặc giới hạn đã qua bước kiểm chéo.
7. Chưa chạy `git commit` khi người dùng chưa yêu cầu.
