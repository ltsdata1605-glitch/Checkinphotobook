# Ảnh Xuân Điện Máy Xanh

Web app ghép khung Tết, Valentine lên ảnh khách chụp tại cửa hàng rồi in ngay. Thiết kế cho iPhone, thêm được ra màn hình chính, dùng được khi mất mạng.

## Đưa lên GitHub Pages

Settings > Pages > Source: "Deploy from a branch" > chọn nhánh mặc định, thư mục `/ (root)` > Save. Không cần build.

Mỗi lần sửa file nào, tăng `BAN` trong `sw.js`, nếu không máy nhân viên vẫn dùng bản cũ.

## Quyền riêng tư

- Ảnh, tên, số điện thoại chỉ nằm trong IndexedDB của máy đang dùng. Không có máy chủ, không thống kê, không thư viện tải từ ngoài.
- `Content-Security-Policy` trong `index.html` chặn mọi kết nối tới tên miền khác. Đừng nới dòng này.
- Nhận diện gương mặt và làm đẹp chạy trên máy (face-api trong `vendor/`).
- Kho mã này công khai: không đưa ảnh khách vào đây.

## Các file

| File | Việc |
|---|---|
| `app.js` | Luồng khách, ảnh, chỉnh sửa, in và lưu |
| `ve.js`, `mau.js` | Vẽ khung, hiệu ứng, chữ, logo. Thêm mẫu: thêm một dòng vào bảng `M` trong `mau.js` |
| `dep.js` | Xóa khuyết điểm, mịn da, sáng da, giảm quầng thâm |
| `kho.js` | Lưu khách và ảnh trên máy |
| `xuat.js` | Khổ giấy, ghép A4, PDF, chia sẻ, in |
| `loichuc.js` | Câu chúc |
| `logo.js` | Logo dạng nét vector |
| `sw.js`, `manifest.webmanifest` | Chạy ngoại tuyến, cài ra màn hình chính |

## In

iPhone: app mở bảng Chia sẻ của iOS với file ảnh (hoặc PDF khi ghép A4), chọn "In" để in qua AirPrint. Máy tính và Android: mở hộp thoại in của trình duyệt.

## Bản quyền phông và thư viện

Phông Google Fonts theo SIL OFL 1.1. UTM Thiên An: tác giả ghi miễn phí cho mọi người. face-api: MIT. Các phông thư pháp chưa rõ giấy phép không đưa vào đây.
