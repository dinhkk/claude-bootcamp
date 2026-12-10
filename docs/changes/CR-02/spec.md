Trạng thái: Đã duyệt
Người duyệt: Giảng viên (vai BA/BrSE), Giảng viên (vai PM)
Ngày duyệt: 25/10/2026

# Spec CR-02: Tính số ngày nghỉ theo lịch làm việc

## Phần A: yêu cầu nghiệp vụ

### 1. User Story
| Mã | Story | Nguồn |
|---|---|---|
| US-01 | Là nhân viên, tôi muốn số ngày nghỉ chỉ đếm ngày làm việc, để không bị trừ phép cho thứ Bảy, Chủ nhật và ngày lễ. | CR02-01, CR02-02, CR02-03 |
| US-02 | Là quản lý nhận đơn, tôi muốn đơn có giới hạn 5 ngày làm việc và hạn nộp trước 3 ngày làm việc, để sắp người làm thay. | CR02-04, CR02-05, CR02-06 |
| US-03 | Là quản lý, tôi muốn nộp đơn nghỉ của chính mình sát ngày, để xin nghỉ gấp. | CR02-09, TL-02, TL-04 |
| US-04 | Là nhân viên, tôi muốn biết lý do khi đơn bị từ chối, để sửa đơn. | CR02-06, TL-11, TL-12 |

### 2. Quy tắc nghiệp vụ
| Mã | Quy tắc | Nguồn |
|---|---|---|
| BR-01 | Ngày làm việc là thứ Hai đến thứ Sáu, trừ ngày lễ. Số ngày của đơn PHẢI bằng số ngày làm việc từ ngày bắt đầu đến ngày kết thúc, gồm cả hai đầu. Thứ Bảy, Chủ nhật, ngày lễ KHÔNG ĐƯỢC đếm và KHÔNG làm đứt đơn. Không có nghỉ bù, không có thứ Bảy làm bù | CR02-01, CR02-02, CR02-03, TL-01, TL-08, TL-17 |
| BR-02 | Ngày lễ hiện có: 20/11/2026, 31/12/2026, 01/01/2027. Ngày chưa có trong danh sách chỉ bị loại khi là thứ Bảy hoặc Chủ nhật. Khi thêm ngày lễ, đơn đã nộp giữ nguyên số ngày | CR02-03, CR02-08, TL-16 |
| BR-03 | Đơn không có ngày làm việc nào PHẢI bị từ chối | TL-09 |
| BR-04 | Một đơn PHẢI có không quá 5 ngày làm việc. Giới hạn xét riêng từng đơn; hai đơn nối tiếp KHÔNG ĐƯỢC cộng dồn | CR02-04, CR02-06, TL-01, TL-14 |
| BR-05 | Đơn của nhân viên PHẢI nộp trước ngày bắt đầu ít nhất 3 ngày làm việc. Chỉ đếm ngày làm việc nằm giữa ngày nộp và ngày bắt đầu; KHÔNG đếm hai ngày này | CR02-05, CR02-06, TL-07, TL-08 |
| BR-06 | Ngày nộp là ngày hệ thống nhận đơn, theo giờ Việt Nam (UTC+7). Nhân viên KHÔNG ĐƯỢC tự chọn. Nộp vào thứ Bảy, Chủ nhật hoặc ngày lễ vẫn được nhận | TL-06, TL-07 |
| BR-07 | Đơn do quản lý nộp cho chính mình KHÔNG phải theo BR-05; được bắt đầu nghỉ từ ngày nộp, KHÔNG ĐƯỢC trước ngày nộp. Quản lý vẫn chịu BR-03, BR-04, BR-08, BR-09. Quản lý là mọi người dùng có vai trò quản lý | CR02-09, TL-02, TL-03, TL-04 |
| BR-08 | Đơn KHÔNG ĐƯỢC trùng ngày với đơn khác của cùng người nộp, xét theo ngày lịch (kể cả thứ Bảy, Chủ nhật, ngày lễ). Quy tắc đang chạy, giữ nguyên: `server/routes/leave-requests.js:81-91` | CR02-07, TL-10 |
| BR-09 | Số ngày của đơn KHÔNG ĐƯỢC vượt số ngày phép còn lại, lúc nộp (`leave-requests.js:93-96`) và lúc duyệt (`:125-128`). Quy tắc đang chạy, giữ nguyên, nay so với số ngày làm việc | CR02-07 |
| BR-10 | Đơn vi phạm PHẢI bị từ chối: hệ thống KHÔNG ĐƯỢC tạo đơn và PHẢI báo đúng một lý do bằng tiếng Việt, theo thứ tự BR-03, BR-04, BR-05 (BR-07 với quản lý), BR-08, BR-09. Kiểm tra đầu vào hiện có (định dạng ngày, ngày kết thúc trước ngày bắt đầu) chạy trước | CR02-06, TL-11, TL-12 |
| BR-11 | BR-04 và BR-05 chỉ kiểm lúc nộp đơn; lúc duyệt KHÔNG kiểm lại | TL-13 |
| BR-12 | Đơn tạo trước CR-02 giữ nguyên số ngày đã lưu; khi duyệt, trừ đúng số ngày đã lưu. BR-01, BR-04, BR-05 chỉ áp dụng cho đơn nộp sau CR-02 | CR02-01, TL-15 |
| BR-13 | Cột "Số ngày" trong danh sách đơn hiện số ngày của đơn. Thông báo từ chối hiện ở vùng báo lỗi có sẵn; không thêm màn hình | TL-18 |

