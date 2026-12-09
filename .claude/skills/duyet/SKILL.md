---
name: duyet
description: Mở cổng duyệt của một yêu cầu thay đổi (mã CR hoặc T) trong docs/changes/<mã>/. Xác định cổng đang chờ, rà file bàn giao theo vai duyệt của bước đó, hỏi người duyệt, rồi ghi quyết định vào khối trạng thái của file và vào sổ docs/nhat-ky-duyet.md. Dùng khi một file bàn giao đã xong và cần người duyệt, hoặc khi cần biết một mã đang ở bước nào. Không tự duyệt thay người.
argument-hint: "[mã, ví dụ CR-03]"
---

# Cổng duyệt

Người duyệt là người dùng. Bạn rà và hỏi. Bạn KHÔNG ĐƯỢC tự quyết định `Duyệt` hay `Trả về`. Bạn KHÔNG ĐƯỢC sửa tay khối `Trạng thái / Người duyệt / Ngày duyệt` hay file `docs/nhat-ky-duyet.md`; chỉ script ghi hai nơi này.

Làm đúng 2 lượt. Không hỏi từng câu một. Gọi người dùng là "Anh/Chị".

## Lượt 1: rà và hỏi (một câu trả lời)

1. Chạy `node scripts/ghi-duyet.mjs xem $ARGUMENTS`. Nếu thư mục đang đứng không phải gốc repo, dùng đường dẫn đầy đủ tới script.
2. Nếu script in `DỪNG` hoặc `KẾT QUẢ`: báo lại đúng nội dung đó cho người dùng rồi dừng. Nếu script in dòng `HẾT HIỆU LỰC`: báo dòng đó ở đầu câu trả lời.
3. Nếu script in `CỔNG ĐANG CHỜ`: đọc file của cổng đó (với `spec.md`, chỉ rà phần ghi ở `phan`) và file đã duyệt của các bước trước. Nếu `lan_truoc` có nội dung, kiểm lý do trả về lần trước đã được sửa chưa.
4. Trả lời người dùng theo đúng khung này:

```
Cổng đang chờ: <mã>, bước <n> <tên bước>, <file, phần>. Vai duyệt: <vai_duyet>. Trạng thái: <trang_thai>.

Kết quả rà:
- Đạt: <tối đa 3 ý>
- Thiếu hoặc cần xem: <tối đa 3 ý, mỗi ý kèm bằng chứng>

Bằng chứng:
E1. <file:dòng hoặc mã AC, kèm 1 câu trích>
E2. ...

Câu hỏi (vai <vai_duyet>):
1. <câu hỏi> A) ... B) ... C) ...
2. ...

Anh/Chị trả lời một tin nhắn, ví dụ: `1B 2A, E2, Duyệt` hoặc `Trả về 2, thiếu nguồn`.
```

5. Lấy câu hỏi ở mục "Bộ câu hỏi theo vai". Thay chỗ chung bằng mã AC, tên file, số dòng của bài đang mở. Câu cuối luôn bắt người duyệt chọn một bằng chứng trong danh sách E.
6. Nếu `cong_sau_dang_duyet` không rỗng và cổng này đang `Hết hiệu lực` hoặc `Cần sửa`: thêm một dòng hỏi cổng sau nào cần mở lại, kèm lý do mỗi cổng.

## Lượt 2: ghi quyết định

1. Người dùng phải ghi rõ `Duyệt` hoặc `Trả về`. Nếu chưa rõ, hỏi lại đúng một câu.
2. `Trả về` phải có lý do. `Duyệt` phải có ít nhất một bằng chứng (số E, mã AC, `file:dòng` hoặc output lệnh). Thiếu thì hỏi lại đúng phần thiếu.
3. Ghi file `logs/duyet-input.json` bằng công cụ ghi file (không dùng lệnh shell để ghi):

```json
{
  "ma": "CR-03",
  "file": "spec.md",
  "phan": "A",
  "quyet_dinh": "Duyệt",
  "ly_do": "",
  "bang_chung": "E2: AC-06 <- intent C2 (spec.md:31)",
  "ket_luan_ra": "Đủ nguồn; 1 ngoại lệ đã có AC",
  "dau_noi_dung": "<chép nguyên dau_noi_dung của lượt 1>",
  "mo_lai": [{ "file": "spec.md", "phan": "B" }]
}
```

   - `phan` để chuỗi rỗng khi file không chia phần. `mo_lai` để mảng rỗng khi không mở lại cổng nào.
   - `bang_chung`: chép nội dung của mục E mà người dùng chọn, không chỉ ghi số E.
   - `ket_luan_ra`: kết luận rà của bạn ở lượt 1, một câu.
