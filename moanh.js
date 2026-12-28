/* Mở ảnh khách ở luồng riêng: giải mã, thu nhỏ còn 1600 và 640 điểm, nén bản xem. Màn hình không khựng và mở được hai ảnh cùng lúc.
   Chỉ nhận JPEG đọc được cỡ và hướng xoay. Ảnh khác, hoặc trình duyệt mở ra sai hướng, thì báo lỗi để app.js tự mở theo cách cũ. */
async function doc(f) { // cỡ và hướng xoay (EXIF) ghi ở đầu tệp
  const d = new DataView(await f.slice(0, 262144).arrayBuffer()), n = d.byteLength; if (n < 12 || d.getUint16(0) !== 0xFFD8) throw Error('loai'); let xoay = 1;
  for (let i = 2; i + 9 < n;) {
    if (d.getUint8(i) !== 0xFF) break; const m = d.getUint8(i + 1); if (m === 0xFF) { i++; continue }
    if (m >= 0xC0 && m <= 0xCF && ![0xC4, 0xC8, 0xCC].includes(m)) return { h: d.getUint16(i + 5), w: d.getUint16(i + 7), xoay };
    if (m === 0xE1 && i + 18 < n && d.getUint32(i + 4) === 0x45786966) { const g = i + 10, le = d.getUint16(g) === 0x4949, o = g + d.getUint32(g + 4, le); if (o + 2 < n) for (let k = 0, s = d.getUint16(o, le); k < s && o + 14 + k * 12 <= n; k++) if (d.getUint16(o + 2 + k * 12, le) === 0x112) xoay = d.getUint16(o + 10 + k * 12, le) }
    i += 2 + d.getUint16(i + 2);
  }
  throw Error('dau tep');
}
const thu = (src, W, H, dai) => { const k = Math.min(1, dai / Math.max(W, H)), c = new OffscreenCanvas(Math.floor(W * k), Math.floor(H * k)), x = c.getContext('2d', { willReadFrequently: true }); x.fillStyle = '#fff'; x.fillRect(0, 0, c.width, c.height); x.imageSmoothingQuality = 'high'; x.drawImage(src, 0, 0, c.width, c.height); return c };
async function mo({ i, f, giu }) { // giu: gửi kèm bản 1600 điểm
  const t = await doc(f), ngang = t.xoay > 4; if (![1, 6, 8].includes(t.xoay) || ngang && t.w === t.h) throw Error('huong');
  const b = await createImageBitmap(f), W = b.width, H = b.height; if (W !== (ngang ? t.h : t.w) || H !== (ngang ? t.w : t.h)) { b.close(); throw Error('huong') }
  const c = thu(b, W, H, 1600); b.close(); const lon = giu ? await createImageBitmap(c) : null, nho = thu(c, c.width, c.height, 640).transferToImageBitmap(); postMessage({ i, goc: [W, H], co: [c.width, c.height], lon, nho }, lon ? [lon, nho] : [nho]);
  let xem = null; if (Math.max(W, H) > 1600) { const j = await c.convertToBlob({ type: 'image/jpeg', quality: .9 }); if (j.type !== 'image/jpeg') throw Error('nen'); xem = await j.arrayBuffer() }
  const goc = await f.arrayBuffer(); postMessage({ i, xong: 1, xem, b: goc }, xem ? [xem, goc] : [goc]);
}
let hang = Promise.resolve(); onmessage = ({ data }) => { hang = hang.then(() => mo(data)).catch(() => postMessage({ i: data.i, loi: 1 })) }; // mỗi luồng một ảnh một lúc
