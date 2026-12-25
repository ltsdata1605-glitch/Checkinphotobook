/* Điều khiển app: khách, ảnh, chỉnh sửa, in và lưu */
{
  const PHIEN = '1.1';
  const $ = i => document.getElementById(i), cho = ms => new Promise(r => setTimeout(r, ms)), kep = (v, a, b) => Math.min(b, Math.max(a, v));
  const XUAN = 'Xuân Đinh Mùi 2027', VAL = 'Valentine 14.2.2027';
  const CUOI = `Điện Máy Xanh 99 Hùng Vương · ${XUAN}\nCảm ơn Anh/Chị đã lựa chọn chúng em giữa muôn vàn lựa chọn ngoài kia`;
  /* phông lưu theo tên nên thêm bớt tùy ý */
  const F_CHUC = [['TP Thien An', 400, 'Thiên An'], ['Charm', 700, 'Nét bút lông'], ['Dancing Script', 700, 'Thư pháp mềm'], ['Pacifico', 400, 'Tròn vui'], ['Lobster', 400, 'Đậm đà'], ['Playfair Display', 800, 'Trang trọng'], ['Be Vietnam Pro', 800, 'Hiện đại']];
  const F_KY = [['Great Vibes', 400], ['TP Thien An', 400], ['Dancing Script', 700], ['Alex Brush', 400], ['Imperial Script', 400], ['Allura', 400], ['Charm', 700]];
  const NHOM = [['hop', 'Claude chọn'], ['do', 'Tết đỏ'], ['tet', 'Tết cổ truyền'], ['valentine', 'Valentine'], ['ongba', 'Chúc ông bà']];
  const nhomCua = id => Ve.KHUNG.find(k => k.id === id)?.nhom || 'do', dipCua = id => ({ valentine: 'valentine', ongba: 'ongba' })[nhomCua(id)] || 'tet';
  const ngau = l => l[Math.random() * l.length | 0];

  /* kiểu mặc định của nhân viên, nhớ cho lần sau */
  const DEP0 = { mun: true, min: 40, sang: 15, tham: 30 };
  const cai = { khung: 'mai', fx: 'theo', fxN: 3, fontChuc: 'TP Thien An', cuoi: CUOI, fKy: 'Great Vibes', goc: 'br', mauKy: 'trang', co: 1, vien: true, logo: true, logoO: 'a', logoCo: 1, mau: 'sang', dep: DEP0 };
  const chung = { kho: '10x15', cach: 'roi', n: 4, claude: true, ma: '' };
  try { const l = JSON.parse(localStorage.getItem('anhxuan') || '{}'); for (const k in cai) if (k in (l.cai || {})) cai[k] = l.cai[k]; for (const k in chung) if (k in (l.chung || {})) chung[k] = l.chung[k] } catch { }
  if (!Xuat.KHO[chung.kho]) chung.kho = '10x15'; if (!Ve.KHUNG.some(k => k.id === cai.khung)) cai.khung = 'mai';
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
    const u = URL.createObjectURL(b), im = new Image(); try { im.src = u; await im.decode(); const W = im.naturalWidth, H = im.naturalHeight, k = Math.min(1, dai / Math.max(W, H)), c = ve2d(W * k, H * k), x = c.getContext('2d', { willReadFrequently: true }); x.fillStyle = '#fff'; x.fillRect(0, 0, c.width, c.height); x.imageSmoothingQuality = 'high'; x.drawImage(im, 0, 0, c.width, c.height); return c } finally { URL.revokeObjectURL(u) }
  }
  const jpg = async (c, q) => (await new Promise((ok, k) => c.toBlob(b => b ? ok(b) : k(Error('canvas')), 'image/jpeg', q))).arrayBuffer();
  const uNho = new Map(); // địa chỉ ảnh nhỏ
  const urlNho = a => { const o = uNho.get(a.id); if (o?.n === a.nho) return o.u; if (o) URL.revokeObjectURL(o.u); const u = a.nho ? URL.createObjectURL(new Blob([a.nho], { type: 'image/jpeg' })) : ''; uNho.set(a.id, { n: a.nho, u }); return u };

  const phongCua = (l, n) => { const f = l.find(f => f[0] === n) || l[0]; return { n: f[0], w: f[1] } };
  const ptr = (s, photo) => ({ ...s, photo, fontChuc: phongCua(F_CHUC, s.fontChuc), sign: { kieu: s.kieu, ten: s.ten, font: phongCua(F_KY, s.fKy), net: s.net, goc: s.goc, mau: s.mauKy, co: s.co } });
  const depOn = d => d.mun || d.min || d.sang || d.tham;
  const lamDep = (src, a) => { const d = a.st.dep, co = depOn(d) && a.mat?.length; return co || a.st.cham.length ? Dep.lam(src, a.mat || [], { ...(co ? d : {}), mun: co && d.mun ? a.mun : [], cham: a.st.cham }) : src };
  async function chu(s) { // chờ phông tải xong
    const t = [[phongCua(F_CHUC, s.fontChuc), s.chuc], [phongCua(F_KY, s.fKy), s.ten], [{ n: 'Be Vietnam Pro', w: 600 }, s.cuoi], [{ n: 'Charm', w: 700 }, s.chuc + '0123,'], [{ n: 'TP Thien An', w: 400 }, 'Lộc Cung Chúc Tân Xuân']];
    await Promise.all(t.map(([f, x]) => document.fonts.load(`${f.w} 40px "${f.n}"`, x || 'a').catch(() => 0)));
  }

  /* tự canh để gương mặt nằm trong khung; nhân viên đã kéo tay thì giữ nguyên */
  function canMat(a, L, im) {
    const s = a.st; if (s.tayKeo || !a.mat?.length || s.zoom !== 1) return false; const q = s.rot, W = im.width, H = im.height, d = a.mat.flatMap(m => m.map(([x, y]) => { x = (x - .5) * W * L.k; y = (y - .5) * H * L.k; return q === 0 ? [x, y] : q === 1 ? [-y, x] : q === 2 ? [-x, -y] : [y, -x] }));
    const X = d.map(p => p[0]), Y = d.map(p => p[1]), x = (Math.min(...X) + Math.max(...X)) / 2, y = (Math.min(...Y) + Math.max(...Y)) / 2, cao = (q % 2 ? W : H) * L.k - 2 * L.sy;
    const px = L.sx > .5 ? kep(-x / L.sx, -1, 1) : 0, py = L.sy > .5 ? kep((-cao * .08 - y) / L.sy, -1, 1) : 0; if (Math.abs(px - s.px) + Math.abs(py - s.py) < .02) return false; s.px = px; s.py = py; return true;
  }
  function veDung(c, a, im) { let L = Ve.draw(c, ptr(a.st, im)); if (canMat(a, L, im)) L = Ve.draw(c, ptr(a.st, im)); return L }

  /* ---- vẽ xem trước ---- */
  let raf = 0, tLuu = 0, tKhung = 0, tChu = 0, tDep = 0;
  function ve() { if (!raf) raf = requestAnimationFrame(() => { raf = 0; if (!xuly) return; const s = S(), [W, H] = Xuat.co(chung.kho, s.ngang), k = 860 / Math.min(W, H), w = Math.round(W * k), h = Math.round(H * k), c = $('cv'); if (c.width !== w || c.height !== h) { c.width = w; c.height = h; xepCv() } slack = veDung(c, A(), xemGoc ? vua : xuly) }) }
  function xepCv() { const c = $('cv'), r = $('san').getBoundingClientRect(), ti = c.width / c.height, h0 = Math.min((r.width - 28) / ti, r.height - 16), chat = (r.width - h0 * ti) / 2 < 62, h = chat ? Math.min((r.width - 76) / ti, r.height - 16) : h0, w = h * ti; if (h <= 0) return; c.style.cssText = `width:${w}px;height:${h}px;left:${chat ? Math.min((r.width - w) / 2, r.width - 62 - w) : (r.width - w) / 2}px;top:${(r.height - h) / 2}px` }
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
    a.nho = await jpg(c, .85); bo(c); const im = $('cuon').querySelector(`[data-v="${a.id}"] img`); if (im) im.src = urlNho(a);
    try { khach.sua = Date.now(); await Kho.luuAnh(sach(a)); await Kho.luuKhach(khach) } catch { bao('Chưa lưu được. Kiểm tra dung lượng trống của điện thoại.') }
  }
  const sach = ({ ban, ...a }) => a;
  addEventListener('pagehide', luuNgay); document.addEventListener('visibilitychange', () => { if (document.hidden) luuNgay() });

  const dang = t => { $('dangLam').hidden = !t; $('dangLam').textContent = t || '' };
  function toMau() { const s = S(); if (xuly && xuly !== daLam && xuly !== vua) bo(xuly); xuly = Ve.tone(daLam || vua, s.mau, s.sangAnh); ve(); henKhung() }
  const dangTim = new WeakMap(); // tránh dò hai lần cùng một ảnh
  async function timMat(a, src) {
    if (a.mat) return; if (!dangTim.has(a)) dangTim.set(a, (async () => { const mat = await Dep.tim(src); a.mun = Dep.timMun(src, mat); a.mat = mat; const s = a.st; if (!s.dipTay && !s.chucTay && !s.goiY && dipCua(s.khung) === 'tet') { const d = mat.length === 1 ? 'motminh' : mat.length > 2 ? 'giadinh' : 'chung'; if (d !== s.dip) { s.dip = d; s.chuc = cauMoi(d) } } })().finally(() => dangTim.delete(a)));
    await dangTim.get(a);
  }
  async function tinhDep() { // nhận diện một lần cho mỗi ảnh, các lần sau dùng lại
    const me = luot, a = A(), s = a.st; if (!vua) return;
    if (!a.mat) {
      dang('Đang tìm gương mặt'); await cho(30);
      try { await timMat(a, vua); if (me !== luot) return; veGoiY(); hen() }
      catch { if (me === luot) { dang(''); $('depMsg').textContent = 'Chưa mở được bộ nhận diện gương mặt. Đóng app rồi mở lại.' } return }
    }
    if (me !== luot) return; if (daLam && daLam !== vua) bo(daLam); daLam = lamDep(vua, a); dang(''); toMau(); dongBo(); hen();
  }
  const henDep = () => { clearTimeout(tDep); tDep = setTimeout(tinhDep, 90) };

  async function chon(i) {
    if (cur >= 0 && cur !== i) await luuNgay();
    const me = ++luot; cur = i; for (const c of new Set([vua, daLam, xuly])) bo(c); vua = daLam = xuly = null;
    const co = ds.length > 0; $('trong').hidden = co; $('cv').hidden = $('nutAnh').hidden = $('duoi').hidden = !co; dang(''); veDau(); veCuon(); if (!co) return;
    const a = A(); xemNhom(a.st.hop?.includes(a.st.khung) ? 'hop' : nhomCua(a.st.khung), true); veDang(); dongBo(); veGoiY(); vePad();
    let b; try { b = await Kho.goc(a.id); if (me !== luot) return; const c = await moAnh(b, 1600); if (me !== luot) return bo(c); vua = c } catch { if (me === luot) bao('Không mở được ảnh này.'); return }
    $('cuon').querySelector('[aria-pressed=true]')?.scrollIntoView({ block: 'nearest', inline: 'center' });
    await chu(a.st); if (me !== luot) return; if (!a.mat) toMau(); await tinhDep(); $('cv').width = $('cv').width; ve();
  }

  /* ---- khách ---- */
  const taoKhach = () => ({ id: Kho.id(), ten: '', sdt: '', luu: false, tao: Date.now(), sua: Date.now() });
  const nhoMo = () => { try { ds.length ? localStorage.setItem('anhxuan-mo', khach.id) : localStorage.removeItem('anhxuan-mo') } catch { } };
  function veDau() { const n = ds.length; $('tenKhach').textContent = khach.ten || khach.sdt || (khach.luu ? 'Khách' : 'Khách mới'); $('phuDe').textContent = !n ? '' : khach.luu ? `${n} ảnh · Đã lưu` : `${n} ảnh · Bấm để lưu tên`; $('khachMoi').disabled = !n; $('tieuDe').disabled = !n }
  async function moKhach(k) { await luuNgay(); luot++; khach = k; ds = k.id ? await Kho.dsAnh(k.id) : []; cur = -1; nhoMo(); thu(false); await chon(ds.length ? 0 : -1) }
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
            if (c === 'gop') { const l = await Kho.dsAnh(cu.id), t = (l.at(-1)?.tt || 0) + 1; for (const [i, a] of ds.entries()) { a.khach = cu.id; a.tt = t + i; await Kho.luuAnh(sach(a)) } await Kho.xoaKhach(khach.id); const giu = A()?.id; Object.assign(cu, { ten: ten || cu.ten, sua: Date.now() }); await Kho.luuKhach(cu); khach = cu; ds = await Kho.dsAnh(cu.id); cur = Math.max(0, ds.findIndex(a => a.id === giu)); nhoMo(); kq = 'luu'; veDau(); veCuon(); d.close(); return bao(`Đã gộp vào ${cu.ten || cu.sdt}`) }
          }
          Object.assign(khach, { ten, sdt, luu: true, sua: Date.now() }); await Kho.luuKhach(khach); Kho.ben(); kq = 'luu'; veDau(); d.close(); bao(`Đã lưu ${ten || sdt}`);
        } catch { $('lLoi').textContent = 'Chưa lưu được. Kiểm tra dung lượng trống của điện thoại.' }
      };
      $('lXoa').onclick = async () => { if (!moi && !await hoi('Xóa khách này?', `${ds.length} ảnh cùng tên và số điện thoại sẽ mất hẳn, không lấy lại được.`, [['Xóa hẳn', 'do', true], ['Giữ lại', 'phu', false]])) return; await xoaKhachNay(); kq = 'xoa'; d.close(); bao('Đã xóa khách và ảnh') };
      $('lHuy').onclick = () => d.close(); d.onclose = () => ok(kq); d.showModal();
    });
  }
  async function xoaKhachNay() { clearTimeout(tLuu); luot++; const id = khach.id; for (const a of ds) { a.ban = true; const o = uNho.get(a.id); if (o) URL.revokeObjectURL(o.u); uNho.delete(a.id) } await Kho.xoaKhach(id); ds = []; cur = -1; xuatCu.clear(); khach = taoKhach() }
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
  const cauMoi = (d, tranh) => { const dung = new Set([...ds.map(a => a.st.chuc), tranh]), l = LOICHUC[d][1], con = l.filter(t => !dung.has(t)); return ngau(con.length ? con : l.filter(t => t !== tranh)) };
  function kieuMoi(w, h) { // ảnh thứ hai trở đi tự lấy mẫu khác cùng nhóm để khách có nhiều lựa chọn
    const truoc = S(), dung = new Set(ds.map(a => a.st.khung)); let khung = cai.khung; if (dung.has(khung)) { const l = Ve.KHUNG.filter(k => k.nhom === nhomCua(khung) && !dung.has(k.id)); if (l.length) khung = ngau(l).id }
    const dc = dipCua(khung), dip = dc === 'tet' ? 'chung' : dc;
    return { ...structuredClone(cai), dep: { ...(depOn(cai.dep) ? cai.dep : DEP0) }, khung, zoom: 1, px: 0, py: 0, rot: 0, sangAnh: 0, seed: 1 + (Math.random() * 999 | 0), dip, chuc: cauMoi(dip), kieu: truoc?.kieu || 'go', ten: truoc?.ten || '', net: structuredClone(truoc?.net || []), ngang: w > h * 1.05, cham: [] };
  }
  async function nhan(fs) {
    fs = fs.filter(f => /^image\//.test(f.type) || /\.(jpe?g|png|heic|heif|webp)$/i.test(f.name)); if (!fs.length) return; const dau = ds.length; let loi = 0;
    await luuNgay(); $('trong').hidden || (fs.length > 1 && bao(`Đang thêm ${fs.length} ảnh`));
    for (const [i, f] of fs.entries()) {
      if (fs.length > 1) dang(`Đang thêm ảnh ${i + 1}/${fs.length}`);
      try {
        const c = await moAnh(f, 3200), b = await jpg(c, .94), k = 640 / Math.max(c.width, c.height), n = ve2d(c.width * k, c.height * k), a = { id: Kho.id(), khach: khach.id, tt: (ds.at(-1)?.tt || 0) + 1, w: c.width, h: c.height, mat: null, mun: null, st: kieuMoi(c.width, c.height) };
        n.getContext('2d').drawImage(c, 0, 0, n.width, n.height); bo(c); await chu(a.st); const [W, H] = Xuat.co(chung.kho, a.st.ngang), q = 450 / Math.max(W, H), v = ve2d(W * q, H * q), t = Ve.tone(n, a.st.mau, 0); Ve.draw(v, ptr(a.st, t)); a.nho = await jpg(v, .85); [n, t, v].forEach(bo); await Kho.themAnh(khach, a, b); ds.push(a);
      } catch (e) { loi++; if (e?.name === 'QuotaExceededError') { bao('Điện thoại hết chỗ lưu. Xóa bớt khách cũ rồi thử lại.'); break } }
    }
    nhoMo(); if (ds.length > dau) { const moi = ds.slice(dau); tuDong(moi); await chon(dau) } else dang(''); if (loi) bao(`${loi} ảnh không mở được`);
  }
  /* ---- Claude xem ảnh: chọn mẫu, viết lời chúc, chỉnh màu và mức làm đẹp ---- */
  const coClaude = () => !!(CAU_HINH.mayChu && chung.claude && chung.ma);
  const LOI = { 401: 'Mã nhân viên chưa đúng. Vào Cài đặt để nhập lại.', 429: 'Claude đang bận. App dùng mẫu và câu có sẵn.' };
  async function hoiMayChu(o) {
    const r = await fetch(CAU_HINH.mayChu + '/doc', { method: 'POST', headers: { 'content-type': 'application/json', 'x-ma': encodeURIComponent(chung.ma) }, body: JSON.stringify(o), signal: AbortSignal.timeout(45000) });
    if (!r.ok) throw Object.assign(Error('may chu'), { ma: r.status }); return r.json();
  }
  const DEP_MUC = { nhe: { mun: true, min: 30, sang: 10, tham: 25 }, vua: DEP0, ro: { mun: true, min: 55, sang: 25, tham: 45 } };
  async function claudeDoc(a, them) { // them: nhân viên bấm viết lại
    const s = a.st, c = await moAnh(await Kho.goc(a.id), 1000), b = new Uint8Array(await jpg(c, .82)); bo(c); let t = ''; for (let i = 0; i < b.length; i += 32768) t += String.fromCharCode(...b.subarray(i, i + 32768));
    const r = await hoiMayChu({ anh: btoa(t), xoay: s.rot * 90, mau: Ve.KHUNG.map(k => [k.id, k.ten, k.nhom]), nhac: ($('nhac').value || '').slice(0, 120), dip: them ? dipCua(s.khung) : '', tranh: s.goiY || [] });
    const chuc = (Array.isArray(r.chuc) ? r.chuc : []).filter(x => typeof x === 'string' && x.trim()).map(x => x.trim().slice(0, 160)), mau = (Array.isArray(r.mau) ? r.mau : []).filter(i => Ve.KHUNG.some(k => k.id === i)); if (!chuc.length) throw Error('rong');
    s.goiY = chuc; if (!them && mau.length) { s.hop = [...new Set(mau)]; if (!s.khungTay) { const dung = new Set(ds.filter(x => x !== a).map(x => x.st.khung)); s.khung = s.hop.find(i => !dung.has(i)) || s.hop[0]; const d = dipCua(s.khung); s.cuoi = d === 'valentine' ? s.cuoi.replace(XUAN, VAL) : s.cuoi.replace(VAL, XUAN); s.dip = d === 'tet' ? (['valentine', 'ongba'].includes(s.dip) ? 'chung' : s.dip) : d } }
    if (them || !s.chucTay && !s.dipTay) { const dung = new Set(ds.filter(x => x !== a).map(x => x.st.chuc)); s.chuc = chuc.find(x => !dung.has(x)) || chuc[0]; s.chucTay = false }
    if (!them) { if (!s.mauTay) { if (['sang', 'hong', 'goc'].includes(r.mauAnh)) s.mau = r.mauAnh; s.sangAnh = kep(Math.round((+r.doSang || 0) / 2) * 2, -16, 16) } if (!s.depTay && DEP_MUC[r.lamDep]) s.dep = { ...DEP_MUC[r.lamDep] } }
  }
  const dangHoi = new Set(); const veDang = () => { const a = A(); $('vietLai').disabled = !!a && dangHoi.has(a.id); if (a && dangHoi.has(a.id)) dang('Claude đang xem ảnh'); else if ($('dangLam').textContent.startsWith('Claude')) dang('') };
  async function goiClaude(a, them) {
    if (!coClaude() || dangHoi.has(a.id)) return false; dangHoi.add(a.id); veDang(); let ok = false;
    try { await claudeDoc(a, them); ok = true } catch (e) { if (ds.includes(a)) bao(LOI[e.ma] || 'Claude chưa xem được ảnh. App dùng mẫu và câu có sẵn.') }
    dangHoi.delete(a.id); veDang(); if (ok && ds.includes(a)) { if (a === A()) { xemNhom(a.st.hop?.length && !them ? 'hop' : nhomXem); veGoiY(); await chu(a.st); await tinhDep() } } return ok;
  }
  let hang = Promise.resolve(); // xử lý ảnh vừa thêm: Claude, dò mặt, làm đẹp, vẽ lại ảnh nhỏ
  function tuDong(l) {
    const hoi = l.map((a, i) => cho(i * 400).then(() => ds.includes(a) && goiClaude(a)));
    l.forEach((a, i) => { hang = hang.then(async () => { await hoi[i]; if (a === A() || !ds.includes(a)) return; await veLaiNho(a); if (ds.includes(a)) { const im = $('cuon').querySelector(`[data-v="${a.id}"] img`); if (im) im.src = urlNho(a) } else if (khach.id !== a.khach) return }).catch(() => 0) });
  }
  for (const i of document.querySelectorAll('.tep')) i.onchange = () => { const l = [...i.files]; i.value = ''; nhan(l) };
  addEventListener('dragover', e => e.preventDefault()); addEventListener('drop', e => { e.preventDefault(); nhan([...e.dataTransfer.files]) });
  function veCuon() {
    const l = ds.map((a, i) => { const b = document.createElement('button'), im = new Image(); b.type = 'button'; b.dataset.v = a.id; im.alt = ''; im.src = urlNho(a); b.append(im); b.setAttribute('aria-label', `Ảnh ${i + 1}`); b.setAttribute('aria-pressed', i === cur); b.onclick = () => { if (i !== cur) chon(i) }; return b });
    const t = document.createElement('label'), i = document.createElement('input'); t.className = 'them'; t.textContent = '+'; i.type = 'file'; i.accept = 'image/*'; i.multiple = true; i.setAttribute('aria-label', 'Thêm ảnh cho khách này'); i.onchange = () => { const f = [...i.files]; i.value = ''; nhan(f) }; t.append(i); $('cuon').replaceChildren(...l, t);
  }
  $('xoay').onclick = () => doi({ rot: (S().rot + 1) % 4, px: 0, py: 0, zoom: 1, tayKeo: false }, true);
  $('xoaAnh').onclick = async () => {
    const cuoi = ds.length === 1; if (!await hoi('Xóa ảnh này?', cuoi ? 'Đây là ảnh duy nhất nên khách này cũng được xóa khỏi máy.' : 'Ảnh sẽ mất hẳn khỏi máy này.', [['Xóa ảnh', 'do', true], ['Giữ lại', 'phu', false]])) return;
    if (cuoi) { await xoaKhachNay(); return khachTrong() }
    const a = A(); clearTimeout(tLuu); a.ban = true; await Kho.xoaAnh(a.id); xuatCu.delete(a.id); const i = cur; ds.splice(i, 1); cur = -1; await chon(Math.min(i, ds.length - 1));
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
  const nhom = [];
  function pick(id, muc, lay, dat) { const el = $(id); for (const [v, t, c] of muc) { const b = document.createElement('button'); b.type = 'button'; b.textContent = t; b._v = v; if (c) b.style.setProperty('--c', c); b.onclick = () => dat(v); el.append(b) } nhom.push(() => { for (const b of el.children) b.setAttribute('aria-pressed', b._v === lay()) }) }
  const pickS = (id, muc, k, khung) => pick(id, muc, () => S()?.[k], v => doi({ [k]: v }, khung));
  let nhomXem = 'do';
  pick('nhomMau', NHOM, () => nhomXem, v => xemNhom(v));
  pick('dip', Object.entries(LOICHUC).map(([k, v]) => [k, v[0]]), () => S()?.dip, v => { doi({ dip: v, dipTay: true, chucTay: false, chuc: cauMoi(v) }, true); veGoiY() });
  pickS('fontChuc', F_CHUC.map(f => [f[0], 'Chúc Xuân']), 'fontChuc', true); pickS('fKy', F_KY.map(f => [f[0], '']), 'fKy');
  for (const [id, l] of [['fontChuc', F_CHUC], ['fKy', F_KY]]) [...$(id).children].forEach((b, i) => { b.style.fontFamily = `"${l[i][0]}","Charm",cursive`; b.style.fontWeight = l[i][1]; if (l[i][2]) b.setAttribute('aria-label', l[i][2]) });
  pick('mau', [['sang', 'Trắng sáng'], ['hong', 'Hồng xuân'], ['goc', 'Màu gốc'], ['phim', 'Phim cũ'], ['dentrang', 'Đen trắng']], () => S()?.mau, v => { doi({ mau: v, mauTay: true }); toMau() });
  pickS('kieu', [['go', 'Gõ tên'], ['ve', 'Ký bằng tay']], 'kieu'); pickS('goc', [['tl', 'Trên trái'], ['tr', 'Trên phải'], ['bl', 'Dưới trái'], ['br', 'Dưới phải']], 'goc');
  pickS('mauKy', [['trang', 'Trắng', '#fff'], ['vang', 'Vàng', '#ffd84d'], ['do', 'Đỏ', '#d3131b'], ['hong', 'Hồng', '#ff8fb3']], 'mauKy');
  pickS('logoO', [['a', 'Trái'], ['b', 'Phải']], 'logoO'); pickS('ngang', [[false, 'Dọc'], [true, 'Ngang']], 'ngang', true); pickS('fx', [['theo', 'Theo mẫu'], ...Ve.FX], 'fx', true);
  for (const [id, khung] of [['fxN', true], ['co'], ['logoCo']]) $(id).oninput = e => doi({ [id]: +e.target.value }, khung);
  for (const id of ['vien', 'logo']) $(id).onchange = e => doi({ [id]: e.target.checked });
  $('chuc').oninput = e => { doi({ chuc: e.target.value, chucTay: true }); veGoiY() }; $('cuoi').oninput = e => doi({ cuoi: e.target.value }); $('ten').oninput = e => doi({ ten: e.target.value });
  $('sangAnh').oninput = e => { S().sangAnh = +e.target.value; S().mauTay = true; clearTimeout(tDep); tDep = setTimeout(() => { toMau(); hen() }, 40) };
  $('rac').onclick = () => doi({ seed: S().seed + 1 }, true);
  $('vietLai').onclick = async () => { const a = A(); if (await goiClaude(a, true)) { $('nhac').value = ''; if (a === A()) hen() } };
  $('doiCau').onclick = () => { doi({ chuc: cauMoi(S().dip, S().chuc), chucTay: false, dipTay: true }, true); veGoiY() };
  const datDep = o => { doi({ depTay: true, dep: { ...S().dep, ...o } }); henDep() };
  for (const k of ['min', 'sang', 'tham']) $(k).oninput = e => datDep({ [k]: +e.target.value }); $('tuMun').onchange = e => datDep({ mun: e.target.checked });
  $('tuDep').onclick = () => datDep(depOn(S().dep) ? { mun: false, min: 0, sang: 0, tham: 0 } : DEP0);
  { const b = $('soSanh'), g = v => { xemGoc = v; ve() }; b.onpointerdown = e => { b.setPointerCapture(e.pointerId); g(true) }; b.onpointerup = b.onpointercancel = b.onblur = () => xemGoc && g(false); b.oncontextmenu = e => e.preventDefault(); b.onkeydown = e => { if (e.key === ' ' && !e.repeat) g(true) }; b.onkeyup = () => g(false) }
  $('dungChung').onclick = async () => {
    const s = S(), KIEU = ['khung', 'fx', 'fxN', 'fontChuc', 'cuoi', 'fKy', 'goc', 'mauKy', 'co', 'vien', 'logo', 'logoO', 'logoCo', 'mau', 'dep', 'kieu', 'ten', 'net']; if (ds.length < 2) return bao('Khách này mới có một ảnh');
    await luuNgay(); const giu = cur; for (const a of ds) if (a !== A()) { for (const k of KIEU) a.st[k] = structuredClone(s[k]); const d = dipCua(s.khung); if (d !== 'tet' ? a.st.dip !== d : ['valentine', 'ongba'].includes(a.st.dip)) { a.st.dip = d === 'tet' ? 'chung' : d; a.st.chuc = cauMoi(a.st.dip) } await Kho.luuAnh(sach(a)); await veLaiNho(a) } if (giu === cur) veCuon(); bao(`Đã áp dụng cho ${ds.length} ảnh`);
  };
  async function veLaiNho(a) { const c = await dungAnh(a, 450, 700); a.nho = await jpg(c, .85); bo(c); if (ds.includes(a)) await Kho.luuAnh(sach(a)) }

  function dongBo() {
    nhom.forEach(f => f()); const s = S(); if (!s) return; const d = s.dep;
    for (const [id, v] of [['chuc', s.chuc], ['cuoi', s.cuoi], ['ten', s.ten], ['co', s.co], ['fxN', s.fxN], ['logoCo', s.logoCo], ['sangAnh', s.sangAnh], ['min', d.min], ['sang', d.sang], ['tham', d.tham]]) if ($(id).value !== String(v)) $(id).value = v;
    $('vien').checked = s.vien; $('logo').checked = s.logo; $('tuMun').checked = d.mun; $('logoThem').hidden = $('logoThem2').hidden = !s.logo;
    $('goTen').hidden = s.kieu !== 'go'; $('kyTay').hidden = s.kieu !== 've'; if (s.kieu === 've') vePad();
    for (const b of $('fKy').children) b.textContent = s.ten.trim().slice(0, 18) || 'Minh Anh';
    $('nhomMau').firstChild.hidden = !s.hop?.length; $('hoiClaude').hidden = !coClaude(); $('soCham').textContent = s.cham.length ? `${s.cham.length} chấm` : ''; $('tuDep').lastChild.textContent = depOn(d) ? 'Tắt làm đẹp' : 'Tự động làm đẹp';
    const m = A().mat; $('depMsg').textContent = !m ? 'Xử lý ngay trên máy. Mắt, môi, tóc và dáng mặt giữ nguyên.' : m.length ? `Thấy ${m.length} gương mặt${d.mun ? `, đã xóa ${A().mun.length} vết` : ''}. Nốt ruồi đậm được giữ, muốn xóa thì chấm bằng tay.` : 'Không thấy gương mặt rõ. Bạn vẫn có thể chấm xóa bằng tay.';
    for (const b of $('khung').children) b.setAttribute('aria-pressed', b.dataset.v === s.khung);
  }
  function veGoiY() { const s = S(); if (!s) return; $('goiY').replaceChildren(...[...(s.goiY || []), ...LOICHUC[s.dip][1]].map(t => { const li = document.createElement('li'), b = document.createElement('button'); b.type = 'button'; b.textContent = t; b.setAttribute('aria-pressed', t === s.chuc); b.onclick = () => { doi({ chuc: t, chucTay: false, dipTay: true }, true); veGoiY() }; li.append(b); return li })) }

  /* mẫu khung: vẽ thử ngay trên ảnh của khách */
  function xemNhom(v, moAnh2) {
    if (moAnh2 && v === nhomXem && v !== 'hop' && $('khung').children.length) { nhom[0](); return henKhung() } nhomXem = v; nhom[0]();
    $('khung').replaceChildren(...(v === 'hop' ? (S()?.hop || []).map(i => Ve.KHUNG.find(k => k.id === i)) : Ve.KHUNG.filter(k => k.nhom === v)).map(k => { const b = document.createElement('button'), c = document.createElement('canvas'); c.width = 188; c.height = 282; b.type = 'button'; b.dataset.v = k.id; b.append(c, k.ten); b.onclick = () => { S().khungTay = true; datKhung(k.id) }; return b })); $('khung').scrollLeft = 0; dongBo(); henKhung();
  }
  function datKhung(id) {
    const s = S(), d = dipCua(id), o = { khung: id }; o.cuoi = d === 'valentine' ? s.cuoi.replace(XUAN, VAL) : s.cuoi.replace(VAL, XUAN);
    if (d !== dipCua(s.khung) && !s.chucTay) { o.dip = d === 'tet' ? 'chung' : d; o.chuc = cauMoi(o.dip) } // đổi dịp thì đổi lời chúc, trừ khi đã tự sửa
    doi(o); veGoiY();
  }
  let luotK = 0; const henKhung = () => { clearTimeout(tKhung); tKhung = setTimeout(veKhung, 260) };
  async function veKhung() {
    if (!xuly || the !== 'mau') return; const me = ++luotK, s = S(), [W, H] = Xuat.co(chung.kho, s.ngang), k = 282 / Math.max(W, H, 1), nho = ve2d(xuly.width * 420 / Math.max(xuly.width, xuly.height), xuly.height * 420 / Math.max(xuly.width, xuly.height)); nho.getContext('2d').drawImage(xuly, 0, 0, nho.width, nho.height);
    const p = ptr({ ...s, vien: false, logo: false }, nho); for (const b of [...$('khung').children]) { const c = b.firstChild; c.width = W * k; c.height = H * k; Ve.draw(c, { ...p, khung: b.dataset.v }); await cho(0); if (me !== luotK) break } bo(nho);
  }

  /* ---- thẻ công cụ ---- */
  let the = 'mau'; const thu = v => { $('duoi').classList.toggle('thu', v); for (const b of $('the').children) b.setAttribute('aria-expanded', !v && b.dataset.t === the) };
  function moThe(t) { the = t; for (const b of $('the').children) b.setAttribute('aria-selected', b.dataset.t === t); for (const p of document.querySelectorAll('#bang .trang')) p.hidden = p.dataset.t !== t; thu(false); if (t === 'mau') henKhung(); if (t === 'ky') vePad() }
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
      if (!vua) return; const a = A(); nen = Dep.lam(vua, [], { mun: a.st.dep.mun && a.mat?.length ? a.mun : [] }); cv.width = vua.width; cv.height = vua.height; $('dCham').showModal(); veC(); const r = san.getBoundingClientRect(), q = a.st.rot % 2, W = q ? cv.height : cv.width, H = q ? cv.width : cv.height; k = S0 = Math.min(r.width / W, r.height / H); x = r.width / 2; y = r.height / 2;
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
  async function dungAnh(a, ngan, dai) { // vẽ ảnh hoàn chỉnh từ ảnh gốc, cạnh ngắn = ngan
    const g = await moAnh(await Kho.goc(a.id), dai); if (!a.mat) { const v = ve2d(g.width * Math.min(1, 1600 / Math.max(g.width, g.height)), g.height * Math.min(1, 1600 / Math.max(g.width, g.height))); v.getContext('2d', { willReadFrequently: true }).drawImage(g, 0, 0, v.width, v.height); await timMat(a, v); bo(v); if (ds.includes(a)) await Kho.luuAnh(sach(a)) }
    const d = lamDep(g, a); if (d !== g) bo(g); const t = Ve.tone(d, a.st.mau, a.st.sangAnh); if (t !== d) bo(d); await chu(a.st); const [W, H] = Xuat.co(chung.kho, a.st.ngang), k = ngan / Math.min(W, H), c = ve2d(W * k, H * k); veDung(c, a, t); bo(t); return c;
  }
  const xuatCu = new Map(), khoaX = a => chung.kho + JSON.stringify(a.st); // giữ bản in đã dựng, chỉ dựng lại khi có thay đổi
  const dem = new Map(); let luotX = 0, sanSang = null;
  const xMsg = t => { $('xMsg').textContent = t };
  const tenTep = i => `anh-xuan-${new Date().toLocaleDateString('sv').replace(/-/g, '')}-${String(i + 1).padStart(2, '0')}.jpg`;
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
      for (const [i, a] of l.entries()) {
        const k = khoaX(a); if (xuatCu.get(a.id)?.k === k) continue; xMsg(`Đang dựng ảnh nét ${i + 1}/${l.length}`); await cho(20); if (me !== luotX) return;
        const c = await dungAnh(a, Xuat.KHO[chung.kho][1], 3200), b = await Xuat.jpeg(c, Xuat.KHO[chung.kho][5]); xuatCu.set(a.id, { k: khoaX(a), b, w: c.width, h: c.height }); bo(c); if (me !== luotX) return;
      }
      const o = new Map(l.map(a => [a.id, xuatCu.get(a.id)])), day = l.flatMap(a => Array(dem.get(a.id)).fill(o.get(a.id))), trang = chung.cach === 'a4' ? Xuat.xepA4(day, chung.n) : Xuat.roi(day, chung.kho);
      const luu = l.map((a, i) => new File([o.get(a.id).b], tenTep(i), { type: 'image/jpeg' })), inF = chung.cach === 'a4' ? [new File([await Xuat.pdf(trang)], 'anh-xuan-A4.pdf', { type: 'application/pdf' })] : day.map((x, i) => new File([x.b], tenTep(i), { type: 'image/jpeg' })); if (me !== luotX) return;
      sanSang = { luu, inF, trang }; $('xIn').disabled = $('xLuu').disabled = false; xMsg(`Sẵn sàng: ${chung.cach === 'a4' ? `${trang.trang.length} tờ A4, ` : ''}${day.length} bản ${Xuat.KHO[chung.kho][0]}${/^\d/.test(chung.kho) ? ' cm' : ''}.`);
    } catch { if (me === luotX) xMsg('Chưa dựng được ảnh. Đóng bớt app khác rồi thử lại.') }
  }
  const nhomX = []; { const p = (id, m, k, moi) => { const l = nhom.length; pick(id, m, () => chung[k], v => { chung[k] = v; nhoCai(); veX(); if (moi) { ve(); henKhung(); hen() } chuanBi() }); nhomX.push(nhom.splice(l, 1)[0]) };
    p('xKho', Object.entries(Xuat.KHO).map(([k, v]) => [k, v[0]]), 'kho', true); p('xKieu', [['roi', 'Mỗi tờ một ảnh'], ['a4', 'Ghép trên giấy A4']], 'cach'); p('xSo', [1, 2, 3, 4, 6, 8, 9].map(n => [n, `${n} ảnh/tờ`]), 'n'); }
  $('moXuat').onclick = async () => { if (!xuly) return; dem.clear(); ds.forEach(a => dem.set(a.id, 1)); veX(); $('dXuat').showModal(); await luuNgay(); veX(); chuanBi() };
  $('dXuat').onclose = () => { luotX++; if (sanSang) sanSang = null };
  $('xLuu').onclick = async () => { const f = sanSang?.luu; if (!f) return; if (Xuat.iOS && Xuat.chiaDuoc(f)) { xMsg(f.length > 1 ? `Chọn "Lưu ${f.length} hình ảnh" để lưu vào Ảnh.` : 'Chọn "Lưu hình ảnh" để lưu vào Ảnh.'); try { if (await Xuat.chia(f)) xMsg('Xong.') } catch { xMsg('Chưa mở được bảng Chia sẻ. Bấm lại lần nữa.') } } else { Xuat.tai(f); xMsg(`Đã lưu ${f.length} ảnh vào thư mục Tải xuống.`) } };
  $('xIn').onclick = async () => {
    const s = sanSang; if (!s) return;
    if (Xuat.iOS && Xuat.chiaDuoc(s.inF)) { xMsg('Trong bảng Chia sẻ, kéo xuống và chọn "In".'); try { if (await Xuat.chia(s.inF)) xMsg('Đã gửi. Kiểm tra máy in.') } catch { xMsg('Chưa mở được bảng Chia sẻ. Bấm lại lần nữa.') } }
    else { xMsg('Trong hộp thoại in, chọn đúng khổ giấy và tỉ lệ 100%.'); try { await Xuat.inTrang(s.trang) } catch { xMsg('Chưa in được. Bấm lại lần nữa.') } }
  };

  /* ---- cài đặt ---- */
  async function moCai(den) { const [k, dung] = [(await Kho.dsKhach()).length, await Kho.dung()]; $('soLuu').textContent = `${k} khách · ${(dung / 1048576).toLocaleString('vi-VN', { maximumFractionDigits: 0 })} MB`; $('dCai').showModal(); if (den) $(den).scrollIntoView({ block: 'start' }); else document.activeElement?.blur() }
  $('kClaude').hidden = !CAU_HINH.mayChu; $('claude').checked = chung.claude; $('ma').value = chung.ma; $('claude').onchange = e => { chung.claude = e.target.checked; nhoCai(); dongBo(); ttClaude() }; $('ma').onchange = e => { chung.ma = e.target.value.trim(); nhoCai(); dongBo(); thuNoi() };
  const ttClaude = t => { $('ttClaude').textContent = t || (!chung.claude ? 'Đang tắt. App tự chọn mẫu và lời chúc có sẵn.' : chung.ma ? 'Đang bật.' : 'Nhập mã nhân viên để bật.') };
  async function thuNoi() { if (!coClaude()) return ttClaude(); ttClaude('Đang kiểm tra...'); try { const r = await fetch(CAU_HINH.mayChu + '/thu', { headers: { 'x-ma': encodeURIComponent(chung.ma) }, signal: AbortSignal.timeout(15000) }); ttClaude(r.ok ? 'Đã nối với Claude.' : r.status === 401 ? 'Mã nhân viên chưa đúng.' : 'Máy chủ chưa sẵn sàng.') } catch { ttClaude('Chưa nối được máy chủ. Kiểm tra mạng.') } }
  ttClaude();
  $('moCaiDat').onclick = () => moCai(); $('nhacCai').onclick = () => moCai(); $('moHd').onclick = () => moCai('hdIn'); $('phienBan').textContent = `Phiên bản ${PHIEN}`;
  $('xoaCu').onclick = async () => { const l = (await Kho.dsKhach()).filter(k => k.sua < Date.now() - 90 * 864e5 && k.id !== khach.id); if (!l.length) return bao('Không có khách nào quá 90 ngày'); if (await hoi(`Xóa ${l.length} khách cũ?`, 'Ảnh, tên và số điện thoại của các khách này sẽ mất hẳn.', [['Xóa hẳn', 'do', true], ['Giữ lại', 'phu', false]])) { for (const k of l) await Kho.xoaKhach(k.id); $('dCai').close(); bao(`Đã xóa ${l.length} khách`) } };
  $('xoaHet').onclick = async () => { if (!await hoi('Xóa toàn bộ khách?', 'Mọi ảnh, tên và số điện thoại trên máy này sẽ mất hẳn, không lấy lại được.', [['Xóa toàn bộ', 'do', true], ['Giữ lại', 'phu', false]])) return; clearTimeout(tLuu); ds.forEach(a => { a.ban = true }); await Kho.xoaHet(); xuatCu.clear(); ds = []; cur = -1; $('dCai').close(); await khachTrong(); bao('Đã xóa toàn bộ') };

  /* ---- khởi động ---- */
  (async () => {
    moThe('mau'); const roi = matchMedia('(display-mode:standalone)').matches || navigator.standalone; $('nhacCai').hidden = !Xuat.iOS || !!roi; khach = taoKhach();
    try { await Kho.dsKhach() } catch { bao('Máy đang chặn lưu dữ liệu. Tắt chế độ duyệt riêng tư rồi mở lại.') }
    let k = null; try { const id = localStorage.getItem('anhxuan-mo'); if (id) k = (await Kho.dsKhach()).find(x => x.id === id) } catch { } await moKhach(k || khach); // mở lại đúng khách đang làm dở
    if (!ds.length) { const m = Ve.mau(), s = { ...cai, khung: 'mai', zoom: 1, px: 0, py: 0, rot: 0, seed: 3, chuc: LOICHUC.giadinh[1][0], kieu: 'go', ten: 'Gia đình Minh Anh', net: [], ngang: false }; await chu(s); Ve.draw($('biaMau'), ptr(s, m)); bo(m) }
    if ('serviceWorker' in navigator && location.protocol.startsWith('http')) { const cu = navigator.serviceWorker.controller; navigator.serviceWorker.addEventListener('controllerchange', () => { if (cu) bao('Đã có bản mới. Đóng app rồi mở lại để dùng.') }); navigator.serviceWorker.register('sw.js').catch(() => 0) }
  })();
}
