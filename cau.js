/* Cầu nối với trạm in trên laptop. Dùng chung cho app (gửi bản in) và tram.html (nhận bản in). */
const Cau = (() => {
  const URL_ = CAU_HINH.tramIn || '', MB = 1048576; let ma = () => '', may = '';
  const nghi = ms => new Promise(r => setTimeout(r, ms)), loi = (k, m = k) => Object.assign(Error(m), { k });
  const CAU = { 401: 'Mã nhân viên chưa đúng. Vào Cài đặt để nhập lại.', 413: 'Bản in nặng quá. Chia ra gửi ít ảnh hơn.', 429: 'Đang gửi dồn dập quá. Chờ một phút rồi thử lại.', 507: 'Trạm in đang đầy. Mở laptop cho in bớt rồi gửi lại.', mang: 'Chưa gửi được. Kiểm tra mạng của điện thoại.' };
  async function goi(duong, o = {}, lan = 1) { // lỗi mạng hoặc máy chủ bận thì thử lại
    for (let i = 1; ; i++) {
      let r; try { r = await fetch(URL_ + duong, { ...o, headers: { 'x-ma': encodeURIComponent(ma()), 'x-may': may, ...(o.json ? { 'content-type': 'application/json' } : {}) }, body: o.json ? JSON.stringify(o.json) : o.body, signal: AbortSignal.timeout(o.han || 60000) }) } catch { r = null }
      if (r?.ok) return r; if (i >= lan || r && r.status < 500 && r.status !== 429 || r?.status === 507) throw Object.assign(loi(r ? r.status : 'mang'), { lan: i }); await nghi(r?.status === 429 ? 8000 : 800 * i);
    }
  }
  /* chạy vài việc một lúc, giữ thứ tự */
  async function song(n, k, f) { let i = 0; const d = []; await Promise.all(Array.from({ length: Math.min(k, n) }, async () => { while (i < n) { const j = i++; d[j] = await f(j) } })); return d }
  /* Ảnh dựng ở 8K để lưu, còn in chỉ cần 400 điểm mỗi inch. Thu về đúng cỡ in trước khi gửi: nhẹ hơn khoảng 3 lần, laptop và máy in cũng xử lý nhanh hơn. */
  const NET = 400, daGon = new WeakMap();
  function gonAnh(x, mm) { // nhớ cả lượt đang thu, để gửi sẵn và lúc bấm In dùng chung một ảnh
    const can = Math.ceil(mm / 25.4 * NET), cu = daGon.get(x); if (cu && cu.can >= can) return cu.p; if (Math.max(x.w, x.h) <= can * 1.15) return x; const p = thuAnh(x, can); daGon.set(x, { can, p }); return p;
  }
  async function thuAnh(x, can) {
    const im = new Image(), u = URL.createObjectURL(x.b), c = document.createElement('canvas'); try {
      im.src = u; await im.decode(); const k = can / Math.max(x.w, x.h); c.width = Math.round(x.w * k); c.height = Math.round(x.h * k); const g = c.getContext('2d'); g.imageSmoothingQuality = 'high'; g.drawImage(im, 0, 0, c.width, c.height);
      const b = await new Promise(r => c.toBlob(r, 'image/jpeg', .93)); return !b || b.type !== 'image/jpeg' || b.size >= x.b.size ? x : { b, w: c.width, h: c.height };
    } catch { daGon.delete(x); return x } finally { URL.revokeObjectURL(u); im.src = ''; c.width = c.height = 0 }
  }
  async function gon(trang) { // mỗi ảnh theo chỗ in to nhất của nó
    const mm = new Map(), m = new Map(); for (const q of trang.trang.flat()) mm.set(q.x, Math.max(mm.get(q.x) || 0, q.w, q.h)); for (const [x, d] of mm) m.set(x, await gonAnh(x, d));
    return { ...trang, trang: trang.trang.map(t => t.map(q => ({ ...q, x: m.get(q.x) }))) };
  }
  const anhCua = trang => [...new Set(trang.trang.flat().map(q => q.x))], ta = (trang, l) => ({ giay: trang.giay, vien: !!trang.vien, trang: trang.trang.map(t => t.map(q => ({ x: l.indexOf(q.x), l: q.l, t: q.t, w: q.w, h: q.h, xoay: !!q.xoay }))) });
  const xoa = id => { if (id) goi('/viec/' + id, { method: 'DELETE' }, 2).catch(() => 0) };
  /* Đưa ảnh của một bản in lên máy chủ, mỗi ảnh gửi một lần. Trạm chưa in cho tới khi gọi chot(). */
  function dua(trang, ten, loai, bao = () => 0, sinh = false) {
    const p = { l: null, id: '', luc: Date.now(), bao, phan: 0, xong: 0, bo: false };
    p.biet = gon(trang).then(t => { trang = t; p.l = anhCua(t) }); // biết bản này gồm những ảnh nào
    p.het = (async () => {
      await p.biet; const l = p.l, tep = new Blob(l.map(x => x.b)), dung = () => { if (p.bo) throw loi('bo') }; dung();
      try {
        const v = await (await goi('/viec', { method: 'POST', json: { ten, loai, anh: l.map(x => ({ w: x.w, h: x.h, dai: x.b.size ?? x.b.byteLength })), ...ta(trang, l) } }, 2)).json(); p.id = v.id; p.phan = v.phan; if (sinh && !v.som) throw loi('cu');
        await song(v.phan, 4, async i => { dung(); await goi(`/viec/${v.id}/${i}`, { method: 'PUT', body: tep.slice(i * v.co, (i + 1) * v.co) }, 4); p.xong++; p.ke() }); dung();
      } catch (e) { p.bo = true; xoa(p.id); throw e }
    })(); p.het.catch(() => 0); p.biet.catch(() => 0);
    p.ke = () => p.phan && p.bao(`Đang gửi tới laptop: ${Math.round(p.xong / p.phan * 100)}%`); return p;
  }
  /* báo là đã bấm In. Lần gửi trước mất tin trả lời mà lần sau máy chủ nói không thấy, nghĩa là laptop đã in xong và xoá rồi. */
  const chot = async (p, trang, ten, loai) => { try { return await (await goi(`/viec/${p.id}/xong`, { method: 'POST', json: { ten, loai, ...ta(trang, p.l) } }, 4)).json() } catch (e) { if (e.k === 404 && e.lan > 1) return { mo: 1, cho: 0 }; throw e } };
  /* Gửi sẵn: bản in vừa dựng xong là đưa ảnh lên luôn, tới lúc bấm In chỉ còn báo một tiếng. Đổi ảnh hoặc đóng màn thì xoá. */
  const TUOI = 20 * 6e4; let san = null, lSom = 0;
  const thoi = () => { const p = san; san = null; lSom++; if (p) { p.bo = true; p.het.then(() => xoa(p.id), () => 0) } };
  const hop = (p, l) => !!p?.l && !p.bo && Date.now() - p.luc < TUOI && l.every(x => p.l.includes(x));
  async function som(trang) {
    if (navigator.connection?.saveData) return; const me = ++lSom, l = anhCua(await gon(trang)); await san?.biet.catch(() => 0); if (me !== lSom || hop(san, l)) return;
    thoi(); san = dua(trang, '', '', undefined, true);
  }
  /* trang: kết quả xếp trang của Xuat ({giay, trang, vien}) */
  async function gui(trang, ten, loai, bao) {
    bao('Đang gửi tới laptop...'); lSom++; trang = await gon(trang); await san?.biet.catch(() => 0); let p = hop(san, anhCua(trang)) ? san : null; if (p) san = null; else thoi();
    if (p) { p.bao = bao; p.ke(); await p.het.catch(() => { p = null }) } // gửi sẵn bị hỏng thì gửi lại từ đầu
    for (;;) {
      const cu = p; if (!p) { p = dua(trang, ten, loai, bao); await p.het }
      try { return await chot(p, trang, ten, loai) } catch (e) { xoa(p.id); if (!cu || !(e.k >= 400 && e.k < 429)) throw e; p = null } // máy chủ nói rõ là không còn ảnh gửi sẵn thì mới gửi lại; mất mạng thì không, kẻo in hai lần
    }
  }
  /* tải một bản in về, trả lại đúng dạng trang của Xuat */
  async function nhan(v, bao = () => 0) {
    let xong = 0; const p = await song(v.phan, 4, async i => { const b = await (await goi(`/viec/${v.id}/${i}`, {}, 4)).blob(); bao(++xong / v.phan); return b }), tep = new Blob(p); if (tep.size !== v.dai) throw loi('thieu');
    let d = 0; const anh = v.bo.anh.map(x => { const b = tep.slice(d, d += x.dai, 'image/jpeg'); return { b, w: x.w, h: x.h } }); return { giay: v.bo.giay, vien: v.bo.vien, trang: v.bo.trang.map(t => t.map(q => ({ ...q, x: anh[q.x] }))) };
  }
  return { co: !!URL_, goi, gui, som, thoi, nhan, gon, NET, dat(f, m = '') { ma = f; may = m }, ws: ve => URL_.replace(/^http/, 'ws') + '/nghe?ve=' + ve, loi: e => CAU[e?.k] || (typeof e?.k === 'number' ? 'Máy chủ trạm in chưa sẵn sàng. Thử lại sau ít phút.' : CAU.mang) };
})();
