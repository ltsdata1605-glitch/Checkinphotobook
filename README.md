# Ảnh Tết lấy liền

Ứng dụng ghép khung Tết cho ảnh check-in của khách rồi in tại quầy.

- `index.html`: giao diện. `ve.js`: vẽ khung, hoa, hiệu ứng, chữ ký. `app.js`: nhận ảnh, câu chúc, xuất và in. `kho.js`: kho ảnh, xếp nhiều ảnh lên A4, tạo PDF.
- Mở `index.html` bằng Chrome hoặc Edge là chạy, không cần cài đặt (cần mạng để tải phông chữ). Bản này có nút **In ngay** nhưng dùng câu chúc có sẵn.
- Khi chạy dưới dạng Claude artifact (khai báo `sample: {images: true}`, `downloads`, `assets`, `db`), Claude xem ảnh và viết câu chúc; ảnh được lưu về máy rồi in.
- Kho ảnh: trong Claude, ảnh nằm ở `assets`, danh sách ở `db` (`anh`), chỉ chủ app và người có quyền chỉnh sửa đọc được (quy tắc `read/write: admin` ở gốc, đừng nới vì app công khai). Bản chạy riêng lưu trong trình duyệt của máy.
- Ảnh gốc của khách chỉ nằm trong trang đang mở; ảnh ghép chỉ vào kho khi bấm **Lưu ảnh**. Khi bật "Gửi ảnh cho Claude", một bản thu nhỏ được gửi đi để viết câu chúc.
- Thêm khung: thêm một mục vào mảng `KHUNG` trong `ve.js`. Thêm câu chúc có sẵn: sửa `CHUC` trong `app.js`.
