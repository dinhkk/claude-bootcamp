Trạng thái: Đã duyệt
Người duyệt: Giảng viên (vai Tester)
Ngày duyệt: 26/10/2026

# test-report: CR-02

## Nguồn AC

`spec.md` phần A (`Đã duyệt`, 25/10/2026): 20 AC, từ AC-01 đến AC-20.

File test: `tests/api/leave-requests-cr02-ac.test.js`. Subagent Test Engineer sinh file theo Skill `ky-thuat-thiet-ke-test`. Người làm rà từng test case với AC.

| Số đếm | Lệnh | Kết quả |
|---|---|---|
| Test case | `grep -c "\[AC-" tests/api/leave-requests-cr02-ac.test.js` | 28 |
| Test phủ định | `grep -c "(phủ định)" tests/api/leave-requests-cr02-ac.test.js` | 14 |

## Ma trận truy vết

| AC | Test case | Loại | Kết quả |
|---|---|---|---|
| AC-01 | TC-01 | Dương | Đạt |
| AC-02 | TC-02 | Dương | Đạt |
| AC-03 | TC-03 | Dương | Đạt |
| AC-04 | TC-04 | Dương | Đạt |
| AC-05 | TC-05, TC-06 | Phủ định | Đạt |
| AC-06 | TC-07, TC-08 | Biên, phủ định | Đạt |
| AC-07 | TC-09 | Dương | Đạt |
| AC-08 | TC-10, TC-11, TC-12, TC-13, TC-14 | Biên, phủ định | Đạt |
| AC-09 | TC-15 | Phủ định | Đạt |
| AC-10 | TC-16, TC-17 | Dương, phủ định | Đạt |
| AC-11 | TC-18, TC-19 | Dương | Đạt |
| AC-12 | TC-20 | Phủ định | Đạt |
| AC-13 | TC-21 | Phủ định | Đạt |
| AC-14 | TC-22 | Phủ định | Đạt |
| AC-15 | TC-23 | Phủ định | Đạt |
| AC-16 | TC-24 | Phủ định | Đạt |
| AC-17 | TC-25 | Phủ định | Đạt |
| AC-18 | TC-26 | Phủ định | Đạt |
| AC-19 | TC-27 | Dương | Đạt |
| AC-20 | TC-28 | Dương | Đạt |

20 trên 20 AC có test case. Số AC chưa có test: 0.

## Lỗ hổng

| AC hoặc điều chưa rõ | Lý do |
|---|---|
| AC-01, AC-18: phần hiển thị | Test API kiểm trường `days` của `GET /api/leave-requests` và trường `error` của body. Cột "Số ngày" và vùng báo lỗi nằm ở giao diện, cần test E2E. Chưa viết |
| AC-17: mã HTTP của lần duyệt không thành công | UNKNOWN. AC chỉ ghi "Duyệt không thành công". Phần B1.1 liệt kê 200, 403, 404, 409 cho `approve`, không gán mã cho ca này. TC-25 kiểm mã khác 200, đơn vẫn `pending`, số ngày phép không đổi |
| Chữ thông báo từ chối | Phần B2.4 ghi chữ là đề xuất (TL-12). Test so khớp nguyên văn B2.4. Đổi chữ thì PHẢI đổi test |
| Bảng giá trị biên, hàng "ngày lễ nằm giữa ngày nộp và ngày bắt đầu" | Không có AC riêng. TC-13, TC-14 gắn vào AC-08 vì cùng ngưỡng 3 ngày làm việc. BA PHẢI xác nhận cách gắn này, hoặc thêm AC |
| Bảng quyết định, hàng 6 (quản lý, 0 ngày làm việc) | AC-05 nêu nhân viên. TC-06 là ca quản lý, gắn vào AC-05. BA PHẢI xác nhận cách gắn này, hoặc thêm AC |
| Bảng quyết định, hàng 10 (quản lý, từ 6 ngày, hạn nộp không đạt) | Không có AC, chưa có test. Kết quả mong đợi theo bảng: từ chối vì quá 5 ngày làm việc, giống AC-13 |
| Test đơn vị của 7 hàm trong `server/leave-rules.js` | Phần B2.6 liệt kê `tests/unit/leave-rules.test.js`. Subagent chỉ viết test API nên chưa có file này. Mức phủ của test API: điểm Stryker 93,55% (mục "Mutant sống sót") |
| U-01: ngày lễ 2027 | UNKNOWN trong `spec.md`. Không chặn AC nào. Không có test |

## Kết quả chạy

Lệnh `npm test`, ngày 26/10/2026:

```
 Test Files  6 passed (6)
      Tests  47 passed (47)
```

47 test gồm 19 test của đáp án 4B và 28 test case mới. Test hỏng: 0.

Lệnh `npm run lint` thoát mã 0.

## Mutant sống sót

Báo cáo gốc: `reports/mutation/clear-text.txt`, dựng với bộ test 4B. Báo cáo sau: `reports/mutation/clear-text-sau.txt`, dựng với bộ test 4B cộng 28 test case mới. Cả hai chạy trên `server/leave-rules.js`.

| Chỉ số | Gốc | Sau |
|---|---|---|
| Số mutant | 62 | 62 |
| Bị diệt | 31 | 57 |
| Hết giờ | 1 | 1 |
| Sống sót | 23 | 4 |
| Không được test phủ | 7 | 0 |
| Điểm đột biến | 51,61% | 93,55% |

### Mutant đã chọn: `server/leave-rules.js:16:46`

Mutant đổi `date + 'T00:00:00Z'` thành `date + ""` trong `isWorkingDay`. Mutant sống sót ở cả hai báo cáo.

Kết luận: mutant không đổi hành vi (mutant tương đương). Không thêm test.

Lý do:

1. Đầu vào của `isWorkingDay` luôn là chuỗi `YYYY-MM-DD`. Route kiểm định dạng bằng `isValidDateString` (`server/routes/leave-requests.js:12`). Các ngày khác do `toISOString().slice(0, 10)` tạo ra.
2. `Date.parse` hiểu chuỗi chỉ có ngày là nửa đêm UTC. Kiểm: `Date.parse(d) === Date.parse(d + 'T00:00:00Z')` cho `true` với 5 ngày mẫu ở 4 múi giờ (`UTC`, `America/Los_Angeles`, `Asia/Ho_Chi_Minh`, `Pacific/Kiritimati`), Node.js 24.16.0.
3. Sửa tay dòng 16 trên bản chép tạm: `npm test` vẫn 47 trên 47 đạt. Không có test từ AC nào phân biệt được hai cách viết.

Ba mutant còn sống cùng loại và cùng lý do: `server/leave-rules.js:22:40`, `:23:36`, `:40:37`. Sửa tay từng mutant trên bản chép tạm: mỗi lần `npm test` đạt 47 trên 47.

### Mutant ví dụ của slide: `server/leave-rules.js:35:10`

Mutant đổi `days > MAX_LEAVE_DAYS` thành `days >= MAX_LEAVE_DAYS`. Mutant sống sót ở báo cáo gốc và bị diệt ở báo cáo sau. Không cần thêm test.

Sửa tay dòng 35 trên bản chép tạm: 4 test hỏng. Cả 4 là test từ AC: `[AC-03] TC-03`, `[AC-04] TC-04`, `[AC-06] TC-08`, `[AC-07] TC-09`. Các test này đều dùng đơn đúng 5 ngày làm việc.
