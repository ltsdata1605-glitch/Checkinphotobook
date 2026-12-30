/* Địa chỉ máy chủ Claude của cửa hàng (thư mục may-chu/). Để trống thì app tự chọn mẫu và lời chúc ngay trên máy.
   tramIn: máy chủ trạm in (thư mục may-chu-in/), để trống thì tắt. taiTram: trang tải app Tools (có sẵn Trạm in, tự cập nhật), để trống thì trang không hiện.
   Đổi ở đây thì đổi cả connect-src trong index.html và tram.html. Không bao giờ ghi khóa API hay mã nhân viên vào kho mã này. */
const CAU_HINH = { mayChu: 'https://anh-xuan.lts-truongson.workers.dev', tramIn: 'https://tram-in.lts-truongson.workers.dev', taiTram: 'https://github.com/ltsdata1605-glitch/insticker-offline-releases/releases/latest', tenKy: 'Đăng Khoa' }; // tenKy: chữ ký có sẵn trên ảnh mới
