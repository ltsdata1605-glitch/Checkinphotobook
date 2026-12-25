/* Khổ giấy, xếp trang, tạo PDF, chia sẻ và in */
const Xuat = (() => {
  const KHO = { // tên, điểm ảnh cạnh ngắn và dài, mm, dpi
    '10x15': ['10 × 15', 1600, 2400, 101.6, 152.4, 400], '13x18': ['13 × 18', 2000, 2800, 127, 177.8, 400], A6: ['A6', 1654, 2331, 105, 148, 400], A5: ['A5', 1748, 2480, 148, 210, 300], A4: ['A4', 2480, 3508, 210, 297, 300],
  };
  const A4 = [210, 297], LE = 5, HO = 3;
  const co = (kho, ngang) => { const k = KHO[kho]; return ngang ? [k[2], k[1]] : [k[1], k[2]] };
  function vua(x, w, h) { const k = Math.min(w / x.w, h / x.h), q = Math.min(w / x.h, h / x.w), xoay = q > k * 1.001, t = xoay ? q : k; return { xoay, w: (xoay ? x.h : x.w) * t, h: (xoay ? x.w : x.h) * t } }
  /* mỗi tờ một ảnh: trang luôn đứng, ảnh ngang tự xoay cho khớp chiều nạp giấy */
  const roi = (ds, kho) => { const [, , , w, h] = KHO[kho]; return { giay: [w, h], trang: ds.map(x => [{ x, xoay: x.w > x.h, w, h, l: 0, t: 0 }]) } };
  function xepA4(ds, n) { // thử mọi cách chia lưới và xoay ảnh, lấy cách ảnh to nhất
    let tot = null; const W = A4[0] - 2 * LE, H = A4[1] - 2 * LE;
    for (let c = 1; c <= n; c++) { const r = Math.ceil(n / c), w = (W - HO * (c - 1)) / c, h = (H - HO * (r - 1)) / r, dt = ds.reduce((s, x) => { const v = vua(x, w, h); return s + v.w * v.h }, 0); if (!tot || dt > tot.dt + 1e-6) tot = { dt, c, w, h } }
    const trang = []; ds.forEach((x, i) => { const j = i % n; if (!j) trang.push([]); const v = vua(x, tot.w, tot.h), cx = LE + (j % tot.c) * (tot.w + HO) + tot.w / 2, cy = LE + (j / tot.c | 0) * (tot.h + HO) + tot.h / 2; trang.at(-1).push({ x, ...v, l: cx - v.w / 2, t: cy - v.h / 2 }) });
    return { giay: A4, trang, vien: true };
  }
  /* PDF: mỗi ảnh nhúng một lần, giữ nguyên JPEG nên nét như ảnh gốc */
  async function pdf({ giay, trang, vien }) {
    const p = [], off = [0]; let dai = 0; const enc = s => Uint8Array.from(s, c => c.charCodeAt(0) & 255);
    const ghi = s => { const b = typeof s === 'string' ? enc(s) : s; p.push(b); dai += b.length }, obj = (i, ...s) => { off[i] = dai; ghi(`${i} 0 obj\n`); s.forEach(ghi); ghi('\nendobj\n') }, f = v => (v * 72 / 25.4).toFixed(2);
    const anh = [...new Set(trang.flat().map(o => o.x))], N = anh.length, oTr = i => 3 + N + i * 2;
    ghi('%PDF-1.4\n%\xE2\xE3\xCF\xD3\n'); obj(1, '<</Type/Catalog/Pages 2 0 R/ViewerPreferences<</PrintScaling/None>>>>');
    obj(2, `<</Type/Pages/Count ${trang.length}/Kids[${trang.map((_, i) => oTr(i) + ' 0 R').join(' ')}]>>`);
    for (let i = 0; i < N; i++) { const b = new Uint8Array(await anh[i].b.arrayBuffer()); obj(3 + i, `<</Type/XObject/Subtype/Image/Width ${anh[i].w}/Height ${anh[i].h}/ColorSpace/DeviceRGB/BitsPerComponent 8/Filter/DCTDecode/Length ${b.length}>>stream\n`, b, '\nendstream') }
    trang.forEach((tr, i) => {
      const s = tr.map(o => { const y = giay[1] - o.t - o.h; return `q ${o.xoay ? `0 ${f(o.h)} ${f(-o.w)} 0 ${f(o.l + o.w)} ${f(y)}` : `${f(o.w)} 0 0 ${f(o.h)} ${f(o.l)} ${f(y)}`} cm /A${anh.indexOf(o.x)} Do Q${vien ? `\n.75 G .3 w ${f(o.l)} ${f(y)} ${f(o.w)} ${f(o.h)} re S` : ''}` }).join('\n');
      obj(oTr(i), `<</Type/Page/Parent 2 0 R/MediaBox[0 0 ${f(giay[0])} ${f(giay[1])}]/Contents ${oTr(i) + 1} 0 R/Resources<</XObject<<${[...new Set(tr.map(o => anh.indexOf(o.x)))].map(k => `/A${k} ${3 + k} 0 R`).join('')}>>>>>>`);
      obj(oTr(i) + 1, `<</Length ${s.length}>>stream\n${s}\nendstream`);
    });
    const x = dai; ghi(`xref\n0 ${off.length}\n0000000000 65535 f \n${off.slice(1).map(o => String(o).padStart(10, '0') + ' 00000 n \n').join('')}trailer\n<</Size ${off.length}/Root 1 0 R>>\nstartxref\n${x}\n%%EOF`);
    return new Blob(p, { type: 'application/pdf' });
  }
  async function jpeg(c, dpi) { // ghi dpi vào ảnh để máy in ra đúng khổ
    const b = await new Promise((ok, k) => c.toBlob(x => x ? ok(x) : k(Error('canvas')), 'image/jpeg', .96)), a = new Uint8Array(await b.arrayBuffer());
    if (a[2] === 0xFF && a[3] === 0xE0) { a[13] = 1; a[14] = a[16] = dpi >> 8; a[15] = a[17] = dpi & 255 } return new Blob([a], { type: 'image/jpeg' });
  }
  const iOS = /iP(hone|ad|od)/.test(navigator.userAgent) || navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1;
  const chiaDuoc = fs => { try { return !!navigator.canShare?.({ files: fs }) } catch { return false } };
  async function chia(fs) { try { await navigator.share({ files: fs }); return true } catch (e) { if (e.name === 'AbortError') return false; throw e } }
  function tai(fs) { fs.forEach((f, i) => setTimeout(() => { const a = document.createElement('a'), u = URL.createObjectURL(f); a.href = u; a.download = f.name; a.click(); setTimeout(() => URL.revokeObjectURL(u), 6e4) }, i * 350)) }
  async function inTrang({ giay, trang }) { // máy tính và Android: mở thẳng hộp thoại in
    const o = document.getElementById('print'), u = new Map(), url = x => { if (!u.has(x)) u.set(x, URL.createObjectURL(x.b)); return u.get(x) };
    document.getElementById('trangIn').textContent = `@page{size:${giay[0]}mm ${giay[1]}mm;margin:0}@media print{#print .to{width:${giay[0]}mm;height:${giay[1] - .3}mm}}`;
    o.replaceChildren(...trang.map(tr => { const d = document.createElement('div'); d.className = 'to'; d.append(...tr.map(q => oAnh(q, url(q.x), giay))); return d }));
    await Promise.all([...o.querySelectorAll('img')].map(i => i.decode())); print(); setTimeout(() => u.forEach(v => URL.revokeObjectURL(v)), 12e4);
  }
  function oAnh(q, src, g) { const im = new Image(), w = q.xoay ? q.h : q.w, h = q.xoay ? q.w : q.h; im.alt = ''; im.src = src; Object.assign(im.style, { left: (q.l + q.w / 2) / g[0] * 100 + '%', top: (q.t + q.h / 2) / g[1] * 100 + '%', width: w / g[0] * 100 + '%', height: h / g[1] * 100 + '%', transform: `translate(-50%,-50%)${q.xoay ? ' rotate(-90deg)' : ''}` }); return im }
  return { KHO, co, roi, xepA4, pdf, jpeg, iOS, chiaDuoc, chia, tai, inTrang, oAnh };
})();
