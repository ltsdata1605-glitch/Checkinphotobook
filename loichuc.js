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
};
