/* Kho ảnh (nhiều thiết bị) và ghép nhiều ảnh lên giấy A4. Cần app.js chạy trước (window.App). */
{
  const $ = i => document.getElementById(i), A4 = [210, 297], LE = 5, HO = 3;
  const MOI_TRANG = [1, 2, 3, 4, 6, 8, 9, 12];

  /* ---- nơi cất ảnh: Claude (nhiều máy), trình duyệt (bản chạy riêng), hoặc tạm thời ---- */
  const laId = s => typeof s === 'string' && /^[\w-]{8,64}$/.test(s);
  function khoClaude(assets, db) {
    const c = db.collection('anh');
    return {
      loai: 'claude',
      nghe(cb, loi) { const t = setTimeout(() => loi('Chưa kết nối được kho ảnh. Kiểm tra mạng, app sẽ tự thử lại.'), 1e4); c.orderBy('luc', 'desc').limit(1000).onSnapshot(s => { if (!s.metadata.fromCache) { clearTimeout(t); loi('') } cb(s.docs.map(d => ({ ...d.data(), id: d.id })).filter(x => laId(x.anh) && x.w > 0 && x.h > 0)) }, () => { clearTimeout(t); loi('Mất kết nối với kho ảnh. Tải lại trang để mở lại.') }) },
      async them(b, nho, o) {
        const a = await assets.upload(b); let n;
        try { n = await assets.upload(nho); await c.add({ ...o, anh: a.id, nho: n.id }) }
        catch (e) { for (const x of [a, n]) if (x) assets.delete(x.id).catch(() => 0); throw e } // không để ảnh mồ côi
      },
      async xoa(x) { await c.doc(x.id).delete(); for (const i of [x.anh, x.nho]) if (laId(i)) await assets.delete(i).catch(() => 0) },
      url: x => '/_blob/' + (laId(x.nho) ? x.nho : x.anh),
      async blob(x) { const r = await fetch('/_blob/' + x.anh); if (!r.ok) throw Error('404'); return r.blob() },
      async dung() { const { usage: u } = await assets.list(); return `Đã dùng ${so(u.bytes / 1048576)} / ${so(u.maxBytes / 1048576)} MB` },
    };
  }
  function khoMay(ds, luu, bo, loai) {
    let bao = () => { }; const u = new Map(), ra = () => bao([...ds].sort((a, b) => b.luc - a.luc));
    return {
      loai, nghe(cb) { bao = cb; ra() },
      async them(b, nho, o) { const x = { ...o, id: crypto.randomUUID?.() || String(Math.random()).slice(2), b, n: nho }; await luu(x); ds.push(x); ra() },
      async xoa(x) { await bo(x.id); ds = ds.filter(y => y.id !== x.id); URL.revokeObjectURL(u.get(x.id)); u.delete(x.id); ra() },
      url(x) { if (!u.has(x.id)) u.set(x.id, URL.createObjectURL(x.n)); return u.get(x.id) },
      blob: async x => x.b, dung: async () => '',
    };
  }
  async function khoTrinhDuyet() {
    const cho = r => new Promise((ok, k) => { r.onsuccess = () => ok(r.result); r.onerror = () => k(r.error) });
    const r = indexedDB.open('anhtet', 1); r.onupgradeneeded = () => r.result.createObjectStore('anh', { keyPath: 'id' }); const d = await cho(r), s = m => d.transaction('anh', m).objectStore('anh');
    return khoMay(await cho(s('readonly').getAll()), x => cho(s('readwrite').put(x)), i => cho(s('readwrite').delete(i)), 'may');
  }
  const tam = () => khoMay([], async () => { }, async () => { }, 'tam');
  const san = (async () => {
    if (window.claude?.use) { const [a, d] = await Promise.all([claude.use('assets').catch(() => null), claude.use('db').catch(() => null)]); return a && d ? khoClaude(a, d) : tam() }
    return khoTrinhDuyet().catch(tam);
  })();

  /* ---- xếp ảnh lên A4: thử mọi cách chia lưới và xoay ảnh, lấy cách ảnh to nhất ---- */
  function vua(x, w, h) { // đặt ảnh vào ô, tự xoay nếu to hơn
    const k = Math.min(w / x.w, h / x.h), q = Math.min(w / x.h, h / x.w), xoay = q > k * 1.001, t = xoay ? q : k; return { xoay, w: (xoay ? x.h : x.w) * t, h: (xoay ? x.w : x.h) * t };
  }
  function xep(ds, n) {
    let tot = null; const W = A4[0] - 2 * LE, H = A4[1] - 2 * LE;
    for (let c = 1; c <= n; c++) { const r = Math.ceil(n / c), w = (W - HO * (c - 1)) / c, h = (H - HO * (r - 1)) / r, dt = ds.reduce((s, x) => { const v = vua(x, w, h); return s + v.w * v.h }, 0); if (!tot || dt > tot.dt + 1e-6) tot = { dt, c, w, h } }
    const trang = [];
    ds.forEach((x, i) => { const j = i % n; if (!j) trang.push([]); const v = vua(x, tot.w, tot.h), cx = LE + (j % tot.c) * (tot.w + HO) + tot.w / 2, cy = LE + (j / tot.c | 0) * (tot.h + HO) + tot.h / 2; trang.at(-1).push({ x, ...v, l: cx - v.w / 2, t: cy - v.h / 2 }) });
    return trang;
  }

  /* ---- PDF: mỗi ảnh chỉ nhúng một lần, giữ nguyên chất lượng JPEG ---- */
  async function pdf(trang, layBlob) {
    const p = [], off = [0]; let dai = 0; const enc = s => Uint8Array.from(s, c => c.charCodeAt(0) & 255);
    const ghi = s => { const b = typeof s === 'string' ? enc(s) : s; p.push(b); dai += b.length }, obj = (i, ...s) => { off[i] = dai; ghi(`${i} 0 obj\n`); s.forEach(ghi); ghi('\nendobj\n') }, f = v => (v * 72 / 25.4).toFixed(2);
    const anh = [...new Map(trang.flat().map(o => [o.x.id, o.x])).values()], N = anh.length, oAnh = i => 3 + i, oTr = i => 3 + N + i * 2;
    ghi('%PDF-1.4\n%\xE2\xE3\xCF\xD3\n');
    obj(1, '<</Type/Catalog/Pages 2 0 R/ViewerPreferences<</PrintScaling/None>>>>');
    obj(2, `<</Type/Pages/Count ${trang.length}/Kids[${trang.map((_, i) => oTr(i) + ' 0 R').join(' ')}]>>`);
    for (let i = 0; i < N; i++) { const b = new Uint8Array(await (await layBlob(anh[i])).arrayBuffer()); obj(oAnh(i), `<</Type/XObject/Subtype/Image/Width ${anh[i].w}/Height ${anh[i].h}/ColorSpace/DeviceRGB/BitsPerComponent 8/Filter/DCTDecode/Length ${b.length}>>stream\n`, b, '\nendstream') }
    trang.forEach((tr, i) => {
      const s = tr.map(o => { const k = anh.findIndex(a => a.id === o.x.id), y = A4[1] - o.t - o.h; return `q ${o.xoay ? `0 ${f(o.h)} ${f(-o.w)} 0 ${f(o.l + o.w)} ${f(y)}` : `${f(o.w)} 0 0 ${f(o.h)} ${f(o.l)} ${f(y)}`} cm /A${k} Do Q\n.75 G .3 w ${f(o.l)} ${f(y)} ${f(o.w)} ${f(o.h)} re S` }).join('\n');
      obj(oTr(i), `<</Type/Page/Parent 2 0 R/MediaBox[0 0 ${f(A4[0])} ${f(A4[1])}]/Contents ${oTr(i) + 1} 0 R/Resources<</XObject<<${[...new Set(tr.map(o => anh.findIndex(a => a.id === o.x.id)))].map(k => `/A${k} ${oAnh(k)} 0 R`).join('')}>>>>>>`);
      obj(oTr(i) + 1, `<</Length ${s.length}>>stream\n${s}\nendstream`);
    });
    const x = dai; ghi(`xref\n0 ${off.length}\n0000000000 65535 f \n${off.slice(1).map(o => String(o).padStart(10, '0') + ' 00000 n \n').join('')}trailer\n<</Size ${off.length}/Root 1 0 R>>\nstartxref\n${x}\n%%EOF`);
    return new Blob(p, { type: 'application/pdf' });
  }

  /* ---- giao diện kho ---- */
  const so = v => v.toLocaleString('vi-VN', { maximumFractionDigits: 1 }), bao = t => { $('tvMsg').textContent = t };
  let kho = null, ds = [], chon = new Map(), n = 4, hien = 60, bang = [], loiKho = '', dangLam = false;
  const nut = (t, fn, nhan) => { const b = document.createElement('button'); b.type = 'button'; b.textContent = t; if (nhan) b.setAttribute('aria-label', nhan); b.onclick = fn; return b };
  const the = (tag, cls, t) => { const e = document.createElement(tag); if (cls) e.className = cls; if (t) e.textContent = t; return e };
  const ngay = t => { const d = new Date(t), p = v => String(v).padStart(2, '0'); return `${p(d.getHours())}:${p(d.getMinutes())} ${p(d.getDate())}/${p(d.getMonth() + 1)}` };
  const ten = x => String(x.ten || 'Khách'), tatca = () => ds.filter(x => chon.has(x.id)).flatMap(x => Array(chon.get(x.id)).fill(x));

  function loc() { const q = $('tvTim').value.trim().toLowerCase(); return q ? ds.filter(x => (ten(x) + ' ' + ngay(x.luc)).toLowerCase().includes(q)) : ds }
  function veLuoi() {
    const l = loc(); $('tvSo').textContent = ds.length ? `(${ds.length})` : '';
    $('tvLuoi').replaceChildren(...l.slice(0, hien).map(x => {
      const li = the('li'), b = nut('', () => { chon.has(x.id) ? chon.delete(x.id) : chon.set(x.id, 1); veLuoi(); veIn() }, `Chọn ảnh ${ten(x)}`), im = new Image(); im.loading = 'lazy'; im.alt = ''; im.src = kho.url(x); im.onerror = () => { im.hidden = true };
      b.className = 'anh'; b.setAttribute('aria-pressed', chon.has(x.id)); b.append(im, the('strong', '', ten(x)), the('span', 's', `${ngay(x.luc)} · ${App.KHO[x.kho]?.[0] || ''}`));
      const r = the('div', 'duoi'); r.append(nut('Tải về', async () => { bao('Đang tải ảnh...'); try { bao(await App.tai(await kho.blob(x), App.tenFile(ten(x)))) } catch { bao('Chưa tải được ảnh này. Hãy thử lại.') } }, `Tải ảnh ${ten(x)}`), nut('Xóa', () => hoiXoa([x]), `Xóa ảnh ${ten(x)}`)); li.append(b, r); return li;
    }));
    $('tvThem').hidden = l.length <= hien;
    $('tvTrong').hidden = l.length > 0; $('tvTrong').textContent = loiKho || (kho ? (ds.length ? 'Không có ảnh nào khớp.' : 'Kho chưa có ảnh. Ghép ảnh cho khách rồi bấm "Lưu ảnh", ảnh sẽ nằm ở đây.') : 'Đang mở kho ảnh...');
  }
  function veIn() {
    const l = ds.filter(x => chon.has(x.id)), t = tatca(); bang = t.length ? xep(t, n) : [];
    for (const b of $('inSo').children) b.setAttribute('aria-pressed', b.dataset.v === String(n));
    $('inChon').replaceChildren(...l.map(x => { const li = the('li'), doi = d => { const v = Math.max(0, Math.min(100, chon.get(x.id) + d)); v ? chon.set(x.id, v) : chon.delete(x.id); veLuoi(); veIn() }; li.append(the('span', 'ten', ten(x)), nut('−', () => doi(-1), `Bớt một bản ${ten(x)}`), the('b', '', String(chon.get(x.id))), nut('+', () => doi(1), `Thêm một bản ${ten(x)}`)); return li }));
    const trong = bang.length ? n - bang.at(-1).length : 0, o = bang[0]?.[0];
    $('inTong').textContent = t.length ? `${t.length} ảnh trên ${bang.length} trang A4. Mỗi ảnh khoảng ${so(Math.min(o.w, o.h) / 10)} × ${so(Math.max(o.w, o.h) / 10)} cm.${trong ? ` Trang cuối còn trống ${trong} ô.` : ' Không trống ô nào.'}` : 'Bấm vào ảnh trong kho để chọn ảnh cần in.';
    $('lap').hidden = !trong; $('bo').hidden = !t.length; $('xoaChon').hidden = !t.length; $('pdf').disabled = $('inA4').disabled = !t.length || dangLam;
    $('trang').replaceChildren(...bang.slice(0, 12).map(tr => { const d = the('div', 'a4'); d.append(...tr.map(q => oAnh(q, kho.url(q.x)))); return d }));
    $('conTrang').textContent = bang.length > 12 ? `và ${bang.length - 12} trang nữa` : '';
  }
  function oAnh(q, src) { const im = new Image(), w = q.xoay ? q.h : q.w, h = q.xoay ? q.w : q.h; im.alt = ''; im.src = src; im.style.cssText = `left:${(q.l + q.w / 2) / A4[0] * 100}%;top:${(q.t + q.h / 2) / A4[1] * 100}%;width:${w / A4[0] * 100}%;height:${h / A4[1] * 100}%;transform:translate(-50%,-50%)${q.xoay ? ' rotate(-90deg)' : ''}`; return im }

  for (const k of MOI_TRANG) { const b = nut(String(k), () => { n = k; try { localStorage.setItem('anhtet-n', k) } catch { } veIn() }, `${k} ảnh mỗi trang`); b.dataset.v = k; $('inSo').append(b) }
  try { const v = +localStorage.getItem('anhtet-n'); if (MOI_TRANG.includes(v)) n = v } catch { }
  $('tvTim').oninput = () => { hien = 60; veLuoi() }; $('tvThem').onclick = () => { hien += 60; veLuoi() };
  $('bo').onclick = () => { chon.clear(); veLuoi(); veIn() };
  $('lap').onclick = () => { const k = [...chon.keys()]; let c = n - bang.at(-1).length; for (let i = 0; c > 0; i++, c--) { const id = k[i % k.length]; chon.set(id, chon.get(id) + 1) } veIn() };

  let sapXoa = []; function hoiXoa(l) { sapXoa = l; $('xoaTxt').textContent = l.length === 1 ? `Ảnh của "${ten(l[0])}" sẽ mất khỏi mọi thiết bị và không lấy lại được.` : `${l.length} ảnh đã chọn sẽ mất khỏi mọi thiết bị và không lấy lại được.`; $('dlgXoa').showModal() }
  $('xoaChon').onclick = () => hoiXoa(ds.filter(x => chon.has(x.id))); $('xoaKo').onclick = () => $('dlgXoa').close();
  $('xoaOk').onclick = async () => { $('dlgXoa').close(); bao('Đang xóa...'); try { for (const x of sapXoa) { await kho.xoa(x); chon.delete(x.id) } bao('Đã xóa.') } catch { bao('Chưa xóa hết được. Hãy thử lại.') } veLuoi(); veIn(); dung() };

  async function lam(fn) { dangLam = true; veIn(); try { await fn() } catch { bao('Chưa tạo được trang in. Kiểm tra mạng rồi thử lại.') } dangLam = false; veIn() }
  $('pdf').onclick = () => lam(async () => { bao('Đang tạo file PDF...'); const b = await pdf(bang, kho.blob); bao(await App.tai(b, App.tenFile('A4').replace(/jpg$/, 'pdf'))) });
  $('inA4').onclick = () => lam(async () => {
    bao('Đang chuẩn bị in...'); const u = new Map(); for (const x of new Set(bang.flat().map(q => q.x))) u.set(x.id, URL.createObjectURL(await kho.blob(x)));
    const el = bang.map(tr => { const d = the('div', 'a4'); d.append(...tr.map(q => oAnh(q, u.get(q.x.id)))); return d }); await App.in(el, ...A4); bao(''); u.forEach(v => setTimeout(() => URL.revokeObjectURL(v), 6e4));
  });
  if (App.inDuoc) $('inA4').hidden = false;

  const mo = v => { $('tv').hidden = !v; $('chinh').hidden = v; scrollTo(0, 0); if (v) { veLuoi(); veIn(); dung() } };
  $('moKho').onclick = () => mo(true); $('dongKho').onclick = () => mo(false);
  const dung = () => kho?.dung().then(t => { $('tvDung').textContent = t }).catch(() => 0);

  /* nút Lưu ảnh ở trang ghép */
  $('luuKho').onclick = async () => {
    if (App.mau()) return App.bao('Đây là ảnh mẫu. Hãy chọn ảnh của khách trước khi lưu.');
    $('luuKho').disabled = true; App.bao('Đang lưu ảnh...');
    try {
      const k = await san, { b, nho, w, h, ten, khoIn } = await App.anh(); await k.them(b, nho, { ten: ten || 'Khách', kho: khoIn, w, h, luc: Date.now() });
      App.bao(k.loai === 'claude' ? 'Đã lưu vào Kho ảnh. Mở app trên máy khác cũng thấy.' : k.loai === 'may' ? 'Đã lưu vào Kho ảnh trên máy này.' : 'Đã giữ tạm trong Kho ảnh, sẽ mất khi đóng trang.');
    } catch (e) { App.bao(['quota_or_state', 'quota_exceeded'].includes(e?.code) ? 'Kho đã đầy. Vào Kho ảnh xóa bớt ảnh cũ rồi lưu lại.' : 'Chưa lưu được ảnh. Kiểm tra mạng rồi bấm lại.') }
    $('luuKho').disabled = false;
  };
  veLuoi(); veIn();
  san.then(k => {
    kho = k; $('tvGhi').textContent = { claude: 'Mở trên máy nào cũng thấy. Chỉ chủ app và người có quyền chỉnh sửa xem được kho này.', may: 'Bản này lưu ảnh trong trình duyệt của máy đang dùng. Muốn xem trên nhiều máy, hãy dùng app trong Claude.', tam: 'Tài khoản này chưa có quyền vào kho chung. Ảnh chỉ giữ tạm tới khi đóng trang. Chủ app cần cấp quyền chỉnh sửa.' }[k.loai];
    k.nghe(l => { ds = l; for (const i of chon.keys()) if (!l.some(x => x.id === i)) chon.delete(i); veLuoi(); veIn() }, t => { loiKho = t; if (!$('tv').hidden) bao(t); veLuoi() });
  });
}
