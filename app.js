/* Điều khiển app: khách, ảnh, chỉnh sửa, in và lưu */
const App = {}; // phần dùng chung cho tienich.js
{
  const PHIEN = '3.1.0';
  const $ = i => document.getElementById(i), cho = ms => new Promise(r => setTimeout(r, ms)), kep = (v, a, b) => Math.min(b, Math.max(a, v));
  const XUAN = 'Xuân Đinh Mùi 2027', VAL = 'Valentine 14.2.2027';
  const CUOI = `Điện Máy Xanh 99 Hùng Vương · ${XUAN}\nCảm ơn Anh/Chị đã lựa chọn chúng em giữa muôn vàn lựa chọn ngoài kia`;
  /* phông lưu theo tên nên thêm bớt tùy ý */
  const F_CHUC = [['theo', 700, 'Theo mẫu'], ['TP Thien An', 400, 'Thiên An'], ['Charm', 700, 'Nét bút lông'], ['Dancing Script', 700, 'Thư pháp mềm'], ['Smooch', 400], ['Carattere', 400], ['Kings', 400], ['Birthstone Bounce', 500], ['Arizonia', 400], ['Gwendolyn', 700], ['Style Script', 400], ['Srisakdi', 700], ['Festive', 400], ['Comforter', 400], ['Birthstone', 400], ['The Nautigal', 700], ['Vujahday Script', 400], ['Story Script', 400], ['Sansita Swashed', 700], ['Protest Revolution', 400], ['Sedgwick Ave Display', 400], ['Pacifico', 400, 'Tròn vui'], ['Lobster', 400, 'Đậm đà'], ['Be Vietnam Pro', 800, 'Hiện đại'], ['Charmonman', 700], ['Water Brush', 400], ['Splash', 400], ['Comforter Brush', 400], ['Kolker Brush', 400], ['Hurricane', 400], ['Praise', 400], ['Pattaya', 400], ['Sriracha', 400], ['Tapestry', 400], ['Lora', 700], ['Baloo 2', 700], ['Mali', 700], ['Grandstander', 700], ['Patrick Hand', 400], ['Yeseva One', 400, 'Cổ điển mềm'], ['Prata', 400, 'Cổ điển thanh'], ['Old Standard TT', 700, 'Chữ in sách xưa'], ['Playfair Display', 800, 'Trang trọng'], ['Alfa Slab One', 400, 'Lịch bloc xưa'], ['Bevan', 400, 'Áp phích xưa'], ['Chonburi', 400, 'Bảng hiệu xưa'], ['Lemonada', 700, 'Nét tròn thập niên 90'], ['Dela Gothic One', 400, 'Đậm vuông'], ['Bungee', 400, 'Biển hiệu'], ['Sigmar One', 400, 'Mập vui'], ['Saira Stencil One', 400, 'Chữ khắc lỗ'], ['Cousine', 700, 'Máy đánh chữ']];
  const F_KY = [['Great Vibes', 400], ['TP Thien An', 400], ['Momo Signature', 400], ['Ms Madi', 400], ['Whisper', 400], ['Luxurious Script', 400], ['Pinyon Script', 400], ['Beau Rivage', 400], ['Qwitcher Grypen', 700], ['Italianno', 400], ['Smooch', 400], ['Carattere', 400], ['Kings', 400], ['Birthstone Bounce', 500], ['Arizonia', 400], ['Gwendolyn', 700], ['Style Script', 400], ['Srisakdi', 700], ['Festive', 400], ['Comforter', 400], ['Birthstone', 400], ['The Nautigal', 700], ['Vujahday Script', 400], ['Story Script', 400], ['Sansita Swashed', 700], ['Dancing Script', 700], ['Alex Brush', 400], ['Imperial Script', 400], ['Allura', 400], ['Charm', 700], ['Charmonman', 700], ['Water Brush', 400], ['Splash', 400], ['Corinthia', 700], ['Ephesis', 400], ['Mea Culpa', 400], ['MonteCarlo', 400], ['Lavishly Yours', 400], ['Meow Script', 400], ['Qwigley', 400], ['WindSong', 500], ['Hurricane', 400], ['Kolker Brush', 400], ['Comforter Brush', 400], ['Praise', 400]];
  const NHOM = [['hop', 'Claude chọn'], ['do', 'Tết đỏ'], ['tet', 'Tết cổ truyền'], ['valentine', 'Valentine'], ['ongba', 'Chúc ông bà'], ...Ve.LOAI];
  const nhomCua = id => Ve.KHUNG.find(k => k.id === id)?.nhom || 'do', dipCua = id => { const n = nhomCua(id); return ['valentine', 'ongba'].includes(n) ? n : LOICHUC['g_' + n] && !['do', 'tet'].includes(n) ? 'g_' + n : 'tet' };
  const laTet = d => d !== 'valentine' && d !== 'ongba' && !d.startsWith('g_'), mauCua = id => Ve.KHUNG.find(k => k.id === id) || Ve.KHUNG[0], homNay = () => new Date().toLocaleDateString('en-GB').replace(/\//g, '.');
  /* dòng chân ảnh đổi theo dịp: Tết, Valentine hoặc ngày chụp */
  const doiMua = (t, d, ngay) => t.replace(/ · (Xuân Đinh Mùi 2027|Valentine 14\.2\.2027|\d\d\.\d\d\.\d{4})/, () => ' · ' + (d === 'valentine' ? VAL : d.startsWith('g_') ? ngay || homNay() : XUAN));
  const ngau = l => l[Math.random() * l.length | 0];

  /* kiểu mặc định của nhân viên, nhớ cho lần sau */
  const TAT = { mun: false, min: 0, sang: 0, tham: 0 }; // làm đẹp mặc định tắt
  const DEP0 = { mun: true, min: 40, sang: 15, tham: 30 };
  const cai = { khung: 'mai', fx: 'theo', fxN: 3, fontChuc: 'theo', cuoi: CUOI, fKy: 'Great Vibes', goc: 'br', mauKy: 'trang', co: 1, vien: true, logo: true, logoO: 'a', logoCo: 1, mau: 'sang', dep: TAT };
  const GOC = structuredClone(cai);
  const chung = { kho: '10x15', cach: 'a4', n: 4, doi: 0, claude: true, ma: '', ban: 0, bu: 100, tram: false };
  try { const l = JSON.parse(localStorage.getItem('anhxuan') || '{}'); for (const k in cai) if (k in (l.cai || {})) cai[k] = l.cai[k]; for (const k in chung) if (k in (l.chung || {})) chung[k] = l.chung[k] } catch { }
  if (!Xuat.KHO[chung.kho]) chung.kho = '10x15'; if (!Ve.KHUNG.some(k => k.id === cai.khung)) cai.khung = 'mai';
  if (chung.ban < 2) { if (cai.fontChuc === 'TP Thien An') cai.fontChuc = 'theo'; chung.ban = 2 }
  if (!chung.doi) { chung.cach = 'a4'; chung.doi = 1 } // cửa hàng dùng giấy A4
  const nhoCai = () => { try { localStorage.setItem('anhxuan', JSON.stringify({ cai, chung })) } catch { } };

  let khach = null, ds = [], cur = -1; // khách đang làm, các ảnh, ảnh đang mở
  let vua = null, daLam = null, xuly = null, slack = { sx: 1, sy: 1 }, xemGoc = false, luot = 0;
  const A = () => ds[cur], S = () => ds[cur]?.st;

  /* ---- thông báo, hỏi ---- */
  let tBao = 0;
  function bao(t) { const b = $('bao'); b.textContent = t; try { b.hidePopover(); b.showPopover() } catch { } clearTimeout(tBao); tBao = setTimeout(() => { try { b.hidePopover() } catch { } }, 2600) }
  function hoi(tieu, mo, nut) { // nut: [chữ, lớp, giá trị]
    return new Promise(ok => {
      $('hTieu').textContent = tieu; $('hMo').textContent = mo; let kq = null;
      $('hNut').replaceChildren(...nut.map(([t, c, v]) => { const b = document.createElement('button'); b.type = 'button'; b.className = 'nut ' + c; b.textContent = t; b.onclick = () => { kq = v; $('dHoi').close() }; return b }));
      $('dHoi').onclose = () => ok(kq); $('dHoi').showModal();
    });
  }
  for (const b of document.querySelectorAll('.dongLai')) b.onclick = () => b.closest('dialog').close();
  for (const d of document.querySelectorAll('dialog.to')) d.addEventListener('click', e => { if (e.target === d) d.close() });

  /* ---- ảnh và canvas ---- */
  const ve2d = (w, h) => { const c = document.createElement('canvas'); c.width = Math.round(w); c.height = Math.round(h); return c };
  const bo = c => { if (c) c.width = c.height = 0 }; // trả bộ nhớ ngay, iPhone giới hạn bộ nhớ canvas
  async function moAnh(b, dai) {
    const u = URL.createObjectURL(b), im = new Image(); try { im.src = u; await im.decode(); const W = im.naturalWidth, H = im.naturalHeight, k = Math.min(1, dai / Math.max(W, H), Math.sqrt(16.7e6 / W / H)), c = ve2d(Math.floor(W * k), Math.floor(H * k)), x = c.getContext('2d', { willReadFrequently: true }); x.fillStyle = '#fff'; x.fillRect(0, 0, c.width, c.height); x.imageSmoothingQuality = 'high'; x.drawImage(im, 0, 0, c.width, c.height); c.goc = [W, H]; return c } finally { URL.revokeObjectURL(u) }
  }
  const jpg = async (c, q) => (await new Promise((ok, k) => c.toBlob(b => b ? ok(b) : k(Error('canvas')), 'image/jpeg', q))).arrayBuffer();
  const jpgNho = c => { const [l, t] = c.toDataURL('image/jpeg', .85).split(','); if (!/jpeg/.test(l)) throw Error('canvas'); const s = atob(t), u = new Uint8Array(s.length); for (let i = 0; i < u.length; i++) u[i] = s.charCodeAt(i); return u.buffer }; // ảnh nhỏ nén ngay, toBlob của Chrome chờ máy rảnh mới chạy
  const uNho = new Map(); // địa chỉ ảnh nhỏ
  const urlNho = a => { const o = uNho.get(a.id); if (o && o.n === a.nho) return o.u; if (o) URL.revokeObjectURL(o.u); const u = a.nho ? URL.createObjectURL(new Blob([a.nho], { type: 'image/jpeg' })) : ''; uNho.set(a.id, { n: a.nho, u }); return u };

  const phongCua = (l, n) => { const f = l.find(f => f[0] === n) || l[0]; return { n: f[0], w: f[1], vni: f[3], nap: f[4] } };
  const ptr = (s, photo) => ({ ...s, photo, fontChuc: s.fontChuc === 'theo' ? null : phongCua(F_CHUC, s.fontChuc), sign: { kieu: s.kieu, ten: s.ten, font: phongCua(F_KY, s.fKy), net: s.net, goc: s.goc, mau: s.mauKy, co: s.co } });
  const depOn = d => d.mun || d.min || d.sang || d.tham;
  const lamDep = (src, a) => { const d = a.st.dep, co = depOn(d) && a.mat?.length; return co || a.st.cham.length ? Dep.lam(src, a.mat || [], { ...(co ? d : {}), mun: co && d.mun ? a.mun : [], cham: a.st.cham }) : src };
  async function chu(s) { // chờ phông tải xong
    const t = [...(mauCua(s.khung).phong || []).map(([n, w]) => [{ n, w }, s.chuc + (s.tua || '') + 'ABCĐabcđấửộ0123']), [phongCua(F_CHUC, s.fontChuc === 'theo' ? 'TP Thien An' : s.fontChuc), s.chuc], [phongCua(F_KY, s.fKy), s.ten], [{ n: 'Be Vietnam Pro', w: 600 }, s.cuoi], [{ n: 'Charm', w: 700 }, s.chuc + '0123,'], [{ n: 'TP Thien An', w: 400 }, 'Lộc Cung Chúc Tân Xuân']];
    await Promise.all(t.map(([f, x]) => document.fonts.load(`${f.w} 40px "${f.n}"`, x || 'a').catch(() => 0)));
  }

  /* tự canh để gương mặt nằm trong khung; nhân viên đã kéo tay thì giữ nguyên */
  function canMat(a, L, im, s = a.st) {
     if (s.tayKeo || s.zoom !== 1) return false; if (!a.mat?.length) { const v = L.sy > .5 ? .55 : 0; if (s.py === v) return false; s.py = v; return true } // không thấy mặt: ưu tiên phần trên ảnh
    const q = s.rot, W = im.width, H = im.height, d = a.mat.flatMap(m => m.map(([x, y]) => { x = (x - .5) * W * L.k; y = (y - .5) * H * L.k; return q === 0 ? [x, y] : q === 1 ? [-y, x] : q === 2 ? [-x, -y] : [y, -x] }));
    const X = d.map(p => p[0]), Y = d.map(p => p[1]), x = (Math.min(...X) + Math.max(...X)) / 2, y = (Math.min(...Y) + Math.max(...Y)) / 2, cao = (q % 2 ? W : H) * L.k - 2 * L.sy;
    const px = L.sx > .5 ? kep(-x / L.sx, -1, 1) : 0, py = L.sy > .5 ? kep((-cao * .08 - y) / L.sy, -1, 1) : 0; if (Math.abs(px - s.px) + Math.abs(py - s.py) < .02) return false; s.px = px; s.py = py; return true;
  }
  function veDung(c, a, im) { let L = Ve.draw(c, ptr(a.st, im)); if (canMat(a, L, im)) L = Ve.draw(c, ptr(a.st, im)); return L }

  /* ---- vẽ xem trước ---- */
  let raf = 0, tLuu = 0, tKhung = 0, tChu = 0, tDep = 0;
  /* vẽ ngay bằng vân giấy thô, dựng vân mịn từng chút một rồi vẽ lại */
  const veMin = async (v, thoi) => { const l = Tranh.nhanh(v); if (l.length) { await Tranh.bu(l, thoi); if (!thoi()) v() } }; let luotCv = 0;
  function coCv() { const [W, H] = Xuat.co(chung.kho, S().ngang), k = 860 / Math.min(W, H), w = Math.round(W * k), h = Math.round(H * k), c = $('cv'); if (c.width !== w || c.height !== h) { c.width = w; c.height = h; xepCv() } return c }
  /* mở ảnh: hiện ngay ảnh nhỏ đã lưu, bản nét vẽ xong thì thay vào */
  async function hienTam(a, me) { if (!a.nho) return; const im = new Image(); im.src = urlNho(a); try { await im.decode() } catch { return } if (me !== luot || xuly) return; const c = coCv(); if (Math.abs(im.naturalWidth / im.naturalHeight - c.width / c.height) < .03) c.getContext('2d').drawImage(im, 0, 0, c.width, c.height) }
  function ve() { if (!raf) raf = requestAnimationFrame(() => { raf = 0; if (!xuly) return; const me = ++luotCv, c = coCv(); veMin(() => { slack = veDung(c, A(), xemGoc ? vua : xuly) }, () => me !== luotCv || !xuly) }) }
  function xepCv() { // ảnh luôn nằm giữa
    const c = $('cv'), r = $('san').getBoundingClientRect(), ti = c.width / c.height, h0 = Math.min((r.width - 28) / ti, r.height - 16), h = h0, w = h * ti; if (h <= 0) return; c.style.cssText = `width:${w}px;height:${h}px;left:${(r.width - w) / 2}px;top:${(r.height - h) / 2}px` }
  new ResizeObserver(xepCv).observe($('san'));
  /* o: thay đổi; khung: vẽ lại ảnh nhỏ của các mẫu */
  function doi(o, khung) {
    const s = S(); if (!s) return; Object.assign(s, o); for (const k in o) if (k in cai) cai[k] = o[k]; nhoCai();
    dongBo(); ve(); hen(); if (khung) henKhung(); clearTimeout(tChu); tChu = setTimeout(async () => { await chu(s); ve(); if (khung) henKhung() }, 50);
  }
  function hen() { A().ban = false; clearTimeout(tLuu); tLuu = setTimeout(luuNgay, 700) }
  async function luuNgay() { // cất ảnh đang mở và ảnh nhỏ của nó
    clearTimeout(tLuu); const a = A(); if (!a || a.ban !== false || !xuly) return; a.ban = true;
    await chu(a.st); const [W, H] = Xuat.co(chung.kho, a.st.ngang), k = 300 / Math.max(W, H), c = ve2d(W * k * 1.5, H * k * 1.5); if (a !== A() || !xuly) { a.ban = false; return } veDung(c, a, xuly);
    a.nho = jpgNho(c); bo(c); const im = $('cuon').querySelector(`[data-v="${a.id}"] img`); if (im) im.src = urlNho(a);
    try { khach.sua = Date.now(); await Kho.luuAnh(sach(a)); await Kho.luuKhach(khach) } catch { bao('Chưa lưu được. Kiểm tra dung lượng trống của điện thoại.') }
  }
  const sach = ({ ban, ...a }) => a;
  addEventListener('pagehide', luuNgay); document.addEventListener('visibilitychange', () => { if (document.hidden) luuNgay() });

  const dang = t => { $('dangLam').hidden = !t; $('dangLam').textContent = t || '' };
  /* mẫu ảnh xưa có tông màu riêng, chỉ dùng khi nhân viên chưa tự chọn tông */
  const mauHop = s => s.mauTay ? s.mau : mauCua(s.khung).mau || cai.mau;
  function toMau() { const s = S(); if (xuly && xuly !== daLam && xuly !== vua) bo(xuly); xuly = Ve.tone(daLam || vua, s.mau, s.sangAnh); ve(); henKhung() }
  const dangTim = new WeakMap(); // tránh dò hai lần cùng một ảnh
  /* chỉ chạy khi nhân viên bật làm đẹp, mở Ảnh thẻ hoặc bấm Canh mặt ở Lịch nghệ thuật. Không bao giờ tự chạy lúc mở ảnh vì làm iPhone đứng máy */
  async function timMat(a, src, co) {
    if (a.mat) return; if (!dangTim.has(a)) dangTim.set(a, (async () => { const mat = await Dep.tim(src, co); a.mun = Dep.timMun(src, mat); a.mat = mat })().finally(() => dangTim.delete(a)));
    await dangTim.get(a);
  }
  async function tinhDep() { // nhận diện một lần cho mỗi ảnh, các lần sau dùng lại
    const me = luot, a = A(); if (!vua) return;
    if (!a.mat && depOn(a.st.dep)) {
      dang('Đang làm đẹp'); await cho(60);
      try { await timMat(a, vua); if (me !== luot) return; hen() }
      catch { a.st.dep = { ...TAT }; if (me === luot) { dang(''); dongBo(); bao('Chưa làm đẹp được trên máy này') } return }
    }
    if (me !== luot) return; if (daLam && daLam !== vua) bo(daLam); daLam = lamDep(vua, a); dang(''); toMau(); dongBo(); hen();
  }
  const henDep = () => { clearTimeout(tDep); tDep = setTimeout(tinhDep, 90) };

  /* bản xem 1600 điểm cất cạnh ảnh gốc: mở ảnh, làm lịch, ghép ảnh khỏi phải giải mã lại ảnh gốc 12 triệu điểm */
  async function anhXem(a, dai) {
    if (Math.max(a.w || 9999, a.h || 9999) <= 1600) return moAnh(await Kho.goc(a.id), dai); const x = await Kho.xem(a.id); if (x) return moAnh(x, dai);
    const c = await moAnh(await Kho.goc(a.id), 1600); try { await Kho.luuXem(a.id, await jpg(c, .9)) } catch { } if (dai >= Math.max(c.width, c.height)) return c; const k = dai / Math.max(c.width, c.height), n = ve2d(c.width * k, c.height * k), x2 = n.getContext('2d', { willReadFrequently: true }); x2.imageSmoothingQuality = 'high'; x2.drawImage(c, 0, 0, n.width, n.height); bo(c); return n;
  }
  /* giữ 3 ảnh vừa mở trong bộ nhớ: bấm qua lại là hiện ngay */
  const nhoVua = new Map(), cat = (id, c) => { nhoVua.delete(id); nhoVua.set(id, c); for (const [k, v] of nhoVua) { if (nhoVua.size <= 3) break; if (v === vua || k === id) continue; nhoVua.delete(k); bo(v) } }, quen = id => { const c = nhoVua.get(id); nhoVua.delete(id); if (c && c !== vua) bo(c) };
  async function layVua(a) { const c = nhoVua.get(a.id) || await anhXem(a, 1600), d = nhoVua.get(a.id); if (d && d !== c) { bo(c); return d } cat(a.id, c); return c }
  let tKe = 0; const sanKe = () => { clearTimeout(tKe); tKe = setTimeout(async () => { const a = ds[cur + 1]; if (a && !nhoVua.has(a.id) && !document.hidden) await layVua(a).catch(() => 0) }, 700) };

  async function chon(i) {
    if (cur >= 0 && cur !== i) await luuNgay();
    const me = ++luot; cur = i; for (const c of new Set([daLam, xuly])) if (c !== vua) bo(c); if (vua && ![...nhoVua.values()].includes(vua)) bo(vua); vua = daLam = xuly = null;
    const co = ds.length > 0; $('trong').hidden = co; $('cv').hidden = $('duoi').hidden = !co; dang(''); veDau(); veCuon(); if (!co) return;
    const a = A(); hienTam(a, me); xemNhom(a.st.hop?.includes(a.st.khung) ? 'hop' : nhomCua(a.st.khung), true); veDang(); dongBo(); veGoiY(); vePad();
    try { const c = await layVua(a); if (me !== luot) return; vua = c } catch { if (me === luot) bao('Không mở được ảnh này.'); return }
    $('cuon').querySelector('[aria-pressed=true]')?.scrollIntoView({ block: 'nearest', inline: 'center' });
    await chu(a.st); if (me !== luot) return; if (!a.mat && depOn(a.st.dep)) toMau(); await tinhDep(); ve(); sanKe();
  }

  /* ---- khách ---- */
  const taoKhach = () => ({ id: Kho.id(), ten: '', sdt: '', luu: false, tao: Date.now(), sua: Date.now() });
  const nhoMo = () => { try { ds.length ? localStorage.setItem('anhxuan-mo', khach.id) : localStorage.removeItem('anhxuan-mo') } catch { } };
  function veDau() { const n = ds.length; $('tenKhach').textContent = khach.ten || khach.sdt || (khach.luu ? 'Khách' : 'Khách mới'); $('phuDe').textContent = !n ? '' : khach.luu ? `${n} ảnh · Đã lưu` : `${n} ảnh · Bấm để lưu tên`; $('khachMoi').disabled = !n; $('tieuDe').disabled = !n }
  async function moKhach(k) { await luuNgay(); luot++; for (const id of [...nhoVua.keys()]) quen(id); khach = k; ds = k.id ? await Kho.dsAnh(k.id) : []; for (const a of ds) if (!a.mat) a.st.dep = { ...TAT }; cur = -1; nhoMo(); thu(false); await chon(ds.length ? 0 : -1) }
  const khachTrong = () => moKhach(taoKhach());

  function hopLuu(moi) { // moi: đang chuyển sang khách khác. Trả về 'luu' | 'xoa' | null
    return new Promise(ok => {
      let kq = null; const d = $('dLuu'); $('lTieu').textContent = moi ? 'Lưu khách này trước?' : 'Thông tin khách'; $('lMo').textContent = moi ? `Khách đang có ${ds.length} ảnh. Lưu lại để sau này tìm và in tiếp, hoặc xóa hẳn khỏi máy.` : 'Lưu tên hoặc số điện thoại để sau này tìm lại và in tiếp.';
      $('lTen').value = khach.ten; $('lSdt').value = khach.sdt; $('lLoi').textContent = ''; $('lXoa').textContent = moi ? 'Xóa hẳn, không lưu' : 'Xóa khách và ảnh';
      $('lOk').onclick = async e => {
        e.preventDefault(); const ten = $('lTen').value.trim().replace(/\s+/g, ' '), sdt = $('lSdt').value.replace(/[^\d+]/g, '').replace(/^\+?84(?=\d{9}$)/, '0');
        if (!ten && !sdt) return $('lLoi').textContent = 'Nhập tên hoặc số điện thoại của khách.'; if (sdt && !/^0\d{9,10}$/.test(sdt)) return $('lLoi').textContent = 'Số điện thoại cần 10 số, bắt đầu bằng 0.';
        try {
          await luuNgay(); const cu = sdt && (await Kho.dsKhach()).find(k => k.luu && k.sdt === sdt && k.id !== khach.id);
          if (cu) {
            const c = await hoi('Số này đã có trong máy', `${cu.ten || 'Khách'} · ${cu.sdt}. Gộp ảnh mới vào khách đó?`, [['Gộp vào khách đó', 'chinh', 'gop'], ['Lưu thành khách riêng', 'phu', 'rieng'], ['Quay lại', 'phu', null]]); if (!c) return;
            if (c === 'gop') { chuyen.set(khach.id, cu); const l = await Kho.dsAnh(cu.id), t = (l.at(-1)?.tt || 0) + 1; for (const [i, a] of ds.entries()) { a.khach = cu.id; a.tt = t + i; await Kho.luuAnh(sach(a)) } await Kho.xoaKhach(khach.id); const giu = A()?.id; Object.assign(cu, { ten: ten || cu.ten, sua: Date.now() }); await Kho.luuKhach(cu); khach = cu; ds = await Kho.dsAnh(cu.id); cur = Math.max(0, ds.findIndex(a => a.id === giu)); nhoMo(); kq = 'luu'; veDau(); veCuon(); d.close(); return bao(`Đã gộp vào ${cu.ten || cu.sdt}`) }
          }
          Object.assign(khach, { ten, sdt, luu: true, sua: Date.now() }); await Kho.luuKhach(khach); Kho.ben(); kq = 'luu'; veDau(); d.close(); bao(`Đã lưu ${ten || sdt}`);
        } catch { $('lLoi').textContent = 'Chưa lưu được. Kiểm tra dung lượng trống của điện thoại.' }
      };
      $('lXoa').onclick = async () => { if (!moi && !await hoi('Xóa khách này?', `${ds.length} ảnh cùng tên và số điện thoại sẽ mất hẳn, không lấy lại được.`, [['Xóa hẳn', 'do', true], ['Giữ lại', 'phu', false]])) return; const con = App.demCho?.(khach.id); await xoaKhachNay(); kq = 'xoa'; d.close(); bao(con ? 'Đã xóa khách. Ảnh trong hàng chờ in vẫn còn.' : 'Đã xóa khách và ảnh') };
      $('lHuy').onclick = () => d.close(); d.onclose = () => ok(kq); d.showModal();
    });
  }
  async function xoaKhachNay() { clearTimeout(tLuu); luot++; const id = khach.id; chuyen.set(id, null); for (const a of ds) { quen(a.id); a.ban = true; const o = uNho.get(a.id); if (o) URL.revokeObjectURL(o.u); uNho.delete(a.id) } await Kho.xoaKhach(id); ds = []; cur = -1; xuatCu.clear(); khach = taoKhach() }
  const roiKhach = async () => !ds.length || khach.luu || await hopLuu(true); // được phép rời khách hiện tại chưa
  $('khachMoi').onclick = async () => { const ten = khach.luu && (khach.ten || khach.sdt); if (!await roiKhach()) return; await khachTrong(); if (ten) bao(`Đã lưu ${ten}. Sẵn sàng cho khách mới.`) };
  $('tieuDe').onclick = async () => { if (ds.length && await hopLuu(false) === 'xoa') khachTrong() };

  /* tìm khách */
  const phang = t => t.normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/đ/gi, 'd').toLowerCase(), ngay = t => new Date(t).toLocaleDateString('vi-VN', { day: 'numeric', month: 'numeric', year: 'numeric' });
  let dsK = [], anhK = new Map();
  function veKhach() {
    const q = phang($('timKhach').value.trim()), so = q.replace(/\D/g, ''), l = dsK.filter(k => !q || phang(k.ten).includes(q) || so && !/[a-z]/.test(q) && k.sdt.includes(so));
    $('khongCo').hidden = l.length > 0; $('khongCo').textContent = dsK.length ? 'Không tìm thấy khách nào khớp.' : 'Chưa có khách nào. Khách bạn lưu sẽ nằm ở đây.'; $('dsKhach').hidden = !l.length;
    $('dsKhach').replaceChildren(...l.slice(0, 200).map(k => {
      const li = document.createElement('li'), b = document.createElement('button'), im = new Image(), d = document.createElement('div'), t = document.createElement('strong'), p = document.createElement('span'), a = anhK.get(k.id) || [];
      b.type = 'button'; im.alt = ''; im.loading = 'lazy'; if (a[0]) im.src = urlNho(a[0]); t.textContent = k.ten || k.sdt || 'Chưa lưu tên'; p.textContent = [k.ten && k.sdt, ngay(k.sua), `${a.length} ảnh`].filter(Boolean).join(' · ');
      d.append(t, p); b.append(im, d); b.insertAdjacentHTML('beforeend', '<svg><use href="#i-dau"/></svg>'); b.onclick = async () => { if (k.id === khach.id) return $('dKhach').close(); if (!await roiKhach()) return; $('dKhach').close(); await moKhach(k) }; li.append(b); return li;
    }));
  }
  async function napKhach() { const [k, a] = await Promise.all([Kho.dsKhach(), Kho.tatCaAnh()]); anhK = new Map(); a.sort((x, y) => x.tt - y.tt).forEach(x => anhK.has(x.khach) ? anhK.get(x.khach).push(x) : anhK.set(x.khach, [x])); dsK = k.filter(x => anhK.has(x.id)).sort((x, y) => y.sua - x.sua) }
  $('moKhach').onclick = async () => { await luuNgay(); await napKhach(); $('timKhach').value = ''; veKhach(); $('dKhach').showModal(); document.activeElement?.blur() }; $('timKhach').oninput = veKhach;

  /* ---- thêm, xóa ảnh ---- */
  const tenAnh = () => { const t = S()?.ten || ''; return t === CAU_HINH.tenKy ? '' : t }; // tên mẫu không mang sang lịch, ghép ảnh, thiệp
  const cauMoi = (d, tranh, ca = ds) => { const dung = new Set([...ca.map(a => a.st.chuc), tranh]), l = LOICHUC[d][1], con = l.filter(t => !dung.has(t)); return ngau(con.length ? con : l.filter(t => t !== tranh)) };
  function kieuMoi(w, h, ca = ds, truoc = S()) { // ảnh thứ hai trở đi tự lấy mẫu khác cùng nhóm để khách có nhiều lựa chọn
    const dung = new Set(ca.map(a => a.st.khung)); let khung = cai.khung; if (dung.has(khung)) { const l = Ve.KHUNG.filter(k => k.nhom === nhomCua(khung) && !dung.has(k.id)); if (l.length) khung = ngau(l).id }
    const dc = dipCua(khung), dip = dc === 'tet' ? 'chung' : dc, ngay = homNay();
    return { ...structuredClone(cai), dep: { ...TAT }, khung, zoom: 1, px: 0, py: 0, rot: 0, mau: mauCua(khung).mau || cai.mau, sangAnh: 0, seed: 1 + (Math.random() * 999 | 0), dip, chuc: cauMoi(dip, null, ca), kieu: truoc?.kieu || 'go', ten: truoc?.ten ?? CAU_HINH.tenKy, net: structuredClone(truoc?.net || []), ngang: w > h * 1.05, cham: [], ngay, cuoi: doiMua(cai.cuoi, dc, ngay), tua: '' };
  }
  let viec = 0; // việc đang chạy nền: thêm ảnh, hỏi Claude
  const nhan = async fs => { viec++; try { return await nhanAnh(fs) } finally { viec--; dungApp() } };
  const chuyen = new Map(); // khách bị gộp hoặc xóa trong lúc ảnh của họ còn đang thêm: mã khách → khách mới, hoặc null
  /* mở ảnh ở luồng riêng (moanh.js), lấy trước một hai ảnh. Ảnh to hoặc máy ít nhân thì chỉ một luồng để không hết bộ nhớ */
  function moSan(fs) {
    const cho2 = new Map(), ds2 = [], hong = () => { for (const h of cho2.values()) h.hinh(null), h.tep(null); cho2.clear(); tho.splice(0).forEach(w => w.terminate()) }, tho = [];
    if (typeof OffscreenCanvas === 'function') try { for (let n = fs.length < 2 || (navigator.hardwareConcurrency || 2) < 4 || fs.some(f => f.size > 9e6) ? 1 : 2; n--;) { const w = new Worker('moanh.js'); tho.push(w); w.onerror = hong; w.onmessage = ({ data: d }) => { const h = cho2.get(d.i); if (!h) return; if (!d.loi && !d.xong) return h.hinh(d); if (d.loi) h.hinh(null); h.tep(d.loi ? null : d); cho2.delete(d.i) } } } catch { hong() }
    const dat = i => { if (i >= fs.length || ds2[i]) return; const h = {}, l = ['hinh', 'tep'].map(k => new Promise(r => h[k] = r)); ds2[i] = { hinh: l[0], tep: l[1] }; if (!tho.length || fs[i].type !== 'image/jpeg' || fs[i].size > 4e7) { h.hinh(null); h.tep(null) } else { cho2.set(i, h); tho[i % tho.length].postMessage({ i, f: fs[i], giu: i < 3 }) } };
    return { lay: i => { for (let k = i; k <= i + 2 * tho.length; k++) dat(k); const x = ds2[i]; ds2[i] = 1; return x }, thoi: hong };
  }
  const khungHinh = () => Promise.race([new Promise(r => requestAnimationFrame(() => setTimeout(r))), cho(120)]), nutCua = a => $('cuon').querySelector(`[data-v="${a.id}"] img`); // chờ hình lên màn hình
  const veRa = b => { const c = ve2d(b.width, b.height); c.getContext('2d', { willReadFrequently: true }).drawImage(b, 0, 0); b.close(); return c };
  async function moChinh(f) { // mở ngay trên luồng chính: ảnh không phải JPEG, hoặc máy không có luồng riêng
    const c = await moAnh(f, 1600), giu = /^image\/(jpeg|png|webp|heic|heif)$/.test(f.type) && f.size < 4e7, k = 640 / Math.max(c.width, c.height), n = ve2d(c.width * k, c.height * k); n.getContext('2d').drawImage(c, 0, 0, n.width, n.height);
    return { goc: c.goc, co: [c.width, c.height], c, n, tep: { b: giu ? await f.arrayBuffer() : await jpg(await moAnh(f, 8192), .97), kieu: giu ? f.type : 'image/jpeg', xem: Math.max(...c.goc) > 1600 ? await jpg(c, .9) : null } };
  }
  async function moMot(s, f) { const h = await s.hinh; return h ? { goc: h.goc, co: h.co, c: h.lon && veRa(h.lon), n: veRa(h.nho), tep: s.tep } : moChinh(f) }
  async function nhanAnh(fs) { // ảnh đầu hiện ngay để làm trước, các ảnh sau thêm dần phía sau
    fs = fs.filter(f => /^image\//.test(f.type) || /\.(jpe?g|png|heic|heif|webp)$/i.test(f.name)); if (!fs.length) return; let k = khach, loi = 0, da = 0; const con = () => { while (k && chuyen.has(k.id)) k = chuyen.get(k.id); return k }, dayLa = () => con()?.id === khach.id;
    const san = moSan(fs), dau = san.lay(0); await luuNgay();
    for (const [i, f] of fs.entries()) {
      if (!con()) break; if (fs.length > 1 && dayLa()) dang(`Đang thêm ảnh ${i + 1}/${fs.length}`); let a = null, som = false, cat1 = null;
      try {
        const m = await moMot(i ? san.lay(i) : dau, f), { c, n } = m; if (!con()) break;
        const l = dayLa() ? ds : await Kho.dsAnh(k.id); a = { id: Kho.id(), khach: k.id, tt: (l.at(-1)?.tt || 0) + 1, w: m.goc[0], h: m.goc[1], mat: null, mun: null, st: kieuMoi(...m.co, l, dayLa() ? S() : l.at(-1)?.st) };
        if (!da && c && dayLa()) { som = true; Kho.hen(a.id, new Promise(r => cat1 = r)); ds.push(a); cat(a.id, c); await chon(ds.length - 1); await khungHinh(); if (!con()) break; if (fs.length > 1 && dayLa()) dang(`Đang thêm ảnh ${i + 1}/${fs.length}`) } // ảnh đầu hiện trước, cất vào máy ngay sau đó
        await chu(a.st); const [W, H] = Xuat.co(chung.kho, a.st.ngang), q = 450 / Math.max(W, H), v = ve2d(W * q, H * q), t = Ve.tone(n, a.st.mau, 0); Ve.draw(v, ptr(a.st, t)); a.nho = jpgNho(v); [n, t, v].forEach(bo);
        let tep = await m.tep; if (!tep) { const x = await moChinh(f); tep = x.tep; bo(x.c); bo(x.n) }
        if (!con()) break; a.khach = k.id; // khách bị xóa đúng lúc này thì xóa luôn ảnh vừa cất, không để sót
        await Kho.themAnh(k, a, tep.b, tep.kieu || 'image/jpeg', tep.xem); cat1?.(true); if (!con()) { await Kho.xoaKhach(a.khach); break } if (!dayLa()) { if (!som) bo(c); da++; continue }
        if (som) { const x = ds.find(x => x.id === a.id); if (!x) { await Kho.xoaAnh(a.id); continue } x.nho ||= a.nho; const im = nutCua(a); if (im) im.src = urlNho(a) } else { ds.push(a); if (c) cat(a.id, c); if (da) { $('cuon').insertBefore(nutCuon(a), $('cuon').lastChild); veDau() } else await chon(ds.length - 1) } nhoMo(); da++; tuDong([a]);
      } catch (e) { loi++; const j = som ? ds.indexOf(a) : -1; if (j >= 0) { a.ban = true; quen(a.id); ds.splice(j, 1); cur = -1; await chon(Math.min(j, ds.length - 1)) } // chưa cất được thì gỡ khỏi màn hình
        if (e?.name === 'QuotaExceededError') { bao('Điện thoại hết chỗ lưu. Xóa bớt khách cũ rồi thử lại.'); loi = 0; break } } finally { cat1?.(false) }
    }
    san.thoi(); if (dayLa()) { dang(''); veDang(); sanKe() } if (loi) bao(`${loi} ảnh không mở được`);
  }
  /* ---- Claude xem ảnh: chọn mẫu, viết lời chúc, chỉnh màu ---- */
  const coClaude = () => !!(CAU_HINH.mayChu && chung.claude && chung.ma);
  const LOI = { 401: 'Mã nhân viên chưa đúng. Vào Cài đặt để nhập lại.', 429: 'Claude đang bận. App dùng mẫu và câu có sẵn.' };
  async function hoiMayChu(o, duong = '/doc') {
    viec++; try { return await goiMayChu(o, duong) } finally { viec--; dungApp() }
  }
  async function goiMayChu(o, duong) {
    const r = await fetch(CAU_HINH.mayChu + duong, { method: 'POST', headers: { 'content-type': 'application/json', 'x-ma': encodeURIComponent(chung.ma) }, body: JSON.stringify(o), signal: AbortSignal.timeout(45000) });
    if (!r.ok) throw Object.assign(Error('may chu'), { ma: r.status }); return r.json();
  }
  async function claudeDoc(a, them) { // them: nhân viên bấm viết lại
    const s = a.st, c = await anhXem(a, 1000), b = new Uint8Array(await jpg(c, .82)); bo(c); let t = ''; for (let i = 0; i < b.length; i += 32768) t += String.fromCharCode(...b.subarray(i, i + 32768));
    const doi = dipCua(s.khung).startsWith('g_') && dipCua(s.khung), mauHoi = (doi ? Ve.KHUNG.filter(k => k.nhom === nhomCua(s.khung)) : [...Ve.KHUNG.filter(k => !k.moi), ...Ve.KHUNG.filter(k => k.moi && k.nhom === 'do').slice(0, 22), ...Ve.KHUNG.filter(k => k.nhom === 'tetxua'), ...Ve.KHUNG.filter(k => k.nhom === 'bloc' && k.id.split('_')[1] % 4 === 0)]).slice(0, 118).map(k => [k.id, k.ten, k.nhom]); // máy chủ nhận tối đa 120 mẫu
    const r = await hoiMayChu({ anh: btoa(t), xoay: s.rot * 90, mau: mauHoi, nhac: (doi ? `Ảnh thuộc thể loại ${LOICHUC[doi][0]}, không phải Tết. ` : '') .concat($('nhac').value || '').slice(0, 120), dip: them && !doi ? dipCua(s.khung) : '', tranh: s.goiY || [] });
    const chuc = (Array.isArray(r.chuc) ? r.chuc : []).filter(x => typeof x === 'string' && x.trim()).map(x => x.trim().slice(0, 160)), mau = (Array.isArray(r.mau) ? r.mau : []).filter(i => mauHoi.some(k => k[0] === i)); if (!chuc.length) throw Error('rong');
    s.goiY = chuc; if (!them && mau.length) { s.hop = [...new Set(mau)]; if (!s.khungTay) { const dung = new Set(ds.filter(x => x !== a).map(x => x.st.khung)); s.khung = s.hop.find(i => !dung.has(i)) || s.hop[0]; const d = dipCua(s.khung); s.cuoi = doiMua(s.cuoi, d, s.ngay); s.dip = d === 'tet' ? (laTet(s.dip) ? s.dip : 'chung') : d } }
    if (them || !s.chucTay && !s.dipTay) { const dung = new Set(ds.filter(x => x !== a).map(x => x.st.chuc)); s.chuc = chuc.find(x => !dung.has(x)) || chuc[0]; s.chucTay = false }
    if (!them) { if (!s.mauTay) { if (mauCua(s.khung).mau) s.mau = mauCua(s.khung).mau; else if (['sang', 'hong', 'goc'].includes(r.mauAnh)) s.mau = r.mauAnh; s.sangAnh = kep(Math.round((+r.doSang || 0) / 2) * 2, -16, 16) } }
  }
  const dangHoi = new Set(); const veDang = () => { const a = A(); $('vietLai').disabled = !!a && dangHoi.has(a.id); if (a && dangHoi.has(a.id)) dang('Claude đang xem ảnh'); else if ($('dangLam').textContent.startsWith('Claude')) dang('') };
  async function goiClaude(a, them) {
    if (!coClaude() || dangHoi.has(a.id)) return false; dangHoi.add(a.id); veDang(); let ok = false;
    try { await claudeDoc(a, them); ok = true } catch (e) { if (ds.includes(a)) bao(LOI[e.ma] || 'Claude chưa xem được ảnh. App dùng mẫu và câu có sẵn.') }
    dangHoi.delete(a.id); veDang(); if (ok && ds.includes(a)) { if (a === A()) { xemNhom(a.st.hop?.length && !them ? 'hop' : nhomXem); veGoiY(); await chu(a.st); await tinhDep() } } return ok;
  }
  let hang = Promise.resolve(); // xử lý ảnh vừa thêm: Claude, vẽ lại ảnh nhỏ
  function tuDong(l) {
    const hoi = l.map((a, i) => cho(i * 400).then(() => ds.includes(a) && goiClaude(a)));
    l.forEach((a, i) => { hang = hang.then(async () => { if (!await hoi[i] || a === A() || !ds.includes(a)) return; await veLaiNho(a); if (ds.includes(a)) { const im = nutCua(a); if (im) im.src = urlNho(a) } else if (khach.id !== a.khach) return }).catch(() => 0) });
  }
  for (const i of document.querySelectorAll('.tep')) i.onchange = () => { const l = [...i.files]; i.value = ''; nhan(l) };
  addEventListener('dragover', e => e.preventDefault()); addEventListener('drop', e => { e.preventDefault(); nhan([...e.dataTransfer.files]) });
  const nutCuon = a => { const b = document.createElement('button'), im = new Image(), i = ds.indexOf(a); b.type = 'button'; b.dataset.v = a.id; im.alt = ''; im.src = urlNho(a); b.append(im); b.setAttribute('aria-label', `Ảnh ${i + 1}`); b.setAttribute('aria-pressed', i === cur); b.onclick = () => { const j = ds.indexOf(a); if (j >= 0 && j !== cur) chon(j) }; return b };
  function veCuon() {
    const t = document.createElement('label'), i = document.createElement('input'); t.className = 'them'; t.textContent = '+'; i.type = 'file'; i.accept = 'image/*'; i.multiple = true; i.setAttribute('aria-label', 'Thêm ảnh cho khách này'); i.onchange = () => { const f = [...i.files]; i.value = ''; nhan(f) }; t.append(i); $('cuon').replaceChildren(...ds.map(nutCuon), t);
  }
  $('xoay').onclick = () => doi({ rot: (S().rot + 1) % 4, px: 0, py: 0, zoom: 1, tayKeo: false }, true);
  $('xoaAnh').onclick = async () => {
    const cuoi = ds.length === 1; if (!await hoi('Xóa ảnh này?', cuoi ? 'Đây là ảnh duy nhất nên khách này cũng được xóa khỏi máy.' : 'Ảnh sẽ mất hẳn khỏi máy này.', [['Xóa ảnh', 'do', true], ['Giữ lại', 'phu', false]])) return;
    if (cuoi) { await xoaKhachNay(); return khachTrong() }
    const a = A(); clearTimeout(tLuu); a.ban = true; quen(a.id); await Kho.xoaAnh(a.id); for (const k of xuatCu.keys()) if (k.startsWith(a.id)) xuatCu.delete(k); const i = cur; ds.splice(i, 1); cur = -1; await chon(Math.min(i, ds.length - 1));
  };

  /* ---- kéo, chụm trên ảnh ---- */
  { const tay = new Map(); let chum = 0; const cv = $('cv');
    cv.onpointerdown = e => { cv.setPointerCapture(e.pointerId); tay.set(e.pointerId, [e.clientX, e.clientY]); chum = 0 };
    cv.onpointermove = e => {
      const o = tay.get(e.pointerId), st = S(); if (!o || !st) return; const k = cv.width / cv.getBoundingClientRect().width; tay.set(e.pointerId, [e.clientX, e.clientY]);
      if (tay.size === 2) { const [a, b] = [...tay.values()], d = Math.hypot(a[0] - b[0], a[1] - b[1]); if (chum) { st.tayKeo = true; st.zoom = kep(st.zoom * d / chum, 1, 4) } chum = d }
      else if (tay.size === 1) { st.tayKeo = true; if (slack.sx > .5) st.px = kep(st.px + (e.clientX - o[0]) * k / slack.sx, -1, 1); if (slack.sy > .5) st.py = kep(st.py + (e.clientY - o[1]) * k / slack.sy, -1, 1) }
      ve(); hen();
    };
    cv.onpointerup = cv.onpointercancel = e => { tay.delete(e.pointerId); chum = 0 };
    cv.addEventListener('wheel', e => { e.preventDefault(); S().tayKeo = true; S().zoom = kep(S().zoom * Math.exp(-e.deltaY / 600), 1, 4); ve(); hen() }, { passive: false });
  }

  /* ---- nút chọn ---- */
  const nhom = [], bat = (b, v) => { v = String(v); if (b.getAttribute('aria-pressed') !== v) b.setAttribute('aria-pressed', v) }; // chỉ ghi khi đổi, đỡ dàn trang lại
  function pick(id, muc, lay, dat) { const el = $(id); el.dat = m => el.replaceChildren(...m.map(([v, t, c]) => { const b = document.createElement('button'); b.type = 'button'; b.textContent = t; b._v = v; if (c) b.style.setProperty('--c', c); b.onclick = () => dat(v); return b })); el.dat(muc); nhom.push(() => { const v = lay(); for (const b of el.children) bat(b, b._v !== undefined && b._v === v) }) }
  /* hàng kiểu chữ dùng chung cho mọi tính năng: phông chỉ nạp khi nút cuộn tới */
  const ioChu = new IntersectionObserver(l => { for (const e of l) if (e.isIntersecting) { ioChu.unobserve(e.target); e.target.style.fontFamily = `"${e.target._f[0]}","Charm",cursive` } });
  function hangPhong(goc, l, dat, nay, theo = 'Theo mẫu') { // mục 'theo' ở đầu danh sách là để mẫu tự chọn phông
    goc.replaceChildren(...l.map(f => { const b = document.createElement('button'), v = f[0]; b.type = 'button'; b._v = v; b.onclick = () => dat(v); b.setAttribute('aria-pressed', v === nay || v === 'theo' && !nay); if (v === 'theo') b.textContent = theo; else { b._f = f; b.textContent = chuP(f, 'Chúc Xuân'); b.style.fontWeight = f[1]; b.setAttribute('aria-label', f[2] || v); ioChu.observe(b) } return b })) }
  const pickS = (id, muc, k, khung) => pick(id, muc, () => S()?.[k], v => doi({ [k]: v }, khung));
  let nhomXem = 'do';
  pick('nhomMau', NHOM, () => nhomXem, v => xemNhom(v));
  const MUC_DIP = [Object.entries(LOICHUC).filter(([k]) => !k.startsWith('g_')), Object.entries(LOICHUC).filter(([k]) => k.startsWith('g_'))].map(l => l.map(([k, v]) => [k, v[0]])); let mucDip = 0;
  pick('dip', MUC_DIP[0], () => S()?.dip, v => { doi({ dip: v, dipTay: true, chucTay: false, chuc: cauMoi(v) }, true); veGoiY() });
  pickS('fontChuc', [], 'fontChuc', true); pickS('fKy', [], 'fKy');
  const chuP = (f, t) => f[3] ? Vni(t) : t;
  function dungPhong() { for (const [id, l] of [['fontChuc', F_CHUC], ['fKy', F_KY]]) { hangPhong($(id), l, v => doi({ [id]: v }, id === 'fontChuc'), S()?.[id]); const t = document.createElement('button'); t.type = 'button'; t.className = 'themP'; t.textContent = '+ Thêm phông'; t.onclick = () => $('tepPhong').click(); $(id).append(t) } tenKy = null; dongBo() }
  /* phông của cửa hàng, nạp từ điện thoại */
  let pRieng = [];
  const gan = f => { for (const l of [F_CHUC, F_KY]) { const i = l.findIndex(x => x[0] === f.n), m = [f.n, 400, f.ten, f.vni, 1]; i < 0 ? l.splice(+(l === F_CHUC), 0, m) : l[i] = m } };
  const baoTranh = () => Tranh.coPhong(pRieng.map(f => f.n));
  async function napPhong() { try { pRieng = await Kho.dsPhong() } catch { return } for (const f of pRieng) try { await PhongChu.mo(f); gan(f) } catch { } if (pRieng.length) { Ve.xoaNho(); dungPhong() } vePhong(); baoTranh() }
  function vePhong() { $('dsPhong').replaceChildren(...pRieng.map(f => { const d = document.createElement('div'), s = document.createElement('span'), b = document.createElement('button'); d.className = 'dong'; s.textContent = f.ten; b.type = 'button'; b.className = 'chu do'; b.textContent = 'Gỡ'; b.onclick = async () => { await Kho.xoaPhong(f.n); pRieng = pRieng.filter(x => x !== f); for (const l of [F_CHUC, F_KY]) { const i = l.findIndex(x => x[0] === f.n); if (i >= 0 && f.n !== 'TP Thien An') l.splice(i, 1) } dungPhong(); vePhong(); baoTranh(); ve() }; d.append(s, b); return d })) }
  $('tepPhong').onchange = async e => {
    const fs = [...e.target.files]; e.target.value = ''; let n = 0, hong = 0, cuoi = null;
    for (const t of fs) { let l = []; try { l = await PhongChu.doc(t) } catch { } if (!l.length) hong++; for (const f of l) try { await PhongChu.mo(f); await Kho.luuPhong(f); pRieng = [...pRieng.filter(x => x.n !== f.n), f]; gan(f); cuoi = f; n++ } catch { hong++ } }
    if (n) { Kho.ben(); Ve.xoaNho(); dungPhong(); vePhong(); baoTranh(); for (const id of ['fontChuc', 'fKy']) $(id).scrollLeft = 0 } bao(n ? `Đã thêm ${n} phông${hong ? `, ${hong} file không đọc được` : ''}` : 'Không đọc được phông. Chọn file .ttf, .otf hoặc .zip.');
  };
  $('caiPhong').onclick = () => $('tepPhong').click();
  pick('mau', Ve.TONE, () => S()?.mau, v => { doi({ mau: v, mauTay: true }); toMau() });
  pickS('kieu', [['go', 'Gõ tên'], ['ve', 'Ký bằng tay']], 'kieu'); pickS('goc', [['tl', 'Trên trái'], ['tr', 'Trên phải'], ['bl', 'Dưới trái'], ['br', 'Dưới phải']], 'goc');
  pickS('mauKy', [['trang', 'Trắng', '#fff'], ['vang', 'Vàng', '#ffd84d'], ['do', 'Đỏ', '#d3131b'], ['hong', 'Hồng', '#ff8fb3']], 'mauKy');
  pickS('logoO', [['a', 'Trái'], ['b', 'Phải']], 'logoO'); pickS('ngang', [[false, 'Dọc'], [true, 'Ngang']], 'ngang', true); pickS('fx', [['theo', 'Theo mẫu'], ...Ve.FX], 'fx', true);
  for (const [id, khung] of [['fxN', true], ['co'], ['logoCo']]) $(id).oninput = e => doi({ [id]: +e.target.value }, khung);
  for (const id of ['vien', 'logo']) $(id).onchange = e => doi({ [id]: e.target.checked });
  $('chuc').oninput = e => { doi({ chuc: e.target.value, chucTay: true }); veGoiY() }; $('cuoi').oninput = e => doi({ cuoi: e.target.value }); $('tua').oninput = e => doi({ tua: e.target.value }, true); $('ngayLich').onchange = e => { if (e.target.value) doi({ ngayLich: e.target.value.split('-').reverse().join('.') }, true) }; const oTen = $('ten'), ghiTen = () => { if (S() && S().ten !== oTen.value) doi({ ten: oTen.value }) }; oTen.oninput = oTen.onchange = ghiTen; oTen.onfocus = () => { if (oTen.value === CAU_HINH.tenKy) setTimeout(() => oTen.select()) }; // tên mẫu: bấm vào là gõ đè được ngay
  $('sangAnh').oninput = e => { S().sangAnh = +e.target.value; S().mauTay = true; clearTimeout(tDep); tDep = setTimeout(() => { toMau(); hen() }, 40) };
  $('rac').onclick = () => doi({ seed: S().seed + 1 }, true);
  $('vietLai').onclick = async () => { const a = A(); if (await goiClaude(a, true)) { $('nhac').value = ''; if (a === A()) hen() } };
  $('doiCau').onclick = () => { doi({ chuc: cauMoi(S().dip, S().chuc), chucTay: false, dipTay: true }, true); veGoiY() };
  const datDep = o => { doi({ depTay: true, dep: { ...S().dep, ...o } }); henDep() };
  for (const k of ['min', 'sang', 'tham']) $(k).oninput = e => datDep({ [k]: +e.target.value }); $('tuMun').onchange = e => datDep({ mun: e.target.checked });
  $('tuDep').onclick = () => datDep(depOn(S().dep) ? TAT : DEP0);
  { const b = $('soSanh'), g = v => { xemGoc = v; ve() }; b.onpointerdown = e => { b.setPointerCapture(e.pointerId); g(true) }; b.onpointerup = b.onpointercancel = b.onblur = () => xemGoc && g(false); b.oncontextmenu = e => e.preventDefault(); b.onkeydown = e => { if (e.key === ' ' && !e.repeat) g(true) }; b.onkeyup = () => g(false) }
  $('dungChung').onclick = async () => {
    const s = S(), KIEU = ['khung', 'fx', 'fxN', 'fontChuc', 'cuoi', 'fKy', 'goc', 'mauKy', 'co', 'vien', 'logo', 'logoO', 'logoCo', 'mau', 'dep', 'kieu', 'ten', 'net', 'tua']; if (ds.length < 2) return bao('Khách này mới có một ảnh');
    await luuNgay(); const giu = cur; for (const a of ds) if (a !== A()) { for (const k of KIEU) a.st[k] = structuredClone(s[k]); const d = dipCua(s.khung); if (d !== 'tet' ? a.st.dip !== d : !laTet(a.st.dip)) { a.st.dip = d === 'tet' ? 'chung' : d; a.st.chuc = cauMoi(a.st.dip) } await Kho.luuAnh(sach(a)); await veLaiNho(a) } if (giu === cur) veCuon(); bao(`Đã áp dụng cho ${ds.length} ảnh`);
  };
  async function veLaiNho(a) { const c = await dungAnh(a, 450, 700); a.nho = jpgNho(c); bo(c); if (ds.includes(a)) await Kho.luuAnh(sach(a)) }

  let tenKy = null;
  function dongBo() {
    { const s = S(), m = +!!s?.dip.startsWith('g_'); if (s && m !== mucDip) { mucDip = m; $('dip').dat(MUC_DIP[m]) } }
    nhom.forEach(f => f()); const s = S(); if (!s) return; const d = s.dep, mk = mauCua(s.khung); $('oTua').hidden = !mk.moi; $('oNgay').hidden = !mk.ngay; if (mk.ngay) { const n = (s.ngayLich || s.ngay || new Date().toLocaleDateString('en-GB').replace(/\//g, '.')).split('.').reverse().join('-'); if ($('ngayLich').value !== n) $('ngayLich').value = n } $('dongVien').hidden = !!mk.moi; if (mk.moi) { $('tua').placeholder = mk.tua; if ($('tua').value !== (s.tua || '')) $('tua').value = s.tua || '' }
    for (const [id, v] of [['chuc', s.chuc], ['cuoi', s.cuoi], ['ten', s.ten], ['co', s.co], ['fxN', s.fxN], ['logoCo', s.logoCo], ['sangAnh', s.sangAnh], ['min', d.min], ['sang', d.sang], ['tham', d.tham]]) if ($(id).value !== String(v)) $(id).value = v;
    $('vien').checked = s.vien; $('logo').checked = s.logo; $('tuMun').checked = d.mun; $('logoThem').hidden = $('logoThem2').hidden = !s.logo;
    $('goTen').hidden = s.kieu !== 'go'; $('kyTay').hidden = s.kieu !== 've'; if (s.kieu === 've') vePad();
    { const t = s.ten.trim().slice(0, 18) || CAU_HINH.tenKy; if (t !== tenKy) { tenKy = t; for (const b of $('fKy').children) if (b._f) b.textContent = chuP(b._f, t) } }
    $('nhomMau').firstChild.hidden = !s.hop?.length; $('hoiClaude').hidden = !coClaude(); $('soCham').textContent = s.cham.length ? `${s.cham.length} chấm` : ''; $('tuDep').lastChild.textContent = depOn(d) ? 'Tắt làm đẹp' : 'Tự động làm đẹp';
    const m = A().mat; $('depMsg').textContent = !m || !depOn(d) ? 'Đang tắt. Bật lên thì máy cần vài giây để tìm gương mặt. Mắt, môi, tóc và dáng mặt giữ nguyên.' : m.length ? `Thấy ${m.length} gương mặt${d.mun ? `, đã xóa ${A().mun.length} vết` : ''}. Nốt ruồi đậm được giữ, muốn xóa thì chấm bằng tay.` : 'Không thấy gương mặt rõ. Bạn vẫn có thể chấm xóa bằng tay.';
    for (const b of $('khung').children) bat(b, b.dataset.v === s.khung);
  }
  function veGoiY() { const s = S(); if (!s) return; $('goiY').replaceChildren(...[...(s.goiY || []), ...LOICHUC[s.dip][1]].map(t => { const li = document.createElement('li'), b = document.createElement('button'); b.type = 'button'; b.textContent = t; b.setAttribute('aria-pressed', t === s.chuc); b.onclick = () => { doi({ chuc: t, chucTay: false, dipTay: true }, true); veGoiY() }; li.append(b); return li })) }

  /* mẫu khung: vẽ thử ngay trên ảnh của khách */
  function xemNhom(v, moAnh2) {
    if (moAnh2 && v === nhomXem && v !== 'hop' && $('khung').children.length) { nhom[0](); return henKhung() } nhomXem = v; nhom[0]();
    $('khung').replaceChildren(...(v === 'hop' ? (S()?.hop || []).map(i => Ve.KHUNG.find(k => k.id === i)) : Ve.KHUNG.filter(k => k.nhom === v)).map(k => { const b = document.createElement('button'), c = document.createElement('canvas'); c.width = 188; c.height = 282; b.type = 'button'; b.dataset.v = k.id; b._m = k; b.append(c, k.ten); b.onclick = () => { S().khungTay = true; datKhung(k.id) }; return b })); { const b = document.createElement('button'); b.type = 'button'; b.className = 'tatMau'; b.innerHTML = `<svg><use href="#i-them"/></svg><b>Tất cả</b>${Ve.KHUNG.length} mẫu`; b.onclick = moTatCa; $('khung').prepend(b) } $('khung').scrollLeft = 0; dongBo(); henKhung();
  }
  function datKhung(id) {
    const s = S(), d = dipCua(id), o = { khung: id }; o.cuoi = doiMua(s.cuoi, d, s.ngay);
    if (d !== dipCua(s.khung) && !s.chucTay) { o.dip = d === 'tet' ? 'chung' : d; o.chuc = cauMoi(o.dip) } // đổi dịp thì đổi lời chúc, trừ khi đã tự sửa
    const cu = s.mau; s.khung = id; s.mau = mauHop(s); doi(o); if (s.mau !== cu) toMau(); veGoiY();
  }
  const henKhung = () => { clearTimeout(tKhung); tKhung = setTimeout(veKhung, 260) };
  /* chỉ vẽ mẫu đang nằm trong màn hình; phông và tông màu nạp theo từng mẫu */
  let nhoK = null; const tongK = (n, id, sg) => n.tong.get(id) || n.tong.set(id, Ve.tone(n.goc, id, sg)).get(id), daNap2 = new Map(), napP = ([n, w]) => { const k = `${w} 40px "${n}"`; if (!daNap2.has(k)) daNap2.set(k, document.fonts.load(k, 'Aấ').catch(() => daNap2.delete(k))); return daNap2.get(k) };
  async function veNhoK(c, m) {
    const n = nhoK, a = A(); if (!n || !a) return; await Promise.all((m.phong || []).map(napP)); if (n !== nhoK || a !== A()) return; const s = a.st, [W, H] = Xuat.co(chung.kho, s.ngang), k = 282 / Math.max(W, H), t = { ...s, vien: false, logo: false, khung: m.id }, im = tongK(n, mauHop(t), s.sangAnh); c.width = W * k; c.height = H * k; const L = Ve.draw(c, ptr(t, im)); if (canMat(a, L, im, t)) Ve.draw(c, ptr(t, im));
  }
  function anhNhoK() { const g = daLam || vua, z = 420 / Math.max(g.width, g.height), c = ve2d(g.width * z, g.height * z), cu = nhoK; c.getContext('2d').drawImage(g, 0, 0, c.width, c.height); nhoK = { goc: c, tong: new Map() }; if (cu) { bo(cu.goc); cu.tong.forEach(bo) } }
  function veKhung() { if (!xuly || the !== 'mau') return; $('khung').classList.toggle('ngang', S().ngang); anhNhoK(); KhoMau.dan($('khung'), veNhoK) }
  /* hộp xem tất cả mẫu khung, chia theo chủ đề */
  const moTatCa = () => { if (!xuly) return; anhNhoK(); const n = NHOM.slice(1), [W, H] = Xuat.co(chung.kho, S().ngang), k = 282 / Math.max(W, H); KhoMau.mo({ ten: 'Mẫu ảnh', nhom: n, mau: Ve.KHUNG, co: () => [W * k, H * k], ve: veNhoK, chon: S().khung, nhomNay: nhomXem === 'hop' ? nhomCua(S().khung) : nhomXem, dat: m => { S().khungTay = true; datKhung(m.id); xemNhom(m.nhom); $('khung').querySelector('[aria-pressed=true]')?.scrollIntoView({ block: 'nearest', inline: 'center' }) } }) };

  /* ---- thẻ công cụ ---- */
  /* đặt lại từng thẻ về mặc định, có thể hoàn tác ngay sau đó */
  const TEN_THE = { mau: 'mẫu', chuc: 'lời chúc', dep: 'làm đẹp', ky: 'chữ ký', chinh: 'tùy chỉnh' }; let lui = null, tLui = 0;
  const huyLui = () => { clearTimeout(tLui); if (!lui) return; lui = null; $('datLai').lastChild.textContent = 'Đặt lại ' + TEN_THE[the] };
  const lay = (...k) => structuredClone(Object.fromEntries(k.map(x => [x, GOC[x]])));
  async function datLai() {
    const a = A(), s = a?.st; if (!s) return;
    if (lui) { const l = lui; huyLui(); if (l.a !== a) return; a.st = l.st; Object.assign(cai, l.cai); nhoCai(); bao('Đã hoàn tác') }
    else {
      const giu = { a, st: structuredClone(s), cai: structuredClone(cai) };
      if (the === 'mau') { const k = s.hop?.[0] || GOC.khung; Object.assign(s, { khungTay: false, tayKeo: false, zoom: 1, px: 0, py: 0 }); datKhung(k) }
      if (the === 'chuc') { const d = dipCua(s.khung), n = a.mat?.length, dip = d !== 'tet' ? d : n === 1 ? 'motminh' : n > 2 ? 'giadinh' : 'chung'; doi({ ...lay('fontChuc'), dip, dipTay: false, chucTay: false, chuc: s.goiY?.[0] || cauMoi(dip), tua: '', ngayLich: '' }) }
      if (the === 'dep') { doi({ ...lay('mau'), dep: { ...TAT }, sangAnh: 0, cham: [], depTay: false, mauTay: false }); s.mau = mauHop(s) }
      if (the === 'ky') doi({ ...lay('fKy', 'goc', 'mauKy', 'co'), kieu: 'go', ten: CAU_HINH.tenKy, net: [] });
      if (the === 'chinh') { doi({ ...lay('fx', 'fxN', 'vien', 'logo', 'logoO', 'logoCo', 'cuoi'), seed: 1, ngang: a.w && a.h ? (s.rot % 2 ? a.h > a.w * 1.05 : a.w > a.h * 1.05) : s.ngang }); doi({ cuoi: doiMua(GOC.cuoi, dipCua(s.khung), s.ngay) }) }
      lui = giu; $('datLai').lastChild.textContent = 'Hoàn tác'; clearTimeout(tLui); tLui = setTimeout(huyLui, 8000); bao('Đã đặt lại mặc định');
    }
    await chu(a.st); if (a !== A()) return; dongBo(); veGoiY(); vePad(); xemNhom(a.st.hop?.includes(a.st.khung) ? 'hop' : nhomCua(a.st.khung), true); if (the === 'dep') await tinhDep(); else { ve(); henKhung() } hen();
  }
  $('datLai').onclick = datLai;
  let the = 'mau'; const thu = v => { $('duoi').classList.toggle('thu', v); for (const b of $('the').children) b.setAttribute('aria-expanded', !v && b.dataset.t === the) };
  function moThe(t) { the = t; for (const b of $('the').children) b.setAttribute('aria-selected', b.dataset.t === t); for (const p of document.querySelectorAll('#bang .trang')) p.hidden = p.dataset.t !== t; huyLui(); $('datLai').hidden = !TEN_THE[t]; $('datLai').lastChild.textContent = 'Đặt lại ' + TEN_THE[t]; thu(false); if (t === 'mau') henKhung(); if (t === 'ky') vePad() }
  for (const b of $('the').children) b.onclick = () => b.dataset.t === the ? thu(!$('duoi').classList.contains('thu')) : moThe(b.dataset.t); // bấm lại thẻ đang mở để thu gọn, xem ảnh to hơn

  /* ---- ký tay ---- */
  { const pad = $('pad'); let ky = false; const diem = e => { const r = pad.getBoundingClientRect(); return [(e.clientX - r.left) / r.width, (e.clientY - r.top) / r.width] };
    pad.onpointerdown = e => { pad.setPointerCapture(e.pointerId); ky = true; S().net.push([diem(e)]); vePad(); ve() }; pad.onpointermove = e => { if (ky) { S().net.at(-1)?.push(diem(e)); vePad(); ve() } }; pad.onpointerup = pad.onpointercancel = () => { if (ky) { ky = false; hen() } };
    $('lui').onclick = () => { S().net.pop(); vePad(); ve(); hen() }; $('xoaKy').onclick = () => { S().net = []; vePad(); ve(); hen() }; new ResizeObserver(() => vePad()).observe(pad); }
  function vePad() { const pad = $('pad'), r = pad.getBoundingClientRect(), s = S(); if (!r.width || !s) return; const d = devicePixelRatio || 1; pad.width = r.width * d; pad.height = r.height * d; const c = pad.getContext('2d'); c.lineWidth = 3.2 * d; c.lineCap = c.lineJoin = 'round'; c.strokeStyle = '#bf151b'; for (const n of s.net) { c.beginPath(); n.forEach((q, i) => c[i ? 'lineTo' : 'moveTo'](q[0] * pad.width, q[1] * pad.width)); if (n.length === 1) c.lineTo(n[0][0] * pad.width + .1, n[0][1] * pad.width); c.stroke() } }

  /* ---- chấm xóa khuyết điểm bằng tay ---- */
  { const san = $('cSan'), cv = $('cCv'), tay = new Map(); let nen = null, S0 = 1, x = 0, y = 0, k = 1, di = 0, chum = null;
    const mt = () => new DOMMatrix().translate(x, y).scale(k).rotate(S().rot * 90).translate(-cv.width / 2, -cv.height / 2), dat = () => { const r = san.getBoundingClientRect(), q = S().rot % 2, w = (q ? cv.height : cv.width) * k / 2, h = (q ? cv.width : cv.height) * k / 2; x = kep(x, Math.min(r.width / 2, r.width - w), Math.max(r.width / 2, w)); y = kep(y, Math.min(r.height / 2, r.height - h), Math.max(r.height / 2, h)); cv.style.transform = mt().toString() };
    const veC = () => { const o = Dep.lam(nen, [], { cham: S().cham }); cv.getContext('2d').drawImage(o, 0, 0); bo(o); $('cLui').disabled = !S().cham.length };
    $('moCham').onclick = async () => {
      if (!vua) return; const a = A(); a.st.cham = a.st.cham.filter(q => q[2] > 0); nen = Dep.lam(vua, [], { mun: a.st.dep.mun && a.mat?.length ? a.mun : [] }); cv.width = vua.width; cv.height = vua.height; $('dCham').showModal(); veC(); const r = san.getBoundingClientRect(), q = a.st.rot % 2, W = q ? cv.height : cv.width, H = q ? cv.width : cv.height; k = S0 = Math.min(r.width / W, r.height / H); x = r.width / 2; y = r.height / 2;
      const f = [...(a.mat || [])].sort((m, n) => Math.abs(n[16][0] - n[0][0]) - Math.abs(m[16][0] - m[0][0]))[0]; if (f) { const X = f[30][0] * cv.width, Y = f[30][1] * cv.height, fw = Math.hypot((f[16][0] - f[0][0]) * cv.width, (f[16][1] - f[0][1]) * cv.height); k = kep(r.width * .62 / fw, S0, S0 * 6); const p = mt().transformPoint(new DOMPoint(X, Y)); x += r.width / 2 - p.x; y += r.height / 2 - p.y } dat();
    };
    san.onpointerdown = e => { san.setPointerCapture(e.pointerId); tay.set(e.pointerId, [e.clientX, e.clientY]); if (tay.size === 1) di = 0; else di = 99; chum = null };
    san.onpointermove = e => {
      const o = tay.get(e.pointerId); if (!o) return; const dx = e.clientX - o[0], dy = e.clientY - o[1]; tay.set(e.pointerId, [e.clientX, e.clientY]);
      if (tay.size === 1) { di += Math.hypot(dx, dy); if (di > 8) { x += dx; y += dy; dat() } }
      else if (tay.size === 2) { const r = san.getBoundingClientRect(), [a, b] = [...tay.values()], d = Math.hypot(a[0] - b[0], a[1] - b[1]), mx = (a[0] + b[0]) / 2 - r.left, my = (a[1] + b[1]) / 2 - r.top; if (chum) { const z = kep(k * d / chum.d, S0, S0 * 12) / k; x = mx + (x - chum.mx) * z; y = my + (y - chum.my) * z; k *= z; dat() } chum = { d, mx, my } }
    };
    san.onpointerup = e => {
      const co = tay.delete(e.pointerId); chum = null; if (!co || tay.size || di > 8) return; const r = san.getBoundingClientRect(), X = e.clientX - r.left, Y = e.clientY - r.top, p = mt().inverse().transformPoint(new DOMPoint(X, Y)), R = +$('cCo').value; if (p.x < 0 || p.y < 0 || p.x > cv.width || p.y > cv.height) return;
      S().cham.push([p.x / cv.width, p.y / cv.height, R / k / cv.width]); veC(); const v = document.createElement('i'); v.className = 'vet'; v.style.cssText = `left:${X - R}px;top:${Y - R}px;width:${2 * R}px;height:${2 * R}px`; v.onanimationend = () => v.remove(); san.append(v); setTimeout(() => v.remove(), 900);
    };
    san.onpointercancel = e => { tay.delete(e.pointerId); chum = null }; san.addEventListener('wheel', e => { e.preventDefault(); const r = san.getBoundingClientRect(), mx = e.clientX - r.left, my = e.clientY - r.top, z = kep(k * Math.exp(-e.deltaY / 400), S0, S0 * 12) / k; x = mx + (x - mx) * z; y = my + (y - my) * z; k *= z; dat() }, { passive: false });
    $('cLui').onclick = () => { S().cham.pop(); veC() }; $('cXong').onclick = () => $('dCham').close(); $('dCham').onclose = () => { bo(nen); bo(cv); tay.clear(); dongBo(); tinhDep() };
  }

  /* ---- xuất bản in ---- */
  async function anhSach(a, dai) { // ảnh đã làm đẹp và chỉnh màu, chưa ghép khung
    const g = dai > 1600 ? await moAnh(await Kho.goc(a.id), dai) : await anhXem(a, dai); if (!a.mat && depOn(a.st.dep)) { const v = ve2d(g.width * Math.min(1, 1600 / Math.max(g.width, g.height)), g.height * Math.min(1, 1600 / Math.max(g.width, g.height))); v.getContext('2d', { willReadFrequently: true }).drawImage(g, 0, 0, v.width, v.height); await timMat(a, v); bo(v); if (ds.includes(a)) await Kho.luuAnh(sach(a)) }
    const d = lamDep(g, a); if (d !== g) bo(g); const t = Ve.tone(d, a.st.mau, a.st.sangAnh); if (t !== d) bo(d); return t;
  }
  async function dungAnh(a, ngan, dai) { // bản nhỏ, cạnh ngắn = ngan
    const t = await anhSach(a, dai); await chu(a.st); const [W, H] = Xuat.co(chung.kho, a.st.ngang), k = ngan / Math.min(W, H), c = ve2d(W * k, H * k); veDung(c, a, t); bo(t); return c;
  }
  /* bản nét cao: ghép từng dải nên không vướng giới hạn canvas của iPhone. Máy yếu thì tự hạ xuống 4K */
  async function anhNet(a, dai, thoi) {
    const tl = a.w && a.h ? Math.max(a.w, a.h) / Math.min(a.w, a.h) : 1.5, can = dai >= Xuat.K8 ? 8192 : Math.min(8192, Math.max(1601, Math.ceil(dai * a.st.zoom * tl * 1.05))); // bản in chỉ giải mã đủ nét cho cỡ giấy, bản lưu 8K mới dùng cả ảnh gốc
    for (const [goc, D] of [[can, dai], [Math.min(can, 3000), Math.min(dai, 3840)]]) {
      let t = null; try {
        t = Ve.net(await anhSach(a, goc), .7); await chu(a.st); const [, w, h, , cao] = Xuat.KHO[chung.kho], k = D / h, W = Math.round((a.st.ngang ? h : w) * k), H = Math.round((a.st.ngang ? w : h) * k), m = ve2d(W / 8, H / 8), v = ve2d(t.width / 8, t.height / 8); v.getContext('2d', { willReadFrequently: true }).drawImage(t, 0, 0, v.width, v.height); veDung(m, a, v); bo(m); bo(v);
        const p = ptr(structuredClone(a.st), t); return await Xuat.dung(W, H, Math.round(D / cao * 25.4), c => Ve.draw(c, p), thoi);
      } catch (e) { if (D <= 3840 && goc <= 3000) throw e } finally { bo(t) }
    }
  }
  const xuatCu = new Map(), khoaX = a => chung.kho + JSON.stringify(a.st); // giữ bản in đã dựng, chỉ dựng lại khi có thay đổi
  const dem = new Map(); let luotX = 0, sanSang = null;
  const xMsg = t => { $('xMsg').textContent = t };
  const tenTep = i => `photogif-${new Date().toLocaleDateString('sv').replace(/-/g, '')}-${String(i + 1).padStart(2, '0')}.jpg`;
  const tongBan = () => ds.reduce((s, a) => s + (dem.get(a.id) || 0), 0);
  function veX() {
    $('xAnh').replaceChildren(...ds.map((a, i) => {
      const n = dem.get(a.id) || 0, o = document.createElement('div'), b = document.createElement('button'), im = new Image(), s = document.createElement('div'); o.className = 'xo'; b.type = 'button'; b.setAttribute('aria-pressed', n > 0); b.setAttribute('aria-label', `Ảnh ${i + 1}, ${n ? 'đang chọn' : 'không chọn'}`); im.alt = ''; im.src = urlNho(a); b.append(im); b.onclick = () => datBan(a, n ? 0 : 1);
      s.className = 'buocSo'; const nut = (t, l, d) => { const e = document.createElement('button'); e.type = 'button'; e.textContent = t; e.setAttribute('aria-label', l); e.onclick = () => datBan(a, kep(n + d, 0, 50)); return e }, so = document.createElement('b'); so.textContent = n; s.append(nut('−', 'Bớt một bản', -1), so, nut('+', 'Thêm một bản', 1)); o.append(b, s); return o;
    }));
    nhomX.forEach(f => f()); $('xGhep').hidden = chung.cach !== 'a4';
    if (chung.cach === 'a4') { const l = ds.flatMap(a => Array(dem.get(a.id) || 0).fill({ a, w: Xuat.co(chung.kho, a.st.ngang)[0], h: Xuat.co(chung.kho, a.st.ngang)[1] })), t = l.length ? Xuat.xepA4(l, chung.n) : { trang: [] }; $('xTrang').replaceChildren(...t.trang.slice(0, 12).map(tr => { const d = document.createElement('div'); d.className = 'to4'; d.append(...tr.map(q => Xuat.oAnh(q, urlNho(q.x.a), t.giay))); return d })) }
  }
  const datBan = (a, n) => { dem.set(a.id, n); const l = $('xAnh').scrollLeft; veX(); $('xAnh').scrollLeft = l; chuanBi() };
  /* dựng sẵn file trước khi bấm: iPhone chỉ mở bảng Chia sẻ khi file đã sẵn sàng ngay lúc bấm */
  async function chuanBi() {
    const me = ++luotX, l = ds.filter(a => dem.get(a.id) > 0); sanSang = null; $('xIn').disabled = $('xLuu').disabled = true; if (!l.length) return xMsg('Chọn ít nhất một ảnh.');
    try {
      const thoi = () => me !== luotX, cat = Xuat.KHO[chung.kho][0] + (/^\d/.test(chung.kho) ? ' cm' : ''), a4 = chung.cach === 'a4', nho = a4 && chung.n > 1, daiIn = Math.round((a4 ? 297 / Math.sqrt(chung.n) : Xuat.KHO[chung.kho][4]) / 25.4 * Cau.NET); sanSang = {}; // dựng đúng cỡ in trước cho nhanh và nhẹ, ảnh 8K để lưu dựng sau
      const dungHet = async (dai, ten) => { const r = new Map(); for (const [i, a] of l.entries()) { const k = khoaX(a) + dai, c = `${a.id}|${dai}`; if (xuatCu.get(c)?.k !== k) { xMsg(`${ten} ${i + 1}/${l.length}...`); await cho(20); if (thoi()) return null; const x = await anhNet(a, dai, thoi); if (!x || thoi()) return null; xuatCu.set(c, { ...x, k: khoaX(a) + dai }) } r.set(a.id, xuatCu.get(c)) } return r };
      const o = await dungHet(daiIn, 'Đang dựng bản in'); if (!o) return; const day = l.flatMap(a => Array(dem.get(a.id)).fill(o.get(a.id))), trang = a4 ? Xuat.xepA4(day, chung.n) : Xuat.roi(day, chung.kho);
      const inF = a4 ? [new File([await Xuat.pdf(trang)], 'photogif-A4.pdf', { type: 'application/pdf' })] : day.map((x, i) => new File([x.b], tenTep(i), { type: 'image/jpeg' })); if (thoi()) return; Object.assign(sanSang, { inF, trang, giay: a4 ? 'A4' : Xuat.KHO[chung.kho][0] }); $('xIn').disabled = false; App.somTram(sanSang, $('dXuat'));
      const o1 = trang.trang[0][0], cm = v => (v / 10).toLocaleString('vi-VN', { maximumFractionDigits: 1 }), sl = a4 ? `${trang.trang.length} tờ A4, ${day.length} ảnh, mỗi ảnh in ra ${cm(Math.min(o1.w, o1.h))} × ${cm(Math.max(o1.w, o1.h))} cm` : `${day.length} bản ${cat}`; // cỡ in thật sau khi ghép
      if (nho && day.length > 1) { // đã chọn ghép thì lưu cả tờ, không lưu từng tấm
        xMsg('In được rồi. Đang ghép tờ A4 để lưu...'); await cho(20); const to = await Xuat.anhTo(trang, thoi); if (!to || thoi()) return;
        sanSang.luu = to.map((x, i) => new File([x.b], tenTep(i).replace('photogif-', 'photogif-A4-'), { type: 'image/jpeg' })); $('xLuu').disabled = false; return xMsg(`Sẵn sàng: ${sl}. Lưu ra ${to.length} tờ đã ghép. Muốn lưu từng tấm, chọn "Mỗi tờ một ảnh".`);
      }
      const o8 = await dungHet(Xuat.K8, 'In được rồi. Đang dựng ảnh 8K để lưu'); if (!o8 || thoi()) return; sanSang.luu = l.map((a, i) => new File([o8.get(a.id).b], tenTep(i), { type: 'image/jpeg' })); $('xLuu').disabled = false; const x = o8.get(l[0].id);
      xMsg(`Sẵn sàng: ${sl}. Ảnh lưu ${x.w} × ${x.h}.`);
    } catch { if (me === luotX) xMsg('Chưa dựng được ảnh. Đóng bớt app khác rồi thử lại.') }
  }
  const nhomX = []; { const p = (id, m, k, moi) => { const l = nhom.length; pick(id, m, () => chung[k], v => { chung[k] = v; nhoCai(); veX(); if (moi) { ve(); henKhung(); hen() } chuanBi() }); nhomX.push(nhom.splice(l, 1)[0]) };
    p('xKho', Object.entries(Xuat.KHO).map(([k, v]) => [k, v[0]]), 'kho', true); p('xKieu', [['roi', 'Mỗi tờ một ảnh'], ['a4', 'Ghép trên giấy A4']], 'cach'); p('xSo', [1, 2, 3, 4, 6, 8, 9].map(n => [n, `${n} ảnh/tờ`]), 'n'); }
  $('moXuat').onclick = async () => { if (!xuly) return; dem.clear(); ds.forEach(a => dem.set(a.id, 1)); veX(); $('dXuat').showModal(); await luuNgay(); veX(); chuanBi() };
  $('dXuat').onclose = () => { luotX++; if (sanSang) sanSang = null };
  $('xLuu').onclick = async () => { const f = sanSang?.luu; if (!f) return; if (Xuat.iOS && Xuat.chiaDuoc(f)) { xMsg(f.length > 1 ? `Chọn "Lưu ${f.length} hình ảnh" để lưu vào Ảnh.` : 'Chọn "Lưu hình ảnh" để lưu vào Ảnh.'); try { if (await Xuat.chia(f)) xMsg('Xong.') } catch { xMsg('Chưa mở được bảng Chia sẻ. Bấm lại lần nữa.') } } else { Xuat.tai(f); xMsg(`Đã lưu ${f.length} ảnh vào thư mục Tải xuống.`) } };
  $('xIn').onclick = () => gui(sanSang, 'inF', xMsg, 'Trong bảng Chia sẻ, kéo xuống và chọn "In".');

  /* ---- lịch ---- */
  const LICH0 = { loai: 'bo', nam: 2027, mau: 'hd2', bo: 'trai', ten: '', chuc: 'An khang thịnh vượng, vạn sự như ý, cả nhà bình an', rieng: '', tua: 'Chúc mừng năm mới', font: '', logo: true, n: 1, so: 1, pham: 'bo', anh: {}, keo: {} }, CHAN = 'Điện Máy Xanh 99 Hùng Vương';
  let lTr = 0, lHinh = new Map(), luotL = 0, lSan = null, lRaf = 0;
  const LL = () => khach.lich ||= structuredClone(LICH0), lichTrang = () => LL().loai === 'nam' ? ['nam'] : Array.from({ length: 13 }, (_, i) => i);
  const anhTrang = i => { const L = LL(), c = ds.find(a => a.id === L.anh[i]), n = ds.length; if (c) return c; return i === 'nam' || i === 0 ? ds[0] : ds[(n >= 13 ? i : i - 1) % n] };
  const fontChon = () => { const n = LL().font; return n && F_CHUC.some(f => f[0] === n) ? phongCua(F_CHUC, n) : null };
  const fontLich = () => { const c = fontChon(); if (c) return c; const f = phongCua(F_CHUC, cai.fontChuc); return ['Be Vietnam Pro', 'Baloo 2', 'Lora', 'Mali', 'Grandstander'].includes(f.n) ? { n: 'TP Thien An', w: 400 } : f };
  const oLich = (i, im) => { const L = LL(), a = anhTrang(i); return { loai: i === 'nam' ? 'nam' : i ? 'thang' : 'bia', thang: +i || 0, nam: L.nam, mau: L.mau, bo: L.bo, ten: L.ten, tua: L.tua, chuc: L.chuc, fc: fontChon(), chan: CHAN, logo: L.logo, rieng: Lich.docRieng(L.rieng), font: fontLich(), anh: a && { im, rot: a.st.rot, mat: a.mat, keo: L.keo[i] } } };
  async function hinhNho(a) { const k = JSON.stringify([a.st.dep, a.st.mau, a.st.sangAnh, a.st.cham, !!a.mat]); let o = lHinh.get(a.id); if (o?.k === k) return o.p;
    const san = a === A() && xuly && (a.mat || !depOn(a.st.dep)) && (() => { const z = Math.min(1, 1100 / Math.max(xuly.width, xuly.height)), c = ve2d(xuly.width * z, xuly.height * z), x = c.getContext('2d'); x.imageSmoothingQuality = 'high'; x.drawImage(xuly, 0, 0, c.width, c.height); return c })(); // ảnh đang mở ở màn hình chính đã làm xong, dùng lại ngay
    o = { k, p: san ? Promise.resolve(san) : anhSach(a, 1100) }; o.p.catch(() => lHinh.get(a.id) === o && lHinh.delete(a.id)); o.k = JSON.stringify([a.st.dep, a.st.mau, a.st.sangAnh, a.st.cham, !!a.mat || !!depOn(a.st.dep)]); lHinh.set(a.id, o); return o.p }
  /* chỉ nạp phông của mẫu sắp vẽ, mỗi phông một lần. Nạp phông của cả 60 mẫu một lượt làm iPhone đứng lâu */
  const daNap = new Map(), napMot = (n, w, t) => { const k = [w, n, t].join('|'); if (!daNap.has(k)) daNap.set(k, document.fonts.load(`${w} 40px "${n}"`, t).then(() => daNap.set(k, 0), () => daNap.delete(k))); return daNap.get(k) };
  const phongLich = (m = mauL()) => { const f = fontLich(); return Promise.all([napMot(f.n, f.w, LL().ten + LL().tua + LL().chuc), ...[['Be Vietnam Pro', 600], ['Be Vietnam Pro', 800], ['Lora', 700], ['Charm', 700], m.f, m.fs].filter(Boolean).map(([n, w]) => napMot(n, w, 'Tháng Giêng Chạp ợửữ 0123♥'))]) };
  let lOut = null; async function veLich() {
    if (!$('dLich').open) return; const me = ++luotL, i = lichTrang()[lTr] ?? lichTrang()[lTr = 0], a = anhTrang(i); if (a && !lHinh.has(a.id)) $('lMsg').textContent = 'Đang chuẩn bị ảnh'; let im; try { [im] = await Promise.all([a && hinhNho(a), phongLich()]) } catch { return } if (me !== luotL) return;
    const o = oLich(i, im), [W, H] = Lich.co(o), r = $('lSan').getBoundingClientRect(), k = Math.min((r.width - 24) / W, (r.height - 16) / H), c = $('lCv'), z = 1300 / Math.max(W, H); c.width = W * z; c.height = H * z; c.style.width = W * k + 'px'; c.style.height = H * k + 'px'; veMin(() => Lich.ve(c, o), () => me !== luotL || !$('dLich').open); lOut = o; if (!lSan) ttLich();
  }
  const henLich = () => { cancelAnimationFrame(lRaf); lRaf = requestAnimationFrame(veLich) };
  /* hình mẫu: chỉ vẽ mẫu đang nằm trong màn hình */
  const veNhoL = async (c, m) => { const i = lichTrang()[lTr], a = anhTrang(i), [im] = await Promise.all([a && hinhNho(a), phongLich(m)]); if (!$('dLich').open) return; const o = { ...oLich(i, im), mau: m.id }, [W, H] = Lich.co(o); c.width = W * .3; c.height = H * .3; Lich.ve(c, o) };
  let hML = 0; const veMauLich = () => { clearTimeout(hML); if ($('dLich').open) KhoMau.dan($('lMau'), veNhoL) }, henMauL = () => { clearTimeout(hML); hML = setTimeout(veMauLich, 250) };
  /* làm sẵn các ảnh khác lúc rảnh để bấm chọn là hiện ngay */
  let luotS = 0; async function sanAnh() { const me = ++luotS; for (const a of ds.slice(0, 13)) { await cho(120); if (me !== luotS || !$('dLich').open || $('lTao').hidden) return; if (!lHinh.has(a.id) && (a.mat || !depOn(a.st.dep))) await hinhNho(a).catch(() => 0) } }
  const nGiay = () => ({ 1: 'A4', 2: 'A5', 4: 'A6', 8: 'A7' })[LL().n];
  function ttLich() {
    const L = LL(), n = ds.length, t = L.pham === 'nay' || L.loai === 'nam' ? 1 : 13, to = Math.ceil(t * L.so / L.n);
    $('lMsg').textContent = `${t * L.so} trang ${nGiay()}, in trên ${to} tờ A4.${L.loai === 'bo' && L.pham === 'bo' ? n >= 12 ? ' Mỗi tháng một ảnh.' : ` Có ${n}/12 ảnh nên một số tháng dùng lại ảnh.` : ''}`; $('lTao').hidden = false; $('lXong').hidden = true;
  }
  const nhomL = []; function pickL(id, muc, k, sau) { const l = nhom.length; pick(id, muc, () => khach?.lich?.[k], v => { LL()[k] = v; doiLich(); sau?.() }); nhomL.push(nhom.splice(l, 1)[0]) }
  function doiLich() { lSan = null; luotX++; dongLich(); henLich(); clearTimeout(tLuu); tLuu = setTimeout(() => { Kho.luuKhach(khach).catch(() => 0); luuNgay() }, 700) }
  function dongLich() {
    const L = LL(), tr = lichTrang(); nhomL.forEach(f => f()); for (const [id, v] of [['lTenL', L.ten], ['lTua', L.tua], ['lChuc', L.chuc], ['lRieng', L.rieng]]) if ($(id).value !== v) $(id).value = v; $('lLogo').checked = L.logo; { const sai = L.rieng.split('\n').filter(l => l.trim() && !Lich.docRieng(l).length); $('lRiengM').hidden = !sai.length; $('lRiengM').textContent = sai.length ? `Chưa đọc được: "${sai[0].trim().slice(0, 40)}". Ghi ngày/tháng trước, ví dụ: 12/5 Sinh nhật bé Na` : '' } $('lSo').textContent = L.so; $('lPhamO').hidden = $('lChucO').hidden = L.loai === 'nam'; for (const [id, v] of [['lFont', L.font || 'theo'], ['lTuaC', L.tua], ['lCau', L.chuc]]) for (const b of $(id).querySelectorAll('button')) b.setAttribute('aria-pressed', b._v === v); $('lTrang').hidden = tr.length < 2;
    [...$('lTrang').children].forEach((b, i) => b.setAttribute('aria-pressed', i === lTr)); const dung = anhTrang(tr[lTr])?.id; $('lAnhT').textContent = tr[lTr] === 'nam' ? 'Ảnh trên lịch' : tr[lTr] ? `Ảnh tháng ${tr[lTr]}` : 'Ảnh bìa';
    [...$('lAnh').children].forEach(b => b.dataset.v && b.setAttribute('aria-pressed', b.dataset.v === dung)); for (const b of $('lMau').children) b.setAttribute('aria-pressed', b._v === L.mau); $('lBo').hidden = !!mauL().kieu; $('lDem').textContent = `${ds.length} ảnh`;
  }
  function dungLich() {
    $('lTrang').replaceChildren(...Array.from({ length: 13 }, (_, i) => { const b = document.createElement('button'); b.type = 'button'; b.textContent = i ? `T${i}` : 'Bìa'; b.setAttribute('aria-label', i ? `Tháng ${i}` : 'Bìa'); b.onclick = () => { lTr = i; dongLich(); henLich(); henMauL() }; return b }));
    const them = document.createElement('label'), f = document.createElement('input'); them.className = 'them'; them.textContent = '+'; f.type = 'file'; f.accept = 'image/*'; f.multiple = true; f.setAttribute('aria-label', 'Thêm ảnh cho lịch'); f.onchange = async () => { const l = [...f.files]; f.value = ''; $('lMsg').textContent = `Đang thêm ${l.length} ảnh`; await nhan(l); if ($('dLich').open) { lSan = null; dungLich(); henLich(); henMauL(); sanAnh() } }; them.append(f);
    $('lAnh').replaceChildren(...ds.map((a, i) => { const b = document.createElement('button'), im = new Image(); b.type = 'button'; b.dataset.v = a.id; b.setAttribute('aria-label', `Dùng ảnh ${i + 1}`); im.alt = ''; im.src = urlNho(a); b.append(im); b.onclick = () => { const t = lichTrang()[lTr]; LL().anh[t] = a.id; delete LL().keo[t]; doiLich(); henMauL() }; return b }), them); dongLich();
  }
  let lNh = ''; const mauL = () => Lich.MAU.find(m => m.id === LL().mau) || Lich.MAU[0];
  $('lTatCa').textContent = `Xem tất cả ${Lich.MAU.length} mẫu`; $('lTatCa').onclick = () => { const i = lichTrang()[lTr]; KhoMau.mo({ ten: 'Mẫu lịch', nhom: Lich.NHOM.map(n => [n, n]), mau: Lich.MAU, co: m => Lich.co({ ...oLich(i), mau: m.id }).map(v => v * .3), ve: veNhoL, chon: LL().mau, dat: m => { LL().mau = m.id; nhomLich(m.nhom); doiLich(); veMauLich(); $('lMau').querySelector('[aria-pressed=true]')?.scrollIntoView({ block: 'nearest', inline: 'center' }) } }) };
  $('lNhom').replaceChildren(...Lich.NHOM.map(n => { const b = document.createElement('button'); b.type = 'button'; b.textContent = n; b._n = n; b.onclick = () => { nhomLich(n); veMauLich() }; return b }));
  function nhomLich(n) { // chỉ dựng hình của thể loại đang xem
    lNh = n; for (const b of $('lNhom').children) b.setAttribute('aria-pressed', b._n === n); $('lMau').replaceChildren(...Lich.MAU.filter(m => m.nhom === n).map(m => { const b = document.createElement('button'), c = document.createElement('canvas'); b.type = 'button'; b._v = m.id; b._m = m; [c.width, c.height] = LL().loai === 'nam' ? [212, 300] : [300, 212]; b.append(c, m.ten); b.setAttribute('aria-pressed', m.id === LL().mau); b.onclick = () => { LL().mau = m.id; doiLich() }; return b })); $('lMau').scrollLeft = 0 }
  /* chữ chọn sẵn: tiêu đề, câu chúc theo nhóm, kiểu chữ. Tiêu đề và câu chúc chỉ có ở bìa nên chọn xong thì đưa về bìa */
  const nutL = (v, t, f) => { const b = document.createElement('button'); b.type = 'button'; b.textContent = t; b._v = v; b.onclick = f; return b }, chonChu = (k, v) => { LL()[k] = v; if (k !== 'font') lTr = 0; doiLich(); henMauL() };
  $('lTuaC').replaceChildren(...['Chúc mừng năm mới', 'Cung chúc tân xuân', 'An khang thịnh vượng', 'Xuân sum vầy', 'Tết đoàn viên', 'Vạn sự như ý', 'Gia đình là tất cả', 'Bên nhau trọn năm', 'Yêu thương mỗi ngày', 'Con yêu lớn khôn', 'Happy New Year'].map(t => nutL(t, t, () => chonChu('tua', t))));
  const CAU_L = new Map(); for (const [k, [ten, l]] of Object.entries(LOICHUC)) CAU_L.set(ten, [...(CAU_L.get(ten) || k === 'chung' && [LICH0.chuc] || []), ...l]);
  let lDip = ''; function nhomCau(n, het) {
    lDip = n; for (const b of $('lDip').children) b.setAttribute('aria-pressed', b._v === n); const l = CAU_L.get(n), o = b => { const li = document.createElement('li'); li.append(b); return li }, chon = LL().chuc; het ||= l.indexOf(chon) > 3;
    $('lCau').replaceChildren(...(het ? l : l.slice(0, 4)).map(t => { const b = nutL(t, t, () => chonChu('chuc', t)); b.setAttribute('aria-pressed', t === chon); return o(b) }), ...(het || l.length < 5 ? [] : [(() => { const b = nutL(null, `Xem thêm ${l.length - 4} câu`, () => nhomCau(n, true)); b.className = 'them2'; return o(b) })()]));
  }
  $('lDip').replaceChildren(...[...CAU_L.keys()].map(n => nutL(n, n, () => nhomCau(n))));
  const veFontL = () => hangPhong($('lFont'), F_CHUC, v => chonChu('font', v === 'theo' ? '' : v), LL().font);
  new IntersectionObserver(l => { if (l.at(-1).isIntersecting && khach && !$('lFont').children.length) { veFontL(); hienChon('lFont') } }).observe($('lFont'));
  pickL('lLoai', [['bo', 'Bìa và 12 tháng'], ['nam', 'Cả năm một tờ']], 'loai', () => { lTr = 0; dongLich(); setTimeout(veMauLich, 300) }); pickL('lBo', Lich.BO, 'bo', () => setTimeout(veMauLich, 300)); pickL('lNam', [[2027, '2027'], [2028, '2028']], 'nam'); pickL('lPham', [['bo', 'Cả bộ'], ['nay', 'Trang đang xem']], 'pham'); pickL('lKho', [[1, 'A4 · 1 trang'], [2, 'A5 · 2 trang'], [4, 'A6 · 4 trang'], [8, 'A7 · 8 trang']], 'n');
  for (const [id, k] of [['lTenL', 'ten'], ['lTua', 'tua'], ['lChuc', 'chuc'], ['lRieng', 'rieng']]) $(id).oninput = e => { LL()[k] = e.target.value; if (k === 'tua' || k === 'chuc') lTr = 0; doiLich(); henMauL() }; $('lLogo').onchange = e => { LL().logo = e.target.checked; doiLich() };
  $('lBot').onclick = () => { LL().so = Math.max(1, LL().so - 1); doiLich() }; $('lThem').onclick = () => { LL().so = Math.min(30, LL().so + 1); doiLich() };
  $('lDatLai').onclick = async () => { if (!await hoi('Đặt lại lịch?', 'Mẫu, chữ, ngày riêng và cách xếp ảnh của lịch trở về mặc định. Ảnh của khách vẫn còn.', [['Đặt lại', 'do', true], ['Giữ nguyên', 'phu', false]])) return; khach.lich = null; lTr = 0; LL().ten = tenLich(); nhomCau('Mọi người'); nhomLich(mauL().nhom); doiLich(); veMauLich() };
  { const cv = $('lCv'); let o = null; cv.onpointerdown = e => { cv.setPointerCapture(e.pointerId); o = [e.clientX, e.clientY] }; // kéo để dời ảnh trong ô
    cv.onpointermove = e => { const l = lOut?.anh?.lech; if (!o || !l) return; const [W] = Lich.co(lOut), k = W / cv.getBoundingClientRect().width, t = lichTrang()[lTr]; l.px += (e.clientX - o[0]) * k; l.py += (e.clientY - o[1]) * k; o = [e.clientX, e.clientY]; const K = [l.sx > .5 ? kep(l.px / l.sx, -1, 1) : 0, l.sy > .5 ? kep(l.py / l.sy, -1, 1) : 0]; LL().keo[t] = K; lOut.anh.keo = K; Lich.ve(cv, lOut) };
    cv.onpointerup = cv.onpointercancel = () => { if (o && LL().keo[lichTrang()[lTr]]) doiLich(); o = null } }
  new ResizeObserver(() => henLich()).observe($('lSan'));
  const tenLich = () => khach.ten || tenAnh();
  async function moLich() { if (!ds.length) return; await luuNgay(); if (!khach.lich) LL().ten = tenLich(); khach.lich = { ...structuredClone(LICH0), ...khach.lich }; $('lFont').replaceChildren(); nhomCau([...CAU_L].find(([, l]) => l.includes(LL().chuc))?.[0] || 'Mọi người'); lTr = 0; lSan = null; dungLich(); nhomLich(mauL().nhom); $('dLich').showModal(); document.activeElement?.blur(); veLich().then(sanAnh); veMauLich() }
  $('dLich').onclose = async () => { KhoMau.thoi($('lMau')); clearTimeout(hML); luotS++; luotL++; luotX++; lSan = null; for (const o of lHinh.values()) o.p.then(bo, () => 0); lHinh.clear(); await Kho.luuKhach(khach).catch(() => 0) };
  $('lTao').onclick = async () => {
    const L = LL(), me = ++luotX, thoi = () => me !== luotX, tr = L.pham === 'nay' && L.loai !== 'nam' ? [lichTrang()[lTr]] : lichTrang(), dai = Math.round(Xuat.K8 / Math.sqrt(L.n)), dpi = Math.round(Xuat.K8 / 297 * 25.4), r = []; $('lTao').hidden = true;
    try {
      await phongLich(); const theo = new Map(); tr.forEach((t, i) => { const a = anhTrang(t); theo.has(a) ? theo.get(a).push(i) : theo.set(a, [i]) }); let xong = 0; const bao1 = () => { $('lMsg').textContent = `Đang dựng trang ${Math.min(xong + 1, tr.length)}/${tr.length}...` };
      for (const [a, l] of theo) { // các trang chung một ảnh dựng liền nhau, mỗi ảnh chỉ mở một lần
        bao1(); await cho(20); let nho = null; try {
          nho = Ve.net(await anhSach(a, 8192), .7); if (thoi()) return;
          const x = await Xuat.nhieu(l.length, async (j, lan) => { const o = oLich(tr[l[j]], nho), [w, h] = Lich.co(o), k = dai / 1000, y = await Xuat.dung(Math.round(w * k), Math.round(h * k), dpi, c => Lich.ve(c, o), thoi, lan); if (y) { xong++; bao1() } return y }, thoi); if (!x) return; l.forEach((i, j) => r[i] = x[j]);
        } finally { bo(nho) }
      }
      const day = Array.from({ length: L.so }, () => r).flat(), trang = Xuat.xepA4(Xuat.chong(day, L.n), L.n), air = Xuat.iOS ? await Xuat.toAir(trang, thoi) : 0, ten = (t, i) => `lich-${L.nam}-${t === 'nam' ? 'ca-nam' : t ? 'thang-' + String(t).padStart(2, '0') : '00-bia'}.jpg`;
      lSan = { luu: r.map((x, i) => new File([x.b], ten(tr[i]), { type: 'image/jpeg' })), inF: air ? air.map((b, i) => new File([b], `lich-${L.nam}-A4-${String(i + 1).padStart(2, '0')}.jpg`, { type: 'image/jpeg' })) : [new File([await Xuat.pdf(trang)], `lich-${L.nam}-A4.pdf`, { type: 'application/pdf' })], trang }; if (thoi()) return lSan = null;
      $('lMsg').textContent = `Xong: ${trang.trang.length} tờ A4${L.n > 1 && day.length > 1 ? '. Cắt cả chồng, đặt các chồng nối nhau là đúng thứ tự' : ''}.`; $('lXong').hidden = false; App.somTram(lSan, $('dLich'));
    } catch { if (!thoi()) { ttLich(); $('lMsg').textContent = 'Chưa dựng được. Đóng bớt app khác hoặc chọn khổ nhỏ hơn rồi thử lại.' } }
  };
  /* gửi bản in tới laptop. Trả về 'tram' nếu đã gửi */
  const quaTram = () => Cau.co && chung.tram; Cau.dat(() => chung.ma, 'dt'); const dangGui = new WeakSet();
  async function guiTram(s, msg) {
    if (!chung.ma) { msg('Chưa có mã nhân viên. Vào Cài đặt để nhập.'); return false } if (dangGui.has(s)) return false; dangGui.add(s);
    const ten = khach?.ten || tenAnh() || 'Khách', t = s.inF[0].name, loai = /hang-cho/.test(t) ? 'Hàng chờ' : /ghep/.test(t) ? 'Ảnh ghép' : /^anh-the/.test(t) ? 'Ảnh thẻ' : /lich/.test(t) ? 'Lịch' : /thiep/.test(t) ? 'Thiệp' : /lien/.test(t) ? 'Liễn' : /tranh/.test(t) ? 'Tranh' : /li-xi/.test(t) ? 'Bao lì xì' : 'Ảnh';
    try { const r = await Cau.gui(s.trang, loai === 'Hàng chờ' ? 'Nhiều khách' : ten, loai, msg); const c = r.mo ? r.cho > 1 ? `Đã gửi tới laptop. Còn ${r.cho - 1} bản in trước.` : 'Đã gửi tới laptop, đang in.' : 'Đã gửi. Laptop chưa mở Trạm in, mở lên là in.'; msg(c); bao(c); return 'tram' }
    catch (e) { const c = Cau.loi(e); msg(c); bao(c); return false } finally { dangGui.delete(s) }
  }
  /* gọi khi bản in vừa dựng xong: gửi sẵn ảnh trong lúc người dùng còn xem, bấm In là laptop in ngay. man: màn của bản in, đóng màn thì xoá ảnh gửi sẵn. */
  let noiSom = null; App.somTram = (s, man) => { if (!s?.trang || !man.open || !quaTram() || !chung.ma) return; noiSom = man; Cau.som(s.trang).catch(() => 0) };
  document.addEventListener('close', e => { if (noiSom && e.target === noiSom) { noiSom = null; Cau.thoi() } }, true);
  /* gửi tới bảng Chia sẻ hoặc hộp thoại in. Trả về true nếu đã gửi */
  async function gui(s, k, msg, nhac) {
    if (!s?.[k]) return false; if (k === 'inF' && quaTram()) return guiTram(s, msg);
    if (Xuat.iOS && Xuat.chiaDuoc(s[k])) { msg(nhac); try { const ok = await Xuat.chia(s[k]); if (ok) msg(k === 'luu' ? 'Xong. Muốn in thì bấm nút In ở đây, đừng in từ ảnh đã lưu.' : 'Đã gửi. Giữ iPhone sáng màn hình tới khi giấy ra hết.'); return ok } catch { msg('Chưa mở được bảng Chia sẻ. Bấm lại lần nữa.'); return false } }
    if (k === 'luu') { Xuat.tai(s.luu); msg('Đã lưu vào thư mục Tải xuống.'); return true }
    msg(`Trong hộp thoại in, chọn khổ ${s.giay || 'A4'} và tỉ lệ 100%.`); try { await Xuat.inTrang(s.trang); return true } catch { msg('Chưa in được. Bấm lại lần nữa.'); return false }
  }
  $('lIn').onclick = () => gui(lSan, 'inF', t => $('lMsg').textContent = t, 'Trong bảng Chia sẻ, kéo xuống và chọn "In", khổ A4.'); $('lLuu').onclick = () => gui(lSan, 'luu', t => $('lMsg').textContent = t, 'Chọn "Lưu hình ảnh" để lưu vào Ảnh.');
  $('tepLich').onchange = async e => { const l = [...e.target.files]; e.target.value = ''; await nhan(l); if (ds.length) moLich() };

  /* ---- thiệp tặng quà ---- */
  const THIEP0 = { dip: 'tet', mau: 'tet0', nhan: 'anhchi', tu: '', den: '', chuc: '', tay: false, tieu: Thiep.TIEU.tet[0], phude: Thiep.PHUDE.tet, font: '', khuon: 'ngang', n: 4, so: 1, logo: true };
  let T = { ...THIEP0 }, tXem = 0, tNg = 0, tLuot = 0, tSan = null, tRaf = 0, tVe = 0, tGhi = 0; try { const x = JSON.parse(localStorage.getItem('anhxuan-thiep')); if (x && Thiep.TIEU[x.dip] && Thiep.KHUON[x.khuon]) T = { ...T, ...x } } catch { }
  const tNguoi = () => { const l = T.den.split('\n').map(x => x.trim()).filter(Boolean); return l.length ? l.slice(0, 60) : [''] };
  const oThiep = (den, xem = tXem, mau = T.mau) => ({ khuon: T.khuon, xem, mau, tieu: T.tieu, phude: T.phude, mo: Thiep.NHAN.find(x => x[0] === T.nhan)[3], den, tu: T.tu.trim(), chuc: T.chuc, logo: T.logo, font: T.font && F_CHUC.some(f => f[0] === T.font) ? phongCua(F_CHUC, T.font) : null });
  const phongThiep = l => Promise.all([...new Set([...l.flatMap(m => [m.f, m.fn]), ...(T.font ? [[phongCua(F_CHUC, T.font).n, phongCua(F_CHUC, T.font).w]] : []), ['Be Vietnam Pro', 600], ['Be Vietnam Pro', 700], ['Be Vietnam Pro', 800], ['Charm', 700]].map(f => `${f[1]} 40px "${f[0]}"`))].map(f => document.fonts.load(f, 'Mừng Tân Gia ợửữ' + T.tieu + T.tu + T.den.slice(0, 200)).catch(() => 0)));
  const mauT = () => Thiep.MAU.find(m => m.id === T.mau) || Thiep.MAU[0];
  async function veThiep() { if (!$('dThiep').open) return; const me = ++tVe; await phongThiep([mauT()]); if (me !== tVe) return; const o = oThiep(tNguoi()[tNg] ?? ''), [W, H] = Thiep.co(o), r = $('tSan').getBoundingClientRect(), k = Math.min((r.width - 24) / W, (r.height - 16) / H), c = $('tCv'), z = 1300 / Math.max(W, H); c.width = W * z; c.height = H * z; c.style.width = W * k + 'px'; c.style.height = H * k + 'px'; await veMin(() => Thiep.ve(c, o), () => me !== tVe || !$('dThiep').open) }
  const henThiep = () => { cancelAnimationFrame(tRaf); tRaf = requestAnimationFrame(veThiep) };
  const veNhoT = (c, m) => Thiep.ve(c, oThiep(tNguoi()[0], 0, m.id)), coNhoT = () => Thiep.co({ khuon: T.khuon, xem: 0 }).map(v => v * .32), mauDip = () => Thiep.MAU.filter(m => m.dip === T.dip);
  const veNhoT2 = async (c, m) => { await phongThiep([m]); veNhoT(c, m) };
  let tHinh = 0; async function hinhThiep() { const me = ++tHinh; await phongThiep([mauT()]); if (me === tHinh && $('dThiep').open) KhoMau.dan($('tMau'), veNhoT2) }
  let tHen = 0; function doiThiep(hinh) { tSan = null; tLuot++; dongThiep(); henThiep(); clearTimeout(tGhi); tGhi = setTimeout(() => { try { localStorage.setItem('anhxuan-thiep', JSON.stringify(T)) } catch { } }, 400); if (hinh) { clearTimeout(tHen); tHen = setTimeout(hinhThiep, hinh === 1 ? 60 : 900) } }
  const nutT = (id, l, lay, dat) => { $(id).replaceChildren(...l.map(([v, t]) => { const b = document.createElement('button'); b.type = 'button'; b.textContent = t; b._v = v; b.onclick = () => dat(v); return b })); $(id).lay = lay };
  const cauT = () => { T.chuc = Thiep.cau(T.dip, T.nhan); T.tay = false };
  function dongThiep() {
    const ng = tNguoi(), so = ng.length * T.so, to = Math.ceil(so / T.n), K = Thiep.KHUON[T.khuon]; tNg = Math.min(tNg, ng.length - 1);
    for (const [id, v] of [['tTu', T.tu], ['tDen', T.den], ['tChuc', T.chuc], ['tTieu', T.tieu], ['tPhu', T.phude]]) if ($(id).value !== v) $(id).value = v; $('tLogo').checked = T.logo; $('tSo').textContent = T.so;
    nutT('tCo', K[3], () => T.n, v => { T.n = v; doiThiep() }); $('tCo').hidden = K[3].length < 2; nutT('tTieuC', Thiep.TIEU[T.dip].map(t => [t, t]), () => T.tieu, v => { T.tieu = v; doiThiep(1) });
    for (const id of ['tDip', 'tNhan', 'tFont', 'tKhuon', 'tCo', 'tTieuC']) for (const b of $(id).children) b.setAttribute('aria-pressed', b._v === $(id).lay()); for (const b of $('tMau').children) b.setAttribute('aria-pressed', b._v === T.mau);
    const nut = (t, bat, f) => { const b = document.createElement('button'); b.type = 'button'; b.textContent = t; b.setAttribute('aria-pressed', bat); b.onclick = f; return b }, l = T.khuon === 'gap' ? ['Bìa', 'Bên trong', 'Tờ in A4'].map((t, i) => nut(t, tXem === i, () => { tXem = i; dongThiep(); henThiep() })) : []; if (ng.length > 1) l.push(...ng.map((t, i) => nut(t.length > 16 ? t.slice(0, 15) + '…' : t, tNg === i, () => { tNg = i; dongThiep(); henThiep() }))); $('tTrang').replaceChildren(...l); $('tTrang').hidden = !l.length;
    if (!tSan) { $('tMsg').textContent = `${so} ${T.khuon === 'treo' ? 'thẻ' : 'thiệp'}, in trên ${to} tờ A4${T.khuon === 'gap' ? ', in một mặt' : so % T.n ? `. Tờ cuối còn trống ${T.n - so % T.n} chỗ` : ''}.`; $('tTao').hidden = false; $('tXong').hidden = true }
  }
  function mauThiep() { $('tMau').replaceChildren(...mauDip().map(m => KhoMau.the(m, coNhoT(), m.id === T.mau, () => { T.mau = m.id; doiThiep() }))); $('tTatCa').textContent = `Xem tất cả ${mauDip().length} mẫu`; $('tMau').scrollLeft = 0 }
  const hienChon = id => $(id).querySelector('[aria-pressed=true]')?.scrollIntoView({ block: 'nearest', inline: 'center' });
  $('tTatCa').onclick = () => { KhoMau.mo({ ten: `Mẫu thiệp ${Thiep.DIP.find(d => d[0] === T.dip)[1].toLowerCase()}`, nhom: Thiep.NHOM, mau: mauDip(), co: coNhoT, ve: veNhoT2, chon: T.mau, dat: m => { T.mau = m.id; doiThiep(); hienChon('tMau') } }) };
  nutT('tDip', Thiep.DIP, () => T.dip, v => { if (v === T.dip) return; const cu = T.dip; T.dip = v; T.mau = v + '0'; T.tieu = Thiep.TIEU[v][0]; if (T.phude === Thiep.PHUDE[cu]) T.phude = Thiep.PHUDE[v]; if (!T.tay) cauT(); mauThiep(); doiThiep(1) });
  nutT('tNhan', Thiep.NHAN, () => T.nhan, v => { T.nhan = v; if (!T.tay) cauT(); doiThiep(1) });
  nutT('tKhuon', Object.entries(Thiep.KHUON).map(([k, v]) => [k, v[0]]), () => T.khuon, v => { T.khuon = v; const l = Thiep.KHUON[v][3]; if (!l.some(x => x[0] === T.n)) T.n = (l[1] || l[0])[0]; tXem = 0; mauThiep(); doiThiep(1) });
  function phongT() { hangPhong($('tFont'), F_CHUC, v => { T.font = v === 'theo' ? '' : v; doiThiep(1) }, T.font); $('tFont').lay = () => T.font || 'theo' }
  for (const [id, k] of [['tTu', 'tu'], ['tDen', 'den'], ['tChuc', 'chuc'], ['tTieu', 'tieu'], ['tPhu', 'phude']]) $(id).oninput = e => { T[k] = e.target.value; if (k === 'chuc') T.tay = !!T.chuc.trim(); doiThiep(2) }; $('tLogo').onchange = e => { T.logo = e.target.checked; doiThiep(2) };
  $('tDoi').onclick = () => { cauT(); doiThiep(2) }; $('tBot').onclick = () => { T.so = Math.max(1, T.so - 1); doiThiep() }; $('tThem').onclick = () => { T.so = Math.min(50, T.so + 1); doiThiep() };
  $('tDatLai').onclick = async () => { if (!await hoi('Làm thiệp mới?', 'Tên, lời chúc và mẫu đang chọn sẽ được xóa.', [['Làm thiệp mới', 'do', true], ['Giữ nguyên', 'phu', false]])) return; T = { ...THIEP0 }; tXem = tNg = 0; cauT(); mauThiep(); doiThiep(1); $('dThiep').querySelector('.than').scrollTop = 0 };
  function moThiep() { if (!T.chuc) cauT(); tXem = tNg = 0; tSan = null; phongT(); mauThiep(); $('dThiep').showModal(); document.activeElement?.blur(); dongThiep(); veThiep(); hinhThiep(); hienChon('tMau'); $('dThiep').querySelector('.than').scrollTop = 0 }
  $('moThiep').onclick = moThiep; new ResizeObserver(henThiep).observe($('tSan')); $('dThiep').onclose = () => { KhoMau.thoi($('tMau')); tLuot++; tHinh++; tSan = null };
  $('tTao').onclick = async () => {
    const me = ++tLuot, thoi = () => me !== tLuot, gap = T.khuon === 'gap', ng = tNguoi(), r = [], dai = Math.round(T.khuon === 'treo' ? Xuat.K8 / 2 : Xuat.K8 / Math.sqrt(T.n)); $('tTao').hidden = true; const msg = t => $('tMsg').textContent = t;
    try {
      await phongThiep([mauT()]); const dung = (o, dai) => { const [W, H] = Thiep.co(o), k = dai / Math.max(W, H); return Xuat.dung(Math.round(W * k), Math.round(H * k), Math.round(Xuat.K8 / 297 * 25.4), c => Thiep.ve(c, o), thoi) }, luu = [], ten = (i, x) => `thiep-${T.dip}-${String(i + 1).padStart(2, '0')}${x}.jpg`;
      for (const [i, t] of ng.entries()) { msg(`Đang dựng thiệp ${i + 1}/${ng.length}...`); await cho(20); if (thoi()) return; const x = await dung(oThiep(t, 2), dai); if (!x || thoi()) return; r.push(x); if (gap) for (const [j, n] of [[0, '-bia'], [1, '-trong']]) { const y = await dung(oThiep(t, j), 3840); if (!y || thoi()) return; luu.push(new File([y.b], ten(i, n), { type: 'image/jpeg' })) } else luu.push(new File([x.b], ten(i, ''), { type: 'image/jpeg' })) }
      const trang = Xuat.xepA4(r.flatMap(x => Array(T.so).fill(x)), T.n), f = new File([await Xuat.pdf(trang)], `thiep-${T.dip}-A4.pdf`, { type: 'application/pdf' }); const chn = []; if (!gap) for (const [i, x] of r.entries()) { const [W, H] = Thiep.co(oThiep(ng[i])), q = Xuat.xepA4([{ w: W, h: H }], T.n).trang[0][0], c = ve2d(W * .4, H * .4); Thiep.ve(c, oThiep(ng[i], 0)); chn.push({ loai: `${T.khuon === 'treo' ? 'Thẻ treo quà' : 'Thiệp'} ${Thiep.DIP.find(d => d[0] === T.dip)[1].toLowerCase()}`, w: q.xoay ? q.h : q.w, h: q.xoay ? q.w : q.h, x, nho: await jpg(c, .85), so: T.so, ten: ng[i] }); bo(c) } if (thoi()) return; tSan = { luu, inF: [f], trang, cho: chn }; $('tCho').hidden = gap;
      msg(`Xong: ${trang.trang.length} tờ A4. ${gap ? 'Gấp đôi theo chiều ngang, mặt in ra ngoài, rồi gấp đôi lần nữa để bìa ở trước.' : T.khuon === 'treo' ? 'Cắt theo viền, bấm lỗ ở chấm tròn rồi xỏ dây.' : 'Cắt theo viền mảnh.'}`); $('tXong').hidden = false; App.somTram(tSan, $('dThiep'));
    } catch { if (!thoi()) { dongThiep(); msg('Chưa dựng được. Đóng bớt app khác rồi thử lại.') } }
  };
  $('tCho').onclick = () => App.vaoCho(tSan?.cho, $('tCho'), t => $('tMsg').textContent = t); $('tIn').onclick = () => gui(tSan, 'inF', t => $('tMsg').textContent = t, 'Trong bảng Chia sẻ, kéo xuống và chọn "In", khổ A4.'); $('tLuu').onclick = () => gui(tSan, 'luu', t => $('tMsg').textContent = t, 'Chọn "Lưu hình ảnh" để lưu vào Ảnh, hoặc gửi thẳng qua Zalo.');

  /* ---- cài đặt ---- */
  async function moCai(den) { const [k, dung] = [(await Kho.dsKhach()).length, await Kho.dung()]; $('soLuu').textContent = `${k} khách · ${(dung / 1048576).toLocaleString('vi-VN', { maximumFractionDigits: 0 })} MB`; $('dCai').showModal(); thuTram(); if (den) $(den).scrollIntoView({ block: 'start' }); else document.activeElement?.blur() }
  $('kClaude').hidden = !CAU_HINH.mayChu; $('claude').checked = chung.claude; $('ma').value = chung.ma; $('claude').onchange = e => { chung.claude = e.target.checked; nhoCai(); dongBo(); ttClaude() }; $('ma').onchange = e => { chung.ma = e.target.value.trim(); nhoCai(); dongBo(); thuNoi(); thuTram() };
  const ttClaude = t => { $('ttClaude').textContent = t || (!chung.claude ? 'Đang tắt. App tự chọn mẫu và lời chúc có sẵn.' : chung.ma ? 'Đang bật.' : 'Nhập mã nhân viên để bật.') };
  async function thuNoi() { if (!coClaude()) return ttClaude(); ttClaude('Đang kiểm tra...'); try { const r = await fetch(CAU_HINH.mayChu + '/thu', { headers: { 'x-ma': encodeURIComponent(chung.ma) }, signal: AbortSignal.timeout(15000) }); ttClaude(r.ok ? 'Đã nối với Claude.' : r.status === 401 ? 'Mã nhân viên chưa đúng.' : 'Máy chủ chưa sẵn sàng.') } catch { ttClaude('Chưa nối được máy chủ. Kiểm tra mạng.') } }
  ttClaude();
  /* trạm in trên laptop */
  const ttTram = t => { $('ttTram').textContent = t || (chung.tram ? 'Đang bật. Bấm In là gửi thẳng tới laptop.' : 'Đang tắt. Bấm In sẽ mở bảng in của điện thoại.') };
  async function thuTram() { if (!chung.tram) return ttTram(); if (!chung.ma) return ttTram('Nhập mã nhân viên ở mục Claude tự động để bật.'); ttTram('Đang kiểm tra...'); try { const r = await (await Cau.goi('/tt', { han: 15000 })).json(); ttTram(r.mo ? `Laptop đang mở Trạm in${r.cho ? `, ${r.cho} bản đang chờ` : ''}. Bấm In là gửi thẳng tới laptop.` : 'Laptop chưa mở Trạm in. Bản in vẫn gửi được và nằm chờ.') } catch (e) { ttTram(e.k === 'mang' ? 'Chưa nối được. Kiểm tra mạng của điện thoại.' : Cau.loi(e)) } }
  $('kTram').hidden = !Cau.co; $('tram').checked = chung.tram; $('tram').onchange = e => { chung.tram = e.target.checked; nhoCai(); thuTram() }; ttTram();
  /* máy Windows: mời tải app Tools có sẵn Trạm in. Trình duyệt không cho biết máy đã có app hay chưa, nên ẩn khi trạm in đang chạy hoặc khi bấm ẩn */
  if (CAU_HINH.taiTram && /Windows NT/.test(navigator.userAgent)) { const o = $('taiTram'), cat = () => { o.hidden = true; try { localStorage.setItem('tram.daCai', '1') } catch { } }; let da = 0; try { da = localStorage.getItem('tram.daCai') } catch { } o.querySelector('a').href = CAU_HINH.taiTram; o.querySelector('button').onclick = cat; o.hidden = !!da; if (!da && chung.ma) Cau.goi('/tt', { han: 15000 }).then(r => r.json()).then(d => { if (d.mo) o.hidden = true }).catch(() => 0) }
  $('moCaiDat').onclick = () => moCai(); $('nhacCai').onclick = () => moCai(); $('moHd').onclick = () => moCai('hdIn'); $('phienBan').textContent = `Phiên bản ${PHIEN}`;
  $('xoaCu').onclick = async () => { const l = (await Kho.dsKhach()).filter(k => k.sua < Date.now() - 90 * 864e5 && k.id !== khach.id); if (!l.length) return bao('Không có khách nào quá 90 ngày'); if (await hoi(`Xóa ${l.length} khách cũ?`, 'Ảnh, tên và số điện thoại của các khách này sẽ mất hẳn.', [['Xóa hẳn', 'do', true], ['Giữ lại', 'phu', false]])) { for (const k of l) await Kho.xoaKhach(k.id); $('dCai').close(); bao(`Đã xóa ${l.length} khách`) } };
  $('xoaHet').onclick = async () => { if (!await hoi('Xóa toàn bộ khách?', 'Mọi ảnh, tên và số điện thoại trên máy này sẽ mất hẳn, không lấy lại được.', [['Xóa toàn bộ', 'do', true], ['Giữ lại', 'phu', false]])) return; clearTimeout(tLuu); ds.forEach(a => { a.ban = true }); await Kho.xoaHet(); App.veCho?.(); xuatCu.clear(); ds = []; cur = -1; $('dCai').close(); await khachTrong(); bao('Đã xóa toàn bộ') };

  Object.assign(App, {
    coClaude, hoiMayChu, loiClaude: ma => LOI[ma], hoiCau: (chu, tranh) => hoiMayChu({ chu, tranh }, '/cau'),
    hangPhong, mauHop, $, cho, kep, bao, hoi, ve2d, bo, moAnh, jpg, urlNho, chung, nhoCai, gui, nhan, luuNgay, anhSach, timMat, anhNet, homNay, ngau, moLich, moThiep, F_CHUC, phongCua, chuP, CUOI, doiMua, xMsg,
    khach: () => khach, ds: () => ds, dangMo: () => A(), banXuat: () => ds.flatMap(a => dem.get(a.id) > 0 ? [[a, dem.get(a.id)]] : []), batDau: () => ++luotX, luotNay: () => luotX, dungLai: () => chuanBi(), ten: () => khach.ten || tenAnh(),
    luuKhach: () => Kho.luuKhach(khach).catch(() => 0), co: (chude, i) => LOICHUC['g_' + chude] || LOICHUC[{ do: 'chung', tet: 'giadinh' }[chude] || chude],
  });

  /* ---- tự cập nhật: có bản mới thì tự tải và tự mở lại app, chỉ khi không ai đang dùng dở ---- */
  let cuoiDung = Date.now(), dangChonTep = false, coBanMoi = false;
  const dungApp = () => { cuoiDung = Date.now() }, laTep = e => { const o = e.target.closest?.('label')?.control || e.target; return o.type === 'file' };
  for (const n of ['pointerdown', 'keydown', 'input']) addEventListener(n, dungApp, true);
  addEventListener('click', e => { dungApp(); if (e.isTrusted || laTep(e)) dangChonTep = laTep(e) }, true); // đang chụp hoặc chọn ảnh thì trang bị ẩn, mở lại lúc này là mất ảnh
  addEventListener('change', e => { if (laTep(e)) { dangChonTep = false; cuoiDung = Date.now() + 20000 } }, true); addEventListener('cancel', e => { if (laTep(e)) { dangChonTep = false; dungApp() } }, true);
  const ranh = () => !document.hidden && !dangChonTep && !viec && !document.querySelector('dialog[open]') && $('dangLam').hidden && !/^(INPUT|TEXTAREA|SELECT)$/.test(document.activeElement?.tagName === 'INPUT' && !/text|tel|search|password/.test(document.activeElement.type) ? '' : document.activeElement?.tagName) && Date.now() - cuoiDung > (ds.length ? 60000 : 3000);
  async function thuMoLai() { if (!coBanMoi || !ranh()) return; await luuNgay(); if (!ranh() || A()?.ban === false) return; coBanMoi = false; try { sessionStorage.setItem('anhxuan-moi', A()?.id || '-') } catch { return } location.reload() }
  function tuCapNhat() {
    try { const i = sessionStorage.getItem('anhxuan-moi'); if (i) { sessionStorage.removeItem('anhxuan-moi'); bao(`Đã cập nhật phiên bản ${PHIEN}`); const n = ds.findIndex(a => a.id === i); if (n > 0) chon(n) } } catch { }
    if (!('serviceWorker' in navigator) || !location.protocol.startsWith('http')) return;
    const sw = navigator.serviceWorker, cu = sw.controller; sw.addEventListener('controllerchange', () => { if (cu) { coBanMoi = true; thuMoLai() } }); setInterval(thuMoLai, 2000);
    sw.register('sw.js').then(r => { let luc = Date.now(); const xem = () => { if (document.hidden || Date.now() - luc < 6e4) return; luc = Date.now(); r.update().catch(() => 0) }; document.addEventListener('visibilitychange', xem); setInterval(xem, 9e5) }).catch(() => 0);
  }

  /* ---- khởi động ---- */
  (async () => {
    dungPhong(); moThe('mau'); napPhong(); const roi = matchMedia('(display-mode:standalone)').matches || navigator.standalone; $('nhacCai').hidden = !Xuat.iOS || !!roi; khach = taoKhach();
    try { await Kho.dsKhach() } catch { bao('Máy đang chặn lưu dữ liệu. Tắt chế độ duyệt riêng tư rồi mở lại.') }
    let k = null; try { const id = localStorage.getItem('anhxuan-mo'); if (id) k = (await Kho.dsKhach()).find(x => x.id === id) } catch { } await moKhach(k || khach); // mở lại đúng khách đang làm dở
    tuCapNhat();
  })();
}
