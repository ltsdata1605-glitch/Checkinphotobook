/* 74 mẫu lịch, từ hiện đại tới giấy cũ thập niên 90. Mỗi mẫu = một kiểu dàn trang (KIEU) + bảng màu + phông + họa tiết.
   Thêm mẫu: thêm một dòng vào DS. Ảnh luôn vuông góc, không viền dày. */
{
  const { at, box, lin, dot, branch, goat, lantern, rng, petal } = Ve.cong, { chu, khoi, anh, logo, ten, ht, PHU, TEN_AM, cham } = Lich.cong, PI = Math.PI, W = 1000, H = 707;
  const TM = ['', 'Một', 'Hai', 'Ba', 'Tư', 'Năm', 'Sáu', 'Bảy', 'Tám', 'Chín', 'Mười', 'Mười Một', 'Mười Hai'];
  const o4 = (c, k, x, y, w, h) => { c.fillStyle = k; c.fillRect(x, y, w, h) };
  const da = (c, d) => { c.beginPath(); d.forEach((p, i) => c[i ? 'lineTo' : 'moveTo'](...p)); c.closePath() };
  const P = (M, k) => ({ f: M.f[0], w: M.f[1], ...k }), hoa = (M, t) => M.hoa ? t.toUpperCase() : t, so2 = (M, t) => M.hai ? String(t).padStart(2, '0') : String(t);
  const cachChu = (c, t, x, y, px, k, a = 'left', gian = .22, w = 700) => { c.font = `${w} ${px}px ${PHU}`; const g = px * gian, l = [...t], W = l.reduce((s, q) => s + c.measureText(q).width + g, -g); let X = a === 'center' ? x - W / 2 : a === 'right' ? x - W : x; c.fillStyle = k; c.textAlign = 'left'; c.textBaseline = 'alphabetic'; for (const q of l) { c.fillText(q, X, y); X += c.measureText(q).width + g } return W };
  const amThang = (o, ds) => { const a = ds[0].am, b = ds.at(-1).am, C = Lich.canChi; return 'Âm lịch: ' + (a[1] === b[1] ? `tháng ${TEN_AM[a[1]]} ${C(a[2])}` : a[2] === b[2] ? `tháng ${TEN_AM[a[1]]} - ${TEN_AM[b[1]]} ${C(b[2])}` : `Chạp ${C(a[2])} - Giêng ${C(b[2])}`) };
  const dsLe = (M, o, ds) => ds.flatMap(q => [...q.rieng.map(t => [`♥ ${q.d}/${o.thang} ${t}`, M.rieng, 800]), ...(q.le.length ? [[`${q.d}/${o.thang} ${q.le.join(', ')}`, q.nghi ? M.do : M.phu, q.nghi ? 800 : 600]] : [])]);
  const leO = (c, M, o, ds, x, y, w, h, max = 15, giua) => { const l = dsLe(M, o, ds); if (l.length) khoi(c, l, x, y, w, h, max, 8.5, 1.34, giua) };

  /* bảng ngày. l: chiều cao chừa cho dòng ngày lễ ở dưới (0 = vẽ chỗ khác) */
  function bang(c, M, o, ds, x, y, w, h, l = 58) {
    if (l && !dsLe(M, o, ds).length) l = 0; const dau = ds[0].thu, n = Math.ceil((dau + ds.length) / 7), cw = w / 7, hd = M.luoi === 'nen' ? 30 : 26, hO = (h - hd - 6 - l) / n, s = Math.min(hO * .5, cw * .5, 33), F = M.fs || ['Be Vietnam Pro', 800];
    if (M.luoi === 'nen') o4(c, M.nhan, x, y, w, 26); ['T2', 'T3', 'T4', 'T5', 'T6', 'T7', 'CN'].forEach((t, i) => chu(c, t, x + cw * (i + .5), y + 18.5, 14, M.luoi === 'nen' ? M.tn : i === 6 ? M.do : M.phu, { w: 800 }));
    if (M.luoi !== 'nen') o4(c, M.luoi === 'vach' ? M.chu : M.ke, x, y + 26, w, M.luoi === 'vach' ? 1.6 : 1);
    for (let i = 1; i < n && (M.luoi === 'vach' || M.luoi === 'o'); i++) o4(c, M.ke, x, y + hd + 4 + hO * i, w, .9); if (M.luoi === 'o') for (let i = 1; i < 7; i++) o4(c, M.ke, x + cw * i, y + hd, .9, hO * n + 4);
    for (const q of ds) {
      const i = dau + q.d - 1, X = x + cw * (i % 7 + .5), Y = y + hd + 5 + hO * (i / 7 | 0), dam = q.nghi && M.le !== 'chu', [d, m] = q.am, mot = d === 1 || d === 15; let k = q.nghi || q.thu === 6 ? M.do : q.thu === 5 && M.t7 ? M.t7 : M.chu;
      if (q.rieng.length) at(c, X, Y + hO * .42, 0, () => { c.scale(Math.min(hO, cw) * .47, Math.min(hO, cw) * .47); Ve.O.tim(c, M.toi ? '#e23d68' : '#ffb1c3') });
      else if (dam) { if (M.le === 'gach') o4(c, M.do, X - cw * .3, Y + hO - 5, cw * .6, 2.6); else { const b = Math.min(cw - 3, hO * 1.5); o4(c, M.do, X - b / 2, Y, b, Math.min(hO - 3, s * 1.02 + 25)); k = M.dn } }
      const n2 = dam && M.le !== 'gach' && !q.rieng.length; chu(c, String(q.d), X, Y + s * 1.02, s, q.rieng.length ? M.toi ? '#fff' : '#8a0f30' : k, { f: F[0], w: F[1] });
      chu(c, d === 1 || q.d === 1 ? `${d}/${m}` : String(d), X, Y + s * 1.02 + Math.min(17, hO * .33), Math.min(14.5, hO * .28), n2 ? M.dn : q.rieng.length ? M.toi ? '#fff' : '#8a0f30' : mot ? M.do : M.phu, { w: mot ? 800 : 600 });
    }
    if (l) leO(c, M, o, ds, x + 2, y + h - l + 8, w - 4, l - 8);
  }
  /* bảng ô lớn để ghi việc, tên lễ nằm trong ô */
  function bangGhi(c, M, o, ds, x, y, w, h) {
    const dau = ds[0].thu, n = Math.ceil((dau + ds.length) / 7), cw = w / 7, hO = (h - 28) / n; ['Thứ 2', 'Thứ 3', 'Thứ 4', 'Thứ 5', 'Thứ 6', 'Thứ 7', 'CN'].forEach((t, i) => chu(c, t, x + cw * i + 7, y + 17, 12.5, i === 6 ? M.do : M.phu, { w: 800, a: 'left' }));
    for (let i = 0; i <= n; i++) o4(c, i ? M.ke : M.nhan, x, y + 26 + hO * i, w, i ? 1 : 2.4); for (let i = 1; i < 7; i++) o4(c, M.ke, x + cw * i, y + 28, 1, hO * n);
    for (const q of ds) { const i = dau + q.d - 1, X = x + cw * (i % 7), Y = y + 28 + hO * (i / 7 | 0), [d, m] = q.am, mot = d === 1 || d === 15, k = q.nghi || q.thu === 6 ? M.do : M.chu; if (q.nghi) { c.save(); c.globalAlpha = .1; o4(c, M.do, X + 1, Y, cw - 1, hO - 1); c.restore() } chu(c, String(q.d), X + 7, Y + 24, 24, k, P(M, { a: 'left' })); chu(c, d === 1 || q.d === 1 ? `${d}/${m}` : String(d), X + cw - 6, Y + 15, 12, mot ? M.do : M.phu, { a: 'right', w: mot ? 800 : 600 });
      const l = [...q.rieng.map(t => ['♥ ' + t, M.rieng]), ...q.le.map(t => [t, q.nghi ? M.do : M.phu])]; let Z = Y + 38; for (const [t, k] of l) { c.font = `600 9.5px ${PHU}`; const d = ['']; for (const z of t.split(' ')) { const s = d.at(-1) ? d.at(-1) + ' ' + z : z; c.measureText(s).width > cw - 10 && d.at(-1) ? d.push(z) : d[d.length - 1] = s } for (const z of d) { if (Z > Y + hO - 3) break; chu(c, z, X + 7, Z, 9.5, k, { a: 'left', w: 700, r: cw - 9 }); Z += 11.2 } } }
  }
  /* hai hàng ngày chạy ngang */
  function bangHang(c, M, o, ds, x, y, w, h) {
    const n = 16, cw = w / n, hO = h / 2; for (const q of ds) { const i = q.d - 1, X = x + cw * (i % n + .5), Y = y + hO * (i / n | 0), [d, m] = q.am, mot = d === 1 || d === 15, dam = q.nghi && M.le !== 'chu' && M.le !== 'gach', k = dam ? M.dn : q.nghi || q.thu === 6 ? M.do : q.thu === 5 && M.t7 ? M.t7 : M.chu; if (q.rieng.length) at(c, X, Y + hO * .5, 0, () => { c.scale(29, 29); Ve.O.tim(c, M.toi ? '#e23d68' : '#ffb1c3') }); else if (dam) o4(c, M.do, X - cw / 2 + 2, Y, cw - 4, hO - 7); chu(c, q.thu === 6 ? 'CN' : 'T' + (q.thu + 2), X, Y + 15, 10.5, dam ? M.dn : q.thu === 6 ? M.do : M.phu, { w: 800 }); chu(c, String(q.d), X, Y + 43, 27, k, { f: (M.fs || M.f)[0], w: (M.fs || M.f)[1] }); chu(c, d === 1 || q.d === 1 ? `${d}/${m}` : String(d), X, Y + 59, 12.5, dam ? M.dn : mot ? M.do : M.phu, { w: mot ? 800 : 600 }) }
  }
  const T = { // các cách viết tên tháng
    so(c, M, o, ds, x, y, w, px = 104) { chu(c, so2(M, o.thang), x, y - px * M.x * .6, px, M.nhan, P(M, { a: 'left', r: w * .5 })); const n = x + c.measureText(so2(M, o.thang)).width + 18; chu(c, hoa(M, `Tháng ${TM[o.thang]}`), n, y - 32, 30, M.chu, P(M, { a: 'left', r: x + w - n })); chu(c, amThang(o, ds), n, y - 6, 15.5, M.phu, { a: 'left', r: x + w - n }) },
    chu(c, M, o, ds, x, y, w, px = 58, a = 'left') { const X = a === 'center' ? x + w / 2 : x; chu(c, hoa(M, `Tháng ${TM[o.thang]}`), X, y - 26, px, M.nhan, P(M, { a, r: w })); chu(c, `${o.nam}  ·  ${amThang(o, ds)}`, X, y, 15.5, M.phu, { a, r: w }) },
    nho(c, M, o, ds, x, y, w, px = 78, a = 'left') { const X = a === 'center' ? x + w / 2 : x; cachChu(c, 'THÁNG', X, y - px * (1 + M.x * .5) - 12, 14, M.phu, a, .5); chu(c, so2(M, o.thang), X, y - px * M.x, px, M.nhan, P(M, { a })); chu(c, amThang(o, ds), X, y + 24, 15, M.phu, { a, r: w }) },
  };
  /* khối chữ trang bìa, tự canh giữa theo chiều cao */
  function khoiBia(c, M, o, x, y, w, h, a = 'left', nam = true) {
    const X = a === 'center' ? x + w / 2 : a === 'right' ? x + w : x, co = Math.min(nam ? 150 : 0, w * .42), L = Lich.loi(c, o, 19), l = L.t, t = o.ten.trim(); let d, px = L.px, cao; for (; ; px--) { d = []; L.dat(px); if (l) { d.push(''); for (const z of l.split(/\s+/)) { const s = d.at(-1) ? d.at(-1) + ' ' + z : z; c.measureText(s).width > w - 6 && d.at(-1) ? d.push(z) : d[d.length - 1] = s } if (d.length > 1 && !d.at(-1).includes(' ')) { const z = d[d.length - 2].split(' '); d[d.length - 1] = z.pop() + ' ' + d.at(-1); d[d.length - 2] = z.join(' ') } } cao = 44 + (nam ? co * .82 + 24 + co * M.x : 30) + 44 + d.length * px * 1.5 + (t ? 74 : 0); if (cao <= h || px <= 14) break }
    let Y = y + Math.max(0, (h - cao) / 2) + 40;
    ten(c, o.tua ?? 'Chúc mừng năm mới', o.font, X, Y, w, 44, M.chu, a); if (nam) { Y += co * .82 + 26; chu(c, String(o.nam), X, Y, co, M.nhan, P(M, { a, r: w })); Y += co * M.x } else Y += 16; Y += 34; cachChu(c, hoa({ hoa: 1 }, `Xuân ${Lich.canChi(o.nam)}`), X, Y, 15, M.chu, a, .34); Y += 16; o4(c, M.nhan, a === 'center' ? X - 24 : a === 'right' ? X - 48 : X, Y, 48, 3); Y += 28 + Math.max(0, px - 19);
    for (const z of d) { chu(c, z, X, Y, px, M.phu, { a, r: w, ...L.F }); Y += px * 1.5 } if (t) ten(c, o.ten, o.font, X, Y + 40, w, 46, M.nhan, a);
  }
  const cuoi = (c, M, o, x, y, a, r = 320) => { if (o.chan) chu(c, o.chan, x, y, 12, M.phu, { a, r }) };
  const goi = (c, o, x, y, w, co, k, dong) => { const L = Lich.loi(c, o, co), t = L.t; let px = Math.min(L.px, co * 1.33); if (!t) return; for (;; px -= .5) { L.dat(px); const d = ['']; for (const z of t.split(/\s+/)) { const s = d.at(-1) ? d.at(-1) + ' ' + z : z; c.measureText(s).width > w && d.at(-1) ? d.push(z) : d[d.length - 1] = s } if (d.length <= dong || px < 9) { d.slice(0, dong).forEach((z, i) => chu(c, z, x, y + px + i * px * 1.45, px, k, { a: 'left', r: w, ...L.F })); return } } };
  const kyTen = (c, M, o, x, y, w, px = 32, a = 'left', k) => ten(c, o.ten, o.font, x, y, w, px, k || M.nhan, a);
  const lg = (c, o, x, y, h = 26) => o.logo && logo(c, x, y, h);
  const moDan = (c, M, x0, y0, x1, y1, r) => { const g = c.createLinearGradient(x0, y0, x1, y1), k = M.nen2 || M.nen; g.addColorStop(0, k + '00'); g.addColorStop(.5, k + '9c'); g.addColorStop(1, k); c.fillStyle = g; c.fillRect(...r) };
  const bangKeo = (c, x, y, a, k) => at(c, x, y, a, () => { c.globalAlpha = .82; o4(c, k, -46, -13, 92, 26); c.globalAlpha = 1 });

  /* ---- các kiểu dàn trang: t = trang tháng, b = trang bìa ---- */
  const cotPhai = (c, M, o, ds, x, w, t = 'so') => { T[t](c, M, o, ds, x, t === 'nho' ? 136 : 128, w); bang(c, M, o, ds, x, 172, w, 460, 74); kyTen(c, M, o, x, 676, w * .48, 32); cuoi(c, M, o, x + w, 674, 'right', w * .46) };
  const NGANG = (c, M, o, y) => { // chữ bìa trải ngang dưới hoặc trên ảnh
    chu(c, String(o.nam), 44, y + 148 - 60 * M.x, 150, M.nhan, P(M, { a: 'left', r: 360 })); const x = 430, w = 526; cachChu(c, `XUÂN ${Lich.canChi(o.nam).toUpperCase()}`, 48, y + 188, 16, M.chu, 'left', .34); ten(c, o.tua ?? 'Chúc mừng năm mới', o.font, x, y + 66, w, 46, M.chu, 'left'); o4(c, M.nhan, x, y + 86, 48, 3); goi(c, o, x, y + 100, w, 18, M.phu, 2); kyTen(c, M, o, x, y + 200, 306, 42); cuoi(c, M, o, 956, y + 200, 'right') };
  const KIEU = {
    doi: { t(c, M, o, ds) { anh(c, o.anh, 0, 0, 500, H, 0); M.hh?.(c, 962, 58); cotPhai(c, M, o, ds, 544, 416); lg(c, o, 22, 22) }, b(c, M, o) { anh(c, o.anh, 0, 0, 560, H, 0); M.hh?.(c, 956, 62); khoiBia(c, M, o, 606, 70, 350, 540); lg(c, o, 22, 22); cuoi(c, M, o, 606, 674, 'left') } },
    doip: { t(c, M, o, ds) { M.hh?.(c, 462, 52); anh(c, o.anh, 500, 0, 500, H, 0); cotPhai(c, M, o, ds, 40, 416); lg(c, o, 522, 22) }, b(c, M, o) { anh(c, o.anh, 440, 0, 560, H, 0); M.hh?.(c, 42, 62, 1); khoiBia(c, M, o, 44, 70, 350, 540); lg(c, o, 462, 22); cuoi(c, M, o, 44, 674, 'left') } },
    tren: { t(c, M, o, ds) { anh(c, o.anh, 0, 0, W, 372, 0); lg(c, o, 24, 24); T.nho(c, M, o, ds, 44, 528, 250, 112); leO(c, M, o, ds, 44, 566, 264, 78, 14); bang(c, M, o, ds, 340, 388, 620, 300, 0); kyTen(c, M, o, 44, 684, 270, 28) }, b(c, M, o) { anh(c, o.anh, 0, 0, W, 460, 0); lg(c, o, 24, 24); NGANG(c, M, o, 474) } },
    duoi: { t(c, M, o, ds) { anh(c, o.anh, 0, 335, W, 372, 0); T.nho(c, M, o, ds, 44, 162, 250, 112); leO(c, M, o, ds, 44, 200, 264, 76, 14); bang(c, M, o, ds, 340, 20, 620, 300, 0); kyTen(c, M, o, 44, 316, 270, 28); lg(c, o, 24, 658) }, b(c, M, o) { NGANG(c, M, o, 8); anh(c, o.anh, 0, 236, W, 471, 0); lg(c, o, 24, 658) } },
    hang: { t(c, M, o, ds) { anh(c, o.anh, 40, 40, 920, 430, 0); lg(c, o, 58, 58); chu(c, hoa(M, `Tháng ${TM[o.thang]}`), 40, 516, 38, M.nhan, P(M, { a: 'left', r: 400 })); chu(c, `${o.nam}  ·  ${amThang(o, ds)}`, 960, 514, 15, M.phu, { a: 'right' }); o4(c, M.chu, 40, 528, 920, 1.4); bangHang(c, M, o, ds, 40, 536, 920, 134); leO(c, M, o, ds, 40, 670, o.ten.trim() ? 640 : 920, 30, 12); kyTen(c, M, o, 960, 694, 250, 26, 'right') }, b(c, M, o) { anh(c, o.anh, 40, 40, 920, 424, 0); lg(c, o, 58, 58); NGANG(c, M, o, 474) } },
    mo: { t(c, M, o, ds) { anh(c, o.anh, 0, 0, 570, H, 0, 90); moDan(c, M, 400, 0, 570, 0, [400, 0, 171, H]); M.hh?.(c, 962, 56); cotPhai(c, M, o, ds, 586, 376); lg(c, o, 22, 22) }, b(c, M, o) { anh(c, o.anh, 0, 0, 624, H, 0, 90); moDan(c, M, 450, 0, 624, 0, [450, 0, 175, H]); M.hh?.(c, 958, 60); khoiBia(c, M, o, 636, 70, 324, 540, 'right'); lg(c, o, 22, 22); cuoi(c, M, o, 960, 674, 'right') } },
    cheo: { t(c, M, o, ds) { o4(c, M.nhan2, 0, 0, 0, 0); c.fillStyle = M.nhan; da(c, [[0, 0], [590, 0], [470, H], [0, H]]); c.fill(); c.fillStyle = M.nhan2; da(c, [[0, 0], [578, 0], [458, H], [0, H]]); c.fill(); c.save(); da(c, [[0, 0], [566, 0], [446, H], [0, H]]); c.clip(); anh(c, o.anh, 0, 0, 566, H, 0, 60); c.restore(); M.hh?.(c, 962, 56); cotPhai(c, M, o, ds, 602, 362); lg(c, o, 22, 22) }, b(c, M, o) { c.fillStyle = M.nhan; da(c, [[0, 0], [664, 0], [514, H], [0, H]]); c.fill(); c.fillStyle = M.nhan2; da(c, [[0, 0], [650, 0], [500, H], [0, H]]); c.fill(); c.save(); da(c, [[0, 0], [636, 0], [486, H], [0, H]]); c.clip(); anh(c, o.anh, 0, 0, 636, H, 0, 70); c.restore(); M.hh?.(c, 958, 60); khoiBia(c, M, o, 650, 70, 310, 540, 'right'); lg(c, o, 22, 22); cuoi(c, M, o, 960, 674, 'right') } },
    tapchi: { t(c, M, o, ds) { chu(c, hoa(M, `Tháng ${TM[o.thang]}`), 40, 124, 112, M.nhan, P(M, { a: 'left', r: 760 })); chu(c, String(o.nam), 960, 74, 34, M.chu, P(M, { a: 'right' })); cachChu(c, Lich.canChi(ds.at(-1).am[2]).toUpperCase(), 960, 100, 12, M.phu, 'right', .3); o4(c, M.chu, 40, 150, 920, 2); anh(c, o.anh, 40, 168, 480, 499, 0); chu(c, amThang(o, ds), 552, 186, 15.5, M.phu, { a: 'left', r: 408 }); bang(c, M, o, ds, 552, 200, 408, 430, 66); kyTen(c, M, o, 552, 668, 220, 30); cuoi(c, M, o, 960, 667, 'right', 176); lg(c, o, 54, 182, 24) }, b(c, M, o) { chu(c, String(o.nam), 34, 206 - 150 * M.x, 250, M.nhan, P(M, { a: 'left', r: 640 })); cachChu(c, 'LỊCH', 960, 64, 18, M.chu, 'right', .6, 800); cachChu(c, `XUÂN ${Lich.canChi(o.nam).toUpperCase()}`, 960, 92, 13, M.phu, 'right', .3); o4(c, M.chu, 40, 234, 920, 2); anh(c, o.anh, 40, 252, 560, 415, 0); khoiBia(c, M, o, 636, 252, 324, 390, 'left', false); cuoi(c, M, o, 636, 666, 'left'); lg(c, o, 54, 266) } },
    solon: { t(c, M, o, ds) { anh(c, o.anh, 330, 0, 670, 408, 0); lg(c, o, 952 - 84, 20, 24); chu(c, so2(M, o.thang), 30, 372 - 390 * M.x, 390, M.nhan, P(M, { a: 'left', r: 282 })); chu(c, hoa(M, `Tháng ${TM[o.thang]}`), 40, 452, 38, M.chu, P(M, { a: 'left', r: 330 })); chu(c, amThang(o, ds), 40, 480, 14.5, M.phu, { a: 'left', r: 320 }); o4(c, M.nhan, 40, 496, 48, 3); leO(c, M, o, ds, 40, 510, 320, 112, 14.5); kyTen(c, M, o, 40, 678, 320, 34); bang(c, M, o, ds, 410, 424, 550, 266, 0) }, b(c, M, o) { anh(c, o.anh, 380, 0, 620, H, 0); const n = String(o.nam); for (const [i, t] of [n.slice(0, 2), n.slice(2)].entries()) chu(c, t, 32, 236 - 120 * M.x + i * 222, 262 - 160 * M.x, M.nhan, P(M, { a: 'left', r: 380 })); ten(c, o.tua ?? 'Chúc mừng năm mới', o.font, 40, 520, 320, 40, M.chu, 'left'); goi(c, o, 40, 546, 320, 15.5, M.phu, 2); kyTen(c, M, o, 40, 646, 320, 38); cuoi(c, M, o, 40, 684, 'left'); lg(c, o, 890, 20, 26) } },
    trien: { t(c, M, o, ds) { c.strokeStyle = M.ke; c.lineWidth = 1; c.strokeRect(36, 36, 500, 635); anh(c, o.anh, 52, 52, 468, 603, 0); M.hh?.(c, 962, 56); T.nho(c, M, o, ds, 576, 150, 384, 70, 'center'); bang(c, M, o, ds, 576, 196, 384, 430, 70); kyTen(c, M, o, 768, 668, 380, 30, 'center'); lg(c, o, 66, 66, 24) }, b(c, M, o) { c.strokeStyle = M.ke; c.lineWidth = 1; c.strokeRect(36, 36, 560, 635); anh(c, o.anh, 52, 52, 528, 603, 0); M.hh?.(c, 962, 56); khoiBia(c, M, o, 630, 70, 330, 540, 'center'); cuoi(c, M, o, 795, 668, 'center'); lg(c, o, 66, 66, 24) } },
    polaroid: { t(c, M, o, ds) { theAnh(c, M, o, 272, 344, 424, 470); T.so(c, M, o, ds, 560, 128, 400, 96); bang(c, M, o, ds, 560, 172, 400, 466, 74); cuoi(c, M, o, 960, 676, 'right') }, b(c, M, o) { theAnh(c, M, o, 312, 346, 500, 470); khoiBia(c, M, { ...o, ten: '' }, 630, 70, 330, 540, 'center'); cuoi(c, M, o, 795, 672, 'center') } },
    phim: { t(c, M, o, ds) { phim(c, M, o, 0, 372); T.nho(c, M, o, ds, 44, 528, 250, 112); leO(c, M, o, ds, 44, 566, 264, 78, 14); bang(c, M, o, ds, 340, 388, 620, 300, 0); kyTen(c, M, o, 44, 684, 270, 28) }, b(c, M, o) { phim(c, M, o, 0, 456); NGANG(c, M, o, 474) } },
    cot: { t(c, M, o, ds) { o4(c, M.nhan, 0, 0, 132, H); at(c, 96, 668, -PI / 2, () => chu(c, hoa(M, `Tháng ${TM[o.thang]}`), 0, 0, 78, M.tn, P(M, { a: 'left', r: 480 }))); chu(c, so2(M, o.thang), 66, 100, 72, M.tn, P(M, { r: 108 })); anh(c, o.anh, 132, 0, 420, H, 0); lg(c, o, 150, 20, 26); chu(c, String(o.nam), 592, 92, 54, M.nhan, P(M, { a: 'left' })); chu(c, amThang(o, ds), 592, 120, 15, M.phu, { a: 'left', r: 368 }); M.hh?.(c, 962, 56); bang(c, M, o, ds, 592, 142, 370, 488, 76); kyTen(c, M, o, 592, 674, 180, 32); cuoi(c, M, o, 962, 673, 'right', 172) }, b(c, M, o) { o4(c, M.nhan, 0, 0, 170, H); at(c, 140, 676, -PI / 2, () => chu(c, String(o.nam), 0, 0, 150, M.tn, P(M, { a: 'left', r: 640 }))); anh(c, o.anh, 170, 0, 450, H, 0); lg(c, o, 188, 20, 26); M.hh?.(c, 960, 60); khoiBia(c, M, o, 654, 70, 306, 540, 'left', false); cuoi(c, M, o, 654, 674, 'left') } },
    khoi: { t(c, M, o, ds) { anh(c, o.anh, 0, 0, 530, 452, 0); o4(c, M.nhan, 0, 452, 265, 255); o4(c, M.nhan2, 265, 452, 265, 255); chu(c, so2(M, o.thang), 132, 654, 200, M.tn, P(M, { r: 220 })); chu(c, 'Tháng', 289, 506, 22, M.tn2, P(M, { a: 'left' })); chu(c, hoa(M, TM[o.thang]), 289, 546, 40, M.tn2, P(M, { a: 'left', r: 220 })); chu(c, amThang(o, ds), 289, 576, 13.5, M.tn2, { a: 'left', r: 224 }); kyTen(c, M, o, 289, 676, 224, 32, 'left', M.tn2); chu(c, String(o.nam), 960, 78, 46, M.nhan, P(M, { a: 'right' })); cuoi(c, M, o, 574, 74, 'left'); bang(c, M, o, ds, 570, 104, 390, 570, 90); lg(c, o, 20, 20, 26) }, b(c, M, o) { anh(c, o.anh, 0, 0, 590, 452, 0); o4(c, M.nhan, 0, 452, 295, 255); o4(c, M.nhan2, 295, 452, 295, 255); const n = String(o.nam); chu(c, n.slice(0, 2), 147, 654, 210, M.tn, P(M, { r: 250 })); chu(c, n.slice(2), 442, 654, 210, M.tn2, P(M, { r: 250 })); khoiBia(c, M, o, 632, 70, 326, 540, 'left', false); cuoi(c, M, o, 632, 674, 'left'); lg(c, o, 20, 20, 26) } },
    ghep: { t(c, M, o, ds) { const g = 12, p = 24; anh(c, o.anh, p, p, 548, 446, 0); lg(c, o, p + 14, p + 14, 26); o4(c, M.nhan, p, 482, 190, 201); chu(c, so2(M, o.thang), p + 95, 634, 150, M.tn, P(M, { r: 160 })); o4(c, M.nhan2, p + 190 + g, 482, 346, 201); const x = p + 190 + g + 18; chu(c, hoa(M, `Tháng ${TM[o.thang]}`), x, 522, 27, M.tn2, P(M, { a: 'left', r: 310 })); chu(c, amThang(o, ds), x, 545, 13.5, M.tn2, { a: 'left', r: 310 }); const l = dsLe(M, o, ds).map(t => [t[0], M.tn2, t[2]]); if (l.length) khoi(c, l, x, 555, 312, 74, 13, 8, 1.36); kyTen(c, M, o, x, 670, 310, 30, 'left', M.tn2); o4(c, M.the, 584, p, 392, 659); chu(c, String(o.nam), 780, 82, 46, M.nhan, P(M)); bang(c, M, o, ds, 600, 104, 360, 562, 0) }, b(c, M, o) { anh(c, o.anh, 24, 24, 600, 446, 0); lg(c, o, 38, 38, 26); const n = String(o.nam); for (let i = 0; i < 4; i++) { o4(c, i % 2 ? M.nhan2 : M.nhan, 24 + i * 153, 482, 141, 201); chu(c, n[i], 94.5 + i * 153, 642, 164, i % 2 ? M.tn2 : M.tn, P(M, { r: 120 })) } o4(c, M.the, 636, 24, 340, 659); khoiBia(c, M, o, 660, 50, 292, 580, 'center', false); cuoi(c, M, o, 806, 662, 'center') } },
    ghi: { t(c, M, o, ds) { anh(c, o.anh, 0, 0, 336, H, 0); lg(c, o, 18, 18, 24); chu(c, so2(M, o.thang), 366, 92, 78, M.nhan, P(M, { a: 'left' })); const n = 366 + c.measureText(so2(M, o.thang)).width + 16; chu(c, hoa(M, `Tháng ${TM[o.thang]}, ${o.nam}`), n, 62, 26, M.chu, P(M, { a: 'left', r: 330 })); chu(c, amThang(o, ds), n, 88, 14.5, M.phu, { a: 'left', r: 330 }); kyTen(c, M, o, 970, 78, 200, 32, 'right'); bangGhi(c, M, o, ds, 366, 108, 604, 566); cuoi(c, M, o, 970, 694, 'right') }, b(c, M, o) { anh(c, o.anh, 0, 0, 600, H, 0); lg(c, o, 18, 18, 26); o4(c, M.nhan, 600, 0, 8, H); khoiBia(c, M, o, 644, 70, 316, 540); cuoi(c, M, o, 644, 674, 'left') } },
  };
  function theAnh(c, M, o, x, y, w, h) { at(c, x, y, -.045, () => { c.save(); c.shadowColor = '#00000038'; c.shadowBlur = 22 * c._k; c.shadowOffsetY = 7 * c._k; o4(c, '#fff', -w / 2 - 18, -h / 2 - 50, w + 36, h + 100); c.restore(); anh(c, o.anh, -w / 2, -h / 2 - 32, w, h, 0); ten(c, o.ten || `Xuân ${o.nam}`, o.font, 0, h / 2 + 24, w - 10, 40, '#3a3033'); if (o.logo) logo(c, -w / 2 + 12, -h / 2 - 20, 24); bangKeo(c, -w / 2 + 6, -h / 2 - 44, -.7, M.nhan2); bangKeo(c, w / 2 - 6, -h / 2 - 44, .7, M.nhan2) }) }
  function phim(c, M, o, y, h) { // cuộn phim: ảnh chính ở giữa, hai bên là phần còn lại của ảnh
    o4(c, '#141314', 0, y, W, h); for (let x = 14; x < W; x += 34) { c.fillStyle = M.nen; box(c, x, y + 11, 17, 12, 2); c.fill(); box(c, x, y + h - 23, 17, 12, 2); c.fill() } const Y = y + 34, hh = h - 68, w = 560; for (const [x, k] of [[-10, -.8], [796, .8]]) { if (o.anh) anh(c, { ...o.anh, mat: null, keo: [k, o.anh.keo?.[1] ?? .3] }, x, Y, 214, hh, 0); o4(c, '#14131466', x, Y, 214, hh) } anh(c, o.anh, 220, Y, w, hh, 0); lg(c, o, 232, Y + 12, 24) }

  /* lịch cả năm trên một tờ đứng */
  function nam(c, M, o) {
    const W = 707, H = 1000, k = M.kieu, trong = ['trien', 'polaroid', 'tapchi', 'hang', 'ghep'].includes(k), lat = k === 'tapchi', yA = lat ? 150 : trong ? 36 : 0, hA = lat ? 300 : trong ? 372 : 408, x = trong ? 36 : 0, w = W - 2 * x; let X = 36, Y = yA + hA;
    if (k === 'cheo') { c.fillStyle = M.nhan; da(c, [[0, 0], [W, 0], [W, 372], [0, 420]]); c.fill(); c.save(); da(c, [[0, 0], [W, 0], [W, 362], [0, 410]]); c.clip(); anh(c, o.anh, 0, 0, W, 410, 0); c.restore() }
    else if (k === 'phim') { o4(c, '#141314', 0, 0, W, 408); for (let i = 12; i < W; i += 32) { c.fillStyle = M.nen; box(c, i, 10, 16, 11, 2); c.fill(); box(c, i, 387, 16, 11, 2); c.fill() } anh(c, o.anh, 0, 31, W, 346, 0) }
    else { anh(c, o.anh, x, yA, w, hA, 0); if (k === 'mo') moDan(c, M, 0, 260, 0, 408, [0, 260, W, 149]) }
    if (k === 'khoi' || k === 'ghep' || k === 'cot') { o4(c, M.nhan, x, Y - 60, 210, 118); chu(c, String(o.nam), x + 105, Y + 30, 80, M.tn, P(M, { r: 184 })); X = x + 230 } else if (lat) { chu(c, String(o.nam), 36, 128 - 90 * M.x, 128, M.nhan, P(M, { a: 'left', r: 420 })); o4(c, M.chu, 36, 140, w, 1.6); X = 36 } else { chu(c, String(o.nam), 36, Y + 66 - 60 * M.x, 72, M.nhan, P(M, { a: 'left', r: 220 })); X = 36 + c.measureText(String(o.nam)).width + 16 }
    if (lat) { cachChu(c, `XUÂN ${Lich.canChi(o.nam).toUpperCase()}`, W - 36, 90, 13, M.chu, 'right', .3); if (o.chan) chu(c, o.chan, W - 36, 116, 12, M.phu, { a: 'right', r: 230 }); kyTen(c, M, o, W / 2, Y + 50, 420, 42, 'center') } else { cachChu(c, `XUÂN ${Lich.canChi(o.nam).toUpperCase()}`, X, Y + 32, 12.5, M.chu, 'left', .22); if (o.chan) chu(c, o.chan, X, Y + 54, 11.5, M.phu, { a: 'left', r: 190 }); kyTen(c, M, o, W - 36, Y + 54, Math.max(90, W - 36 - X - 206), 40, 'right') }
    lg(c, o, x + 16, yA + (k === 'phim' ? 44 : 16), 24); const y0 = Y + 84, cw = (W - 72 - 40) / 3, ch = (H - y0 - 52) / 4, l = [];
    for (let m = 1; m <= 12; m++) { const ds = Lich.thang(m, o.nam, o.rieng), x = 36 + (m - 1) % 3 * (cw + 20), y = y0 + ((m - 1) / 3 | 0) * ch, s = cw / 7, hh = Math.min(13, (ch - 34) / 6); chu(c, hoa(M, `Tháng ${m}`), x, y + 11, 13.5, M.nhan, P(M, { a: 'left' })); o4(c, M.ke, x, y + 16, cw, .8); ['2', '3', '4', '5', '6', '7', 'C'].forEach((t, i) => chu(c, t, x + s * (i + .5), y + 25.5, 8, i === 6 ? M.do : M.phu, { w: 800 }));
      for (const q of ds) { const i = ds[0].thu + q.d - 1, X = x + s * (i % 7 + .5), Y = y + 37 + (i / 7 | 0) * hh, r = q.rieng.length; if (r) at(c, X, Y - 3.6, 0, () => { c.scale(7.6, 7.6); Ve.O.tim(c, M.toi ? '#e23d68' : '#ffb1c3') }); else if (q.nghi) o4(c, M.do, X - s / 2 + 3, Y - 9.6, s - 6, 12); chu(c, String(q.d), X, Y, 10.4, !r && q.nghi ? M.dn : q.thu === 6 ? M.do : M.chu, { w: q.nghi ? 800 : 600 }); if (r) l.unshift([`♥ ${q.d}/${m} ${q.rieng.join(', ')}`, M.rieng, 800]); if (q.nghi || q.le.some(t => /Trung thu|Giêng|Vu Lan/.test(t))) l.push([`${q.d}/${m} ${q.le.join(', ')}`, q.nghi ? M.do : M.phu, q.nghi ? 700 : 600]) } }
    khoi(c, l, 36, H - 50, W - 72, 40, 10.5, 7, 1.26, 1);
  }

  /* ---- các mẫu ---- */
  const BV = ['Be Vietnam Pro', 800], PF = ['Playfair Display', 800], CG = ['Cormorant Garamond', 600], MO = ['Montserrat', 800], MM = ['Montserrat', 300], AN = ['Anton', 400], OS = ['Oswald', 600], JO = ['Josefin Sans', 600], UN = ['Unbounded', 700], LO = ['Lora', 700], BA = ['Baloo 2', 700], MA = ['Mali', 700], GR = ['Grandstander', 700], PA = ['Patrick Hand', 400], AL = ['Alfa Slab One', 400], BE = ['Bevan', 400], CB = ['Chonburi', 400], OL = ['Old Standard TT', 700], PR = ['Prata', 400], YE = ['Yeseva One', 400], DE = ['Dela Gothic One', 400], LE = ['Lemonada', 700];
  /* nền giấy có sớ, hai đường chỉ quanh trang */
  const giay = (ma, k) => (c, w, h) => { Bloc.giay(c, ma, 0, 0, w, h); if (k) { c.strokeStyle = k; c.lineWidth = 1.6; c.strokeRect(12, 12, w - 24, h - 24) } };
  const canh = (n, s) => (c, x, y, trai) => { branch(c, trai ? -10 : x + 48, -8, trai ? PI - 2.5 : 2.5, 118, n, s) }, hh = (n, s, ...k) => (c, x, y, trai) => ht(c, n, x + (trai ? s : -s) * .8, y, s, 0, ...k), long = (c, x, y) => lantern(c, x - 16, y - 4, 40, .8);
  const mua = ['#c8243f', '#c65a0d', '#3f7d2e', '#b42a5c', '#c2331c', '#0f6f96', '#147060', '#5d3da0', '#a34f0c', '#a1430f', '#7d3b22', '#a3202c'];
  /* [id, tên, kiểu, nền, chữ, phụ, nhấn, nhấn 2, phông, thêm] */
  const DS = {
    'Hiện đại': [
      ['hd1', 'Đỏ đen', 'solon', '#ffffff', '#141414', '#6c6c70', '#e0202a', '#141414', AN, { hoa: 1, le: 'gach' }],
      ['hd2', 'Khối màu', 'khoi', '#fbf7ee', '#1c1c22', '#6d6a66', '#e4442f', '#1f3a5f', MO, { hai: 1 }],
      ['hd3', 'Vạt chéo', 'cheo', '#ffffff', '#12263a', '#61707f', '#0a6cc4', '#ffc62b', OS, { hoa: 1 }],
      ['hd4', 'Cột cam', 'cot', '#ffffff', '#201a17', '#746a64', '#f0641e', '#ffd9b8', OS, { hoa: 1, luoi: 'vach' }],
      ['hd5', 'Ghép ô', 'ghep', '#e9eaee', '#17181c', '#676a73', '#17181c', '#ff5a3c', UN, { the: '#ffffff', tn2: '#ffffff', hai: 1 }],
      ['hd6', 'Đêm điện ảnh', 'mo', '#101216', '#f4f4f6', '#a3a8b3', '#ffc34d', '#ff6b4a', BV, { hai: 1 }],
      ['hd7', 'Cuộn phim', 'phim', '#f5f1e8', '#1b1a19', '#726c63', '#d3301f', '#f2b632', AN, { hoa: 1 }],
      ['hd8', 'Tím điện', 'khoi', '#ffffff', '#1a1433', '#6b6585', '#4b2bd6', '#c9f24b', UN, { tn2: '#1a1433', t7: '#4b2bd6' }],
    ],
    'Tối giản': [
      ['tg1', 'Trắng', 'doi', '#ffffff', '#1b1b1d', '#7b7b81', '#1b1b1d', '#cf1f1f', MM, { hai: 1, le: 'gach' }],
      ['tg2', 'Triển lãm', 'trien', '#faf9f6', '#2a2927', '#85817a', '#2a2927', '#b89b6a', CG, { le: 'chu' }],
      ['tg3', 'Hàng ngang', 'hang', '#ffffff', '#18181a', '#77777d', '#18181a', '#cf1f1f', BV, { le: 'chu' }],
      ['tg4', 'Xám khói', 'doip', '#eceded', '#2b2e31', '#767b80', '#3f464c', '#aab0b5', JO, { hoa: 1, le: 'gach' }],
      ['tg5', 'Đen tuyền', 'doi', '#0f0f10', '#f5f5f5', '#98989d', '#ffffff', '#ff5147', MM, { hai: 1, le: 'gach' }],
      ['tg6', 'Kem sữa', 'tren', '#f6efe4', '#3b3029', '#8a7a6c', '#8d5b3c', '#d8b893', CG, { le: 'gach' }],
      ['tg7', 'Kẻ mảnh', 'trien', '#ffffff', '#23303d', '#788592', '#23303d', '#8fa6ba', JO, { luoi: 'vach', le: 'gach' }],
      ['tg8', 'Ảnh lớn', 'duoi', '#ffffff', '#202124', '#7a7c82', '#202124', '#cf1f1f', MO, { hai: 1, le: 'gach' }],
    ],
    'Tạp chí': [
      ['tc1', 'Bìa báo', 'tapchi', '#ffffff', '#111113', '#6e6e74', '#d81f2a', '#111113', PF, {}],
      ['tc2', 'Thời trang', 'tapchi', '#f3e9e2', '#2c2120', '#8a7672', '#2c2120', '#b5485a', CG, { hoa: 1, le: 'gach' }],
      ['tc3', 'Poster', 'tapchi', '#ffd21f', '#141414', '#5a4d14', '#141414', '#e0202a', AN, { hoa: 1, do: '#c30f1c' }],
      ['tc4', 'Đô thị', 'solon', '#e8ebee', '#14212e', '#5f6d7a', '#e2541b', '#14212e', OS, { hoa: 1, hai: 1 }],
      ['tc5', 'Retro cam', 'cheo', '#fbecd0', '#3b2416', '#8a6a4f', '#d9491e', '#1f7a78', AN, { hoa: 1 }],
      ['tc6', 'Đêm nhung', 'tapchi', '#1c1218', '#f7e9e4', '#b59ca2', '#e9b872', '#b23a55', PF, {}],
    ],
    'Tết 2027': [
      ['te1', 'Đỏ hiện đại', 'doi', '#b9141c', '#fff3d6', '#f3c3a0', '#ffd257', '#ffd257', PF, { do: '#ffd257', dn: '#a50f17', t7: '#ffffff', hh: canh('mai', 12), ve: c => Ve.N.may(c, W, H, 8, '#ffcf5a1c') }],
      ['te2', 'Mai trắng', 'doip', '#fffdf7', '#4a2a12', '#93744f', '#c4161c', '#f3b52a', PF, { hh: canh('mai', 5) }],
      ['te3', 'Đào phai', 'mo', '#fff0f2', '#5b1a2c', '#a06a7a', '#cf2650', '#f0a3b8', PF, { hh: canh('dao', 21) }],
      ['te4', 'Vàng son', 'khoi', '#fff8e6', '#4a1210', '#94694a', '#b9141c', '#f3b52a', PF, { tn: '#ffe2a0', tn2: '#7a0d14' }],
      ['te5', 'Xuân Đinh Mùi', 'solon', '#ffc629', '#5b1d0c', '#8a5215', '#c4161c', '#ffffff', BA, { ve: c => Ve.N.song(c, W, H, 9, '#ffffff42') }],
      ['te6', 'Đèn lồng', 'cot', '#fff9ef', '#4a1512', '#96715c', '#c4161c', '#f3b52a', PF, { tn: '#ffe2a0', hh: long }],
      ['te7', 'Đêm giao thừa', 'mo', '#16102e', '#fff2d9', '#b5a8cf', '#ffc94f', '#ff5d6c', PF, { hh: hh('fw', 34) }],
      ['te8', 'Bánh chưng xanh', 'cheo', '#fbf8ea', '#22402a', '#6f8468', '#2f7a3c', '#c4161c', LO, {}],
      ['te9', 'Lộc đỏ', 'ghep', '#a50f17', '#4a1210', '#94694a', '#7d0a12', '#ffcf5a', PF, { the: '#fff8e6', tn: '#ffdf94', tn2: '#7a0d14', toi: false, do: '#d3131b', dn: '#ffffff', rieng: '#c01440' }],
    ],
    'Gia đình & bé': [
      ['gd1', 'Ảnh dán tường', 'polaroid', '#e9f3ec', '#26463a', '#6c8a7c', '#2f8f6b', '#ffd166', PA, { fs: BA }],
      ['gd2', 'Kẹo ngọt', 'polaroid', '#ffe6ee', '#6b2440', '#ad728a', '#ee4f82', '#8fd3f4', BA, { fs: BA, ve: c => cham(c, W, H, '#ffffffb0', 52, 5) }],
      ['gd3', 'Trời xanh', 'tren', '#e2f3ff', '#1d4766', '#688ba4', '#1c86d1', '#ffc94a', BA, { fs: BA }],
      ['gd4', 'Cầu vồng', 'ghep', '#fff4d9', '#4a3350', '#8c7690', '#ff6b6b', '#3dbfb0', GR, { fs: BA, the: '#ffffff' }],
      ['gd5', 'Nhà mình', 'trien', '#f7f0e6', '#4b382b', '#957d6b', '#b5562f', '#e3c08f', LO, { hh: hh('tim', 13, '#d8683f') }],
      ['gd6', 'Dê con', 'doi', '#fff3cc', '#5b3a12', '#987647', '#ef7d1a', '#ffffff', MA, { fs: BA, hh: (c, x, y, t) => goat(c, x - 32, y - 2, 34) }],
      ['gd7', 'Thư viện ảnh', 'phim', '#ffffff', '#2d2438', '#7f758c', '#7a4bd0', '#ffc94a', GR, { fs: BA }],
    ],
    'Tình yêu': [
      ['ty1', 'Hồng khói', 'mo', '#f8e4e4', '#5a2532', '#a17580', '#b83250', '#e9a5b2', CG, { hh: hh('tim', 14, '#b83250') }],
      ['ty2', 'Đỏ rượu', 'doip', '#5a0f20', '#ffeef0', '#dba4ae', '#ffb4c0', '#ffb4c0', PF, { hh: hh('hong', 26) }],
      ['ty3', 'Thư tình', 'polaroid', '#f4e6da', '#53302a', '#9a776d', '#c22f45', '#e8a7a0', ['Dancing Script', 700], {}],
      ['ty4', 'Ngày cưới', 'trien', '#fffdfb', '#4d4038', '#97877b', '#a98548', '#dcc79d', CG, { le: 'gach', hh: hh('nhan', 22) }],
      ['ty5', 'Son môi', 'solon', '#fff1f3', '#3c1020', '#96667a', '#e0174b', '#3c1020', PF, {}],
    ],
    'Thiên nhiên': [
      ['tn1', 'Rừng thông', 'doi', '#1f3d33', '#f1f5ea', '#a9c2b2', '#e8c46a', '#e8c46a', LO, {}],
      ['tn2', 'Biển xanh', 'duoi', '#e3f4f6', '#0f4354', '#5b8896', '#0b8aa5', '#ffb35c', MO, {}],
      ['tn3', 'Lá non', 'doip', '#eef4e4', '#2c4322', '#75896a', '#4f8a2f', '#d3e4bd', JO, { hoa: 1, hh: hh('truc', 26) }],
      ['tn4', 'Đất nung', 'tren', '#f3dfd0', '#4d2718', '#95705d', '#b8492a', '#2f5d57', PF, {}],
      ['tn5', 'Mười hai sắc', 'cot', '#ffffff', '#2a2a30', '#777780', '#c8243f', '#ffffff', MO, { mua: 1 }],
    ],
    'Lịch xưa': [
      ['lx1', 'Giấy bổi 1990', 'doi', '#eddfc0', '#2f2416', '#7a6444', '#b3221c', '#2f2416', AL, { fs: OL, ve: giay('do') }],
      ['lx2', 'Bìa đỏ 1992', 'khoi', '#f6ead0', '#33211a', '#806650', '#b01e22', '#e3b23c', AL, { fs: AL, ve: giay('co') }],
      ['lx3', 'Ảnh treo phòng khách', 'trien', '#f3e7cb', '#3a2a1a', '#84694a', '#7d1f1a', '#c79a55', OL, { fs: OL, ve: giay('co'), le: 'gach' }],
      ['lx4', 'Phim nhựa cũ', 'phim', '#eadfc6', '#2a241c', '#766a55', '#a8441f', '#c98a2b', DE, { ve: giay('do') }],
      ['lx5', 'Báo xuân 1992', 'tapchi', '#efe4c8', '#1f1a14', '#6d604a', '#b3221c', '#1f1a14', BE, { fs: OL, hoa: 1, ve: giay('do') }],
      ['lx6', 'Album dán tay', 'polaroid', '#d9c39a', '#3a2814', '#7a5f3a', '#8a3a1a', '#efe0ba', PR, { fs: OL, ve: giay('cod') }],
      ['lx7', 'Áp phích cũ', 'solon', '#f2dfb4', '#24303a', '#7b6a4c', '#c0391f', '#24303a', BE, { fs: AL, hoa: 1, ve: giay('hoe') }],
      ['lx8', 'Lịch tường xanh', 'cot', '#f1ecd6', '#1d3a36', '#6b7a68', '#1f5b50', '#d9b04a', AL, { fs: OL, tn: '#f7e7b4', ve: giay('mong') }],
    ],
    'Cổ điển': [
      ['cd1', 'Xanh rêu chỉ vàng', 'doi', '#24382e', '#f4ecd6', '#b9bda0', '#d8b465', '#d8b465', PR, { fs: PR, do: '#ff9a80', ve: c => { o4(c, '#d8b465', 520, 24, 1.2, H - 48); c.strokeStyle = '#d8b46566'; c.lineWidth = 1.2; c.strokeRect(520, 24, W - 544, H - 48) } }],
      ['cd2', 'Rượu vang', 'mo', '#3f1019', '#fbeadb', '#cda292', '#e8bd77', '#e8bd77', YE, { fs: PR }],
      ['cd3', 'Kem vàng đồng', 'trien', '#fbf6ea', '#3c3021', '#8c7a5c', '#9a7434', '#d9c08a', OL, { fs: OL, le: 'gach', ve: c => { c.strokeStyle = '#c9a862'; c.lineWidth = 1.4; c.strokeRect(16, 16, W - 32, H - 32); c.strokeRect(22, 22, W - 44, H - 44) } }],
      ['cd4', 'Sứ thanh hoa', 'tren', '#f7f9fb', '#17305c', '#6b7c9b', '#1f4a94', '#a9bfe0', PR, { fs: PR, ve: c => Ve.N.song(c, W, H, 9, '#1f4a9414') }],
      ['cd5', 'Đen chỉ vàng', 'doip', '#131110', '#f3ead7', '#a89d88', '#d4ab56', '#d4ab56', CG, { le: 'gach', do: '#ff8f7a' }],
      ['cd6', 'Hồng đất', 'cheo', '#f8ece6', '#4d2a24', '#957066', '#a2503f', '#e2b7a3', YE, { fs: PR }],
      ['cd7', 'Thư viện gỗ', 'ghep', '#4a2f1d', '#3b2413', '#8b6a4b', '#8a4b1f', '#d3a45c', OL, { fs: OL, the: '#f8eed8', toi: false, do: '#b3221c', dn: '#ffffff', rieng: '#a01840', tn2: '#3b2413', ve: giay('god') }],
      ['cd8', 'Lụa ngà', 'duoi', '#f6f0e2', '#33302a', '#857c6b', '#6d5a3a', '#cbb88f', CG, { le: 'gach' }],
    ],
    'Màu xưa': [
      ['mx1', 'Cam cháy', 'cheo', '#fbe9cf', '#43210f', '#93684a', '#c9501c', '#2f6f6a', LE, { fs: BA }],
      ['mx2', 'Xanh cổ vịt', 'khoi', '#f4ecd8', '#123c40', '#66807d', '#17616a', '#e08a3c', DE, { fs: OS }],
      ['mx3', 'Vàng mù tạt', 'solon', '#f0c75a', '#3a2510', '#7d5c26', '#8a2f16', '#3a2510', BE, { fs: OS, hoa: 1 }],
      ['mx4', 'Hồng gạch', 'doi', '#f3cfc0', '#4a1f1a', '#96645a', '#a83a2c', '#f5e6d2', CB, { fs: LO }],
      ['mx5', 'Xanh bạc hà', 'polaroid', '#cfe3d3', '#21443a', '#658578', '#3a7a62', '#f0b95e', LE, { fs: BA }],
      ['mx6', 'Nâu cà phê', 'doip', '#e9dac6', '#3a2619', '#89705a', '#7a4524', '#d9a566', YE, { fs: LO, ve: giay('kem') }],
      ['mx7', 'Tím hoài niệm', 'mo', '#ece2ee', '#3d2848', '#83708e', '#74417f', '#e2a24d', CB, { fs: LO }],
      ['mx8', 'Bảng hiệu phố cũ', 'cot', '#fdf3dc', '#1f2f4a', '#6e7888', '#c0322b', '#f2c14b', CB, { fs: OS, tn: '#fbe3a4' }],
    ],
    'Công việc': [
      ['cv1', 'Sổ việc xanh', 'ghi', '#ffffff', '#12304a', '#6a7f90', '#0072c6', '#ffd400', BV, {}],
      ['cv2', 'Sổ việc đen', 'ghi', '#fafafa', '#19191b', '#77777d', '#19191b', '#ff5a3c', OS, { hoa: 1 }],
    ],
  };
  const toi = k => { const [r, g, b] = [1, 3, 5].map(i => parseInt(k.slice(i, i + 2), 16)); return r * .3 + g * .59 + b * .11 < 120 };
  const ds = Object.entries(DS).flatMap(([nhom, l]) => l.map(([id, t, kieu, nen, chu, phu, nhan, nhan2, f, x]) => { const T = toi(nen); return { id, ten: t, nhom, kieu, nen, chu, phu, nhan, nhan2, f, toi: T, ke: chu + '30', do: T ? '#ff7b70' : '#d3131b', dn: T ? '#1a0a0c' : '#ffffff', rieng: T ? '#ff9db4' : '#c01440', tn: toi(nhan) ? '#ffffff' : '#1a1414', tn2: toi(nhan2) ? '#ffffff' : '#1a1414', t7: '', luoi: '', the: nen, x: /Playfair|Cormorant/.test(f[0]) ? .2 : 0, ...x } }));
  Lich.MAU.forEach(m => m.nhom = 'Cổ truyền'); Lich.MAU.unshift(...ds); Lich.NHOM = [...Object.keys(DS), 'Cổ truyền'];
  Lich.veMoi = (c, M, o) => {
    const nam_ = o.loai === 'nam'; if (M.mua && o.loai === 'thang') M = { ...M, nhan: mua[o.thang - 1], tn: '#ffffff' };
    o4(c, M.nen, 0, 0, nam_ ? 707 : W, nam_ ? 1000 : H); if (M.id === 'te9' && nam_) M = { ...M, nen: '#fff8e6', chu: '#4a1210' }, o4(c, M.nen, 0, 0, 707, 1000); else if (!nam_) { c.save(); M.ve?.(c, W, H, o); c.restore() }
    if (nam_) nam(c, M, o); else if (o.loai === 'bia') KIEU[M.kieu].b(c, M, o); else KIEU[M.kieu].t(c, M, o, Lich.thang(o.thang, o.nam, o.rieng));
  };
}
