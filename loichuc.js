/* Thư viện câu chúc. Thêm câu: thêm một dòng vào nhóm phù hợp. */
const LOICHUC = {
  chung: ['Mọi người', [
    'Xuân về trước ngõ, phúc lộc đầy nhà, trẻ già đều vui', 'Năm mới bình an, vạn sự như ý, lộc về đầy tay', 'Tết đến thật tươi, cười thật nhiều, may mắn quanh năm', 'Chúc năm Đinh Mùi an khang, thịnh vượng, việc gì cũng thuận',
    'Xuân sang rộn ràng, tài lộc hân hoan gõ cửa', 'Một năm mới đủ đầy: sức khỏe, niềm vui và những điều tử tế', 'Mai vàng nở rộ, đào thắm khoe sắc, chúc xuân này trọn niềm vui', 'Cung chúc tân xuân, phước lộc đầy nhà, vui tươi cả năm', 'Khép lại năm cũ nhẹ lòng, mở ra năm mới rực rỡ', 'Đầu năm gặp may, giữa năm gặp lộc, cả năm bình an']],
  giadinh: ['Gia đình', [
    'Tết sum vầy, nhà đầy tiếng cười, lộc về khắp lối', 'Cả nhà bên nhau là Tết. Chúc gia đình một năm an vui, mạnh khỏe', 'Năm mới ấm êm, cơm lành canh ngọt, vạn sự hanh thông', 'Nhà là nơi Tết bắt đầu. Chúc cả nhà mình luôn đủ đầy yêu thương',
    'Xuân này có đủ mọi người, vậy là đủ hạnh phúc', 'Chúc cả nhà năm mới: người lớn mạnh khỏe, trẻ con hay cười', 'Đi đâu cũng nhớ về nhà, về nhà là thấy mùa xuân', 'Một tấm hình, một mùa xuân, cả nhà mình bên nhau', 'Gia đình thuận hòa, tài lộc ghé nhà, niềm vui ở lại', 'Bữa cơm đông đủ, tiếng cười rộn rã, Tết của nhà mình']],
  ongba: ['Ông bà', [
    'Kính chúc ông bà phúc như Đông Hải, thọ tựa Nam Sơn', 'Xuân thêm tuổi thọ, nhà thêm tiếng cười con cháu', 'Kính chúc sức khỏe dồi dào, an nhiên đón Tết bên con cháu', 'Tuổi cao, đức dày, xuân này lại vui hơn xuân trước',
    'Con cháu sum vầy, ông bà vui khỏe, Tết nào cũng ấm', 'Kính chúc ông bà sống lâu trăm tuổi, vui vầy cùng cháu con', 'Ông bà mạnh khỏe là lộc xuân lớn nhất của cả nhà', 'Xuân an khang, ông bà khỏe mạnh, con cháu thảo hiền', 'Mái tóc pha sương, nụ cười vẫn ấm như nắng đầu xuân', 'Kính mừng xuân mới, chúc ông bà vạn thọ vô cương']],
  valentine: ['Valentine', [
    'Có nhau là đủ ngọt ngào cho cả những ngày sau', 'Thương nhau hôm nay, thương nhau cả những ngày rất xa', 'Tay nắm chặt tay, mỗi ngày đều là Valentine', 'Gửi người thương: cảm ơn vì đã đến và ở lại',
    'Giữa muôn vàn người, may mắn nhất là gặp được nhau', 'Bên nhau thêm một mùa yêu, thương thêm một chút mỗi ngày', 'Đi cùng nhau, chậm một chút, lâu một chút, mãi một chút', 'Nụ cười của em là mùa xuân của anh', 'Yêu là cùng nhìn về một phía, cùng cười trong một khung hình', 'Hôm nay ngọt ngào, ngày mai vẫn vậy, vì mình có nhau']],
  capdoi: ['Cặp đôi', [
    'Xuân này có nhau, xuân sau vẫn vậy, thương nhau dài lâu', 'Tay trong tay đón Tết, ngọt ngào suốt bốn mùa', 'Chúc hai bạn một năm yêu thương đong đầy, đi đâu cũng có đôi', 'Năm mới thêm yêu, thêm hiểu, thêm nhiều chuyến đi cùng nhau',
    'Tết này có đôi, lộc xuân nhân đôi, niềm vui cũng gấp đôi', 'Mùa xuân đẹp nhất là mùa có người mình thương', 'Cùng nhau đón Tết, cùng nhau già đi thật chậm', 'Hai người, một mùa xuân, muôn điều hạnh phúc']],
  banbe: ['Bạn bè', [
    'Hội mình năm mới: tiền đầy túi, tình đầy tim, cười thả ga', 'Bạn cũ, Tết mới, vui như ngày đầu gặp gỡ', 'Chúc cả hội năm mới bung lụa, việc gì cũng trúng', 'Thêm một mùa xuân, thêm một tấm hình, thêm ngàn kỷ niệm',
    'Tết có bạn, vui có hội, năm mới cùng nhau tỏa sáng', 'Năm mới vẫn chơi với nhau, vẫn cười như chưa hề lớn', 'Bạn bè đông đủ, lì xì no đủ, vui chơi thỏa thích', 'Chúc hội mình năm nay ai cũng xinh, ai cũng giàu, ai cũng vui']],
  embe: ['Em bé', [
    'Chúc bé hay ăn chóng lớn, ngoan ngoãn, cười tươi cả năm', 'Tết này con thêm tuổi mới, thêm nhiều niềm vui mới', 'Bé cưng năm mới khỏe mạnh, má hồng như cánh đào xuân', 'Lì xì đầy túi, tiếng cười đầy nhà, bé ơi mau lớn nha',
    'Mùa xuân của ba mẹ chính là nụ cười của con', 'Năm mới con học giỏi, ngoan hiền, bình an khôn lớn', 'Áo mới xúng xính, má lúm xinh xinh, Tết của bé đây rồi', 'Bé vui là nhà có Tết, bé cười là có mùa xuân']],
  motminh: ['Một mình', [
    'Năm mới rực rỡ theo cách của riêng bạn', 'Chúc bạn xuân này tươi như hoa, lộc về đầy nhà', 'Tuổi mới, máy mới, vận may mới. Tết này thật tươi', 'Đi thật xa, cười thật tươi, năm mới mọi điều như ý',
    'Xuân này rạng rỡ, năm này bứt phá, ngày nào cũng vui', 'Bình an trong lòng, may mắn trong tay, rạng ngời trong nắng', 'Cứ cười thật tươi, mùa xuân sẽ tự tìm đến', 'Năm mới tự tin hơn, vui hơn và hạnh phúc hơn hôm qua']],
  /* dùng cho các thể loại ngoài Tết, mã 'g_' + mã thể loại trong maumoi.js */
  g_giadinh: ['Gia đình', [
    'Nhà là nơi có nhau, bình yên là khi đủ mặt', 'Cả nhà cùng cười, vậy là một ngày thật đẹp', 'Đi đâu cũng được, miễn là cả nhà đi cùng nhau', 'Khoảnh khắc nhỏ hôm nay, kỷ niệm lớn mai sau', 'Thương nhau từ những điều rất nhỏ mỗi ngày', 'Mong nhà mình luôn khỏe mạnh, thuận hòa và nhiều tiếng cười', 'Hạnh phúc là được về nhà và thấy mọi người ở đó', 'Lưu lại hôm nay, để mai này cùng nhau nhìn lại']],
  g_embe: ['Em bé', [
    'Mỗi nụ cười của con là một ngày nắng của ba mẹ', 'Lớn chậm thôi con nhé, để ba mẹ được bế lâu thêm chút nữa', 'Chúc con hay ăn chóng lớn, ngoan ngoãn và luôn vui', 'Bàn tay nhỏ xíu, nắm trọn trái tim cả nhà', 'Con là món quà đẹp nhất của ba mẹ', 'Hôm nay con bé xíu, mai này nhìn lại sẽ thương lắm', 'Cứ hồn nhiên và cười thật tươi con nhé', 'Mong con lớn lên khỏe mạnh, tử tế và hạnh phúc']],
  g_sinhnhat: ['Sinh nhật', [
    'Chúc mừng sinh nhật! Tuổi mới thật vui và thật rực rỡ', 'Thêm một tuổi, thêm nhiều niềm vui và điều ước thành thật', 'Tuổi mới bình an, khỏe mạnh, làm gì cũng thuận', 'Thổi nến, ước nguyện và cười thật tươi nhé', 'Chúc bạn tuổi mới luôn được yêu thương thật nhiều', 'Hôm nay là ngày của bạn, cứ vui hết mình đi', 'Mong mọi điều đẹp nhất sẽ đến trong tuổi mới này', 'Cảm ơn vì bạn đã có mặt trên đời, chúc mừng sinh nhật']],
  g_cuoi: ['Cưới', [
    'Từ hôm nay, mọi con đường mình đều đi cùng nhau', 'Trăm năm một lời hẹn, nắm tay nhau thật chặt', 'Chúc hai bạn đầu bạc răng long, hạnh phúc dài lâu', 'Một mái nhà, hai trái tim, muôn vàn yêu thương', 'Cưới người mình thương, thương người mình cưới', 'Ngày chung đôi, mở đầu cho một hành trình thật đẹp', 'Mong tổ ấm mới luôn ngọt ngào và nhiều tiếng cười', 'Hôm nay đẹp nhất, vì có hai ta']],
  g_capdoi: ['Cặp đôi', [
    'Đi cùng nhau, chậm một chút, lâu một chút', 'Có nhau là đủ cho một ngày thật đẹp', 'Giữa rất nhiều người, thật may vì gặp được nhau', 'Cùng cười trong một khung hình, cùng già trong một mái nhà', 'Thương nhau hôm nay và cả những ngày sau', 'Nắm tay nhau qua hết mọi mùa trong năm', 'Ngày bình thường bỗng đẹp hơn vì có người ở bên', 'Chuyện của hai đứa, viết tiếp bằng thật nhiều tấm hình']],
  g_banbe: ['Bạn bè', [
    'Hội mình đi đâu cũng vui, miễn là đủ mặt', 'Bạn thân là người biết hết tật xấu mà vẫn ở lại', 'Tuổi trẻ có nhau, cười thả ga, nhớ thật lâu', 'Lớn rồi vẫn chơi với nhau như ngày đầu nhé', 'Một tấm hình, cả ngàn câu chuyện để kể lại', 'Vui thì nhân đôi, buồn thì chia nửa', 'Không cần đông, chỉ cần đúng người', 'Thanh xuân này thật vui vì có hội mình']],
  g_chandung: ['Chân dung', [
    'Cứ là chính mình, bạn đã đủ đẹp rồi', 'Tự tin là món trang sức đẹp nhất', 'Mỗi gương mặt là một câu chuyện đáng nhớ', 'Bình yên trong mắt, rạng rỡ trong tim', 'Hôm nay thật đẹp, và bạn cũng vậy', 'Sống chậm lại, mỉm cười nhiều hơn', 'Tỏa sáng theo cách của riêng bạn', 'Lưu lại một phiên bản đẹp của hôm nay']],
  g_phunu: ['Mẹ và phụ nữ', [
    'Cảm ơn mẹ vì một đời yêu thương không kể hết', 'Chúc người phụ nữ của gia đình luôn vui và bình an', 'Mẹ vui là cả nhà có nắng', 'Mong em luôn rạng rỡ, tự tin và được nâng niu', 'Dịu dàng mà mạnh mẽ, đó là vẻ đẹp của phụ nữ', 'Một đóa hoa gửi người luôn chăm lo cho mọi người', 'Con lớn đến đâu cũng muốn về bên mẹ', 'Chúc chị em luôn trẻ đẹp, khỏe mạnh và hạnh phúc']],
  g_dulich: ['Du lịch', [
    'Đi để thấy mình trẻ lại và thương đời thêm chút nữa', 'Một chuyến đi, muôn vàn kỷ niệm', 'Trời xanh, gió mát, và mình đang ở đây', 'Đi xa để nhớ, trở về để kể', 'Tuổi trẻ là những chuyến đi không hẹn trước', 'Ở đâu có tiếng cười, ở đó là điểm đến đẹp nhất', 'Gom chút nắng, chút gió, mang về làm kỷ niệm', 'Thế giới rộng lắm, mình đi cùng nhau nhé']],
  g_totnghiep: ['Tốt nghiệp', [
    'Chúc mừng tốt nghiệp! Vững bước trên hành trình mới', 'Khép lại một chặng đường, mở ra bầu trời rộng hơn', 'Bao nhiêu cố gắng, hôm nay đã nở hoa', 'Cảm ơn thầy cô, bạn bè và những ngày không quên', 'Tự hào về bạn hôm nay, tin vào bạn ngày mai', 'Ra trường thật rực rỡ, vào đời thật vững vàng', 'Tạm biệt giảng đường, hẹn gặp nhau ở đỉnh cao mới', 'Chúc bạn đi thật xa và luôn giữ ước mơ']],
  g_thucung: ['Thú cưng', [
    'Bốn chân nhỏ xíu, chiếm trọn trái tim cả nhà', 'Về nhà có người vẫy đuôi đón là hết mệt', 'Boss vui là sen vui', 'Người bạn không biết nói nhưng luôn biết thương', 'Cảm ơn em vì đã làm ngôi nhà này ấm hơn', 'Ăn khỏe, ngủ ngoan, sống lâu với sen nhé', 'Một chút tinh nghịch, thật nhiều yêu thương', 'Cả thế giới của em là gia đình này']],
  g_congviec: ['Công việc', [
    'Một tập thể, một mục tiêu, cùng nhau tiến xa', 'Thành công hôm nay là công sức của tất cả chúng ta', 'Đi nhanh thì đi một mình, đi xa thì đi cùng nhau', 'Cảm ơn cả đội vì những ngày làm việc hết mình', 'Chúc công việc hanh thông, mục tiêu nào cũng đạt', 'Đồng lòng là sức mạnh lớn nhất', 'Thêm một dấu mốc, thêm một niềm tự hào', 'Làm hết sức, chơi hết mình, thắng lớn cùng nhau']],
  g_thethao: ['Thể thao', [
    'Khỏe hơn hôm qua là đã chiến thắng rồi', 'Mồ hôi hôm nay, nụ cười ngày mai', 'Không bỏ cuộc, đó là cách mình về đích', 'Chơi đẹp, hết mình, và cười thật tươi', 'Kỷ luật mỗi ngày, bứt phá mỗi năm', 'Chạy chậm cũng được, miễn là đừng dừng lại', 'Cùng đội là cùng thắng, cùng thua, cùng tiến lên', 'Sức khỏe là tài sản lớn nhất']],
  g_amthuc: ['Ẩm thực', [
    'Món ngon nhất là món được ăn cùng nhau', 'Bữa cơm đủ người, căn nhà đủ ấm', 'Ăn no, cười nhiều, thương nhau thật lâu', 'Ly cà phê thơm, câu chuyện dài, bạn bè ngồi lại', 'Ngon từ gian bếp, ấm đến tận lòng', 'Hẹn nhau một bữa, nhớ nhau cả tuần', 'Cuộc sống ngon hơn khi có người cùng thưởng thức', 'Gắp cho nhau một miếng, thương nhau thêm một chút']],
  g_codien: ['Cổ điển', [
    'Đẹp như những điều đã cũ mà chẳng bao giờ phai', 'Thời gian trôi, nét duyên này ở lại', 'Một tấm hình, giữ cả một thời', 'Dịu dàng như một bản nhạc xưa', 'Có những vẻ đẹp càng ngắm càng thương', 'Chậm một chút để nhớ thật lâu', 'Thanh lịch từ ánh nhìn, ấm áp từ nụ cười', 'Mỗi khung hình là một lá thư gửi mai sau',
  ]],
  g_coxua: ['Cổ xưa', [
    'Ngày xưa ơi, thương lắm những nụ cười', 'Bao nhiêu năm vẫn vẹn nguyên tình thân', 'Ảnh cũ người xưa, nghĩa tình còn mãi', 'Giữ lại hôm nay để mai sau con cháu nhớ', 'Nếp nhà xưa, tiếng cười nay', 'Gửi vào khung ảnh một chút thương nhớ', 'Càng lâu càng quý, càng cũ càng thương', 'Nhớ thuở áo dài, guốc mộc, nón lá nghiêng',
  ]],
  g_mauxua: ['Màu ảnh xưa', [
    'Màu nắng cũ, nụ cười vẫn mới', 'Một chút hoài niệm cho ngày hôm nay', 'Thanh xuân như thước phim quay chậm', 'Mình của năm ấy, vẫn cười thật tươi', 'Rửa tấm hình, giữ một mùa thương', 'Phai màu ảnh, chẳng phai kỷ niệm', 'Cuộn phim này toàn những ngày vui', 'Nhớ hoài những ngày rong chơi',
  ]],
  g_hiendai: ['Hiện đại', [
    'Cứ là mình, vậy là đẹp', 'Hôm nay rực rỡ theo cách của riêng mình', 'Sống trọn từng khoảnh khắc', 'Vui là chính, đẹp là đương nhiên', 'Tự tin bước, thế giới sẽ mỉm cười', 'Mỗi ngày một phiên bản vui hơn', 'Khoảnh khắc này xứng đáng được giữ lại', 'Cười lên, ngày mới bắt đầu rồi',
  ]],
  g_giangsinh: ['Giáng sinh', [
    'Chúc một mùa Giáng sinh an lành và thật ấm áp', 'Đêm đông bớt lạnh vì có người thương ở bên', 'Noel vui vẻ, quà đầy tay, niềm vui đầy nhà', 'Mong mọi điều ước đêm nay đều thành sự thật', 'Chuông ngân vang, lòng bình an, nhà rộn tiếng cười', 'Giáng sinh này có nhau là món quà lớn nhất', 'Chúc gia đình một mùa lễ hội sum vầy và hạnh phúc', 'Gửi chút ấm áp đến bạn giữa mùa đông']],
};