### 3. Bảng quyết định
Thứ tự kiểm: BR-03, BR-04, BR-05 (BR-07 với quản lý). "Hạn nộp đạt": nhân viên có từ 3 ngày làm việc giữa ngày nộp và ngày bắt đầu; quản lý có ngày bắt đầu từ ngày nộp trở đi.

| # | Vai | Số ngày làm việc | Hạn nộp | Kết quả | Nguồn |
|---|---|---|---|---|---|
| 1 | Nhân viên | 0 | Bất kỳ | Từ chối: không có ngày làm việc nào | TL-09, TL-11 |
| 2 | Nhân viên | 1 đến 5 | Đạt | Kiểm tiếp theo bảng "Sau hạn nộp" | CR02-05 |
| 3 | Nhân viên | 1 đến 5 | Không đạt | Từ chối: nộp không đủ 3 ngày làm việc | CR02-05, TL-11 |
| 4 | Nhân viên | Từ 6 | Đạt | Từ chối: quá 5 ngày làm việc | CR02-04, TL-11 |
| 5 | Nhân viên | Từ 6 | Không đạt | Từ chối: quá 5 ngày làm việc (BR-04 đứng trước BR-05) | CR02-04, TL-11 |
| 6 | Quản lý | 0 | Bất kỳ | Từ chối: không có ngày làm việc nào | TL-09, TL-11 |
| 7 | Quản lý | 1 đến 5 | Đạt | Kiểm tiếp theo bảng "Sau hạn nộp" | CR02-09, TL-02 |
| 8 | Quản lý | 1 đến 5 | Không đạt | Từ chối: ngày bắt đầu nghỉ trước ngày nộp | TL-04, TL-11 |
| 9 | Quản lý | Từ 6 | Đạt | Từ chối: quá 5 ngày làm việc | CR02-09, TL-02 |
| 10 | Quản lý | Từ 6 | Không đạt | Từ chối: quá 5 ngày làm việc | CR02-09, TL-11 |

Sau hạn nộp (hàng 2 và 7), mọi vai:

| Trùng ngày | Vượt số ngày phép | Kết quả | Nguồn |
|---|---|---|---|
| Có | Bất kỳ | Từ chối: trùng ngày | CR02-07, TL-10 |
| Không | Có | Từ chối: vượt số ngày phép | CR02-07 |
| Không | Không | Nhận đơn; `days` bằng số ngày làm việc | CR02-01 |

Giá trị biên (hôm nay là thứ Hai 02/11/2026 nếu không ghi khác):

| Ngưỡng | Ngay dưới | Đúng ngưỡng | Ngay trên | Nguồn |
|---|---|---|---|---|
| Số ngày làm việc tối đa 5 | 4 ngày (18/11 đến 24/11, có lễ 20/11): nhận | 5 ngày (18/11 đến 25/11): nhận | 6 ngày (18/11 đến 26/11): từ chối | CR02-04, TL-01 |
| Ngày làm việc giữa ngày nộp và ngày bắt đầu (nhân viên) | 2 ngày (bắt đầu thứ Năm 05/11): từ chối | 3 ngày (bắt đầu thứ Sáu 06/11): nhận | 4 ngày (bắt đầu thứ Bảy 07/11): nhận | CR02-05 |
| Ngày lễ nằm giữa ngày nộp và ngày bắt đầu (nộp thứ Ba 17/11) | Bắt đầu thứ Hai 23/11: 2 ngày, từ chối | Bắt đầu thứ Ba 24/11: 3 ngày, nhận | | CR02-03, TL-08 |
| Ngày nộp là ngày nghỉ (nộp thứ Bảy 07/11) | Bắt đầu thứ Tư 11/11: 2 ngày, từ chối | Bắt đầu thứ Năm 12/11: 3 ngày, nhận | | TL-07 |
| Ngày bắt đầu của quản lý | Thứ Sáu 30/10 (trước ngày nộp): từ chối | Thứ Hai 02/11 (ngày nộp): nhận | Sau ngày nộp: nhận | TL-04 |

