/* Dữ liệu chỉ nằm trên máy này (IndexedDB). Không có máy chủ, không gửi đi đâu.
   khach: {id, ten, sdt, luu, tao, sua}   anh: {id, khach, tt, w, h, mat, mun, nho, st}   goc: {id, b} (ảnh gốc) */
const Kho = (() => {
  const cho = r => new Promise((ok, k) => { r.onsuccess = () => ok(r.result); r.onerror = () => k(r.error) });
  let db = null;
  const mo = () => db ||= (async () => {
    const r = indexedDB.open('anhxuan', 2);
    r.onupgradeneeded = () => { const d = r.result; if (!d.objectStoreNames.contains('phong')) d.createObjectStore('phong', { keyPath: 'n' }); if (d.objectStoreNames.contains('khach')) return; d.createObjectStore('khach', { keyPath: 'id' }); d.createObjectStore('anh', { keyPath: 'id' }).createIndex('khach', 'khach'); d.createObjectStore('goc', { keyPath: 'id' }) };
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
    goc: id => lam(['goc'], 'readonly', g => cho(g.get(id))).then(x => x && new Blob([x.b], { type: x.t || 'image/jpeg' })),
    luuKhach: k => lam(['khach'], 'readwrite', s => { s.put(k) }),
    luuAnh: a => lam(['anh'], 'readwrite', s => { s.put(a) }),
    themAnh: (k, a, b, kieu) => lam(['khach', 'anh', 'goc'], 'readwrite', (s, t, g) => { s.put(k); t.put(a); g.put({ id: a.id, b, t: kieu }) }),
    xoaAnh: id => lam(['anh', 'goc'], 'readwrite', (a, g) => { a.delete(id); g.delete(id) }),
    xoaKhach: id => lam(['khach', 'anh', 'goc'], 'readwrite', async (k, a, g) => { k.delete(id); for (const i of await cho(a.index('khach').getAllKeys(id))) { a.delete(i); g.delete(i) } }),
    xoaHet: () => lam(['khach', 'anh', 'goc'], 'readwrite', (...s) => { s.forEach(x => x.clear()) }),
    dsPhong: () => lam(['phong'], 'readonly', p => cho(p.getAll())),
    luuPhong: f => lam(['phong'], 'readwrite', p => { p.put(f) }),
    xoaPhong: n => lam(['phong'], 'readwrite', p => { p.delete(n) }),
    ben: () => navigator.storage?.persist?.().catch(() => false),
    dung: async () => (await navigator.storage?.estimate?.().catch(() => null))?.usage || 0,
  };
})();
