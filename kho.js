/* Dữ liệu chỉ nằm trên máy này (IndexedDB). Không có máy chủ, không gửi đi đâu.
   khach: {id, ten, sdt, luu, tao, sua}   anh: {id, khach, tt, w, h, mat, mun, nho, st}   goc: {id, b} (ảnh gốc; mã thêm '#x' là bản xem 1600 điểm) */
const Kho = (() => {
  const cho = r => new Promise((ok, k) => { r.onsuccess = () => ok(r.result); r.onerror = () => k(r.error) });
  let db = null; const dangCat = new Map(); // ảnh đã hiện mà chưa cất xong: ai cần tới thì chờ. Kết quả false là không cất được
  const mo = () => db ||= (async () => {
    const r = indexedDB.open('anhxuan', 3);
    r.onupgradeneeded = () => { const d = r.result; if (!d.objectStoreNames.contains('cho')) d.createObjectStore('cho', { keyPath: 'id' }); if (!d.objectStoreNames.contains('phong')) d.createObjectStore('phong', { keyPath: 'n' }); if (d.objectStoreNames.contains('khach')) return; d.createObjectStore('khach', { keyPath: 'id' }); d.createObjectStore('anh', { keyPath: 'id' }).createIndex('khach', 'khach'); d.createObjectStore('goc', { keyPath: 'id' }) };
    const d = await cho(r); d.onversionchange = () => d.close(); return d;
  })().catch(e => { db = null; throw e });
  async function lam(ten, che, fn) { // một giao dịch, chờ ghi xong hẳn
    const t = (await mo()).transaction(ten, che), kq = fn(...ten.map(n => t.objectStore(n)));
    const xong = new Promise((ok, k) => { t.oncomplete = ok; t.onabort = t.onerror = () => k(t.error || Error('ghi')) }); const v = await kq; await xong; return v;
  }
  return {
    id: () => crypto.randomUUID?.() || Date.now().toString(36) + Math.random().toString(36).slice(2),
    dsKhach: () => lam(['khach'], 'readonly', k => cho(k.getAll())),
    dsAnh: khach => lam(['anh'], 'readonly', a => cho(a.index('khach').getAll(khach))).then(l => l.sort((a, b) => a.tt - b.tt)),
    tatCaAnh: () => lam(['anh'], 'readonly', a => cho(a.getAll())),
    hen: (id, p) => { dangCat.set(id, p); p.then(() => dangCat.delete(id)) },
    goc: async id => { await dangCat.get(id); return lam(['goc'], 'readonly', g => cho(g.get(id))).then(x => x && new Blob([x.b], { type: x.t || 'image/jpeg' })) },
    xem: async id => { await dangCat.get(id); return lam(['goc'], 'readonly', g => cho(g.get(id + '#x'))).then(x => x && new Blob([x.b], { type: 'image/jpeg' })) },
    luuXem: (id, b) => lam(['goc'], 'readwrite', async g => { if (await cho(g.getKey(id))) g.put({ id: id + '#x', b }) }), // ảnh vừa bị xóa thì thôi
    luuKhach: k => lam(['khach'], 'readwrite', s => { s.put(k) }),
    luuAnh: async a => { if (await dangCat.get(a.id) !== false) return lam(['anh'], 'readwrite', s => { s.put(a) }) }, // ảnh gốc chưa cất được thì không ghi gì
    themAnh: (k, a, b, kieu, xem) => lam(['khach', 'anh', 'goc'], 'readwrite', (s, t, g) => { s.put(k); t.put(a); g.put({ id: a.id, b, t: kieu }); if (xem) g.put({ id: a.id + '#x', b: xem }) }),
    xoaAnh: async id => { await dangCat.get(id); return lam(['anh', 'goc'], 'readwrite', (a, g) => { a.delete(id); g.delete(id); g.delete(id + '#x') }) },
    xoaKhach: id => lam(['khach', 'anh', 'goc'], 'readwrite', async (k, a, g) => { k.delete(id); for (const i of await cho(a.index('khach').getAllKeys(id))) { a.delete(i); g.delete(i); g.delete(i + '#x') } }),
    xoaHet: () => lam(['khach', 'anh', 'goc', 'cho'], 'readwrite', (...s) => { s.forEach(x => x.clear()) }),
    /* hàng chờ in: {id, khach, ten, loai, w, h (mm), pw, ph (điểm ảnh), nho, so, tao}, ảnh nét cao nằm trong goc cùng id */
    dsCho: () => lam(['cho'], 'readonly', c => cho(c.getAll())).then(l => l.sort((a, b) => a.tao - b.tao)),
    themCho: (x, b) => lam(['cho', 'goc'], 'readwrite', (c, g) => { c.put(x); g.put({ id: x.id, b, t: 'image/jpeg' }) }),
    luuCho: x => lam(['cho'], 'readwrite', c => { c.put(x) }),
    xoaCho: id => lam(['cho', 'goc'], 'readwrite', (c, g) => { c.delete(id); g.delete(id) }),
    dsPhong: () => lam(['phong'], 'readonly', p => cho(p.getAll())),
    luuPhong: f => lam(['phong'], 'readwrite', p => { p.put(f) }),
    xoaPhong: n => lam(['phong'], 'readwrite', p => { p.delete(n) }),
    ben: () => navigator.storage?.persist?.().catch(() => false),
    dung: async () => (await navigator.storage?.estimate?.().catch(() => null))?.usage || 0,
  };
})();