```mermaid
flowchart TD
    A[Nhận đơn] --> B{Có ngày làm việc?}
    B -- Không --> R1[Từ chối: không có ngày làm việc]
    B -- Có --> C{Quá 5 ngày làm việc?}
    C -- Có --> R2[Từ chối: quá 5 ngày]
    C -- Không --> D{Hạn nộp đạt?}
    D -- Không --> R3[Từ chối: nộp muộn]
    D -- Có --> E{Trùng ngày?}
    E -- Có --> R4[Từ chối: trùng ngày]
    E -- Không --> F{Vượt số ngày phép?}
    F -- Có --> R5[Từ chối: vượt số ngày phép]
    F -- Không --> OK[Nhận đơn, chờ duyệt]
```

### 4. Acceptance Criteria
Quy ước: hôm nay là thứ Hai 02/11/2026 (giờ Việt Nam). An là nhân viên còn 10 ngày phép. Cường là quản lý còn 12 ngày phép. Thông báo từ chối nêu lý do; chữ chính xác chốt ở phần B. Từ chối nghĩa là không có đơn mới và số ngày phép không đổi.

| Mã | Given | When | Then | Nguồn |
|---|---|---|---|---|
| AC-01 | | An nộp đơn từ thứ Sáu 06/11 đến thứ Hai 09/11 | Đơn được tạo, `days` bằng 2 (4 ngày lịch); cột "Số ngày" hiện 2 | CR02-01, CR02-02, TL-18 |
| AC-02 | Đơn của AC-01 đang chờ duyệt | Cường duyệt đơn | Số ngày phép của An còn 8 | CR02-01, TL-15 |
| AC-03 | Ngày 01/02/2027 đến 05/02/2027 chưa có trong danh sách ngày lễ | An nộp đơn từ thứ Hai 01/02/2027 đến thứ Sáu 05/02/2027 | Đơn được tạo, `days` bằng 5 | CR02-08, TL-16 |
| AC-04 | An có đơn chờ duyệt từ 18/11 đến 25/11 (`days` bằng 5). Phòng Nhân sự thêm ngày lễ thứ Hai 23/11 | Cường duyệt đơn | Số ngày phép của An còn 5, không phải 6 | CR02-08, TL-16 |
| AC-05 | | An nộp đơn từ thứ Bảy 07/11 đến Chủ nhật 08/11 | Từ chối: không có ngày làm việc nào | TL-09 |
| AC-06 | | An nộp đơn từ thứ Tư 18/11 đến thứ Năm 26/11 (6 ngày làm việc, có lễ 20/11) | Từ chối: quá 5 ngày làm việc | CR02-04, CR02-06, TL-01 |
| AC-07 | An có đơn chờ duyệt từ thứ Tư 11/11 đến thứ Ba 17/11 (5 ngày) | An nộp đơn từ thứ Tư 18/11 đến thứ Ba 24/11 (4 ngày làm việc) | Đơn được tạo, `days` bằng 4; hai đơn không cộng dồn | CR02-04, TL-14 |
| AC-08 | | An nộp đơn một ngày, thứ Năm 05/11 | Từ chối: nộp không đủ 3 ngày làm việc (giữa có 2 ngày) | CR02-05, CR02-06 |
| AC-09 | Hệ thống nhận đơn lúc 18:00 UTC ngày 02/11 (01:00 thứ Ba 03/11 giờ Việt Nam) | An nộp đơn một ngày, thứ Sáu 06/11 | Từ chối: ngày nộp là 03/11, giữa có 2 ngày làm việc (04, 05/11) | TL-06 |
| AC-10 | Hôm nay là thứ Bảy 07/11 | An nộp đơn một ngày, thứ Năm 12/11 | Đơn được tạo (giữa có 3 ngày làm việc: 09, 10, 11/11) | TL-07 |
| AC-11 | | Cường nộp cho chính mình đơn một ngày, thứ Hai 02/11 | Đơn được tạo, `days` bằng 1; không bị chặn vì hạn nộp | CR02-09, TL-02, TL-04 |
| AC-12 | | Cường nộp cho chính mình đơn từ thứ Sáu 30/10 đến thứ Hai 02/11 | Từ chối: ngày bắt đầu nghỉ trước ngày nộp | TL-04, TL-11 |
| AC-13 | | Cường nộp cho chính mình đơn từ thứ Hai 02/11 đến thứ Hai 09/11 (6 ngày làm việc) | Từ chối: quá 5 ngày làm việc | CR02-09, TL-02 |
| AC-14 | | An nộp đơn một ngày, thứ Hai 02/11 | Từ chối: nộp không đủ 3 ngày làm việc (nhân viên không được miễn) | CR02-05, TL-02 |
| AC-15 | An có đơn chờ duyệt từ thứ Sáu 06/11 đến thứ Bảy 07/11 | An nộp đơn từ thứ Bảy 07/11 đến thứ Ba 10/11 | Từ chối: trùng ngày (thứ Bảy 07/11 thuộc cả hai đơn) | CR02-07, TL-10 |
| AC-16 | An còn 2 ngày phép | An nộp đơn từ thứ Sáu 06/11 đến thứ Ba 10/11 (3 ngày làm việc) | Từ chối: vượt số ngày phép còn lại | CR02-07 |
| AC-17 | An còn 2 ngày phép, có đơn chờ duyệt với `days` đã lưu bằng 3 | Cường duyệt đơn | Duyệt không thành công; đơn vẫn chờ duyệt; số ngày phép không đổi | CR02-07, TL-13 |
| AC-18 | | An nộp đơn từ thứ Ba 03/11 đến thứ Hai 16/11 (quá 5 ngày và nộp không đủ 3 ngày) | Từ chối với đúng một lý do: quá 5 ngày làm việc. Lý do hiện ở vùng báo lỗi | CR02-06, TL-11, TL-12, TL-18 |
| AC-19 | Đơn của An nộp 02/11 cho thứ Sáu 06/11, đã tạo hợp lệ. Hôm nay là thứ Năm 05/11 | Cường duyệt đơn | Duyệt thành công, không kiểm lại hạn 3 ngày; số ngày phép của An giảm 1 | TL-13 |
| AC-20 | Đơn tạo trước CR-02, chờ duyệt, từ thứ Sáu 06/11 đến thứ Hai 09/11, `days` đã lưu bằng 4 | Cường duyệt đơn | Số ngày phép của An còn 6; cột "Số ngày" vẫn hiện 4 | CR02-01, TL-15 |

