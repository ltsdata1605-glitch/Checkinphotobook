/* Thiệp tặng quà: tân gia, quà Tết, quà biếu, khai trương, sinh nhật, mừng cưới.
   Thêm lời chúc: sửa CHUC. Thêm mẫu: thêm một dòng vào DS. */
const Thiep = (() => {
  const { at, dot, box, branch, lantern, rng, TAU } = Ve.cong, { chu, logo, ht, PHU, cham } = Lich.cong, PI = Math.PI;
  const DIP = [['tangia', 'Tân gia'], ['tet', 'Quà Tết'], ['bieu', 'Quà biếu'], ['khaitruong', 'Khai trương'], ['sinhnhat', 'Sinh nhật'], ['cuoi', 'Mừng cưới']];
  const TIEU = {
    tangia: ['Mừng Tân Gia', 'Mừng Nhà Mới', 'An Cư Lạc Nghiệp', 'Tân Gia Hồng Phát'], tet: ['Chúc Mừng Năm Mới', 'Quà Tết Đoàn Viên', 'Cung Chúc Tân Xuân', 'Xuân An Khang'], bieu: ['Trân Trọng Kính Biếu', 'Món Quà Tri Ân', 'Cảm Ơn', 'Thân Tặng'],
    khaitruong: ['Mừng Khai Trương', 'Khai Trương Hồng Phát', 'Mã Đáo Thành Công'], sinhnhat: ['Chúc Mừng Sinh Nhật', 'Tuổi Mới Rực Rỡ', 'Sinh Nhật Vui Vẻ'], cuoi: ['Trăm Năm Hạnh Phúc', 'Mừng Ngày Cưới', 'Chúc Mừng Tân Hôn'],
  };
  const PHUDE = { tangia: 'Nhà mới - Niềm vui mới', tet: 'Xuân Đinh Mùi 2027', bieu: 'Gửi trọn tấm lòng', khaitruong: 'Hồng phát - Thịnh vượng', sinhnhat: 'Ngày đặc biệt của bạn', cuoi: 'Đôi lứa sánh đôi' };
  /* người nhận: tên nút, cách gọi trong câu chúc, chữ mở đầu, giọng câu chúc */
  const NHAN = [['anhchi', 'Anh chị', 'anh chị', 'Thân tặng', 'than'], ['ongba', 'Ông bà', 'ông bà', 'Kính biếu', 'kinh'], ['bame', 'Ba mẹ', 'ba mẹ', 'Kính biếu', 'kinh'], ['cochu', 'Cô chú', 'cô chú', 'Kính biếu', 'kinh'], ['banbe', 'Bạn bè', 'bạn', 'Thân tặng', 'than'], ['giadinh', 'Gia đình', 'cả nhà', 'Thân tặng', 'than'], ['em', 'Em, cháu', 'em', 'Thân tặng', 'than'], ['thayco', 'Thầy cô', 'thầy cô', 'Kính tặng', 'kinh'], ['sep', 'Sếp', 'anh/chị', 'Kính tặng', 'viec'], ['doitac', 'Đối tác', 'quý đối tác', 'Trân trọng kính tặng', 'viec'], ['khach', 'Khách hàng', 'quý khách', 'Trân trọng gửi tặng', 'viec'], ['nhanvien', 'Nhân viên', 'anh chị em', 'Thân tặng', 'viec']];
  /* {n}: cách gọi người nhận */
  const CHUC = {
    tangia: {
      kinh: ['Mừng {n} về nhà mới. Kính chúc {n} mạnh khỏe, an vui bên con cháu, nhà cửa lúc nào cũng rộn tiếng cười.', 'Kính chúc {n} an cư trong ngôi nhà mới, sức khỏe dồi dào, phúc lộc đầy nhà.', 'Nhà mới khang trang, lòng thêm vui khỏe. Kính chúc {n} mỗi ngày đều bình an và ấm áp.', 'Mừng tân gia {n}. Kính chúc ngôi nhà mới luôn đủ đầy, sum vầy và nhiều may mắn.', 'Chút quà nhỏ mừng {n} có tổ ấm mới. Kính chúc {n} sống lâu, sống khỏe, vui vầy cùng con cháu.'],
      than: ['Mừng {n} về nhà mới! Chúc tổ ấm luôn đầy tiếng cười, tiền vào như nước, lộc đến đầy nhà.', 'Nhà mới, khởi đầu mới. Chúc {n} an cư lạc nghiệp, làm đâu thắng đó, ngày nào cũng vui.', 'Chúc mừng tân gia! Mong căn nhà này sẽ giữ thật nhiều kỷ niệm đẹp của {n}.', 'Chúc {n} ở nhà mới thật ấm, ngủ thật ngon, việc gì cũng thuận.', 'Tân gia hồng phát! Chúc {n} sức khỏe dồi dào, công việc hanh thông, trong nhà luôn thuận hòa.', 'Góp chút quà cho tổ ấm mới. Chúc {n} luôn hạnh phúc và sung túc.'],
      viec: ['Chúc mừng {n} nhân dịp tân gia. Kính chúc gia đình an khang, sự nghiệp ngày càng thăng tiến.', 'Mừng tân gia {n}. Chúc ngôi nhà mới mang đến nhiều tài lộc, sức khỏe và niềm vui.', 'Trân trọng chúc mừng {n} về nhà mới. Kính chúc an cư lạc nghiệp, vạn sự hanh thông.', 'Nhân dịp tân gia, kính chúc {n} cùng gia đình luôn bình an, thịnh vượng.'],
    },
    tet: {
      kinh: ['Năm mới Đinh Mùi, kính chúc {n} sức khỏe dồi dào, sống vui sống thọ, xuân này an yên hơn xuân trước.', 'Kính chúc {n} một năm mới bình an, ăn ngon ngủ khỏe, con cháu sum vầy.', 'Xuân về, kính chúc {n} phúc như Đông hải, thọ tỷ Nam sơn, bốn mùa an lạc.', 'Chút quà Tết gửi trọn lòng thành. Kính chúc {n} năm mới mạnh khỏe và nhiều niềm vui.', 'Kính chúc {n} đón Tết đầm ấm, cả năm bình an, việc nhà việc xa đều như ý.'],
      than: ['Chúc {n} năm mới an khang, tiền đầy túi, tình đầy tim, cả năm rộn tiếng cười.', 'Xuân Đinh Mùi, chúc {n} vạn sự như ý, đi đâu cũng gặp may, làm gì cũng thành công.', 'Tết này chúc {n} sum vầy đủ đầy, năm mới bình an và phát tài.', 'Gửi {n} chút quà Tết và thật nhiều lời chúc: sức khỏe, may mắn, hạnh phúc.', 'Năm cũ khép lại, năm mới mở ra. Chúc {n} nhẹ lòng, vững bước, gặp toàn điều lành.', 'Chúc {n} một cái Tết ấm áp bên người thân và một năm mới thật rực rỡ.'],
      viec: ['Nhân dịp xuân Đinh Mùi 2027, kính chúc {n} an khang thịnh vượng, vạn sự như ý.', 'Cảm ơn {n} đã đồng hành trong năm qua. Kính chúc năm mới sức khỏe, thành công và phát đạt.', 'Kính chúc {n} cùng gia đình đón Tết đầm ấm, một năm mới hồng phát và nhiều thắng lợi.', 'Trân trọng gửi đến {n} món quà xuân cùng lời chúc an lành, thịnh vượng.', 'Chúc {n} năm mới bứt phá, công việc hanh thông, cả nhà an vui.'],
    },
    bieu: {
      kinh: ['Món quà nhỏ thay lời cảm ơn. Kính chúc {n} luôn mạnh khỏe, bình an và vui vẻ.', 'Kính biếu {n} chút quà bày tỏ lòng biết ơn. Mong {n} luôn vui khỏe mỗi ngày.', 'Gửi đến {n} tấm lòng thành kính cùng lời chúc sức khỏe, an vui.', 'Cảm ơn {n} đã luôn yêu thương và dạy dỗ. Kính chúc {n} thật nhiều sức khỏe.'],
      than: ['Chút quà nhỏ gửi {n}, mong mang đến một ngày thật vui. Chúc {n} luôn bình an.', 'Cảm ơn {n} vì đã luôn ở bên. Chúc {n} mạnh khỏe, vui vẻ và gặp nhiều may mắn.', 'Quà không lớn, tình thì nhiều. Mong {n} thích món quà này!', 'Gửi {n} món quà nhỏ cùng lời chúc sức khỏe và hạnh phúc.', 'Một chút quan tâm gửi đến {n}. Chúc mọi điều tốt đẹp nhất.'],
      viec: ['Trân trọng cảm ơn {n} đã tin tưởng và đồng hành. Kính chúc sức khỏe và thành công.', 'Món quà thay lời tri ân gửi đến {n}. Rất mong tiếp tục được hợp tác và phục vụ.', 'Cảm ơn sự ủng hộ của {n} trong thời gian qua. Kính chúc {n} luôn an vui, phát đạt.', 'Xin gửi {n} lời cảm ơn chân thành cùng lời chúc sức khỏe, hạnh phúc, thịnh vượng.'],
    },
    khaitruong: {
      kinh: ['Mừng {n} khai trương. Kính chúc buôn may bán đắt, khách đến đông vui, lộc vào đầy cửa.', 'Kính chúc {n} khởi đầu thuận lợi, làm ăn phát đạt, sức khỏe dồi dào.', 'Mừng ngày khai trương của {n}. Kính chúc mọi việc hanh thông, tiền tài như ý.'],
      than: ['Chúc mừng khai trương! Chúc {n} khách đông nườm nượp, đơn về liên tục, lời lãi đầy tay.', 'Chúc {n} khai trương hồng phát, một vốn bốn lời, ngày càng mở rộng.', 'Khởi đầu suôn sẻ, tương lai rực rỡ. Chúc {n} buôn may bán đắt!', 'Mừng {n} mở hàng! Chúc cửa hàng luôn tấp nập, khách đến rồi lại quay lại.'],
      viec: ['Chúc mừng {n} nhân dịp khai trương. Kính chúc phát triển bền vững, thành công rực rỡ.', 'Trân trọng chúc mừng khai trương. Kính chúc {n} vạn sự hanh thông, tấn tài tấn lộc.', 'Kính chúc {n} khai trương hồng phát, hợp tác bền lâu, thịnh vượng dài lâu.'],
    },
    sinhnhat: {
      kinh: ['Mừng sinh nhật {n}. Kính chúc {n} thêm tuổi thêm khỏe, luôn an vui bên con cháu.', 'Kính chúc {n} sinh nhật ấm áp, sức khỏe dồi dào, mỗi ngày đều có niềm vui.', 'Nhân ngày sinh nhật, kính chúc {n} bình an, hạnh phúc và trường thọ.'],
      than: ['Chúc mừng sinh nhật {n}! Tuổi mới thật nhiều niềm vui, sức khỏe và những điều bất ngờ dễ thương.', 'Chúc {n} tuổi mới rực rỡ, ước gì được nấy, đi đến đâu cũng được yêu thương.', 'Sinh nhật vui vẻ! Chúc {n} luôn tươi trẻ, bình an và hạnh phúc.', 'Thêm tuổi mới, thêm may mắn. Chúc {n} một ngày thật đáng nhớ!'],
      viec: ['Chúc mừng sinh nhật {n}. Kính chúc sức khỏe, hạnh phúc và nhiều thành công mới.', 'Nhân dịp sinh nhật, trân trọng chúc {n} một tuổi mới an vui và thịnh vượng.', 'Chúc {n} sinh nhật ấm áp bên gia đình, tuổi mới gặt hái nhiều thành tựu.'],
    },
    cuoi: {
      kinh: ['Mừng ngày vui của gia đình {n}. Kính chúc đôi trẻ trăm năm hạnh phúc, hai họ thuận hòa.', 'Kính chúc {n} cùng gia đình thật nhiều niềm vui trong ngày trọng đại.'],
      than: ['Chúc mừng hạnh phúc! Chúc đôi mình yêu nhau thật lâu, thương nhau thật nhiều, nhà luôn đầy tiếng cười.', 'Chúc hai bạn trăm năm hạnh phúc, đồng vợ đồng chồng, sớm có tin vui.', 'Từ hôm nay, mọi con đường đều đi cùng nhau. Chúc hai bạn mãi hạnh phúc!', 'Mừng ngày chung đôi. Chúc tổ ấm mới luôn ngọt ngào và bình an.'],
      viec: ['Trân trọng chúc mừng ngày cưới. Kính chúc cô dâu chú rể trăm năm hạnh phúc, gia đình ấm êm.', 'Chúc mừng hôn lễ. Kính chúc hai gia đình thật nhiều niềm vui, đôi trẻ mãi hạnh phúc.'],
    },
  };
  let truoc = ''; function cau(dip, nhan) { const n = NHAN.find(x => x[0] === nhan) || NHAN[0], l = CHUC[dip][n[4]].filter(x => x !== truoc), t = l[Math.random() * l.length | 0]; truoc = t; return t.replaceAll('{n}', n[2]).replace(/(^|[.!?]\s+)(\p{Ll})/gu, (_, a, b) => a + b.toUpperCase()) }

  /* ---- hình vẽ: ô vuông từ -1 đến 1 ---- */
  const R = (c, k, x, y, w, h) => { c.fillStyle = k; c.fillRect(x, y, w, h) }, G = (c, k, ...p) => { c.fillStyle = k; c.beginPath(); p.forEach((q, i) => c[i ? 'lineTo' : 'moveTo'](...q)); c.closePath(); c.fill() }, net = (c, k, w, f) => { c.strokeStyle = k; c.lineWidth = w; c.lineCap = 'round'; c.beginPath(); f(c); c.stroke() };
  const cay = (c, x, y, s, k = '#3f8f63') => { R(c, '#7a5238', x - s * .05, y - s * .5, s * .1, s * .5); dot(c, x, y - s * .75, s * .36, k); dot(c, x - s * .2, y - s * .5, s * .24, k); dot(c, x + s * .2, y - s * .52, s * .24, k) };
  const cua = (c, x, y, w, h, k = '#ffe9ad') => { R(c, '#ffffff', x - .015, y - .015, w + .03, h + .03); R(c, k, x, y, w, h); R(c, '#ffffff', x + w / 2 - .008, y, .016, h); R(c, '#ffffff', x, y + h / 2 - .008, w, .016) };
  const VE = {
    nha(c, M) { dot(c, .5, -.5, .24, M.nhan2); cay(c, -.8, .62, .62); cay(c, .84, .62, .5, '#5aa878'); R(c, '#ffffff', -.55, -.12, .78, .74); G(c, M.dam, [-.66, -.1], [-.16, -.58], [.34, -.1]); R(c, '#e9ecef', .2, .12, .46, .5); R(c, M.dam, .16, .06, .54, .07); cua(c, -.44, .06, .24, .24); cua(c, .3, .24, .27, .2); R(c, M.nhan2, -.06, .2, .2, .42); dot(c, .1, .42, .014, '#ffffff'); dot(c, -.16, -.27, .075, '#ffe9ad'); R(c, '#ffffff', -.1, .6, .28, .035); R(c, M.dam, -1.6, .62, 3.2, .035); ht(c, 'tim', -.16, -.27, .035) },
    pho(c, M) { const K = [[-.92, .36, .8, '#ffffff'], [-.52, .4, 1.08, M.nhan2], [-.08, .34, .9, '#f7e3cf'], [.3, .36, 1.2, '#ffffff'], [.7, .3, .84, M.nhan2]]; for (const [i, [x, w, h, k]] of K.entries()) { const y = .62 - h; R(c, k, x, y, w, h); if (i % 2) R(c, M.dam, x - .02, y - .04, w + .04, .05); else G(c, M.dam, [x - .03, y], [x + w / 2, y - .17], [x + w + .03, y]); for (let j = 0; j < Math.floor(h / .3) - 1; j++) { cua(c, x + w * .16, y + .1 + j * .28, w * .27, .15); cua(c, x + w * .57, y + .1 + j * .28, w * .27, .15) } R(c, M.dam, x + w * .36, .36, w * .28, .26) } R(c, M.dam, -1.6, .62, 3.2, .035) },
    cua(c, M) { R(c, '#ffffff', -.5, -.86, 1, 1.52); R(c, M.dam, -.42, -.78, .84, 1.44); for (const [x, y, h] of [[-.33, -.68, .5], [.05, -.68, .5], [-.33, .06, .46], [.05, .06, .46]]) { c.strokeStyle = '#ffffff55'; c.lineWidth = .014; c.strokeRect(x, y, .28, h) } dot(c, .33, 0, .035, M.nhan2); for (let i = 0; i < 16; i++) { const a = i / 16 * TAU; at(c, Math.cos(a) * .25, -.34 + Math.sin(a) * .25, a, () => { c.scale(.1, .07); dot(c, 0, 0, 1, i % 2 ? '#3f8f63' : '#6db387') }) } for (let i = 0; i < 6; i++) { const a = i / 6 * TAU; dot(c, Math.cos(a) * .25, -.34 + Math.sin(a) * .25, .035, '#e23b4a') } ht(c, 'no', 0, -.1, .15); R(c, '#ffffff', -.66, .66, 1.32, .07); R(c, '#e9ecef', -.78, .73, 1.56, .07); for (const x of [-.72, .72]) { cay(c, x, .6, .46); R(c, M.nhan2, x - .1, .5, .2, .16) } },
    chia(c, M) { at(c, 0, 0, -.5, () => { net(c, M.nhan2, .13, q => q.arc(-.45, 0, .27, 0, TAU)); net(c, M.nhan2, .13, q => { q.moveTo(-.18, 0); q.lineTo(.78, 0); q.moveTo(.56, 0); q.lineTo(.56, .22); q.moveTo(.76, 0); q.lineTo(.76, .28) }) }); at(c, -.42, .24, .12, () => { net(c, '#ffffffb0', .02, q => { q.moveTo(0, -.02); q.lineTo(0, .2) }); G(c, '#ffffff', [-.24, .42], [0, .2], [.24, .42], [.24, .74], [-.24, .74]); ht(c, 'tim', 0, .52, .1) }) },
    gio(c, M) { net(c, '#b77b3c', .075, q => q.arc(0, .02, .62, PI, TAU)); net(c, '#e0ab66', .025, q => q.arc(0, .02, .62, PI, TAU)); R(c, '#254d3a', -.36, -.5, .2, .66); R(c, '#254d3a', -.3, -.74, .08, .28); R(c, '#d9b45c', -.31, -.76, .1, .13); R(c, '#fbf3dd', -.35, -.26, .18, .24); R(c, M.dam, .1, -.42, .36, .6); R(c, '#ffd97a', .25, -.42, .06, .6); R(c, '#ffd97a', .1, -.2, .36, .05); at(c, -.02, -.12, .05, () => { R(c, '#f4c04a', -.13, -.24, .26, .4); R(c, '#ffffff', -.09, -.14, .18, .12) }); for (const [x, y, k] of [[-.5, .02, '#f08a24'], [-.18, .08, '#d8323c'], [.1, .06, '#f4a62a'], [.5, .02, '#d8323c'], [.34, .1, '#f08a24'], [-.36, .1, '#f4a62a']]) { dot(c, x, y, .15, k); dot(c, x - .045, y - .05, .035, '#ffffff66'); R(c, '#3f7a36', x - .012, y - .19, .024, .07) } G(c, '#c98d4b', [-.72, .1], [.72, .1], [.58, .78], [-.58, .78]); c.save(); c.beginPath(); c.moveTo(-.72, .1); c.lineTo(.72, .1); c.lineTo(.58, .78); c.lineTo(-.58, .78); c.clip(); for (let j = 0; j < 6; j++) for (let i = -7; i < 8; i++) R(c, (i + j) % 2 ? '#b5773a' : '#dba564', i * .11, .1 + j * .115, .1, .1); c.restore(); box(c, -.77, .04, 1.54, .11, .05); c.fillStyle = '#a86a30'; c.fill(); ht(c, 'no', 0, .32, .3, 0, M.no || '#d81e2c', M.no2 || '#9d0e1c') },
    hop(c, M) { const h = (x, y, w, hh, k, r) => { R(c, k, x, y, w, hh); R(c, '#00000014', x, y + .1, w, .025); R(c, r, x + w * .43, y, w * .14, hh); R(c, k, x - .035, y - .04, w + .07, .14); R(c, r, x + w * .43, y - .04, w * .14, .14) }; h(-.78, .06, .74, .6, M.nhan2, '#ffffff'); h(.04, -.1, .7, .76, '#ffffff', M.no || '#d81e2c'); h(-.52, -.42, .6, .44, M.no || '#d81e2c', '#ffe2a0'); ht(c, 'no', .39, -.22, .2, 0, M.no || '#d81e2c', M.no2 || '#9d0e1c'); ht(c, 'no', -.22, -.54, .2, 0, '#ffd97a', '#d9a53a') },
    banh(c, M) { R(c, '#ffffff', -.8, .64, 1.6, .06); box(c, -.62, .1, 1.24, .54, .05); c.fillStyle = '#ffffff'; c.fill(); box(c, -.42, -.32, .84, .44, .05); c.fillStyle = M.nhan2; c.fill(); for (let i = 0; i < 7; i++) dot(c, -.54 + i * .18, .14, .09, M.dam); R(c, M.dam, -.62, .06, 1.24, .08); for (let i = 0; i < 5; i++) dot(c, -.34 + i * .17, -.28, .085, '#ffffff'); R(c, '#ffffff', -.42, -.36, .84, .08); for (let i = 0; i < 5; i++) { const x = -.3 + i * .15; R(c, i % 2 ? M.dam : '#ffc94a', x - .02, -.6, .04, .25); at(c, x, -.67, 0, () => { c.scale(.03, .055); dot(c, 0, 0, 1, '#ff9d2e') }) } for (let i = 0; i < 6; i++) dot(c, -.5 + i * .2, .44, .04, ['#ffc94a', M.dam, '#5bb8d8'][i % 3]) },
    ly(c) { for (const [x, a] of [[-.27, .2], [.27, -.2]]) at(c, x, 0, a, () => { G(c, '#ffffff40', [-.17, -.66], [.17, -.66], [.09, .1], [-.09, .1]); G(c, '#f6cf6b', [-.145, -.36], [.145, -.36], [.085, .08], [-.085, .08]); net(c, '#ffffff', .025, q => { q.moveTo(-.17, -.66); q.lineTo(-.09, .1); q.lineTo(.09, .1); q.lineTo(.17, -.66); q.moveTo(0, .1); q.lineTo(0, .6); q.moveTo(-.17, .62); q.lineTo(.17, .62) }); for (const [u, v] of [[-.04, -.2], [.05, -.08], [0, -.3], [.02, .02]]) dot(c, u, v, .016, '#fff6d8') }); ht(c, 'tim', 0, -.82, .1) },
    cuahang(c, M) { // cửa hàng mới: mái hiên sọc, băng đỏ thắt nơ, bóng bay
      c.save(); c.scale(.9, .9);
      for (const [x, y, k] of [[-.8, -.62, M.nhan2], [-.9, -.36, '#ff7f7a'], [-.66, -.42, '#ffffff'], [.8, -.62, '#ff7f7a'], [.9, -.36, M.nhan2], [.66, -.42, '#ffffff']]) { net(c, '#00000030', .012, q => { q.moveTo(x, y + .14); q.lineTo(x < 0 ? -.74 : .74, .2) }); at(c, x, y, 0, () => { c.scale(.13, .155); dot(c, 0, 0, 1, k); dot(c, -.35, -.4, .2, '#ffffff80') }) }
      R(c, '#00000014', -.92, .66, 1.84, .05); R(c, '#fff6e2', -.7, -.3, 1.4, .97); R(c, M.dam, -.7, -.68, 1.4, .27); R(c, M.nhan2, -.64, -.63, 1.28, .025); R(c, M.nhan2, -.64, -.485, 1.28, .025); for (const x of [-.36, 0, .36]) ht(c, 'xu', x, -.545, .062);
      R(c, '#bfe3f5', -.6, 0, .46, .4); R(c, '#ffffff70', -.56, .04, .08, .32); R(c, '#e8d3ac', -.6, .4, .46, .27); R(c, '#bfe3f5', .14, 0, .46, .4); R(c, '#ffffff70', .18, .04, .08, .32); R(c, '#e8d3ac', .14, .4, .46, .27); R(c, '#9a5a2c', -.1, -.02, .2, .69); R(c, '#ffe9ad', -.075, .02, .15, .4); R(c, '#e8d3ac', -.76, .66, 1.52, .05);
      for (let i = 0; i < 9; i++) { const x = -.81 + i * .18, k = i % 2 ? '#ffffff' : M.dam; G(c, k, [x * .9, -.41], [(x + .18) * .9, -.41], [x + .18, -.13], [x, -.13]); c.fillStyle = k; c.beginPath(); c.arc(x + .09, -.13, .09, 0, PI); c.fill() }
      net(c, '#8f0b15', .075, q => { q.moveTo(-.9, .2); q.quadraticCurveTo(0, .46, .9, .2) }); net(c, '#e02a30', .055, q => { q.moveTo(-.9, .19); q.quadraticCurveTo(0, .45, .9, .19) }); for (const x of [-.9, .9]) { R(c, '#d9b45c', x - .022, .1, .044, .6); dot(c, x, .1, .042, '#f0cf78') } ht(c, 'no', 0, .34, .24); c.restore();
    },
    dep(c, M) { const g = [['chau', -.05, -.05, .62, 0], ['tra', .55, .52, .2, 0], ['chung', -.58, .52, .22, 0], ['xu', .16, .64, .09, .2], ['li', -.24, .6, .14, .12]]; for (const [n, x, y, s, a] of g) ht(c, n, x, y, s, a); R(c, M.nhan2, -1.6, .73, 3.2, .03) },
    den(c) { for (const [x, y, s] of [[-.6, -.3, .5], [0, .05, .72], [.6, -.24, .5]]) { net(c, '#ffd97a', .012, q => { q.moveTo(x, -2); q.lineTo(x, y - s * .5) }); ht(c, 'den', x, y, s) } },
    thuyen(c) { ht(c, 'sen', 0, .2, .62); ht(c, 'sen', -.62, .42, .3); ht(c, 'sen', .62, .42, .3) },
  };
  const to = (n, s = .8, ...k) => c => ht(c, n, 0, 0, s, 0, ...k); // một họa tiết lớn
  for (const n of ['no', 'hoa', 'hoad', 'mau', 'huy', 'de', 'gau', 'nhan', 'hong', 'holo', 'quat', 'lan', 'thong']) VE['o_' + n] = to(n, n === 'lan' ? .7 : n === 'thong' ? .8 : n === 'no' ? .56 : .72);
  const hinh = (c, M, n, x, y, w, h, s = .47) => { const k = Math.min(w, h) * s; at(c, x + w / 2, y + h / 2, 0, () => { c.scale(k, k); (VE[n] || (() => ht(c, n, 0, 0, .8)))(c, M) }) };
  const kin = (c, n, x, y, w, h, b, s, m) => { c.save(); c.beginPath(); c.rect(x, y, w, h); c.clip(); c.globalAlpha = m; for (let j = 0, Y = y + b * .4; Y < y + h + b; Y += b * .86, j++) for (let X = x + (j % 2 ? b * .5 : 0); X < x + w + b; X += b) ht(c, n, X, Y, s, (j * 7 + X) % 1 * .6); c.restore() };

  /* ---- khối chữ: tự co cho vừa ô ---- */
  const dongCh = (c, t, w0) => { const f = w => { const d = ['']; for (const z of t.trim().split(/\s+/)) { const s = d.at(-1) ? d.at(-1) + ' ' + z : z; c.measureText(s).width > w && d.at(-1) ? d.push(z) : d[d.length - 1] = s } return d }; let d = f(w0); if (d.length > 1) for (let w = w0 * .97; w > w0 * .4; w *= .97) { const e = f(w); if (e.length > d.length || e.some(z => c.measureText(z).width > w)) break; d = e } return d }; // chia dòng đều nhau
  const fo = (f, px) => `${f[1]} ${px}px "${f[0]}","Charm",${PHU}`;
  function gian(c, t, x, y, px, k, a, w, g = .24) { c.font = `700 ${px}px ${PHU}`; const l = [...t], ln = q => l.reduce((s, z) => s + c.measureText(z).width + q * g, -q * g); let W = ln(px); if (W > w) { px *= w / W; c.font = `700 ${px}px ${PHU}`; W = ln(px) } let X = a === 'center' ? x - W / 2 : x; c.fillStyle = k; c.textAlign = 'left'; c.textBaseline = 'alphabetic'; for (const z of l) { c.fillText(z, X, y); X += c.measureText(z).width + px * g } }
  function khoi(c, M, o, x, y, w, h, a, phan = 'du', k = {}) {
    const f = o.font ? [Ve.phong(o.font).n, Ve.phong(o.font).w] : M.f, tx = t => o.font ? Ve.tx(o.font, t) : t, fn = o.font ? f : M.fn, tp = /^TP /.test(f[0]) ? .26 : 0, tn = /^TP /.test(fn[0]) ? .3 : 0, X = a === 'center' ? x + w / 2 : x, K = { chu: M.chu, phu: M.phu, nhan: M.nhan, ...k }, tieu = (M.hoa && !o.font ? o.tieu.toUpperCase() : o.tieu).trim(), I = [], bia = phan !== 'trong', trong = phan !== 'bia', treo = o.khuon === 'treo';
    if (bia) { if (o.phude) I.push(['gian', o.phude.toUpperCase(), 13, 12, K.phu]); if (tieu) I.push(['tieu', tieu, (phan === 'bia' ? 76 : 50) * (M.co || 1), 14]); if (trong) I.push(['vach', 0, 3, 17]) }
    if (trong) { I.push(['gian', (o.mo || 'Thân tặng').toUpperCase(), 11.5, 7, K.phu], ['ten', o.den, 34, 13]); if (o.chuc.trim()) I.push(['chuc', o.chuc.trim(), 22, 16]); I.push(['gian', 'NGƯỜI TẶNG', 11.5, 7, K.phu], ['ten', o.tu, 32, 0]) }
    const xep = s => { let H = 0; const r = I.map(([l, t, px, sau, kk]) => { px *= s; let d = [t], cao = px, fnt; if (l === 'tieu') { c.font = fo(f, px); const m = Math.max(...tx(t).split(' ').map(z => c.measureText(z).width)); if (m > w) px *= w / m, c.font = fo(f, px); d = dongCh(c, tx(t), w); cao = (d.length * (M.gian || 1.16) + tp) * px } else if (l === 'chuc') { c.font = `600 ${px}px ${PHU}`; d = dongCh(c, t, w); cao = d.length * px * 1.5 } else if (l === 'ten') { if (t) { t = tx(t); c.font = fo(fn, px); const m = c.measureText(t).width; if (m > w) { if (m > w * 1.5) { px *= .8; c.font = fo(fn, px); d = dongCh(c, t, w); const q = Math.max(...d.map(z => c.measureText(z).width)); if (q > w) px *= w / q } else { px *= w / m; d = [t] } } else d = [t] } cao = (d.length * 1.2 + (t ? tn : 0)) * px } const q = { l, d, px, cao, sau: sau * s, kk, t }; H += cao + q.sau; return q }); return [H, r] };
    let s = Math.min(phan === 'bia' ? 2.4 : phan === 'trong' ? 2 : 1.7, w / (treo ? 170 : 230)), r, H; for (; ; s *= .97) { [H, r] = xep(s); if (H <= h || s < .25) break }
    khoi.co = s * 22; let Y = y + (M.tren && !treo ? 0 : (h - H) / 2);
    for (const q of r) {
      if (q.l === 'gian') gian(c, q.d[0], X, Y + q.px * .86, q.px, q.kk, a, w); else if (q.l === 'vach') { const z = 44 * s; R(c, K.nhan, a === 'center' ? X - z / 2 : X, Y, z, q.px) }
      else if (q.l === 'ten' && !q.t) { c.save(); c.strokeStyle = K.phu; c.lineWidth = 1.4 * s; c.setLineDash([1.5 * s, 5 * s]); c.lineCap = 'round'; const z = Math.min(w, 260 * s), x0 = a === 'center' ? X - z / 2 : X; c.beginPath(); c.moveTo(x0, Y + q.cao * .82); c.lineTo(x0 + z, Y + q.cao * .82); c.stroke(); c.restore() }
      else { c.textAlign = a; c.textBaseline = 'alphabetic'; const g = q.l === 'tieu' ? M.gian || 1.16 : q.l === 'chuc' ? 1.5 : 1.2; c.font = q.l === 'tieu' ? fo(f, q.px) : q.l === 'ten' ? fo(fn, q.px) : `600 ${q.px}px ${PHU}`; c.fillStyle = q.l === 'chuc' ? K.chu : K.nhan; q.d.forEach((t, i) => c.fillText(t, X, Y + q.px * (q.l === 'chuc' ? 1.08 : .92 + (q.l === 'ten' ? tn : tp)) + i * q.px * g)) }
      Y += q.cao + q.sau;
    }
  }
  /* dấu cửa hàng ở chân thiệp */
  function chan(c, M, o, x, y, a, k, w) { if (!o.logo) return; const h = o.khuon === 'treo' ? 25 : 21, lw = h * 3.5; if (o.khuon === 'treo' || w < 250) { logo(c, a === 'center' ? x - lw / 2 : x, y - h, h); return } c.font = `600 11.5px ${PHU}`; const t = '99 Hùng Vương', W = lw + 9 + c.measureText(t).width, X = a === 'center' ? x - W / 2 : x; logo(c, X, y - h, h); chu(c, t, X + lw + 9, y - h / 2 + 4, 11.5, k || M.phu, { a: 'left' }) }
  const lo = (c, M, o, W) => { if (o.khuon !== 'treo') return; dot(c, W / 2, 52, 25, '#ffffff'); dot(c, W / 2, 52, 17, '#d9d9de'); c.strokeStyle = '#8a8a90'; c.lineWidth = 1.2; c.setLineDash([3, 3]); c.beginPath(); c.arc(W / 2, 52, 17, 0, TAU); c.stroke(); c.setLineDash([]) };

  /* ---- kiểu dàn trang ---- */
  const KIEU = {
    khoi(c, M, o, W, H, ph) { // hình một bên, chữ một bên
      const ng = W > H, p = Math.min(W, H) * .075, m = ph === 'bia' ? .6 : o.khuon === 'treo' ? .4 : .42, ax = ng ? W * m * .98 : W, ay = ng ? H : H * m, t = o.khuon === 'treo' ? 70 : 0; R(c, M.khoi || M.nhan, 0, 0, ax, ay); if (M.van) kin(c, M.van, 0, 0, ax, ay, 92, 17, .16); c.save(); c.beginPath(); c.rect(0, 0, ax, ay); c.clip(); hinh(c, M, M.hinh, 0, t, ax, ay - t, ng ? .46 : .44); c.restore();
      const x = ng ? ax + p : p, y = ng ? p : ay + p * .8, a = M.a || 'left'; khoi(c, M, o, x, y, W - x - p, H - y - p - 34, a, ph); chan(c, M, o, a === 'center' ? (x + W - p) / 2 : x, H - p * .8, a, 0, W - x - p) },
    nen(c, M, o, W, H, ph) { // nền họa tiết, khung chữ ở giữa
      const p = Math.min(W, H) * .085, t = o.khuon === 'treo' ? 96 : p; if (M.hinh) kin(c, M.hinh, 0, 0, W, H, M.b || 108, M.s || 25, M.m || .9); else M.ve?.(c, W, H); R(c, M.giay || '#ffffff', p, t, W - 2 * p, H - p - t); c.strokeStyle = M.nhan; c.lineWidth = 1; c.strokeRect(p + 9, t + 9, W - 2 * p - 18, H - p - t - 18); const x = p * 1.85; khoi(c, M, o, x, t + p * .7, W - 2 * x, H - t - p * 2.4 - 28, 'center', ph); chan(c, M, o, W / 2, H - p * 1.5, 'center', 0, W - 2 * x) },
    trung(c, M, o, W, H, ph) { // tối giản, một họa tiết nhỏ
      const S = Math.min(W, H), p = S * .06, t = o.khuon === 'treo' ? 88 : 0; M.ve?.(c, W, H); c.strokeStyle = M.nhan; c.lineWidth = 1; if (!M.khongVien) c.strokeRect(p, p, W - 2 * p, H - 2 * p); const s = ph === 'bia' ? S * .36 : S * (W > H ? .15 : .24), y = p * (W > H ? 1.4 : 1.7) + t; hinh(c, M, M.hinh, 0, y, W, s, .5); khoi(c, M, o, p * 2.4, y + s + p * .3, W - p * 4.8, H - y - s - p * 2.3 - 24, 'center', ph); chan(c, M, o, W / 2, H - p * 1.75, 'center', 0, W - p * 4) },
    chu(c, M, o, W, H, ph) { // chữ lớn, hình ở góc
      const S = Math.min(W, H), p = S * .085, ng = W > H, t = o.khuon === 'treo' ? 78 : 0; M.ve?.(c, W, H); const s = ng ? H * .58 : W * (ph === 'bia' ? .8 : .52); c.save(); c.globalAlpha = M.m || 1; hinh(c, M, M.hinh, W - s * (ng ? .98 : .96), H - s * (ng ? 1 : .98), s, s, .5); c.restore(); khoi(c, { ...M, tren: 1 }, o, p, p + t, ng ? W * .57 - p : W - 2 * p, ng ? H - 2 * p - 36 : H - p - t - s - 6, 'left', ph); chan(c, M, o, p, H - p, 'left', 0, ng ? 400 : W - s) },
    ruy(c, M, o, W, H, ph) { // nơ và ruy băng như hộp quà
      const ng = W > H, S = Math.min(W, H), p = S * .075, b = S * .085, t = o.khuon === 'treo' ? 60 : 0; if (M.van) kin(c, M.van, 0, 0, W, H, 84, 13, .2); const X = ng ? W * .19 : W / 2, Y = ng ? H / 2 : H * (ph === 'bia' ? .32 : .17) + t, q = (x, y, w, h) => { R(c, M.no, x, y, w, h); c.fillStyle = '#ffffff40'; w < h ? (c.fillRect(x + w * .1, y, w * .06, h), c.fillRect(x + w * .84, y, w * .06, h)) : (c.fillRect(x, y + h * .1, w, h * .06), c.fillRect(x, y + h * .84, w, h * .06)) }; q(X - b / 2, 0, b, ng ? H : Y); q(0, Y - b / 2, ng ? X : W, b); if (!ng) q(X - b / 2, 0, b, H); ht(c, 'no', X, Y, S * (ng ? .24 : .22), 0, M.no, M.no2);
      const x = ng ? W * .37 : p, y = ng ? p : Y + S * .29; R(c, M.giay || '#ffffff', x, y, W - x - p, H - y - p); khoi(c, M, o, x + p * .7, y + p * .6, W - x - p * 2.4, H - y - p * 2.4 - 24, 'center', ph); chan(c, M, o, (x + W - p) / 2, H - p * 1.6, 'center', 0, W - x - p * 2) },
    hoa(c, M, o, W, H, ph) { // hoa ở hai góc
      const S = Math.min(W, H), t = o.khuon === 'treo' ? 70 : 0, p = S * .09; M.ve?.(c, W, H); M.goc(c, W, H, S); const mx = W > H ? W * .2 : p * 1.3, my = W > H ? p * 1.1 : S * .3 + t; khoi(c, M, o, mx, my, W - 2 * mx, H - my - (W > H ? p : S * .27) - 40, 'center', ph); chan(c, M, o, W / 2, H - p * (W > H ? .75 : 1), 'center', 0, 300) },
  };
  /* góc hoa */
  const gHoa = (l, k = 1) => (c, W, H, S) => { const s = S * .115 * k; for (const [q, X, Y, a] of [[1, 0, 0, 0], [-1, W, H, PI]]) at(c, X, Y, a, () => { for (const [i, x, y, z, g] of [[1, 2.35, .5, .62, 1], [1, .45, 2.4, .6, 2], [0, 1.45, .55, .82, .4], [0, .5, 1.5, .84, 1.2], [2, .55, .5, 1.12, .2], [1, 1.5, 1.4, .5, 0]]) ht(c, l[i % l.length], x * s, y * s, z * s, g) }) };
  const gCanh = (n, s) => (c, W, H, S) => { branch(c, W + 8, -8, 2.45, S * .46, n, s); branch(c, -8, H + 6, -.7, S * .42, n, s + 9) };
  const gMot = (n, s = .2, ...k) => (c, W, H, S) => { ht(c, n, S * s, S * s, S * s * .8, -.2, ...k); ht(c, n, W - S * s, H - S * s, S * s * .8, .2, ...k) };
  const may = k => (c, W, H) => Ve.N.may(c, W, H, 8, k), song = k => (c, W, H) => Ve.N.song(c, W, H, 9, k), cb = k => (c, W, H) => cham(c, W, H, k, 46, 3.5);

  /* ---- mẫu gốc, thêm nhiều mẫu nữa ở thiepmoi.js: [tên, kiểu, nền, chữ, phụ, nhấn, nhấn 2, phông tiêu đề, phông tên, thêm] ---- */
  const TA = ['TP Thien An', 400], CH = ['Charm', 700], DA = ['Dancing Script', 700], PF = ['Playfair Display', 800], CG = ['Cormorant Garamond', 600], MO = ['Montserrat', 800], AN = ['Anton', 400], OS = ['Oswald', 600], JO = ['Josefin Sans', 600], LO = ['Lora', 700], BA = ['Baloo 2', 700], LB = ['Lobster', 400], GV = ['Great Vibes', 400], MN = ['Charmonman', 700], PT = ['Pattaya', 400];
  const DS = {
    tangia: [
      ['Nhà mới xanh', 'khoi', '#ffffff', '#24313a', '#6d7b85', '#0f6b5c', '#ffc857', PF, CH, { hinh: 'nha', khoi: '#bfe3da', dam: '#0f6b5c' }],
      ['Phố nhà', 'khoi', '#fffaf3', '#33261f', '#85746a', '#c4492b', '#f4b860', MO, DA, { hinh: 'pho', khoi: '#f8d9b8', dam: '#7d2f1f' }],
      ['Cửa đỏ', 'khoi', '#ffffff', '#2c2424', '#80706f', '#b3202c', '#f3c25a', LO, CH, { hinh: 'cua', khoi: '#f3e4d4', dam: '#b3202c' }],
      ['Chìa khóa vàng', 'khoi', '#14302b', '#f4efe2', '#a9c0b5', '#f0c765', '#f0c765', PF, CH, { hinh: 'chia', khoi: '#0d221e' }],
      ['Nhà tối giản', 'trung', '#fbfaf7', '#2b2b2b', '#85817a', '#2b2b2b', '#e8b04a', CG, CG, { hinh: 'nha', dam: '#4a5a62' }],
      ['An cư', 'chu', '#e6502e', '#ffffff', '#ffe0d2', '#ffffff', '#ffd05c', AN, LB, { hinh: 'nha', hoa: 1, dam: '#7c1f0d', gian: 1.26 }],
      ['Xanh phố', 'chu', '#e9f1f8', '#17324a', '#64808f', '#0a5ea8', '#ffd400', MO, PT, { hinh: 'pho', dam: '#0a5ea8' }],
      ['Hoa mừng', 'hoa', '#fffdf9', '#3c3430', '#8c7d75', '#a8433b', '#e8b04a', TA, CH, { goc: gHoa(['hoad', 'hoa', 'mau']) }],
      ['Ruy băng xanh', 'ruy', '#1f5a4c', '#22362f', '#71857d', '#1f5a4c', '#e6bf6a', PF, CH, { no: '#e2b659', no2: '#b88a2f' }],
      ['Lộc vào nhà', 'nen', '#a8121c', '#4a1512', '#94694a', '#b9141c', '#f2c15a', TA, TA, { ve: may('#ffcf5a48'), giay: '#fffaf0' }],
    ],
    tet: [
      ['Giỏ quà xuân', 'khoi', '#fffaf0', '#4a1512', '#936b57', '#c4161c', '#ffd36b', TA, TA, { hinh: 'gio', khoi: '#c4161c', dam: '#8f0b15', no: '#ffd36b', no2: '#d49a2c' }],
      ['Đỏ gấm', 'nen', '#b9141c', '#4a1512', '#94694a', '#b9141c', '#f2c15a', PF, TA, { ve: (c, W, H) => Ve.N.gam(c, W, H, 9, '#ffcf5a60'), giay: '#fff9ec' }],
      ['Mai vàng', 'hoa', '#fffaf0', '#4d2f12', '#8c6b43', '#c0391b', '#f3b52a', TA, TA, { goc: gCanh('mai', 12) }],
      ['Đào hồng', 'hoa', '#fff1f4', '#5b1a2c', '#9b6474', '#c9244e', '#f0a3b8', TA, TA, { goc: gCanh('dao', 21) }],
      ['Mâm Tết', 'khoi', '#ffffff', '#40211a', '#8d7468', '#b9141c', '#f2c15a', PF, CH, { hinh: 'dep', khoi: '#ffe9b8', dam: '#b9141c' }],
      ['Đèn lồng', 'khoi', '#fff8e8', '#4a1512', '#936b57', '#b9141c', '#ffd36b', PF, TA, { hinh: 'den', khoi: '#8f0b15' }],
      ['Dê Đinh Mùi', 'khoi', '#fffdf6', '#5b2a0c', '#94683d', '#c4161c', '#ffc62b', BA, PT, { hinh: 'o_de', khoi: '#ffc62b' }],
      ['Hộp quà đỏ', 'ruy', '#c4161c', '#4a1512', '#936b57', '#c4161c', '#ffd36b', TA, TA, { no: '#f0c05a', no2: '#bf8a28', giay: '#fffaf0' }],
      ['Xuân hiện đại', 'chu', '#d3131b', '#fff3d6', '#ffd0b8', '#ffd76a', '#ffd76a', AN, LB, { hinh: 'chau', hoa: 1, gian: 1.26 }],
      ['Trắng thanh', 'trung', '#ffffff', '#33211c', '#8b7b74', '#b9141c', '#f2c15a', CG, CH, { hinh: 'o_hoa' }],
      ['Đêm hội xuân', 'chu', '#16102e', '#fff2d9', '#b5a8cf', '#ffc94f', '#ff5d6c', PF, TA, { hinh: 'gio', dam: '#8f0b15' }],
      ['Phúc lộc', 'nen', '#f4b52c', '#5b1d0c', '#96622a', '#b9141c', '#b9141c', PF, TA, { ve: song('#ffffff80'), giay: '#fffaf0' }],
    ],
    bieu: [
      ['Đen vàng', 'trung', '#121212', '#f3ead6', '#a99f8b', '#d9b45c', '#d9b45c', PF, CH, { hinh: 'o_no' }],
      ['Hộp quà', 'khoi', '#ffffff', '#1d2b3a', '#6d7b89', '#0a5ea8', '#ffd400', MO, DA, { hinh: 'hop', khoi: '#cfe5f7', no: '#0a5ea8', no2: '#073f73', dam: '#0a5ea8' }],
      ['Sen thanh', 'khoi', '#fbfdfb', '#1f4038', '#5f7f75', '#1d5a4a', '#e88fa9', LO, CH, { hinh: 'thuyen', khoi: '#d3e8dc' }],
      ['Lan tím', 'trung', '#fbf8fd', '#3b2a4a', '#85769a', '#7a3f9b', '#e2b6ef', CG, GV, { hinh: 'o_lan' }],
      ['Tùng hạc', 'khoi', '#fdfaf3', '#2a3a2f', '#76867a', '#2f6b4a', '#d9b45c', PF, CH, { hinh: 'o_thong', khoi: '#e4ecd9' }],
      ['Nơ xanh rêu', 'ruy', '#e9e4d8', '#2e3a30', '#7d8478', '#35533f', '#c9a55a', CG, CH, { no: '#35533f', no2: '#1f3527' }],
      ['Doanh nghiệp', 'chu', '#ffffff', '#14263a', '#66788a', '#0a4f94', '#ffd400', MO, LO, { hinh: 'hop', no: '#0a4f94', no2: '#06356a', co: .9 }],
      ['Xanh navy', 'nen', '#14284b', '#14284b', '#6a7893', '#14284b', '#d9b45c', PF, CH, { ve: (c, W, H) => Ve.N.thoi(c, W, H, 9, '#d9b45c50') }],
      ['Hồng đất', 'hoa', '#fbf1ec', '#4b2f2a', '#977a72', '#a8503f', '#e0a08f', CG, GV, { goc: gHoa(['hoad', 'mau']) }],
      ['Giỏ trái cây', 'khoi', '#fffdf6', '#3a3322', '#857b60', '#4c7a2a', '#f4b52c', LO, DA, { hinh: 'gio', khoi: '#e2edc4', dam: '#4c7a2a' }],
    ],
    khaitruong: [
      ['Cửa hàng mới', 'khoi', '#fffdf8', '#43201a', '#8d7468', '#c4161c', '#ffc94a', PF, CH, { hinh: 'cuahang', khoi: '#ffe3b0', dam: '#c4161c' }],
      ['Cắt băng', 'ruy', '#fff4dd', '#43201a', '#8d7468', '#c4161c', '#ffc94a', MO, LB, { no: '#d3131b', no2: '#970b12' }],
      ['Hồng phát', 'chu', '#c4161c', '#fff3d6', '#ffcdb5', '#ffd76a', '#ffd76a', AN, LB, { hinh: 'cuahang', dam: '#8f0b15', hoa: 1, gian: 1.26 }],
      ['Vàng son', 'nen', '#e8ab2c', '#4a1512', '#94694a', '#a8121c', '#a8121c', PF, TA, { hinh: 'xu', b: 96, s: 26, m: .8, giay: '#fffaf0' }],
      ['Pháo hoa', 'chu', '#0f1f3d', '#ffffff', '#a9b7d1', '#ffcf5a', '#ff6b5c', MO, PT, { hinh: 'ly', ve: (c, W, H) => { if (W > H) for (const [x, y, s] of [[.82, .2, .13], [.62, .1, .07], [.94, .42, .08]]) ht(c, 'fw', W * x, H * y, Math.min(W, H) * s) } }],
      ['Trắng sang', 'trung', '#ffffff', '#2b2424', '#86797a', '#b9141c', '#e8b04a', PF, CH, { hinh: 'o_huy' }],
    ],
    sinhnhat: [
      ['Bánh kem', 'khoi', '#fffafc', '#4b2440', '#927089', '#d63a77', '#ffc2d6', BA, PT, { hinh: 'banh', khoi: '#ffdce8', dam: '#e8588f' }],
      ['Bóng bay', 'chu', '#dff1ff', '#1d4766', '#688ba4', '#1673b8', '#ff7f9f', BA, PT, { hinh: 'banh', dam: '#f0567c', ve: cb('#ffffffb0') }],
      ['Gấu bông', 'khoi', '#fffaf2', '#5a3a22', '#977b64', '#c0632b', '#ffd59a', BA, DA, { hinh: 'o_gau', khoi: '#ffe3bd' }],
      ['Tiệc đêm', 'chu', '#231942', '#ffffff', '#b9aed8', '#ffd166', '#ff7096', MO, LB, { hinh: 'hop', no: '#ff7096', no2: '#c23f68', dam: '#5e4b9c' }],
      ['Nơ hồng', 'ruy', '#ffd5e0', '#5b2338', '#a0748a', '#cf3a6c', '#ffffff', LB, DA, { no: '#e8588f', no2: '#b52f63' }],
      ['Hoa trà', 'hoa', '#fffdfc', '#46302f', '#92807e', '#b8405a', '#f0b6c2', CG, GV, { goc: gHoa(['mau', 'hoad']) }],
    ],
    cuoi: [
      ['Nhẫn cưới', 'trung', '#fffdfa', '#4d4038', '#97877b', '#a98548', '#dcc79d', GV, GV, { hinh: 'nhan', co: 1.15 }],
      ['Hoa hồng đỏ', 'hoa', '#fffafa', '#4b1a22', '#97707a', '#b3132e', '#f0a3b8', GV, GV, { goc: gHoa(['hong']), co: 1.15 }],
      ['Ly mừng', 'khoi', '#fffaf5', '#4a2b2f', '#947a7c', '#8f2436', '#f3c25a', PF, GV, { hinh: 'ly', khoi: '#8f2436' }],
      ['Song hỷ', 'nen', '#b3132e', '#4b1a22', '#97707a', '#b3132e', '#f2c15a', TA, TA, { ve: (c, W, H) => Ve.N.tim(c, W, H, 9, '#ffffff38'), giay: '#fffaf6' }],
      ['Xanh ô liu', 'hoa', '#f8f8f1', '#39412f', '#81886f', '#5f6f3e', '#c8cfa9', CG, GV, { goc: (c, W, H, S) => { gHoa(['tulip', 'hoad'], .9)(c, W, H, S) } }],
      ['Hồng phấn', 'ruy', '#f7d9dc', '#5a2f38', '#a07d84', '#b34a62', '#ffffff', DA, DA, { no: '#c9637a', no2: '#96405a' }],
    ],
  };
  const MAU = Object.entries(DS).flatMap(([dip, l]) => l.map(([ten, kieu, nen, chu, phu, nhan, nhan2, f, fn, x], i) => ({ id: dip + i, dip, ten, kieu, nen, chu, phu, nhan, nhan2, f, fn, dam: nhan, no: '', ...x })));
  /* khuôn: [tên, rộng, cao (đơn vị vẽ), các cỡ [số thiệp mỗi tờ A4, chữ]] */
  const KHUON = { ngang: ['Thiệp ngang', 1000, 707, [[2, 'A5 · 2 thiệp'], [4, 'A6 · 4 thiệp'], [8, 'A7 · 8 thiệp']]], dung: ['Thiệp đứng', 707, 1000, [[2, 'A5 · 2 thiệp'], [4, 'A6 · 4 thiệp'], [8, 'A7 · 8 thiệp']]], treo: ['Thẻ treo giỏ quà', 471, 1000, [[6, '6,5 × 14 cm · 6 thẻ']]], gap: ['Thiệp gấp đôi', 1414, 2000, [[1, 'A6 khi gấp · 1 thiệp']]] };
  const co = o => o.khuon === 'gap' && o.xem !== 2 ? [707, 1000] : KHUON[o.khuon].slice(1, 3);
  const mot = (c, M, o, W, H, ph) => { R(c, M.nen, 0, 0, W, H); if (ph === 'trong') { const T = { ...M, ve: null, goc: null }; if (M.giay || ['nen', 'ruy'].includes(M.kieu)) R(c, M.giay || '#ffffff', 0, 0, W, H); khoi(c, T, o, 74, 90, W - 148, H - 230, 'center', 'trong'); chan(c, T, o, W / 2, H - 62, 'center', 0, 400) } else KIEU[M.kieu](c, M, ph === 'bia' ? { ...o, logo: false } : o, W, H, ph); lo(c, M, o, W) };
  /* o: {khuon, xem (thiệp gấp: 0 bìa, 1 bên trong, 2 tờ in A4), mau, tieu, phude, mo, den, tu, chuc, font, logo} */
  function ve(cv, o) {
    const c = cv.getContext('2d'), [W, H] = co(o), k = cv.width / W, M = MAU.find(m => m.id === o.mau) || MAU[0]; c._k = k; c.setTransform(1, 0, 0, 1, 0, 0); c.scale(k, k * cv.height / cv.width * W / H);
    if (o.khuon !== 'gap') return mot(c, M, o, W, H, 'du'); if (o.xem !== 2) return mot(c, M, o, W, H, o.xem ? 'trong' : 'bia');
    const o1 = (x, y, xoay, f) => { c.save(); c.translate(x, y); if (xoay) c.rotate(PI); c.beginPath(); c.rect(0, 0, 707, 1000); c.clip(); f(); c.restore() }, sang = M.giay || (['nen', 'ruy'].includes(M.kieu) ? '#ffffff' : M.nen);
    o1(707, 1000, 0, () => mot(c, M, o, 707, 1000, 'bia')); o1(0, 1000, 0, () => { R(c, M.nen, 0, 0, 707, 1000); if (o.logo) logo(c, 353.5 - 63, 890, 36) }); // nửa dưới: mặt ngoài
    o1(707, 1000, 1, () => mot(c, M, o, 707, 1000, 'trong')); o1(1414, 1000, 1, () => { R(c, sang, 0, 0, 707, 1000); hinh(c, M, M.hinh || 'hoa', 0, 0, 707, 1000, .2) }); // nửa trên: mặt trong, in ngược đầu
  }
  return { cong: { KIEU, R, G, net, hinh, kin, khoi, chan, gHoa, gCanh, ht, may, song, cb }, get coChu() { return khoi.co }, DIP, TIEU, PHUDE, NHAN, KHUON, MAU, cau, co, ve };
})();
