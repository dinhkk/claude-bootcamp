Trạng thái: Đã duyệt
Người duyệt: Giảng viên (vai Tester/QA)
Ngày duyệt: 25/10/2026

# CR-01: Báo cáo kiểm thử (vai Tester/QA)

Nguồn: `docs/changes/CR-01/spec.md` (phần A, Đã duyệt), `docs/changes/CR-01/plan.md` (Đã duyệt), `tests/api/leave-requests.test.js`.

Lưu ý phạm vi: yêu cầu giao việc nêu AC-01 đến AC-21, nhưng `spec.md` phần A chỉ có 16 AC (AC-01 đến AC-16). Không có AC-17 đến AC-21, nên ma trận dưới chỉ có 16 dòng.

## 1. Output các lệnh đã chạy

### `npm test`

```
npm notice run nghi-phep@1.0.0 test
npm notice run vitest run

 RUN  v5.0.5 /home/dinhtt/work/w1-demo/d2-run2


 Test Files  2 passed (2)
      Tests  39 passed (39)
   Start at  17:44:29
   Duration  1.45s (tests 84%, import 12%, transform 4%, worker 1%)
```

Lần chạy trước (33 test) nằm trước khi thêm 6 test cho đơn có sẵn đã duyệt; output trên là lần chạy lại sau khi thêm.

### `npm run lint`

```
npm notice run nghi-phep@1.0.0 lint
npm notice run eslint .
```

(ESLint không in lỗi nào.)

### `npm run test:e2e`

Chưa chạy. Lý do: lệnh này treo trong môi trường này (theo yêu cầu giao việc).

## 2. Ma trận truy vết AC → test case

Tên test case lấy từ `tests/api/leave-requests.test.js` (các `describe` là "API đơn nghỉ nửa ngày" và "trùng ngày"). Chỉ có test API; không có test UI hay E2E cho nửa ngày. Kết quả đối chiếu theo nội dung AC.

| AC | Tên test case | Kết quả |
|---|---|---|
| AC-01 | (không có) | Không kiểm tự động |
| AC-02 | `tạo đơn nửa ngày buổi %s` (morning, afternoon) | Đạt |
| AC-03 | `đơn nhiều ngày không có halfDayPeriod vẫn tính ngày nguyên` | Đạt |
| AC-04 | `từ chối đơn nửa ngày có ngày bắt đầu khác ngày kết thúc` | Đạt |
| AC-05 | `duyệt đơn nửa ngày trừ 0.5 ngày phép` | Đạt |
| AC-06 | `duyệt đơn nhiều ngày trừ theo số ngày nguyên` | Đạt |
| AC-07 | (không có) | Không kiểm tự động |
| AC-08 | (không có) | Không kiểm tự động |
| AC-09 | (không có) | Không kiểm tự động |
| AC-10 | `từ chối đơn nửa ngày khi số phép còn lại nhỏ hơn 0.5` | Đạt |
| AC-11 | `tạo và duyệt được đơn nửa ngày khi số phép còn lại đúng 0.5` | Đạt |
| AC-12 | `từ chối hàng 1: sáng vào ngày có đơn cả ngày`; `từ chối hàng 2: chiều vào ngày có đơn cả ngày`; `từ chối hàng 1: sáng vào ngày có đơn cả ngày đã duyệt`; `từ chối hàng 2: chiều vào ngày có đơn cả ngày đã duyệt` | Đạt |
| AC-13 | `chấp nhận hàng 3: chiều vào ngày có đơn sáng`; `chấp nhận hàng 3: chiều vào ngày có đơn sáng đã duyệt` | Đạt |
| AC-14 | `chấp nhận hàng 4: sáng vào ngày có đơn chiều`; `chấp nhận hàng 4: sáng vào ngày có đơn chiều đã duyệt` | Đạt |
| AC-15 | `từ chối hàng 5, 6: hai đơn cùng buổi %s` (morning, afternoon); `đơn nửa ngày đã duyệt vẫn chặn đơn cùng buổi` | Đạt |
| AC-16 | `từ chối hàng 1: sáng vào ngày nằm trong đơn nhiều ngày`; `từ chối hàng 2: chiều vào ngày nằm trong đơn nhiều ngày`; `từ chối hàng 1: sáng vào ngày nằm trong đơn nhiều ngày đã duyệt`; `từ chối hàng 2: chiều vào ngày nằm trong đơn nhiều ngày đã duyệt` | Đạt |

Ghi chú đối chiếu:

