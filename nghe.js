/* Lịch nghệ thuật: tờ lịch một tháng (hoặc cả năm) theo 10 phong cách, có cỡ để in và cỡ hình nền điện thoại, máy tính.
   Thứ, ngày âm và ngày lễ lấy từ lich.js. Mỗi mẫu vẽ theo đơn vị riêng ghi ở co: [rộng, cao].
   Thêm mẫu: thêm một dòng vào MAU và một hàm cùng tên vào VE. */
const Nghe = (() => {
  const { TAU, at, dot, box, lin, rng, branch } = Ve.cong, PI = Math.PI, BV = 'Be Vietnam Pro', MO = 'Montserrat', PF = 'Playfair Display', LO = 'Lora', BA = 'Baloo 2', { khoi, TEN_AM, logo: logoDmx } = Lich.cong, { giay } = Bloc, tx = (c, t, x, y, px, k, o) => Bloc.tx(c, t, x, y, px, k, { f: BV, w: 600, ...o });
  const TM = ['', 'Một', 'Hai', 'Ba', 'Tư', 'Năm', 'Sáu', 'Bảy', 'Tám', 'Chín', 'Mười', 'Mười Một', 'Mười Hai'], so2 = n => String(n).padStart(2, '0');
  /* {n} trong câu là năm đang chọn. dan: nơi dùng ('giay' in ra, 'dt' hình nền điện thoại, 'mt' hình nền máy tính). o: các ô chữ mẫu này dùng. cau: câu có sẵn. am: hiện ngày âm */
  const MAU = [
    { id: 'bacau', ten: 'Bắc Âu tối giản', dan: 'giay', co: [1000, 1250], o: ['cau', 'ten'], cau: '', am: false },
    { id: 'tet27', ten: 'Tết đỏ vàng kim', dan: 'giay', co: [1000, 1414], o: ['cau', 'ten'], cau: 'Chúc Mừng Năm Mới', am: true },
    { id: 'giadinh', ten: 'Ảnh gia đình', dan: 'giay', co: [1000, 1250], o: ['cau', 'ten'], cau: 'Chúc một năm {n} bình an & rực rỡ', am: true, anh: 1 },
    { id: 'maunuoc', ten: 'Tranh màu nước', dan: 'giay', co: [1000, 1414], o: ['cau', 'ten'], cau: 'Sáng nay có nắng, có cà phê và có mình', am: false, tranh: 'lich-cafe' },
    { id: 'doanhnhan', ten: 'Doanh nhân mục tiêu', dan: 'giay', co: [1414, 1000], o: ['muc', 'cau', 'ten'], cau: 'Làm ít việc hơn, làm đúng việc hơn', am: true },
    { id: 'canam', ten: 'Cả năm một tờ', dan: 'giay', co: [1000, 1414], o: ['cau', 'ten'], cau: '', am: false, nam: 1 },
    { id: 'dienthoai', ten: 'Nền điện thoại', dan: 'dt', co: [1080, 1920], o: ['cau'], cau: 'Kỷ luật mỗi ngày tạo nên kỳ tích {n}', am: false },
    { id: 'maytinh', ten: 'Nền máy tính', dan: 'mt', co: [1920, 1080], o: ['khung', 'cau'], cau: '', am: false },
    { id: 'thuonghieu', ten: 'Thương hiệu shop', dan: 'giay', co: [1414, 1000], o: ['shop', 'mau', 'cau'], cau: 'Cảm ơn quý khách đã đồng hành cùng chúng tôi', am: true, logo: true },
    { id: 'datset', ten: 'Dê đất sét 3D', dan: 'giay', co: [1000, 1250], o: ['cau', 'ten'], cau: 'Mỗi ngày một niềm vui nho nhỏ', am: false, tranh: 'lich-de' },
  ], cauGoc = (id, nam) => mauCua(id).cau.replace('{n}', nam), mauCua = id => MAU.find(m => m.id === id) || MAU[0];

  /* tranh dựng sẵn (icons/*.webp): nạp một lần, đóng hộp thoại thì bỏ */
  const HINH = new Map(), napHinh = (k, src) => { if (HINH.get(k)?.src0 === src) return HINH.get(k).p; const im = new Image(); im.src0 = src; im.src = src; im.p = im.decode(); HINH.set(k, im); return im.p }, hinh = k => { const i = HINH.get(k); return i?.complete && i.naturalWidth ? i : null };
  const don = () => HINH.clear();

  /* ---- phần dùng chung ---- */
  const net = (c, k, w, ...p) => { c.strokeStyle = k; c.lineWidth = w; c.beginPath(); p.forEach(([x, y], i) => c[i ? 'lineTo' : 'moveTo'](x, y)); c.stroke() };
  const bong = (c, k, mo, y, f) => { const z = Math.hypot(c.getTransform().a, c.getTransform().b); c.save(); c.shadowColor = k; c.shadowBlur = mo * z; c.shadowOffsetY = y * z; f(); c.restore() };
  const fCau = (o, n, w) => o.font ? { n: o.font.n, w: o.font.w } : { n, w }, cau = (c, o, f, b, k) => { const t = (o.cau || '').trim(); if (t) Ve.chuVua(c, t, f, b, k, {}) };
  const amThang = ds => { const a = ds[0].am, b = ds.at(-1).am, C = Lich.canChi; return a[1] === b[1] ? `tháng ${TEN_AM[a[1]]} ${C(a[2])}` : a[2] === b[2] ? `tháng ${TEN_AM[a[1]]} - ${TEN_AM[b[1]]} ${C(b[2])}` : `Chạp ${C(a[2])} - Giêng ${C(b[2])}` };
  const le = (c, o, ds, x, y, w, h, k, kDo, max = 19, giua) => { const l = ds.filter(q => q.le.length).map(q => [`${q.d}/${o.thang}  ${q.le.join(', ')}`, q.nghi ? kDo : k, q.nghi ? 800 : 600]); if (l.length) khoi(c, l, x, y, w, h, max, 9, 1.5, giua) };
  /* bảng ngày. S: {f: [phông, độ đậm], so, phu, do, bay, thuK, hd: cao hàng thứ, thu: tên thứ, max: cỡ số lớn nhất, nghi: 'tron' | 'chu' | 'vong', trenDo: màu số trên nền tròn} */
  const THU = ['T2', 'T3', 'T4', 'T5', 'T6', 'T7', 'CN'];
  function bang(c, o, ds, x, y, w, h, S) {
    const dau = ds[0].thu, n = Math.ceil((dau + ds.length) / 7), cw = w / 7, hd = S.hd ?? 46, hO = (h - hd) / n, am = o.am, [F, W] = S.f, s = Math.min(hO * (am ? .47 : .56), cw * .5, S.max || 99), a = am ? Math.min(hO * .25, s * .46) : 0, T = S.fT || [BV, 800];
    (S.thu || THU).forEach((t, i) => tx(c, t, x + cw * (i + .5), y + hd * .5, S.pxT || 19, i === 6 ? S.do : S.phu, { f: T[0], w: T[1], g: S.gT ?? .04, max: cw - 6 })); if (S.ke) net(c, S.ke, S.keW || 1.4, [x, y + hd * .82], [x + w, y + hd * .82]);
    for (const q of ds) {
      const i = dau + q.d - 1, X = x + cw * (i % 7 + .5), Y = y + hd + hO * (i / 7 | 0), cao = s * .72 + (am ? a * 1.42 : 0), y1 = Y + (hO - cao) / 2 + s * .72, cy = Y + hO / 2, tron = q.nghi && S.nghi === 'tron', r = Math.min(hO * .49, cw * .46, am ? s * 1.02 : s * .82), [d, m] = q.am, mot = d === 1 || d === 15;
      if (S.ke2 && i % 7 === 0 && i / 7 >= 1) net(c, S.ke2, 1, [x, Y], [x + w, Y]);
      if (tron) dot(c, X, cy, r, S.nen || S.do); else if (q.nghi && S.nghi === 'vong') { c.strokeStyle = S.do; c.lineWidth = 2.2; c.beginPath(); c.arc(X, cy, r, 0, TAU); c.stroke() }
      const k = tron ? S.trenDo || '#fff' : q.nghi || q.thu === 6 ? S.do : q.thu === 5 && S.bay ? S.bay : S.so; tx(c, q.d, X, y1, s, k, { f: F, w: W });
      if (am) tx(c, d === 1 || q.d === 1 ? `${d}/${m}` : d, X, y1 + a * 1.36, a, tron ? S.trenDo || '#fff' : mot ? S.do : S.phu, { f: BV, w: mot ? 800 : 600 });
    }
    return { n, hO, s };
  }
  const RGB = k => [1, 3, 5].map(i => parseInt(k.slice(i, i + 2), 16)), sang = k => { const [r, g, b] = RGB(k).map(v => { v /= 255; return v <= .03928 ? v / 12.92 : ((v + .055) / 1.055) ** 2.4 }); return .2126 * r + .7152 * g + .0722 * b }, pha = (a, b, t) => { const A = RGB(a), B = RGB(b); return '#' + A.map((v, i) => Math.round(v + (B[i] - v) * t).toString(16).padStart(2, '0')).join('') };
  const tuongPhan = (a, b) => { const x = sang(a), y = sang(b); return (Math.max(x, y) + .05) / (Math.min(x, y) + .05) }, chuTren = k => tuongPhan(k, '#ffffff') >= 3.2 ? '#ffffff' : pha(k, '#101418', .86);
  const damTren = (k, nen, can = 4.5) => { let r = k; for (let i = 1; i < 20 && tuongPhan(r, nen) < can; i++) r = pha(k, '#101418', i / 20); return r }; // màu nhạt quá thì đậm lên cho đọc được trên nền sáng
  const logoO = (c, o, x, y, h, a = 'left') => { // logo riêng của shop, không có thì logo Điện Máy Xanh
    const im = hinh('logo'); if (im) { const k = Math.min(h / im.naturalHeight, h * 3.6 / im.naturalWidth), w = im.naturalWidth * k, H = im.naturalHeight * k; c.drawImage(im, a === 'right' ? x - w : x, y + (h - H) / 2, w, H); return w } logoDmx(c, a === 'right' ? x - h * 3.5 : x, y, h); return h * 3.5;
  };
  const vang = (c, x0, y0, x1, y1) => lin(c, x0, y0, x1, y1, '#b9812c', '#f4d98c', '#d2a045', '#fff0bd', '#c08a34', '#e9c670');
  /* hạt mịn để dải màu lớn không bị sọc khi in */
  let hatCv = null; const hat = (c, W, H, a = .05) => { if (!hatCv) { hatCv = document.createElement('canvas'); hatCv.width = hatCv.height = 256; const x = hatCv.getContext('2d'), d = x.createImageData(256, 256), R = rng(3); for (let i = 0; i < d.data.length; i += 4) { const v = R() < .5 ? 0 : 255; d.data[i] = d.data[i + 1] = d.data[i + 2] = v; d.data[i + 3] = R() * 255 } x.putImageData(d, 0, 0) } c.save(); c.globalAlpha = a; c.fillStyle = c.createPattern(hatCv, 'repeat'); c.scale(.5, .5); c.fillRect(0, 0, W * 2, H * 2); c.restore() };

  /* ---- 1. Bắc Âu: cành ô liu nét mảnh ---- */
  function oliu(c, x, y, goc, dai, k, seed, nhanh = 2) {
    const R = rng(seed), P = t => [dai * t, Math.sin(t * 2.3) * dai * .13], la = (l, w, to) => { c.beginPath(); c.moveTo(0, 0); c.bezierCurveTo(l * .28, -w, l * .72, -w * .86, l, 0); c.bezierCurveTo(l * .72, w * .8, l * .28, w * .9, 0, 0); if (to) { c.fillStyle = k + '26'; c.fill() } c.stroke(); c.beginPath(); c.moveTo(0, 0); c.quadraticCurveTo(l * .5, w * .08, l * .9, 0); c.stroke() };
    at(c, x, y, goc, () => {
      c.strokeStyle = k; c.lineCap = c.lineJoin = 'round'; c.lineWidth = 2.4; c.beginPath(); c.moveTo(0, 0); for (let i = 1; i <= 24; i++) c.lineTo(...P(i / 24)); c.stroke(); c.lineWidth = 1.7; const n = Math.round(dai / 34);
      for (let i = 1; i <= n; i++) { const t = i / n, [X, Y] = P(t), doc = Math.cos(t * 2.3) * .3, l = (74 + R() * 26) * (1 - t * .42), s = i % 2 ? 1 : -1; if (i === n) { at(c, X, Y, doc, () => la(l * .9, l * .15, 1)); break } at(c, X, Y, doc + s * (.62 + R() * .28), () => la(l, l * (.145 + R() * .03), R() < .5)); if (R() < .34 && t < .86) at(c, X, Y, doc - s * (.8 + R() * .4), () => { c.beginPath(); c.moveTo(0, 0); c.lineTo(20, 2); c.stroke(); c.beginPath(); c.ellipse(34, 3, 15, 11, .1, 0, TAU); c.fillStyle = k + '3d'; c.fill(); c.stroke(); c.beginPath(); c.arc(36, 1, 7, -1.4, -.2); c.stroke() }) }
    });
    if (nhanh) for (let i = 0; i < nhanh; i++) { const t = .24 + i * .27, [X, Y] = P(t), a = Math.cos(goc), b = Math.sin(goc); oliu(c, x + X * a - Y * b, y + X * b + Y * a, goc + (i % 2 ? -.62 : .6), dai * (.5 - i * .1), k, seed + 7 + i, 0) }
  }
  const VE = {
    bacau(c, W, H, o, ds) {
      giay(c, 'kem', 0, 0, W, H); c.fillStyle = '#fffdf680'; c.fillRect(0, 0, W, H); const K = '#2b2a28', P = '#8b8375'; oliu(c, W + 20, 36, 2.72, 560, '#6d7556', 21);
      const z = tx(c, so2(o.thang), 84, 318, 250, K, { f: MO, w: 300, a: 'left', g: -.03 }); tx(c, `Tháng ${TM[o.thang]}`, 92, 386, 27, K, { a: 'left', g: .24, hoa: 1 }); tx(c, o.nam, W - 88, 386, 27, P, { a: 'right', g: .24 }); net(c, K, 1.5, [90, 424], [W - 90, 424]);
      const l = ds.some(q => q.le.length) || (o.cau || '').trim(), y1 = l ? 1090 : 1150; bang(c, o, ds, 62, 452, W - 124, y1 - 452, { f: [BV, 600], so: K, phu: P, do: '#a9573c', hd: 58, max: 47, nghi: 'vong', gT: .14, pxT: 17 });
      const f = fCau(o, LO, 700), t = (o.cau || '').trim(), v = (o.ten || '').trim(); if (t) cau(c, o, f, { x: 90, y: 1108, w: W - 180, h: 50, max: 30 }, K); le(c, o, ds, 90, t ? 1160 : 1112, W - 180, t || v ? 42 : 68, P, '#a9573c', 18, 1); if (v) tx(c, v, W / 2, 1218, 17, P, { g: .2, max: W - 200 }); if (o.logo) logoO(c, o, 90, 64, 34);
    },

    /* ---- 2. Tết: nền đỏ đô, mây chìm, viền vàng ---- */
    tet27(c, W, H, o, ds) {
      c.fillStyle = lin(c, 0, 0, W * .3, H, '#8f1220', '#74091a', '#560512'); c.fillRect(0, 0, W, H); const g = c.createRadialGradient(W * .62, H * .24, 20, W * .62, H * .24, 760); g.addColorStop(0, '#c3283440'); g.addColorStop(1, '#c3283400'); c.fillStyle = g; c.fillRect(0, 0, W, H);
      const may = (x, y, s, l, a) => at(c, x, y, 0, () => { c.scale(s * l, s); c.lineWidth = 2.1 / s; c.strokeStyle = a; c.lineCap = 'round'; for (const [X, Y, r] of [[0, 0, 46], [62, 12, 34], [-58, 14, 30]]) for (let i = 0; i < 4; i++) { c.beginPath(); c.arc(X, Y, r * (1 - i * .23), PI * .96, TAU * 1.04); c.stroke() } c.beginPath(); c.moveTo(-104, 17); c.bezierCurveTo(-60, 26, 40, 24, 132, 14); c.moveTo(-60, 32); c.bezierCurveTo(0, 40, 60, 36, 96, 28); c.stroke() });
      for (let j = 0, R = rng(8); j < 12; j++) for (let i = 0; i < 5; i++) may(i * 250 + (j % 2) * 125 - 30, j * 128 + 30, .8 + R() * .3, R() < .5 ? 1 : -1, (i + j) % 2 ? '#ffb0701c' : '#2e000840'); hat(c, W, H, .028);
      const V = vang(c, 0, 0, W, H); c.strokeStyle = V; c.lineWidth = 5; c.strokeRect(34, 34, W - 68, H - 68); c.lineWidth = 1.5; c.strokeRect(48, 48, W - 96, H - 96);
      for (const [x, y, a, b] of [[34, 34, 1, 1], [34, H - 34, 1, -1], [W - 34, H - 34, -1, -1]]) { c.save(); c.translate(x, y); c.scale(a, b); c.fillStyle = '#74091a'; c.fillRect(-4, -4, 76, 76); c.strokeStyle = V; c.lineWidth = 3.4; c.beginPath();[[72, 0], [26, 0], [26, 26], [0, 26], [0, 72]].forEach((p, i) => c[i ? 'lineTo' : 'moveTo'](...p)); c.stroke(); c.strokeRect(10, 10, 32, 32); c.lineWidth = 1.5; c.beginPath(); c.moveTo(72, 14); c.lineTo(58, 14); c.lineTo(58, 58); c.lineTo(14, 58); c.lineTo(14, 72); c.stroke(); c.restore() }
      bong(c, '#2a000580', 10, 5, () => { branch(c, W + 12, 176, 3.5, 500, 'dao', 21); branch(c, W + 8, -14, 2.6, 500, 'mai', 12) });
      const so = lin(c, 0, 150, 0, 400, '#fff3c9', '#eec569', '#c88f35', '#f7dd94'); tx(c, 'Tháng', 104, 146, 42, '#f6dc9a', { f: PF, w: 800, a: 'left', g: .04 }); tx(c, so2(o.thang), 98, 376, 250, so, { f: 'Prata', w: 400, a: 'left' }); tx(c, o.nam, 104, 456, 56, '#f6dc9a', { f: 'Prata', w: 400, a: 'left', g: .16 });
      const f = fCau(o, 'Charm', 700); cau(c, o, f, { x: 100, y: 492, w: W - 200, h: 104, max: 84 }, vang(c, 200, 490, W - 200, 590)); at(c, W / 2, 622, 0, () => { net(c, '#e9c670', 1.8, [-360, 0], [-34, 0]); net(c, '#e9c670', 1.8, [34, 0], [360, 0]); Ve.cong.flower(c, 0, 0, 20, 'mai', .3) });
      bang(c, o, ds, 84, 646, W - 168, 566, { f: [BV, 800], so: '#fff4d6', phu: '#e2b98a', do: '#ffcf52', hd: 56, max: 54, nghi: 'tron', nen: vang(c, 0, 640, W, 1180), trenDo: '#6d0716', ke: '#e9c67080', ke2: '#ffd98a24', pxT: 20 });
      const a = ds[0].am, y = `Âm lịch: ${amThang(ds)}`; tx(c, y, W / 2, 1250, 22, '#f0cf8c', { max: W - 200, w: 600 }); const v = (o.ten || '').trim(); le(c, o, ds, 112, 1262, W - 224, v || o.logo ? 44 : 70, '#f3dcb4', '#ffd45e', 20, 1); if (v) tx(c, Ve.tx(f, v), W / 2, 1340, 36, '#ffe5a3', { f: f.n, w: f.w, max: o.logo ? 420 : W - 260 }); if (o.logo) logoO(c, o, W - 116, 1310, 32, 'right');
    },

    /* ---- 3. Ảnh khách ở nửa trên ---- */
    giadinh(c, W, H, o, ds) {
      giay(c, 'kem', 0, 0, W, H); c.fillStyle = '#fffaf0a6'; c.fillRect(0, 0, W, H); const x = 54, y = 54, w = W - 108, h = 566; bong(c, '#6b4a2433', 30, 10, () => { c.fillStyle = '#ffffff'; box(c, x, y, w, h, 34); c.fill() }); c.save(); box(c, x + 17, y + 17, w - 34, h - 34, 20); c.clip(); if (o.anh) o.anh(x + 17, y + 17, w - 34, h - 34); else { c.fillStyle = '#f0e6d4'; c.fillRect(x, y, w, h); const m = Ve.mau ? (hinhMau ||= Ve.mau()) : null; if (m) { const k = Math.max((w - 34) / m.width, (h - 34) / m.height); c.drawImage(m, W / 2 - m.width * k / 2, y + 17 - Math.max(0, m.height * k - h + 34) * .52, m.width * k, m.height * k) } } c.restore();
      const K = '#1f1d1b', P = '#8a7d6b', D = '#c0322b'; tx(c, `Tháng ${so2(o.thang)}`, 74, 704, 58, K, { f: LO, a: 'left' }); tx(c, o.nam, W - 74, 704, 58, D, { f: LO, a: 'right' }); if (o.am) tx(c, amThang(ds), W / 2 + 40, 700, 19, P, { w: 600, max: 330 });
      bang(c, o, ds, 56, 728, W - 112, 422, { f: [BV, 800], so: K, phu: P, do: D, bay: '#2f6da3', hd: 48, max: 42, nghi: 'chu', ke: '#d9ccb4', pxT: 18 });
      const v = (o.ten || '').trim(), f = fCau(o, 'Dancing Script', 700); cau(c, o, f, { x: 80, y: 1152, w: W - 160, h: v ? 44 : 62, max: 36 }, '#6b4b2a'); if (v) tx(c, v, W / 2, 1222, 19, P, { max: W - 200, g: .08 }); if (o.logo) logoO(c, o, x + 34, y + 34, 32);
    },

    /* ---- 4. Tranh màu nước ---- */
    maunuoc(c, W, H, o, ds) {
      c.fillStyle = '#fdf8ee'; c.fillRect(0, 0, W, H); const im = hinh('lich-cafe'); if (im) c.drawImage(im, 26, 24, W - 52, (W - 52) * im.naturalHeight / im.naturalWidth); c.save(); c.globalCompositeOperation = 'multiply'; c.globalAlpha = .62; giay(c, 'trang', 0, 0, W, H); c.restore();
      const K = '#5a4033', P = '#a58468', D = '#cf5f45', loang = (x, y, r, k, s) => { const R = rng(s); c.save(); c.globalCompositeOperation = 'multiply'; for (let l = 0; l < 5; l++) { c.beginPath(); for (let i = 0; i <= 26; i++) { const a = i % 26 * TAU / 26, q = r * (.82 + l * .05) * (1 + Math.sin(a * 3 + s) * .06 + Math.sin(a * 5 + s * 2 + l) * .045); c[i ? 'lineTo' : 'moveTo'](x + Math.cos(a) * q * 1.12, y + Math.sin(a) * q) } c.closePath(); c.globalAlpha = .16; c.fillStyle = k; c.fill() } c.restore() };
      loang(150, 822, 66, '#f6b98f', 3); loang(222, 852, 34, '#a9cdb0', 5); loang(W - 128, 838, 46, '#f7d58c', 9);
      tx(c, so2(o.thang), 150, 856, 92, K, { f: 'Mali', w: 700 }); tx(c, `Tháng ${TM[o.thang]}`, 246, 826, 44, K, { f: 'Mali', w: 700, a: 'left' }); tx(c, o.am ? `${o.nam} · ${amThang(ds)}` : o.nam, 248, 862, 25, P, { f: 'Mali', w: 700, a: 'left', max: 480 });
      bang(c, o, ds, 66, 888, W - 132, 402, { f: ['Mali', 700], fT: ['Mali', 700], so: K, phu: P, do: D, bay: '#5f9a86', hd: 48, max: 40, nghi: 'vong', pxT: 21, gT: 0 }); const v = (o.ten || '').trim(), f = fCau(o, 'Patrick Hand', 400); cau(c, o, f, { x: 110, y: 1300, w: W - 220, h: v ? 44 : 60, max: 34 }, '#8a5a3e'); if (v) tx(c, v, W / 2, 1382, 24, D, { f: 'Mali', w: 700, max: W - 260 }); if (o.logo) logoO(c, o, W - 70, 1340, 28, 'right');
    },

    /* ---- 5. Doanh nhân: xanh đen, vàng đồng ---- */
    doanhnhan(c, W, H, o, ds) {
      c.fillStyle = lin(c, 0, 0, W, H, '#13233a', '#0c182a', '#081120'); c.fillRect(0, 0, W, H); hat(c, W, H, .035); const V = (x, y, X, Y) => lin(c, x, y, X, Y, '#a8743a', '#eccb8a', '#c4904c', '#f6e0ae', '#b27c3d'), G = '#d9b06c', P = '#8d97a8', x = 72, w = 850, px = 986, pw = W - px - 66;
      c.strokeStyle = V(0, 0, W, H); c.lineWidth = 2; c.strokeRect(30, 30, W - 60, H - 60); for (const [a, b, i, j] of [[30, 30, 1, 1], [W - 30, 30, -1, 1], [30, H - 30, 1, -1], [W - 30, H - 30, -1, -1]]) { c.lineWidth = 5; c.beginPath(); c.moveTo(a, b + j * 74); c.lineTo(a, b); c.lineTo(a + i * 74, b); c.stroke() }
      const z = tx(c, so2(o.thang), x, 224, 172, V(x, 90, x + 240, 230), { f: 'Prata', w: 400, a: 'left' }); tx(c, `Tháng ${TM[o.thang]}`, x + z + 34, 158, 42, V(x + z, 120, x + z + 380, 170), { f: BV, w: 800, a: 'left', hoa: 1, g: .1, max: w - z - 34 }); tx(c, o.am ? `Âm lịch: ${amThang(ds)}` : `Năm ${Lich.canChi(o.nam)}`, x + z + 36, 206, 23, P, { w: 600, a: 'left', max: w - z - 36 });
      bang(c, o, ds, x - 14, 268, w + 14, 566, { f: [MO, 800], so: '#ecd3a0', phu: P, do: '#ff9d5c', hd: 60, max: 48, nghi: 'vong', ke: '#c4904c', ke2: '#ffffff12', pxT: 19, gT: .08 }); le(c, o, ds, x, 844, w, (o.ten || '').trim() || o.logo ? 42 : 66, P, '#ffb07a', 18);
      const v = (o.ten || '').trim(); tx(c, o.nam, px + pw, 206, 128, V(px, 100, W, 210), { f: 'Prata', w: 400, a: 'right', max: pw }); if (v) tx(c, v, x, 912, 24, '#dfc08a', { a: 'left', max: w - 160 }); if (o.logo) logoO(c, o, x + w, 888, 34, 'right');
      /* khung mục tiêu nền sáng để viết bút mực lên được */
      const y = 274, h = 508, m = (o.muc || '').split('\n'), b = (h - 126) / 3; c.fillStyle = V(px, y, px + pw, y + h); box(c, px - 5, y - 5, pw + 10, h + 10, 17); c.fill(); c.fillStyle = lin(c, 0, y, 0, y + h, '#fbf3e0', '#f1e3c4'); box(c, px, y, pw, h, 13); c.fill(); c.fillStyle = '#0f1d31'; box(c, px, y, pw, 126, [13, 13, 0, 0]); c.fill();
      tx(c, '3 MỤC TIÊU', px + pw / 2, y + 58, 38, V(px + 40, y, px + pw - 40, y + 70), { w: 800, g: .05, max: pw - 50 }); tx(c, 'TRỌNG TÂM THÁNG NÀY', px + pw / 2, y + 98, 21, '#ecd3a0', { w: 800, g: .06, max: pw - 50 });
      for (let i = 0; i < 3; i++) { const Y = y + 126 + b * i, l = Y + b - 24, t = (m[i] || '').trim(); tx(c, i + 1, px + 40, l - 4, 46, '#a8743a', { f: 'Prata', w: 400 }); net(c, '#0f1d3199', 1.8, [px + 74, l], [px + pw - 28, l]); if (t) Ve.chuVua(c, t, { n: BV, w: 600 }, { x: px + 76, y: Y + 14, w: pw - 106, h: b - 42, max: 27 }, '#14233a', { a: 'left' }) }
      cau(c, o, fCau(o, LO, 700), { x: px - 6, y: 806, w: pw + 12, h: 112, max: 30 }, '#dfc08a');
    },

    /* ---- 6. Cả năm một tờ, kiểu đồ họa Thụy Sĩ ---- */
    canam(c, W, H, o) {
      c.fillStyle = '#faf6ec'; c.fillRect(0, 0, W, H); const D = '#8c1524', K = '#191817', P = '#8d877b', x = 58, w = W - 116; tx(c, o.nam, x - 14, 292, 332, D, { f: MO, w: 800, a: 'left', g: -.042 }); c.fillStyle = K; c.fillRect(x, 330, w, 7);
      const xp = W - 58; tx(c, 'Lịch năm', xp, 72, 21, K, { a: 'right', w: 800 }); tx(c, Lich.canChi(o.nam), xp, 99, 21, K, { a: 'right', w: 800 }); const t = [o.cau, o.ten].map(s => (s || '').trim()).filter(Boolean).join(' · '); if (o.logo) logoO(c, o, xp, 262, 32, 'right');
      const cot = 3, gx = 40, cw = (w - gx * (cot - 1)) / cot, y0 = 366, yC = t ? 1286 : 1310, ch = (yC - y0) / 4, L = [];
      for (let m = 1; m <= 12; m++) {
        const ds = Lich.thang(m, o.nam), X = x + (m - 1) % cot * (cw + gx), Y = y0 + ((m - 1) / cot | 0) * ch, s = cw / 7, hO = (ch - 76) / 6; tx(c, m, X, Y + 25, 31, D, { f: MO, w: 800, a: 'left' }); tx(c, `Tháng ${TM[m]}`, X + (m > 9 ? 48 : 30), Y + 25, 18, K, { a: 'left', w: 800, max: cw - 60 }); c.fillStyle = K; c.fillRect(X, Y + 36, cw, 1.6);
        THU.forEach((q, i) => tx(c, q, X + s * (i + .5), Y + 54, 11.5, i === 6 ? D : P, { w: 800 }));
        for (const q of ds) { const i = ds[0].thu + q.d - 1, cx = X + s * (i % 7 + .5), cy = Y + 64 + hO * ((i / 7 | 0) + .5), k = q.nghi ? '#fff' : q.thu === 6 ? D : K; if (q.nghi) { c.fillStyle = D; c.fillRect(cx - s * .42, cy - hO * .46, s * .84, hO * .9) } const [a, b] = q.am; tx(c, q.d, cx, cy + (o.am ? 1.5 : 6), o.am ? 15 : 17.5, k, { f: MO, w: 800 }); if (o.am) tx(c, a === 1 ? `${a}/${b}` : a, cx, cy + 9.6, 7.4, q.nghi ? '#fff' : a === 1 || a === 15 ? D : P, { w: 800 }) }
        L.push(...ds.filter(q => q.nghi).map(q => [`${q.d}/${m} ${q.le.join(', ')}`, K, 600]));
      }
      c.fillStyle = K; c.fillRect(x, yC + 4, w, 2); khoi(c, L, x, yC + 12, w, 50, 14, 8, 1.5); if (t) cau(c, { cau: t }, fCau(o, BV, 800), { x, y: 1352, w, h: 36, max: 24 }, D);
    },

    /* ---- 7. Hình nền điện thoại: hoàng hôn, nửa trên trống cho đồng hồ ---- */
    dienthoai(c, W, H, o, ds) {
      const B = HH[(o.thang - 1) / 3 | 0]; c.fillStyle = lin(c, 0, 0, 0, 900, ...B.troi); c.fillRect(0, 0, W, H); const X = 690, Y = 742; let g = c.createRadialGradient(X, Y, 20, X, Y, 620); g.addColorStop(0, B.nang + 'cc'); g.addColorStop(.3, B.nang + '55'); g.addColorStop(1, B.nang + '00'); c.fillStyle = g; c.fillRect(0, 0, W, 1300); dot(c, X, Y, 92, lin(c, 0, Y - 92, 0, Y + 92, '#fff6df', B.nang));
      const R = rng(14); for (let i = 0; i < 9; i++) { const y = 470 + i * 34 + R() * 20, x = R() * W, l = 160 + R() * 330; c.fillStyle = lin(c, x - l, 0, x + l, 0, '#ffffff00', i % 2 ? '#ffffff30' : B.may + '66', '#ffffff00'); c.beginPath(); c.ellipse(x, y, l, 5 + R() * 9, 0, 0, TAU); c.fill() }
      c.strokeStyle = B.nui[2]; c.lineWidth = 3.4; c.lineCap = 'round'; for (const [x, y, s] of [[380, 600, 1], [446, 566, .75], [318, 552, .6]]) { c.beginPath(); c.moveTo(x - 24 * s, y - 9 * s); c.quadraticCurveTo(x - 9 * s, y - 13 * s, x, y); c.quadraticCurveTo(x + 9 * s, y - 13 * s, x + 24 * s, y - 9 * s); c.stroke() }
      [[812, 78, 3], [872, 92, 5], [950, 80, 9], [1040, 70, 13]].forEach(([y, a, s], i) => { const p = rng(s * 5), q = [p() * 6, p() * 6, p() * 6]; c.fillStyle = lin(c, 0, y - a, 0, y + 260, B.nui[i], i < 3 ? pha(B.nui[i], B.nui[i + 1], .75) : B.day); c.beginPath(); c.moveTo(0, H); for (let x = 0; x <= W; x += 12) { const u = x / W; c.lineTo(x, y - a * (.5 * Math.sin(u * 5.2 + q[0]) + .32 * Math.sin(u * 11 + q[1]) + .13 * Math.sin(u * 27 + q[2]))) } c.lineTo(W, H); c.fill() });
      c.fillStyle = lin(c, 0, 1040, 0, H, B.day + '00', B.day, B.day); c.fillRect(0, 1040, W, H - 1040); hat(c, W, H, .03);
      const K = '#fff3e4', P = '#e4c8c2', y0 = 1098, L = 142; /* điện thoại màn hình dài cắt mỗi bên chừng 110 đơn vị, chữ số phải nằm lọt phần giữa */ tx(c, `Tháng ${so2(o.thang)}`, L, y0, 60, K, { a: 'left', w: 800 }); tx(c, o.nam, W - L, y0, 60, B.nhan, { a: 'right', f: MO, w: 300 }); net(c, '#ffffff40', 2, [L, y0 + 32], [W - L, y0 + 32]);
      bang(c, o, ds, L - 26, y0 + 48, W - 2 * L + 52, 460, { f: [BV, 600], so: K, phu: P, do: B.nhan, hd: 58, max: 42, nghi: 'tron', nen: B.nhan, trenDo: B.day, pxT: 24 }); cau(c, o, fCau(o, LO, 700), { x: L, y: y0 + 520, w: W - 2 * L, h: 100, max: 40 }, '#ffe9d2');
    },

    /* ---- 8. Hình nền máy tính: ba vùng ---- */
    maytinh(c, W, H, o, ds) {
      c.fillStyle = lin(c, 0, 0, W * .4, H, '#e6edf2', '#d3dee7', '#bccbd8'); c.fillRect(0, 0, W, H); const doi = (y, a, s, k) => { const p = rng(s), q = [p() * 6, p() * 6]; c.fillStyle = k; c.beginPath(); c.moveTo(0, H); for (let x = 0; x <= W; x += 16) c.lineTo(x, y - a * (Math.sin(x / W * 4.4 + q[0]) * .7 + Math.sin(x / W * 9 + q[1]) * .3)); c.lineTo(W, H); c.fill() };
      dot(c, 1640, 250, 330, '#ffffff38'); doi(780, 110, 4, '#aebfce66'); doi(880, 90, 11, '#9fb4c680'); doi(980, 60, 19, '#8fa6ba80'); hat(c, W, H, .022);
      const K = '#33475a', P = '#7b8fa1', khung = (x, y, w, h, t) => { bong(c, '#4a647a26', 26, 8, () => { c.fillStyle = '#f7fafcd9'; box(c, x, y, w, h, 24); c.fill() }); c.strokeStyle = '#ffffff'; c.lineWidth = 2; box(c, x + 1, y + 1, w - 2, h - 2, 23); c.stroke(); if (!t) return; c.fillStyle = '#7f9bb3'; box(c, x + 28, y + 30, 8, 32, 4); c.fill(); tx(c, t, x + 52, y + 57, 28, K, { a: 'left', w: 800, g: .03, max: w - 84 }); net(c, '#33475a1f', 2, [x + 28, y + 84], [x + w - 28, y + 84]) };
      khung(48, 48, 560, 924, (o.k1 ?? '').trim() || 'VIỆC CẦN LÀM'); khung(640, 48, 560, 924, (o.k2 ?? '').trim() || 'TÀI LIỆU HAY DÙNG'); const x = 1232, w = W - 48 - x; khung(x, 48, w, 610); tx(c, `Tháng ${so2(o.thang)}`, x + 36, 118, 46, K, { a: 'left', w: 800 }); tx(c, o.nam, x + w - 36, 118, 46, '#5f86a6', { a: 'right', f: MO, w: 300 }); net(c, '#33475a1f', 2, [x + 28, 142], [x + w - 28, 142]);
      bang(c, o, ds, x + 20, 150, w - 40, 424, { f: [BV, 600], so: K, phu: P, do: '#c25a5a', hd: 56, max: 36, nghi: 'tron', pxT: 19 }); le(c, o, ds, x + 30, 580, w - 60, 66, P, '#c25a5a', 17, 1); cau(c, o, fCau(o, LO, 700), { x: x + 16, y: 700, w: w - 32, h: 230, max: 46 }, '#2f4458');
    },

    /* ---- 9. Thương hiệu: hai màu của shop ---- */
    thuonghieu(c, W, H, o, ds) {
      const A = /^#[\da-f]{6}$/i.test(o.m1) ? o.m1 : '#0a6ebd', B = /^#[\da-f]{6}$/i.test(o.m2) ? o.m2 : '#ffd400', N = '#ffffff', tA = chuTren(A), dA = damTren(A, N), dB = damTren(B, N), w = 478; c.fillStyle = N; c.fillRect(0, 0, W, H); c.save(); c.beginPath(); c.rect(0, 0, w, H); c.clip(); c.fillStyle = lin(c, 0, 0, w, H, pha(A, '#ffffff', .06), A, pha(A, '#000000', .2)); c.fillRect(0, 0, w, H);
      dot(c, w + 30, H * .47, 232, pha(A, '#ffffff', .12)); dot(c, w - 4, H - 40, 250, B); dot(c, w - 4, H - 40, 172, pha(B, A, .16)); dot(c, w - 4, H - 40, 96, pha(B, '#ffffff', .35)); c.strokeStyle = tA + '2e'; c.lineWidth = 2; for (let i = 0; i < 5; i++) { c.beginPath(); c.arc(0, H * .3, 210 + i * 26, -1.2, 1.2); c.stroke() } c.restore();
      const h = 92; bong(c, '#00000040', 18, 6, () => { c.fillStyle = N; box(c, 54, 54, 370, 124, 20); c.fill() }); if (o.logo) { const L = hinh('logo'), lw = L ? Math.min(h * 3.6, h * L.naturalWidth / L.naturalHeight) : h * 3.5; logoO(c, o, 54 + (370 - lw) / 2, 54 + 16, h) } // tắt logo thì để ô trắng sạch, dán logo lên sau
      tx(c, 'Tháng', 58, 300, 36, tA, { a: 'left', w: 600 }); tx(c, so2(o.thang), 46, 498, 246, tA, { f: MO, w: 800, a: 'left', g: -.05 }); tx(c, o.nam, 60, 566, 56, tA, { f: MO, w: 300, a: 'left', g: .12 }); const t = (o.shop || '').trim(), n = (o.nghe || '').trim(); c.font = `800 42px "${BV}",sans-serif`; const y2 = !t ? 616 : c.measureText(t).width <= 300 ? 672 : 730; if (t) Ve.chuVua(c, t, { n: BV, w: 800 }, { x: 58, y: 612, w: 300, h: 112, max: 42 }, tA, { a: 'left', tren: 1 }); if (n) Ve.chuVua(c, n, { n: BV, w: 600 }, { x: 60, y: y2, w: y2 > 700 ? 230 : 280, h: 62, max: 22 }, tA, { a: 'left', tren: 1 });
      const x = w + 50, r = W - x - 50; tx(c, `Tháng ${TM[o.thang]} ${o.nam}`, x + 8, 104, 40, dA, { a: 'left', w: 800, max: r * .56 }); if (o.am) tx(c, amThang(ds), x + r - 8, 102, 20, '#7a858f', { a: 'right', w: 600, max: r * .4 }); c.fillStyle = B; c.fillRect(x + 8, 126, 88, 7); c.fillStyle = pha(A, '#ffffff', .9); box(c, x, 154, r, 46, 10); c.fill();
      bang(c, o, ds, x, 150, r, 660, { f: [BV, 800], so: '#1d2730', phu: '#7a858f', do: '#c9252b', bay: dA, hd: 62, max: 46, nghi: 'tron', nen: A, trenDo: tA, pxT: 19, ke2: '#1d273014' }); le(c, o, ds, x + 8, 814, r - 16, 58, '#7a858f', '#c9252b', 18); c.fillStyle = A; c.fillRect(w, H - 108, W - w, 108); c.fillStyle = B; c.fillRect(w, H - 116, W - w, 8); cau(c, o, fCau(o, BV, 600), { x: x + 8, y: H - 92, w: r - 16, h: 74, max: 27 }, tA);
    },

    /* ---- 10. Dê đất sét ---- */
    datset(c, W, H, o, ds) {
      const N = '#b7dfbd', L = 46; c.fillStyle = N; c.fillRect(0, 0, W, H); const im = hinh('lich-de'); if (im) { const h = W * im.naturalHeight / im.naturalWidth; c.drawImage(im, 0, -L, W, h); c.fillStyle = lin(c, 0, h - L - 60, 0, h - L, N + '00', N); c.fillRect(0, h - L - 60, W, 62) } else { c.fillStyle = '#fbdcc8'; c.fillRect(0, 0, W, 560) }
      const x = 44, y = 700, w = W - 88, h = H - y - 38; bong(c, '#3f7a5455', 34, 16, () => { c.fillStyle = '#fffaf2'; box(c, x, y, w, h, 62); c.fill() }); c.fillStyle = lin(c, 0, y, 0, y + h, '#ffffff', '#fff8ec', '#f7e9d6'); box(c, x, y, w, h, 62); c.fill(); c.save(); box(c, x, y, w, h, 62); c.clip(); c.strokeStyle = '#ffffff'; c.lineWidth = 16; box(c, x - 2, y + 3, w + 4, h, 62); c.stroke(); c.strokeStyle = '#e6cfae55'; c.lineWidth = 12; box(c, x - 4, y - 8, w + 8, h + 6, 62); c.stroke(); c.restore();
      const K = '#5c4437', P = '#b08f78', D = '#ee6a5b', vien = (X, Y, W1, H1, k) => { bong(c, k + '66', 14, 7, () => { c.fillStyle = k; box(c, X, Y, W1, H1, H1 / 2); c.fill() }); c.fillStyle = lin(c, 0, Y, 0, Y + H1, '#ffffff66', '#ffffff00', '#00000014'); box(c, X, Y, W1, H1, H1 / 2); c.fill() }; vien(W / 2 - 200, y - 22, 400, 72, '#ff8a76'); tx(c, `Tháng ${o.thang} · ${o.nam}`, W / 2, y + 30, 43, '#fffaf2', { f: BA, max: 380 });
      const t = (o.cau || '').trim(), v = (o.ten || '').trim(); bang(c, o, ds, x + 28, y + 58, w - 56, h - 58 - (t && v ? 104 : t || v ? 78 : 26), { f: [BA, 700], fT: [BA, 700], so: K, phu: P, do: D, bay: '#4aa3a0', hd: 56, max: 48, nghi: 'tron', nen: '#ffc247', trenDo: '#7a3b12', pxT: 25, gT: 0 }); if (t || v) cau(c, { ...o, cau: t && v ? `${t} · ${v}` : t || v }, fCau(o, BA, 700), { x: x + 70, y: H - (t && v ? 142 : 116), w: w - 140, h: t && v ? 78 : 54, max: 30 }, '#a5705a'); if (o.logo) logoO(c, o, 34, 34, 36);
    },
  };
  let hinhMau = null;
  /* bốn sắc hoàng hôn, mỗi quý một sắc */
  const HH = [
    { troi: ['#3d4273', '#75639a', '#c5839d', '#f4a98d', '#fdd3a2'], nang: '#ffd9a0', may: '#ffc9b0', nui: ['#b47a93', '#85607f', '#5c4768', '#3d3352'], day: '#2a243f', nhan: '#ffc48c' },
    { troi: ['#274a6b', '#4f7d99', '#98a9ab', '#f0bd93', '#fbdca8'], nang: '#ffe2a6', may: '#ffdcb8', nui: ['#7f9298', '#587380', '#3b5664', '#28414f'], day: '#1b303d', nhan: '#ffd08a' },
    { troi: ['#3a3568', '#7a4f86', '#cf6f7f', '#f7956a', '#ffc987'], nang: '#ffcf8a', may: '#ffb48f', nui: ['#a8627b', '#7a4868', '#523457', '#352545'], day: '#241a35', nhan: '#ffb877' },
    { troi: ['#333a5e', '#6d6488', '#b88794', '#e9b08e', '#f9dcae'], nang: '#ffe0ad', may: '#ffd6bb', nui: ['#9d8490', '#756577', '#50495f', '#363449'], day: '#25243a', nhan: '#ffca94' },
  ];

  const co = o => mauCua(o.mau).co;
  /* o: {mau, thang, nam, cauM: {mẫu: câu}, ten, muc, k1, k2, shop, nghe, m1, m2, font, am, logo, anh(c) => (x, y, w, h)} */
  function ve(cv, o) {
    const c = cv.getContext('2d'), M = mauCua(o.mau), [W, H] = M.co, z = cv.width / W, r = o.r?.[M.id] || {}; c.setTransform(1, 0, 0, 1, 0, 0); c.save(); c.scale(z, z * cv.height / cv.width * W / H); c.imageSmoothingQuality = 'high'; c.lineCap = 'butt'; c.lineJoin = 'miter';
    const g = { ...o, cau: r.cau ?? cauGoc(M.id, o.nam), am: r.am ?? M.am, logo: r.logo ?? !!M.logo, anh: M.anh && o.anh ? o.anh(c) : null }; VE[M.id](c, W, H, g, M.nam ? null : Lich.thang(o.thang, o.nam)); c.restore();
  }
  const PHONG = { bacau: [[MO, 300], [LO, 700]], tet27: [[PF, 800], ['Prata', 400], ['Charm', 700]], giadinh: [[LO, 700], ['Dancing Script', 700]], maunuoc: [['Mali', 700], ['Patrick Hand', 400]], doanhnhan: [['Prata', 400], [MO, 800], [LO, 700]], canam: [[MO, 800]], dienthoai: [[MO, 300], [LO, 700]], maytinh: [[MO, 300], [LO, 700]], thuonghieu: [[MO, 300], [MO, 800]], datset: [[BA, 700]] };
  /* nạp phông và tranh của một mẫu, hoặc của mọi mẫu */
  const nap = (id, t = '', logo = '') => { const l = id ? [mauCua(id)] : MAU, f = new Map([[BV + 600, [BV, 600]], [BV + 800, [BV, 800]], ...l.flatMap(m => PHONG[m.id].map(p => [p.join(''), p]))]); if (logo) napHinh('logo', logo).catch(() => HINH.delete('logo')); else HINH.delete('logo'); return Promise.all([...[...f.values()].map(([n, w]) => document.fonts.load(`${w} 40px "${n}"`, 'Tháng Mười Ngọ Tỵ 0123456789 ợửữấ' + t).catch(() => 0)), ...l.filter(m => m.tranh).map(m => napHinh(m.tranh, `icons/${m.tranh}.webp`).catch(() => HINH.delete(m.tranh))), logo && HINH.get('logo')?.p.catch(() => 0)]) };
  return { MAU, mauCua, cauGoc, ve, co, nap, don, chuTren, damTren, tuongPhan };
})();