### 5. Ngoài phạm vi
- Nghỉ nửa ngày, nghỉ theo giờ (TL-19); gửi email; màn hình sửa danh sách ngày lễ (TL-16); thêm màn hình mới (TL-18).
- Quản lý nộp đơn thay người khác (TL-03); việc quản lý tự duyệt đơn của mình (TL-05).

### 6. Điều chưa quyết
| Mã | Điều chưa quyết | Nhãn | Nguồn |
|---|---|---|---|
| U-01 | Ngày Phòng Nhân sự gửi danh sách ngày lễ còn lại của năm 2027. Không chặn AC nào | UNKNOWN | CR02-08, CL-01 |

### 7. Phân tích ảnh hưởng
#### Quy tắc nghiệp vụ trong code
| Mã | Quy tắc | Nơi | Test bảo vệ |
|---|---|---|---|
| R-01 | Số ngày nghỉ bằng số ngày lịch, gồm cả hai đầu | `server/routes/leave-requests.js:3-8` | `tests/unit/leave-days.test.js:5-15` |
| R-02 | Trùng ngày xét theo ngày lịch; không vượt số ngày phép, lúc nộp và lúc duyệt | `leave-requests.js:81-96`, `:125-128` | Không có |
| R-03 | Duyệt trừ `days` đã lưu trong một giao dịch | `leave-requests.js:130-143` | `tests/api/leave-requests.test.js:27` |

#### Bảng ảnh hưởng
| Hạng mục | Nơi | Hiện trạng | Tác động | Mức |
|---|---|---|---|---|
| Hàm đếm ngày | `leave-requests.js:3-8` | Ngày lịch | BR-01, BR-02 | Phải sửa |
| Luồng tạo đơn | `leave-requests.js:69-109` | Có định dạng, trùng ngày, phép; `created_at` UTC (`:103`) | BR-03 đến BR-07, BR-10 | Phải sửa |
| Ngày lễ | `db/schema.sql`, `db/seed.sql` | Chưa có bảng | BR-02 | Phải sửa |
| Duyệt đơn | `leave-requests.js:111-146` | Trừ `days` đã lưu | BR-09, BR-11, BR-12 | Cần kiểm |
| Giao diện | `client/src/App.jsx:174`, `:195` | Hiện `error` và `item.days` | BR-13 | Không ảnh hưởng |

