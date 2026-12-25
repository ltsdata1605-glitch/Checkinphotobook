/* Làm mịn da: chỉ trong vùng mặt, chừa mắt, lông mày, môi, mũi, tóc, kính. Không đổi hình dáng. Chạy ngay trên máy. */
const Mat = (() => {
  const LIB = 'https://cdn.jsdelivr.net/npm/@vladmandic/face-api@1.7.15/dist/face-api.js';
  const MUC = { nhe: [.55, .035, .45], vua: [.8, .05, .35], manh: [.95, .075, .25] }; // [độ phủ, ngưỡng cạnh, vân da giữ lại]
  const nap = u => new Promise((ok, k) => { const s = document.createElement('script'); s.src = u; s.onload = ok; s.onerror = () => { s.remove(); k(Error('nap')) }; document.head.append(s) });
  let san = null; const nho = new WeakMap();
  const mo = () => san ||= (async () => {
    await Promise.all([window.faceapi || nap(LIB), window.MAT_MODEL || nap('mat-model.js')]);
    const f = window.faceapi; await f.tf.ready();
    for (const [net, ten] of [[f.nets.tinyFaceDetector, 'tiny_face_detector_model'], [f.nets.faceLandmark68Net, 'face_landmark_68_model']]) {
      const o = MAT_MODEL[ten], b = Uint8Array.from(atob(o.b), c => c.charCodeAt(0));
      net.loadFromWeightMap(f.tf.io.decodeWeights(b.buffer, o.m.flatMap(x => x.weights)));
    }
    return f;
  })().catch(e => { san = null; throw e });
  async function tim(src) {
    if (nho.has(src)) return nho.get(src);
    const f = await mo(), k = Math.min(1, 1600 / Math.max(src.width, src.height)), c = document.createElement('canvas'); c.width = Math.round(src.width * k); c.height = Math.round(src.height * k); const x = c.getContext('2d'); x.imageSmoothingQuality = 'high'; x.drawImage(src, 0, 0, c.width, c.height);
    // dò ở nhiều cỡ để bắt cả mặt lớn lẫn mặt nhỏ trong ảnh đông người, rồi bỏ kết quả trùng
    const tat = []; for (const inputSize of [224, 416, 800]) tat.push(...await f.detectAllFaces(c, new f.TinyFaceDetectorOptions({ inputSize, scoreThreshold: .5 })).withFaceLandmarks());
    const r = []; for (const q of tat.sort((a, b) => b.detection.score - a.detection.score)) { const b = q.detection.box; if (!r.some(o => { const e = o.detection.box, w = Math.min(b.right, e.right) - Math.max(b.left, e.left), h = Math.min(b.bottom, e.bottom) - Math.max(b.top, e.top); return w > 0 && h > 0 && w * h > .35 * Math.min(b.area, e.area) })) r.push(q) }
    const m = r.map(q => q.landmarks.positions.map(p => [p.x / k, p.y / k])); nho.set(src, m); return m;
  }
  function mo2(a, w, h, r) { // làm nhòe hộp, O(n)
    const t = new Float32Array(a.length), o = new Float32Array(a.length); r = Math.max(1, Math.round(r));
    for (let y = 0; y < h; y++) { let s = 0, n = 0; const i = y * w; for (let x = 0; x < Math.min(r, w); x++) { s += a[i + x]; n++ } for (let x = 0; x < w; x++) { if (x + r < w) { s += a[i + x + r]; n++ } if (x - r - 1 >= 0) { s -= a[i + x - r - 1]; n-- } t[i + x] = s / n } }
    for (let x = 0; x < w; x++) { let s = 0, n = 0; for (let y = 0; y < Math.min(r, h); y++) { s += t[y * w + x]; n++ } for (let y = 0; y < h; y++) { if (y + r < h) { s += t[(y + r) * w + x]; n++ } if (y - r - 1 >= 0) { s -= t[(y - r - 1) * w + x]; n-- } o[y * w + x] = s / n } }
    return o;
  }
  function motMat(c, p, W, H, [phu, eps, van]) {
    const fw = Math.hypot(p[16][0] - p[0][0], p[16][1] - p[0][1]), may = [(p[19][0] + p[24][0]) / 2, (p[19][1] + p[24][1]) / 2], cam = p[8], len = [(may[0] - cam[0]) * .3, (may[1] - cam[1]) * .3];
    if (fw < 24) return;
    const tran = [26, 25, 24, 19, 18, 17].map((i, k) => { const g = [.55, .85, 1, 1, .85, .55][k]; return [p[i][0] + len[0] * g, p[i][1] + len[1] * g] }), vien = [...p.slice(0, 17), ...tran];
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
    const r = fw * .04, r1 = Math.max(1, fw * .006), E = (eps * 255) ** 2;
    for (let k = 0; k < 3; k++) {
      const I = new Float32Array(n), I2 = new Float32Array(n); for (let i = 0; i < n; i++) { I[i] = d[i * 4 + k]; I2[i] = I[i] * I[i] }
      const M = mo2(I, w, h, r), V = mo2(I2, w, h, r), a = new Float32Array(n), b = new Float32Array(n); for (let i = 0; i < n; i++) { const v = Math.max(0, V[i] - M[i] * M[i]); a[i] = v / (v + E); b[i] = M[i] * (1 - a[i]) }
      const ma = mo2(a, w, h, r), mb = mo2(b, w, h, r), nh = mo2(I, w, h, r1);
      for (let i = 0; i < n; i++) if (A[i] > .003) { const q = ma[i] * I[i] + mb[i] + van * (I[i] - nh[i]) * (1 - ma[i]); d[i * 4 + k] = I[i] + (q - I[i]) * A[i] * phu }
    }
    c.putImageData(im, x0, y0);
  }
  async function min(src, muc) { // trả về {anh, so}: so là số khuôn mặt tìm thấy
    const m = await tim(src), o = document.createElement('canvas'); o.width = src.width; o.height = src.height; const c = o.getContext('2d', { willReadFrequently: true }); c.drawImage(src, 0, 0);
    for (const p of m) motMat(c, p, o.width, o.height, MUC[muc]); return { anh: o, so: m.length };
  }
  return { min, tim };
})();
