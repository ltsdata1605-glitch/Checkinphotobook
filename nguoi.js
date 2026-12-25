/* Tách người khỏi nền ngay trên máy để làm ảnh thẻ. Mô hình nhỏ của MediaPipe, chạy bằng thư viện đã có sẵn cho dò gương mặt. */
const Nguoi = (() => {
  let san = null; const nap = u => new Promise((ok, k) => { const s = document.createElement('script'); s.src = u; s.onload = ok; s.onerror = () => { s.remove(); k(Error('nap')) }; document.head.append(s) });
  const mo = () => san ||= (async () => {
    const { tf } = await Dep.mo(); if (typeof NGUOI_MODEL === 'undefined') await nap('vendor/nguoi-model.js');
    const b = Uint8Array.from(atob(NGUOI_MODEL.b), c => c.charCodeAt(0)), h = new Uint16Array(b.buffer), f = Float32Array.from(h, v => { const e = v >> 10 & 31, m = v & 1023; return (v >> 15 ? -1 : 1) * (e ? 2 ** (e - 15) * (1 + m / 1024) : 2 ** -14 * m / 1024) });
    const T = ([o, ...s]) => tf.tensor(f.subarray(o, o + s.reduce((a, b) => a * b, 1)), s);
    return { tf, op: NGUOI_MODEL.op.map(o => 'cdt'.includes(o[0]) ? [...o.slice(0, 4), T(o[4]), T(o[5])] : o) };
  })().catch(e => { san = null; throw e });
  const SO = 256;
  async function mat(cv) { // trả về độ "là người" 0..1, ô vuông 256 x 256
    const { tf, op } = await mo(), t = tf.tidy(() => {
      const x = tf.image.resizeBilinear(tf.browser.fromPixels(cv), [SO, SO], false, true).toFloat().div(255), v = { 0: tf.stack([x, x.reverse(1)]) };
      for (const [k, o, a, b, w, s] of op) v[o] = k === 'c' ? tf.conv2d(v[a], w, b, 'same').add(s) : k === 'd' ? tf.depthwiseConv2d(v[a], w, b, 'same').add(s) : k === 't' ? tf.conv2dTranspose(v[a], w, [2, SO, SO, 1], 2, 'same').add(s)
        : k === 's' ? tf.image.resizeBilinear(v[a], [v[a].shape[1] * 2, v[a].shape[2] * 2], false, true) : k === 'r' ? tf.relu(v[a]) : k === 'h' ? v[a].mul(tf.relu6(v[a].add(3))).div(6) : k === 'l' ? tf.sigmoid(v[a]) : k === 'g' ? v[a].mean([1, 2], true) : k === '+' ? v[a].add(v[b]) : v[a].mul(v[b]);
      const [p, q] = tf.unstack(v[op.at(-1)[1]]); return p.add(q.reverse(1)).div(2).flatten();
    });
    try { return await t.data() } finally { t.dispose() }
  }
  /* trung bình trong hộp bán kính r */
  function hop(a, w, h, r) {
    const t = new Float32Array(w * h), o = new Float32Array(w * h);
    for (let y = 0; y < h; y++) { let s = 0; const k = y * w; for (let x = -r; x < w; x++) { if (x + r < w) s += a[k + x + r]; if (x - r - 1 >= 0) s -= a[k + x - r - 1]; if (x >= 0) t[k + x] = s / (Math.min(w - 1, x + r) - Math.max(0, x - r) + 1) } }
    const s = new Float64Array(w); for (let y = -r; y < h; y++) { if (y + r < h) for (let x = 0, k = (y + r) * w; x < w; x++) s[x] += t[k + x]; if (y - r - 1 >= 0) for (let x = 0, k = (y - r - 1) * w; x < w; x++) s[x] -= t[k + x]; if (y >= 0) { const n = Math.min(h - 1, y + r) - Math.max(0, y - r) + 1; for (let x = 0, k = y * w; x < w; x++) o[k + x] = s[x] / n } }
    return o;
  }
  /* bám mép theo màu ảnh (guided filter 3 kênh) để viền tóc, vai khớp với ảnh thật */
  function bam(I, p, w, h, r, eps) {
    const n = w * h, nh = (a, b) => { const o = new Float32Array(n); for (let i = 0; i < n; i++) o[i] = a[i] * b[i]; return o }, m = I.map(a => hop(a, w, h, r)), mp = hop(p, w, h, r), cp = I.map(a => hop(nh(a, p), w, h, r)), S = [[0, 0], [0, 1], [0, 2], [1, 1], [1, 2], [2, 2]].map(([i, j]) => { const c = hop(nh(I[i], I[j]), w, h, r); for (let k = 0; k < n; k++) c[k] -= m[i][k] * m[j][k]; return c });
    const A = [0, 1, 2].map(() => new Float32Array(n)), b = new Float32Array(n);
    for (let k = 0; k < n; k++) {
      const a = S[0][k] + eps, B = S[1][k], c = S[2][k], d = S[3][k] + eps, e = S[4][k], f = S[5][k] + eps, x = d * f - e * e, y = c * e - B * f, z = B * e - c * d, D = a * x + B * y + c * z, v = [0, 1, 2].map(i => cp[i][k] - m[i][k] * mp[k]);
      const q0 = (x * v[0] + y * v[1] + z * v[2]) / D, q1 = (y * v[0] + (a * f - c * c) * v[1] + (B * c - a * e) * v[2]) / D, q2 = (z * v[0] + (B * c - a * e) * v[1] + (a * d - B * B) * v[2]) / D;
      A[0][k] = q0; A[1][k] = q1; A[2][k] = q2; b[k] = mp[k] - q0 * m[0][k] - q1 * m[1][k] - q2 * m[2][k];
    }
    const ma = A.map(a => hop(a, w, h, r)), mb = hop(b, w, h, r), o = new Float32Array(n); for (let k = 0; k < n; k++) o[k] = Math.min(1, Math.max(0, ma[0][k] * I[0][k] + ma[1][k] * I[1][k] + ma[2][k] * I[2][k] + mb[k])); return o;
  }
  /* cv: vùng ảnh quanh người. Trả về mặt nạ {a: độ đục, nen: màu nền cũ, w, h} cỡ vừa, dùng lại cho bản nét cao */
  async function tach(cv) {
    const z = Math.min(1, 720 / Math.max(cv.width, cv.height)), w = Math.max(8, Math.round(cv.width * z)), h = Math.max(8, Math.round(cv.height * z)), t = document.createElement('canvas'); t.width = w; t.height = h; const c = t.getContext('2d', { willReadFrequently: true }); c.imageSmoothingQuality = 'high'; c.drawImage(cv, 0, 0, w, h);
    const M = await mat(t), d = c.getImageData(0, 0, w, h).data, n = w * h, I = [0, 1, 2].map(k => { const o = new Float32Array(n); for (let i = 0; i < n; i++) o[i] = d[i * 4 + k] / 255; return o }), p = new Float32Array(n); t.width = 0;
    for (let y = 0; y < h; y++) { const v = Math.min(SO - 1.001, Math.max(0, (y + .5) * SO / h - .5)), v0 = v | 0, fv = v - v0; for (let x = 0; x < w; x++) { const u = Math.min(SO - 1.001, Math.max(0, (x + .5) * SO / w - .5)), u0 = u | 0, fu = u - u0, q = v0 * SO + u0; p[y * w + x] = (M[q] * (1 - fu) + M[q + 1] * fu) * (1 - fv) + (M[q + SO] * (1 - fu) + M[q + SO + 1] * fu) * fv } }
    const r = Math.max(4, Math.round(Math.max(w, h) / 90)), g = bam(I, p, w, h, r, 2e-4), a = new Float32Array(n);
    for (let i = 0; i < n; i++) { const v = Math.min(1, Math.max(0, (g[i] - .12) / .76)); a[i] = v * v * (3 - 2 * v) }
    /* màu nền cũ quanh mép, để khử ánh màu nền dính vào tóc và vai */
    const W = new Float32Array(n); for (let i = 0; i < n; i++) W[i] = p[i] < .08 && a[i] < .05 ? 1 : 0; const nen = [0, 1, 2].map(() => new Float32Array(n)), rs = [r * 2, r * 6, r * 20, Math.max(w, h)], xong = new Uint8Array(n);
    for (const R of rs) { const ww = hop(W, w, h, R); const cs = I.map(k => { const o = new Float32Array(n); for (let i = 0; i < n; i++) o[i] = k[i] * W[i]; return hop(o, w, h, R) }); for (let i = 0; i < n; i++) if (!xong[i] && ww[i] > .02) { xong[i] = 1; for (let k = 0; k < 3; k++) nen[k][i] = cs[k][i] / ww[i] } }
    let co = 0, vien = 0; for (let i = 0; i < n; i++) co += a[i] > .5; for (let i = 0; i < n; i++) if (!xong[i]) for (let k = 0; k < 3; k++) nen[k][i] = I[k][i]; return { a, nen, w, h, phan: co / n };
  }
  /* thay nền: chỉ đổi phần không phải người */
  function thay(cv, m, mau) {
    const W = cv.width, H = cv.height, c = cv.getContext('2d', { willReadFrequently: true }), k = [1, 3, 5].map(i => parseInt(mau.slice(i, i + 2), 16)), { a, nen, w, h } = m;
    for (let y0 = 0; y0 < H; y0 += 256) {
      const im = c.getImageData(0, y0, W, Math.min(256, H - y0)), d = im.data;
      for (let j = 0; j < im.height; j++) { const v = Math.min(h - 1.001, Math.max(0, (y0 + j + .5) * h / H - .5)), v0 = v | 0, fv = v - v0; for (let x = 0; x < W; x++) {
        const u = Math.min(w - 1.001, Math.max(0, (x + .5) * w / W - .5)), u0 = u | 0, fu = u - u0, q = v0 * w + u0, g = z => (z[q] * (1 - fu) + z[q + 1] * fu) * (1 - fv) + (z[q + w] * (1 - fu) + z[q + w + 1] * fu) * fv, A = g(a); if (A > .995) continue;
        const o = (j * W + x) * 4, t = Math.min(1, A * 2.2); for (let e = 0; e < 3; e++) { const s = A > .004 ? d[o + e] + (1 - A) * (k[e] - g(nen[e]) * 255) : k[e]; d[o + e] = k[e] + (s - k[e]) * t }
      } }
      c.putImageData(im, 0, y0);
    }
    return cv;
  }
  return { tach, thay };
})();
