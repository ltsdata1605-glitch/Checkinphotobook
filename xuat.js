/* Khổ giấy, xếp trang, tạo PDF, chia sẻ và in */
const Xuat = (() => {
  /* cạnh dài mỗi ảnh xuất ra: 8K = 7680 điểm ảnh */
  const K8 = 7680, kho = (t, w, h) => [t, Math.round(K8 * w / h / 2) * 2, K8, w, h, Math.round(K8 / h * 25.4)];
  const KHO = { // tên, điểm ảnh cạnh ngắn và dài, mm, dpi
    '10x15': kho('10 × 15', 101.6, 152.4), '13x18': kho('13 × 18', 127, 177.8), A6: kho('A6', 105, 148.5), A5: kho('A5', 148.5, 210), A4: kho('A4', 210, 297),
  };
  const A4 = [210, 297], LE = 5, HO = 3;
  const co = (kho, ngang) => { const k = KHO[kho]; return ngang ? [k[2], k[1]] : [k[1], k[2]] };
  function vua(x, w, h) { const k = Math.min(w / x.w, h / x.h), q = Math.min(w / x.h, h / x.w), xoay = q > k * 1.001, t = xoay ? q : k; return { xoay, w: (xoay ? x.h : x.w) * t, h: (xoay ? x.w : x.h) * t } }
  /* mỗi tờ một ảnh: trang luôn đứng, ảnh ngang tự xoay cho khớp chiều nạp giấy */
  const roi = (ds, kho) => { const [, , , w, h] = KHO[kho]; return { giay: [w, h], trang: ds.map(x => [{ x, xoay: x.w > x.h, w, h, l: 0, t: 0 }]) } };
  function xepA4(ds, n) { // thử mọi cách chia lưới và xoay ảnh, lấy cách ảnh to nhất
    let tot = null; const W = A4[0] - 2 * LE, H = A4[1] - 2 * LE;
    for (let c = 1; c <= n; c++) { const r = Math.ceil(n / c), w = (W - HO * (c - 1)) / c, h = (H - HO * (r - 1)) / r, dt = ds.reduce((s, x) => { if (!x) return s; const v = vua(x, w, h); return s + v.w * v.h }, 0); if (!tot || dt > tot.dt + 1e-6) tot = { dt, c, w, h } }
    const trang = []; ds.forEach((x, i) => { const j = i % n; if (!j) trang.push([]); if (!x) return; const v = vua(x, tot.w, tot.h), cx = LE + (j % tot.c) * (tot.w + HO) + tot.w / 2, cy = LE + (j / tot.c | 0) * (tot.h + HO) + tot.h / 2; trang.at(-1).push({ x, ...v, l: cx - v.w / 2, t: cy - v.h / 2 }) });
    return { giay: A4, trang, vien: true };
  }
  /* xếp để cắt cả chồng: cắt xong đặt các chồng nối nhau là đúng thứ tự trang */
  const chong = (ds, n) => { const t = Math.ceil(ds.length / n), r = []; for (let s = 0; s < t; s++) for (let j = 0; j < n; j++) r.push(ds[j * t + s] || null); return r };
  /* PDF: mỗi ảnh nhúng một lần, giữ nguyên JPEG nên nét như ảnh gốc */
  async function pdf(tr0) {
    const { giay, trang, vien } = await Cau.gon(tr0); // ảnh 8K nặng làm điện thoại và máy in dễ đứt giữa chừng, in chỉ cần đúng cỡ in
    const p = [], off = [0]; let dai = 0; const enc = s => Uint8Array.from(s, c => c.charCodeAt(0) & 255);
    const ghi = s => { const b = typeof s === 'string' ? enc(s) : s; p.push(b); dai += b.size ?? b.length }, obj = (i, ...s) => { off[i] = dai; ghi(`${i} 0 obj\n`); s.forEach(ghi); ghi('\nendobj\n') }, f = v => (v * 72 / 25.4).toFixed(2);
    const anh = [...new Set(trang.flat().map(o => o.x))], N = anh.length, oTr = i => 3 + N + i * 2;
    ghi('%PDF-1.4\n%\xE2\xE3\xCF\xD3\n'); obj(1, '<</Type/Catalog/Pages 2 0 R/ViewerPreferences<</PrintScaling/None>>>>');
    obj(2, `<</Type/Pages/Count ${trang.length}/Kids[${trang.map((_, i) => oTr(i) + ' 0 R').join(' ')}]>>`);
    for (let i = 0; i < N; i++) { const b = anh[i].b; obj(3 + i, `<</Type/XObject/Subtype/Image/Width ${anh[i].w}/Height ${anh[i].h}/ColorSpace/DeviceRGB/BitsPerComponent 8/Filter/DCTDecode/Length ${b.size}>>stream\n`, b, '\nendstream') }
    trang.forEach((tr, i) => {
      const s = tr.map(o => { const y = giay[1] - o.t - o.h; return `q ${o.xoay ? `0 ${f(o.h)} ${f(-o.w)} 0 ${f(o.l + o.w)} ${f(y)}` : `${f(o.w)} 0 0 ${f(o.h)} ${f(o.l)} ${f(y)}`} cm /A${anh.indexOf(o.x)} Do Q${vien ? `\n.75 G .3 w ${f(o.l)} ${f(y)} ${f(o.w)} ${f(o.h)} re S` : ''}` }).join('\n');
      obj(oTr(i), `<</Type/Page/Parent 2 0 R/MediaBox[0 0 ${f(giay[0])} ${f(giay[1])}]/Contents ${oTr(i) + 1} 0 R/Resources<</XObject<<${[...new Set(tr.map(o => anh.indexOf(o.x)))].map(k => `/A${k} ${3 + k} 0 R`).join('')}>>>>>>`);
      obj(oTr(i) + 1, `<</Length ${s.length}>>stream\n${s}\nendstream`);
    });
    const x = dai; ghi(`xref\n0 ${off.length}\n0000000000 65535 f \n${off.slice(1).map(o => String(o).padStart(10, '0') + ' 00000 n \n').join('')}trailer\n<</Size ${off.length}/Root 1 0 R>>\nstartxref\n${x}\n%%EOF`);
    return new Blob(p, { type: 'application/pdf' });
  }
  /* dựng ảnh W x H theo từng dải rồi nén ở luồng riêng. ve(cv): hàm vẽ cả bức lên một canvas */
  async function dung(W, H, dpi, ve, dung_ = () => false, lan = 1) { // lan: số bức đang dựng cùng lúc, dải nhỏ lại để bộ nhớ không tăng
    const w = new Worker('nen.js'), hoi = (m, t) => new Promise((ok, k) => { w.onmessage = e => e.data.loi ? k(Error(e.data.loi)) : ok(e.data); w.onerror = () => k(Error('nen')); w.postMessage(m, t || []) });
    try {
      w.postMessage({ mo: 1, w: W, h: H, q: 95, dpi }); const D = Math.max(8, Math.floor(7.5e6 / lan / W / 8) * 8); let cho = null;
      for (let y = 0; y < H; y += D) { const h = Math.min(D, H - y), m = Ve.manh(W, H, y, h); ve(m); const p = m.getContext().getImageData(0, 0, W, h).data.buffer; m.cv.width = m.cv.height = 0; await cho; if (dung_()) return null; cho = hoi({ p, h }, [p]); await new Promise(r => setTimeout(r)) }
      await cho; return { b: (await hoi({ xong: 1 })).b, w: W, h: H };
    } finally { w.terminate() }
  }
  /* dựng n bức theo lam(i, lan). Máy từ 4 nhân dựng hai bức cùng lúc, lỡ thiếu bộ nhớ thì làm nốt từng bức một */
  async function nhieu(n, lam, thoi = () => false) {
    const r = Array(n).fill(null); let i = 0, hong = n < 2 || (navigator.hardwareConcurrency || 2) < 4;
    const lan = async () => { while (i < n && !hong && !thoi()) { const j = i++; try { r[j] = await lam(j, 2) } catch { hong = true } } }; await Promise.all([lan(), lan()]);
    for (let j = 0; j < n && !thoi(); j++) r[j] ||= await lam(j, 1); return thoi() ? null : r;
  }
  /* mỗi tờ đã xếp thành một ảnh JPEG, giống hệt tờ in ra. Máy yếu thì tự hạ xuống 4K */
  async function anhTo({ giay, trang, vien }, thoi = () => false) {
    const r = [];
    for (const tr of trang) {
      const u = [], im = new Map(); try {
        for (const q of tr) if (!im.has(q.x)) { const i = new Image(), l = URL.createObjectURL(q.x.b); u.push(l); i.src = l; await i.decode(); im.set(q.x, i) }
        const ve = W => cv => { const c = cv.getContext('2d'), k = W / giay[0]; c.setTransform(1, 0, 0, 1, 0, 0); c.fillStyle = '#fff'; c.fillRect(0, 0, cv.width, cv.height); c.imageSmoothingQuality = 'high'; c.scale(k, k);
          for (const q of tr) { const w = q.xoay ? q.h : q.w, h = q.xoay ? q.w : q.h; c.save(); c.translate(q.l + q.w / 2, q.t + q.h / 2); if (q.xoay) c.rotate(-Math.PI / 2); c.drawImage(im.get(q.x), -w / 2, -h / 2, w, h); if (vien) { c.strokeStyle = '#bfbfbf'; c.lineWidth = .1; c.strokeRect(-w / 2, -h / 2, w, h) } c.restore() } };
        let x; for (const D of [K8, 3840]) { const W = Math.round(D * giay[0] / giay[1]); try { x = await dung(W, D, Math.round(D / giay[1] * 25.4), ve(W), thoi); break } catch (e) { if (D === 3840) throw e } }
        if (!x) return null; r.push(x);
      } finally { u.forEach(l => URL.revokeObjectURL(l)); im.forEach(i => { i.src = '' }) }
    }
    return r;
  }
  /* AirPrint tới máy HP Smart Tank: lịch in dở, đứt đúng chỗ mảng trắng bắt đầu, còn ảnh kín màu và in qua laptop thì đủ.
     Nên mỗi tờ gửi thành một ảnh JPEG như ảnh khung, nền phủ hạt xám cực nhạt để không còn mảng trắng tuyệt đối. Chưa rõ lỗi trong máy in, đây là cách tránh. */
  async function toAir(tr0, thoi = () => false) {
    const { giay, trang, vien } = await Cau.gon(tr0), H = Math.round(giay[1] / 25.4 * Cau.NET), W = Math.round(H * giay[0] / giay[1]), r = [], hat = document.createElement('canvas'), cv = document.createElement('canvas');
    hat.width = Math.ceil(W / 6); hat.height = Math.ceil(H / 6); { const c = hat.getContext('2d'), d = c.createImageData(hat.width, hat.height); for (let i = 0; i < d.data.length; i += 4) { d.data[i] = d.data[i + 1] = d.data[i + 2] = 249 + Math.random() * 6 | 0; d.data[i + 3] = 255 } c.putImageData(d, 0, 0) }
    try {
      for (const tr of trang) {
        if (thoi()) return null; cv.width = W; cv.height = H; const c = cv.getContext('2d'); c.imageSmoothingEnabled = false; c.drawImage(hat, 0, 0, hat.width * 6, hat.height * 6); c.imageSmoothingEnabled = true; c.imageSmoothingQuality = 'high'; c.globalCompositeOperation = 'multiply'; c.scale(W / giay[0], W / giay[0]);
        for (const q of tr) { const im = new Image(), l = URL.createObjectURL(q.x.b), w = q.xoay ? q.h : q.w, h = q.xoay ? q.w : q.h; try { im.src = l; await im.decode(); c.save(); c.translate(q.l + q.w / 2, q.t + q.h / 2); if (q.xoay) c.rotate(-Math.PI / 2); c.drawImage(im, -w / 2, -h / 2, w, h); if (vien) { c.strokeStyle = '#bfbfbf'; c.lineWidth = .1; c.strokeRect(-w / 2, -h / 2, w, h) } c.restore() } finally { URL.revokeObjectURL(l); im.src = '' } }
        const b = await new Promise(k => cv.toBlob(k, 'image/jpeg', .95)); if (!b || b.type !== 'image/jpeg') throw Error('jpeg'); const u = new Uint8Array(await b.arrayBuffer()); if (u[6] === 74 && u[7] === 70) { u[13] = 1; u[14] = u[16] = Cau.NET >> 8; u[15] = u[17] = Cau.NET & 255 } r.push(new Blob([u], { type: 'image/jpeg' })); // ghi đúng số điểm mỗi inch
      }
      return r;
    } finally { cv.width = cv.height = hat.width = hat.height = 0 }
  }
  const iOS = /iP(hone|ad|od)/.test(navigator.userAgent) || navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1;
  const chiaDuoc = fs => { try { return !!navigator.canShare?.({ files: fs }) } catch { return false } };
  async function chia(fs) { try { await navigator.share({ files: fs }); return true } catch (e) { if (e.name === 'AbortError') return false; throw e } }
  function tai(fs) { fs.forEach((f, i) => setTimeout(() => { const a = document.createElement('a'), u = URL.createObjectURL(f); a.href = u; a.download = f.name; a.click(); setTimeout(() => URL.revokeObjectURL(u), 6e4) }, i * 350)) }
  async function inTrang(tr0) { // máy tính và Android: mở thẳng hộp thoại in
    const { giay, trang } = await Cau.gon(tr0);
    const o = document.getElementById('print'), u = new Map(), url = x => { if (!u.has(x)) u.set(x, URL.createObjectURL(x.b)); return u.get(x) };
    document.getElementById('trangIn').textContent = `@page{size:${giay[0]}mm ${giay[1]}mm;margin:0}@media print{#print .to{width:${giay[0]}mm;height:${giay[1] - .3}mm}}`;
    o.replaceChildren(...trang.map(tr => { const d = document.createElement('div'); d.className = 'to'; d.append(...tr.map(q => oAnh(q, url(q.x), giay))); return d }));
    await Promise.all([...o.querySelectorAll('img')].map(i => i.decode())); print(); setTimeout(() => u.forEach(v => URL.revokeObjectURL(v)), 12e4);
  }
  function oAnh(q, src, g) { const im = new Image(), w = q.xoay ? q.h : q.w, h = q.xoay ? q.w : q.h; im.alt = ''; im.src = src; Object.assign(im.style, { left: (q.l + q.w / 2) / g[0] * 100 + '%', top: (q.t + q.h / 2) / g[1] * 100 + '%', width: w / g[0] * 100 + '%', height: h / g[1] * 100 + '%', transform: `translate(-50%,-50%)${q.xoay ? ' rotate(-90deg)' : ''}` }); return im }
  return { KHO, co, roi, xepA4, chong, pdf, dung, nhieu, anhTo, toAir, K8, iOS, chiaDuoc, chia, tai, inTrang, oAnh };
})();
