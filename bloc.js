/* Lịch bloc xưa: tờ lịch giấy mỏng mỗi ngày một tờ như thập niên 1990. Ngày âm, can chi, giờ hoàng đạo và tiết khí tính bằng công thức thiên văn.
   Thêm mẫu: thêm một dòng vào MAU. bo là cách dàn tờ lịch (xem BO), bia là tấm bìa treo phía sau. */
const Bloc = (() => {
  const { TAU, at, dot, box, lin, rng, branch } = Ve.cong, PI = Math.PI, SO = 'Alfa Slab One', OS = 'Oswald', SX = 'Old Standard TT', BV = 'Be Vietnam Pro';
  const CAN = ['Giáp', 'Ất', 'Bính', 'Đinh', 'Mậu', 'Kỷ', 'Canh', 'Tân', 'Nhâm', 'Quý'], CHI = ['Tý', 'Sửu', 'Dần', 'Mão', 'Thìn', 'Tỵ', 'Ngọ', 'Mùi', 'Thân', 'Dậu', 'Tuất', 'Hợi'], THU = ['Chủ nhật', 'Thứ hai', 'Thứ ba', 'Thứ tư', 'Thứ năm', 'Thứ sáu', 'Thứ bảy'];
  const TIET = ['Xuân phân', 'Thanh minh', 'Cốc vũ', 'Lập hạ', 'Tiểu mãn', 'Mang chủng', 'Hạ chí', 'Tiểu thử', 'Đại thử', 'Lập thu', 'Xử thử', 'Bạch lộ', 'Thu phân', 'Hàn lộ', 'Sương giáng', 'Lập đông', 'Tiểu tuyết', 'Đại tuyết', 'Đông chí', 'Tiểu hàn', 'Đại hàn', 'Lập xuân', 'Vũ thủy', 'Kinh trập'];
  /* ca dao, tục ngữ */
  const CAU = ['Ăn quả nhớ kẻ trồng cây', 'Có công mài sắt, có ngày nên kim', 'Gần mực thì đen, gần đèn thì sáng', 'Một cây làm chẳng nên non, ba cây chụm lại nên hòn núi cao', 'Đi một ngày đàng, học một sàng khôn', 'Công cha như núi Thái Sơn, nghĩa mẹ như nước trong nguồn chảy ra', 'Lời nói chẳng mất tiền mua, lựa lời mà nói cho vừa lòng nhau', 'Thương người như thể thương thân', 'Tốt gỗ hơn tốt nước sơn', 'Uống nước nhớ nguồn', 'Bầu ơi thương lấy bí cùng, tuy rằng khác giống nhưng chung một giàn', 'Chị ngã em nâng', 'Lá lành đùm lá rách', 'Không thầy đố mày làm nên', 'Học ăn, học nói, học gói, học mở', 'Anh em như thể tay chân', 'Thuận vợ thuận chồng, tát biển Đông cũng cạn', 'Kiến tha lâu cũng đầy tổ', 'Nước chảy đá mòn', 'Đói cho sạch, rách cho thơm', 'Một nụ cười bằng mười thang thuốc bổ', 'Cái nết đánh chết cái đẹp', 'Con hơn cha là nhà có phúc', 'Muốn sang thì bắc cầu kiều, muốn con hay chữ thì yêu lấy thầy', 'Lửa thử vàng, gian nan thử sức', 'Chớ thấy sóng cả mà ngã tay chèo', 'Bán anh em xa, mua láng giềng gần', 'Người ta là hoa đất', 'Tấc đất tấc vàng', 'Đoàn kết thì sống, chia rẽ thì chết', 'Kính trên nhường dưới', 'Trong nhà êm ấm, ngoài ngõ yên vui', 'Một điều nhịn, chín điều lành', 'Ở hiền gặp lành', 'Có chí thì nên', 'Trăm nghe không bằng một thấy', 'Ăn có nhai, nói có nghĩ', 'Mùng một Tết cha, mùng hai Tết mẹ, mùng ba Tết thầy', 'Tháng Giêng là tháng ăn chơi, tháng Hai trồng đậu, tháng Ba trồng cà', 'Chuồn chuồn bay thấp thì mưa, bay cao thì nắng, bay vừa thì râm'];
  const phu = l => l.join(', ');
  const troiO = n => { const T = (n - .5 - 7 / 24 - 2451545) / 36525, r = PI / 180, M = (357.5291 + 35999.0503 * T - .0001559 * T * T) * r; let L = 280.46645 + 36000.76983 * T + .0003032 * T * T + (1.9146 - .004817 * T) * Math.sin(M) + (.019993 - .000101 * T) * Math.sin(2 * M) + .00029 * Math.sin(3 * M); L -= 360 * Math.floor(L / 360); return Math.floor(L / 15) };
  const nho = new Map();
  /* mọi thứ in trên tờ lịch của một ngày */
  function tin(d, m, y) {
    const k = `${d}/${m}/${y}`; if (nho.has(k)) return nho.get(k); const n = Lich.jd(d, m, y), am = Lich.am(d, m, y), [ad, at_, ay, nhuan] = am, D = new Date(y, m - 1, d); if (y < 100) D.setFullYear(y); const t30 = new Date(D); t30.setDate(d + 30 - ad); const du = Lich.am(t30.getDate(), t30.getMonth() + 1, t30.getFullYear())[0] === 30;
    const chi = (n + 1) % 12, ds = b => [0, 1, 4, 5, 7, 10].map(i => (b + i) % 12), gio = ds((8 + chi * 2) % 12).sort((a, b) => a - b), hoang = ds((at_ - 1) * 2 % 12).includes(chi), mai = new Date(D); mai.setDate(d + 1); const am2 = Lich.am(mai.getDate(), mai.getMonth() + 1, mai.getFullYear()), le = [], a = !nhuan && Lich.LE_A[`${ad}/${at_}`], b = Lich.LE_D[`${d}/${m}`]; let nghi = false;
    if (am2[0] === 1 && am2[1] === 1) { le.push('Giao thừa'); nghi = true } if (a) { le.push(a[0]); nghi ||= !!a[1] } if (b) { le.push(b[0]); nghi ||= !!b[1] }
    const th = troiO(n + 1), o = { d, m, y, n, thu: THU[D.getDay()], cn: D.getDay() === 0, t7: D.getDay() === 6, am, amNgay: ad, amThang: (Lich.cong.TEN_AM[at_] || '') + (nhuan ? ' nhuận' : ''), du, nam: `${CAN[(ay + 6) % 10]} ${CHI[(ay + 8) % 12]}`, thang: `${CAN[(ay * 12 + at_ + 3) % 10]} ${CHI[(at_ + 1) % 12]}`, ngay: `${CAN[(n + 9) % 10]} ${CHI[chi]}`, gio: gio.map(i => CHI[i]), gioD: gio.map(i => `${CHI[i]} (${(i * 2 + 23) % 24}-${(i * 2 + 1) % 24}h)`), hoang, tiet: TIET[th], tietMoi: th !== troiO(n), le, nghi, cau: CAU[n % CAU.length] };
    if (nho.size > 400) nho.clear(); nho.set(k, o); return o;
  }

  /* ---- mẫu: giấy, màu dải, màu số ngày thường, thứ bảy, chủ nhật, chữ, chữ nhạt, bìa ---- */
  const M_ = (id, ten, bo, giay, dai, so, bay, cn, chu, nhat, bia, x) => ({ id, ten, bo, giay, dai, so, bay, cn, chu, nhat, bia, ...x });
  const MAU = [
    M_('do90', 'Bloc đỏ 1990', 'xua', 'mong', '#c3202a', '#1d5c3a', '#1c4f8f', '#c3202a', '#2b2118', '#7b6a4e', 'do'),
    M_('xanh92', 'Bloc xanh lá 1992', 'xua', 'mong', '#1f6b43', '#1f6b43', '#1f6b43', '#c3202a', '#22301f', '#6f7455', 'xanh'),
    M_('lam', 'Bloc xanh dương', 'xua', 'trang', '#1d4d8c', '#1d4d8c', '#1d4d8c', '#c8242c', '#1e2836', '#69717c', 'lam'),
    M_('den', 'Bloc đen trắng', 'xua', 'mong', '#26221d', '#26221d', '#26221d', '#b3261f', '#26221d', '#766a54', 'go'),
    M_('cot', 'Bloc hai cột', 'cot', 'mong', '#b6282b', '#26221d', '#1c4f8f', '#c3202a', '#2b2118', '#7b6a4e', 'do'),
    M_('cotx', 'Hai cột xanh rêu', 'cot', 'do', '#3f5b3c', '#2c3b29', '#2c3b29', '#b3261f', '#2c3324', '#74735a', 'xanh'),
    M_('khung', 'Khung hoa văn', 'khung', 'mong', '#a8231f', '#a8231f', '#a8231f', '#c3202a', '#3a2417', '#87694a', 'do'),
    M_('khungx', 'Khung chàm', 'khung', 'trang', '#22406e', '#22406e', '#22406e', '#b8282b', '#1f2b3f', '#6a7688', 'lam'),
    M_('tet', 'Tờ lịch Tết', 'tron', 'dieuc', '#8d1410', '#ffd978', '#ffd978', '#ffe9b0', '#ffe9b0', '#f3c169', 'vang', { toi: 1 }),
    M_('mai', 'Mai vàng', 'tron', 'mong', '#c98a12', '#b86d08', '#b86d08', '#c3202a', '#4a3312', '#8d7142', 'vang'),
    M_('bao', 'Tờ báo xưa', 'bao', 'do', '#26221d', '#26221d', '#26221d', '#9e2018', '#26221d', '#6f6249', 'go'),
    M_('dan', 'Dân gian giấy điệp', 'dan', 'diep', '#b5301f', '#2d5b4a', '#2d5b4a', '#b5301f', '#33261a', '#806b4c', 'do'),
    M_('hong', 'Lịch hoa đào', 'khung', 'hong', '#b8315a', '#b8315a', '#b8315a', '#c3202a', '#4d2230', '#94687a', 'hong', { hoa: 'dao' }),
    M_('chi', 'Lịch chì tím', 'cot', 'trang', '#5a3a7c', '#432b61', '#432b61', '#b8282b', '#2f2340', '#776b87', 'lam'),
  ];

  const net = (c, k, w, ...p) => { c.strokeStyle = k; c.lineWidth = w; c.beginPath(); p.forEach(([x, y], i) => c[i ? 'lineTo' : 'moveTo'](x, y)); c.stroke() };
  function tx(c, t, x, y, px, k, { f = SX, w = 700, a = 'center', max = 0, g = 0, hoa } = {}) { // chữ một dòng, tự co cho vừa max, g: giãn chữ
    t = String(t); if (hoa) t = t.toUpperCase(); const ft = () => { c.font = `${w} ${px}px "${f}","Be Vietnam Pro",serif` }; ft(); const l = g ? [...t] : [t], r = () => l.reduce((s, z) => s + c.measureText(z).width + px * g, -px * g); let z = r(); if (max && z > max) { px *= max / z; ft(); z = r() }
    c.fillStyle = k; c.textAlign = 'left'; c.textBaseline = 'alphabetic'; let X = a === 'center' ? x - z / 2 : a === 'right' ? x - z : x; for (const q of l) { c.fillText(q, X, y); X += c.measureText(q).width + px * g } return z;
  }
  const doanV = (c, t, f, B, k, x) => Ve.chuVua(c, t, f, B, k, x);
  const soKhit = (c, d, x, y, cao, rong, k, f = SO, w = 400) => { // số ngày: vừa chiều cao và chiều rộng, canh giữa theo nét thật
    const t = String(d); let px = cao / .72; const ft = () => { c.font = `${w} ${px}px "${f}",serif` }; ft(); const z = c.measureText(t).width; if (z > rong) { px *= rong / z; ft() } const m = c.measureText(t), A = m.actualBoundingBoxAscent, D = m.actualBoundingBoxDescent; c.fillStyle = k; c.textAlign = 'center'; c.textBaseline = 'alphabetic'; c.fillText(t, x, y + (A - D) / 2); return px;
  };
  const hoaVan = (c, x, y, s, k) => at(c, x, y, 0, () => { c.fillStyle = k; for (let i = 0; i < 4; i++) { c.rotate(PI / 2); c.beginPath(); c.moveTo(0, 0); c.quadraticCurveTo(s * .5, -s * .55, s, 0); c.quadraticCurveTo(s * .5, s * .55, 0, 0); c.fill() } dot(c, 0, 0, s * .2, k) });
  const gocHoa = (c, W, H, l, s, k) => { for (const [x, y, a, b] of [[l, l, 1, 1], [W - l, l, -1, 1], [l, H - l, 1, -1], [W - l, H - l, -1, -1]]) { c.save(); c.translate(x, y); c.scale(a, b); c.strokeStyle = k; c.lineWidth = s * .07; c.lineCap = 'round'; c.beginPath(); c.moveTo(0, s); c.quadraticCurveTo(0, 0, s, 0); c.moveTo(s * .18, s * 1.3); c.bezierCurveTo(s * .2, s * .5, s * .62, s * .5, s * .6, s * .72); c.bezierCurveTo(s * .56, s * .9, s * .34, s * .8, s * .42, s * .66); c.moveTo(s * 1.3, s * .18); c.bezierCurveTo(s * .5, s * .2, s * .5, s * .62, s * .72, s * .6); c.bezierCurveTo(s * .9, s * .56, s * .8, s * .34, s * .66, s * .42); c.stroke(); dot(c, s * .3, s * .3, s * .1, k); c.restore() } };
  /* đàn lợn âm dương, vẽ phỏng nét tranh Đông Hồ */
  function lon(c, x, y, s, k = '#d98a3a', l = 1) {
    at(c, x, y, 0, () => { c.scale(s * l, s); const v = '#2b2018', D = (f, m) => { c.beginPath(); f(); if (m) { c.fillStyle = m; c.fill() } c.strokeStyle = v; c.lineWidth = .045; c.lineJoin = c.lineCap = 'round'; c.stroke() };
      for (const X of [-.62, -.36, .34, .6]) D(() => { c.moveTo(X - .1, .3); c.lineTo(X - .07, .74); c.lineTo(X + .1, .74); c.lineTo(X + .12, .3) }, k);
      D(() => { c.moveTo(-.86, -.08); c.bezierCurveTo(-.84, -.62, .3, -.72, .62, -.4); c.bezierCurveTo(.8, -.42, .96, -.3, 1.04, -.1); c.lineTo(1.18, -.06); c.lineTo(1.18, .16); c.lineTo(1.02, .2); c.bezierCurveTo(.9, .42, .7, .4, .56, .38); c.bezierCurveTo(.2, .6, -.5, .6, -.72, .36); c.bezierCurveTo(-.86, .24, -.88, .08, -.86, -.08) }, k);
      D(() => { c.moveTo(.5, -.4); c.quadraticCurveTo(.34, -.72, .62, -.7); c.quadraticCurveTo(.74, -.56, .72, -.38) }, '#c3432e'); dot(c, .84, -.14, .045, v); D(() => { c.moveTo(-.86, -.06); c.bezierCurveTo(-1.1, -.1, -1.14, -.4, -.96, -.36); c.bezierCurveTo(-.86, -.32, -.94, -.2, -1.04, -.24) });
      for (const [X, Y] of [[-.36, -.04], [.22, -.02]]) { dot(c, X, Y, .27, '#f3e3bd'); D(() => c.arc(X, Y, .27, 0, TAU)); c.fillStyle = '#c3432e'; c.beginPath(); c.arc(X, Y, .22, -PI / 2, PI / 2); c.arc(X, Y + .11, .11, PI / 2, -PI / 2, true); c.arc(X, Y - .11, .11, PI / 2, -PI / 2); c.fill() } });
  }

  /* ---- các cách dàn thân tờ lịch. q: {c, W: 700, H, t, K, o, so} ---- */
  const cauO = q => (q.o.cau ?? '').trim() || q.t.cau, fCau = q => q.o.font ? { n: q.o.font.n, w: q.o.font.w } : { n: SX, w: 700 };
  const dongTen = (q, y, px = 30) => { const v = (q.o.ten || '').trim(), le = q.t.le.join(' · '), s = v || le; if (s) tx(q.c, s, q.W / 2, y, px, v ? q.K.dai === '#26221d' ? q.K.cn : q.K.toi ? q.K.so : q.nhan : q.K.cn, { max: q.W - 90, f: v && q.o.font ? q.o.font.n : SX, w: v && q.o.font ? q.o.font.w : 700 }); return !!s };
  const BO = {
    xua(q) {
      const { c, W, H, t, K, so } = q, y0 = 0; dongTen(q, y0 + 48); soKhit(c, t.d, W / 2, H * .272, H * .33, W * .78, so); const y1 = H * .555; const z = tx(c, t.thu, W / 2, y1, 66, so, { f: OS, w: 600, g: .08, hoa: 1, max: W - 200 }); for (const s of [-1, 1]) { hoaVan(c, W / 2 + s * (z / 2 + 42), y1 - 24, 20, so); net(c, so, 2.5, [W / 2 + s * (z / 2 + 70), y1 - 24], [W / 2 + s * (W / 2 - 40), y1 - 24]) }
      doanV(c, cauO(q), fCau(q), { x: 60, y: H * .58, w: W - 120, h: H * .105, max: 32 }, K.chu, {}); const y2 = H * .705; net(c, K.nhat, 3, [40, y2], [W - 40, y2]); net(c, K.nhat, 1, [40, y2 + 7], [W - 40, y2 + 7]);
      const b = H - y2; soKhit(c, t.amNgay, W / 2, y2 + b * .33, b * .32, 190, K.chu); for (const [s, a, l] of [[-1, 'center', ['Tháng', t.amThang, t.du ? '(đủ)' : '(thiếu)']], [1, 'center', ['Năm', t.nam, t.hoang ? 'Ngày hoàng đạo' : 'Âm lịch']]]) { const X = W / 2 + s * 212; tx(c, l[0], X, y2 + b * .2, 25, K.nhat, { max: 200 }); tx(c, l[1], X, y2 + b * .35, 42, K.chu, { max: 220 }); tx(c, l[2], X, y2 + b * .49, 23, K.nhat, { max: 210, w: 400 }) }
      tx(c, `Ngày ${t.ngay}  ·  Tháng ${t.thang}  ·  Tiết ${t.tiet}`, W / 2, y2 + b * .69, 25, K.chu, { max: W - 80 }); tx(c, 'Giờ hoàng đạo: ' + phu(t.gio), W / 2, y2 + b * .84, 24, K.chu, { max: W - 80, w: 400 });
    },
    cot(q) {
      const { c, W, H, t, K, so } = q, x = W * .655; c.fillStyle = K.dai + '1c'; c.fillRect(x, 0, W - x, H); net(c, K.dai, 3, [x, 18], [x, H - 18]); const cx = x / 2, r = x + (W - x) / 2, rw = W - x - 34;
      const v = (q.o.ten || '').trim() || t.le.join(' · '); if (v) doanV(c, v, q.o.ten && q.o.font ? fCau(q) : { n: SX, w: 700 }, { x: 28, y: 18, w: x - 56, h: 62, max: 30 }, K.cn, {}); soKhit(c, t.d, cx, H * .315, H * .35, x - 70, so); tx(c, t.thu, cx, H * .59, 60, so, { f: OS, w: 600, hoa: 1, g: .05, max: x - 70 }); net(c, so, 2.5, [50, H * .625], [x - 50, H * .625]);
      doanV(c, cauO(q), fCau(q), { x: 34, y: H * .65, w: x - 68, h: H * .29, max: 37 }, K.chu, {});
      tx(c, 'Âm lịch', r, 54, 25, K.nhat, { hoa: 1, g: .1, f: OS, w: 600, max: rw }); soKhit(c, t.amNgay, r, H * .16, H * .12, rw * .8, K.dai); tx(c, 'Tháng ' + t.amThang, r, H * .285, 34, K.chu, { max: rw }); tx(c, t.du ? 'Tháng đủ' : 'Tháng thiếu', r, H * .325, 21, K.nhat, { max: rw, w: 400 }); let y = H * .42; for (const [a, b] of [['Năm', t.nam], ['Tháng', t.thang], ['Ngày', t.ngay], ['Tiết', t.tiet]]) { tx(c, a, r, y, 20, K.nhat, { w: 400 }); tx(c, b, r, y + 33, 30, K.chu, { max: rw }); y += H * .087 }
      tx(c, 'Giờ hoàng đạo', r, H * .8, 21, K.nhat, { max: rw, w: 400 }); tx(c, phu(t.gio.slice(0, 3)), r, H * .8 + 34, 26, K.chu, { max: rw }); tx(c, phu(t.gio.slice(3)), r, H * .8 + 66, 26, K.chu, { max: rw }); if (t.hoang) tx(c, 'Ngày hoàng đạo', r, H * .8 + 104, 21, K.dai, { max: rw });
    },
    khung(q) {
      const { c, W, H, t, K, so } = q; c.strokeStyle = K.dai; c.lineWidth = 6; c.strokeRect(26, 18, W - 52, H - 44); c.lineWidth = 1.8; c.strokeRect(38, 30, W - 76, H - 68); c.save(); c.translate(0, -4); gocHoa(c, W, H - 4, 48, 62, K.dai); c.restore();
      if (K.hoa) { branch(c, W + 4, -20, 2.4, 300, K.hoa, 21); branch(c, -4, H * .62, -.7, 210, K.hoa, 33) } dongTen(q, 92, 30); soKhit(c, t.d, W / 2, H * .31, H * .33, W * .7, so, 'Chonburi'); tx(c, t.thu, W / 2, H * .57, 60, K.chu, { f: 'Chonburi', w: 400, max: W - 170 }); at(c, W / 2, H * .605, 0, () => { net(c, K.dai, 2, [-190, 0], [-28, 0]); net(c, K.dai, 2, [28, 0], [190, 0]); hoaVan(c, 0, 0, 15, K.dai) });
      doanV(c, cauO(q), fCau(q), { x: 84, y: H * .628, w: W - 168, h: H * .105, max: 32 }, K.chu, {}); const y = H * .752, w = W - 150; c.fillStyle = K.dai; box(c, 75, y, w, 58, 8); c.fill(); tx(c, `Âm lịch: ngày ${t.amNgay} tháng ${t.amThang} năm ${t.nam}`, W / 2, y + 40, 31, '#fff6e0', { max: w - 40 });
      tx(c, `Ngày ${t.ngay}  ·  Tháng ${t.thang}  ·  Tiết ${t.tiet}`, W / 2, y + 92, 24, K.chu, { max: w - 90 }); tx(c, 'Giờ hoàng đạo: ' + phu(t.gio), W / 2, y + 124, 23, K.chu, { max: w - 110, w: 400 });
    },
    tron(q) {
      const { c, W, H, t, K, so } = q, r = Math.min(W * .37, H * .25), y = H * .348; if (K.toi) { Ve.N.may(c, W, H, 7, '#ffd97822') } branch(c, W + 6, -14, 2.42, 300, 'mai', 12); branch(c, -6, H * .64, -.6, 200, K.toi ? 'dao' : 'mai', 21); dot(c, W / 2, y, r, K.toi ? '#ffd9781f' : K.dai + '26'); c.strokeStyle = so; c.lineWidth = 5; c.beginPath(); c.arc(W / 2, y, r, 0, TAU); c.stroke(); c.lineWidth = 1.6; c.beginPath(); c.arc(W / 2, y, r - 13, 0, TAU); c.stroke();
      dongTen(q, 46, 32); soKhit(c, t.d, W / 2, y - r * .05, r * 1.08, r * 1.5, so); tx(c, t.thu, W / 2, y + r * .78, 34, so, { f: OS, w: 600, hoa: 1, max: r * 1.05 }); doanV(c, cauO(q), q.o.font ? fCau(q) : { n: 'Charm', w: 700 }, { x: 60, y: H * .625, w: W - 120, h: H * .125, max: 46 }, K.chu, {}); at(c, W / 2, H * .775, 0, () => { net(c, so, 2, [-230, 0], [-30, 0]); net(c, so, 2, [30, 0], [230, 0]); hoaVan(c, 0, 0, 17, so) });
      tx(c, `Ngày ${t.amNgay} tháng ${t.amThang} năm ${t.nam}`, W / 2, H * .845, 38, K.chu, { max: W - 100 }); tx(c, `Ngày ${t.ngay} · Tháng ${t.thang} · Tiết ${t.tiet}`, W / 2, H * .895, 25, K.nhat, { max: W - 100 }); tx(c, 'Giờ hoàng đạo: ' + phu(t.gio), W / 2, H * .938, 24, K.nhat, { max: W - 100 });
    },
    bao(q) {
      const { c, W, H, t, K, so } = q, l = 34, v = (q.o.ten || '').trim(); tx(c, v || 'Lịch hằng ngày', W / 2, 80, 70, K.chu, { max: W - 2 * l, f: v && q.o.font ? q.o.font.n : 'Playfair Display', w: v && q.o.font ? q.o.font.w : 800 }); net(c, K.chu, 4, [l, 102], [W - l, 102]); tx(c, `${t.thu}, ngày ${t.d} tháng ${t.m} năm ${t.y}`, W / 2, 135, 25, K.chu, { max: W - 2 * l }); net(c, K.chu, 1.6, [l, 150], [W - l, 150]);
      const x = W * .56; soKhit(c, t.d, l + (x - l) / 2 - 8, H * .36, H * .3, x - l - 40, so, 'Playfair Display', 800); net(c, K.nhat, 1.4, [x, 170], [x, H * .57]); let y = 196; for (const [a, b] of [['Âm lịch', `Ngày ${t.amNgay} tháng ${t.amThang}`], ['Năm', t.nam], ['Ngày · Tháng', `${t.ngay} · ${t.thang}`], ['Tiết khí', t.tiet], ['Ngày lễ', t.le.join(', ') || (t.hoang ? 'Ngày hoàng đạo' : 'Ngày thường')]]) { tx(c, a, x + 24, y, 21, K.nhat, { a: 'left', w: 400 }); tx(c, b, x + 24, y + 31, 30, K.chu, { a: 'left', max: W - l - x - 24 }); y += (H * .56 - 180) / 5 }
      net(c, K.chu, 1.6, [l, H * .59], [W - l, H * .59]); tx(c, 'Lời hay', W / 2, H * .635, 28, K.cn, { f: OS, w: 600, hoa: 1, g: .14 }); doanV(c, cauO(q), q.o.font ? fCau(q) : { n: 'Playfair Display', w: 800 }, { x: 60, y: H * .65, w: W - 120, h: H * .19, max: 50 }, K.chu, {}); net(c, K.chu, 1.6, [l, H * .865], [W - l, H * .865]); tx(c, 'Giờ hoàng đạo', W / 2, H * .9, 22, K.nhat, { w: 400 }); tx(c, phu(t.gioD.slice(0, 3)), W / 2, H * .935, 25, K.chu, { max: W - 2 * l }); tx(c, phu(t.gioD.slice(3)), W / 2, H * .968, 25, K.chu, { max: W - 2 * l });
    },
    dan(q) {
      const { c, W, H, t, K, so } = q; c.strokeStyle = K.chu; c.lineWidth = 5; c.strokeRect(24, 16, W - 48, H - 40); c.lineWidth = 2; c.strokeRect(34, 26, W - 68, H - 60); dongTen(q, 78, 30); soKhit(c, t.d, W * .5, H * .245, H * .25, W * .7, so); tx(c, t.thu, W / 2, H * .455, 54, K.cn, { f: OS, w: 600, hoa: 1, g: .06, max: W - 160 });
      lon(c, W * .5, H * .575, 128); lon(c, W * .21, H * .625, 66, '#e2a24c', -1); lon(c, W * .8, H * .625, 66, '#e2a24c'); net(c, K.chu, 2.5, [60, H * .69], [W - 60, H * .69]); doanV(c, cauO(q), q.o.font ? fCau(q) : { n: 'Charm', w: 700 }, { x: 70, y: H * .7, w: W - 140, h: H * .1, max: 38 }, K.chu, {});
      tx(c, `Ngày ${t.amNgay} tháng ${t.amThang} năm ${t.nam}`, W / 2, H * .855, 36, K.cn, { max: W - 110 }); tx(c, `Ngày ${t.ngay} · Tháng ${t.thang} · Tiết ${t.tiet}`, W / 2, H * .9, 24, K.chu, { max: W - 110 }); tx(c, 'Giờ hoàng đạo: ' + phu(t.gio), W / 2, H * .94, 23, K.chu, { max: W - 110, w: 400 });
    },
    /* thân tờ lịch thấp, đặt dưới ảnh: số bên trái, chữ bên phải */
    ngang(q) {
      const { c, W, H, t, K, so } = q, x = W * .4, r = x + (W - x) / 2 - 8, rw = W - x - 48; soKhit(c, t.d, x / 2 + 12, H * .33, H * .46, x - 40, so); tx(c, t.thu, x / 2 + 12, H * .73, 44, so, { f: OS, w: 600, hoa: 1, max: x - 44 }); net(c, K.nhat, 2, [x + 12, H * .1], [x + 12, H * .74]);
      const v = (q.o.ten || '').trim() || t.le.join(' · '); let y = v ? H * .17 : H * .1; if (v) tx(c, v, r, y, 31, K.cn, { max: rw, f: q.o.ten && q.o.font ? q.o.font.n : SX, w: q.o.ten && q.o.font ? q.o.font.w : 700 }); const cao = H * .74 - y; tx(c, `Ngày ${t.amNgay} tháng ${t.amThang}`, r, y + cao * .3, 40, K.chu, { max: rw }); tx(c, `Năm ${t.nam}`, r, y + cao * .52, 32, K.chu, { max: rw }); tx(c, `Ngày ${t.ngay} · Tiết ${t.tiet}`, r, y + cao * .73, 23, K.nhat, { max: rw }); tx(c, 'Giờ tốt: ' + phu(t.gio), r, y + cao * .93, 22, K.nhat, { max: rw, w: 400 });
      net(c, K.nhat, 1.6, [34, H * .785], [W - 34, H * .785]); doanV(c, cauO(q), fCau(q), { x: 46, y: H * .8, w: W - 92, h: H * .165, max: 34 }, K.chu, {});
    },
  };

  /* nền giấy có sớ, dùng vân ở tranh.js. Vẽ lên cỡ nhỏ thì dùng vân thô cho nhanh */
  function giay(c, ma, x, y, w, h) { const z = Math.hypot(c.getTransform().a, c.getTransform().b), dai = h > w, v = Tranh.van(ma, dai ? 1000 : 1500, dai ? 1500 : 1000, Math.min(w, h) * z < 420 ? 300 : 1000), s = Math.min(v.width / w, v.height / h); c.drawImage(v, 0, 0, w * s, h * s, x, y, w, h) }
  /* vết thời gian: 0 mới, 1 ngả vàng, 2 rất cũ */
  function cu(c, W, H, m, s = 1) {
    if (!m) return; const R = rng(s * 7 + 3), g = c.createRadialGradient(W / 2, H / 2, Math.min(W, H) * .3, W / 2, H / 2, Math.hypot(W, H) * .56); g.addColorStop(0, '#a8742a00'); g.addColorStop(1, m > 1 ? '#6b3f1080' : '#8a5a1a4d'); c.save(); c.globalCompositeOperation = 'multiply'; c.fillStyle = m > 1 ? '#efdcb4' : '#f7ebcf'; c.fillRect(0, 0, W, H); c.fillStyle = g; c.fillRect(0, 0, W, H);
    for (let i = 0; i < m * 26; i++) dot(c, R() * W, R() * H, 1 + R() * R() * 7, '#8a5a1a' + (m > 1 ? '40' : '26')); if (m > 1) for (let i = 0; i < 2; i++) { const x = R() * W, y = R() * H, r = 50 + R() * 90; c.strokeStyle = '#7a4a1430'; c.lineWidth = 7; c.beginPath(); c.arc(x, y, r, 0, TAU); c.stroke() } c.restore();
    if (m > 1) { for (const [a, b] of [[[0, H * .5], [W, H * .497]], [[W * .5, 0], [W * .503, H]]]) { net(c, '#5a35101f', 3, a, b); net(c, '#ffffff40', 2, a.map((v, i) => v + (i ? 3 : 0)), b.map((v, i) => v + (i ? 3 : 0))) } }
  }
  /* một tờ lịch. o: {mau, d, m, y, cau, ten, font, cu, trang: giấy in trắng, anh(x, y, w, h): vẽ ảnh khách} */
  function to(c, x, y, w, h, o) {
    const K = MAU.find(m => m.id === o.mau) || MAU[0], t = tin(o.d, o.m, o.y), z = w / 700, W = 700, H = h / z, dam = K.toi; c.save(); c.beginPath(); c.rect(x, y, w, h); c.clip(); c.translate(x, y); c.scale(z, z); if (o.trang && !dam) { c.fillStyle = '#fff'; c.fillRect(0, 0, W, H) } else giay(c, K.giay, 0, 0, W, H);
    const so = t.cn || t.nghi ? K.cn : t.t7 ? K.bay : K.so, mai = new Date(o.y, o.m - 1, o.d + 1), B = 92;
    if (!o.trang) { c.save(); c.globalAlpha = dam ? .05 : .045; soKhit(c, mai.getDate(), W / 2 + 9, H * .36 + 10, H * .3, W * .74, K.chu); c.restore() } // giấy mỏng nên thấy mờ tờ sau
    c.fillStyle = K.dai; c.fillRect(0, 0, W, B); c.fillStyle = '#ffffff2e'; c.fillRect(0, B - 9, W, 2.5); tx(c, 'Tháng ' + t.m, 34, 66, 50, dam ? '#ffd978' : '#fff8e6', { f: OS, w: 600, a: 'left', hoa: 1, g: .03 }); tx(c, t.y, W - 34, 66, 50, dam ? '#ffd978' : '#fff8e6', { f: OS, w: 600, a: 'right', g: .03 }); hoaVan(c, W / 2, B / 2, 19, dam ? '#ffd978' : '#ffe9b4');
    const q = { c, W, H: H - B, t, K, o, so, nhan: K.dai }; c.translate(0, B); if (o.anh) { const ah = (H - B) * .56; c.fillStyle = '#fff'; c.fillRect(24, 20, W - 48, ah); c.translate(0, ah + 14); BO.ngang({ ...q, H: H - B - ah - 14 }) } else (q.H / W < 1.02 ? BO.ngang : BO[K.bo])(q); c.restore(); if (o.anh) o.anh(x + 33 * z, y + (B + 29) * z, (W - 66) * z, ((H - B) * .56 - 18) * z);
    if (o.cu) { c.save(); c.beginPath(); c.rect(x, y, w, h); c.clip(); c.translate(x, y); c.scale(z, z); cu(c, W, H, o.cu, t.n % 9); c.restore() }
  }
  /* cuốn lịch: nhiều tờ xếp chồng, gáy đóng ghim */
  function tap(c, x, y, w, h, o) {
    const u = w / 700; c.save(); c.shadowColor = '#00000066'; c.shadowBlur = 26 * u * c.getTransform().a; c.shadowOffsetY = 12 * u * c.getTransform().a; c.fillStyle = '#d9c9a0'; c.fillRect(x + 4 * u, y, w - 8 * u, h + 15 * u); c.restore(); for (let i = 7; i > 0; i--) { c.fillStyle = i % 2 ? '#efe3c4' : '#d8c79d'; c.fillRect(x + (i % 3 - 1) * 1.4 * u, y, w, h + i * 2.1 * u) }
    to(c, x, y, w, h, o); c.fillStyle = lin(c, 0, y, 0, y + 20 * u, '#00000040', '#00000000'); c.fillRect(x, y, w, 20 * u); const R = rng(9); c.fillStyle = '#efe3c4'; c.beginPath(); c.moveTo(x, y - 6 * u); for (let i = 0; i <= 40; i++) c.lineTo(x + w * i / 40, y + (4 + R() * 9) * u); c.lineTo(x + w, y - 6 * u); c.fill(); for (const p of [.2, .8]) { c.fillStyle = '#8d8f94'; box(c, x + w * p - 26 * u, y - 1 * u, 52 * u, 6 * u, 3 * u); c.fill(); c.fillStyle = '#ffffff80'; c.fillRect(x + w * p - 22 * u, y, 44 * u, 1.6 * u) }
  }

  /* ---- bìa treo: tấm bìa cứng có ảnh, cuốn bloc gắn phía dưới. Đơn vị: rộng 1000 ---- */
  const BIA = {
    do: ['dieuc', '#ffd978', '#ffe9b0', 'mai'], xanh: ['kraftx', '#e9d58c', '#f6edc8', 'mai'], lam: ['luan', '#e3c577', '#f3e6bd', 'dao'], go: ['go', '#4a2c14', '#3a210f', 'dao'], vang: ['vang', '#8d1410', '#7a1210', 'dao'], hong: ['hongdao', '#8f1f45', '#6d1531', 'dao'],
  };
  function bia(c, W, H, o) {
    const K = MAU.find(m => m.id === o.mau) || MAU[0], [ma, vien, chu, hoa] = BIA[K.bia], ng = W > H; giay(c, ma, 0, 0, W, H); c.strokeStyle = vien; c.lineWidth = 5; c.strokeRect(24, 24, W - 48, H - 48); c.lineWidth = 1.6; c.strokeRect(36, 36, W - 72, H - 72); gocHoa(c, W, H, 48, 58, vien); if (ng) { branch(c, W + 8, -8, 2.42, 300, hoa, 12); branch(c, -8, H * .98, -.72, 260, hoa === 'mai' ? 'dao' : 'mai', 21) } else { branch(c, W + 8, H * .9, 3.95, 400, hoa, 12); branch(c, -8, H * .9, -.8, 400, hoa, 21) }
    const tua = (o.tua || '').trim(), ft = o.font ? { n: o.font.n, w: o.font.w } : { n: 'Chonburi', w: 400 };
    if (ng) { const pw = W * .3, ph = Math.min(H - 190, pw / .7), px = W - pw - 84, py = (H - ph) / 2 + 14, iw = px - 70 - 84; if (tua) Ve.chuVua(c, tua, ft, { x: 90, y: 60, w: iw, h: 96, max: 78 }, chu, {}); const y = tua ? 172 : 84; c.fillStyle = '#fffaf0'; c.fillRect(84, y, iw, H - y - 84); o.anh?.(96, y + 12, iw - 24, H - y - 108); tap(c, px, py, pw, ph, { ...o, anh: null }); return }
    const pw = W * .42, ph = pw * 1.36, py = H - ph - 100, ty = 74, th = tua ? 104 : 0; dot(c, W / 2, 56, 13, '#1a120c'); c.strokeStyle = vien; c.lineWidth = 4; c.beginPath(); c.arc(W / 2, 56, 17, 0, TAU); c.stroke(); if (tua) Ve.chuVua(c, tua, ft, { x: 110, y: ty + 8, w: W - 220, h: th - 8, max: 84 }, chu, {});
    const y = ty + th + 16, h = py - y - 34; c.save(); c.shadowColor = '#00000055'; c.shadowBlur = 20 * c.getTransform().a; c.fillStyle = '#fffaf0'; c.fillRect(100, y, W - 200, h); c.restore(); o.anh?.(114, y + 14, W - 228, h - 28); tap(c, (W - pw) / 2, py, pw, ph, { ...o, anh: null });
    const v = (o.chan || '').trim(); if (v) for (const [i, l] of v.split('\n').slice(0, 2).entries()) tx(c, l, W / 2, H - 62 + i * 21, i ? 14 : 18, chu, { f: BV, w: 600, max: W - 160 }); if (o.logo) Lich.cong.logo(c, 74, H - 120, 34);
  }
  /* o: {kieu: 'to' tờ lịch, 'anh' tờ lịch có ảnh, 'bia' cả cuốn treo tường} */
  const co = o => o.kieu === 'bia' ? [1000, 1414] : [1000, 1414];
  function ve(cv, o) { const c = cv.getContext('2d'), [W, H] = co(o), z = cv.width / W; c.setTransform(1, 0, 0, 1, 0, 0); c.save(); c.scale(z, z); c.imageSmoothingQuality = 'high'; const g = { ...o, anh: o.anh && o.kieu !== 'to' ? o.anh(c) : null }; o.kieu === 'bia' ? bia(c, W, H, g) : to(c, 0, 0, W, H, g); c.restore() }
  const PHONG = [[SO, 400], [OS, 600], [SX, 400], [SX, 700], ['Chonburi', 400], ['Playfair Display', 800], ['Charm', 700], [BV, 600]];
  const napPhong = t => Promise.all(PHONG.map(([n, w]) => document.fonts.load(`${w} 40px "${n}"`, 'Tháng Chủ nhật Tỵ Ngọ 0123456789 ợửữấ' + (t || '')).catch(() => 0)));
  return { MAU, CAU, tin, to, tap, bia, ve, co, cu, giay, lon, gocHoa, hoaVan, soKhit, tx, PHONG, napPhong };
})();
