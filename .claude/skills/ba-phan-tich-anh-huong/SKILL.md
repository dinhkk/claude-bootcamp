---
name: ba-phan-tich-anh-huong
description: Phân tích ảnh hưởng của một yêu cầu thay đổi (CR) lên hệ thống hiện có. Đối chiếu yêu cầu với tài liệu, API, test và code; trích quy tắc nghiệp vụ đang nằm trong code; lập bảng ảnh hưởng có file:dòng. Dùng trước khi viết spec.md phần A, hoặc khi cần biết một yêu cầu chạm vào đâu. Chỉ đọc, không sửa file, không đề xuất thiết kế chi tiết.
argument-hint: "<mã CR, ví dụ CR-02>"
---

# Phân tích ảnh hưởng

Mục đích: cho BA và Tech Lead biết yêu cầu chạm vào đâu trong hệ thống, và hệ thống đang làm gì với các quy tắc liên quan.

## Giới hạn

- Skill này chỉ đọc. KHÔNG ĐƯỢC sửa file, KHÔNG ĐƯỢC viết code, KHÔNG ĐƯỢC đề xuất thiết kế chi tiết. Thiết kế là phần B của `spec.md`.
- Chỉ đọc: `README.md`, `CLAUDE.md`, `docs/`, `server/`, `db/`, `client/src/`, `tests/`.
- KHÔNG ĐƯỢC đọc: thư mục thư viện, `.env`, `reports/`, thư mục build.
- Mỗi dòng kết quả có `file:dòng`. Không xác minh được thì ghi UNKNOWN. KHÔNG ĐƯỢC đoán số dòng.
- Khi cần số dòng, đọc từng file một (công cụ Read, hoặc `cat -n <một file>`). KHÔNG ĐƯỢC chạy `cat -n` cho nhiều file trong một lệnh: số dòng của file sau nối tiếp số dòng của file trước.

## Đầu vào

1. Mã CR.
2. Danh sách yêu cầu: lấy từ `intent.md` (lớp 3 và các dòng FACT của lớp 2). Chưa có `intent.md` thì lấy từ `khach-hang/yeu-cau.md` và ghi chú: danh sách chưa qua rà soát.

## Các bước

1. Rút ra khái niệm chính của yêu cầu: danh từ (đối tượng, trường dữ liệu, loại người dùng) và động từ (tính, kiểm tra, chặn, hiển thị).
2. Tìm từng khái niệm trong 4 nhóm, bằng tìm kiếm theo từ khoá rồi đọc đúng file khớp:
   - Tài liệu: `README.md`, `CLAUDE.md`, `docs/`.
   - API: route, đường dẫn, trường request, trường response, mã trạng thái.
   - Test: ca test đang kiểm hành vi liên quan.
   - Code: hàm, câu SQL, schema, giao diện.
3. Trích quy tắc nghiệp vụ đang nằm trong code, chỉ quy tắc liên quan tới yêu cầu. Mỗi quy tắc một dòng:

   | Mã | Quy tắc (viết bằng lời) | Nơi | Test bảo vệ |
   |---|---|---|---|
   | R-01 | ... | `file:dòng` | `file:dòng` hoặc "Không có" |

4. Lập bảng ảnh hưởng:

   | Hạng mục | Nhóm | Nơi | Hiện trạng | Tác động của yêu cầu | Mức |
   |---|---|---|---|---|---|
   | ... | tài liệu, API, test, code, dữ liệu | `file:dòng` | trích hoặc tóm tắt | mã ý hoặc mã câu trả lời | Phải sửa, Cần kiểm, Không ảnh hưởng, UNKNOWN |

5. Liệt kê test hiện có có thể hỏng khi yêu cầu có hiệu lực. Ghi lý do.
6. Ghi "Câu hỏi cho phần B": điều Tech Lead phải quyết, ví dụ yêu cầu có đổi hình dạng hoặc hành vi của API không. Ghi INFERENCE nếu chưa chắc. KHÔNG ĐƯỢC quyết thay Tech Lead.
7. Ghi kết quả:
   - `spec.md` đã có: ghi vào mục "Phân tích ảnh hưởng".
   - `spec.md` chưa có: in kết quả trong chat. Skill `ba-viet-spec-phan-a` ghi vào file.

## Mẫu kết quả

```
### Phân tích ảnh hưởng
Phạm vi đã đọc: <danh sách file>
#### Quy tắc nghiệp vụ trong code
(bảng R-01, ...)
#### Bảng ảnh hưởng
(bảng)
#### Test có thể hỏng
(danh sách)
#### Câu hỏi cho phần B
(danh sách)
```

## Bản ngắn (khi `ba-viet-spec-phan-a` gọi Skill này)

Kết quả KHÔNG QUÁ 25 dòng, tính cả tiêu đề và dòng trống. Ngân sách:

| Phần | Giới hạn |
|---|---|
| Tiêu đề mục | 1 dòng |
| Bảng quy tắc nghiệp vụ trong code | 4 hàng (chỉ quy tắc yêu cầu chạm vào) |
| Bảng ảnh hưởng | 6 hàng (gộp các hạng mục cùng file) |
| Test có thể hỏng | 3 dòng |
| Câu hỏi cho phần B | 2 dòng |

- Bỏ dòng "Phạm vi đã đọc".
- Giữ `file:dòng` ở mỗi hàng. Hạng mục không vừa thì gộp, không bỏ `file:dòng`.

## Kiểm trước khi báo xong

1. Mọi dòng có `file:dòng`, hoặc UNKNOWN.
2. Chưa sửa file nào.
3. Mọi mã ý của khách trong danh sách yêu cầu xuất hiện ít nhất một lần ở cột "Tác động của yêu cầu", hoặc có dòng "Không ảnh hưởng".
4. Không có đề xuất thiết kế chi tiết.
