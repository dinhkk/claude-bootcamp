---
name: ba-viet-spec-phan-a
description: Viết phần A của spec.md cho một yêu cầu thay đổi (CR) từ intent.md đã duyệt. Phần A gồm User Story, quy tắc nghiệp vụ, bảng quyết định kèm bảng giá trị biên, Acceptance Criteria dạng Given/When/Then và mục phân tích ảnh hưởng. Phần A không quá 120 dòng (không tính phân tích ảnh hưởng), tối đa 20 AC. Mỗi dòng trỏ về mã ý của khách hoặc mã câu trả lời của khách. Dùng sau khi intent.md có Trạng thái Đã duyệt. Không viết thiết kế hay API contract (đó là phần B).
argument-hint: "<mã CR, ví dụ CR-02>"
---

# Viết `spec.md` phần A

Mục đích: biến yêu cầu đã làm rõ thành đặc tả kiểm chứng được, đủ ngắn để người duyệt đọc hết. Mỗi dòng trỏ về nguồn của khách.

## Đầu vào

1. Mã CR.
2. `docs/changes/<mã>/intent.md`. File này PHẢI có `Trạng thái: Đã duyệt`. Không có thì dừng và báo người dùng đọc, duyệt `intent.md` trước.
3. `docs/changes/<mã>/khach-hang/`: `yeu-cau.md`, `phieu-tra-loi.md`.
4. Kết quả của Skill `ba-phan-tich-anh-huong` (bước 2 bên dưới).

## Giới hạn độ dài

| Phần | Giới hạn |
|---|---|
| Phần A, từ dòng đầu file tới trước mục "Phân tích ảnh hưởng" | KHÔNG QUÁ 120 dòng (tính cả dòng trống, dòng bảng, dòng sơ đồ) |
| Acceptance Criteria | TỐI ĐA 20 AC |
| Quy tắc nghiệp vụ | Gộp quy tắc cùng chủ đề; mỗi quy tắc có đúng 1 AC chính |
| Mục "Phân tích ảnh hưởng" | KHÔNG QUÁ 25 dòng |

- Giá trị biên (đúng ngưỡng, ngay dưới, ngay trên) ghi trong bảng "Giá trị biên" ở mục 3. KHÔNG ĐƯỢC tách mỗi giá trị biên thành một AC.
- Quy ước chung (ngày "hôm nay", nhân vật, số ngày phép) ghi một lần trước bảng AC. Ô Given chỉ ghi điều khác quy ước.
- Không viết bảng truy vết riêng. Cột "Nguồn" ở mỗi bảng đã là truy vết.
- Gợi ý ngân sách dòng: đầu file 7; User Story 6; quy tắc 17; bảng quyết định, bảng biên và sơ đồ 40; AC 24; ngoài phạm vi và điều chưa quyết 10; dòng trống và tiêu đề 16.

## Quy tắc nguồn

- Mỗi dòng của phần A ghi một nguồn: mã ý của khách (`CR02-04`) hoặc mã câu trả lời của khách (`TL-03`).
- Quy tắc đang chạy trong hệ thống mà khách yêu cầu giữ nguyên: ghi mã ý "giữ nguyên" của khách, kèm `file:dòng` từ phân tích ảnh hưởng.
- KHÔNG ĐƯỢC viết dòng không có nguồn. KHÔNG ĐƯỢC thêm quy tắc khách chưa nêu.
- Điều chưa có câu trả lời của khách: ghi vào mục "Điều chưa quyết" với nhãn UNKNOWN. KHÔNG ĐƯỢC viết AC cho điều đó.
- KHÔNG ĐƯỢC viết thiết kế, tên bảng, tên hàm, mã trạng thái HTTP. Đó là phần B.

## Các bước

