/* Phần vẽ: hoa, đèn lồng, pháo hoa, khung và ảnh hoàn chỉnh. Mọi kích thước tính theo u = 1% cạnh ngắn. */
const Ve = (() => {
  const TAU = Math.PI * 2;
  const rng = s => () => { s |= 0; s = s + 0x6D2B79F5 | 0; let t = Math.imul(s ^ s >>> 15, 1 | s); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296 };
  const at = (c, x, y, rot, fn) => { c.save(); c.translate(x, y); c.rotate(rot || 0); fn(); c.restore() };
  const dot = (c, x, y, r, f) => { c.beginPath(); c.arc(x, y, r, 0, TAU); c.fillStyle = f; c.fill() };
  const box = (c, x, y, w, h, r) => { c.beginPath(); c.roundRect(x, y, w, h, r) };
  const lin = (c, x0, y0, x1, y1, ...s) => { const g = c.createLinearGradient(x0, y0, x1, y1); s.forEach((k, i) => g.addColorStop(i / (s.length - 1), k)); return g };

  const HOA = {
    mai: { a: '#ffe45c', b: '#f7a400', tim: '#c8420c', nhuy: '#8d2b08', la: '#7fae2f', go: '#4a2a1c' },
    hong: { a: '#ff5a72', b: '#b50f2b', tim: '#7d0a1c', nhuy: '#7d0a1c', la: '#3f7a36', go: '#4b2a2a' },
    dao: { a: '#ffe3ea', b: '#f2739a', tim: '#d42a5f', nhuy: '#a3153f', la: '#8fb04a', go: '#4b2a2a' },
  };
  function flower(c, x, y, r, kind, rot = 0) {
    const k = HOA[kind];
    at(c, x, y, rot, () => {
      for (let i = 0; i < 5; i++) {
        c.save(); c.rotate(i * TAU / 5);
        const g = c.createLinearGradient(0, 0, 0, -r); g.addColorStop(0, k.b); g.addColorStop(.75, k.a);
        c.fillStyle = g; c.beginPath(); c.moveTo(0, 0);
        c.bezierCurveTo(-r * .75, -r * .35, -r * .55, -r * 1.05, 0, -r * .94);
        c.bezierCurveTo(r * .55, -r * 1.05, r * .75, -r * .35, 0, 0); c.fill();
        c.strokeStyle = k.b; c.globalAlpha = .45; c.lineWidth = r * .03; c.stroke(); c.restore();
      }
      c.strokeStyle = k.nhuy; c.lineWidth = r * .035;
      for (let i = 0; i < 10; i++) {
        const a = i * TAU / 10 + .2, l = r * (i % 2 ? .46 : .36);
        c.beginPath(); c.moveTo(0, 0); c.lineTo(Math.cos(a) * l, Math.sin(a) * l); c.stroke();
        dot(c, Math.cos(a) * l, Math.sin(a) * l, r * .05, k.nhuy);
      }
      dot(c, 0, 0, r * .12, k.tim);
    });
  }
  function petal(c, x, y, r, kind, rot, flat = .6) {
    const k = HOA[kind];
    at(c, x, y, rot, () => { c.scale(1, flat); c.fillStyle = lin(c, 0, r, 0, -r, k.b, k.a); c.beginPath(); c.moveTo(0, r); c.bezierCurveTo(-r * 1.2, 0, -r * .6, -r * 1.1, 0, -r * .8); c.bezierCurveTo(r * .6, -r * 1.1, r * 1.2, 0, 0, r); c.fill() });
  }
  function branch(c, x, y, ang, len, kind, seed) {
    const R = rng(seed), fl = [], k = HOA[kind];
    c.lineCap = 'round'; c.strokeStyle = k.go;
    (function go(x, y, a, l, d) {
      const b = a + (R() - .5) * .7, mx = x + Math.cos(a) * l * .5, my = y + Math.sin(a) * l * .5;
      const ex = mx + Math.cos(b) * l * .5, ey = my + Math.sin(b) * l * .5;
      c.lineWidth = len * .034 * Math.pow(.62, d); c.beginPath(); c.moveTo(x, y); c.quadraticCurveTo(mx, my, ex, ey); c.stroke();
      if (d > 0) { fl.push([mx, my]); fl.push([ex, ey]) }
      if (d < 3) { go(ex, ey, b + (R() - .5) * .5, l * .72, d + 1); go(d ? ex : mx, d ? ey : my, b + (R() < .5 ? -1 : 1) * (.5 + R() * .4), l * .62, d + 1) }
    })(x, y, ang, len * .42, 0);
    for (const [fx, fy] of fl) {
      const r = R(), j = () => (R() - .5) * len * .07;
      if (r < .22) at(c, fx + j(), fy + j(), R() * TAU, () => { c.fillStyle = k.la; c.beginPath(); c.ellipse(0, 0, len * .032, len * .011, 0, 0, TAU); c.fill() });
      else if (r < .4) { dot(c, fx + j(), fy + j(), len * .014, k.b) }
      else flower(c, fx + j(), fy + j(), len * (.035 + R() * .032), kind, R() * TAU);
    }
  }
  function lantern(c, x, y, s, str = 1) {
    at(c, x, y, 0, () => {
      c.strokeStyle = '#e9b23a'; c.lineWidth = s * .035; c.beginPath(); c.moveTo(0, -s * (.62 + str)); c.lineTo(0, -s * .55); c.stroke();
      const g = c.createRadialGradient(-s * .15, -s * .1, s * .05, 0, 0, s * .75); g.addColorStop(0, '#ff8a4a'); g.addColorStop(.45, '#e3231c'); g.addColorStop(1, '#a90f14');
      c.fillStyle = g; c.beginPath(); c.ellipse(0, 0, s * .66, s * .5, 0, 0, TAU); c.fill();
      c.strokeStyle = '#f6c04b'; c.lineWidth = s * .022;
      for (const k of [.22, .46, .66]) { c.beginPath(); c.ellipse(0, 0, s * k, s * .5, 0, 0, TAU); c.stroke() }
      c.fillStyle = '#f2b534'; box(c, -s * .24, -s * .6, s * .48, s * .13, s * .03); c.fill(); box(c, -s * .24, s * .47, s * .48, s * .13, s * .03); c.fill();
      c.strokeStyle = '#d9241d'; c.lineWidth = s * .03;
      for (let i = -3; i <= 3; i++) { c.beginPath(); c.moveTo(i * s * .055, s * .6); c.lineTo(i * s * .07, s * (1.05 - Math.abs(i) * .02)); c.stroke() }
    });
  }
  function firework(c, x, y, r, col, seed) {
    const R = rng(seed);
    c.save(); c.lineCap = 'round';
    for (let ring = 0; ring < 3; ring++) {
      const n = 16 + ring * 6, rr = r * (1 - ring * .28);
      for (let i = 0; i < n; i++) {
        const a = i * TAU / n + R() * .1, l = rr * (.86 + R() * .14), dx = Math.cos(a), dy = Math.sin(a);
        const g = c.createLinearGradient(x + dx * l * .25, y + dy * l * .25, x + dx * l, y + dy * l); g.addColorStop(0, col + '00'); g.addColorStop(1, col);
        c.strokeStyle = g; c.lineWidth = r * .018; c.beginPath(); c.moveTo(x + dx * l * .25, y + dy * l * .25); c.quadraticCurveTo(x + dx * l * .7, y + dy * l * .7, x + dx * l, y + dy * l + r * .05); c.stroke();
        dot(c, x + dx * l, y + dy * l + r * .05, r * .022, ring % 2 ? '#fff3d0' : col);
      }
    }
    c.restore();
  }
  function coin(c, x, y, r, rot, sq = 1) {
    at(c, x, y, rot, () => {
      c.scale(1, sq); dot(c, 0, 0, r, '#c8860f'); dot(c, -r * .05, -r * .06, r * .93, lin(c, -r, -r, r, r, '#ffe88a', '#f0ae22'));
      c.strokeStyle = '#b87510'; c.lineWidth = r * .08; c.beginPath(); c.arc(0, 0, r * .74, 0, TAU); c.stroke(); c.fillStyle = '#b3660d'; c.fillRect(-r * .24, -r * .24, r * .48, r * .48);
    });
  }
  function lixi(c, x, y, s, rot) {
    at(c, x, y, rot, () => {
      c.fillStyle = '#d81e1e'; box(c, -s * .5, -s * .75, s, s * 1.5, s * .07); c.fill();
      c.fillStyle = '#b61217'; c.beginPath(); c.moveTo(-s * .5, -s * .68); c.quadraticCurveTo(0, -s * .1, s * .5, -s * .68); c.lineTo(s * .5, -s * .75); c.lineTo(-s * .5, -s * .75); c.fill();
      dot(c, 0, -s * .3, s * .17, '#ffcf3f'); flower(c, 0, s * .3, s * .26, 'mai', .3);
    });
  }
  function waves(c, W, H, r, col) {
    c.save(); c.strokeStyle = col; c.lineWidth = r * .045;
    for (let y = 0, row = 0; y < H + r; y += r * .5, row++) for (let x = (row % 2) * r; x < W + r; x += r * 2) for (const k of [1, .72, .44]) { c.beginPath(); c.arc(x, y, r * k, Math.PI * 1.17, Math.PI * 1.83); c.stroke() }
    c.restore();
  }
  function goat(c, x, y, s) {
    at(c, x, y, 0, () => {
      const line = '#6b3a24';
      c.fillStyle = '#fffaf2'; c.beginPath(); c.ellipse(0, s * 1.05, s * .62, s * .62, 0, Math.PI, TAU); c.fill();
      for (const d of [-1, 1]) { // sừng, tai
        c.save(); c.scale(d, 1);
        c.fillStyle = '#d99a4a'; c.beginPath(); c.moveTo(s * .1, -s * .42); c.bezierCurveTo(s * .16, -s * .95, s * .62, -s * 1.02, s * .74, -s * .62); c.bezierCurveTo(s * .55, -s * .8, s * .38, -s * .66, s * .34, -s * .34); c.fill();
        c.strokeStyle = '#b0732c'; c.lineWidth = s * .03; for (const t of [[.18, -.62, .36, -.52], [.28, -.8, .43, -.64], [.45, -.89, .52, -.72]]) { c.beginPath(); c.moveTo(t[0] * s, t[1] * s); c.lineTo(t[2] * s, t[3] * s); c.stroke() }
        c.fillStyle = '#fff3e2'; at(c, s * .58, -s * .1, .35, () => { c.beginPath(); c.ellipse(0, 0, s * .27, s * .12, 0, 0, TAU); c.fill(); c.fillStyle = '#f7a9a0'; c.beginPath(); c.ellipse(0, 0, s * .17, s * .06, 0, 0, TAU); c.fill() });
        c.restore();
      }
      c.fillStyle = '#fffaf2'; c.beginPath(); c.moveTo(-s * .14, s * .42); c.quadraticCurveTo(0, s * .92, s * .14, s * .42); c.fill();
      c.beginPath(); c.moveTo(0, -s * .5); c.bezierCurveTo(s * .62, -s * .5, s * .52, s * .1, s * .3, s * .38); c.quadraticCurveTo(0, s * .62, -s * .3, s * .38); c.bezierCurveTo(-s * .52, s * .1, -s * .62, -s * .5, 0, -s * .5); c.fill();
      for (const [a, b, r] of [[-.2, -.46, .15], [0, -.52, .18], [.2, -.46, .15]]) dot(c, a * s, b * s, r * s, '#ffe9c9');
      c.strokeStyle = line; c.lineWidth = s * .045; c.lineCap = 'round';
      for (const d of [-1, 1]) { c.beginPath(); c.arc(d * s * .2, -s * .04, s * .08, Math.PI * 1.1, Math.PI * 1.9); c.stroke(); dot(c, d * s * .32, s * .13, s * .075, '#ffb3a6') }
      c.fillStyle = '#e98a7d'; c.beginPath(); c.ellipse(0, s * .2, s * .075, s * .05, 0, 0, TAU); c.fill();
      c.lineWidth = s * .032; c.beginPath(); c.arc(-s * .06, s * .27, s * .06, 0, Math.PI); c.stroke(); c.beginPath(); c.arc(s * .06, s * .27, s * .06, 0, Math.PI); c.stroke();
      c.fillStyle = '#d81e1e'; box(c, -s * .42, s * .56, s * .84, s * .15, s * .07); c.fill(); dot(c, 0, s * .7, s * .11, '#ffcf3f');
    });
  }

  /* ---- chữ ---- */
  /* phông Ông Đồ dùng mã VNI; thiếu file phông thì dùng Thiên An */
  const phong = f => f.vni && !f.nap ? (V.od ? f : { n: 'TP Thien An', w: 400 }) : f, tx = (f, t) => phong(f).vni ? Vni(t) : t;
  const OD = { n: 'TMC Ong Do', w: 400, vni: 1 };
  function thuPhap(c, t, x, y, px, w, mau) { // vẽ được cả khi hệ tọa độ đang phóng
    c.save(); c.translate(x, y); c.scale(px / 100, px / 100); const f = phong(OD); t = tx(f, t); setFont(c, f, 100); c.textAlign = 'center'; c.textBaseline = 'alphabetic'; const m = c.measureText(t), cao = m.actualBoundingBoxAscent + m.actualBoundingBoxDescent, k = Math.min(1.15, w * 100 / px / m.width, 105 / cao); c.scale(k, k); c.fillStyle = mau; c.fillText(t, 0, (m.actualBoundingBoxAscent - m.actualBoundingBoxDescent) / 2); c.restore();
  }
  /* ---- nhớ sẵn: lớp tĩnh của bức xem trước (nền, viền, cành hoa) và cỡ chữ đã tính. Kéo ảnh hay gõ chữ không phải vẽ lại từ đầu ---- */
  const lopTinh = new Map(), nhoChu = new Map(); let khungTrong = null;
  const boLop = () => { for (const v of lopTinh.values()) v.width = v.height = 0; lopTinh.clear() }, xoaNho = () => { boLop(); nhoChu.clear() };
  document.fonts?.addEventListener?.('loadingdone', xoaNho); // phông vừa tải xong thì chữ đã vẽ không còn đúng
  const duocNho = cv => cv.y0 === undefined && cv.width * cv.height > 3e5 && cv.width * cv.height < 2.3e6; // hình nhỏ và bản in không giữ lại
  function tinh(k, w, h, ve) {
    let v = lopTinh.get(k); if (v) { lopTinh.delete(k); lopTinh.set(k, v); return v } while (lopTinh.size > 3) { const [q, o] = lopTinh.entries().next().value; o.width = o.height = 0; lopTinh.delete(q) }
    v = document.createElement('canvas'); v.width = Math.max(1, Math.ceil(w)); v.height = Math.max(1, Math.ceil(h)); ve(v.getContext('2d')); lopTinh.set(k, v); return v;
  }
  const setFont = (c, f, px) => { c.font = `${f.w} ${px}px "${f.n}", ${f.n.startsWith('TP ') ? '"Charm", ' : ''}"Be Vietnam Pro", sans-serif` };
  function wrap(c, text, w, do_ = t => c.measureText(t).width) {
    const out = [];
    for (const para of text.split('\n')) {
      let line = ''; for (const word of para.trim().split(/\s+/)) { const t = line ? line + ' ' + word : word; if (line && do_(t) > w) { out.push(line); line = word } else line = t }
      out.push(line);
    }
    return out;
  }
  function fitText(c, text, f, b, color, o = {}) {
    text = text.trim(); if (!text) return; f = phong(f); text = tx(f, text); if (f.vni) b = { ...b, y: b.y - b.h * .04, h: b.h * .94 }; // chừa chỗ cho nét sổ dài
    const tp = f.n.startsWith('TP '), lh = tp ? f.n === 'TP Thien An' ? 1.36 : 1.2 : 1.28; if (tp) b = { ...b, h: b.h * .92 }; // chừa khoảng cách với tên cửa hàng
    // thư pháp có nét bay cao thấp khác nhau: đo nét mực thật để vừa khung và canh giữa
    const muc = () => { let a = 1e9, z = -1e9; c.textBaseline = 'middle'; lines.forEach((l, i) => { const m = c.measureText(l), y = (i - (lines.length - 1) / 2) * px * lh; a = Math.min(a, y - m.actualBoundingBoxAscent); z = Math.max(z, y + m.actualBoundingBoxDescent) }); return [a, z] };
    let px = b.max * (tp ? 1.35 : 1), lines, dy = 0; const khoa = [f.n, f.w, text, b.w, b.h, b.max, o.tren ? 1 : 0].join('|'), cu = nhoChu.get(khoa); if (cu) { [px, lines, dy] = cu; setFont(c, f, px) } else {
    // đo một lần để biết trước cỡ chữ nào chắc chắn không vừa thì bỏ qua (chừa sai số), còn lại đo thật từng dòng
    const rong = new Map(), do_ = t => { let w = rong.get(t); if (w === undefined) rong.set(t, w = c.measureText(t).width); return w }; setFont(c, f, px); const tu = text.split(/\s+/), W1 = c.measureText(tu.join(' ')).width / px, K1 = c.measureText(' ').width / px, M1 = Math.max(...tu.map(t => c.measureText(t).width)) / px, tru = px => px < 14 ? .85 : .96; let bo = 0;
    const lon = px => { const e = tru(px), n = Math.ceil(W1 * px * e / (b.w + K1 * px)); return M1 * px * e > b.w || (tp ? (n - 1) * px * lh > b.h * 1.04 : n * px * lh > b.h) };
    for (; px > b.max * .25; px *= .95) { if (lon(px)) { bo = px; continue } bo = 0; setFont(c, f, px); rong.clear(); lines = wrap(c, text, b.w, do_); if ((tp ? (([a, z]) => z - a <= b.h * 1.04)(muc()) : lines.length * px * lh <= b.h) && lines.every(l => do_(l) <= b.w)) break }
    if (bo) { setFont(c, f, bo); rong.clear(); lines = wrap(c, text, b.w, do_) }
    // cân độ dài các dòng
    if (lines.length > 1 && !text.includes('\n')) { let lo = b.w * .4, hi = b.w; for (let i = 0; i < 9; i++) { const m = (lo + hi) / 2, t = wrap(c, text, m, do_); if (t.length <= lines.length && t.every(l => do_(l) <= m)) hi = m; else lo = m } lines = wrap(c, text, hi, do_) }
    if (tp) { const [a, z] = muc(); dy = -(a + z) / 2 }
    if (o.tren) dy = -b.h / 2 + (tp ? -muc()[0] : lines.length * px * lh / 2); if (nhoChu.size > 500) nhoChu.clear(); nhoChu.set(khoa, [px, lines, dy]) }
    const a = o.a || 'center';
    c.save(); c.textAlign = a; c.textBaseline = 'middle'; c.fillStyle = color;
    if (o.shadow) { c.shadowColor = o.shadow; c.shadowBlur = px * .25; c.shadowOffsetY = px * .04 }
    lines.forEach((l, i) => c.fillText(l, a === 'left' ? b.x : a === 'right' ? b.x + b.w : b.x + b.w / 2, b.y + b.h / 2 + dy + (i - (lines.length - 1) / 2) * px * lh)); c.restore();
  }

  /* ---- khung: bg vẽ dưới ảnh, over vẽ trên ảnh, lay trả về vị trí ---- */
  const base = (W, H, u, m, cap) => ({ p: { x: m * u, y: m * u, w: W - 2 * m * u, h: H - (m + cap) * u, r: 0 }, t: { x: (m + 3) * u, y: H - (cap - 2.5) * u, w: W - (2 * m + 6) * u, h: (cap - 10) * u, max: 9.5 * u }, f: { x: W / 2, y: H - 5 * u } });
  const cap = (W, H) => W > H ? 25 : 31;
  const fill = (c, W, H, f) => { c.fillStyle = f; c.fillRect(0, 0, W, H) };
  const goldLine = (c, p, u, col = '#f5c451') => { c.strokeStyle = col; c.lineWidth = .55 * u; box(c, p.x - 1.4 * u, p.y - 1.4 * u, p.w + 2.8 * u, p.h + 2.8 * u, (p.r || 0) + .6 * u); c.stroke() };
  const KHUNG = [
    { id: 'mai', ten: 'Mai vàng', chu: '#ffdf7a', phu: '#ffc9a8', fx: 'mai',
      lay: (W, H, u) => base(W, H, u, 6, cap(W, H)),
      bg(c, W, H, u) { fill(c, W, H, lin(c, 0, 0, 0, H, '#c91a1c', '#a80f17')); waves(c, W, H, 6 * u, '#f5c45133') },
      over(c, W, H, u, L) { goldLine(c, L.p, u); branch(c, W + 2 * u, -2 * u, 2.3, 40 * u, 'mai', 7); branch(c, -3 * u, H - 20 * u, -.85, 32 * u, 'mai', 12) } },
    { id: 'dao', ten: 'Đào hồng', chu: '#b3123f', phu: '#c4486c', fx: 'dao',
      lay: (W, H, u) => { const L = base(W, H, u, 6, cap(W, H)); L.p.r = 5 * u; return L },
      bg(c, W, H, u) { fill(c, W, H, lin(c, 0, 0, W, H, '#fff7f8', '#ffd9e3')); waves(c, W, H, 7 * u, '#f2739a22') },
      over(c, W, H, u) { branch(c, -3 * u, -2 * u, .62, 44 * u, 'dao', 21); branch(c, W + 3 * u, H - 20 * u, -2.3, 30 * u, 'dao', 5) } },
    { id: 'denlong', ten: 'Đèn lồng', chu: '#ffd98a', phu: '#f0b98a', fx: 'lapanh',
      lay: (W, H, u) => { const L = base(W, H, u, 7, cap(W, H)); L.p.r = [Math.min(L.p.w, L.p.h) * .42, Math.min(L.p.w, L.p.h) * .42, 2 * u, 2 * u]; return L },
      bg(c, W, H, u) { fill(c, W, H, lin(c, 0, 0, 0, H, '#5d0d1c', '#8c1420')); waves(c, W, H, 5 * u, '#ffcf6b22') },
      over(c, W, H, u, L) { c.strokeStyle = '#f5c451'; c.lineWidth = .7 * u; box(c, L.p.x, L.p.y, L.p.w, L.p.h, L.p.r); c.stroke(); lantern(c, 10 * u, 17 * u, 12 * u, 1); lantern(c, W - 10 * u, 17 * u, 12 * u, 1); lantern(c, 22.5 * u, 7.5 * u, 6.5 * u, 1); lantern(c, W - 22.5 * u, 7.5 * u, 6.5 * u, 1) } },
    { id: 'phaohoa', ten: 'Pháo hoa', chu: '#fff0b8', phu: '#e7b9ea', fx: 'phaohoa',
      lay: (W, H, u) => { const L = base(W, H, u, 7, cap(W, H)); L.p.y += 5 * u; L.p.h -= 5 * u; L.p.r = 3 * u; return L },
      bg(c, W, H, u) { fill(c, W, H, lin(c, 0, 0, 0, H, '#260a3d', '#7d1650')); const R = rng(3); for (let i = 0; i < 90; i++) dot(c, R() * W, R() * H, (.1 + R() * .22) * u, '#ffffff99') },
      over(c, W, H, u, L) { goldLine(c, L.p, u, '#ffd97a'); firework(c, 9 * u, 9 * u, 13 * u, '#ffc84a', 1); firework(c, W - 9 * u, 8 * u, 12 * u, '#ff6d9e', 2); firework(c, W - 4 * u, H - 25 * u, 9 * u, '#6fe0ff', 4); firework(c, 4 * u, H - 8 * u, 8 * u, '#ff8a5c', 6) } },
    { id: 'lixi', ten: 'Bao lì xì', chu: '#ffe08a', phu: '#ffc4a3', fx: 'loc',
      lay(W, H, u) { const k = W > H ? 33 : 40; return { p: { x: 9 * u, y: 6 * u, w: W - 18 * u, h: H - (k - 7) * u - 6 * u, r: 2 * u }, t: { x: 10 * u, y: H - (k - 13) * u, w: W - 20 * u, h: (k - 21) * u, max: 9.5 * u }, f: { x: W / 2, y: H - 4.6 * u }, k, safe: 10 * u } },
      bg(c, W, H, u) { fill(c, W, H, lin(c, 0, 0, 0, H, '#fff0d8', '#ffd2b8')); waves(c, W, H, 6 * u, '#e3412b26') },
      over(c, W, H, u, L) { const y = H - L.k * u; c.save(); c.shadowColor = '#5a000055'; c.shadowBlur = 2.5 * u; c.fillStyle = lin(c, 0, y, 0, H, '#df2320', '#b81018'); c.beginPath(); c.moveTo(0, y); c.quadraticCurveTo(W / 2, y + 15 * u, W, y); c.lineTo(W, H); c.lineTo(0, H); c.fill(); c.restore(); c.strokeStyle = '#ffcf5a'; c.lineWidth = .6 * u; c.beginPath(); c.moveTo(0, y + 2 * u); c.quadraticCurveTo(W / 2, y + 17 * u, W, y + 2 * u); c.stroke(); dot(c, W / 2, y + 7.6 * u, 5.4 * u, '#e0961c'); dot(c, W / 2, y + 7.4 * u, 4.9 * u, '#ffd457'); c.fillStyle = '#b81018'; c.textAlign = 'center'; c.textBaseline = 'middle'; thuPhap(c, 'Lộc', W / 2, y + 7.6 * u, 5.4 * u, 7.6 * u, '#b81018'); coin(c, 7 * u, y + 13 * u, 4 * u, .3); coin(c, W - 8 * u, y + 14 * u, 4.6 * u, -.4) } },
    { id: 'caudoi', ten: 'Câu đối đỏ', chu: '#c01318', phu: '#9c4a3c', fx: 'dao',
      lay(W, H, u) { const k = cap(W, H) - 4; return { p: { x: 19 * u, y: 17 * u, w: W - 38 * u, h: H - (17 + k) * u, r: 0 }, t: { x: 19 * u, y: H - (k - 2) * u, w: W - 38 * u, h: (k - 9) * u, max: 9 * u }, f: { x: W / 2, y: H - 4.6 * u }, kin: 1 } },
      bg(c, W, H, u) { fill(c, W, H, '#fff5f0'); waves(c, W, H, 6 * u, '#d8302418') },
      over(c, W, H, u, L) {
        goldLine(c, L.p, u, '#e0a02c');
        const banner = (x, y, w, h) => { c.fillStyle = '#c5161a'; box(c, x, y, w, h, u); c.fill(); c.strokeStyle = '#ffcf5a'; c.lineWidth = .45 * u; box(c, x + u, y + u, w - 2 * u, h - 2 * u, .5 * u); c.stroke() };
        c.textAlign = 'center'; c.textBaseline = 'middle';
        banner(19 * u, 4 * u, W - 38 * u, 10 * u); thuPhap(c, 'Cung Chúc Tân Xuân', W / 2, 9.4 * u, 7.4 * u, W - 46 * u, '#ffe08a');
        const h = H - 14 * u, v = (x, s) => { banner(x, 7 * u, 12 * u, h); s.split(' ').forEach((t, i) => { thuPhap(c, t, x + 6 * u, 7 * u + h * (i + .5) / 4, 6 * u, 9 * u, '#ffe08a') }); for (let i = 1; i < 4; i++) flower(c, x + 6 * u, 7 * u + h * i / 4, 1.9 * u, 'mai', i) };
        v(3.5 * u, 'Tân niên hạnh phúc'); v(W - 15.5 * u, 'Xuân nhật bình an') } },
    { id: 'banhchung', ten: 'Bánh chưng', chu: '#fff3cf', phu: '#d9ecb0', fx: 'khong',
      lay(W, H, u) { const L = base(W, H, u, 9, cap(W, H) + 1); L.t.h -= 3 * u; L.f.y -= 2.1 * u; return L },
      bg(c, W, H, u) {
        fill(c, W, H, lin(c, 0, 0, W, H, '#3f7d2c', '#2b5f22'));
        c.fillStyle = '#4c8f33'; c.beginPath(); c.moveTo(0, 0); c.lineTo(W * .62, 0); c.lineTo(0, H * .55); c.fill(); c.fillStyle = '#356e27'; c.beginPath(); c.moveTo(W, H); c.lineTo(W * .3, H); c.lineTo(W, H * .5); c.fill();
        c.strokeStyle = '#a8d56a30'; c.lineWidth = .25 * u; for (let i = -H; i < W; i += 2.4 * u) { c.beginPath(); c.moveTo(i, H); c.lineTo(i + H, 0); c.stroke() }
        for (const k of [.27, .73]) for (const d of [-.9, .9]) { c.fillStyle = '#e9d9a0'; c.fillRect(W * k + d * u - .5 * u, 0, u, H); c.fillRect(0, H * k + d * u - .5 * u, W, u); c.fillStyle = '#b89b5166'; c.fillRect(W * k + d * u + .2 * u, 0, .3 * u, H); c.fillRect(0, H * k + d * u + .2 * u, W, .3 * u) } },
      over(c, W, H, u, L) { c.strokeStyle = '#fff6dc'; c.lineWidth = 1.4 * u; c.strokeRect(L.p.x, L.p.y, L.p.w, L.p.h); c.fillStyle = '#c2181b'; box(c, 9 * u, L.t.y - 1 * u, W - 18 * u, H - L.t.y - 1.5 * u, 1.5 * u); c.fill(); c.strokeStyle = '#ffcf5a'; c.lineWidth = .4 * u; box(c, 10 * u, L.t.y, W - 20 * u, H - L.t.y - 3.5 * u, u); c.stroke(); flower(c, 10 * u, L.t.y, 5 * u, 'mai', .2); flower(c, W - 10 * u, L.t.y, 5 * u, 'mai', .9); flower(c, W - 16 * u, L.t.y - 1.5 * u, 3.2 * u, 'mai', .4) } },
    { id: 'demui', ten: 'Dê Đinh Mùi', chu: '#a5121a', phu: '#a34714', fx: 'loc',
      lay(W, H, u) { const L = base(W, H, u, 6, cap(W, H) + 2); L.p.r = 4 * u; L.t.x = 33 * u; L.t.w = W - 39 * u; L.f.x = 33 * u + L.t.w / 2; L.safeL = 14 * u; return L },
      bg(c, W, H, u) { fill(c, W, H, lin(c, 0, 0, 0, H, '#ffcf3a', '#ffae2b')); waves(c, W, H, 7 * u, '#ffffff55') },
      over(c, W, H, u) { goat(c, 18 * u, H - 17 * u, 16 * u); lixi(c, W - 9 * u, 10 * u, 9 * u, .25); lixi(c, W - 19 * u, 7 * u, 7 * u, -.2); coin(c, 7 * u, 8 * u, 4.4 * u, .2); coin(c, 14 * u, 5 * u, 3 * u, -.3) } },
    { id: 'tranvien', ten: 'Tràn viền', chu: '#ffffff', phu: '#ffe0b0', fx: 'dao', full: 1,
      lay(W, H, u) { const k = cap(W, H) - 3; return { p: { x: 0, y: 0, w: W, h: H - 17 * u, r: 0 }, t: { x: 9 * u, y: H - (k - 1) * u, w: W - 18 * u, h: (k - 9) * u, max: 10 * u }, f: { x: W / 2, y: H - 5 * u }, sb: H - (k + 2) * u } },
      bg(c, W, H) { fill(c, W, H, '#960c14') },
      over(c, W, H, u) { const g = c.createLinearGradient(0, H - 36 * u, 0, H - 16.5 * u); g.addColorStop(0, '#960c1400'); g.addColorStop(.6, '#960c14b8'); g.addColorStop(1, '#960c14'); c.fillStyle = g; c.fillRect(0, H - 36 * u, W, 36 * u); branch(c, W + 2 * u, -2 * u, 2.6, 42 * u, 'dao', 33) } },
    { id: 'layLien', ten: 'Ảnh lấy liền', chu: '#b01620', phu: '#8b6a66', fx: 'khong',
      lay: (W, H, u) => base(W, H, u, 7, cap(W, H)),
      bg(c, W, H) { fill(c, W, H, '#ffffff') },
      over(c, W, H, u, L) { c.strokeStyle = '#00000018'; c.lineWidth = .2 * u; c.strokeRect(L.p.x, L.p.y, L.p.w, L.p.h); flower(c, L.p.x + u, L.p.y + L.p.h - u, 6 * u, 'mai', .3); flower(c, L.p.x + 9 * u, L.p.y + L.p.h + 1.5 * u, 4 * u, 'dao', .8); flower(c, L.p.x + 1 * u, L.p.y + L.p.h - 9 * u, 3.4 * u, 'dao', .1) } },
  ];
  for (const k of KHUNG) k.nhom = 'tet';
  const FX = [['khong', 'Không'], ['dao', 'Cánh đào rơi'], ['mai', 'Cánh mai rơi'], ['phaohoa', 'Pháo hoa'], ['loc', 'Mưa lộc'], ['tim', 'Tim bay'], ['hong', 'Cánh hồng rơi'], ['lapanh', 'Lấp lánh']];

  /* Hiệu ứng dồn ra mép để không che mặt người */
  function effect(c, W, H, u, L, id, n, seed) {
    if (id === 'khong' || !n) return;
    const R = rng(seed * 97 + 5);
    const tranh = (x, y) => L.kin && (x < L.p.x + 2 * u || x > L.p.x + L.p.w - 2 * u || y < L.p.y + 2 * u) || (y > L.t.y - 3 * u && y < L.t.y + L.t.h + 3 * u || y > L.f.y - 6 * u) && x > L.t.x - 3 * u && x < L.t.x + L.t.w + 3 * u || L.safeL && x < 36 * u && y > H - 40 * u;
    const spot = lo => { for (let i = 0; i < 30; i++) { const x = R() * W, y = R() * H, d = Math.hypot((x / W - .5) * 2, (y / H - .45) * 2); if (d > lo && !tranh(x, y)) return [x, y] } return L.kin ? [L.p.x + (R() < .5 ? .05 : .95) * L.p.w, L.p.y + R() * L.p.h] : [R() * W * .1, R() * H * .5] };
    if (id === 'tim') for (let i = 0; i < n * 6; i++) { const [x, y] = spot(.68); V.oTim(c, x, y, (1 + R() * 1.6) * u, (R() - .5) * .9, ['#e8203f', '#ff6d8c', '#ffb3c4'][i % 3]) }
    if (id === 'dao' || id === 'mai' || id === 'hong') for (let i = 0; i < n * 9; i++) { const [x, y] = spot(.62); R() < .18 ? id === 'hong' ? V.oHong(c, x, y, (1.5 + R()) * u, R() * TAU) : flower(c, x, y, (1.6 + R() * 1.6) * u, id, R() * TAU) : petal(c, x, y, (.9 + R() * 1.3) * u, id, R() * TAU, .4 + R() * .5) }
    if (id === 'phaohoa') for (let i = 0; i < n * 1.4; i++) { const l = i % 2, x = (l ? .82 + R() * .16 : .02 + R() * .16) * W, y = (.02 + R() * .22) * H; firework(c, x, y, (4 + R() * 7) * u, ['#ffc84a', '#ff6d9e', '#7fe3ff', '#ff9a5c', '#c9ff7a'][i % 5], seed + i) }
    if (id === 'loc') for (let i = 0; i < n * 4; i++) { const [x, y] = spot(.8); i % 3 ? coin(c, x, y, (1.6 + R() * 1.4) * u, R() * TAU, .4 + R() * .6) : lixi(c, x, y, (3.6 + R() * 2) * u, (R() - .5) * 1.4) }
    if (id === 'lapanh') { c.save(); for (let i = 0; i < n * 9; i++) { const [x, y] = spot(.6), r = (1 + R() * 3) * u; if (i % 3) { const g = c.createRadialGradient(x, y, 0, x, y, r); g.addColorStop(0, '#ffd257cc'); g.addColorStop(1, '#ffc84a00'); dot(c, x, y, r, g) } else { c.fillStyle = '#ffd866'; c.shadowColor = '#e08a00'; c.shadowBlur = r * .3; c.beginPath(); for (let k = 0; k < 8; k++) { const q = k % 2 ? r * .13 : r, a = k * TAU / 8; c.lineTo(x + Math.cos(a) * q, y + Math.sin(a) * q) } c.fill() } } c.restore() }
  }

  function photo(c, s, p) {
    const im = s.photo, q = s.rot % 2, iw = q ? im.height : im.width, ih = q ? im.width : im.height;
    const k = Math.max(p.w / iw, p.h / ih) * s.zoom, dx = (iw * k - p.w) / 2 * s.px, dy = (ih * k - p.h) / 2 * s.py;
    c.save(); p.tim ? V.timPath(c, p) : box(c, p.x, p.y, p.w, p.h, p.r || 0); c.clip(); c.translate(p.x + p.w / 2 + dx, p.y + p.h / 2 + dy); c.rotate(s.rot * Math.PI / 2);
    c.imageSmoothingQuality = 'high'; c.drawImage(im, -im.width * k / 2, -im.height * k / 2, im.width * k, im.height * k); c.restore();
    return { sx: (iw * k - p.w) / 2, sy: (ih * k - p.h) / 2, k, cx: p.x + p.w / 2 + dx, cy: p.y + p.h / 2 + dy, m: 0 };
  }

  function sign(c, s, L, W, H, u) {
    const g = s.sign, ink = { trang: '#ffffff', vang: '#ffd84d', do: '#d3131b', hong: '#ff8fb3' }[g.mau], has = g.kieu === 've' ? g.net.length : g.ten.trim();
    if (!has) return;
    const p = L.p, m = 4 * u, maxW = p.w * .6; let w, h, paint;
    if (g.kieu === 've') {
      const a = g.net.flat(), x0 = Math.min(...a.map(q => q[0])), x1 = Math.max(...a.map(q => q[0])), y0 = Math.min(...a.map(q => q[1])), y1 = Math.max(...a.map(q => q[1]));
      const bw = Math.max(x1 - x0, .02), bh = Math.max(y1 - y0, .02), k = Math.min(maxW / bw, 13 * u * g.co / bh, 42 * u * g.co / bw); w = bw * k; h = bh * k;
      paint = () => { c.lineWidth = .75 * u * Math.sqrt(g.co); c.lineCap = c.lineJoin = 'round'; for (const n of g.net) { c.beginPath(); n.forEach((q, i) => { const X = (q[0] - x0) * k, Y = (q[1] - y0) * k; if (!i) { c.moveTo(X, Y); c.lineTo(X + .01, Y) } else { const o = n[i - 1], OX = (o[0] - x0) * k, OY = (o[1] - y0) * k; c.quadraticCurveTo(OX, OY, (X + OX) / 2, (Y + OY) / 2) } }); c.stroke() } };
    } else {
      let px = 10.5 * u * g.co; const f = phong(g.font), t = tx(f, g.ten.trim()); setFont(c, f, px); let tw = c.measureText(t).width; if (tw > maxW) { px *= maxW / tw; setFont(c, f, px); tw = c.measureText(t).width }
      w = tw + px * .3; h = px * 1.25;
      paint = () => { setFont(c, f, px); c.textAlign = 'left'; c.textBaseline = 'alphabetic'; c.fillText(t, px * .1, px * .85); // nét lượn dưới tên
        c.lineWidth = px * .035; c.lineCap = 'round'; c.beginPath(); c.moveTo(w * .04, px * 1.14); c.bezierCurveTo(w * .35, px * .98, w * .7, px * 1.02, w * 1.0, px * .96); c.bezierCurveTo(w * .86, px * 1.06, w * .62, px * 1.08, w * .5, px * 1.2); c.stroke() };
    }
    const bottom = Math.min(p.y + p.h, L.sb || Infinity) - (L.safe || 0), left = g.goc[1] === 'l';
    const corner = L.goc || (Array.isArray(p.r) ? p.r[0] * .32 : 0);
    const x = left ? p.x + m + (g.goc[0] === 't' ? corner : (L.safeL || 0)) : p.x + p.w - m - w - (g.goc[0] === 't' ? corner : 0), q = g.goc[0] === 't' && L.lg && (left ? L.lg.trai && x < L.lg.x : !L.lg.trai && x + w > W - L.lg.x) ? L.lg.y + w * .03 : 0, y = g.goc[0] === 't' ? Math.max(p.y + m + corner, q) : bottom - m - h; // q: né logo ở góc trên
    at(c, x + w / 2, y + h / 2, -.06, () => { c.translate(-w / 2, -h / 2); c.fillStyle = c.strokeStyle = ink; c.shadowColor = g.mau === 'do' ? '#ffffffee' : '#3a0008cc'; c.shadowBlur = 1.3 * u; c.shadowOffsetY = .2 * u; paint(); if (g.mau === 'do') paint() });
  }

  let dauLogo = null;
  function logo(c, W, H, u, s) { // nhãn logo cửa hàng, đặt ở dải viền nên không che mặt
    const h = 5.8 * u * (s.logoCo || 1), w = h * 3.5, x = s.logoO === 'a' ? 2.6 * u : W - 2.6 * u - w, y = s.logoO === 'a' || !s.vien ? 2.6 * u : H - 2.6 * u - h, k = h / 150;
    c.save(); c.shadowColor = '#0005'; c.shadowBlur = u; c.fillStyle = '#fff'; box(c, x, y, w, h, h * .24); c.fill(); c.shadowColor = 'transparent';
    c.fillStyle = LOGO.nen; box(c, x + .3 * u, y + .3 * u, w - .6 * u, h - .6 * u, h * .2); c.fill();
    c.translate(x + w / 2, y + h / 2); c.scale(k * .7, k * .7); c.translate(-386, -116); c.fillStyle = '#fff200'; dauLogo ||= [new Path2D(LOGO.vang), new Path2D(LOGO.den)]; c.fill(dauLogo[0], 'evenodd'); c.fillStyle = '#000'; c.fill(dauLogo[1]); c.restore();
  }
  /* một dải ngang của bức vẽ W x H: mã vẽ vẫn dùng tọa độ của cả bức, chỉ phần trong dải được ghi ra */
  function manh(W, H, y0, h0) {
    const cv = document.createElement('canvas'); cv.width = W; cv.height = h0; const c = cv.getContext('2d'); if (y0) { c.setTransform = (a, b, d, e, x, y) => CanvasRenderingContext2D.prototype.setTransform.call(c, a, b, d, e, x, y - y0); c.setTransform(1, 0, 0, 1, 0, 0) }
    return { width: W, height: H, y0, h0, cv, getContext: () => c };
  }
  /* mẫu hiện đại (maumoi.js): cạnh ngắn = 1000, mẫu tự đặt ảnh, chữ và logo */
  function veMoi(cv, s, k) {
    const c = cv.getContext('2d'), z = Math.min(cv.width, cv.height) / 1000, W = cv.width / z, H = cv.height / z; c.setTransform(1, 0, 0, 1, 0, 0); c.clearRect(0, 0, cv.width, cv.height); c.save(); c.scale(z, z);
    const L = k.ve(c, W, H, s, p => photo(c, s, p), z), r = L.sl; L.t ||= { x: 0, y: H, w: 0, h: 0 }; L.f = { x: L.f ? L.f.x + L.f.w / 2 : W / 2, y: L.f?.y ?? H }; if (!L.sb && L.t.y < L.p.y + L.p.h && L.t.y > L.p.y && L.t.x + L.t.w > L.p.x + 80 && L.t.x < L.p.x + L.p.w - 80) L.sb = L.t.y - 90;
    effect(c, W, H, 10, L, s.fx === 'theo' ? k.fx : s.fx, s.fxN, s.seed); sign(c, s, L, W, H, 8.2); c.restore();
    return { ...r, sx: r.sx * z, sy: r.sy * z, k: r.k * z, cx: r.cx * z, cy: r.cy * z };
  }
  function draw(cv, s) {
    const m = KHUNG.find(x => x.id === s.khung); if (m?.moi) return veMoi(cv, s, m);
    const r = veKhungNgoai(cv, s); if (s.logo) logo(cv.getContext('2d'), cv.width, cv.height, Math.min(cv.width, cv.height) / 100, s); return r;
  }
  const HOA_GOC = [[1, -6, 7, 5.4, 'dao', .2], [1, -14.5, 5, 3.8, 'dao', .9], [1, -5, 16, 3.6, 'dao', .5], [1, -21, 4.4, 2.4, 'dao', .1], [0, 6, -7, 5.4, 'mai', .3], [0, 14.5, -5, 3.8, 'mai', .7], [0, 5, -16, 3.6, 'mai', 0], [0, 21, -4.4, 2.4, 'mai', .5]];
  function veKhungNgoai(cv, s) {
    if (!s.vien) return veTrong(cv, s);
    const W = cv.width, H = cv.height, u = Math.min(W, H) / 100, m = Math.round(7.5 * u), w = Math.round(W - 2 * m), h = Math.round(H - 2 * m), nho = duocNho(cv), c = cv.getContext('2d');
    const nen = c => { fill(c, W, H, lin(c, 0, 0, 0, H, '#c8171c', '#b01118')); branch(c, W + u, -u, 2.35, 62 * u, 'dao', 21); branch(c, -u, H - 3 * u, -.75, 56 * u, 'mai', 12) }, bong = c => { c.shadowColor = '#4a0005aa'; c.shadowBlur = 3 * u; c.shadowOffsetY = u };
    const hoa = (c, phai, x0 = 0, y0 = 0) => { for (const [p, x, y, r, k, a] of HOA_GOC) if (phai === undefined || phai === p) flower(c, (p ? W : 0) + x * u - x0, (y < 0 ? H : 0) + y * u - y0, r * u, k, a) };
    if (nho) { // xem trước: viền, bóng và hoa góc chỉ vẽ một lần
      khungTrong ||= document.createElement('canvas'); if (khungTrong.width !== w || khungTrong.height !== h) { khungTrong.width = w; khungTrong.height = h }
      const o = { width: w, height: h, nho: 1, getContext: () => khungTrong.getContext('2d') }, slack = veTrong(o, s), k = `${W}x${H}`, g = 25 * u, d = 21 * u; slack.m = m; c.setTransform(1, 0, 0, 1, 0, 0);
      c.drawImage(tinh('vien' + k, W, H, q => { nen(q); q.save(); bong(q); q.fillStyle = '#b01118'; q.fillRect(m, m, w, h); q.restore() }), 0, 0); c.drawImage(khungTrong, m, m);
      c.drawImage(tinh('hoa' + k, 2 * g, d, q => { q.save(); q.beginPath(); q.rect(0, 0, g, d); q.clip(); hoa(q, 0, 0, H - d); q.restore(); q.beginPath(); q.rect(g, 0, g, d); q.clip(); hoa(q, 1, W - 2 * g, 0) }), 0, 0, g, d, 0, H - d, g, d); c.drawImage(lopTinh.get('hoa' + k), g, 0, g, d, W - g, 0, g, d); return slack;
    }
    const t0 = cv.y0 === undefined ? 0 : Math.max(0, Math.floor(cv.y0 - m - 9 * u)), t1 = cv.y0 === undefined ? h : Math.min(h, Math.ceil(cv.y0 + cv.h0 - m + 9 * u)), o = manh(w, h, t0, Math.max(1, t1 - t0));
    const slack = veTrong(o, s); slack.m = m; c.setTransform(1, 0, 0, 1, 0, 0); nen(c);
    c.save(); bong(c); if (t1 > t0) c.drawImage(o.cv, m, m + t0); c.restore(); o.cv.width = o.cv.height = 0; hoa(c); return slack;
  }
  function veTrong(cv, s) {
    const W = cv.width, H = cv.height, c = cv.getContext('2d'), u = Math.min(W, H) / 100, k = KHUNG.find(x => x.id === s.khung) || KHUNG[0], L = k.lay(W, H, u);
    c.setTransform(1, 0, 0, 1, 0, 0); c.clearRect(0, 0, W, H);
    const nho = cv.nho || duocNho(cv), fx = s.fx === 'theo' ? k.fx : s.fx, khoa = `${k.id}|${W}x${H}`, tren = c => { c.save(); k.over(c, W, H, u, L); c.restore(); effect(c, W, H, u, L, fx, s.fxN, s.seed) }; let slack;
    if (nho) { c.drawImage(tinh('nen' + khoa, W, H, q => { q.save(); k.bg(q, W, H, u); q.restore() }), 0, 0); slack = photo(c, s, L.p); c.drawImage(tinh(`tren${khoa}|${fx}|${s.fxN}|${s.seed}`, W, H, tren), 0, 0) }
    else { c.save(); k.bg(c, W, H, u); c.restore(); slack = photo(c, s, L.p); tren(c) }
    if (s.logo && (s.logoO === 'a' || !s.vien)) { const n = s.vien ? u / .85 : u, l = s.vien ? 7.5 : 0, k = s.logoCo || 1; L.lg = { trai: s.logoO === 'a', x: (3.4 + 20.3 * k - l) * n, y: (4.6 + 5.8 * k - l) * n } }
    sign(c, s, L, W, H, u);
    const cuoi = s.cuoi.trim(), hai = cuoi.includes('\n');
    if (hai) L.t.h -= 1.6 * u;
    fitText(c, s.chuc, s.fontChuc || { n: 'TP Thien An', w: 400 }, L.t, k.chu, { shadow: k.full ? '#5a0008aa' : 0 });
    if (cuoi) fitText(c, cuoi, { n: 'Be Vietnam Pro', w: 600 }, { x: L.f.x - L.t.w / 2, y: L.f.y - (hai ? 4 : 2.6) * u, w: L.t.w, h: (hai ? 6.6 : 5.2) * u, max: (hai ? 2.55 : 3.1) * u }, k.phu);
    return slack;
  }

  /* ---- màu ảnh ---- */
  /* màu xưa: [phần trộn về xám, đường cong đỏ, xanh lá, xanh dương]. Mỗi đường cong là giá trị tại 0, 64, 128, 192, 255 */
  const PHA = {
    phim: [0, [14, 75, 136, 196, 256], [10, 70, 129, 189, 247], [22, 77, 132, 187, 241]], dentrang: [1, [-9, 62, 132, 202, 272], [-9, 62, 132, 202, 272], [-9, 62, 132, 202, 272]],
    nau: [1, [38, 106, 168, 219, 252], [22, 78, 139, 198, 240], [12, 50, 103, 162, 214]], studio: [1, [12, 58, 134, 206, 250], [11, 55, 130, 202, 246], [10, 51, 124, 195, 238]],
    phai: [.3, [58, 112, 164, 211, 246], [40, 92, 148, 200, 236], [46, 88, 132, 176, 208]], tay: [.5, [34, 98, 166, 222, 254], [26, 84, 146, 204, 243], [24, 76, 130, 186, 226]],
    kodak: [.06, [16, 78, 148, 214, 255], [14, 68, 134, 198, 246], [26, 66, 116, 172, 220]], chieu: [.12, [30, 92, 162, 220, 255], [16, 66, 128, 188, 236], [20, 54, 98, 148, 196]],
  };
  const TONE = [['sang', 'Trắng sáng'], ['hong', 'Hồng xuân'], ['goc', 'Màu gốc'], ['kodak', 'Phim 1990'], ['phai', 'Ảnh phai màu'], ['nau', 'Nâu xưa'], ['tay', 'Tô màu tay'], ['chieu', 'Nắng chiều'], ['studio', 'Đen trắng hiệu ảnh'], ['phim', 'Phim cũ'], ['dentrang', 'Đen trắng']];
  function tone(src, id, light) {
    const cv = document.createElement('canvas'); cv.width = src.width; cv.height = src.height; const c = cv.getContext('2d', { willReadFrequently: src.width * src.height > 4e6 }); c.drawImage(src, 0, 0);
    if (id === 'goc' && !light) return cv; const g = Math.pow(2, -light / 45) * ({ sang: .8, hong: .86, phim: .95, tay: .9 }[id] || 1), lut = new Uint8ClampedArray(256); for (let i = 0; i < 256; i++) lut[i] = 255 * Math.pow(i / 255, g);
    const P = PHA[id], cong = p => { const t = new Uint8ClampedArray(256); for (let i = 0; i < 256; i++) { const x = i / 64, j = Math.min(3, x | 0); t[i] = p[j] + (p[j + 1] - p[j]) * (x - j) } return t }, [A, B, C] = P ? P.slice(1).map(cong) : [], a = P ? Math.round(P[0] * 256) : 0, z = 256 - a;
    for (let y = 0; y < cv.height; y += 512) { const im = c.getImageData(0, y, cv.width, Math.min(512, cv.height - y)), d = im.data, n = d.length; // từng dải để đỡ tốn bộ nhớ
      if (P) for (let i = 0; i < n; i += 4) { const r = lut[d[i]], G = lut[d[i + 1]], b = lut[d[i + 2]], l = r * 77 + G * 150 + b * 29 >> 8; d[i] = A[r * z + l * a >> 8]; d[i + 1] = B[G * z + l * a >> 8]; d[i + 2] = C[b * z + l * a >> 8] }
      else if (id === 'sang') for (let i = 0; i < n; i += 4) { const r = d[i] = lut[d[i]], G = d[i + 1] = lut[d[i + 1]], m = r < G ? r : G; let b = lut[d[i + 2]]; if (b < m) b += (m - b) * .18; d[i + 2] = b * 1.02 }
      else if (id === 'hong') for (let i = 0; i < n; i += 4) { const r = lut[d[i]] * 1.02 + 5, G = lut[d[i + 1]], m = r < G ? r : G; let b = lut[d[i + 2]] * 1.03 + 6; if (b < m) b += (m - b) * .15; d[i] = r; d[i + 1] = G; d[i + 2] = b }
      else for (let i = 0; i < n; i += 4) { d[i] = lut[d[i]]; d[i + 1] = lut[d[i + 1]]; d[i + 2] = lut[d[i + 2]] }
      c.putImageData(im, 0, y) } return cv;
  }
  /* làm rõ nét chi tiết thật của ảnh (tóc, mắt, vải), chừa vùng phẳng để không nổi hạt */
  function net(cv, muc) {
    const w = cv.width, h = cv.height, c = cv.getContext('2d'), L = new Uint8Array(w * h), D = 512;
    for (let y = 0; y < h; y += D) { const d = c.getImageData(0, y, w, Math.min(D, h - y)).data; for (let i = 0, k = y * w; i < d.length; i += 4, k++) L[k] = (d[i] * 77 + d[i + 1] * 150 + d[i + 2] * 29) >> 8 }
    const R = new Float32Array(w * 5), dong = new Int32Array(5).fill(-1);
    const hang = y => { y = y < 0 ? 0 : y >= h ? h - 1 : y; const s = y % 5, o = s * w; if (dong[s] !== y) { dong[s] = y; const p = y * w; for (let x = 0; x < w; x++) { const a = x > 1 ? x - 2 : 0, b = x ? x - 1 : 0, e = x < w - 1 ? x + 1 : x, f = x < w - 2 ? x + 2 : w - 1; R[o + x] = (L[p + a] + L[p + f] + 4 * (L[p + b] + L[p + e]) + 6 * L[p + x]) / 16 } } return o };
    for (let y0 = 0; y0 < h; y0 += D) {
      const im = c.getImageData(0, y0, w, Math.min(D, h - y0)), d = im.data;
      for (let j = 0; j < im.height; j++) { const y = y0 + j, a = hang(y - 2), b = hang(y - 1), m = hang(y), e = hang(y + 1), f = hang(y + 2); for (let x = 0; x < w; x++) { let v = L[y * w + x] - (R[a + x] + R[f + x] + 4 * (R[b + x] + R[e + x]) + 6 * R[m + x]) / 16; const t = Math.abs(v); if (t < 1.5) continue; v *= muc * Math.min(1, (t - 1.5) / 4); v = v > 26 ? 26 : v < -26 ? -26 : v; const q = (j * w + x) * 4; d[q] += v; d[q + 1] += v; d[q + 2] += v } }
      c.putImageData(im, 0, y0);
    }
    return cv;
  }

  /* ---- ảnh mẫu lúc mới mở ---- */
  function mau() {
    const cv = document.createElement('canvas'); cv.width = 1200; cv.height = 1500; const c = cv.getContext('2d');
    fill(c, 1200, 1500, lin(c, 0, 0, 0, 1500, '#e6f6fb', '#fdf6ee'));
    c.fillStyle = '#ffffff'; for (const y of [250, 520]) { box(c, 60, y, 1080, 26, 8); c.fill() }
    ['#9fd3e6', '#f6b7c3', '#ffd98a', '#b9dcc0', '#c9c2ec', '#f3a58f', '#9fd3e6', '#ffd98a'].forEach((k, i) => { c.fillStyle = k; box(c, 110 + i * 128, 110, 74, 140, 14); c.fill(); c.fillStyle = '#ffffffaa'; box(c, 118 + i * 128, 122, 58, 104, 6); c.fill() });
    const face = (x, y, r, skin, smile = 1) => { c.fillStyle = skin; c.beginPath(); c.ellipse(x, y, r * .82, r, 0, 0, TAU); c.fill(); c.strokeStyle = '#5b3428'; c.lineCap = 'round'; c.lineWidth = r * .06; for (const d of [-1, 1]) { c.beginPath(); c.arc(x + d * r * .34, y - r * .02, r * .14, Math.PI * 1.1, Math.PI * 1.9); c.stroke(); dot(c, x + d * r * .5, y + r * .28, r * .14, '#f79a8c88') } c.fillStyle = '#c2423f'; c.beginPath(); c.arc(x, y + r * .34, r * .24 * smile, 0, Math.PI); c.fill() };
    const body = (x, y, w, col, shade) => { c.fillStyle = col; c.beginPath(); c.moveTo(x - w * .16, y); c.bezierCurveTo(x - w * .5, y + 20, x - w * .56, y + 120, x - w * .6, 1500); c.lineTo(x + w * .6, 1500); c.bezierCurveTo(x + w * .56, y + 120, x + w * .5, y + 20, x + w * .16, y); c.fill(); c.fillStyle = shade; c.beginPath(); c.moveTo(x + w * .2, y + 6); c.bezierCurveTo(x + w * .5, y + 20, x + w * .56, y + 120, x + w * .6, 1500); c.lineTo(x + w * .3, 1500); c.fill(); box(c, x - w * .15, y - 26, w * .3, 44, 14); c.fill() };
    // bố
    c.fillStyle = '#f0c4a4'; c.fillRect(330, 760, 90, 110); body(375, 850, 400, '#2f7fb8', '#256a9c'); c.fillStyle = '#33211d'; c.beginPath(); c.ellipse(375, 610, 142, 150, 0, 0, TAU); c.fill(); face(375, 660, 150, '#fbd7bb'); c.fillStyle = '#33211d'; c.beginPath(); c.moveTo(245, 620); c.quadraticCurveTo(290, 480, 420, 500); c.quadraticCurveTo(520, 530, 505, 630); c.quadraticCurveTo(440, 540, 340, 575); c.quadraticCurveTo(270, 590, 245, 620); c.fill();
    c.strokeStyle = '#26262c'; c.lineWidth = 8; for (const d of [-1, 1]) { box(c, 375 + d * 54 - 42, 622, 84, 70, 28); c.fillStyle = '#ffffff40'; c.fill(); c.stroke(); c.beginPath(); c.moveTo(375 + d * 96, 646); c.lineTo(375 + d * 121, 638); c.stroke() } c.beginPath(); c.moveTo(363, 650); c.quadraticCurveTo(375, 641, 387, 650); c.stroke(); // kính
    // mẹ
    const toc = lin(c, 0, 540, 0, 1130, '#54301f', '#8a5133'); // nữ trẻ: tóc dài nâu buông vai, mái thưa
    c.fillStyle = toc; c.beginPath(); c.moveTo(835, 545); c.bezierCurveTo(660, 545, 668, 760, 672, 860); c.bezierCurveTo(674, 960, 640, 1030, 668, 1110); c.lineTo(1002, 1110); c.bezierCurveTo(1030, 1030, 996, 960, 998, 860); c.bezierCurveTo(1002, 760, 1010, 545, 835, 545); c.fill();
    c.fillStyle = '#f7cfb4'; c.fillRect(803, 815, 64, 95); body(835, 895, 320, '#ff7f9c', '#f0637f'); face(835, 720, 134, '#ffe6d3');
    c.strokeStyle = '#5b3428'; c.lineWidth = 6; for (const d of [-1, 1]) for (const [a, b] of [[17, 11], [22, 2]]) { const x = 835 + d * (46 + a * .75), y = 709 + b * .3; c.beginPath(); c.moveTo(x, y); c.lineTo(x + d * a * .55, y - 11 + b * .3); c.stroke() }
    c.fillStyle = toc; for (const d of [-1, 1]) { c.beginPath(); c.moveTo(835 + d * 100, 640); c.bezierCurveTo(835 + d * 128, 760, 835 + d * 92, 880, 835 + d * 116, 985); c.bezierCurveTo(835 + d * 124, 1040, 835 + d * 100, 1080, 835 + d * 112, 1120); c.bezierCurveTo(835 + d * 170, 1090, 835 + d * 184, 1010, 835 + d * 166, 930); c.bezierCurveTo(835 + d * 156, 850, 835 + d * 176, 740, 835 + d * 128, 610); c.fill() }
    c.beginPath(); c.moveTo(714, 735); c.quadraticCurveTo(690, 560, 835, 556); c.quadraticCurveTo(980, 560, 956, 735); c.quadraticCurveTo(940, 668, 905, 640); c.quadraticCurveTo(900, 662, 884, 672); c.quadraticCurveTo(872, 650, 850, 640); c.quadraticCurveTo(838, 664, 812, 674); c.quadraticCurveTo(806, 654, 788, 642); c.quadraticCurveTo(736, 668, 714, 735); c.fill(); flower(c, 948, 628, 36, 'dao', .3);
    // bé
    body(605, 1190, 300, '#ffc62e', '#eda90f'); c.fillStyle = '#33211d'; c.beginPath(); c.ellipse(605, 1015, 112, 112, 0, 0, TAU); c.fill(); for (const d of [-1, 1]) { dot(c, 605 + d * 106, 1072, 27, '#ffe0c8'); dot(c, 605 + d * 108, 1073, 13, '#f3bfa3') } face(605, 1065, 128, '#ffe0c8', 1.2); // bé trai: tóc ngắn, chỏm vểnh
    c.fillStyle = '#33211d'; c.beginPath(); c.moveTo(497, 1050); c.bezierCurveTo(478, 950, 520, 900, 590, 902); c.quadraticCurveTo(592, 872, 622, 862); c.quadraticCurveTo(614, 884, 630, 900); c.quadraticCurveTo(648, 884, 668, 886); c.quadraticCurveTo(656, 898, 664, 914); c.bezierCurveTo(712, 935, 728, 985, 713, 1050); c.quadraticCurveTo(706, 1010, 690, 990); c.quadraticCurveTo(655, 1004, 628, 982); c.quadraticCurveTo(596, 1006, 566, 986); c.quadraticCurveTo(540, 1006, 520, 992); c.quadraticCurveTo(504, 1012, 497, 1050); c.fill();
    // điện thoại mới
    at(c, 770, 1290, .16, () => { c.fillStyle = '#20252e'; box(c, -62, -125, 124, 250, 24); c.fill(); c.fillStyle = lin(c, 0, -110, 0, 110, '#7fd8f2', '#ffd0dc'); box(c, -52, -114, 104, 228, 16); c.fill(); flower(c, 0, 0, 34, 'dao', .2) }); dot(c, 715, 1360, 38, '#ffe0c8');
    return cv;
  }
  const V = { KHUNG, FX, TONE, xoaNho, draw, chuVua: fitText, manh, net, tone, mau, branch, rng, tx, phong, od: false, cong: { TAU, at, dot, box, lin, rng, flower, petal, branch, lantern, firework, coin, lixi, waves, goat, thuPhap } };
  return V;
})();
