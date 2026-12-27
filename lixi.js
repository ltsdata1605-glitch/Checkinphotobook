/* Bao lì xì in trên A4, cắt ra gấp dán là dùng được. Đơn vị vẽ: 1/10 mm.
   Trải phẳng 100 x 283 mm: nắp trên (0-28), mặt trước (28-158) có hai tai dán, mặt sau (158-283) in ngược để gấp lên là xuôi. Gấp xong: 76 x 130 mm.
   Thêm mẫu: thêm một dòng vào MAU = mã, tên, giấy (vân ở tranh.js), viền, chữ, chữ phụ, nền ô giữa, kiểu ô giữa, hoa. */
const Lixi = (() => {
  const { at, dot, lin, branch, lantern, coin, goat, box, TAU } = Ve.cong, W = 1000, H = 2830, TAI = 120, NAP = 280, GAP = 1580, RONG = 760, CAO = 1300, SAU = 1250;
  const M = (id, ten, giay, vien, chu, phu, o, kieu, hoa) => ({ id, ten, giay, vien, chu, phu, o, kieu, hoa });
  const MAU = [
    M('mai', 'Đỏ hoa mai', 'dieu', '#ffd978', '#ffe08a', '#ffeec4', '#a30d14', 'chu', 'mai'),
    M('dao', 'Đỏ hoa đào', 'dieuc', '#f3c169', '#ffe6b3', '#ffeec4', '#fff4dc', 'chu', 'dao'),
    M('bloc', 'Tờ lịch 1990', 'mong', '#c3202a', '#a8171f', '#6b4a2a', '#fffaf0', 'bloc', 'dao'),
    M('de', 'Đinh Mùi', 'dieuc', '#ffcf6a', '#ffdf94', '#ffeec4', '#f7e3b4', 'de', 'mai'),
    M('diep', 'Giấy điệp dân gian', 'diep', '#b5301f', '#a3281a', '#6b4a2a', '#b5301f', 'chu', 'dao'),
    M('doi', 'Câu đối đỏ', 'luad', '#e9b84f', '#ffdc7a', '#ffe9b0', '#c1141d', 'doi', 'mai'),
    M('gam', 'Gấm vàng', 'luav', '#8f0e17', '#8f0e17', '#6d0a10', '#a3121b', 'chu', 'mai'),
    M('ngoc', 'Xanh ngọc', 'luax', '#e6c67a', '#f6df9e', '#efe0b4', '#f7ecd0', 'chu', 'mai'),
    M('dem', 'Đêm giao thừa', 'luan', '#e6c67a', '#ffe08a', '#f3e6bd', '#0e2340', 'phao', 'dao'),
    M('hong', 'Hồng phấn', 'hongdao', '#fff3e6', '#8b1236', '#7a1a38', '#fff5f3', 'chu', 'dao'),
    M('gon', 'Hiện đại', 'dieu', '#ffffff', '#ffffff', '#ffe9e0', '#ffffff', 'gon', ''),
    M('kraft', 'Giấy mộc', 'kraft', '#8d1410', '#8d1410', '#5a3a20', '#b8261c', 'chu', 'mai'),
  ];
  const CHU = ['Lộc', 'Phúc', 'Xuân', 'Tài', 'An', 'Thọ', 'Vui', 'Phát', 'Như Ý', 'Bình An'], TUA = ['Chúc Mừng Năm Mới', 'Xuân Đinh Mùi 2027', 'Lì Xì May Mắn', 'Cung Chúc Tân Xuân', 'Phúc Lộc Đầy Nhà', 'Mừng Tuổi Mới'];
  const TP = { n: 'TP Thien An', w: 400 }, SX = { n: 'Playfair Display', w: 800 }, BV = { n: 'Be Vietnam Pro', w: 600 }, vua = (c, t, f, x, y, w, h, max, k) => t && Ve.chuVua(c, t, f, { x, y, w, h, max }, k, {});
  const giay = (c, m, x, y, w, h) => Bloc.giay(c, m.giay, x, y, w, h);
  function chuLon(c, t, x, y, r, k, f) { if (f) return vua(c, t, f, x - r * .8, y - r * .62, r * 1.6, r * 1.24, r * 1.15, k); vua(c, t, TP, x - r * .74, y - r * .7, r * 1.48, r * 1.4, r * 1.5, k) }
  /* ô tròn giữa: ảnh khách, chữ lớn hoặc hình */
  function oGiua(c, m, o, x, y, r) {
    c.save(); c.shadowColor = '#00000040'; c.shadowBlur = 22 * c.getTransform().a; dot(c, x, y, r + 16, m.vien); c.restore(); dot(c, x, y, r + 8, m.giay === 'mong' || m.giay === 'diep' ? '#fffaf0' : m.o); dot(c, x, y, r, m.vien); dot(c, x, y, r - 4, m.o);
    if (o.anh) { c.save(); c.beginPath(); c.arc(x, y, r - 4, 0, TAU); c.clip(); o.anh(x - r, y - r, r * 2, r * 2); c.restore(); return }
    if (m.kieu === 'de') return goat(c, x, y + r * .12, r * .56); if (m.kieu === 'phao') { Ve.cong.firework(c, x - r * .3, y - r * .25, r * .52, '#ffd978', 3); Ve.cong.firework(c, x + r * .42, y - r * .42, r * .36, '#ff8f7a', 8); Ve.cong.firework(c, x + r * .3, y + r * .2, r * .3, '#9fd3ff', 5); c.save(); c.beginPath(); c.arc(x, y, r - 4, 0, TAU); c.clip(); c.fillStyle = '#071426'; for (let i = 0; i < 9; i++) c.fillRect(x - r + i * r * .23, y + r * (.52 + (i * 7 % 5) * .06), r * .2, r); c.restore(); return }
    const sang = parseInt(m.o.slice(1, 3), 16) + parseInt(m.o.slice(3, 5), 16) > 330; chuLon(c, o.chu, x, y, r, sang ? '#b5161d' : '#ffe08a', o.font);
  }
  /* mặt trước 760 x 1300 */
  function truoc(c, m, o) {
    giay(c, m, 0, 0, RONG, CAO); const w = RONG, h = CAO, f = o.font || SX; if (m.kieu !== 'gon') { c.strokeStyle = m.vien; c.lineWidth = 5; c.strokeRect(26, 26, w - 52, h - 52); c.lineWidth = 1.8; c.strokeRect(38, 38, w - 76, h - 76) }
    if (m.kieu === 'gon') { // hiện đại: chữ rất lớn chiếm nửa bao
      if (o.anh) { c.save(); box(c, 60, 60, w - 120, 700, 28); c.clip(); o.anh(60, 60, w - 120, 700); c.restore() } else { c.strokeStyle = '#ffffff30'; c.lineWidth = 3; for (let i = 0; i < 7; i++) { c.beginPath(); c.arc(w * .5, 470, 130 + i * 46, 0, TAU); c.stroke() } chuLon(c, o.chu, w / 2, 470, 330, '#ffffff', o.font) }
      vua(c, o.tua, o.font || BV, 60, 820, w - 120, 150, 74, m.chu); c.fillStyle = m.chu; c.fillRect(w / 2 - 40, 992, 80, 5); vua(c, o.cau, BV, 80, 1020, w - 160, 120, 34, m.phu); vua(c, o.ten, BV, 80, 1170, w - 160, 56, 32, m.chu); return;
    }
    if (m.kieu === 'doi') { // hai dải câu đối hai bên
      branch(c, w + 6, -6, 2.42, 300, m.hoa, 12); const v = o.doi || ['Phúc lộc đầy nhà', 'An khang khắp ngõ'], dai = (x, t) => { c.fillStyle = m.o; c.fillRect(x, 330, 112, 640); c.strokeStyle = m.vien; c.lineWidth = 3; c.strokeRect(x + 7, 337, 98, 626); const l = t.split(' '), s = 600 / l.length; l.forEach((q, i) => vua(c, q, o.font || { n: 'Charm', w: 700 }, x + 8, 348 + i * s, 96, s - 6, 58, m.chu)) }; dai(70, v[0]); dai(w - 182, v[1]);
      oGiua(c, m, o, w / 2, 610, 168); vua(c, o.tua, f, 70, 120, w - 300, 170, 62, m.chu); lantern(c, w / 2, 860, 60, .5); vua(c, o.cau, BV, 90, 1000, w - 180, 120, 34, m.phu); vua(c, o.ten, f, 90, 1150, w - 180, 70, 42, m.chu); return;
    }
    if (m.kieu === 'bloc') { // một tờ lịch bloc Mùng 1 Tết
      Bloc.gocHoa(c, w, h, 56, 52, m.vien); branch(c, w + 6, h - 24, 3.7, 210, m.hoa, 12); branch(c, -6, h - 24, -.56, 200, 'mai', 21); vua(c, o.tua, f, 90, 74, w - 180, 104, 62, m.chu); const lw = 460, lh = 660, t = o.ngay || [6, 2, 2027]; Bloc.tap(c, (w - lw) / 2, 204, lw, lh, { mau: 'do90', d: t[0], m: t[1], y: t[2], cu: 1, anh: o.anh ? (x, y, a, b) => o.anh(x, y, a, b) : null });
      vua(c, o.cau, BV, 130, 930, w - 260, 130, 34, m.phu); vua(c, o.ten, f, 130, 1080, w - 260, 70, 42, m.chu); return;
    }
    if (m.giay !== 'diep' && m.giay !== 'kraft') { c.save(); c.globalAlpha = .13; Ve.cong.waves(c, w, h, 74, m.vien); c.restore(); c.strokeStyle = m.vien }
    Bloc.gocHoa(c, w, h, 54, 58, m.vien); branch(c, w + 6, -6, 2.42, 340, m.hoa, 12); branch(c, -6, h - 16, -.62, 230, m.hoa === 'mai' ? 'dao' : 'mai', 21); oGiua(c, m, o, w / 2, 520, 246);
    vua(c, o.tua, f, 80, 806, w - 160, 150, 78, m.chu); c.fillStyle = m.vien; c.fillRect(w / 2 - 74, 970, 52, 3); c.fillRect(w / 2 + 22, 970, 52, 3); Bloc.hoaVan(c, w / 2, 971, 15, m.vien); vua(c, o.cau, BV, 90, 992, w - 180, 104, 34, m.phu); vua(c, o.ten, f, 236, 1122, w - 316, 74, 42, m.chu);
  }
  /* mặt sau 760 x 1250 */
  function sau(c, m, o) {
    giay(c, m, 0, 0, RONG, SAU); const w = RONG, h = SAU; if (m.kieu !== 'gon') { c.strokeStyle = m.vien; c.lineWidth = 3; c.strokeRect(34, 34 + 200, w - 68, h - 268) }
    if (o.chu && m.kieu !== 'gon') { c.save(); c.globalAlpha = .9; dot(c, w / 2, 560, 128, m.vien); dot(c, w / 2, 560, 122, m.o); chuLon(c, m.kieu === 'de' || m.kieu === 'phao' ? 'Xuân' : o.chu, w / 2, 560, 122, parseInt(m.o.slice(1, 3), 16) + parseInt(m.o.slice(3, 5), 16) > 330 ? '#b5161d' : '#ffe08a', o.font); c.restore() } coin(c, w / 2 - 60, 790, 40, .2); coin(c, w / 2 + 46, 806, 34, -.3);
    vua(c, 'Trao tặng: ................................', BV, 90, 900, w - 180, 60, 32, m.phu); vua(c, 'Từ: ' + (o.ten || '...........................................'), BV, 90, 970, w - 180, 60, 32, m.phu); if (o.logo) Lich.cong.logo(c, w / 2 - 38, 1070, 58);
  }
  function nap(c, m) { giay(c, m, 0, 0, RONG, NAP); c.strokeStyle = m.vien; c.lineWidth = 3; c.beginPath(); c.moveTo(30, 6); c.lineTo(RONG / 2 - 40, NAP - 44); c.quadraticCurveTo(RONG / 2, NAP - 10, RONG / 2 + 40, NAP - 44); c.lineTo(RONG - 30, 6); c.stroke(); Bloc.hoaVan(c, RONG / 2, 120, 44, m.vien) }
  const hinhNap = c => { c.moveTo(TAI, NAP); c.lineTo(TAI + 70, 60); c.quadraticCurveTo(TAI + 88, 6, TAI + 150, 6); c.lineTo(TAI + RONG - 150, 6); c.quadraticCurveTo(TAI + RONG - 88, 6, TAI + RONG - 70, 60); c.lineTo(TAI + RONG, NAP) };
  /* bản trải phẳng để in */
  function trai(c, m, o) {
    c.fillStyle = '#fff'; c.fillRect(0, 0, W, H); const vien = () => { c.beginPath(); hinhNap(c); c.lineTo(W - 6, NAP + 60); c.lineTo(W - 6, GAP - 60); c.lineTo(TAI + RONG, GAP); c.lineTo(TAI + RONG, H - 6); c.lineTo(TAI, H - 6); c.lineTo(TAI, GAP); c.lineTo(6, GAP - 60); c.lineTo(6, NAP + 60); c.closePath() };
    c.save(); vien(); c.clip(); giay(c, m, 0, 0, W, GAP); const o2 = (x, y, q, f) => { c.save(); c.translate(x, y); if (q) c.rotate(Math.PI); c.beginPath(); f[1](c); c.clip(); f[0](c, m, o); c.restore() }, khung = h => q => q.rect(0, 0, RONG, h);
    o2(TAI + RONG, NAP, 1, [nap, khung(NAP)]); o2(TAI, NAP, 0, [truoc, khung(CAO)]); o2(TAI + RONG, H, 1, [sau, khung(SAU)]); c.restore();
    c.strokeStyle = '#8a8a8a'; c.lineWidth = 2; vien(); c.stroke(); c.save(); c.setLineDash([16, 12]); c.lineWidth = 2; for (const [k, d] of [['#00000066', 0], ['#ffffff99', 14]]) { c.strokeStyle = k; c.lineDashOffset = d; c.beginPath(); for (const [a, b, e, f] of [[TAI, NAP, TAI + RONG, NAP], [TAI, GAP, TAI + RONG, GAP], [TAI, NAP, TAI, GAP], [TAI + RONG, NAP, TAI + RONG, GAP]]) { c.moveTo(a, b); c.lineTo(e, f) } c.stroke() } c.restore();
  }
  /* xem trước: hai bao đã gấp xong đặt cạnh nhau */
  function gap(c, m, o) {
    const g = c.createLinearGradient(0, 0, 1700, 1500); g.addColorStop(0, '#f7ede0'); g.addColorStop(1, '#e3cdb4'); c.fillStyle = g; c.fillRect(0, 0, 1700, 1500); const bong = (x, y, a, h, f) => { c.save(); c.translate(x, y); c.rotate(a); c.save(); const z = c.getTransform().a; c.shadowColor = '#3a1d0c70'; c.shadowBlur = 44 * z; c.shadowOffsetY = 18 * z; c.fillStyle = '#7a1a10'; c.fillRect(0, 0, RONG, h); c.restore(); c.beginPath(); c.rect(0, 0, RONG, h); c.clip(); f(); c.restore() };
    bong(872, 112, .035, CAO, () => { giay(c, m, 0, 0, RONG, CAO); c.save(); c.translate(0, CAO - SAU); sau(c, m, o); c.restore(); c.save(); const z = c.getTransform().a; c.shadowColor = '#00000066'; c.shadowBlur = 16 * z; c.shadowOffsetY = 5 * z; c.beginPath(); c.moveTo(0, 0); c.lineTo(70, 214); c.quadraticCurveTo(88, 272, 150, 272); c.lineTo(RONG - 150, 272); c.quadraticCurveTo(RONG - 88, 272, RONG - 70, 214); c.lineTo(RONG, 0); c.closePath(); c.fillStyle = m.vien; c.fill(); c.restore(); c.save(); c.clip(); nap(c, m); c.restore() });
    bong(84, 92, -.035, CAO, () => { truoc(c, m, o); c.fillStyle = lin(c, 0, 0, 0, 40, '#0000002e', '#00000000'); c.fillRect(0, 0, RONG, 40) });
  }
  const co = o => o.xem === 'in' ? [W, H] : o.xem === 'mat' ? [RONG, CAO] : [1700, 1500];
  /* o: {mau, chu, tua, cau, ten, font, logo, xem: 'gap' bao đã gấp, 'mat' mặt trước, 'in' bản trải phẳng, anh: c => (x, y, w, h) => vẽ ảnh} */
  function ve(cv, o) { const c = cv.getContext('2d'), z = cv.width / co(o)[0], m = MAU.find(m => m.id === o.mau) || MAU[0], q = { ...o, anh: o.anh ? o.anh(c) : null }; c.setTransform(1, 0, 0, 1, 0, 0); c.save(); c.scale(z, z); c.imageSmoothingQuality = 'high'; ({ in: trai, mat: truoc })[o.xem] ? (o.xem === 'in' ? trai : truoc)(c, m, q) : gap(c, m, q); c.restore() }
  const PHONG = [['TP Thien An', 400], ['Playfair Display', 800], ['Be Vietnam Pro', 600]];
  const napPhong = t => Promise.all([Bloc.napPhong(t), ...PHONG.map(([n, w]) => document.fonts.load(`${w} 40px "${n}"`, 'Lộc Phúc ợửữấ' + (t || '')).catch(() => 0))]);
  return { MAU, CHU, TUA, co, ve, napPhong, mm: [100, 283] };
})();
