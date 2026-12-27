/* Kho mẫu: hộp xem tất cả mẫu theo nhóm, chỉ vẽ mẫu đang nằm trong màn hình. Dùng chung cho thiệp, lịch, tranh và liễn */
const KhoMau = (() => {
  const $ = id => document.getElementById(id), nut = (t, f) => { const b = document.createElement('button'); b.type = 'button'; b.textContent = t; b.onclick = f; return b };
  /* mỗi phần tử con là nút có canvas ở đầu, _m là mẫu. ve(canvas, mẫu) */
  const io = new WeakMap(); function thoi(goc) { const o = io.get(goc); if (o) { o.tat = true; o.i.disconnect(); io.delete(goc) } }
  function dan(goc, ve) {
    thoi(goc); const o = { tat: false, q: [], ban: false }; io.set(goc, o);
    const chay = async () => { if (o.ban) return; o.ban = true; while (o.q.length && !o.tat) { const b = o.q.shift(); if (b.isConnected) try { await ve(b.firstChild, b._m); b.firstChild.dataset.xong = 1 } catch (e) { console.error(e) } await new Promise(r => setTimeout(r)) } o.ban = false };
    o.i = new IntersectionObserver(l => { for (const e of l) if (e.isIntersecting) { o.i.unobserve(e.target); o.q.push(e.target) } chay() }, { root: goc, rootMargin: '120px' }); for (const b of goc.children) if (b._m) o.i.observe(b);
  }
  const the = (m, [w, h], bat, chon) => { const b = nut('', chon), c = document.createElement('canvas'); c.width = w; c.height = h; b._m = m; b._v = m.id; b.setAttribute('aria-pressed', bat); b.append(c, m.ten); return b };
  /* k: {ten, nhom: [[mã, tên]], mau, co: mẫu => [rộng, cao], ve, chon: mã mẫu, dat(mẫu), nhomNay} */
  let K = null, nhomK = '';
  function nhom(n) { nhomK = n; const l = K.mau.filter(m => !n || m.nhom === n), [w, h] = K.co(l[0]); [...$('kNhom').children].forEach(b => b.setAttribute('aria-pressed', b._n === n)); const g = $('kLuoi'); g.style.setProperty('--w', w > h ? '150px' : '104px'); g.replaceChildren(...l.map(m => the(m, K.co(m), m.id === K.chon, () => { K.dat(m); $('dKho').close() }))); g.scrollTop = 0; dan(g, K.ve) }
  function mo(k) {
    K = k; $('kTen').textContent = k.ten; $('kNhom').replaceChildren(...[['', `Tất cả · ${k.mau.length}`], ...k.nhom].map(([n, t]) => { const b = nut(n ? `${t} · ${k.mau.filter(m => m.nhom === n).length}` : t, () => nhom(n)); b._n = n; return b })); $('kNhom').hidden = k.nhom.length < 2; $('kNhom').scrollLeft = 0; $('dKho').showModal(); document.activeElement?.blur(); nhom(k.nhomNay || '');
    $('kLuoi').querySelector('[aria-pressed=true]')?.scrollIntoView({ block: 'center' });
  }
  $('dKho').addEventListener('close', () => { thoi($('kLuoi')); $('kLuoi').replaceChildren(); K = null });
  return { dan, thoi, the, mo };
})();