#### Test và cấu hình có thể hỏng
- `tests/unit/leave-days.test.js:13-15`: kỳ vọng thứ Sáu 30/01/2026 đến thứ Hai 02/02/2026 là 4 ngày; theo BR-01 là 2.
- `tests/api/leave-requests.test.js:12-17`, `tests/e2e/approve-leave-request.spec.js:21-33`: dùng 04/03/2030 đến 06/03/2030 (3 ngày); vẫn đạt. Test API còn lại không tạo đơn.
- `stryker.config.json:5`: ghim `leave-requests.js:4-8`; phải sửa theo hàm đếm ngày.

#### Câu hỏi cho phần B
- Ngày lễ lưu ở đâu; test đặt "hôm nay" thế nào (mọi AC tạo đơn phụ thuộc ngày hiện tại).
- Mã trạng thái của 3 lỗi mới; có đổi API contract không (INFERENCE: chưa chắc).

## Phần B: thiết kế và API contract

Trạng thái: Đã duyệt
Người duyệt: Giảng viên (vai Tech Lead)
Ngày duyệt: 26/10/2026

Viết bởi: Giảng viên (vai Tech Lead), 25/10/2026. Đầu vào: phần A đã duyệt (BR, AC, mục 7 "Phân tích ảnh hưởng"). Tech Lead duyệt phần này ở cổng duyệt của bước 4 (Lab 4B).

### B1. CR-02 có làm đổi API contract không?

**Kết luận (leader chốt 25/10/2026):** CR-02 KHÔNG đổi hình dạng của API contract. CR-02 đổi hành vi ở 3 điểm (bảng B1.2). Ba lỗi từ chối mới dùng mã 400. Client hiện có (`client/src/App.jsx`) không cần sửa.

Repo chưa có tài liệu API contract. Bảng B1.1 trích contract hiện hành từ code (`server/routes/leave-requests.js`, `server/app.js`) để đối chiếu.

#### B1.1 Hình dạng contract: trước và sau CR-02

| Hạng mục | Trước CR-02 | Sau CR-02 | Đổi hình dạng? |
|---|---|---|---|
| `POST /api/leave-requests`: request | Header `X-User-Id`. Body `startDate`, `endDate` (YYYY-MM-DD), `reason` (không bắt buộc) | Giữ nguyên | Không |
| `POST /api/leave-requests`: thành công | 201. Đối tượng đơn có 12 trường: `id`, `userId`, `userName`, `startDate`, `endDate`, `days`, `reason`, `status`, `createdAt`, `decidedBy`, `decidedByName`, `decidedAt` | Giữ nguyên 12 trường | Không |
| `POST /api/leave-requests`: lỗi | 400, 401, 409. Body `{ "error": "<tiếng Việt>" }` | Cùng tập mã 400, 401, 409. Cùng dạng body | Không |
| `GET /api/leave-requests` | Danh sách đơn, mỗi đơn 12 trường như trên | Giữ nguyên | Không |
| `POST /api/leave-requests/:id/approve`, `/reject` | 200, 403, 404, 409 | Giữ nguyên | Không |
| `GET /api/me` | Có `leaveBalance` | Giữ nguyên | Không |

#### B1.2 Hành vi đổi

| # | Điểm đổi | Trước CR-02 | Sau CR-02 | Ảnh hưởng tới client |
|---|---|---|---|---|
| H1 | Ý nghĩa của `days` (trong response của `POST` và `GET`, và `leaveBalance` sau khi duyệt) | Số ngày lịch | Đơn nộp sau CR-02: số ngày làm việc. Đơn cũ giữ số đã lưu (TL-15) | Cùng kiểu số, giá trị khác với cùng khoảng ngày. Giao diện chỉ hiện giá trị |
| H2 | Điều kiện từ chối của `POST /api/leave-requests` | Ngày sai định dạng, ngày kết thúc trước ngày bắt đầu, trùng ngày, vượt số ngày phép | Thêm 3 điều kiện: không có ngày làm việc nào; quá 5 ngày làm việc; nộp không đủ hạn (BR-10) | Đơn từng nhận (201) nay có thể bị từ chối. Lỗi mới dùng mã và dạng body đã có |
| H3 | Kết quả của `POST` phụ thuộc ngày hiện tại (giờ Việt Nam, B2.3) | Không phụ thuộc | Cùng một body có thể nhận hôm nay và bị từ chối ngày mai (BR-05, BR-06) | Client không đoán trước được kết quả nếu không biết hạn nộp |

