/* Cầu nối với trạm in trên laptop. Dùng chung cho app (gửi bản in) và tram.html (nhận bản in). */
const Cau = (() => {
  const URL_ = CAU_HINH.tramIn || '', MB = 1048576; let ma = () => '', may = '';
  const nghi = ms => new Promise(r => setTimeout(r, ms)), loi = (k, m = k) => Object.assign(Error(m), { k });
  const CAU = { 401: 'Mã nhân viên chưa đúng. Vào Cài đặt để nhập lại.', 413: 'Bản in nặng quá. Chia ra gửi ít ảnh hơn.', 429: 'Đang gửi dồn dập quá. Chờ một phút rồi thử lại.', 507: 'Trạm in đang đầy. Mở laptop cho in bớt rồi gửi lại.', mang: 'Chưa gửi được. Kiểm tra mạng của điện thoại.' };
  async function goi(duong, o = {}, lan = 1) { // lỗi mạng hoặc máy chủ bận thì thử lại
    for (let i = 1; ; i++) {
      let r; try { r = await fetch(URL_ + duong, { ...o, headers: { 'x-ma': encodeURIComponent(ma()), 'x-may': may, ...(o.json ? { 'content-type': 'application/json' } : {}) }, body: o.json ? JSON.stringify(o.json) : o.body, signal: AbortSignal.timeout(o.han || 60000) }) } catch { r = null }
      if (r?.ok) return r; if (i >= lan || r && r.status < 500 && r.status !== 429 || r?.status === 507) throw loi(r ? r.status : 'mang'); await nghi(r?.status === 429 ? 8000 : 800 * i);
    }
  }
  /* chạy vài việc một lúc, giữ thứ tự */
  async function song(n, k, f) { let i = 0; const d = []; await Promise.all(Array.from({ length: Math.min(k, n) }, async () => { while (i < n) { const j = i++; d[j] = await f(j) } })); return d }
  /* Ảnh dựng ở 8K để lưu, còn in chỉ cần 400 điểm mỗi inch. Thu về đúng cỡ in trước khi gửi: nhẹ hơn khoảng 3 lần, laptop và máy in cũng xử lý nhanh hơn. */
  const NET = 400, daGon = new WeakMap();
  async function gonAnh(x, mm) {
    const can = Math.ceil(mm / 25.4 * NET), dai = Math.max(x.w, x.h), cu = daGon.get(x); if (cu && cu.can >= can) return cu.y; if (dai <= can * 1.15) return x;
    const im = new Image(), u = URL.createObjectURL(x.b), c = document.createElement('canvas'); try {
      im.src = u; await im.decode(); const k = can / dai; c.width = Math.round(x.w * k); c.height = Math.round(x.h * k); const g = c.getContext('2d'); g.imageSmoothingQuality = 'high'; g.drawImage(im, 0, 0, c.width, c.height);
      const b = await new Promise(r => c.toBlob(r, 'image/jpeg', .93)); if (!b || b.type !== 'image/jpeg' || b.size >= x.b.size) return x; const y = { b, w: c.width, h: c.height }; daGon.set(x, { can, y }); return y;
    } catch { return x } finally { URL.revokeObjectURL(u); im.src = ''; c.width = c.height = 0 }
  }
  async function gon(trang) { // mỗi ảnh theo chỗ in to nhất của nó
    const mm = new Map(), m = new Map(); for (const q of trang.trang.flat()) mm.set(q.x, Math.max(mm.get(q.x) || 0, q.w, q.h)); for (const [x, d] of mm) m.set(x, await gonAnh(x, d));
    return { ...trang, trang: trang.trang.map(t => t.map(q => ({ ...q, x: m.get(q.x) }))) };
  }
  /* trang: kết quả xếp trang của Xuat ({giay, trang, vien}), mỗi ảnh gửi một lần */
  async function gui(trang, ten, loai, bao) {
    bao('Đang gửi tới laptop...'); trang = await gon(trang); const l = [...new Set(trang.trang.flat().map(q => q.x))], tep = new Blob(l.map(x => x.b)), anh = l.map(x => ({ w: x.w, h: x.h, dai: x.b.size ?? x.b.byteLength }));
    const v = await (await goi('/viec', { method: 'POST', json: { ten, loai, giay: trang.giay, vien: !!trang.vien, anh, trang: trang.trang.map(t => t.map(q => ({ x: l.indexOf(q.x), l: q.l, t: q.t, w: q.w, h: q.h, xoay: !!q.xoay }))) } }, 2)).json();
    let xong = 0; try { await song(v.phan, 4, async i => { await goi(`/viec/${v.id}/${i}`, { method: 'PUT', body: tep.slice(i * v.co, (i + 1) * v.co) }, 4); bao(`Đang gửi tới laptop: ${Math.round(++xong / v.phan * 100)}%`) }); return await (await goi(`/viec/${v.id}/xong`, { method: 'POST' }, 4)).json() }
    catch (e) { goi('/viec/' + v.id, { method: 'DELETE' }).catch(() => 0); throw e }
  }
  /* tải một bản in về, trả lại đúng dạng trang của Xuat */
  async function nhan(v, bao = () => 0) {
    let xong = 0; const p = await song(v.phan, 4, async i => { const b = await (await goi(`/viec/${v.id}/${i}`, {}, 4)).blob(); bao(++xong / v.phan); return b }), tep = new Blob(p); if (tep.size !== v.dai) throw loi('thieu');
    let d = 0; const anh = v.bo.anh.map(x => { const b = tep.slice(d, d += x.dai, 'image/jpeg'); return { b, w: x.w, h: x.h } }); return { giay: v.bo.giay, vien: v.bo.vien, trang: v.bo.trang.map(t => t.map(q => ({ ...q, x: anh[q.x] }))) };
  }
  return { co: !!URL_, goi, gui, nhan, gon, NET, dat(f, m = '') { ma = f; may = m }, ws: ve => URL_.replace(/^http/, 'ws') + '/nghe?ve=' + ve, loi: e => CAU[e?.k] || (typeof e?.k === 'number' ? 'Máy chủ trạm in chưa sẵn sàng. Thử lại sau ít phút.' : CAU.mang) };
})();
