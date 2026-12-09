# client/

- Mọi lời gọi API đi qua `callApi` trong `src/App.jsx`. Mã khác 2xx hiện trường `error` ở vùng báo lỗi có sẵn; không thêm màn hình báo lỗi riêng.
- Cột ngày hiện dạng `YYYY-MM-DD`. Cột "Người duyệt", "Ngày duyệt" của đơn chờ duyệt hiện "Chưa có", không hiện `null`, `undefined` hay ô trống (T-02).
- Giao diện là một trang trong `src/App.jsx`; kiểu chữ, màu nằm ở `src/styles.css`.
