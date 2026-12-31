# PhotoGif 910

Web app ghép khung Tết, Valentine lên ảnh khách chụp tại cửa hàng rồi in ngay. Thiết kế cho iPhone, thêm được ra màn hình chính, dùng được khi mất mạng.

## Đưa lên GitHub Pages

Settings > Pages > Source: "Deploy from a branch" > chọn nhánh mặc định, thư mục `/ (root)` > Save. Không cần build.

Mỗi lần sửa file nào, tăng `BAN` trong `sw.js`, nếu không máy nhân viên vẫn dùng bản cũ. Phông, thư viện và biểu tượng nằm ở kho riêng (`BEN`), không tải lại khi cập nhật. Thay nội dung một file trong `BEN` mà giữ nguyên tên thì tăng thêm `LAN`.

Lúc cài, `sw.js` gộp mọi file mã trong `index.html` thành một file `gop.js` ngay trên máy (hàm `gop`) để mở app nhanh. Kho mã vẫn để từng file riêng. Thêm file mã mới thì thêm thẻ `<script src="ten.js"></script>` trong `index.html` và tên file vào `TEP`.

## Claude tự động

Khi thêm ảnh, Claude xem ảnh thu nhỏ rồi chọn mẫu, viết lời chúc và chỉnh màu. Trang tĩnh không giữ được khóa API nên cần máy chủ nhỏ trong `may-chu/` (Cloudflare Worker).

1. `cd may-chu && npm install && npx wrangler deploy`
2. Trên Cloudflare, mở Worker `anh-xuan` > Settings > Variables and Secrets, thêm hai Secret: `ANTHROPIC_API_KEY` và `MA_NHAN_VIEN` (mã nhân viên nhập trong app, nên dài từ 10 ký tự).
3. Ghi địa chỉ Worker vào `cauhinh.js` và thêm vào `connect-src` trong `index.html`.

Chưa nối máy chủ, hoặc máy chủ lỗi, app vẫn tự chọn mẫu và lời chúc có sẵn. Làm đẹp mặc định tắt: tìm gương mặt nặng, chỉ chạy khi nhân viên bấm "Tự động làm đẹp" hoặc mở Ảnh thẻ.

## Lịch

`lich.js` tính ngày âm (múi giờ Việt Nam), ngày lễ và vẽ trang lịch. Sửa tên lễ ở `LE_D` (dương lịch), `LE_A` (âm lịch); số 1 là ngày nghỉ. Mẫu cổ truyền ở `MAU`, 74 mẫu còn lại ở `lichmoi.js` (mỗi mẫu một dòng trong `DS`), gồm ba nhóm Lịch xưa, Cổ điển, Màu xưa.

## Mẫu ảnh

`mau.js` và `ve.js` chứa mẫu Tết, Valentine, ông bà. `maumoi.js` chứa 50 kiểu dàn trang hiện đại (`KIEU`) và 15 thể loại đời sống (`LOAI`), mỗi thể loại 50 mẫu. `mauxua.js` thêm 134 mẫu: Lịch bloc xưa, Tết xưa, Cổ điển, Cổ xưa, Màu ảnh xưa, Hiện đại mới.

## Lịch nghệ thuật và hình nền

- `nghe.js` vẽ 10 mẫu lịch tháng (`MAU`, mỗi mẫu một hàm cùng tên trong `VE`): Bắc Âu, Tết đỏ vàng kim, ảnh gia đình, tranh màu nước, doanh nhân có ô 3 mục tiêu, cả năm một tờ, nền điện thoại 2160 x 3840, nền máy tính 3840 x 2160, thương hiệu shop, dê đất sét.
- Thứ, ngày âm và ngày nghỉ lễ lấy từ `lich.js`, không gõ tay trong mẫu nào. Câu có sẵn chứa `{n}` thì đổi theo năm đang chọn.
- Mẫu thương hiệu: đổi tên shop, ngành hàng, hai màu, logo. Chữ tự đổi trắng hoặc đậm theo màu nền cho dễ đọc.
- Mẫu ảnh gia đình mặc định giữ nguyên ảnh gốc: không làm đẹp, không chỉnh màu, không làm nét thêm. Nút Canh mặt chỉ dò khuôn mặt khi bấm.
- Hai tranh `icons/lich-cafe.webp`, `icons/lich-de.webp` do mã trong `nguon-hinh/` tự dựng, không lấy từ nơi khác. App không tải thư mục này. Đổi tranh thì đặt tên mới và sửa trong `nghe.js`, `sw.js`.

## Lịch bloc xưa và bao lì xì

