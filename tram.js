/* Trạm in: nhận bản in từ điện thoại, in lần lượt, giữ bản đã in 12 giờ để in lại */
(() => {
  const $ = id => document.getElementById(id), cho = ms => new Promise(r => setTimeout(r, ms)), HAN = 12 * 36e5;
  const doc = (k, m) => { try { return JSON.parse(localStorage.getItem('tram.' + k)) ?? m } catch { return m } }, ghi = (k, v) => localStorage.setItem('tram.' + k, JSON.stringify(v));
  const KHAY = { A4: 'A4', '10x15': '10 × 15', '13x18': '13 × 18', A5: 'A5', A6: 'A6' };
  let ma = doc('ma', ''), may = doc('may', ''), khay = doc('khay', 'A4'), tu = doc('tu', true); if (!may) ghi('may', may = crypto.randomUUID());
  let hang = [], cu = [], dangIn = '', ws = null, tNoi = 0, thuLai = 1, chay = false, coMoi = false; const loiIn = new Map(), choIn = new Set(), hinh = new Map();
  const APP = window.tramApp; // có khi mở bằng app Trạm in trên laptop (thư mục tram-in-app/)
  Cau.dat(() => ma, may); $('tuIn').checked = tu;

  /* ---- kho trên laptop ---- */
  const kho = new Promise((ok, loi) => { const r = indexedDB.open('tram-in', 1); r.onupgradeneeded = () => r.result.createObjectStore('ban', { keyPath: 'id' }); r.onsuccess = () => ok(r.result); r.onerror = () => loi(r.error) });
  const db = async (kieu, f) => { const t = (await kho).transaction('ban', kieu), q = f(t.objectStore('ban')); return new Promise((ok, loi) => { t.oncomplete = () => ok(q.result); t.onerror = t.onabort = () => loi(t.error) }) };
  const luu = b => db('readwrite', s => s.put(b)), bo = id => { boHinh(id); return db('readwrite', s => s.delete(id)) };
  async function docCu() { cu = (await db('readonly', s => s.getAll())).sort((a, b) => b.luc - a.luc); let nang = 0; for (const b of cu.filter(b => (nang += b.anh.reduce((s, x) => s + x.b.size, 0)) > 3e9 || b.luc < Date.now() - HAN)) { await bo(b.id); cu = cu.filter(x => x !== b) } }

  /* ---- màn hình ---- */
  function tt(t, k = '') { $('tt').textContent = t; $('tt').dataset.t = k }
  const nut = (t, f, l = '') => { const b = document.createElement('button'); b.type = 'button'; b.textContent = t; b.className = l; b.onclick = f; return b };
  const khoCua = g => Object.keys(KHAY).find(k => { const [, , , w, h] = Xuat.KHO[k]; return Math.abs(w - g[0]) < 1.5 && Math.abs(h - g[1]) < 1.5 }), tenKho = g => KHAY[khoCua(g)] || `${Math.round(g[0])} × ${Math.round(g[1])} mm`;
  const gio = t => new Date(t).toLocaleTimeString('vi-VN', { hour: '2-digit', minute: '2-digit' });
  const boHinh = id => { hinh.get(id)?.forEach(u => URL.revokeObjectURL(u)); hinh.delete(id) };
  function xemTruoc(b) { if (!hinh.has(b.id)) hinh.set(b.id, new Map()); const m = hinh.get(b.id), d = document.createElement('div'), g = b.trang.giay; d.className = 'hinh'; d.style.aspectRatio = g.join('/'); d.append(...b.trang.trang[0].map(q => { const x = b.nho?.[b.anh.indexOf(q.x)]; if (!x) return ''; if (!m.has(x)) m.set(x, URL.createObjectURL(x)); return Xuat.oAnh(q, m.get(x), g) })); return d }
  function dong(ten, mo, loi, nuts, h) { const li = document.createElement('li'), d = document.createElement('div'), s = document.createElement('strong'), p = document.createElement('span'); d.className = 'ten'; s.textContent = ten; p.textContent = mo; d.append(s, p); if (loi) { const l = document.createElement('span'); l.className = 'do'; l.textContent = loi; d.append(l) } if (h) li.append(h); li.append(d, ...nuts); return li }
  const mo = (g, n, loai, luc) => [loai, `${n} tờ ${tenKho(g)}`, gio(luc)].filter(Boolean).join(' · ');
  const so1 = v => v.toLocaleString('vi-VN', { maximumFractionDigits: 1 });
  function ve() {
    $('giay').replaceChildren(...Object.entries(KHAY).map(([k, t]) => { const b = nut(t, () => { khay = k; ghi('khay', k); ve(); hoiGiu('doc'); lam() }); b.setAttribute('aria-pressed', k === khay); return b }));
    $('khayMo').textContent = `Bản in khổ ${KHAY[khay]} được in. Khổ khác nằm chờ.${APP ? '' : ' Đổi giấy thì đổi cả khổ mặc định của máy in.'}`;
    $('cho').replaceChildren(...hang.map(v => { const g = v.bo.giay, khac = khoCua(g) !== khay, dang = dangIn === v.id;
      return dong(v.ten || 'Khách', mo(g, v.bo.trang.length, v.bo.loai, v.tao), dang ? '' : loiIn.get(v.id) || (v.ban ? 'Laptop khác đang in bản này.' : khac ? `Cần giấy ${tenKho(g)}. Đổi giấy trong khay rồi chọn khổ ở trên.` : ''), dang ? [Object.assign(document.createElement('em'), { textContent: 'Đang in' })] : [nut('In', () => { choIn.add(v.id); loiIn.delete(v.id); lam() }, 'phu'), nut('Xóa', () => xoaCho(v), 'do')]) }));
    $('trong').hidden = hang.length > 0;
    $('xong').replaceChildren(...cu.map(b => dong(b.ten || 'Khách', mo(b.trang.giay, b.trang.trang.length, b.loai, b.luc) + (b.may ? ' · ' + b.may : '') + (b.giay ? ` · tải ${so1(b.giay[0])} giây, gửi máy in ${so1(b.giay[1])} giây` : ''), b.do ? 'Laptop tắt giữa chừng. Xem máy in đã ra bản này chưa.' : '', [nut('In lại', () => inLai(b), 'phu')], xemTruoc(b)))); $('xongTrong').hidden = cu.length > 0; $('donCu').hidden = !cu.length;
  }

  /* ---- in ---- */
  const LOI_IN = { 'chưa có máy in': 'Laptop chưa cài máy in nào.', 'không thấy máy in đã chọn': 'Không thấy máy in đã chọn. Chọn lại ở ô Máy in mặc định của trạm.' }, daBao = new Set();
  /* Máy in mặc định của Windows hay là máy in ảo (WPS, PDF): nhận bản in, báo xong mà không ra giấy. Nên luôn in vào một máy in thật đã chọn. */
  const MAY_AO = /pdf|xps|onenote|fax|wps|kingsoft|foxit|virtual|image writer|snagit|anydesk|teamviewer|ultraviewer/i; let tenMay = '';
  const laAo = m => MAY_AO.test(m.ten + ' ' + m.ma);
  let veMayCu = '';
  function veMay(c, loi = '') { // danh sách máy in ở màn hình chính, chỉ vẽ lại khi có thay đổi
    const m = c.dsMay.find(m => m.ma === c.mayIn), k = JSON.stringify([c.mayIn, c.dsMay, loi]); if (k === veMayCu) return; veMayCu = k; tenMay = m?.ten || '';
    const nhom = (t, l) => { if (!l.length) return ''; const g = document.createElement('optgroup'); g.label = t; g.append(...l.map(m => new Option(m.ten, m.ma))); return g };
    $('mayIn').replaceChildren(...(c.mayIn ? m ? [] : [new Option('Không thấy: ' + c.mayIn, c.mayIn)] : [new Option('Chưa chọn máy in', '')]), nhom('Máy in', c.dsMay.filter(m => !laAo(m))), nhom('Máy in ảo, không ra giấy', c.dsMay.filter(laAo))); $('mayIn').value = c.mayIn;
    const xau = loi || (c.mayIn && !m ? 'Không thấy máy in này. Kiểm tra máy in đã bật và cắm dây, hoặc chọn máy khác.' : m && laAo(m) ? 'Đây là máy in ảo, không ra giấy. Chọn máy in khác.' : '');
    $('mayMo').textContent = xau || 'Mọi bản in chỉ gửi tới máy này, kể cả khi Windows đổi máy in mặc định.'; $('mayMo').dataset.t = xau ? 'xau' : '';
  }
  let mayLuc = 0; const mayMoi = () => Date.now() - mayLuc < 20000 ? 0 : mayDung(); // hỏi danh sách máy in của Windows có khi mất vài giây, nên không hỏi lại ngay
  async function mayDung() {
    if (!APP) return; mayLuc = 0; const c = await APP.cai();
    if (!c.mayIn) { const that = c.dsMay.filter(m => !laAo(m)); if (that.length === 1) await APP.dat({ mayIn: c.mayIn = that[0].ma }); else { const loi = that.length ? 'Laptop có nhiều máy in. Chọn máy in ảnh ở đây.' : 'Không thấy máy in thật nào. Kiểm tra máy in đã cài trên laptop.'; veMay(c, loi); throw Object.assign(Error('may'), { k: 'in', loi: that.length ? 'Chưa chọn máy in. Chọn ở ô Máy in mặc định của trạm.' : loi }) } }
    veMay(c); mayLuc = Date.now();
  }
  /* ---- loại giấy và chất lượng: app Trạm in từ 1.1.0 cất cài đặt này và nạp lại trước mỗi lần in ---- */
  const PSK = 'http://schemas.microsoft.com/windows/2003/08/printing/printschemakeywords', PSF = 'http://schemas.microsoft.com/windows/2003/08/printing/printschemaframework';
  const TEN_CL = { Draft: 'Nháp', Normal: 'Thường', High: 'Cao', Photographic: 'Ảnh, cao nhất', Automatic: 'Tự động', Text: 'Chữ' }, TEN_GIAY = { Plain: 'Giấy thường', Photographic: 'Giấy ảnh', PhotographicGlossy: 'Giấy ảnh bóng', PhotographicHighGloss: 'Giấy ảnh bóng gương', PhotographicMatte: 'Giấy ảnh mờ', PhotographicSatin: 'Giấy ảnh lụa', PhotographicSemiGloss: 'Giấy ảnh bán bóng', CardStock: 'Giấy bìa', Label: 'Giấy nhãn', AutoSelect: 'Tự động' };
  function docXml(t, muc) { // các lựa chọn của một tính năng trong XML của Windows
    const d = new DOMParser().parseFromString(t || '<x/>', 'text/xml'), ten = (e, x) => { const [a, b] = x.includes(':') ? x.split(':') : ['', x]; return { ns: e.lookupNamespaceURI(a || null) || '', ten: b } };
    const f = [...d.getElementsByTagNameNS(PSF, 'Feature')].find(e => { const q = ten(e, e.getAttribute('name') || ''); return q.ns === PSK && q.ten === muc }); if (!f) return [];
    return [...f.children].filter(e => e.localName === 'Option' && e.getAttribute('name')).map(e => { const q = ten(e, e.getAttribute('name')), n = [...e.children].find(p => p.localName === 'Property' && ten(p, p.getAttribute('name') || '').ten === 'DisplayName'); return { ...q, k: q.ns + '|' + q.ten, nhan: n?.textContent.trim() || '' } });
  }
  let luotGiu = 0, giuHong = false; const O_GIU = { loaiGiay: ['PageMediaType', TEN_GIAY], chatIn: ['PageOutputQuality', TEN_CL] };
  function veGiu(r) {
    let co = 0; for (const [id, [muc, ten]] of Object.entries(O_GIU)) {
      const l = r.co ? docXml(r.kha, muc) : [], nay = r.co ? docXml(r.ve, muc)[0] : null, o = $(id); o.parentElement.hidden = l.length < 2; if (l.length < 2) continue; co++;
      o.replaceChildren(...(nay && l.some(x => x.k === nay.k) ? [] : [new Option('Chưa rõ, bấm để chọn', '')]), ...l.map(x => Object.assign(new Option(x.nhan || x.ns === PSK && ten[x.ten] || x.ten, x.k), { muc: { muc, ns: x.ns, ten: x.ten } }))); o.value = nay && l.some(x => x.k === nay.k) ? nay.k : '';
    }
    const xau = !r.co ? `Chưa đọc được cài đặt của máy in (${r.loi}). Trạm vẫn in theo cài đặt trong Windows.` : giuHong ? 'Lần in vừa rồi không nạp được cài đặt đã lưu. Chọn lại loại giấy và chất lượng.' : '';
    $('chatMo').textContent = xau || (co ? 'Chọn đúng loại giấy đang để trong khay. Trạm nạp lại cài đặt này trước mỗi lần in, dù ai đổi trong Windows. Mỗi khổ giấy nhớ riêng.' : 'Máy in này không cho chọn ở đây. Bấm "Bảng cài đặt của máy in", chọn loại giấy và chất lượng rồi bấm OK. Trạm nhớ lại và dùng cho mọi lần in.'); $('chatMo').dataset.t = xau ? 'xau' : '';
  }
  async function hoiGiu(viec, doi) {
    if (!APP?.giu || !tenMay) return; const me = ++luotGiu, may = MAY_AO.test(tenMay); $('chatO').hidden = may; if (may) return; $('chatKho').textContent = KHAY[khay]; const o = ['loaiGiay', 'chatIn', 'moBang'].map($); o.forEach(x => { x.disabled = true });
    try {
      const k = khay; let r = await APP.giu({ viec, khay: k, doi }); if (viec !== 'doc') giuHong = false;
      if (r.co && !r.daLuu) { // lần đầu: chọn sẵn chất lượng cao nhất rồi giữ lại
        const l = docXml(r.kha, 'PageOutputQuality'), nay = docXml(r.ve, 'PageOutputQuality')[0]?.ten, tot = ['High', 'Photographic'].map(t => l.find(x => x.ns === PSK && x.ten === t)).find(Boolean);
        r = await APP.giu({ viec: 'chinh', khay: k, doi: tot && !/^(High|Photographic)$/.test(nay) ? [{ muc: 'PageOutputQuality', ns: tot.ns, ten: tot.ten }] : [] }); if (!r.co) r = await APP.giu({ viec: 'chinh', khay: k, doi: [] });
      }
      if (me === luotGiu) veGiu(r);
    } catch (e) { if (me === luotGiu) veGiu({ co: false, loi: e.message }) } finally { if (me === luotGiu) o.forEach(x => { x.disabled = false }) }
  }
  if (APP?.giu) { $('chatCu').hidden = true; for (const id in O_GIU) $(id).onchange = e => { const m = e.target.selectedOptions[0]?.muc; if (m) hoiGiu('chinh', [m]) }; $('moBang').onclick = () => { $('chatMo').textContent = 'Đang mở bảng cài đặt của máy in. Chọn xong bấm OK.'; hoiGiu('bang') } }
  /* Hiệu ứng ảnh chạy ra từ máy in. Chỉ chạy ra khi máy in đã nhận, không làm chậm việc in. Nằm trong #app nên không lọt vào giấy in. */
  const THE = (l, ...c) => { const d = document.createElement('div'); d.className = l; d.append(...c); return d }; let canh = null;
  function dongCanh(c, nhanh) { if (!c || c.het) return; c.het = true; if (canh === c) canh = null; const x = () => { c.o.remove(); c.u.forEach(v => URL.revokeObjectURL(v)) }; if (nhanh) return x(); c.o.animate({ opacity: [1, 0] }, { duration: 350, fill: 'forwards' }); setTimeout(x, 350) }
  function moCanh(b) {
    const g = b.trang.giay, u = new Map(), url = x => { if (!u.has(x)) u.set(x, URL.createObjectURL(x.b)); return u.get(x) };
    const to = THE('toRa', ...b.trang.trang[0].map(q => Xuat.oAnh(q, url(q.x), g)), THE('loang')), chu = document.createElement('p'), o = THE('mayChay', THE('mayHinh', THE('den')), THE('khe', to), chu); o.style.setProperty('--ti', g[0] / g[1]); to.style.aspectRatio = g.join('/'); chu.textContent = `Đang gửi máy in: ${b.ten || 'Khách'}`;
    const c = { b, o, to, chu, u, ten: b.ten || 'Khách' }; o.onclick = () => dongCanh(c); return c;
  }
  function batDauCanh(b) { if (canh?.ra) return; dongCanh(canh, true); canh = moCanh(b); $('app').append(canh.o) } // tờ trước còn đang chạy ra thì để chạy nốt
  function anhRa(b) {
    if (!canh || canh.ra || canh.b !== b) { dongCanh(canh, true); canh = moCanh(b); $('app').append(canh.o) }
    const c = canh; c.ra = true; c.o.classList.add('ra'); c.chu.textContent = `Đã gửi máy in: ${c.ten}`; const it = matchMedia('(prefers-reduced-motion:reduce)').matches;
    if (it) c.to.style.transform = 'none'; else {
      c.to.animate([0, .16, .19, .38, .41, .62, .65, 1].map((v, i) => ({ transform: `translateY(${-101 + 101 * v}%)`, offset: [0, .14, .2, .36, .42, .6, .66, 1][i] })), { duration: 2600, fill: 'forwards', easing: 'linear' });
      c.to.lastChild.animate({ transform: ['translateX(-130%) skewX(-18deg)', 'translateX(230%) skewX(-18deg)'] }, { duration: 900, delay: 2600, fill: 'both', easing: 'ease-in-out' });
    }
    setTimeout(() => dongCanh(c), it ? 2000 : 4400);
  }
  async function inRa({ giay, trang, vien }) {
    await mayMoi();
    const o = $('print'), u = new Map(), url = x => { if (!u.has(x)) u.set(x, URL.createObjectURL(x.b)); return u.get(x) };
    $('trangIn').textContent = `@page{size:${giay[0]}mm ${giay[1]}mm;margin:0}@media print{#print .to{width:${giay[0]}mm;height:${giay[1] - .3}mm}}`; o.classList.toggle('vien', !!vien);
    try { o.replaceChildren(...trang.map(tr => { const d = document.createElement('div'); d.className = 'to'; d.append(...tr.map(q => Xuat.oAnh(q, url(q.x), giay))); return d })); await Promise.all([...o.querySelectorAll('img')].map(i => i.decode()));
      if (APP) { const k = await APP.in(giay, khoCua(giay) || khay); if (k.giu === 'hong' && !giuHong) { giuHong = true; hoiGiu('doc'); APP.bao('Không nạp được cài đặt chất lượng đã lưu. Mở Trạm in để chọn lại.') } if (!k.ok) throw Object.assign(Error(k.loi), { k: 'in', loi: LOI_IN[k.loi] || 'Máy in không nhận bản in. Kiểm tra máy in đã bật và cắm dây.' }) } else { print(); await cho(1500) } }
    finally { o.replaceChildren(); u.forEach(v => URL.revokeObjectURL(v)) }
  }
  async function thuNho(x) { const im = await createImageBitmap(x.b, { resizeWidth: 160, resizeQuality: 'medium' }), c = new OffscreenCanvas(im.width, im.height); c.getContext('2d').drawImage(im, 0, 0); im.close(); return c.convertToBlob({ type: 'image/jpeg', quality: .8 }) }
  async function inViec(v) { // cất vào laptop trước khi in, nên tắt máy giữa chừng cũng không in trùng
    await mayMoi(); const t0 = performance.now(), giayTu = t => (performance.now() - t) / 1000;
    await Cau.goi(`/viec/${v.id}/nhan`, { method: 'POST' }, 3); const trang = await Cau.nhan(v, k => tt(`Đang tải bản in của ${v.ten || 'khách'}: ${Math.round(k * 100)}%`, 'tot'));
    const anh = [...new Set(trang.trang.flat().map(q => q.x))], nho = []; for (const x of anh) nho.push(await thuNho(x)); if (giayTu(t0) > 60) await Cau.goi(`/viec/${v.id}/nhan`, { method: 'POST' }, 3); const tai = giayTu(t0), t1 = performance.now();
    const b = { id: v.id, ten: v.ten, loai: v.bo.loai, luc: Date.now(), trang, anh, nho, do: true }; await luu(b); cu.unshift(b); batDauCanh(b); tt(`Đang gửi máy in: ${v.ten || 'Khách'}`, 'tot'); try { await inRa(trang) } catch (e) { if (!canh?.ra) dongCanh(canh, true); cu = cu.filter(x => x !== b); await bo(b.id); throw e } anhRa(b); b.do = false; b.luc = Date.now(); b.may = tenMay; b.giay = [tai, giayTu(t1)]; await luu(b);
    await Cau.goi('/viec/' + v.id, { method: 'DELETE' }, 6).catch(() => 0); hang = hang.filter(x => x.id !== v.id);
  }
  async function lam() {
    if (chay) return; chay = true;
    try {
      for (;;) {
        for (const v of hang.filter(v => cu.some(b => b.id === v.id))) { hang = hang.filter(x => x !== v); Cau.goi('/viec/' + v.id, { method: 'DELETE' }, 3).catch(() => 0) }
        const v = hang.find(v => !loiIn.has(v.id) && !v.ban && (choIn.has(v.id) || tu && khoCua(v.bo.giay) === khay)); if (!v) break;
        dangIn = v.id; choIn.delete(v.id); ve(); try { await inViec(v) } catch (e) { if (e.k === 404) hang = hang.filter(x => x !== v); else if (e.k === 409) v.ban = true; else { loiIn.set(v.id, e.loi || 'Chưa in được. Đang thử lại, hoặc bấm In.'); if (APP && !daBao.has(v.id)) { daBao.add(v.id); APP.bao(`Chưa in được bản của ${v.ten || 'khách'}. ${e.loi || ''}`) } } } dangIn = ''; ve();
      }
    } finally { chay = false; dangIn = ''; ve(); sanSang(); if (coMoi) location.reload() }
  }
  async function inLai(b) { if (chay) return tt('Đang in bản khác. Chờ xong rồi bấm In lại.'); chay = true; tt(`Đang in lại: ${b.ten || 'Khách'}`, 'tot'); batDauCanh(b); try { await inRa(b.trang); anhRa(b); b.do = false; b.may = tenMay; await luu(b) } catch (e) { if (!canh?.ra) dongCanh(canh, true); tt(e.loi || 'Chưa in lại được. Bấm lại lần nữa.', 'xau'); await cho(3500) } chay = false; ve(); sanSang(); lam() }
  async function xoaCho(v) { if (!confirm(`Bỏ bản in của ${v.ten || 'Khách'}? Bản này sẽ không được in.`)) return; try { await Cau.goi('/viec/' + v.id, { method: 'DELETE' }, 3); hang = hang.filter(x => x !== v); ve() } catch (e) { if (e.k !== 404) alert('Chưa xóa được. Kiểm tra mạng.') } }

  /* ---- nối máy chủ ---- */
  const sanSang = () => { if (!chay && ws?.readyState === 1) MAY_AO.test(tenMay) ? tt('Đang chọn máy in ảo, không ra giấy', 'xau') : tt(tenMay ? `Sẵn sàng in ra ${tenMay}` : 'Sẵn sàng nhận bản in', 'tot') };
  async function layHang() { const d = await (await Cau.goi('/viec', {}, 2)).json(); hang = d.viec; ve(); lam() }
  async function noi() {
    clearTimeout(tNoi); if (!ma) return; if (ws && ws.readyState < 2) return;
    try {
      const { ve: v } = await (await Cau.goi('/ve', { method: 'POST' })).json(), w = ws = new WebSocket(Cau.ws(v)); let nhip = Date.now();
      w.onopen = () => { thuLai = 1; sanSang(); loiIn.clear(); layHang().catch(() => 0) };
      w.onmessage = e => { nhip = Date.now(); if (e.data === 'pong') return; const o = JSON.parse(e.data); if (o.moi) layHang().catch(() => 0); else if (o.xoa && o.xoa !== dangIn) { hang = hang.filter(x => x.id !== o.xoa); ve() } };
      const t = setInterval(() => { if (Date.now() - nhip > 50000) return w.close(); if (w.readyState === 1) w.send('ping') }, 20000);
      w.onclose = () => { clearInterval(t); if (ws === w) { ws = null; mat() } };
    } catch (e) { ws = null; if (e.k === 401) return hoiMa('Mã nhân viên chưa đúng. Nhập lại.'); mat() }
  }
  function mat() { if (!ma) return; if (!chay) tt('Mất kết nối, đang nối lại', 'xau'); clearTimeout(tNoi); tNoi = setTimeout(noi, Math.min(20000, 1000 * thuLai)); thuLai *= 2 }
  setInterval(() => { if (APP && ma) mayDung().then(sanSang).catch(() => 0); if (ws?.readyState === 1) { for (const k of [...loiIn.keys()]) loiIn.delete(k); layHang().catch(() => 0) } docCu().then(ve).catch(() => 0) }, 60000); // phòng khi lỡ tin báo
  addEventListener('online', () => { thuLai = 1; noi() });

  /* ---- mã nhân viên và cài đặt ---- */
  function hoiMa(t = '') { ma = ''; ghi('ma', ''); $('chinh').hidden = true; $('nhap').hidden = false; $('nhapLoi').textContent = t; tt('Chưa kết nối'); $('ma').value = ''; $('ma').focus() }
  $('nhap').onsubmit = async e => { e.preventDefault(); const b = $('nhap').querySelector('button'); ma = $('ma').value.trim(); if (!ma) return; b.disabled = true; $('nhapLoi').textContent = ''; try { await Cau.goi('/tt'); ghi('ma', ma); vao() } catch (l) { ma = ''; $('nhapLoi').textContent = l.k === 401 ? 'Mã nhân viên chưa đúng.' : 'Chưa nối được máy chủ. Kiểm tra mạng rồi thử lại.' } b.disabled = false };
  function vao() { $('nhap').hidden = true; $('chinh').hidden = false; tt('Đang kết nối'); ve(); mayDung().catch(() => 0).then(() => { hoiGiu('doc'); return noi() }); banMoi() }
  async function banMoi() { // app cài trên laptop cũ hơn bản đang có trên trang
    if (!APP || !CAU_HINH.banTram) return; const so = v => v.split('.').reduce((s, x) => s * 1000 + +x, 0), { phienBan } = await APP.cai(); if (so(phienBan) >= so(CAU_HINH.banTram)) return;
    const o = $('taiApp'); o.querySelector('h2').textContent = `Có app Trạm in mới ${CAU_HINH.banTram}`; o.querySelector('p').textContent = `Laptop đang dùng bản ${phienBan}. Bản mới chọn được loại giấy, chất lượng và giữ nguyên cho mọi lần in. Tải về rồi mở tệp để cài đè, mã nhân viên và máy in giữ nguyên.`; o.querySelector('a').textContent = 'Tải bản mới'; o.querySelector('a').href = CAU_HINH.taiTram; o.hidden = false;
  }
  $('tuIn').onchange = e => { tu = e.target.checked; ghi('tu', tu); lam() };
  $('donCu').onclick = async () => { if (!confirm('Xóa danh sách đã in? Các bản này sẽ không in lại được.')) return; for (const b of cu) await bo(b.id); cu = []; ve() };
  async function docApp() { const c = await APP.cai(); $('khoIn').value = c.kho; $('tuChay').checked = c.tuChay; $('phienApp').textContent = `App Trạm in ${c.phienBan}` }
  if (!APP && CAU_HINH.taiTram && /Windows NT/.test(navigator.userAgent)) { $('taiApp').hidden = false; $('taiApp').querySelector('a').href = CAU_HINH.taiTram }
  if (APP) { $('caiApp').hidden = $('mayO').hidden = false; $('caiWeb').hidden = true; addEventListener('focus', () => { if (ma) mayDung().then(sanSang).catch(() => 0) }); $('mayIn').onchange = async e => { await APP.dat({ mayIn: e.target.value }); await mayDung().catch(() => 0); hoiGiu('doc'); loiIn.clear(); sanSang(); lam() }; $('khoIn').onchange = e => APP.dat({ kho: e.target.value }); $('tuChay').onchange = e => APP.dat({ tuChay: e.target.checked }) }
  $('moCai').onclick = () => { if (APP) docApp().catch(() => 0); $('dCai').showModal() }; $('dongCai').onclick = () => $('dCai').close();
  $('thoat').onclick = () => { if (!confirm('Xóa mã nhân viên trên laptop này? Trạm in ngừng nhận bản in cho tới khi nhập lại mã.')) return; $('dCai').close(); const w = ws; ws = null; w?.close(); hoiMa() };
  $('thu').onclick = async () => { // tờ thử: khung cách mép 1 cm và thước 10 cm để đo
    if (chay) return; $('dCai').close(); chay = true; const [, , , w, h] = Xuat.KHO[khay], z = 8, c = document.createElement('canvas'); c.width = w * z; c.height = h * z; const x = c.getContext('2d'), th = Math.min(100, Math.floor((w - 24) / 10) * 10), L = (w - th) / 2; x.scale(z, z); x.fillStyle = '#fff'; x.fillRect(0, 0, w, h); x.strokeStyle = x.fillStyle = '#c4161c'; x.lineWidth = .5; x.strokeRect(10, 10, w - 20, h - 20);
    x.textAlign = 'center'; x.font = '600 7px "Segoe UI",sans-serif'; x.fillText('Trạm in PhotoGif 910', w / 2, h * .3); x.font = '4px "Segoe UI",sans-serif'; x.fillText(`Khổ ${KHAY[khay]}. Vạch dưới đây dài đúng ${th / 10} cm.`, w / 2, h * .3 + 9); x.beginPath(); for (let i = 0; i <= th; i += 10) { x.moveTo(L + i, h * .5); x.lineTo(L + i, h * .5 - 5) } x.moveTo(L, h * .5); x.lineTo(L + th, h * .5); x.stroke(); ['#e4002b', '#ff9f0a', '#ffd60a', '#157a3a', '#0071c5', '#7d3fa0'].forEach((m, i) => { x.fillStyle = m; x.fillRect(L + i * th / 6, h * .5 + 8, th / 6, 14) });
    const b = await new Promise(r => c.toBlob(r, 'image/png')); tt('Đang in thử', 'tot'); try { await inRa({ giay: [w, h], trang: [[{ x: { b, w: c.width, h: c.height }, xoay: false, l: 0, t: 0, w, h }]] }) } catch (e) { tt(e.loi || 'Chưa in thử được.', 'xau'); await cho(3500) } chay = false; sanSang(); lam();
  };

  /* laptop không tắt màn hình khi đang mở trạm in */
  const thuc = () => { if (!document.hidden) navigator.wakeLock?.request('screen').catch(() => 0) }; document.addEventListener('visibilitychange', thuc); thuc();
  if ('serviceWorker' in navigator) { const c = navigator.serviceWorker.controller; navigator.serviceWorker.addEventListener('controllerchange', () => { if (!c) return; if (chay) coMoi = true; else location.reload() }); navigator.serviceWorker.register('sw.js').then(r => setInterval(() => r.update().catch(() => 0), 36e5)).catch(() => 0) }

  /* chỉ một cửa sổ được nhận bản in, tránh in hai lần */
  const moMay = async () => { try { await docCu() } catch { return tt('Trình duyệt này không cho lưu bản in. Mở bằng Chrome hoặc Edge, không dùng cửa sổ ẩn danh.', 'xau') } ma ? vao() : hoiMa(); return new Promise(() => 0) };
  tt('Đang khởi động'); if (!navigator.locks) moMay(); else { const t = setTimeout(() => tt('Trạm in đang mở ở cửa sổ khác. Đóng cửa sổ đó để dùng ở đây.', 'xau'), 1500); navigator.locks.request('tram-in', () => { clearTimeout(t); return moMay() }) }
})();
