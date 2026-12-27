/* Nén JPEG theo từng dải, chạy ở luồng riêng. iPhone giới hạn cỡ canvas nên ảnh 8K phải dựng và nén từng phần. Giữ đủ màu 4:4:4 để chữ đỏ, vàng không nhòe. */
let W, H, ra, o, n, bb, bn, dc, QY, QC, tY, tC, z = new Int32Array(64);
const ZZ = [0, 1, 8, 16, 9, 2, 3, 10, 17, 24, 32, 25, 18, 11, 4, 5, 12, 19, 26, 33, 40, 48, 41, 34, 27, 20, 13, 6, 7, 14, 21, 28, 35, 42, 49, 56, 57, 50, 43, 36, 29, 22, 15, 23, 30, 37, 44, 51, 58, 59, 52, 45, 38, 31, 39, 46, 53, 60, 61, 54, 47, 55, 62, 63];
const LY = [16, 11, 10, 16, 24, 40, 51, 61, 12, 12, 14, 19, 26, 58, 60, 55, 14, 13, 16, 24, 40, 57, 69, 56, 14, 17, 22, 29, 51, 87, 80, 62, 18, 22, 37, 56, 68, 109, 103, 77, 24, 35, 55, 64, 81, 104, 113, 92, 49, 64, 78, 87, 103, 121, 120, 101, 72, 92, 95, 98, 112, 100, 103, 99];
const LC = [17, 18, 24, 47, 99, 99, 99, 99, 18, 21, 26, 66, 99, 99, 99, 99, 24, 26, 56, 99, 99, 99, 99, 99, 47, 66, 99, 99, 99, 99, 99, 99, ...Array(32).fill(99)];
const hx = s => s.match(/../g).map(x => parseInt(x, 16));
const DY = [[0, 1, 5, 1, 1, 1, 1, 1, 1, 0, 0, 0, 0, 0, 0, 0], [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11]], DC = [[0, 3, 1, 1, 1, 1, 1, 1, 1, 1, 1, 0, 0, 0, 0, 0], [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11]];
const AY = [[0, 2, 1, 3, 3, 2, 4, 3, 5, 5, 4, 4, 0, 0, 1, 0x7d], hx('01020300041105122131410613516107227114328191a1082342b1c11552d1f02433627282090a161718191a25262728292a3435363738393a434445464748494a535455565758595a636465666768696a737475767778797a838485868788898a92939495969798999aa2a3a4a5a6a7a8a9aab2b3b4b5b6b7b8b9bac2c3c4c5c6c7c8c9cad2d3d4d5d6d7d8d9dae1e2e3e4e5e6e7e8e9eaf1f2f3f4f5f6f7f8f9fa')];
const AC = [[0, 2, 1, 2, 4, 4, 3, 4, 7, 5, 4, 4, 0, 1, 2, 0x77], hx('0001020311040521310612415107617113223281081442 91a1b1c109233352f0156272d10a162434e125f11718191a262728292a35363738393a434445464748494a535455565758595a636465666768696a737475767778797a82838485868788898a92939495969798999aa2a3a4a5a6a7a8a9aab2b3b4b5b6b7b8b9bac2c3c4c5c6c7c8c9cad2d3d4d5d6d7d8d9dae2e3e4e5e6e7e8e9eaf2f3f4f5f6f7f8f9fa'.replace(' ', ''))];
const ma = ([b, v]) => { const c = new Uint16Array(256), l = new Uint8Array(256); let k = 0, x = 0; for (let i = 0; i < 16; i++) { for (let j = 0; j < b[i]; j++) { c[v[k]] = x++; l[v[k++]] = i + 1 } x <<= 1 } return { c, l } };
const hDY = ma(DY), hDC = ma(DC), hAY = ma(AY), hAC = ma(AC);
const day = b => { if (n >= o.length) { ra.push(o); o = new Uint8Array(1 << 20); n = 0 } o[n++] = b };
const ghi = (v, l) => { // l tối đa 24 bit một lần
  bb = bb << l | v; bn += l; if (bn < 8) return; if (n + 8 > o.length) { ra.push(o.subarray(0, n)); o = new Uint8Array(1 << 20); n = 0 }
  do { bn -= 8; const b = bb >> bn & 255; o[n++] = b; if (b === 255) o[n++] = 0 } while (bn >= 8); bb &= (1 << bn) - 1;
};
const hai = v => { day(v >> 8); day(v & 255) };
function mo(m) {
  W = m.w; H = m.h; ra = []; o = new Uint8Array(1 << 20); n = 0; bb = bn = 0; dc = [0, 0, 0];
  const s = m.q < 50 ? 5000 / m.q : 200 - 2 * m.q, q = t => t.map(v => Math.min(255, Math.max(1, Math.floor((v * s + 50) / 100)))); QY = q(LY); QC = q(LC);
  const a = [1, 1.387039845, 1.306562965, 1.175875602, 1, .785694958, .541196100, .275899379], t = Q => Float32Array.from(Q, (v, i) => 1 / (v * a[i >> 3] * a[i & 7] * 8)); tY = t(QY); tC = t(QC);
  hai(0xFFD8); hai(0xFFE0); hai(16); [74, 70, 73, 70, 0, 1, 1, 1].forEach(day); hai(m.dpi); hai(m.dpi); day(0); day(0);
  hai(0xFFDB); hai(132); [[0, QY], [1, QC]].forEach(([i, Q]) => { day(i); ZZ.forEach(k => day(Q[k])) });
  hai(0xFFC0); hai(17); day(8); hai(H); hai(W); [3, 1, 0x11, 0, 2, 0x11, 1, 3, 0x11, 1].forEach(day);
  hai(0xFFC4); hai(2 + 4 * 17 + DY[1].length + AY[1].length + DC[1].length + AC[1].length); [[0, DY], [0x10, AY], [1, DC], [0x11, AC]].forEach(([i, [b, v]]) => { day(i); b.forEach(day); v.forEach(day) });
  hai(0xFFDA); hai(12); [3, 1, 0, 2, 0x11, 3, 0x11, 0, 63, 0].forEach(day);
}
function dct(d) {
  for (let k = 0; k < 2; k++) { const b = k ? 8 : 1, a = k ? 1 : 8, b2 = 2 * b, b3 = 3 * b, b4 = 4 * b, b5 = 5 * b, b6 = 6 * b, b7 = 7 * b; for (let p = 0, e = 8 * a; p < e; p += a) {
    const d0 = d[p], d1 = d[p + b], d2 = d[p + b2], d3 = d[p + b3], d4 = d[p + b4], d5 = d[p + b5], d6 = d[p + b6], d7 = d[p + b7], t0 = d0 + d7, t7 = d0 - d7, t1 = d1 + d6, t6 = d1 - d6, t2 = d2 + d5, t5 = d2 - d5, t3 = d3 + d4, t4 = d3 - d4;
    let u0 = t0 + t3, u3 = t0 - t3, u1 = t1 + t2, u2 = t1 - t2; d[p] = u0 + u1; d[p + b4] = u0 - u1; const z1 = (u2 + u3) * .707106781; d[p + b2] = u3 + z1; d[p + b6] = u3 - z1;
    u0 = t4 + t5; u1 = t5 + t6; u2 = t6 + t7; const z5 = (u0 - u2) * .382683433, z2 = .541196100 * u0 + z5, z4 = 1.306562965 * u2 + z5, z3 = u1 * .707106781, x1 = t7 + z3, x3 = t7 - z3; d[p + b5] = x3 + z2; d[p + b3] = x3 - z2; d[p + b] = x1 + z4; d[p + b7] = x1 - z4;
  } }
}
function goc(v, k, hD) { const e = v - dc[k]; dc[k] = v; const l = 32 - Math.clz32(Math.abs(e)); if (l) ghi(hD.c[l] << l | (e < 0 ? e + (1 << l) - 1 : e), hD.l[l] + l); else ghi(hD.c[0], hD.l[0]) }
function khoi(d, T, k, hD, hA) {
  dct(d); let cuoi = 0; for (let i = 0; i < 64; i++) { const j = ZZ[i], v = d[j] * T[j], r = v < 0 ? v - .5 | 0 : v + .5 | 0; z[i] = r; if (r) cuoi = i }
  goc(z[0], k, hD); const C = hA.c, L = hA.l; let r = 0;
  for (let i = 1; i <= cuoi; i++) { const v = z[i]; if (!v) { r++; continue } while (r > 15) { ghi(C[0xF0], L[0xF0]); r -= 16 } const l = 32 - Math.clz32(Math.abs(v)), s = r << 4 | l, x = v < 0 ? v + (1 << l) - 1 : v; if (L[s] + l < 25) ghi(C[s] << l | x, L[s] + l); else { ghi(C[s], L[s]); ghi(x, l) } r = 0 } if (cuoi < 63) ghi(C[0], L[0]);
}
/* ô 8 x 8 chỉ có một màu: không cần biến đổi, kết quả y hệt */
const tron = v => v < 0 ? v - .5 | 0 : v + .5 | 0, F1 = Math.fround;
function phang(r, g, b) {
  goc(tron(F1(.299 * r + .587 * g + .114 * b - 128) * 64 * tY[0]), 0, hDY); ghi(hAY.c[0], hAY.l[0]); goc(tron(F1(-.168736 * r - .331264 * g + .5 * b) * 64 * tC[0]), 1, hDC); ghi(hAC.c[0], hAC.l[0]); goc(tron(F1(.5 * r - .418688 * g - .081312 * b) * 64 * tC[0]), 2, hDC); ghi(hAC.c[0], hAC.l[0]);
}
function dai(p, h) {
  const Y = new Float32Array(64), B = new Float32Array(64), R = new Float32Array(64), P = new Uint32Array(p.buffer);
  for (let y = 0; y < h; y += 8) for (let x = 0; x < W; x += 8) {
    if (x + 8 <= W && y + 8 <= h) { const m = P[y * W + x]; let deu = true; for (let j = 0, q = y * W + x; deu && j < 8; j++, q += W) if (P[q] !== m || P[q + 1] !== m || P[q + 2] !== m || P[q + 3] !== m || P[q + 4] !== m || P[q + 5] !== m || P[q + 6] !== m || P[q + 7] !== m) deu = false; if (deu) { const a = (y * W + x) * 4; phang(p[a], p[a + 1], p[a + 2]); continue } }
    for (let j = 0, k = 0; j < 8; j++) { const q = Math.min(h - 1, y + j) * W; for (let i = 0; i < 8; i++, k++) { const a = (q + Math.min(W - 1, x + i)) * 4, r = p[a], g = p[a + 1], b = p[a + 2]; Y[k] = .299 * r + .587 * g + .114 * b - 128; B[k] = -.168736 * r - .331264 * g + .5 * b; R[k] = .5 * r - .418688 * g - .081312 * b } }
    khoi(Y, tY, 0, hDY, hAY); khoi(B, tC, 1, hDC, hAC); khoi(R, tC, 2, hDC, hAC);
  }
}
onmessage = ({ data: m }) => {
  try {
    if (m.mo) return mo(m); if (m.p) { dai(new Uint8ClampedArray(m.p), m.h); return postMessage({ ok: 1 }) }
    if (bn) ghi((1 << 8 - bn) - 1, 8 - bn); hai(0xFFD9); ra.push(o.subarray(0, n)); const b = new Blob(ra, { type: 'image/jpeg' }); ra = o = null; postMessage({ b });
  } catch (e) { postMessage({ loi: String(e) }) }
};