4. Chạy `node scripts/ghi-duyet.mjs ghi logs/duyet-input.json`.
5. Báo lại dòng `ĐÃ GHI` hoặc `DỪNG` của script. Nếu script báo nội dung đã đổi từ lúc xem: làm lại từ lượt 1.

## Bộ câu hỏi theo vai

Cổng nhẹ hỏi 2 câu. Cổng khó hỏi 3 đến 4 câu. Không đưa đáp án của bài vào câu hỏi.

### BA/BrSE: bước 1 `khach-hang/README.md`

1. Danh sách tài liệu trong README có đủ mọi file khách gửi không? A) Đủ B) Thiếu file, ghi tên
2. Chọn bằng chứng cho thấy nguyên văn của khách được giữ, không bị diễn giải lại.

### BA/BrSE: bước 2 `intent.md`

1. Mỗi chỗ thiếu, mơ hồ, mâu thuẫn đã thành một câu hỏi gửi khách chưa? A) Đủ B) Còn chỗ chưa hỏi
2. Câu trả lời nào trong file do khách xác nhận, câu nào còn là diễn giải của người viết? Chọn bằng chứng cho một câu đã có khách xác nhận.

### BA/BrSE, PM: bước 3 `spec.md` phần A

1. Mỗi User Story, quy tắc, AC có trỏ về ý của khách hoặc câu trả lời trong `intent.md` không? A) Đủ nguồn B) Có dòng ghi ASSUMPTION hoặc UNKNOWN kèm lý do C) Còn dòng tự suy
2. Ca biên và ngoại lệ (rỗng, đúng ngưỡng, sát ngưỡng, theo vai, theo trạng thái) có kết quả rõ chưa? A) Đủ ca nhận và ca từ chối B) Đã ghi câu hỏi gửi khách C) Còn sót
3. Phần A có lấn sang thiết kế (tên hàm, bảng dữ liệu, mã HTTP) không? A) Không B) Có, ghi dòng
4. Chọn bằng chứng: một AC phủ định hoặc ca biên dễ sai nhất, kèm nguồn của AC đó.

### Tech Lead: bước 4 `spec.md` phần B

1. Thay đổi có làm đổi API contract hiện có không? A) Không đổi B) Đổi, đã ghi ảnh hưởng tới client cũ C) Đổi, chưa ghi ảnh hưởng
2. Mỗi AC của phần A có chỗ trong thiết kế thực hiện không? A) Đủ B) Thiếu, ghi mã AC
3. Thiết kế có ghi cách kiểm quyền theo vai và cách giữ dữ liệu đúng khi lỗi giữa chừng không? A) Có cả hai B) Thiếu, ghi phần thiếu
4. Chọn bằng chứng: dòng API hoặc dòng thiết kế có rủi ro cao nhất.

### Developer (việc rủi ro cao: Tech Lead): bước 5 `plan.md`

1. Mỗi slice có phạm vi file, cách kiểm chứng và điều kiện dừng không? A) Đủ B) Thiếu, ghi slice
2. Chọn bằng chứng: slice có rủi ro cao nhất và lệnh kiểm của slice đó.

### Tester/QA: bước 6 `test-report.md`

1. Mỗi AC có test case và kết quả chạy thật không? A) Đủ B) Có AC chưa có test, đã ghi rõ C) Có AC thiếu mà chưa ghi
2. Nếu hành vi cần kiểm bị đảo ngược, test nào phải thất bại? A) Chỉ được test đó B) Chưa chỉ được
3. Output test trong file là output chạy thật hay lời mô tả? A) Output thật B) Lời mô tả
4. Chọn bằng chứng: một hàng AC → test case → kết quả.

### Code owner: bước 7 `review.md`

1. Các route ghi trong diff có giữ kiểm quyền theo vai, và có test cho ca bị từ chối không? A) Có B) Diff không chạm route ghi C) Thiếu
2. Có file test cũ nào bị sửa hoặc xoá không? A) Không B) Có, `review.md` ghi lý do và người duyệt C) Có, chưa ghi lý do
3. `review.md` có output chạy thật của test hoặc Quality Gate không? A) Có B) Chỉ có lời tự nhận
4. Chọn bằng chứng: `file:dòng` của thay đổi rủi ro cao nhất và test bảo vệ dòng đó.

### PM: bước 8 `release-note.md`

1. Phần đã giao và phần hoãn có khớp `spec.md` và `plan.md` không? A) Khớp B) Lệch, ghi chỗ lệch
2. Chọn bằng chứng: một dòng release note và AC tương ứng.
