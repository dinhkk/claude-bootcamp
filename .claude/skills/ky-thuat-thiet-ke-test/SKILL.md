---
name: ky-thuat-thiet-ke-test
description: Thiết kế test case từ Acceptance Criteria (AC) bằng 4 kỹ thuật: phân vùng tương đương, giá trị biên, bảng quyết định, chuyển trạng thái. Dùng khi cần sinh test từ AC trong spec.md, lập ma trận truy vết AC, test case, kết quả, hoặc ghi AC chưa có test vào test-report.md. Không dùng để suy ra test từ code.
---

# Kỹ thuật thiết kế test

## Đầu vào và đầu ra

| | Nội dung |
|---|---|
| Đầu vào | AC trong `docs/changes/<mã>/spec.md` phần A, có `Trạng thái: Đã duyệt` |
| Đầu ra | File test trong `tests/`; `docs/changes/<mã>/test-report.md` có ma trận truy vết |

## Quy tắc

1. PHẢI thiết kế test từ AC. KHÔNG ĐƯỢC đọc code triển khai (`server/`, `client/src/`) để suy ra kết quả mong đợi.
2. Mỗi test case PHẢI có mã AC và mã `TC-nn` trong tên: `[AC-01] TC-02: đơn 5 ngày làm việc được nhận`. Mã `[AC-nn]` chỉ xuất hiện trong tên test, không ghi lại ở chú thích. Test không trỏ về AC nào KHÔNG ĐƯỢC giữ lại.
3. Bộ test PHẢI có test phủ định: đầu vào vi phạm một quy tắc, kết quả mong đợi là hệ thống từ chối. Tên test phủ định thêm `(phủ định)` sau mã `TC`: `[AC-02] TC-03 (phủ định): đơn 6 ngày làm việc bị từ chối`.
4. Mỗi AC PHẢI có ít nhất một test case. AC không có test: ghi một dòng vào mục "Lỗ hổng" của `test-report.md` kèm lý do.
5. Kết quả mong đợi lấy từ AC hoặc từ `spec.md` phần B. Nếu hai nơi đó không nêu (ví dụ mã lỗi HTTP): kiểm điều AC có nói, rồi ghi UNKNOWN vào mục "Lỗ hổng". KHÔNG ĐƯỢC lấy giá trị từ code.
6. Test hỏng: ghi `Hỏng` vào ma trận. KHÔNG ĐƯỢC sửa test để test đạt. KHÔNG ĐƯỢC sửa code nguồn.
7. Cột Kết quả lấy từ output của `npm test`. KHÔNG ĐƯỢC điền theo dự đoán.
8. AC phụ thuộc ngày hiện tại (ví dụ nộp trước 3 ngày làm việc): chỉ giả lập `Date`, bằng `vi.useFakeTimers({ toFake: ['Date'] })` và `vi.setSystemTime(...)`. Gọi `vi.useRealTimers()` sau mỗi test. KHÔNG ĐƯỢC giả lập timer khác.

## Chọn kỹ thuật

| AC nói về | Kỹ thuật |
|---|---|
| Một khoảng giá trị cho cùng một kết quả | Phân vùng tương đương |
| Một ngưỡng (tối đa, tối thiểu, trước X ngày) | Giá trị biên |
| Nhiều điều kiện cùng quyết định kết quả | Bảng quyết định |
| Trạng thái đổi theo sự kiện | Chuyển trạng thái |

Một AC dùng được nhiều kỹ thuật. Các bảng mẫu dưới đây lấy từ CR-02 (N = 5 ngày làm việc, X = 3 ngày làm việc). Khi `spec.md` khác bảng mẫu, theo `spec.md`.

## 1. Phân vùng tương đương

Dùng khi đầu vào là một khoảng giá trị và mỗi khoảng cho cùng một kết quả.

1. Liệt kê các vùng hợp lệ và không hợp lệ từ AC.
2. Chọn một giá trị đại diện cho mỗi vùng.
3. Viết một test cho mỗi vùng. Vùng không hợp lệ là test phủ định.

| Đầu vào | Vùng | Đại diện | Kết quả mong đợi | Loại |
|---|---|---|---|---|
| Số ngày làm việc của đơn | 1 đến 5 | 3 | Nhận | Dương |
| Số ngày làm việc của đơn | từ 6 | 8 | Từ chối | Phủ định |
| Nộp trước (ngày làm việc) | từ 3 | 5 | Nhận | Dương |
| Nộp trước (ngày làm việc) | 0 đến 2 | 1 | Từ chối | Phủ định |

## 2. Giá trị biên

Dùng khi có ngưỡng. Test hai phía của mỗi ngưỡng.