#### B1.3 Mã trạng thái của 3 lỗi mới

Quyết định: **400** cho cả 3 lỗi mới. Thứ tự kiểm theo BR-10.

| Lỗi mới | Mã | Lý do |
|---|---|---|
| Không có ngày làm việc nào | 400 | Ngày chọn trong đơn không dùng được; cùng loại với "ngày kết thúc trước ngày bắt đầu" (400, `leave-requests.js:75-77`) |
| Quá 5 ngày làm việc | 400 | Như trên |
| Nộp không đủ hạn; hoặc quản lý chọn ngày bắt đầu trước ngày nộp | 400 | Như trên |

Quy ước hiện có trong code: 400 là lỗi ở chính các ngày của đơn (định dạng, thứ tự). 409 là đơn xung đột với dữ liệu khác (trùng đơn, vượt số ngày phép). Giao diện dùng chung `callApi` (`client/src/App.jsx:11-23`): mọi mã khác 2xx hiện trường `error`, nên giao diện không phân biệt 400 và 409.

#### B1.4 Cách định nghĩa contract

Contract là hình dạng: đường dẫn, phương thức, trường, tập mã trạng thái, dạng lỗi. Ba lỗi từ chối mới là thay đổi hành vi mà khách yêu cầu (CR02-04, CR02-05, CR02-06); ghi H1 đến H3 vào phần B và `review.md`. Cách định nghĩa khác (contract gồm cả điều kiện từ chối) đã bị loại: Lab 4B sẽ không còn "giữ nguyên contract" và phải đặt phiên bản mới. Rủi ro còn lại: client ngoài repo (nếu có) nhận 400 cho đơn từng nhận (B5, mục 3).

### B2. Thiết kế

#### B2.1 Dữ liệu

- Thêm bảng `holidays`: `date TEXT PRIMARY KEY` (dạng YYYY-MM-DD), `name TEXT NOT NULL`.
- Nạp 3 ngày lễ của CR02-03 ở `db/seed.sql`: 2026-11-20, 2026-12-31, 2027-01-01.
- Không viết lệnh chuyển dữ liệu. Sửa `db/schema.sql` và `db/seed.sql`; nạp lại bằng `npm run seed`, như quy ước của repo.
- Không đổi bảng `leave_requests`. Cột `days` giữ kiểu số thực (`db/schema.sql:16`).
- Đơn đã tạo giữ nguyên `days` (TL-15, BR-12). Không tính lại.

#### B2.2 Hàm quy tắc nghỉ phép: một file riêng `server/leave-rules.js`

Mọi hàm quy tắc nằm trong MỘT file: **`server/leave-rules.js`**. File chỉ chứa hàm quy tắc: không đọc DB, không dùng Express, không gọi `new Date()` (nhận ngày và giờ qua tham số).

Lý do: Stryker ở Lab 4C trỏ `mutate` vào cả file `server/leave-rules.js`. Mọi mutant sinh ra đều thuộc quy tắc nghỉ phép, và `stryker.config.json` không còn ghim số dòng (bỏ bẫy `leave-requests.js:4-8`).

| Hàm | Việc | Quy tắc |
|---|---|---|
| `isWorkingDay(date, holidays)` | Đúng khi `date` là thứ Hai đến thứ Sáu và không thuộc `holidays` (`Set` chuỗi YYYY-MM-DD). Thứ lấy bằng `getUTCDay()`, như cách `countLeaveDays` dùng UTC hiện nay | BR-01 |
| `countLeaveDays(startDate, endDate, holidays = new Set())` | Đếm ngày làm việc từ `startDate` đến `endDate`, gồm cả hai đầu | BR-01, BR-02 |
| `countWorkingDaysBetween(submitDate, startDate, holidays)` | Đếm ngày làm việc nằm giữa hai ngày, không gồm hai đầu; bằng 0 khi không có ngày nào nằm giữa | BR-05 |
| `exceedsMaxDays(days)` | Đúng khi `days` lớn hơn `MAX_LEAVE_DAYS` | BR-04 |
| `isNoticeExempt(role)` | Đúng khi `role` là `manager` (ngoại lệ của quản lý) | BR-07 |
| `checkNotice({ role, today, startDate, holidays })` | Trả về `null` khi đạt. Trả về `'start-before-today'` (quản lý, `startDate` trước `today`) hoặc `'too-late'` (nhân viên, dưới `MIN_NOTICE_WORKING_DAYS` ngày làm việc giữa `today` và `startDate`) | BR-05, BR-07 |
| `todayInVietnam(now)` | Ngày YYYY-MM-DD theo giờ Việt Nam (UTC+7) của `now` (đối tượng `Date`) | BR-06 |

