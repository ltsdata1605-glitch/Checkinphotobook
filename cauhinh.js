/* Địa chỉ máy chủ Claude của cửa hàng (thư mục may-chu/). Để trống thì app tự chọn mẫu và lời chúc ngay trên máy.
   tramIn: máy chủ trạm in (thư mục may-chu-in/), để trống thì tắt. taiTram: đường dẫn tải bộ cài app Trạm in cho Windows, để trống thì trang không hiện.
   Đổi ở đây thì đổi cả connect-src trong index.html và tram.html. Không bao giờ ghi khóa API hay mã nhân viên vào kho mã này. */
const CAU_HINH = { mayChu: 'https://anh-xuan.lts-truongson.workers.dev', tramIn: 'https://tram-in.lts-truongson.workers.dev', taiTram: 'tai/Cai-Tram-In-1.1.0.exe', banTram: '1.1.0', tenKy: 'Đăng Khoa' }; // tenKy: chữ ký có sẵn trên ảnh mới
