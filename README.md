# Ảnh Tết lấy liền

Ứng dụng ghép khung Tết cho ảnh check-in của khách rồi in tại quầy.

- `index.html`: giao diện. `ve.js`: vẽ khung, hoa, hiệu ứng, chữ ký. `app.js`: nhận ảnh, câu chúc, xuất và in. `mau.js`: 60 mẫu Tết đỏ, Valentine, chúc ông bà (dạng bảng). `mat.js` và `mat-model.js`: làm mịn da mặt ngay trên máy (face-api 1.7.15 và trọng số, giấy phép MIT). `vni.js`: đổi chữ Unicode sang mã VNI cho phông ông đồ. `kho.js`: kho ảnh, xếp nhiều ảnh lên A4, tạo PDF.
- Mở `index.html` bằng Chrome hoặc Edge là chạy, không cần cài đặt (cần mạng để tải phông chữ). Bản này có nút **In ngay** nhưng dùng câu chúc có sẵn.
- Khi chạy dưới dạng Claude artifact (khai báo `sample: {images: true}`, `downloads`, `assets`, `db`), Claude xem ảnh, chọn mẫu và viết câu chúc; ảnh được lưu về máy rồi in.
- Kho ảnh: trong Claude, ảnh nằm ở `assets`, danh sách ở `db` (`anh`), chỉ chủ app và người có quyền chỉnh sửa đọc được (quy tắc `read/write: admin` ở gốc, đừng nới vì app công khai). Bản chạy riêng lưu trong trình duyệt của máy.
- Ảnh gốc của khách chỉ nằm trong trang đang mở; ảnh ghép chỉ vào kho khi bấm **Lưu ảnh**. Khi bật "Gửi ảnh cho Claude", một bản thu nhỏ được gửi đi để chọn mẫu và viết câu chúc.
- Phông thư pháp "TMC Ong Do" (`ongdo.woff`) và 6 phông `tp-*.woff` là của tác giả khác nên không nằm trong kho mã này; đặt file cạnh `index.html` để dùng, thiếu thì app tự dùng phông Charm. Dòng `unicode-range` trong `index.html` bỏ các dấu câu và chữ số mà phông gán hình trang trí khác.
- Thêm khung: thêm một dòng vào bảng `M` trong `mau.js`. Thêm câu chúc có sẵn: sửa `CHUC` trong `app.js`.