Hằng số của file: `MAX_LEAVE_DAYS = 5`, `MIN_NOTICE_WORKING_DAYS = 3`.

- `isValidDateString` ở lại `server/routes/leave-requests.js`: đó là kiểm định dạng đầu vào, không phải quy tắc nghỉ phép.
- `countLeaveDays` chuyển từ `routes/leave-requests.js` sang file mới. Sửa import của `tests/unit/leave-days.test.js` cùng commit. KHÔNG giữ lại bản re-export ở route (YAGNI).

#### B2.3 Nguồn ngày nộp và múi giờ

- Nguồn ngày nộp: đồng hồ của server tại lúc nhận request. Không lấy từ body hay header, vì nhân viên không tự chọn ngày nộp (TL-06, BR-06).
- Múi giờ: `todayInVietnam(now)` cộng 7 giờ vào `now`, rồi cắt phần ngày YYYY-MM-DD (UTC+7, TL-06). Chỉ xét ngày; không có giờ cắt trong ngày.
- Đồng hồ thay được: `createApp(db, { now })` rồi `createLeaveRequestsRouter(db, { now })`. Mặc định `now = () => new Date()`. Chữ ký này là nội bộ, không phải API contract. Lời gọi cũ `createApp(db)` chạy như trước.
- Lý do: các AC tạo đơn đều phụ thuộc "hôm nay" (ví dụ AC-08, AC-09, AC-10) và chỉ kiểm tất định được khi test đặt được `now`. Hiện trạng: các hàm dùng `new Date()` trực tiếp.
- `created_at` ghi `now().toISOString()`. Giá trị không đổi hình dạng.

#### B2.4 Luồng `POST /api/leave-requests` sau CR-02

Route giữ việc đọc DB, ánh xạ mã lý do sang thông báo và mã HTTP. Các quyết định quy tắc nằm ở `server/leave-rules.js`.

| Bước | Việc | Kết quả khi vi phạm | Nguồn |
|---|---|---|---|
| 1 | Kiểm định dạng `startDate`, `endDate` | 400 (giữ nguyên) | `leave-requests.js:72-74` |
| 2 | Kiểm `endDate` không trước `startDate` | 400 (giữ nguyên) | `leave-requests.js:75-77` |
| 3 | Đọc bảng `holidays` thành `Set` | | BR-02 |
| 4 | `days = countLeaveDays(startDate, endDate, holidays)`. Nếu `days` bằng 0 | 400, "Đơn không có ngày làm việc nào." | BR-03 |
| 5 | `exceedsMaxDays(days)` | 400, "Đơn nghỉ tối đa 5 ngày làm việc liên tiếp. Đơn của bạn có {days} ngày làm việc." | BR-04 |
| 6 | `checkNotice({ role: req.user.role, today: todayInVietnam(now()), startDate, holidays })`, kết quả `'too-late'` | 400, "Đơn phải nộp trước ngày bắt đầu nghỉ ít nhất 3 ngày làm việc." | BR-05 |
| 6b | Như bước 6, kết quả `'start-before-today'` | 400, "Ngày bắt đầu nghỉ không được trước ngày nộp đơn." | BR-07 |
| 7 | Kiểm trùng ngày theo ngày lịch | 409 (giữ nguyên) | BR-08, `leave-requests.js:81-91` |
| 8 | Kiểm `days` không vượt số ngày phép còn lại | 409 (giữ nguyên) | BR-09, `leave-requests.js:93-96` |
| 9 | Ghi đơn với `days` là số ngày làm việc | 201 | BR-01 |

- Chữ thông báo do bên phát triển soạn (TL-12). Các thông báo trên là đề xuất; tiếng Việt, nêu rõ lý do.
- Mỗi lần vi phạm chỉ trả một lý do: bước nào gặp trước thì trả (BR-10).
- Đọc `holidays` ở mỗi lần `POST`. Bảng nhỏ, không cache, để thêm ngày lễ không cần khởi động lại server.

