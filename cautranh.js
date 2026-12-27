/* Câu nhỏ cho tranh thư pháp: 200 câu, chia 10 chủ đề. chu: các chữ lớn hợp với chủ đề. Thêm câu: thêm một dòng. */
const CAU_TRANH = [
  { id: 'phuc', ten: 'Phúc lộc', chu: ['Phúc', 'Lộc', 'Tài', 'Phát', 'Cát Tường', 'Như Ý', 'Phú Quý'], cau: [
    'Phúc sinh từ lòng thiện', 'Phúc đầy nhà, lộc đầy sân', 'Gieo phúc hôm nay, gặt lành mai sau', 'Lộc về theo bước siêng năng', 'Phúc lớn bắt đầu từ việc nhỏ',
    'Lộc biếc đầu cành, xuân về trước ngõ', 'Nhà có phúc, cửa có xuân', 'Biết đủ là phúc, biết vui là lộc', 'Phúc đức tại mẫu', 'Muôn sự cát tường, bốn mùa như ý',
    'Cửa rộng đón lộc, lòng rộng đón người', 'Phúc như nước chảy, lộc tựa hoa khai', 'Của cho đi là phúc để dành', 'Lộc xuân gõ cửa, tiếng cười đầy nhà', 'Phúc ấm truyền đời, con cháu thảo hiền',
    'Tài lộc hanh thông, gia đạo an vui', 'Trồng cây phúc, hái quả lành', 'Lộc trời ban cho người biết quý', 'Một nhà hòa thuận, trăm phúc cùng về', 'Ước điều lành, gặp điều may'] },
  { id: 'tho', ten: 'Sức khỏe, trường thọ', chu: ['Thọ', 'Ông Bà'], cau: [
    'Thọ tựa tùng xanh, phúc như biển lớn', 'Sống lâu, sống khỏe, sống vui', 'Tuổi thêm cao, đức thêm dày', 'Trăm năm khỏe mạnh, bốn mùa an vui', 'Tâm an thì thân khỏe',
    'Càng già càng dẻo càng dai', 'Mỗi tuổi thêm một mùa xuân', 'Kính chúc phúc thọ song toàn', 'Cây cao bóng cả, con cháu quây quần', 'Có sức khỏe là có tất cả',
    'Tóc bạc như mây, lòng xuân còn mãi', 'Ăn hiền ở lành, tuổi thọ thêm xanh', 'Một nụ cười bằng mười thang thuốc bổ', 'Tùng già thêm vững, người già thêm quý', 'Ông bà mạnh khỏe, cả nhà yên vui',
    'Xuân thêm tuổi mới, thọ thêm phúc dày', 'Kính lão đắc thọ', 'Sớm tối thảnh thơi, tháng năm khỏe mạnh', 'Thọ cùng năm tháng, vui cùng cháu con', 'Sống khỏe từng ngày, vui trọn trăm năm'] },
  { id: 'tam', ten: 'Tâm và thiện', chu: ['Tâm', 'Thiện'], cau: [
    'Chữ tâm kia mới bằng ba chữ tài', 'Tâm thiện thì đời an', 'Tâm trong như nước, ý sáng như trăng', 'Giữ tâm ngay thẳng giữa đời nhiều lối', 'Việc thiện dù nhỏ cũng nên làm',
    'Ở hiền gặp lành', 'Thương người như thể thương thân', 'Tâm rộng thì đường rộng', 'Cho đi là còn mãi', 'Lòng tốt không bao giờ cũ',
    'Tâm đẹp, nhìn đâu cũng thấy hoa', 'Một miếng khi đói bằng một gói khi no', 'Gieo hạt thiện, gặt quả lành', 'Làm việc bằng tâm, đối đãi bằng tình', 'Tâm sáng tựa gương, lòng lành tựa ngọc',
    'Lấy chân thành đổi lấy chân thành', 'Lá lành đùm lá rách', 'Tâm không vướng bận, đời tự thảnh thơi', 'Nói lời lành, nghĩ điều thiện', 'Tu tâm mỗi ngày, bình yên mỗi bước'] },
  { id: 'duc', ten: 'Đức, tín, nghĩa', chu: ['Đức', 'Tín', 'Nghĩa'], cau: [
    'Đức dày thì phúc rộng', 'Lấy đức làm gốc, lấy tín làm đầu', 'Cây xanh thì lá cũng xanh, cha mẹ hiền lành để đức cho con', 'Người có đức, trăm nhà quý mến', 'Của cải để lại không bằng đức để đời',
    'Tốt gỗ hơn tốt nước sơn', 'Cái nết đánh chết cái đẹp', 'Đói cho sạch, rách cho thơm', 'Giấy rách phải giữ lấy lề', 'Giữ chữ tín như giữ ngọc trong tay',
    'Nói lời phải giữ lấy lời', 'Nhất ngôn ký xuất, tứ mã nan truy', 'Nghĩa nặng tình sâu, trước sau như một', 'Trọng nghĩa khinh tài', 'Sống có nghĩa, ở có tình',
    'Đức là gốc rễ, tài là cành hoa', 'Giữ đức như giữ lửa trong nhà', 'Sống ngay thẳng, ngủ yên lòng', 'Bán anh em xa, mua láng giềng gần', 'Tu thân tích đức, con cháu hưởng nhờ'] },
  { id: 'nhan', ten: 'Nhẫn', chu: ['Nhẫn'], cau: [
    'Một điều nhịn, chín điều lành', 'Nhẫn một lúc, sóng yên biển lặng', 'Lùi một bước, biển rộng trời cao', 'Có công mài sắt, có ngày nên kim', 'Nhẫn để yêu thương, nhịn để vẹn toàn',
    'Chờ được mưa, sẽ thấy cầu vồng', 'Nước chảy đá mòn', 'Nhẫn không phải yếu mềm, nhẫn là vững vàng', 'Kiên nhẫn là rễ đắng cho quả ngọt', 'Chậm một lời, giữ một tình',
    'Giận mất khôn, nhẫn giữ được mình', 'Kiến tha lâu cũng đầy tổ', 'Nhẫn nại hôm nay, thong dong ngày mới', 'Chín bỏ làm mười', 'Biết nhường là biết thương',
    'Người biết nhẫn, việc lớn ắt thành', 'Cơm sôi bớt lửa, nhà êm cửa ấm', 'Đợi hoa nở đúng mùa', 'Gió lớn rồi qua, núi cao còn đó', 'Lời nói chẳng mất tiền mua, lựa lời mà nói cho vừa lòng nhau'] },
  { id: 'an', ten: 'An nhiên', chu: ['An', 'Bình An', 'An Nhiên', 'Tịnh', 'Tĩnh'], cau: [
    'Thở nhẹ, cười hiền, ngày an', 'Bình yên là khi lòng không bão', 'Sống chậm lại, thương nhiều hơn', 'An nhiên giữa những đổi thay', 'Lòng an, vạn sự an',
    'Mỗi sớm bình an là một món quà', 'Buông bớt lo toan, giữ lại nụ cười', 'Mây trôi nước chảy, lòng ta thảnh thơi', 'Nhà yên, người khỏe, lòng vui', 'Hôm nay an vui, ngày mai nhẹ bước',
    'Biết đủ thì lòng thường vui', 'Chén trà thơm, buổi sớm lành', 'Gió thoảng ngoài hiên, bình yên trong dạ', 'Bình an là phúc lớn nhất đời người', 'Đi đâu cũng thấy lòng mình là nhà',
    'Nắng lên rồi, lòng cũng ấm lên', 'Thong dong từng bước, an lạc từng ngày', 'Hoa cứ nở, lòng cứ yên', 'Trời xanh, mây trắng, lòng nhẹ tênh', 'Xuân an lành, hạ vui tươi, thu ấm áp, đông sum vầy'] },
  { id: 'hieu', ten: 'Cha mẹ, chữ hiếu', chu: ['Hiếu', 'Cha Mẹ', 'Cha', 'Mẹ'], cau: [
    'Công cha như núi Thái Sơn, nghĩa mẹ như nước trong nguồn chảy ra', 'Một lòng thờ mẹ kính cha', 'Trăm nết hiếu đứng đầu', 'Cha mẹ là quê hương đầu tiên của con', 'Mẹ còn là cả trời thương',
    'Con dù lớn vẫn là con của mẹ', 'Ơn cha nghĩa mẹ, trọn đời khắc ghi', 'Còn cha còn mẹ là còn mùa xuân', 'Vai cha là núi, lòng mẹ là sông', 'Mẹ cha vui khỏe, con yên lòng đi xa',
    'Con có cha như nhà có nóc', 'Bàn tay mẹ ấm cả mùa đông', 'Lưng cha còng xuống cho con đứng thẳng', 'Hiếu với mẹ cha, phúc về với cháu con', 'Yêu cha kính mẹ từ những điều nhỏ nhất',
    'Cơm mẹ nấu, đi đâu cũng nhớ', 'Chữ hiếu giữ trọn, chữ tình vẹn nguyên', 'Dạ thưa một tiếng, ấm lòng mẹ cha', 'Tình cha ấm áp, nghĩa mẹ bao la', 'Bên cha bên mẹ là nơi bình yên nhất'] },
  { id: 'gia', ten: 'Gia đình, nhà mới', chu: ['Gia Đình', 'Hạnh Phúc', 'Tân Gia', 'Gia', 'Hòa'], cau: [
    'Nhà là nơi có người đợi ta về', 'Gia hòa vạn sự hưng', 'Thuận vợ thuận chồng, tát Biển Đông cũng cạn', 'Anh em hòa thuận, hai thân vui vầy', 'Đủ mặt là đủ đầy',
    'Hạnh phúc là bữa cơm có đông đủ mọi người', 'Trên kính dưới nhường, trong ấm ngoài êm', 'An cư lạc nghiệp', 'Nhà mới thêm vui, cửa mới thêm lộc', 'Nhà mới đón xuân, tổ ấm đón phúc',
    'Một mái nhà, muôn thương yêu', 'Yêu nhau từ bữa cơm nhà', 'Hạnh phúc không ở đâu xa, hạnh phúc ở trong nhà', 'Tổ ấm xây bằng tình thương', 'Nếp nhà giữ trọn, tình nhà đong đầy',
    'Trăm năm tình viên mãn', 'Chồng hòa vợ thuận, con cháu sum vầy', 'Đi xa để lớn, trở về để thương', 'Tiếng cười con trẻ là nắng trong nhà', 'Đèn nhà luôn sáng, lòng nhà luôn vui'] },
  { id: 'tri', ten: 'Học hành, thầy cô', chu: ['Trí', 'Tri Ân', 'Học', 'Tuệ'], cau: [
    'Học, học nữa, học mãi', 'Không thầy đố mày làm nên', 'Một chữ cũng là thầy, nửa chữ cũng là thầy', 'Đi một ngày đàng, học một sàng khôn', 'Học thầy không tày học bạn',
    'Tôn sư trọng đạo', 'Ơn thầy nghĩa bạn, trọn đời không quên', 'Trí sáng soi đường, tâm lành giữ lối', 'Mỗi trang sách mở một chân trời', 'Ngọc không mài không sáng, người không học không khôn',
    'Dao có mài mới sắc, người có học mới nên', 'Muốn sang thì bắc cầu kiều, muốn con hay chữ thì yêu lấy thầy', 'Tri thức là hành trang nhẹ nhất', 'Thầy là người chèo đò, trò là bến mới', 'Biết ơn là khởi đầu của điều tốt đẹp',
    'Học để biết, học để làm người', 'Chăm học hôm nay, vững vàng ngày mai', 'Người tri ân, đời thêm đẹp', 'Khiêm tốn học hỏi, bền bỉ vươn xa', 'Một đời đưa đò, muôn đời ghi ơn'] },
  { id: 'chi', ten: 'Thành công, ý chí', chu: ['Thành Công', 'Chí', 'Thành', 'Vững'], cau: [
    'Lửa thử vàng, gian nan thử sức', 'Thất bại là mẹ thành công', 'Đường dài bắt đầu từ một bước chân', 'Có gan làm giàu, có chí làm nên', 'Đất không phụ người chăm',
    'Chớ thấy sóng cả mà ngã tay chèo', 'Có làm thì mới có ăn', 'Trời xanh dành cho người dám bay', 'Vững tay chèo, thuận buồm xuôi gió', 'Tay làm hàm nhai, chí bền nghiệp lớn',
    'Gieo chăm chỉ, gặt thành công', 'Chân cứng đá mềm', 'Không sợ chậm, chỉ sợ dừng', 'Ngẩng cao đầu, bước vững chân', 'Thuận lợi trăm đường, hanh thông vạn lối',
    'Khởi đầu may mắn, kết quả viên thành', 'Tâm sáng, chí bền, nghiệp vững', 'Núi cao cũng có đường trèo', 'Chung sức chung lòng, việc gì cũng xong', 'Hôm nay cố gắng, ngày mai mỉm cười'] },
];
if (typeof module !== 'undefined') module.exports = CAU_TRANH;