1. Với mỗi ngưỡng, ghi giá trị sát trong và giá trị sát ngoài.
2. Viết một test cho mỗi giá trị.
3. Giá trị sát ngoài là test phủ định.

| Ngưỡng | Giá trị | Kết quả mong đợi | Loại |
|---|---|---|---|
| Tối đa 5 ngày làm việc | 5 | Nhận | Biên |
| Tối đa 5 ngày làm việc | 6 | Từ chối | Phủ định, biên |
| Nộp trước tối thiểu 3 ngày làm việc | 3 | Nhận | Biên |
| Nộp trước tối thiểu 3 ngày làm việc | 2 | Từ chối | Phủ định, biên |

## 3. Bảng quyết định

Dùng khi kết quả phụ thuộc tổ hợp điều kiện.

1. Liệt kê mỗi điều kiện từ AC, mỗi điều kiện có hai giá trị Đ và S.
2. Liệt kê các tổ hợp. Mỗi tổ hợp là một luật.
3. Ghi kết quả của mỗi luật theo AC. Nếu AC không nêu, ghi UNKNOWN.
4. Viết một test cho mỗi luật.

| Luật | Số ngày làm việc ≤ 5 | Nộp trước ≥ 3 ngày làm việc | Thuộc ngoại lệ | Kết quả mong đợi |
|---|---|---|---|---|
| R1 | Đ | Đ | Không | Nhận |
| R2 | S | Đ | Không | Từ chối |
| R3 | Đ | S | Không | Từ chối |
| R4 | S | S | Không | Từ chối |
| R5 | Đ | S | Có | UNKNOWN |

Cột "Thuộc ngoại lệ" lấy nguyên văn từ `spec.md` phần A. Mẫu này chưa có nội dung ngoại lệ, nên R5 ghi UNKNOWN.

## 4. Chuyển trạng thái

Dùng khi đối tượng có trạng thái và sự kiện làm đổi trạng thái.

1. Liệt kê các trạng thái và các sự kiện.
2. Lập bảng trạng thái hiện tại, sự kiện, trạng thái sau.
3. Viết test cho mỗi chuyển hợp lệ.
4. Viết test phủ định cho mỗi chuyển không hợp lệ.

| Trạng thái hiện tại | Sự kiện | Trạng thái sau | Loại |
|---|---|---|---|
| Chờ duyệt (`pending`) | Quản lý duyệt | Đã duyệt (`approved`) | Dương |
| Chờ duyệt | Quản lý từ chối | Từ chối (`rejected`) | Dương |
| Đã duyệt | Quản lý duyệt lại | Giữ Đã duyệt; hệ thống từ chối thao tác | Phủ định |
| Từ chối | Quản lý duyệt | Giữ Từ chối; hệ thống từ chối thao tác | Phủ định |
| Chưa có đơn | Nộp đơn vi phạm quy tắc 5 ngày hoặc 3 ngày | Không tạo đơn | Phủ định |

## Ma trận truy vết

Ma trận PHẢI có đúng 4 cột: AC, Test case, Loại, Kết quả. Mỗi AC đúng một hàng. Nhiều test case của một AC ghi chung một ô, cách nhau dấu phẩy.

- Cột Loại ghi `Dương`, `Biên`, `Phủ định`. Ghi nhiều loại khi các test case của AC thuộc nhiều loại.
- Cột Kết quả ghi `Đạt` khi mọi test case của AC đạt. Có test case hỏng thì ghi `Hỏng` kèm mã `TC` hỏng. Chưa chạy thì ghi `Chưa chạy`.
- Số test case và số test phủ định lấy bằng cách đếm trong file test. KHÔNG ĐƯỢC đếm nhẩm.

| AC | Test case | Loại | Kết quả |
|---|---|---|---|
| AC-01 | TC-01, TC-02 | Dương, biên | Đạt |
| AC-02 | TC-03 | Phủ định | Đạt |
| AC-03 | (chưa có) | | Lỗ hổng: ghi vào test-report.md |

## Mẫu test-report.md

```markdown
Trạng thái: Nháp
Người duyệt: <họ tên, vai trò>
Ngày duyệt: <DD/MM/YYYY>

# test-report: <mã yêu cầu thay đổi>

## Nguồn AC
`spec.md` phần A, <số> AC.

## Ma trận truy vết
| AC | Test case | Loại | Kết quả |
|---|---|---|---|

## Lỗ hổng
| AC hoặc điều chưa rõ | Lý do |
|---|---|

## Kết quả chạy
Lệnh: `npm test`. Dán dòng tổng kết của output.

## Mutant sống sót
Người làm ghi sau khi đọc báo cáo Stryker: mutant, test thêm hoặc lý do.
```
