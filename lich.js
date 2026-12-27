/* Lịch treo tường, để bàn: ngày âm (thuật toán thiên văn, múi giờ Việt Nam), ngày lễ Việt Nam và phần vẽ trang lịch.
   Mọi trang vẽ theo đơn vị u, cạnh dài = 1000u, tỉ lệ khổ A. */
const Lich = (() => {
  const { TAU, at, dot, box, lin, rng, flower, branch, lantern, goat, coin, lixi } = Ve.cong, SIN = Math.sin, PI = Math.PI;
  /* ---- dương sang âm ---- */
  const jd = (d, m, y) => { const a = (14 - m) / 12 | 0, Y = y + 4800 - a, M = m + 12 * a - 3; return d + ((153 * M + 2) / 5 | 0) + 365 * Y + (Y / 4 | 0) - (Y / 100 | 0) + (Y / 400 | 0) - 32045 };
  const nhoSo = f => { const m = new Map(); return k => { let v = m.get(k); if (v === undefined) m.set(k, v = f(k)); return v } }; // phép tính thiên văn chỉ làm một lần cho mỗi tháng
  const soc = nhoSo(k => { // ngày bắt đầu tháng âm thứ k
    const T = k / 1236.85, T2 = T * T, T3 = T2 * T, r = PI / 180; let j = 2415020.75933 + 29.53058868 * k + .0001178 * T2 - .000000155 * T3 + .00033 * SIN((166.56 + 132.87 * T - .009173 * T2) * r);
    const M = (359.2242 + 29.10535608 * k - .0000333 * T2 - .00000347 * T3) * r, N = (306.0253 + 385.81691806 * k + .0107306 * T2 + .00001236 * T3) * r, F = (21.2964 + 390.67050646 * k - .0016528 * T2 - .00000239 * T3) * r;
    const c = (.1734 - .000393 * T) * SIN(M) + .0021 * SIN(2 * M) - .4068 * SIN(N) + .0161 * SIN(2 * N) - .0004 * SIN(3 * N) + .0104 * SIN(2 * F) - .0051 * SIN(M + N) - .0074 * SIN(M - N) + .0004 * SIN(2 * F + M) - .0004 * SIN(2 * F - M) - .0006 * SIN(2 * F + N) + .001 * SIN(2 * F - N) + .0005 * SIN(2 * N + M);
    j += c - (T < -11 ? .001 + .000839 * T + .0002261 * T2 - .00000845 * T3 - .000000081 * T * T3 : -.000278 + .000265 * T + .000262 * T2); return Math.floor(j + .5 + 7 / 24);
  });
  const troi = nhoSo(n => { const T = (n - .5 - 7 / 24 - 2451545) / 36525, r = PI / 180, M = (357.5291 + 35999.0503 * T - .0001559 * T * T) * r; let L = (280.46645 + 36000.76983 * T + .0003032 * T * T + (1.9146 - .004817 * T) * SIN(M) + (.019993 - .000101 * T) * SIN(2 * M) + .00029 * SIN(3 * M)) * r; L -= TAU * Math.floor(L / TAU); return Math.floor(L / PI * 6) });
  const mot11 = nhoSo(y => { const k = Math.floor((jd(31, 12, y) - 2415021) / 29.530588853), n = soc(k); return troi(n) >= 9 ? soc(k - 1) : n });
  function am(d, m, y) { // [ngày, tháng, năm, nhuận]
    const n = jd(d, m, y), k = Math.floor((n - 2415021.076998695) / 29.530588853); let dau = soc(k + 1); if (dau > n) dau = soc(k);
    let a = mot11(y), b = a, Y; if (a >= dau) { Y = y; a = mot11(y - 1) } else { Y = y + 1; b = mot11(y + 1) }
    const h = Math.floor((dau - a) / 29); let nh = 0, t = h + 11;
    if (b - a > 365) { const g = Math.floor((a - 2415021.076998695) / 29.530588853 + .5); let i = 1, x = troi(soc(g + 1)), l; do { l = x; i++; x = troi(soc(g + i)) } while (x !== l && i < 14); if (h >= i - 1) { t = h + 10; if (h === i - 1) nh = 1 } }
    if (t > 12) t -= 12; if (t >= 11 && h < 4) Y--; return [n - dau + 1, t, Y, nh];
  }
  const CAN = ['Canh', 'Tân', 'Nhâm', 'Quý', 'Giáp', 'Ất', 'Bính', 'Đinh', 'Mậu', 'Kỷ'], CHI = ['Thân', 'Dậu', 'Tuất', 'Hợi', 'Tý', 'Sửu', 'Dần', 'Mão', 'Thìn', 'Tỵ', 'Ngọ', 'Mùi'], canChi = y => `${CAN[y % 10]} ${CHI[y % 12]}`;
  const TEN_AM = ['', 'Giêng', 'Hai', 'Ba', 'Tư', 'Năm', 'Sáu', 'Bảy', 'Tám', 'Chín', 'Mười', 'Mười Một', 'Chạp'];
  /* tên lễ, 1 = ngày nghỉ hưởng lương */
  const LE_D = { '1/1': ['Tết Dương lịch', 1], '3/2': ['Thành lập Đảng'], '14/2': ['Valentine'], '27/2': ['Thầy thuốc Việt Nam'], '8/3': ['Quốc tế Phụ nữ'], '26/3': ['Thành lập Đoàn'], '30/4': ['Giải phóng miền Nam', 1], '1/5': ['Quốc tế Lao động', 1], '7/5': ['Chiến thắng Điện Biên Phủ'], '19/5': ['Sinh nhật Bác Hồ'], '1/6': ['Quốc tế Thiếu nhi'], '21/6': ['Báo chí Cách mạng'], '28/6': ['Gia đình Việt Nam'], '27/7': ['Thương binh Liệt sĩ', 1], '19/8': ['Cách mạng Tháng Tám'], '2/9': ['Quốc khánh', 1], '13/10': ['Doanh nhân Việt Nam'], '20/10': ['Phụ nữ Việt Nam'], '20/11': ['Nhà giáo Việt Nam'], '24/11': ['Văn hóa Việt Nam', 1], '22/12': ['Quân đội Nhân dân'], '25/12': ['Giáng sinh'] };
  const LE_A = { '1/1': ['Mùng 1 Tết', 1], '2/1': ['Mùng 2 Tết', 1], '3/1': ['Mùng 3 Tết', 1], '10/1': ['Vía Thần Tài'], '15/1': ['Rằm tháng Giêng'], '3/3': ['Tết Hàn thực'], '10/3': ['Giỗ Tổ Hùng Vương', 1], '15/4': ['Lễ Phật Đản'], '5/5': ['Tết Đoan Ngọ'], '15/7': ['Vu Lan'], '15/8': ['Tết Trung thu'], '23/12': ['Ông Công, Ông Táo'] };
  const soNgay = (m, y) => new Date(y, m, 0).getDate();
  /* rieng: [{d, m, t}] ngày của khách. Trả về từng ngày trong tháng */
  const nhoThang = new Map(); // tờ lịch vẽ lại nhiều lần, ngày âm và ngày lễ của tháng thì không đổi
  function thang(m, y, rieng = []) {
    const k = m + '/' + y; if (!nhoThang.has(k)) nhoThang.set(k, tinhThang(m, y)); return nhoThang.get(k).map(o => ({ ...o, rieng: rieng.filter(r => r.d === o.d && r.m === m).map(r => r.t) }));
  }
  function tinhThang(m, y) {
    return Array.from({ length: soNgay(m, y) }, (_, i) => {
      const d = i + 1, a = am(d, m, y), le = [], x = LE_D[`${d}/${m}`], z = !a[3] && LE_A[`${a[0]}/${a[1]}`]; let nghi = !!(x?.[1] || z?.[1]);
      const s = new Date(y, m - 1, d + 1), b = am(s.getDate(), s.getMonth() + 1, s.getFullYear()); if (b[0] === 1 && b[1] === 1) { le.push('Giao thừa'); nghi = true }
      if (z) le.push(z[0]); if (x) le.push(x[0]); return { d, am: a, thu: (new Date(y, m - 1, d).getDay() + 6) % 7, le, nghi };
    });
  }
  const docRieng = s => s.split('\n').map(l => l.match(/^\s*(\d{1,2})\s*[\/\-.]\s*(\d{1,2})(?:[\/\-.]\d{2,4})?\s*[:\-,]?\s*(.*)$/)).filter(r => r && +r[2] >= 1 && +r[2] <= 12 && +r[1] >= 1 && +r[1] <= soNgay(+r[2], 2028)).map(r => ({ d: +r[1], m: +r[2], t: r[3].trim().slice(0, 40) || 'Ngày của tôi' }));

  /* ---- chủ đề ---- */
  const ht = (c, n, x, y, s, a = 0, ...p) => at(c, x, y, a, () => { c.scale(s, s); Ve.O[n](c, ...p) });
  const goc4 = (W, H, f) => { f(0, 0, 1, 1); f(W, 0, -1, 1); f(0, H, 1, -1); f(W, H, -1, -1) };
  const cham = (c, W, H, k, s = 46, r = 3) => { for (let y = 0, i = 0; y < H + s; y += s * .8, i++) for (let x = i % 2 * s / 2; x < W + s; x += s) dot(c, x, y, r, k) };
  const T4 = [ // bốn mùa: nền trên, nền dưới, màu nhấn, họa tiết của từng tháng
    ['#ffe9ec', '#ffd3dc', '#c8243f', 'dao'], ['#fff3cf', '#ffe09a', '#b8480e', 'mai'], ['#e9f6dd', '#cdeab8', '#3d7a2a', 'holo'], ['#ffeef4', '#ffd6e4', '#b42a5c', 'sen'], ['#ffe5dc', '#ffc9b8', '#c2331c', 'cuc'], ['#dff4fb', '#b9e4f3', '#0f6f96', 'ca'], ['#ddf3ee', '#b7e3d9', '#147060', 'sen'], ['#efe9fb', '#d8cbf4', '#5d3da0', 'may'], ['#fff0d6', '#ffd9a0', '#ab5210', 'trang'], ['#fde8d4', '#f8c89a', '#a1430f', 'cuc'], ['#f6e7df', '#e7c8b8', '#8b3a22', 'hoa'], ['#e4edf8', '#c3d7ee', '#a3202c', 'tim']];
  const MAU = [
    { id: 'tetdo', ten: 'Tết đỏ', nen: ['#c4161c', '#8f0b15'], khung: '#fffaf0', chu: '#4a1210', phu: '#8a5a48', nhan: '#c4161c', tren: '#ffdf94', vien: '#f2c15a', f: ['Playfair Display', 800],
      ve(c, W, H) { Ve.N.may(c, W, H, 7, '#ffcf5a2a'); branch(c, W + 8, -8, 2.45, 200, 'mai', 12); branch(c, -8, H + 4, -.75, 180, 'mai', 21); lantern(c, 62, 74, 62, .8) } },
    { id: 'daoxuan', ten: 'Đào hồng', nen: ['#fff1f4', '#ffd5df'], khung: '#ffffffee', chu: '#5b1a2c', phu: '#9b6474', nhan: '#c9244e', tren: '#a51b40', vien: '#f0a3b8', f: ['Playfair Display', 800],
      ve(c, W, H) { branch(c, W + 8, -8, 2.45, 200, 'dao', 21); branch(c, -8, H + 4, -.75, 180, 'dao', 33); for (let i = 0, R = rng(4); i < 26; i++) Ve.cong.petal(c, R() * W, R() * H, 5 + R() * 7, 'dao', R() * TAU, .5) } },
    { id: 'maivang', ten: 'Mai vàng', nen: ['#fffaf0', '#ffe9b8'], khung: '#ffffffee', chu: '#4d2f12', phu: '#8c6b43', nhan: '#c0391b', tren: '#a3370f', vien: '#eeb73c', f: ['Playfair Display', 800],
      ve(c, W, H) { branch(c, W + 8, -8, 2.45, 200, 'mai', 12); branch(c, -8, H + 4, -.75, 180, 'mai', 5) } },
    { id: 'dexuan', ten: 'Dê Đinh Mùi', nen: ['#ffcf3a', '#ffae2b'], khung: '#fffdf6', chu: '#5b2a0c', phu: '#94683d', nhan: '#c4161c', tren: '#a5121a', vien: '#e6871a', f: ['Baloo 2', 700],
      ve(c, W, H) { Ve.N.song(c, W, H, 9, '#ffffff50'); coin(c, W - 34, 40, 26, .2); lixi(c, W - 88, 34, 44, -.2); lixi(c, 36, 40, 50, .2) }, sau(c, W, H, o) { if (o.loai !== 'nam') goat(c, (o.gx || 0) + 62, H - 60, 60) } },
    { id: 'senthanh', ten: 'Sen thanh', nen: ['#eef5ee', '#cfe3d5'], khung: '#ffffffee', chu: '#1f4038', phu: '#5f7f75', nhan: '#b83250', tren: '#1d5a4a', vien: '#8fbca6', f: ['Lora', 700],
      ve(c, W, H) { Ve.N.may(c, W, H, 8, '#ffffff8c'); ht(c, 'sen', 66, H - 44, 52); ht(c, 'sen', 146, H - 24, 30); ht(c, 'sen', W - 60, 50, 38, .1) } },
    { id: 'beyeu', ten: 'Bé yêu', nen: ['#dff3ff', '#bfe3fb'], khung: '#ffffff', chu: '#244a66', phu: '#6c8ca3', nhan: '#f0567c', tren: '#1c6ea4', vien: '#ffffff', f: ['Baloo 2', 700],
      ve(c, W, H) { cham(c, W, H, '#ffffff90', 58, 5); ht(c, 'may', 90, 46, 32, 0, '#ffffff'); ht(c, 'may', W - 110, 44, 36, 0, '#ffffff'); ht(c, 'bong', W - 34, H - 120, 26, .1, '#ff7f9f'); ht(c, 'bong', W - 74, H - 80, 22, -.1, '#ffc94a') }, sau(c, W, H, o) { if (o.loai !== 'nam') goat(c, (o.gx || 0) + 58, H - 56, 54) } },
    { id: 'tinhyeu', ten: 'Tình yêu', nen: ['#ffe3ea', '#ffbccb'], khung: '#fffafb', chu: '#5e1530', phu: '#a06078', nhan: '#d3143f', tren: '#b80f38', vien: '#ff8fa9', f: ['Playfair Display', 800],
      ve(c, W, H) { Ve.N.tim(c, W, H, 8, '#ffffff66'); ht(c, 'hong', 46, H - 40, 38); ht(c, 'hong', 112, H - 26, 25, .8); ht(c, 'hong', W - 44, 42, 36, 2); ht(c, 'hong', W - 106, 28, 23, 1); ht(c, 'tim', 44, 40, 24, -.25); ht(c, 'tim', 92, 28, 13, .2, '#ff6d8c') } },
    { id: 'phucloc', ten: 'Gấm vàng', nen: ['#7a0c18', '#4d0610'], khung: '#fdf5e2', chu: '#4b1a10', phu: '#8f6a4a', nhan: '#a90f1c', tren: '#ffdc8c', vien: '#e4b04a', f: ['Playfair Display', 800],
      ve(c, W, H) { Ve.N.gam(c, W, H, 8, '#ffcf5a20'); c.strokeStyle = '#e4b04a'; goc4(W, H, (x, y, a, b) => { c.save(); c.translate(x + a * 14, y + b * 14); c.scale(a, b); c.lineWidth = 3; c.beginPath(); [[0, 92], [0, 0], [92, 0], [92, 16], [40, 16], [40, 40], [16, 40], [16, 92], [0, 92]].forEach((p, i) => c[i ? 'lineTo' : 'moveTo'](...p)); c.stroke(); c.restore() }) } },
    { id: 'bonmua', ten: 'Mỗi tháng một màu', nen: null, khung: '#ffffffee', chu: '#33302e', phu: '#75706c', nhan: '#c8243f', tren: '#33302e', vien: '#ffffff', f: ['Playfair Display', 800],
      ve(c, W, H, o) { const k = T4[(o.thang || 1) - 1][3], ve = (x, y, s, a) => k === 'mai' || k === 'dao' ? flower(c, x, y, s, k, a) : k === 'hoa' ? flower(c, x, y, s, 'dao', a) : ht(c, k, x, y, s, a); for (const [x, y, s, a] of [[48, H - 44, 42, .1], [118, H - 28, 24, .5], [W - 46, 46, 38, .3], [W - 110, 32, 21, -.2]]) ve(x, y, s, a) } },
    { id: 'toigian', ten: 'Tối giản', nen: ['#ffffff', '#ffffff'], khung: '#ffffff', chu: '#1b1b1d', phu: '#77777c', nhan: '#cf1f1f', tren: '#1b1b1d', vien: '#1b1b1d00', f: ['Be Vietnam Pro', 800], phang: 1, ve() { } },
  ];
  const BO = [['trai', 'Ảnh trái'], ['phai', 'Ảnh phải'], ['lon', 'Ảnh lớn'], ['tran', 'Tràn trang']];
  const PHU = '"Be Vietnam Pro",sans-serif';
  const chu = (c, t, x, y, px, k, o = {}) => { c.font = `${o.w || 600} ${px}px ${o.f ? `"${o.f}",` : ''}${PHU}`; c.fillStyle = k; c.textAlign = o.a || 'center'; c.textBaseline = o.b || 'alphabetic'; if (o.r) { const w = c.measureText(t).width; if (w > o.r) { px *= o.r / w; c.font = c.font.replace(/[\d.]+px/, px + 'px') } } c.fillText(t, x, y); return px };
  /* xếp chữ nhiều dòng, tự thu nhỏ cho vừa ô */
  function khoi(c, doan, x, y, w, h, max, min, gian = 1.35, giua) {
    for (let px = max; ; px -= .5) {
      const d = [[]]; let s = 0; c.textBaseline = 'alphabetic'; for (const [t, k, wg] of doan) { c.font = `${wg || 600} ${px}px ${PHU}`; const l = c.measureText(t).width; if (s && s + l > w) { d.push([]); s = 0 } d.at(-1).push([t, k, wg, s]); s += l + px * .9 }
      if (d.length * px * gian <= h || px <= min) { d.slice(0, Math.max(1, Math.floor(h / px / gian + .01))).forEach((r, i) => { const [t, , wg, s0] = r.at(-1); c.font = `${wg || 600} ${px}px ${PHU}`; const lech = giua ? (w - s0 - c.measureText(t).width) / 2 : 0; for (const [t, k, wg, s] of r) { c.font = `${wg || 600} ${px}px ${PHU}`; c.fillStyle = k; c.textAlign = 'left'; c.fillText(t, x + lech + s, y + px + i * px * gian) } }); return }
    }
  }
  /* đặt ảnh kín ô, canh theo gương mặt. a: {im, rot, mat, keo:[x,y]} */
  function anh(c, a, x, y, w, h, r, rp = 0) { // rp: phần bên phải bị che, không để gương mặt nằm vào
    c.save(); box(c, x, y, w, h, r); c.clip(); if (!a?.im) { c.fillStyle = '#0001'; c.fill(); c.restore(); return }
    const { im, rot = 0 } = a, q = rot % 2, iw = q ? im.height : im.width, ih = q ? im.width : im.height, k0 = Math.max(w / iw, h / ih); let k = k0; if (a.mat?.length) { const U = a.mat.flat().map(([u, v]) => [u, 1 - v, 1 - u, v][rot]), r = (Math.max(...U) - Math.min(...U)) * iw; if (r * k > (w - rp) * .97) k = Math.max((w - rp) / iw, (w - rp) * .86 / r) }
    const sx = Math.max(0, iw * k - w) / 2, sy = Math.max(0, ih * k - h) / 2; let px = 0, py = 0;
    if (a.mat?.length) { const P = a.mat.flat().map(([u, v]) => { u -= .5; v -= .5; return rot === 0 ? [u, v] : rot === 1 ? [-v, u] : rot === 2 ? [-u, -v] : [v, -u] }), X = P.map(p => p[0]), Y = P.map(p => p[1]), g = (a, b) => Math.min(b, Math.max(-b, a)); px = g(-(Math.min(...X) + Math.max(...X)) / 2 * iw * k - rp / 2, sx); if (iw * k < w) px = (iw * k - w) / 2; py = g(-(Math.min(...Y) + Math.max(...Y)) / 2 * ih * k - h * .06, sy)
    }
    else py = sy * .5;
    if (a.keo) { px = a.keo[0] * sx; py = a.keo[1] * sy } if (ih * k < h) py = 0; a.lech = { sx, sy, px, py };
    if (ih * k < h - 1 || iw * k < w - 1) { c.fillStyle = a.nen || '#eeeeee'; c.fillRect(x, y, w, h) } // ảnh nhóm quá ngang: chừa màu phẳng, không cắt mất người
    c.translate(x + w / 2 + px, y + h / 2 + py); c.rotate(rot * PI / 2); c.imageSmoothingQuality = 'high'; c.drawImage(im, -im.width * k / 2, -im.height * k / 2, im.width * k, im.height * k); c.restore();
  }
  function logo(c, x, y, h) { const w = h * 3.5, k = h / 150 * .7; c.save(); c.fillStyle = '#fff'; box(c, x, y, w, h, h * .24); c.fill(); c.fillStyle = LOGO.nen; box(c, x + h * .05, y + h * .05, w - h * .1, h * .9, h * .2); c.fill(); c.translate(x + w / 2, y + h / 2); c.scale(k, k); c.translate(-386, -116); c.fillStyle = '#fff200'; c.fill(new Path2D(LOGO.vang), 'evenodd'); c.fillStyle = '#000'; c.fill(new Path2D(LOGO.den)); c.restore() }

  function luoi(c, M, o, x, y, w, h) { // bảng ngày của một tháng
    const ds = thang(o.thang, o.nam, o.rieng), dau = ds[0].thu, hang = Math.ceil((dau + ds.length) / 7), cw = w / 7, a1 = ds[0].am, a2 = ds.at(-1).am, F = M.f;
    const to = chu(c, String(o.thang), x + 2, y + 84, 104, M.nhan, { f: F[0] === 'Playfair Display' ? 'Lora' : F[0], w: F[0] === 'Playfair Display' ? 700 : F[1], a: 'left' }), nx = x + c.measureText(String(o.thang)).width + 18;
    chu(c, `Tháng ${o.thang}`, nx, y + 40, 32, M.chu, { f: F[0], w: F[1], a: 'left' }); chu(c, String(o.nam), x + w, y + 40, 32, M.chu, { f: F[0], w: F[1], a: 'right' });
    const am2 = a1[1] === a2[1] ? `Tháng ${TEN_AM[a1[1]]}${a1[3] ? ' nhuận' : ''} năm ${canChi(a1[2])}` : a1[2] === a2[2] ? `Tháng ${TEN_AM[a1[1]]} - ${TEN_AM[a2[1]]} năm ${canChi(a2[2])}` : `Chạp ${canChi(a1[2])} - Giêng ${canChi(a2[2])}`;
    chu(c, `Âm lịch: ${am2}`, nx, y + 72, 18, M.phu, { a: 'left', r: x + w - nx });
    const yT = y + 104, le = ds.filter(q => q.le.length || q.rieng.length), hL = le.length > 5 ? 84 : le.length ? 62 : 8, hO = (h - 104 - 34 - hL) / hang;
    c.fillStyle = M.nhan; box(c, x, yT, w, 28, M.phang ? 0 : 8); c.fill(); ['T2', 'T3', 'T4', 'T5', 'T6', 'T7', 'CN'].forEach((t, i) => chu(c, t, x + cw * (i + .5), yT + 20.5, 17, '#fff', { w: 800 }));
    for (const q of ds) {
      const i = dau + q.d - 1, X = x + cw * (i % 7 + .5), Y = yT + 34 + hO * (i / 7 | 0), s = Math.min(hO * .5, 34), k = q.nghi || q.thu === 6 ? '#d3131b' : q.thu === 5 ? '#0d6fb8' : M.chu, [d, m] = q.am;
      if (q.nghi) { c.fillStyle = '#d3131b1c'; box(c, X - cw / 2 + 2, Y + 1, cw - 4, hO - 3, 8); c.fill() }
      if (q.rieng.length) at(c, X, Y + hO * .4, 0, () => { c.scale(hO * .42, hO * .42); Ve.O.tim(c, '#ff9db4') });
      chu(c, String(q.d), X, Y + s * .98, s, q.rieng.length ? '#8f0a2a' : k, { f: F[0] === 'Playfair Display' ? 'Lora' : F[0], w: F[0] === 'Be Vietnam Pro' ? 800 : 700 });
      const dam = d === 1 || d === 15; chu(c, d === 1 || q.d === 1 ? `${d}/${m}` : String(d), X, Y + s * .98 + Math.min(20, hO * .32), Math.min(17, hO * .27), dam ? '#d3131b' : M.phu, { w: dam ? 800 : 600 });
    }
    if (le.length) khoi(c, le.flatMap(q => [...q.rieng.map(t => [`♥ ${q.d}/${o.thang} ${t}`, '#b80f38', 800]), ...(q.le.length ? [[`${q.d}/${o.thang} ${q.le.join(', ')}`, q.nghi ? '#c2131b' : M.phu, q.nghi ? 800 : 600]] : [])]), x + 2, y + h - hL + 4, w - 4, hL - 4, 15.5, 10.5, 1.28);
  }
  const nenVe = (c, M, W, H, o) => { const n = M.nen || T4[(o.thang || 1) - 1]; c.fillStyle = lin(c, 0, 0, 0, H, n[0], n[1]); c.fillRect(0, 0, W, H); if (n !== M.nen) M = { ...M, nhan: n[2], tren: n[2] }; c.save(); M.ve(c, W, H, o); c.restore(); return M };
  const the = (c, M, x, y, w, h) => { if (M.phang) return; c.save(); c.shadowColor = '#3a08081f'; c.shadowBlur = 14 * c._k; c.shadowOffsetY = 3 * c._k; c.fillStyle = M.khung.slice(0, 7); box(c, x, y, w, h, 6); c.fill(); c.restore(); if (M.vien) { c.strokeStyle = M.vien; c.lineWidth = 1.2; box(c, x, y, w, h, 6); c.stroke() } };
  const vienAnh = (c, M, x, y, w, h, r) => { if (M.phang) return; c.strokeStyle = M.vien; c.lineWidth = 1.5; box(c, x, y, w, h, r); c.stroke() };
  /* lời chúc theo kiểu chữ khách chọn (o.fc), không chọn thì chữ thường của mẫu. Phông viết tay nét thấp nên phóng lên cho dễ đọc */
  const loi = (c, o, px) => {
    const f = o.fc && Ve.phong(o.fc), t = (o.chuc || '').trim(); if (!f) return { t, px, F: {}, dat: p => { c.font = `600 ${p}px ${PHU}` } };
    c.font = `${f.w} 100px "${f.n}",${PHU}`; const cao = c.measureText('n').actualBoundingBoxAscent || 52; return { t: Ve.tx(f, t), px: Math.round(px * Math.min(1.75, Math.max(1, 58 / cao))), F: { f: f.n, w: f.w }, dat: p => { c.font = `${f.w} ${p}px "${f.n}",${PHU}` } };
  };
  const ten = (c, t, f, x, y, w, px, k, a = 'center') => { if (!t.trim()) return; f = Ve.phong(f); const s = Ve.tx(f, t.trim()); c.font = `${f.w} ${px}px "${f.n}","Charm",cursive`; const l = c.measureText(s).width; if (l > w) c.font = `${f.w} ${px * w / l}px "${f.n}","Charm",cursive`; c.fillStyle = k; c.textAlign = a; c.textBaseline = 'alphabetic'; c.fillText(s, x, y) };

  const pha = (a, b, t) => '#' + [1, 3, 5].map(i => Math.round(parseInt(a.slice(i, i + 2), 16) * (1 - t) + parseInt(b.slice(i, i + 2), 16) * t).toString(16).padStart(2, '0')).join('');
  /* o: {loai:'bia'|'thang'|'nam', thang, nam, mau, bo, anh, ten, chuc, chan, logo, rieng, font:{n,w,vni}} */
  const co = o => o.loai === 'nam' ? [707, 1000] : [1000, 707];
  function ve(cv, o) {
    const c = cv.getContext('2d'), [W, H] = co(o), k = cv.width / W; c._k = k; c.setTransform(1, 0, 0, 1, 0, 0); c.scale(k, k * cv.height / cv.width * W / H);
    let M = MAU.find(m => m.id === o.mau) || MAU.find(m => m.id === 'tetdo'); if (o.anh) o.anh.nen = M.kieu === 'polaroid' ? '#ffffff' : M.kieu === 'mo' || M.kieu === 'trien' ? M.nen : M.kieu ? pha(M.nen, M.nhan, M.toi ? .12 : .1) : M.khung.slice(0, 7); if (M.kieu) return Lich.veMoi(c, M, o); M = nenVe(c, M, W, H, o); const r = 0, lo = (x, y, h) => o.logo && logo(c, x, y, h);
    if (o.loai === 'thang') {
      const T = 46, D = H - 48, h = D - T; let ax, aw, gx, gw;
      if (o.bo === 'tran') { anh(c, o.anh, 0, 0, 600, H, 0); gx = 512; gw = 460; c.save(); const m2 = { ...M, vien: null }; if (M.phang) { c.fillStyle = '#fff'; c.fillRect(gx, T, gw, h) } else the(c, m2, gx, T, gw, h); c.restore(); if (o.ten.trim()) { c.save(); c.shadowColor = '#000a'; c.shadowBlur = 10 * k; ten(c, o.ten, o.font, 40, H - 40, 440, 46, '#fff', 'left'); c.restore() } lo(30, 24, 30) }
      else {
        const to = o.bo === 'lon'; aw = to ? 548 : 440; gw = W - 72 - aw - 22; ax = o.bo === 'phai' ? W - 36 - aw : 36; gx = o.bo === 'phai' ? 36 : ax + aw + 22;
        anh(c, o.anh, ax, T, aw, h, r); vienAnh(c, M, ax, T, aw, h, r); the(c, M, gx, T, gw, h);
        lo(ax + 12, T + 12, 27); M.sau?.(c, W, H, { ...o, gx: ax - 20 }); ten(c, o.ten, o.font, M.sau && o.bo === 'phai' ? 290 : W / 2, H - 16, 380, 26, M.tren); if (o.chan) chu(c, o.chan, W - 40, H - 14, 13, M.tren, { a: 'right', r: 300 });
      }
      const g = M.phang && o.bo !== 'tran' ? 6 : 20; luoi(c, M, o, gx + g, T + 14, gw - 2 * g, h - 26);
    } else if (o.loai === 'bia') {
      const phai = o.bo !== 'phai', aw = 520, ax = phai ? W - 36 - aw : 36, tr = o.bo === 'tran', x = phai ? tr ? 20 : 36 : ax + aw + 14, w = tr ? 330 : W - aw - 86, X = x + w / 2, T = 46, h = H - 46 - 40, vom = 0, F = { f: M.f[0], w: M.f[1] };
      if (o.bo === 'tran') { anh(c, o.anh, 340, 0, W - 340, H, 0); const g = c.createLinearGradient(330, 0, 520, 0), n = M.phang ? '#111114' : (M.nen || T4[0])[1]; g.addColorStop(0, n); g.addColorStop(.08, n); g.addColorStop(1, n + '00'); c.fillStyle = g; c.fillRect(0, 0, 520, H); if (M.phang) M = { ...M, tren: '#fff', nhan: '#fff' } } else { anh(c, o.anh, ax, T, aw, h, vom); vienAnh(c, M, ax, T, aw, h, vom) }
      const vang = M.id === 'tetdo' || M.id === 'phucloc', so = vang ? '#ffd36b' : M.nhan; at(c, X, 250, 0, () => { ten(c, o.tua ?? 'Chúc mừng năm mới', o.font, 0, -74, w, 50, M.tren); chu(c, String(o.nam), 0, 58, 150, so, { ...F, r: w }) });
      c.fillStyle = so; box(c, X - 104, 334, 208, 40, M.phang ? 0 : 20); c.fill(); chu(c, `Xuân ${canChi(o.nam)}`, X, 361.5, 22, vang ? '#8f0b15' : M.phang && o.bo === 'tran' ? '#111' : '#fff', { w: 800, r: 190 });
      if (o.chuc.trim()) { const l = loi(c, o, 23), q = l.t.split(/\s+/); let px = l.px, d; for (; px > 12; px--) { l.dat(px); d = ['']; for (const t of q) { const s = d.at(-1) ? d.at(-1) + ' ' + t : t; c.measureText(s).width > w - 10 && d.at(-1) ? d.push(t) : d[d.length - 1] = s } if (d.length * px * 1.45 < 118) break } if (d.length > 1) { const xep = m => { const e = ['']; for (const t of q) { const s = e.at(-1) ? e.at(-1) + ' ' + t : t; c.measureText(s).width > m && e.at(-1) ? e.push(t) : e[e.length - 1] = s } return e }; for (let m = w - 10; m > 60; m -= 6) { const e = xep(m); if (e.length > d.length || e.some(t => c.measureText(t).width > m)) break; d = e } } d.forEach((t, i) => chu(c, t, X, 414 + i * px * 1.45, px, M.tren, l.F)) }
      ten(c, o.ten, o.font, X, 574, w, 50, so); if (o.chan) chu(c, o.chan, X, H - 58, 14, M.tren, { r: w }); lo(X - 28 * 1.75, H - 48, 28); if (o.bo !== 'tran') M.sau?.(c, W, H, { ...o });
    } else {
      const hA = 372; anh(c, o.anh, o.bo === 'tran' ? 0 : 28, o.bo === 'tran' ? 0 : 40, o.bo === 'tran' ? W : W - 56, o.bo === 'tran' ? hA + 30 : hA - 10, o.bo === 'tran' ? 0 : r); if (o.bo !== 'tran') vienAnh(c, M, 28, 40, W - 56, hA - 10, r);
      lo(40, 52, 26); const F = { f: M.f[0], w: M.f[1] }, vang = M.id === 'tetdo' || M.id === 'phucloc', so = vang ? '#ffd36b' : M.nhan;
      chu(c, String(o.nam), 34, hA + 92, 66, so, { ...F, a: 'left' }); const nx = 34 + c.measureText(String(o.nam)).width + 16; chu(c, `Xuân ${canChi(o.nam)}`, nx, hA + 66, 19, M.tren, { a: 'left', w: 800 }); if (o.chan) chu(c, o.chan, nx, hA + 90, 13, M.tren, { a: 'left', r: 200 });
      ten(c, o.ten, o.font, W - 34, hA + 88, W - 34 - nx - 222, 40, M.tren, 'right');
      const y0 = hA + 106, cw = (W - 56 - 20) / 3, ch = 114; the(c, M, 24, y0, W - 48, ch * 4 + 14 + 40);
      const lon = []; for (let m = 1; m <= 12; m++) {
        const ds = thang(m, o.nam, o.rieng), x = 34 + (m - 1) % 3 * (cw + 6), y = y0 + 10 + ((m - 1) / 3 | 0) * ch, w = cw - 10, s = w / 7, hh = 13.2; chu(c, `Tháng ${m}`, x, y + 13, 14, M.nhan, { w: 800, a: 'left' });
        ['2', '3', '4', '5', '6', '7', 'C'].forEach((t, i) => chu(c, t, x + s * (i + .5), y + 25, 8.5, M.phu)); for (const q of ds) { const i = ds[0].thu + q.d - 1, X = x + s * (i % 7 + .5), Y = y + 37 + (i / 7 | 0) * hh; if (q.rieng.length) at(c, X, Y - 3.6, 0, () => { c.scale(8, 8); Ve.O.tim(c, '#ff9db4') }); else if (q.nghi) { c.fillStyle = '#d3131b26'; box(c, X - s / 2 + 2, Y - 10.4, s - 4, 13, 3); c.fill() } chu(c, String(q.d), X, Y, 11, q.nghi || q.thu === 6 ? '#d3131b' : M.chu, { w: q.nghi ? 800 : 600 }); if (q.rieng.length) lon.unshift([`♥ ${q.d}/${m} ${q.rieng.join(', ')}`, '#b80f38', 800]); if (q.nghi || q.le.some(t => /Trung thu|Giêng|Vu Lan/.test(t))) lon.push([`${q.d}/${m} ${q.le.join(', ')}`, q.nghi ? '#c2131b' : M.phu]) }
      }
      khoi(c, lon, 36, y0 + ch * 4 + 6, W - 72, 46, 11, 7.5, 1.26, 1);
    }
  }
  return { jd, am, thang, canChi, LE_D, LE_A, docRieng, MAU, BO, co, ve, loi, cong: { chu, khoi, loi, anh, logo, ten, ht, PHU, TEN_AM, cham } };
})();
