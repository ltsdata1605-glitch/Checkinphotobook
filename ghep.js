/* Ghép nhiều ảnh vào một khung, khuôn ảnh thẻ và xếp nhiều cỡ ảnh trên giấy.
   Bố cục ghép: mỗi chữ cái là một ô ảnh, dấu / là xuống hàng. Tọa độ bản ghép: cạnh ngắn = 1000. */
const Ghep = (() => {
  const BO = {
    2: ['A/B', 'AB', 'A/A/B', 'A/B/B', 'AAB'],
    3: ['AA/AA/BC', 'BC/AA/AA', 'A/B/C', 'AB/AC', 'AAB/AAC', 'ABC'],
    4: ['AB/CD', 'AAA/AAA/BCD', 'BCD/AAA/AAA', 'AA/BC/DD', 'AB/AC/AD', 'AAB/CDD', 'AAB/AAC/AAD'],
    5: ['AAABBB/CCDDEE', 'AA/AA/BC/DE', 'BC/AA/AA/DE', 'AAB/AAC/DEE', 'AB/AC/DE', 'AABBCC/DDDEEE', 'AAAA/AAAA/BCDE'],
    6: ['AB/CD/EF', 'ABC/DEF', 'AAB/AAC/DEF', 'DEF/AAB/AAC', 'AAB/CDD/EEF', 'AABB/CCCC/DDEE/FFFF'],
    7: ['AAABBB/CCCDDD/EEFFGG', 'AAA/BCD/EFG', 'BCD/AAA/EFG', 'AAB/AAC/DEE/FFG', 'AABBCC/DDDEEE/FFFGGG'],
    8: ['AB/CD/EF/GH', 'AABC/AADE/FFGH', 'AAABBB/CCDDEE/FFGGHH', 'ABC/DDE/FGH', 'AAB/AAC/DEF/GGH'],
    9: ['ABC/DEF/GHI', 'AAB/AAC/DEF/GHI', 'DEF/AAB/AAC/GHI', 'AAABBB/CCDDEE/FFGGHH/IIIIII', 'ABC/DEF/GGH/GGI'],
  };
  const KIEU = [['vien', 'Viền giấy'], ['lien', 'Tràn mép'], ['noi', 'Ảnh nổi'], ['dam', 'Nền đậm'], ['sat', 'Sát nhau']];
  const co = o => { const [, , , w, h] = Xuat.KHO[o.kho], d = 1000 * h / w; return o.ngang ? [d, 1000] : [1000, d] };
  function luoi(bo, ngang) { // bản ngang: đổi hàng thành cột
    let g = bo.split('/').map(r => [...r]); const n = Math.max(...g.map(r => r.length)); g = g.map(r => r.flatMap(k => Array(n / r.length).fill(k))); if (ngang) g = g[0].map((_, x) => g.map(r => r[x]));
    const m = {}; g.forEach((r, y) => r.forEach((k, x) => { const q = m[k] ||= [x, y, x, y]; q[0] = Math.min(q[0], x); q[1] = Math.min(q[1], y); q[2] = Math.max(q[2], x); q[3] = Math.max(q[3], y) }));
    return Object.keys(m).sort().map(k => { const [a, b, c, d] = m[k]; return [a / g[0].length, b / g.length, (c - a + 1) / g[0].length, (d - b + 1) / g.length] });
  }
  /* khung chữ và các ô ảnh */
  function khuon(o) {
    const [W, H] = co(o), ng = W > H, C = o.chu ? ng ? 226 : 316 : o.logo || o.cuoi ? 84 : 0, [m, g] = { vien: [44, 14], lien: [0, 8], noi: [48, 28], dam: [44, 14], sat: [0, 0] }[o.kieu], x = m, y = m, w = W - 2 * m, h = H - m - (C || m);
    return { W, H, ng, C, o: luoi(o.bo, ng).map(([a, b, c, d]) => ({ x: x + a * (w + g), y: y + b * (h + g), w: c * (w + g) - g, h: d * (h + g) - g })) };
  }
  /* ảnh phủ kín ô, tự đưa gương mặt vào giữa. a: {im, rot, mat, keo: [ngang, dọc, phóng]} */
  function anh(c, a, p) {
    if (!a?.im) { c.fillStyle = '#8882'; c.fillRect(p.x, p.y, p.w, p.h); return }
    const { im, rot = 0 } = a, q = rot % 2, iw = q ? im.height : im.width, ih = q ? im.width : im.height, k = Math.max(p.w / iw, p.h / ih) * (a.keo?.[2] || 1), sx = Math.max(0, iw * k - p.w) / 2, sy = Math.max(0, ih * k - p.h) / 2, kep = (v, m) => Math.min(m, Math.max(-m, v)); let px = 0, py = sy * .5;
    if (a.mat?.length) { const P = a.mat.flat().map(([u, v]) => { u -= .5; v -= .5; return rot === 0 ? [u, v] : rot === 1 ? [-v, u] : rot === 2 ? [-u, -v] : [v, -u] }), X = P.map(t => t[0]), Y = P.map(t => t[1]); px = kep(-(Math.min(...X) + Math.max(...X)) / 2 * iw * k, sx); py = kep(-(Math.min(...Y) + Math.max(...Y)) / 2 * ih * k - p.h * .04, sy) }
    if (a.keo) { px = a.keo[0] * sx; py = a.keo[1] * sy } a.lech = { sx, sy, px, py };
    c.save(); c.beginPath(); c.rect(p.x, p.y, p.w, p.h); c.clip(); c.translate(p.x + p.w / 2 + px, p.y + p.h / 2 + py); c.rotate(rot * Math.PI / 2); c.imageSmoothingQuality = 'high'; c.drawImage(im, -im.width * k / 2, -im.height * k / 2, im.width * k, im.height * k); c.restore();
  }
  const mauCua = o => { const L = Ve.CHUDE.find(l => l[0] === o.chude) || Ve.CHUDE[0], [giay, muc, nhan, nhe, dam] = L[6][o.mau % L[6].length], [f1, f2] = L[2][o.mau % L[2].length]; return { giay, muc, nhan, nhe, dam, f1, f2, kic: L[4][0], ht: L[5] } };
  /* o: {kho, ngang, bo, kieu, chude, mau, chu, tua, chuc, ten, cuoi, logo, font, anh: [], chon} */
  function ve(cv, o) {
    const c = cv.getContext('2d'), K = khuon(o), { W, H, ng, C } = K, z = Math.min(cv.width, cv.height) / 1000, M = mauCua(o), toi = o.kieu === 'dam', nen = toi ? M.dam : o.kieu === 'noi' ? M.nhe : M.giay, chu = toi ? '#ffffff' : M.muc, nhan = toi ? M.nhe : M.nhan;
    c.setTransform(1, 0, 0, 1, 0, 0); c.save(); c.scale(z, z); c.fillStyle = nen; c.fillRect(0, 0, W, H);
    K.o.forEach((p, i) => { if (o.kieu === 'noi') { c.save(); c.shadowColor = '#0000003d'; c.shadowBlur = 20 * z; c.shadowOffsetY = 6 * z; c.fillStyle = '#fff'; c.fillRect(p.x - 9, p.y - 9, p.w + 18, p.h + 18); c.restore() } anh(c, o.anh[i], p) });
    if (C) {
      const y0 = H - C, dong = (o.cuoi || '').split('\n').map(t => t.trim()).filter(Boolean).slice(0, 2), chan = (x, y, w, a) => { // logo và dòng của cửa hàng
        const h = o.logo ? 42 : 0, lw = h * 3.5, g = h && dong.length ? 16 : 0; let px = [23, 18.5]; const f = i => { c.font = `600 ${px[i]}px "Be Vietnam Pro",sans-serif` }, r = () => Math.max(0, ...dong.map((t, i) => (f(i), c.measureText(t).width))); let d = r(); if (d > w - lw - g) { const q = (w - lw - g) / d; px = px.map(v => v * q); d = r() }
        const X = a === 'center' ? x + (w - lw - g - d) / 2 : x; if (h) Lich.cong.logo(c, X, y - h / 2, h); c.fillStyle = chu; c.textAlign = 'left'; c.textBaseline = 'middle'; dong.forEach((t, i) => { f(i); c.globalAlpha = i ? .8 : 1; c.fillText(t, X + lw + g, dong.length < 2 ? y : y + (i ? 13 : -12)) }); c.globalAlpha = 1;
      };
      const F1 = o.font ? [o.font.n, o.font.w] : M.f1, tua = (x, y, w, px, a) => { let t = o.tua.trim(); if (!t) return 0; if (['Anton', 'Oswald'].includes(F1[0])) t = t.toUpperCase(); px *= { Anton: .86, Oswald: .92, Unbounded: .7, Montserrat: .84, 'Dela Gothic One': .72, Bungee: .72, 'Sigmar One': .74, 'Alfa Slab One': .84, Lemonada: .74 }[F1[0]] || 1; const f = p => { c.font = `${F1[1]} ${p}px "${F1[0]}","Charm","Be Vietnam Pro",sans-serif` }; f(px); let m = c.measureText(t).width; if (m > w) { px *= w / m; f(px); m = w } c.fillStyle = nhan; c.textAlign = a; c.textBaseline = 'alphabetic'; c.fillText(t, x, y); return m };
      const nho = (t, x, y, a) => { c.font = '600 21px "Be Vietnam Pro",sans-serif'; c.letterSpacing = '4px'; c.fillStyle = chu; c.globalAlpha = .82; c.textAlign = a; c.textBaseline = 'alphabetic'; let s = t.toUpperCase(); c.fillText(s, x + (a === 'center' ? 2 : 0), y, W - 120); c.globalAlpha = 1; c.letterSpacing = '0px' }, f2 = o.font || { n: M.f2[0], w: M.f2[1] };
      const ht = (n, x, y, r) => { c.save(); c.translate(x, y); c.scale(r, r); Ve.O[n](c); c.restore() };
      if (!o.chu) chan(50, H - (o.kieu === 'lien' || o.kieu === 'sat' ? 42 : 46), W - 100, 'center');
      else if (ng) { const g = W * .4; nho(o.ten || M.kic, 60, y0 + 52, 'left'); tua(60, y0 + 124, g - 100, 78, 'left'); c.fillStyle = nhan; c.fillRect(g, y0 + 34, 2.5, 100); Ve.chuVua(c, o.chuc, f2, { x: g + 40, y: y0 + 26, w: W - g - 190, h: 116, max: 38 }, chu, { a: 'left' }); ht(M.ht[0], W - 92, y0 + 84, 40); chan(60, H - 46, W - 120, 'left') }
      else { nho(o.ten || M.kic, W / 2, y0 + 46, 'center'); const m = tua(W / 2, y0 + 126, W - 300, 86, 'center'); if (m) { ht(M.ht[0], W / 2 - m / 2 - 62, y0 + 98, 34); ht(M.ht[1 % M.ht.length], W / 2 + m / 2 + 62, y0 + 98, 34) } Ve.chuVua(c, o.chuc, f2, { x: 70, y: y0 + 144, w: W - 140, h: 92, max: 36 }, chu, {}); chan(60, H - 44, W - 120, 'center') }
    }
    if (o.chon >= 0 && K.o[o.chon]) { const p = K.o[o.chon]; c.strokeStyle = '#0a84ff'; c.lineWidth = 9; c.strokeRect(p.x + 4.5, p.y + 4.5, p.w - 9, p.h - 9) }
    c.restore();
  }

  /* ---- ảnh thẻ: [mm ngang, mm dọc, đầu chiếm bao nhiêu chiều cao, ghi chú] ---- */
  const THE = { '2x3': [20, 30, .62, '2 × 3'], '3x4': [30, 40, .62, '3 × 4'], '4x6': [40, 60, .6, '4 × 6'], '35x45': [35, 45, .7, '3,5 × 4,5'], '5x5': [51, 51, .6, '5 × 5'] };
  /* đo đầu từ 68 điểm trên gương mặt: cằm, mắt, đỉnh đầu ước lượng; W, H là cỡ ảnh gốc */
  function dau(mat, W, H) {
    const P = mat.map(([x, y]) => [x * W, y * H]), tb = (a, b) => { const l = P.slice(a, b); return [l.reduce((s, p) => s + p[0], 0) / l.length, l.reduce((s, p) => s + p[1], 0) / l.length] }, t = tb(36, 42), p = tb(42, 48), goc = Math.atan2(p[1] - t[1], p[0] - t[0]), m = [(t[0] + p[0]) / 2, (t[1] + p[1]) / 2], ux = -Math.sin(goc), uy = Math.cos(goc), cao = ((P[8][0] - m[0]) * ux + (P[8][1] - m[1]) * uy) * 2.08;
    return { x: m[0], y: m[1], goc, cao };
  }
  /* đường đi từ ảnh gốc sang khuôn thẻ. s: {dx, dy, z, goc} chỉnh tay. Trả về [k, góc, điểm neo ảnh, điểm neo thẻ] theo mm */
  function canThe(id, D, W, H, s, rot, phu) { // phu: giữ nền cũ nên ảnh phải phủ kín khuôn
    const T = canThe0(id, D, W, H, s, rot); if (!phu) return T; const [w, h] = THE[id], kin = t => [[0, 0], [w, 0], [0, h], [w, h]].every(([x, y]) => { x -= t.X; y -= t.Y; const c = Math.cos(t.a), n = Math.sin(t.a), X = (x * c + y * n) / t.k + t.x, Y = (y * c - x * n) / t.k + t.y; return X >= -1 && Y >= -1 && X <= W + 1 && Y <= H + 1 });
    for (const a of [T.a, Math.round(T.a / (Math.PI / 2)) * Math.PI / 2]) for (let k = 1; k < 1.35; k += .02) { const t = { ...T, a, k: T.k * k }; if (kin(t)) return t } return T;
  }
  function canThe0(id, D, W, H, s, rot) {
    const [w, h, r0] = THE[id], g = (s.goc || 0) * Math.PI / 180;
    if (!D) { const q = rot % 2; return { k: Math.max(w / (q ? H : W), h / (q ? W : H)) * s.z, a: rot * Math.PI / 2 + g, x: W / 2, y: H / 2, X: w / 2 + s.dx * w, Y: h / 2 + s.dy * h } }
    let r = r0; const t = r => (1 - r) * .3, dinh = D.cao * .52, duoi = (H - (D.y - dinh)) / D.cao; if (Math.abs(D.goc) < .5) for (let i = 0; i < 20 && r * duoi < 1 - t(r) && r < .86; i++) r += .02; // vai không đủ dài thì phóng to thêm để không hở chân ảnh
    const k = r * h / D.cao * s.z; return { k, a: -D.goc + g, x: D.x, y: D.y, X: w / 2 + s.dx * w, Y: (t(r) + r * .52) * h + s.dy * h };
  }
  /* im: ảnh hoặc phần ảnh quanh người, đặt ở ox, oy, cỡ ow x oh (đơn vị của ảnh gốc W x H) */
  function veThe(cv, id, T, im, [ox, oy, ow, oh], nen) {
    const c = cv.getContext('2d'), z = cv.width / THE[id][0]; c.setTransform(1, 0, 0, 1, 0, 0); c.save(); c.fillStyle = nen; c.fillRect(0, 0, cv.width, cv.height); c.translate(T.X * z, T.Y * z); c.rotate(T.a); c.scale(T.k * z, T.k * z); c.imageSmoothingQuality = 'high'; c.drawImage(im, ox - T.x, oy - T.y, ow, oh); c.restore();
  }

  /* ---- xếp ảnh nhiều cỡ, đúng khổ mm, lên giấy. l: [{x, w, h}] ---- */
  function xep(l, giay = [210, 297], le = 3, ke = .8) {
    const W = giay[0] - 2 * le + ke, H = giay[1] - 2 * le + ke, E = .01, o = l.map(x => ({ x: x.x, w: x.w + ke, h: x.h + ke })), kq = [], dat = (q, X, Y, w, h, xoay) => ({ x: q.x, xoay, w: w - ke, h: h - ke, l: le + X, t: le + Y });
    const huong = q => q.w === q.h ? [[q.w, q.h, false]] : [[q.w, q.h, false], [q.h, q.w, true]];
    /* cách 1: thành hàng thẳng, dễ cắt nhất */
    for (const kieu of [0, 1, 2]) {
      const ds = o.map(q => { const v = huong(q).filter(a => a[0] <= W + E && a[1] <= H + E), so = a => Math.floor((W + E) / a[0]) * Math.floor((H + E) / a[1]); return [q, kieu === 2 ? v.sort((a, b) => so(b) - so(a))[0] : v.sort((a, b) => kieu ? b[1] - a[1] : a[1] - b[1])[0]] }); if (ds.some(d => !d[1])) continue; ds.sort((a, b) => b[1][1] - a[1][1] || b[1][0] - a[1][0]);
      const tr = []; for (const [q, [w, h, r]] of ds) { let ok = false; for (const t of tr) { for (const g of t.g) if (!ok && h <= g.h + E && g.x + w <= W + E) { t.o.push(dat(q, g.x, g.y, w, h, r)); g.x += w; ok = true } if (!ok && t.y + h <= H + E) { t.g.push({ x: w, y: t.y, h }); t.o.push(dat(q, 0, t.y, w, h, r)); t.y += h; ok = true } if (ok) break } if (!ok) tr.push({ g: [{ x: w, y: 0, h }], y: h, o: [dat(q, 0, 0, w, h, r)] }) } kq.push(tr.map(t => t.o));
    }
    /* cách 2: cắt đôi dần tờ giấy, tận dụng chỗ thừa tốt hơn. Luôn cắt được bằng dao thẳng */
    for (const sx of [(a, b) => b.w * b.h - a.w * a.h, (a, b) => Math.max(b.w, b.h) - Math.max(a.w, a.h)]) for (const chon of [(a, b) => Math.min(a, b), (a, b) => Math.max(a, b), (a, b, w, h) => (w + a) * (h + b) - w * h]) for (const cat of [0, 1, 2]) {
      const tr = []; for (const q of [...o].sort(sx)) {
        let t = null; const thu = (g, i) => { for (const [w, h, r] of huong(q)) if (w <= g.w + E && h <= g.h + E) { const d = chon(g.w - w, g.h - h, w, h); if (!t || d < t.d) t = { d, g, i, w, h, r } } };
        for (const [i, p] of tr.entries()) { for (const g of p.g) thu(g, i); if (t) break } if (!t) { tr.push({ g: [{ x: 0, y: 0, w: W, h: H }], o: [] }); thu(tr.at(-1).g[0], tr.length - 1); if (!t) return null }
        const p = tr[t.i], { g, w, h, r } = t; p.o.push(dat(q, g.x, g.y, w, h, r)); p.g.splice(p.g.indexOf(g), 1); const a = g.w - w, b = g.h - h, ng = cat === 0 ? a < b : cat === 1 ? a >= b : a * g.h < b * g.w; // cắt ngang trước hay dọc trước
        for (const m of ng ? [{ x: g.x + w, y: g.y, w: a, h }, { x: g.x, y: g.y + h, w: g.w, h: b }] : [{ x: g.x + w, y: g.y, w: a, h: g.h }, { x: g.x, y: g.y + h, w, h: b }]) if (m.w > 5 && m.h > 5) p.g.push(m);
      } kq.push(tr.map(t => t.o));
    }
    const S = t => t.reduce((s, q) => s + q.w * q.h, 0), diem = t => t.length * 1e6 + (t.length ? S(t.at(-1)) : 0); let tot = null; for (const t of kq) if (!tot || diem(t) < diem(tot) - 1) tot = t;
    return tot && { giay, trang: tot, vien: true, day: tot.map(t => S(t) / ((giay[0] - 2 * le) * (giay[1] - 2 * le))) };
  }
  /* khổ thật khi xếp chung tờ: A4, A5, A6 thu 3% để còn lề máy in và vừa 1, 2, 4 tấm mỗi tờ */
  const mm = (kho, ngang) => { const [, , , w, h] = Xuat.KHO[kho], q = kho[0] === 'A' ? .967 : 1; return ngang ? [h * q, w * q] : [w * q, h * q] };
  return { BO, KIEU, anh, co, khuon, ve, mauCua, THE, dau, canThe, veThe, xep, mm };
})();