- **AC-01**: AC nói về việc nhân viên phải chọn đúng sáng hoặc chiều khi tạo đơn, tức hành vi ô chọn "Loại nghỉ" ở giao diện. Test `từ chối buổi nghỉ không hợp lệ %j` (`evening`, `""`, `1`, `{}`) chỉ kiểm server từ chối giá trị buổi sai (B2.1 dòng 3). Test này không kiểm giao diện, nên không tính là đã kiểm AC-01.
- **AC-07**: yêu cầu người xem (nhân viên và quản lý) phân biệt được đơn nửa ngày và buổi trên danh sách. Đó là cột "Loại nghỉ" ở giao diện. Không có test nào kiểm hiển thị.
- **AC-08**: yêu cầu cột "Số ngày" hiển thị 0.5. Test API kiểm `days = 0.5` trong response (trong `tạo đơn nửa ngày buổi %s`), nhưng không kiểm cột hiển thị, nên không tính.
- **AC-09**: test `đơn mẫu có halfDayPeriod null` kiểm 4 đơn mẫu trả `halfDayPeriod: null` ở API. AC yêu cầu đơn cũ không hiển thị là nửa ngày trong danh sách (giao diện), phần này không có test.
- **AC-12, AC-13, AC-14, AC-16**: AC nêu đơn có sẵn ở trạng thái "đang chờ duyệt hoặc đã duyệt". Mỗi AC có test cho cả hai trạng thái: test không có hậu tố tạo đơn có sẵn ở trạng thái chờ duyệt; test có hậu tố "đã duyệt" duyệt đơn có sẵn (kiểm duyệt trả 200) rồi mới tạo đơn mới. Các test mới không làm lộ lỗi code.
- **AC-15**: trạng thái "đã duyệt" chỉ được kiểm với đơn có sẵn buổi sáng (`đơn nửa ngày đã duyệt vẫn chặn đơn cùng buổi`); đơn có sẵn buổi chiều đã duyệt chưa có test riêng. Xem mục 3.

## 3. Khoảng trống

### AC chưa có test (Chưa có test)

Không có AC nào ở trạng thái "Chưa có test".

### AC không kiểm tự động và việc cần làm

| AC | Phần chưa kiểm | Việc cần làm |
|---|---|---|
| AC-01 | Ô "Loại nghỉ" chỉ có ba lựa chọn, buộc chọn sáng hoặc chiều | Kiểm tay, hoặc thêm test UI/E2E (E2E cần được duyệt vì kế hoạch đã loại E2E nửa ngày) |
| AC-07 | Cột "Loại nghỉ" hiển thị "Nửa ngày (sáng)" / "Nửa ngày (chiều)" / "Cả ngày" cho cả hai vai | Kiểm tay với tài khoản nhân viên và quản lý, hoặc thêm test UI/E2E |
| AC-08 | Cột "Số ngày" hiển thị 0.5 | Kiểm tay, hoặc thêm test UI/E2E |
| AC-09 | Đơn mẫu cũ hiển thị "Cả ngày" trên giao diện | Kiểm tay, hoặc thêm test UI/E2E |

Các bước kiểm tay đã có trong `plan.md` mục 4 ("Danh sách kiểm tay"). Báo cáo này chưa ghi nhận kết quả kiểm tay nào, vì tôi không chạy trình duyệt.

### Khoảng trống khác

- **Chưa chạy `npm run test:e2e`.** Test E2E hiện có (`tests/e2e/approve-leave-request.spec.js`) chưa được chạy lại sau khi sửa `App.jsx` và schema, nên chưa biết có bị ảnh hưởng không (`plan.md` mục 3 đã nêu rủi ro này). Cần chạy ở môi trường chạy được lệnh này.
- **Đã đóng:** trạng thái "đã duyệt" cho AC-12, AC-13, AC-14, AC-16 nay có test API (6 test mới trong `describe` "trùng ngày").
- **AC-15, đơn có sẵn buổi chiều đã duyệt:** chưa có test riêng (đơn có sẵn buổi sáng đã duyệt có test). Ngoài danh sách việc được giao ở lần sửa này; cần thêm một test nếu muốn phủ đủ.
- **Hàng 7 của B3** (đơn cả ngày vào ngày đã có đơn nửa ngày) không có AC riêng (ASSUMPTION của Tech Lead). Có test `từ chối hàng 7: ...` nhưng không tính vào ma trận AC.
- **Số dư hiển thị 9.5 ở giao diện** (phần AC-05 về hiển thị `leaveBalance`): test API kiểm `leaveBalance = 9.5` ở `/api/me`, không kiểm hiển thị trên giao diện. Thuộc danh sách kiểm tay.