#### B2.5 Phần không đổi

- `POST /:id/approve`: trừ `request.days` đã lưu (`leave-requests.js:130-143`). Đơn cũ trừ số ngày lịch đã lưu (TL-15). Phép kiểm tra `request.days > leave_balance` giữ nguyên (AC-17).
- `POST /:id/reject`, `GET /`, `GET /api/me`: không đổi.
- `client/`: không đổi. Cột "Số ngày" hiện `item.days`; thông báo lỗi hiện ở vùng báo lỗi có sẵn (TL-18).

#### B2.6 Tệp dự kiến sửa

| Tệp | Việc |
|---|---|
| `server/leave-rules.js` (mới) | 7 hàm quy tắc và 2 hằng số (B2.2) |
| `server/routes/leave-requests.js` | Bỏ `countLeaveDays`; luồng `POST` gọi hàm quy tắc; nhận `now` |
| `server/app.js` | Truyền `now` vào router |
| `db/schema.sql`, `db/seed.sql` | Bảng `holidays` và 3 dòng dữ liệu |
| `stryker.config.json` | `mutate` thành `["server/leave-rules.js"]` (cả file, không ghim dòng) |
| `CLAUDE.md` | Mục "Bẫy của repo": bỏ dòng ghim số dòng của Stryker; thêm `server/leave-rules.js` |
| `tests/unit/leave-days.test.js` | Sửa import. Sửa ca "qua cuối tháng": thứ Sáu 30/01/2026 đến thứ Hai 02/02/2026 từ 4 xuống 2 |
| `tests/unit/leave-rules.test.js` (mới) | Test cho 7 hàm theo bảng quyết định và bảng giá trị biên (Lab 4C) |
| `tests/api/`, `tests/e2e/` | Thêm test theo AC (Lab 4C). Test API hiện có dùng ngày 2030 nên vẫn đạt |

### B3. Kiểm chứng

| Việc | Cách làm |
|---|---|
| Ghi lại hành vi hiện tại trước khi sửa | Viết characterization test cho `countLeaveDays` (ngày lịch) và cho `POST` (201, 400, 409) |
| Kiểm hàm quy tắc | Test đơn vị cho từng hàm của `server/leave-rules.js`, phủ bảng quyết định (10 hàng và bảng "Sau hạn nộp") và bảng giá trị biên (5 hàng) |
| Kiểm luồng `POST` | Test API đặt `now` cố định; phủ thứ tự kiểm BR-10 (AC-18) và múi giờ (AC-09) |
| Mutation testing (Lab 4C) | `npm run mutation` trỏ `server/leave-rules.js`. [Inference] Số mutant tăng so với 6 mutant hiện nay; chưa đo |
| Lệnh kiểm tra của repo | `npm test`, `npm run test:e2e`, `npm run lint` đều đạt |

### B4. Rủi ro và quay lui

| Rủi ro | Cách giảm |
|---|---|
| Chuyển `countLeaveDays` làm hỏng import của test cũ | Sửa import trong cùng commit; chạy `npm test` trước khi commit |
| Phòng Nhân sự chưa gửi ngày lễ 2027: hệ thống chỉ loại thứ Bảy, Chủ nhật, có thể trừ thừa ngày phép | Khách đã chấp nhận (TL-16). Ghi vào `release-note.md` |
| Client ngoài repo nhận 400 cho đơn từng nhận (H2) | Xác nhận ở B5. Thông báo client trước khi phát hành |
| Kết quả `POST` phụ thuộc ngày (H3), dễ làm test chập chờn | Test luôn đặt `now`. KHÔNG ĐƯỢC dùng ngày thật của máy trong test |

Quay lui: hoàn tác các commit của CR-02, rồi chạy `npm run seed`. Bảng `holidays` còn lại trong DB cũ không ảnh hưởng schema cũ.

### B5. Việc Tech Lead quyết ở cổng duyệt

1. Xác nhận kết luận B1 (leader đã chốt): hình dạng contract không đổi; hành vi đổi ở H1 đến H3; 3 lỗi mới dùng mã 400.
2. Xác nhận nguồn ngày nộp và múi giờ (B2.3).
3. Xác nhận có client ngoài giao diện của repo hay không (rủi ro H2).
4. Xác nhận file `server/leave-rules.js` và danh sách 7 hàm (B2.2).
5. Xác nhận truyền đồng hồ qua `createApp(db, { now })` (B2.3).
