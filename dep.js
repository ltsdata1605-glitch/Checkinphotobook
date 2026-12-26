/* Làm đẹp ngay trên máy: xóa khuyết điểm, giảm quầng thâm, mịn da, sáng da. Không đổi hình dáng gương mặt, không gửi ảnh đi đâu. */
const Dep = (() => {
  const nap = u => new Promise((ok, k) => { const s = document.createElement('script'); s.src = u; s.onload = ok; s.onerror = () => { s.remove(); k(Error('nap')) }; document.head.append(s) });
  let san = null;
  const mo = () => san ||= (async () => {
    await Promise.all([window.faceapi || nap('vendor/face-api.js'), window.MAT_MODEL || nap('vendor/face-model.js')]);
    const f = window.faceapi; await f.tf.ready();
    for (const [net, ten] of [[f.nets.tinyFaceDetector, 'tiny_face_detector_model'], [f.nets.faceLandmark68Net, 'face_landmark_68_model']]) {
      const o = MAT_MODEL[ten], b = Uint8Array.from(atob(o.b), c => c.charCodeAt(0));
      net.loadFromWeightMap(f.tf.io.decodeWeights(b.buffer, o.m.flatMap(x => x.weights)));
    }
    return f;
  })().catch(e => { san = null; throw e });
  /* tọa độ trả về theo tỉ lệ 0..1 để dùng lại cho mọi cỡ ảnh */
  async function tim(src, co = [608]) { // co: cạnh ảnh đưa vào bộ dò, bội số của 32
    const f = await mo(), W = src.width, H = src.height, tat = [];
    for (const inputSize of co) { tat.push(...await f.detectAllFaces(src, new f.TinyFaceDetectorOptions({ inputSize, scoreThreshold: .5 })).withFaceLandmarks()); await new Promise(r => setTimeout(r)) }
    const r = []; for (const q of tat.sort((a, b) => b.detection.score - a.detection.score)) { const b = q.detection.box; if (!r.some(o => { const e = o.detection.box, w = Math.min(b.right, e.right) - Math.max(b.left, e.left), h = Math.min(b.bottom, e.bottom) - Math.max(b.top, e.top); return w > 0 && h > 0 && w * h > .35 * Math.min(b.area, e.area) })) r.push(q) }
    return r.map(q => q.landmarks.positions.map(p => [p.x / W, p.y / H]));
  }
  function mo2(a, w, h, r) { // làm nhòe hộp, O(n)
    const t = new Float32Array(a.length), o = new Float32Array(a.length); r = Math.max(1, Math.round(r));
    for (let y = 0; y < h; y++) { let s = 0, n = 0; const i = y * w; for (let x = 0; x < Math.min(r, w); x++) { s += a[i + x]; n++ } for (let x = 0; x < w; x++) { if (x + r < w) { s += a[i + x + r]; n++ } if (x - r - 1 >= 0) { s -= a[i + x - r - 1]; n-- } t[i + x] = s / n } }
    for (let x = 0; x < w; x++) { let s = 0, n = 0; for (let y = 0; y < Math.min(r, h); y++) { s += t[y * w + x]; n++ } for (let y = 0; y < h; y++) { if (y + r < h) { s += t[(y + r) * w + x]; n++ } if (y - r - 1 >= 0) { s -= t[(y - r - 1) * w + x]; n-- } o[y * w + x] = s / n } }
    return o;
  }
  const vungMat = (p, no = 1) => { const may = [(p[19][0] + p[24][0]) / 2, (p[19][1] + p[24][1]) / 2], cam = p[8], len = [(may[0] - cam[0]) * .3 * no, (may[1] - cam[1]) * .3 * no]; return [...p.slice(0, 17), ...[26, 25, 24, 19, 18, 17].map((i, k) => { const g = [.55, .85, 1, 1, .85, .55][k]; return [p[i][0] + len[0] * g, p[i][1] + len[1] * g] })] };

  /* giảm quầng thâm: kéo sắc độ dưới mắt về gần sắc độ gò má, giữ nguyên vân da */
  function quang(d, w, h, p, fw, muc) {
    for (const [a, b, ma] of [[36, 39, 31], [42, 45, 35]]) {
      const x = (p[a][0] + p[b][0]) / 2, y = (p[a][1] + p[b][1]) / 2, ux = p[b][0] - p[a][0], uy = p[b][1] - p[a][1], L = Math.hypot(ux, uy); if (L < 8) continue;
      const ex = ux / L, ey = uy / L, nx = -ey, ny = ex, cx = x + nx * L * .52, cy = y + ny * L * .52, gx = x + nx * L * 1.05, gy = y + ny * L * 1.05;
      const tb = (X, Y, R) => { const s = [0, 0, 0]; let n = 0; for (let j = Math.max(0, Y - R | 0); j < Math.min(h, Y + R); j++) for (let i = Math.max(0, X - R | 0); i < Math.min(w, X + R); i++) { const q = (j * w + i) * 4; s[0] += d[q]; s[1] += d[q + 1]; s[2] += d[q + 2]; n++ } return n ? s.map(v => v / n) : null };
      const toi = tb(cx, cy, L * .14), sang = tb(gx, gy, L * .16); if (!toi || !sang) continue;
      const them = sang.map((v, k) => Math.max(0, Math.min(38, v - toi[k])) * muc * .85), R = L * .75;
      for (let j = Math.max(0, cy - R | 0); j < Math.min(h, cy + R); j++) for (let i = Math.max(0, cx - R | 0); i < Math.min(w, cx + R); i++) {
        const X = ((i - cx) * ex + (j - cy) * ey) / (L * .62), Y = ((i - cx) * nx + (j - cy) * ny) / (L * .25), e = X * X + Y * Y; if (e >= 1) continue;
        const m = (1 - e) * (1 - e) * (1 + 2 * e), q = (j * w + i) * 4; for (let k = 0; k < 3; k++) d[q + k] += them[k] * m;
      }
    }
  }

  /* xóa một chấm: lấy mảng da sạch cạnh đó, chỉnh màu cho khớp mép rồi hòa vào */
  function xoa(c, W, H, x, y, r) {
    r = Math.max(2, r); const V = Math.ceil(r * 4.2), x0 = Math.max(0, Math.floor(x - V)), y0 = Math.max(0, Math.floor(y - V)), w = Math.min(W, Math.ceil(x + V)) - x0, h = Math.min(H, Math.ceil(y + V)) - y0; if (w < 6 || h < 6) return;
    const im = c.getImageData(x0, y0, w, h), d = im.data, g = new Uint8ClampedArray(d), X = x - x0, Y = y - y0, N = 28, vong = [];
    const lay = (a, b, k) => g[(Math.min(h - 1, Math.max(0, Math.round(b))) * w + Math.min(w - 1, Math.max(0, Math.round(a)))) * 4 + k];
    const em = (a, b, k) => (lay(a, b, k) * 2 + lay(a + 1, b, k) + lay(a - 1, b, k) + lay(a, b + 1, k) + lay(a, b - 1, k)) / 6;
    for (let i = 0; i < N; i++) { const a = i * 2 * Math.PI / N; vong.push([Math.cos(a) * r, Math.sin(a) * r]) }
    let tot = null;
    for (const xa of [2.2, 2.9]) for (let i = 0; i < 12; i++) {
      const a = i * Math.PI / 6, ox = Math.cos(a) * r * xa, oy = Math.sin(a) * r * xa; if (X + ox - r < 0 || Y + oy - r < 0 || X + ox + r >= w || Y + oy + r >= h) continue;
      let e = 0; const t = [0, 0, 0], tt = [0, 0, 0]; for (const [p, q] of vong) for (let k = 0; k < 3; k++) { const v = em(X + ox + p, Y + oy + q, k) - em(X + p, Y + q, k); t[k] += v; tt[k] += v * v }
      for (let k = 0; k < 3; k++) e += tt[k] / N + (t[k] / N) ** 2 * .35;
      let s = 0, s2 = 0, n = 0; for (let j = -4; j <= 4; j++) for (let i2 = -4; i2 <= 4; i2++) if (i2 * i2 + j * j <= 16) { const v = lay(X + ox + i2 * r / 4, Y + oy + j * r / 4, 1); s += v; s2 += v * v; n++ } e += (s2 / n - (s / n) ** 2) * 2;
      if (!tot || e < tot.e) tot = { e, ox, oy };
    }
    if (!tot) return; const lech = vong.map(([p, q]) => [0, 1, 2].map(k => em(X + p, Y + q, k) - em(X + tot.ox + p, Y + tot.oy + q, k)));
    for (let j = Math.floor(-r); j <= r; j++) for (let i = Math.floor(-r); i <= r; i++) {
      const px = Math.round(X) + i, py = Math.round(Y) + j, D = Math.hypot(px - X, py - Y); if (D > r || px < 0 || py < 0 || px >= w || py >= h) continue;
      let sw = 0; const s = [0, 0, 0]; vong.forEach(([p, q], z) => { const u = 1 / ((px - X - p) ** 2 + (py - Y - q) ** 2 + .5); sw += u; for (let k = 0; k < 3; k++) s[k] += lech[z][k] * u });
      const m = Math.min(1, (1 - D / r) / .28), al = m * m * (3 - 2 * m), o = (py * w + px) * 4; for (let k = 0; k < 3; k++) d[o + k] += (lay(px + tot.ox, py + tot.oy, k) + s[k] / sw - d[o + k]) * al;
    }
    c.putImageData(im, x0, y0);
  }

  /* tự tìm mụn, vết thâm nhỏ trên da mặt; chừa nốt ruồi đậm vì đó là nét riêng của khách */
  function timMun(src, mat) {
    const W = src.width, H = src.height, c = src.getContext('2d', { willReadFrequently: true }), kq = [];
    for (const m0 of mat) {
      const p = m0.map(q => [q[0] * W, q[1] * H]), fw = Math.hypot(p[16][0] - p[0][0], p[16][1] - p[0][1]); if (fw < 90) continue;
      const v = vungMat(p, .8), x0 = Math.max(0, Math.floor(Math.min(...v.map(q => q[0])))), y0 = Math.max(0, Math.floor(Math.min(...v.map(q => q[1])))), w = Math.min(W, Math.ceil(Math.max(...v.map(q => q[0])))) - x0, h = Math.min(H, Math.ceil(Math.max(...v.map(q => q[1])))) - y0, n = w * h; if (w < 40 || h < 40) continue;
      const mc = document.createElement('canvas'); mc.width = w; mc.height = h; const m = mc.getContext('2d', { willReadFrequently: true }); m.translate(-x0, -y0); m.lineJoin = m.lineCap = 'round';
      const ve = (a, dong) => { m.beginPath(); a.forEach((q, i) => m[i ? 'lineTo' : 'moveTo'](q[0], q[1])); if (dong) m.closePath() };
      ve(v, 1); m.fill(); m.globalCompositeOperation = 'destination-out'; ve(v, 1); m.lineWidth = fw * .1; m.stroke();
      for (const [a, b, d, k] of [[36, 42, 1, .13], [42, 48, 1, .13], [48, 60, 1, .09], [17, 22, 0, .13], [22, 27, 0, .13], [31, 36, 0, .11]]) { ve(p.slice(a, b), d); m.lineWidth = fw * k; m.stroke(); if (d) m.fill() }
      const md = m.getImageData(0, 0, w, h).data, d = c.getImageData(x0, y0, w, h).data, G = new Float32Array(n), Rg = new Float32Array(n);
      for (let i = 0; i < n; i++) { G[i] = d[i * 4 + 1] * .75 + d[i * 4 + 2] * .25; Rg[i] = d[i * 4] - d[i * 4 + 1] }
      const n1 = mo2(G, w, h, fw * .006), n2 = mo2(mo2(G, w, h, fw * .03), w, h, fw * .03), r1 = mo2(Rg, w, h, fw * .006), r2 = mo2(mo2(Rg, w, h, fw * .03), w, h, fw * .03);
      const D = new Float32Array(n), mau = [], gs = [], rs = []; for (let i = 0; i < n; i++) { D[i] = n2[i] - n1[i] + Math.max(0, r1[i] - r2[i]) * .6; if (i % 7 === 0 && md[i * 4 + 3] > 250) { mau.push(Math.abs(D[i])); gs.push(n1[i]); rs.push(r1[i]) } }
      if (mau.length < 50) continue; const giua = a => a.sort((x, y) => x - y)[a.length >> 1], Gm = giua(gs), Rm = giua(rs); mau.sort((a, b) => a - b); const ng = Math.max(6.5, mau[mau.length >> 1] * 1.4826 * 3.2), da = new Uint8Array(n), ds = [];
      for (let i = 0; i < n; i++) if (!da[i] && D[i] > ng && md[i * 4 + 3] > 250) {
        const st = [i]; da[i] = 1; let s = 0, ax = 1e9, bx = -1, ay = 1e9, by = -1, dinh = 0;
        while (st.length) { const j = st.pop(), X = j % w, Y = j / w | 0; s++; dinh = Math.max(dinh, n2[j] - n1[j]); ax = Math.min(ax, X); bx = Math.max(bx, X); ay = Math.min(ay, Y); by = Math.max(by, Y); for (const k of [X && j - 1, X < w - 1 && j + 1, Y && j - w, Y < h - 1 && j + w]) if (k && !da[k] && D[k] > ng * .7) { da[k] = 1; st.push(k) } }
        const bw = bx - ax + 1, bh = by - ay + 1, to = Math.max(bw, bh);
        if (to > fw * .075 || to < fw * .009 || to / Math.min(bw, bh) > 2.6 || s < bw * bh * .4 || dinh > 62) continue;
        // quanh vết phải là da phẳng: loại sợi tóc, râu, nếp nhăn, bóng
        const mx = (ax + bx) / 2, my = (ay + by) / 2, vr = to * .5 + fw * .028; let a1 = 0, a2 = 0, ar = 0, lech = 0; for (let k = 0; k < 16; k++) { const X = Math.min(w - 1, Math.max(0, Math.round(mx + Math.cos(k * Math.PI / 8) * vr))), Y = Math.min(h - 1, Math.max(0, Math.round(my + Math.sin(k * Math.PI / 8) * vr))), j = Y * w + X; a1 += n1[j]; a2 += n1[j] * n1[j]; ar += r1[j]; if (n1[j] < Gm * .72) lech++ }
        a1 /= 16; ar /= 16; if (a1 < Gm * .78 || Math.abs(ar - Rm) > 24 || lech > 3 || Math.sqrt(Math.max(0, a2 / 16 - a1 * a1)) > Gm * .2) continue;
        ds.push([(ax + bx) / 2 + x0, (ay + by) / 2 + y0, to * .5 + fw * .011, dinh]);
      }
      kq.push(...ds.sort((a, b) => b[3] - a[3]).slice(0, 60).map(q => [q[0] / W, q[1] / H, q[2] / W]));
    }
    return kq;
  }

  function motMat(c, p, W, H, o) {
    const fw = Math.hypot(p[16][0] - p[0][0], p[16][1] - p[0][1]); if (fw < 24) return;
    const vien = vungMat(p);
    const x0 = Math.max(0, Math.floor(Math.min(...vien.map(q => q[0])) - fw * .08)), y0 = Math.max(0, Math.floor(Math.min(...vien.map(q => q[1])) - fw * .08)), x1 = Math.min(W, Math.ceil(Math.max(...vien.map(q => q[0])) + fw * .08)), y1 = Math.min(H, Math.ceil(Math.max(...vien.map(q => q[1])) + fw * .08)), w = x1 - x0, h = y1 - y0, n = w * h;
    if (w < 8 || h < 8) return;
    const mc = document.createElement('canvas'); mc.width = w; mc.height = h; const m = mc.getContext('2d', { willReadFrequently: true }); m.translate(-x0, -y0); m.lineJoin = m.lineCap = 'round';
    const da = (a, dong) => { m.beginPath(); a.forEach((q, i) => m[i ? 'lineTo' : 'moveTo'](q[0], q[1])); if (dong) m.closePath() };
    m.fillStyle = m.strokeStyle = '#fff'; da(vien, 1); m.fill();
    m.globalCompositeOperation = 'destination-out';
    for (const [a, b, d, k] of [[36, 42, 1, .075], [42, 48, 1, .075], [48, 60, 1, .045], [17, 22, 0, .09], [22, 27, 0, .09], [31, 36, 0, .06]]) { da(p.slice(a, b), d); m.lineWidth = fw * k; m.stroke(); if (d) m.fill() }
    const md = m.getImageData(0, 0, w, h).data, im = c.getImageData(x0, y0, w, h), d = im.data; let A = new Float32Array(n);
    // màu da của chính người này: bỏ qua tóc, kính, râu, bóng tối
    const cb = [], cr = [], ys = []; for (let i = 0; i < n; i += Math.max(1, n / 4000 | 0)) if (md[i * 4 + 3] > 200) { const r = d[i * 4], g = d[i * 4 + 1], b = d[i * 4 + 2]; ys.push(.3 * r + .59 * g + .11 * b); cb.push(b - g); cr.push(r - g) }
    if (ys.length < 20) return; const giua = a => a.sort((x, y) => x - y)[a.length >> 1], Y = giua(ys), B = giua(cb), R = giua(cr);
    for (let i = 0; i < n; i++) { const a = md[i * 4 + 3] / 255; if (!a) continue; const r = d[i * 4], g = d[i * 4 + 1], b = d[i * 4 + 2], y = .3 * r + .59 * g + .11 * b, e = ((b - g - B) ** 2 + (r - g - R) ** 2) / (2 * 20 * 20); A[i] = a * Math.exp(-e) * Math.min(1, Math.max(0, (y / Y - .4) / .25)) }
    A = mo2(mo2(A, w, h, fw * .012), w, h, fw * .012);
    if (o.tham) quang(d, w, h, p.map(q => [q[0] - x0, q[1] - y0]), fw, o.tham / 100);
    if (o.min) {
    const t = o.min / 100, phu = .35 + .6 * t, eps = .025 + .055 * t, van = .5 - .27 * t, r = fw * .04, r1 = Math.max(1, fw * .006), E = (eps * 255) ** 2;
    for (let k = 0; k < 3; k++) {
      const I = new Float32Array(n), I2 = new Float32Array(n); for (let i = 0; i < n; i++) { I[i] = d[i * 4 + k]; I2[i] = I[i] * I[i] }
      const M = mo2(I, w, h, r), V = mo2(I2, w, h, r), a = new Float32Array(n), b = new Float32Array(n); for (let i = 0; i < n; i++) { const v = Math.max(0, V[i] - M[i] * M[i]); a[i] = v / (v + E); b[i] = M[i] * (1 - a[i]) }
      const ma = mo2(a, w, h, r), mb = mo2(b, w, h, r), nh = mo2(I, w, h, r1);
      for (let i = 0; i < n; i++) if (A[i] > .003) { const q = ma[i] * I[i] + mb[i] + van * (I[i] - nh[i]) * (1 - ma[i]); d[i * 4 + k] = I[i] + (q - I[i]) * A[i] * phu }
    }
    }
    if (o.sang) { const g = o.sang / 100 * .34; for (let i = 0; i < n; i++) if (A[i] > .003) for (let k = 0; k < 3; k++) { const v = d[i * 4 + k] / 255; d[i * 4 + k] = 255 * (v + v * (1 - v) * g * A[i] * (k === 1 ? 1 : 1.04)) } }
    c.putImageData(im, x0, y0);
  }
  /* mặt quá lớn: tính phần thay đổi ở cỡ vừa rồi cộng vào ảnh gốc, nên giữ trọn chi tiết và không cạn bộ nhớ */
  function matTo(c, p, W, H, o) {
    const fw = Math.hypot(p[16][0] - p[0][0], p[16][1] - p[0][1]), k = 900 / fw; if (k >= 1) return motMat(c, p, W, H, o);
    const X = p.map(q => q[0]), Y = p.map(q => q[1]), x0 = Math.max(0, Math.floor(Math.min(...X) - fw * .3)), y0 = Math.max(0, Math.floor(Math.min(...Y) - fw * .7)), w = Math.min(W, Math.ceil(Math.max(...X) + fw * .3)) - x0, h = Math.min(H, Math.ceil(Math.max(...Y) + fw * .3)) - y0, s = document.createElement('canvas'), a = s.width = Math.round(w * k), b = s.height = Math.round(h * k), t = s.getContext('2d', { willReadFrequently: true });
    t.imageSmoothingQuality = 'high'; t.drawImage(c.canvas, x0, y0, w, h, 0, 0, a, b); const g = t.getImageData(0, 0, a, b).data; motMat(t, p.map(q => [(q[0] - x0) * a / w, (q[1] - y0) * b / h]), a, b, o); const e = t.getImageData(0, 0, a, b).data, D = new Int16Array(a * b * 3); for (let i = 0; i < a * b; i++) for (let q = 0; q < 3; q++) D[i * 3 + q] = e[i * 4 + q] - g[i * 4 + q]; s.width = s.height = 0;
    for (let y = 0; y < h; y += 256) {
      const n = Math.min(256, h - y), im = c.getImageData(x0, y0 + y, w, n), d = im.data;
      for (let j = 0; j < n; j++) { const v = Math.min(b - 1.001, Math.max(0, (y + j + .5) * b / h - .5)), v0 = v | 0, fv = v - v0; for (let i = 0; i < w; i++) { const u = Math.min(a - 1.001, Math.max(0, (i + .5) * a / w - .5)), u0 = u | 0, fu = u - u0, q = (v0 * a + u0) * 3, r = q + a * 3, z = (j * w + i) * 4; for (let m = 0; m < 3; m++) { const f = (D[q + m] * (1 - fu) + D[q + 3 + m] * fu) * (1 - fv) + (D[r + m] * (1 - fu) + D[r + 3 + m] * fu) * fv; if (f) d[z + m] += f } } }
      c.putImageData(im, x0, y0 + y);
    }
  }
  /* o: {min, sang, tham: 0..100, mun: danh sách chấm tự tìm, cham: chấm nhân viên bấm} */
  function lam(src, mat, o) {
    const W = src.width, H = src.height, r = document.createElement('canvas'); r.width = W; r.height = H; const c = r.getContext('2d', { willReadFrequently: true }); c.drawImage(src, 0, 0);
    for (const q of [...(o.mun || []), ...(o.cham || [])]) if (q[2] > 0) xoa(c, W, H, q[0] * W, q[1] * H, q[2] * W);
    if (o.min || o.sang || o.tham) for (const p of mat) matTo(c, p.map(q => [q[0] * W, q[1] * H]), W, H, o);
    return r;
  }
  return { tim, timMun, lam, mo };
})();