- `bloc.js` vẽ tờ lịch bloc giấy mỏng kiểu 1990, 1992 cho bất kỳ ngày nào: 14 mẫu (`MAU`), ba kiểu là một tờ, tờ có ảnh khách, cả cuốn treo trên bìa. Mỗi ngày một câu ca dao, tục ngữ (`CAU`).
- `lixi.js` vẽ bao lì xì 12 mẫu. Bản in là tờ trải phẳng 100 x 283 mm, mỗi tờ A4 được 2 bao: cắt theo viền, gấp theo nét đứt, dán hai tai.
- `xuong.js` là khung chung cho hai màn hình này và Lịch nghệ thuật: xem trước, chọn mẫu, chữ, dựng bản in. Lựa chọn lần trước nằm trong localStorage.

## Viết giúp

`viet.js` gắn nút "Viết giúp" vào mọi ô chữ. Gõ vài chữ như "mẹ 60 tuổi" là có ngay 8 câu soạn trên máy, không cần mạng. Đã nối Claude thì đường `/viet` của `may-chu/` viết thêm 6 câu và sửa được câu nhân viên tự gõ. Thêm chủ đề ở bảng `CD`, gắn vào ô mới bằng `Viet.gan('id ô', {ten, loai, dip})` ở cuối `xuong.js`.

## Các bước trong hộp thoại

`buoc.js` chia hộp thoại thành từng bước: bọc mỗi phần trong `<section data-buoc="Tên bước">` là có thanh bước và nút Tiếp. Nút tạo bản in chỉ hiện ở bước cuối.

## Thiệp tặng quà

`thiep.js` chứa lời chúc (`CHUC`, theo dịp và cách xưng hô), tiêu đề và 50 mẫu thiệp đầu (`DS`). `thiepmoi.js` thêm 10 kiểu trình bày, mỗi dịp 40 mẫu, và chia nhóm kiểu (`Thiep.NHOM`). Thiệp gấp đôi in một mặt trên A4 rồi gấp hai lần.

## Tranh thư pháp và liễn Tết

`tranh.js` vẽ tất cả bằng canvas, không dùng ảnh có sẵn: 100 mẫu tranh (`MAU`, chia theo `NHOM`) và 13 hình liễn (`HINH`) nhân 12 chất liệu (`KIEU`). `tranhui.js` là màn hình làm và in. Tranh in từ A6 tới A2, liễn in 1, 2, 4 tấm mỗi tờ hoặc khổ lớn. Khổ lớn chia thành nhiều tờ A4 để cắt rồi dán ghép. Nạp phông thư pháp của cửa hàng trong Cài đặt thì mẫu tự dùng phông đó.

`cautranh.js` chứa 200 câu nhỏ cho tranh, chia 10 chủ đề. Đổi chữ lớn thì câu nhỏ đổi theo: lấy ngay câu có sẵn, rồi Claude (đường `/cau` của `may-chu/`) viết 5 câu mới. Câu nhân viên tự gõ thì giữ nguyên.

`khomau.js` là hộp "Xem tất cả mẫu" dùng chung cho mọi tính năng, chỉ vẽ mẫu đang hiện trên màn hình.

## Ghép ảnh, ảnh thẻ, hàng chờ in

- `ghep.js`: cách xếp 2 đến 9 ảnh (`BO`, mỗi chữ cái là một ô), kiểu viền, cỡ ảnh thẻ (`THE`), xếp nhiều khổ lên cùng tờ giấy (`xep`).
- `nguoi.js`: tách người khỏi nền ngay trên máy, dùng mô hình MediaPipe Selfie Segmentation (Apache 2.0) trong `vendor/nguoi-model.js`.
- `tienich.js`: ba màn hình tương ứng. Hàng chờ nằm trong IndexedDB, bảng `cho`.

## Trạm in: điện thoại gửi, laptop in

- `tram.html`, `tram.js`, `tram.css`: trang mở trên laptop nối với máy in. Nhận bản in, in lần lượt, giữ 12 giờ để in lại.
- `cau.js`: gửi và nhận bản in theo từng phần, tự gửi lại khi mạng rớt. Bản in vừa dựng xong là gửi sẵn (`som`), bấm In (`gui`) chỉ còn báo máy chủ một tiếng. Đóng màn hoặc đổi ảnh thì xóa ảnh gửi sẵn (`thoi`). Máy đang bật tiết kiệm dữ liệu thì không gửi sẵn.
- `tram-in.bat`: mở trạm in bằng Chrome hoặc Edge ở chế độ in thẳng (`--kiosk-printing`). Ở chế độ này khổ giấy lấy theo mặc định của máy in, không theo `@page`.
- `may-chu-in/`: Worker `tram-in` (Durable Object). Bản in bị xóa khi laptop in xong, chưa in thì xóa sau 12 giờ; ảnh gửi sẵn mà không bấm In thì xóa sau 30 đến 45 phút. Máy chủ báo từng phần vừa tới (`co`) và báo bản mới kèm cả nội dung (`moi`, `viec`), nên laptop tải song song với lúc điện thoại gửi. Mã nhân viên do Worker `anh-xuan` kiểm tra nên không có bí mật riêng. Đưa lên: `cd may-chu-in && npm install && npx wrangler deploy`.