1. Kiểm `intent.md` có `Trạng thái: Đã duyệt`.
2. Chạy Skill `ba-phan-tich-anh-huong` cho mã CR này, ở bản ngắn (không quá 25 dòng). Giữ kết quả để ghi vào mục 7.
3. Đọc lớp 3 của `intent.md` (đã xác nhận) và các ý của khách. Lập danh sách quy tắc, gộp quy tắc cùng chủ đề.
4. Viết User Story (3 đến 4 story): "Là <vai>, tôi muốn <việc>, để <lý do>." Vai lấy từ tài liệu của khách. Mỗi story một nguồn.
5. Viết quy tắc nghiệp vụ `BR-01`, `BR-02`, ...: mỗi quy tắc một câu, dùng PHẢI hoặc KHÔNG ĐƯỢC.
6. Lập bảng quyết định. Mỗi cột điều kiện có giá trị rõ (Có, Không, hoặc khoảng giá trị). Mỗi hàng là một tổ hợp điều kiện và một kết quả. Phủ đủ tổ hợp của các điều kiện chính, gồm vai của người nộp. Hàng chưa có quy tắc của khách thì ghi UNKNOWN.
7. Lập bảng "Giá trị biên": mỗi ngưỡng một hàng, gồm giá trị ngay dưới, đúng ngưỡng, ngay trên và kết quả của từng giá trị.
8. Nếu các kiểm tra có thứ tự và thứ tự ảnh hưởng kết quả, vẽ sơ đồ Mermaid (`flowchart TD`) cho thứ tự đó. Thứ tự khách chưa nêu thì ghi UNKNOWN.
9. Viết Acceptance Criteria `AC-01`, `AC-02`, ... (tối đa 20):
   - Given: dữ liệu và ngày cụ thể. Ghi thứ trong tuần cạnh mỗi ngày.
   - When: một hành động.
   - Then: kết quả kiểm được bằng quan sát (giá trị của trường, trạng thái đơn, số ngày phép còn lại, có hay không có thông báo).
   - Mỗi quy tắc `BR` có đúng 1 AC chính: chọn ca tiêu biểu. Chỉ thêm AC thứ hai cho ngoại lệ của khách (một AC chấp nhận, một AC từ chối) hoặc khi quy tắc chặn cần ca từ chối.
   - Nội dung chữ của thông báo lỗi: KHÔNG ĐƯỢC bịa. Ghi "thông báo nêu lý do bị từ chối"; chữ chính xác chốt ở phần B.
10. Viết mục "Ngoài phạm vi" theo tài liệu của khách (gạch đầu dòng ngắn).
11. Viết mục "Điều chưa quyết": liệt kê UNKNOWN còn lại. Phần A chỉ duyệt khi mục này rỗng hoặc chỉ có điều không chặn AC.
12. Viết mục "Phân tích ảnh hưởng": chép bản ngắn từ bước 2. Không quá 25 dòng.
13. Ghi `docs/changes/<mã>/spec.md` theo mẫu bên dưới. Nếu file đã có phần B, KHÔNG ĐƯỢC sửa phần B.
14. Đếm dòng. Đọc lại file bằng công cụ Read. Dòng của tiêu đề "Phân tích ảnh hưởng" trừ 1 là số dòng của phần A. Đếm AC. Phần A hơn 120 dòng, hoặc hơn 20 AC, hoặc phân tích ảnh hưởng hơn 25 dòng: gộp, rút, ghi lại. KHÔNG ĐƯỢC báo xong khi chưa đạt.

## Mẫu `spec.md` phần A

```
Trạng thái: Nháp
Người duyệt: BA/BrSE, PM (chưa duyệt)
Ngày duyệt: chưa có

# Spec <mã CR>: <tên CR>

## Phần A: yêu cầu nghiệp vụ

### 1. User Story
| Mã | Story | Nguồn |
### 2. Quy tắc nghiệp vụ
| Mã | Quy tắc | Nguồn |
### 3. Bảng quyết định
(bảng quyết định; bảng "Giá trị biên"; sơ đồ Mermaid khi cần)
### 4. Acceptance Criteria
(quy ước chung một lần)
| Mã | Given | When | Then | Nguồn |
### 5. Ngoài phạm vi
### 6. Điều chưa quyết
### 7. Phân tích ảnh hưởng
```

Khối 3 dòng đầu file là của phần A. Phần B (thiết kế, API contract) do Tech Lead viết ở một commit riêng, bên dưới phần A, bắt đầu bằng tiêu đề `## Phần B` và một khối 3 dòng riêng.

## Kiểm trước khi báo xong

1. Phần A không quá 120 dòng. Không quá 20 AC. Phân tích ảnh hưởng không quá 25 dòng.
2. Không dòng nào thiếu nguồn (`CR02-nn` hoặc `TL-nn`).
3. Mỗi quy tắc `BR` có 1 AC chính.
4. Mọi ngoại lệ của khách có một AC chấp nhận và một AC từ chối.
5. Mọi ngưỡng có hàng trong bảng "Giá trị biên".
6. Phần A không chứa thiết kế, tên hàm, tên bảng, mã HTTP.
7. Chưa chạy `git commit` khi người dùng chưa yêu cầu. Chưa đổi `Trạng thái` sang `Đã duyệt`.
8. Năm, ngày trong AC khớp với năm, ngày ghi ở quy tắc và giả định.
9. Mục "Phân tích ảnh hưởng" nêu đủ 4 hạng mục: `docs/`, API, test, code.