Trên điện thoại: Cài đặt > In qua laptop.

### Trạm in trong app Tools

Trạm in nay là một chức năng của app Tools (repo `insticker-offline`, thư mục `electron/tramIn*.ts` và `src/features/tram-in/`): không cần cài đặt, tự cập nhật, có màn cấu hình và danh sách đợi in, dùng chung máy chủ `may-chu-in/`. Trang chính và `tram.html` mời tải Tools qua `taiTram` trong `cauhinh.js`. Đổi đường dẫn hay khuôn dữ liệu của máy chủ trạm in thì phải sửa cả bên Tools.

### App Trạm in cũ cho Windows (`tram-in-app/`), không ra bản mới nữa

App Electron mở trang `tram.html`, thêm phần in thẳng (tự chọn máy in thật, bỏ qua máy in ảo như WPS PDF; có nhiều máy thì chọn ở màn hình chính, khổ giấy theo từng bản in, báo khi máy in lỗi), nằm cạnh đồng hồ và tự chạy khi mở máy. Sửa giao diện thì sửa `tram.html`, `tram.js` như thường, laptop tự nhận bản mới. Chỉ cần đóng gói lại khi sửa `main.js`, `preload.js` hoặc `mayin.js`.

`mayin.js` giữ loại giấy và chất lượng in riêng cho trạm: cất khối cài đặt (DEVMODE) của driver theo từng máy in và khổ giấy, nạp lại trước mỗi lần in.

Đóng gói: `cd tram-in-app && npm install --force && npm run build` (cần `makensis` 3), ra tệp trong `tram-in-app/dist/`. Bản cuối là `tai/Cai-Tram-In-1.1.0.exe`, giữ lại cho máy còn dùng.

Thử với trang khác: `TRAM_THU=http://localhost:8611/Checkinphotobook/tram.html npm start`.

## Ảnh nét cao

`xuat.js` dựng ảnh theo từng dải, `nen.js` nén ở luồng riêng, nên xuất được 8K (cạnh dài 7680) dù iPhone giới hạn cỡ canvas. In nhiều trang thì `Xuat.nhieu` dựng hai trang cùng lúc trên máy từ 4 nhân.

## Phông chữ

Phông trong `fonts/` là phông mở (SIL OFL), trừ Thiên An (tác giả ghi miễn phí cho mọi người). Phông có bản quyền thì thêm trong app: Cài đặt > Phông chữ của cửa hàng. Đừng đưa vào kho công khai này.

## Dữ liệu

- Ảnh, tên, số điện thoại lưu trong IndexedDB của máy đang dùng. Chỉ ảnh thu nhỏ được gửi tới Claude, tên và số điện thoại thì không; máy chủ Claude không lưu ảnh. Khi bật in qua laptop, bản in và tên khách nằm tạm trên máy chủ trạm in tới lúc in xong; ảnh lên máy chủ ngay khi bản in dựng xong, trước cả lúc bấm In.
- Kho mã này công khai: không đưa ảnh khách, khóa API hay mã nhân viên vào đây.

## Các file

| File | Việc |
|---|---|
| `app.js` | Luồng khách, ảnh, chỉnh sửa, in và lưu |
| `ve.js`, `mau.js` | Vẽ khung, hiệu ứng, chữ, logo. Thêm mẫu: thêm một dòng vào bảng `M` trong `mau.js` |
| `dep.js` | Xóa khuyết điểm, mịn da, sáng da, giảm quầng thâm |
| `chunhu.js` | Vá lỗi Safari cắt cụt chữ tô màu chuyển |
| `kho.js` | Lưu khách và ảnh trên máy |
| `moanh.js` | Mở, xoay đúng chiều, thu nhỏ ảnh khách ở luồng riêng khi thêm ảnh |
| `icons/bia-1.webp` | Ảnh bìa màn hình trống, chụp sẵn từ mẫu Mai vàng. Đổi ảnh thì đặt tên mới và sửa trong `index.html`, `sw.js` |
| `xuat.js` | Khổ giấy, ghép A4, PDF, chia sẻ, in |
| `loichuc.js` | Câu chúc có sẵn |
| `cauhinh.js`, `may-chu/` | Nối với Claude |
| `logo.js` | Logo dạng nét vector |
| `sw.js`, `manifest.webmanifest` | Chạy ngoại tuyến, cài ra màn hình chính |

## In

iPhone: app mở bảng Chia sẻ của iOS với file ảnh (hoặc PDF khi ghép A4), chọn "In" để in qua AirPrint. Máy tính và Android: mở hộp thoại in của trình duyệt.

## Bản quyền phông và thư viện

Phông Google Fonts theo SIL OFL 1.1. UTM Thiên An: tác giả ghi miễn phí cho mọi người. face-api: MIT. MediaPipe Selfie Segmentation: Apache 2.0. Các phông thư pháp chưa rõ giấy phép không đưa vào đây.
