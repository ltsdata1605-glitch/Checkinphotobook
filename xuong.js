/* Lịch nghệ thuật, lịch bloc xưa, bao lì xì và bộ viết lời chúc. Nét vẽ ở nghe.js, bloc.js, lixi.js. Ba màn hình dùng chung một khung: xem trước, mẫu, chữ, bản in */
{
  const { $, cho, kep, hoi, jpg, bo, ve2d, F_CHUC, phongCua, chung } = App, DS = App.ds;
  const nut = (t, f, bat) => { const b = document.createElement('button'); b.type = 'button'; b.textContent = t; if (bat !== undefined) b.setAttribute('aria-pressed', !!bat); b.onclick = f; return b };
  const day = (id, l, nay, dat) => { const g = $(id), x = g.scrollLeft; g.replaceChildren(...l.map(([v, t]) => nut(t, () => dat(v), v === nay))); g.scrollLeft = x };

  /* k: {p: tiền tố id, d: hộp thoại, khoa: nơi nhớ, goc(): giá trị đầu, mau, co(o), hinh: cỡ hình mẫu, o(): đầu vào cho hàm vẽ, ve(cv, o), nap(): chờ phông, dong(): cập nhật nút, dung(o, thoi, msg): dựng bản in, chu: {ô: khóa}}
     Tùy chọn: hinh có thể là hàm theo mẫu, doiMau(T, mẫu cũ, phần vừa đổi): mỗi mẫu giữ chữ riêng, suaAnh(T, ảnh): ảnh dùng để vẽ, giuAnh(T): không làm nét thêm, canMat: có nút canh mặt vào giữa khung, anhMau: hình mẫu luôn dùng ảnh khách, dongLai(): dọn khi đóng */
  function xuong(k) {
    const { p } = k, id = x => $(p + x), D = $(k.d); let T = k.goc(), san = null, luot = 0, luotVe = 0, raf = 0, tGhi = 0, tHen = 0, oAnh = null; const A = { id: '', keo: null, tat: false }, nhoAnh = new Map();
    try { const x = JSON.parse(localStorage.getItem(k.khoa)); if (x && k.mau.some(m => m.id === x.mau)) T = { ...T, ...x } } catch { } k.doiMau?.(T, T.mau, {}); const coM = m => typeof k.hinh === 'function' ? k.hinh(m) : k.hinh, sua = a => k.suaAnh?.(T, a) || a;
    const anhNay = () => A.tat ? null : DS().find(a => a.id === A.id) || (k.anhSan ? DS()[0] : null) || null, coAnh = () => k.coAnh(T) && !!anhNay();
    const phong = () => T.font && F_CHUC.some(f => f[0] === T.font) ? phongCua(F_CHUC, T.font) : null;
    async function hinh(ep) { const a = (ep && k.anhMau || coAnh()) && anhNay(); if (!a) return null; const im = await App.hinhCua(sua(a)); return { im, rot: a.st.rot, mat: a.mat, keo: A.keo } }
    /* hàm vẽ ảnh khách vào ô, nhớ lại vị trí ô để kéo và chụm */
    const veAnh = (q, nho) => q && (c => (x, y, w, h) => { Ghep.anh(c, q, { x, y, w, h }); if (nho) { const t = c.getTransform(); oAnh = { q, w, h, z: Math.hypot(t.a, t.b), lech: q.lech } } });
    const dau = (q, them, nho) => ({ ...k.o(T), font: phong(), anh: veAnh(q, nho), ...them });
    const nap = het => { const f = phong(); return Promise.all([k.nap(T, het), f && document.fonts.load(`${f.w} 40px "${f.n}"`, 'Chúc ợửữấ' + Object.values(T).filter(v => typeof v === 'string').join(' ')).catch(() => 0)]) };
    async function ve() {
      if (!D.open) return; const me = ++luotVe; let q = null; try { [q] = await Promise.all([hinh(), nap()]) } catch { id('Msg').textContent = 'Không mở được ảnh này. Chọn ảnh khác.' } if (me !== luotVe || !D.open) return;
      oAnh = null; const o = dau(q, k.xem?.(T), 1), [W, H] = k.co(o), r = id('San').getBoundingClientRect(), c = id('Cv'), z = 1240 / Math.max(W, H), w = Math.round(W * z), h = Math.round(H * z); if (c.width !== w || c.height !== h) { c.width = w; c.height = h } App.canKhung(c, W, H, r.width - 24, r.height - 16);
      const v = () => k.ve(c, o), l = Tranh.nhanh(v); if (l.length) { await Tranh.bu(l, () => me !== luotVe); if (me === luotVe && D.open) v() }
    }
    const hen = () => { cancelAnimationFrame(raf); raf = requestAnimationFrame(ve) };
    const veHinh = (c, m) => k.ve(c, dau(nhoAnh.get('q') || null, { ...k.hinhO, mau: m.id })), coHinh = coM;
    async function dayMau() { id('Mau').replaceChildren(...k.mau.map(m => KhoMau.the(m, coM(m), m.id === T.mau, () => doi({ mau: m.id })))); await nap(1); try { nhoAnh.set('q', await hinh(1)) } catch { } if (D.open) KhoMau.dan(id('Mau'), veHinh) }
    function doi(o, lai) { const cu = T.mau; Object.assign(T, o || {}); k.doiMau?.(T, cu, o || {}); san = null; luot++; dong(); hen(); clearTimeout(tGhi); tGhi = setTimeout(() => { try { localStorage.setItem(k.khoa, JSON.stringify(T)) } catch { } }, 400); if (lai) { clearTimeout(tHen); tHen = setTimeout(dayMau, 600) } }
    function dayAnh() {
      App.dayAnh(p + 'Anh', anhNay()?.id, a => { A.id = a.id; A.tat = false; A.keo = null; k.chonAnh?.(T); dayAnh(); doi({}, 1) }, cu => { A.id = DS()[cu].id; A.tat = false; A.keo = null; k.chonAnh?.(T); dayAnh(); doi({}, 1) }, true);
      if (k.khongAnh) { const b = nut('Không ảnh', () => { A.tat = true; dayAnh(); doi({}, 1) }, !anhNay()); b.className = 'khong'; id('Anh').prepend(b) }
    }
    function dong() {
      for (const b of id('Mau').children) b.setAttribute('aria-pressed', b._v === T.mau); id('TatCa').textContent = `Xem tất cả ${k.mau.length} mẫu`; for (const [o, kh] of Object.entries(k.chu)) if (id(o).value !== (T[kh] || '')) id(o).value = T[kh] || '';
      [...id('Font').children].forEach(b => b.setAttribute('aria-pressed', b._v === (T.font || 'theo'))); id('Logo').checked = !!T.logo; id('So').textContent = T.so; k.dong(T, { doi, day, id, ve: hen, dong }); if (!san) { id('Msg').textContent = k.tt(T); id('Tao').hidden = false; id('Xong').hidden = true }
    }
    for (const [o, kh] of Object.entries(k.chu)) id(o).oninput = e => doi({ [kh]: e.target.value }, 1);
    id('Logo').onchange = e => doi({ logo: e.target.checked }, 1); id('Bot').onclick = () => doi({ so: Math.max(1, T.so - 1) }); id('Them').onclick = () => doi({ so: Math.min(60, T.so + 1) });
    id('TatCa').onclick = () => KhoMau.mo({ ten: k.tenMau, nhom: [], mau: k.mau, co: coHinh, ve: veHinh, chon: T.mau, nhomNay: '', dat: m => { doi({ mau: m.id }); id('Mau').querySelector('[aria-pressed=true]')?.scrollIntoView({ block: 'nearest', inline: 'center' }) } });
    id('DatLai').onclick = async () => { if (!await hoi('Làm lại từ đầu?', 'Mẫu, chữ và khổ in trở về mặc định.', [['Làm lại', 'do', true], ['Giữ nguyên', 'phu', false]])) return; T = k.goc(); A.keo = null; A.tat = !!k.khongAnh; dayAnh(); doi({}, 1) };
    App.keoTha(id('Cv'), () => 0, (dx, dy, t) => { // kéo, chụm để chỉnh ảnh khách trong ô
      const o = oAnh, l = o?.lech; if (!l) return; const cu = A.keo?.[2] || 1, m = kep(cu * t, 1, 4), sx = (l.sx + o.w / 2) * m / cu - o.w / 2, sy = (l.sy + o.h / 2) * m / cu - o.h / 2; o.q.keo = A.keo = [sx > .5 ? kep((l.px * m / cu + dx / o.z) / sx, -1, 1) : 0, sy > .5 ? kep((l.py * m / cu + dy / o.z) / sy, -1, 1) : 0, m];
      o.lech = { sx, sy, px: A.keo[0] * sx, py: A.keo[1] * sy }; if (san) doi({}); hen();
    }, di => { if (di && oAnh) doi({}, 1) });
    if (k.canMat) id('Canh').onclick = async () => { // chỉ dò khuôn mặt khi nhân viên bấm, tự chạy làm iPhone đứng máy
      const a = anhNay(); if (!a) return App.bao('Thêm ảnh của khách trước đã'); id('Canh').disabled = true; id('Msg').textContent = 'Đang canh khuôn mặt...'; await cho(40); try { await App.timMat(a, await App.hinhCua(sua(a)), [416]) } catch { }
      id('Canh').disabled = false; if (!D.open || a !== anhNay()) return; if (!a.mat?.length) App.bao('Không thấy khuôn mặt nào. Kéo ảnh để canh tay.'); A.keo = null; doi({}, 1);
    };
    new ResizeObserver(hen).observe(id('San'));
    async function mo(o) {
      await App.luuNgay(); san = null; if (!DS().some(a => a.id === A.id)) { A.id = App.dangMo()?.id || ''; A.keo = null; A.tat = !!k.khongAnh } k.mo?.(T, coAnh, !!anhNay()); if (o) Object.assign(T, o); k.doiMau?.(T, T.mau, o || {}); App.hangPhong(id('Font'), F_CHUC, v => doi({ font: v === 'theo' ? '' : v }, 1), T.font); dayAnh(); D.showModal(); document.activeElement?.blur(); dong(); hen(); dayMau();
    }
    D.addEventListener('close', () => { luot++; luotVe++; san = null; nhoAnh.clear(); KhoMau.thoi(id('Mau')); id('Mau').replaceChildren(); App.donHinh(); Tranh.donNen(); k.dongLai?.() });
    id('Tao').onclick = async () => {
      const me = ++luot, thoi = () => me !== luot, msg = t => { id('Msg').textContent = t }; id('Tao').hidden = true; let net = null;
      try {
        msg('Đang chuẩn bị...'); await nap(); const q = await hinh(); if (q) { const s = await App.anhSach(sua(anhNay()), 5000); q.im = net = k.giuAnh?.(T) ? s : Ve.net(s, .6); if (thoi()) return } const r = await k.dung(T, them => dau(q, them), thoi, msg); if (!r || thoi()) return; const inF = r.trang ? [await App.tepPdf(r.trang, k.tep + '-A4.pdf')] : null; if (thoi()) return;
        san = { ...r, inF }; Tranh.donNen(); hen(); msg(r.xong); id('Cho').hidden = !r.cho; id('In').hidden = !r.trang; id('Xong').hidden = false; App.somTram(san, D);
      } catch (e) { console.warn(e); if (!thoi()) { dong(); msg('Chưa dựng được. Đóng bớt app khác rồi thử lại.') } } finally { if (net) bo(net); if (thoi() && !san) id('Tao').hidden = false }
    };
    const msg = t => { id('Msg').textContent = t }; id('Luu').onclick = () => App.gui(san, 'luu', msg, 'Chọn "Lưu hình ảnh" để lưu vào Ảnh, hoặc gửi thẳng qua Zalo.'); id('In').onclick = () => App.gui(san, 'inF', msg, 'Trong bảng Chia sẻ, kéo xuống và chọn "In", khổ A4.'); id('Cho').onclick = () => App.vaoCho(san?.cho, id('Cho'), msg);
    return { mo, doi, T: () => T };
  }
  const MM = Xuat.K8 / 297, hinhNho = async (ve, o, W, H) => { const c = ve2d(360, 360 * H / W); ve(c, o); const b = await jpg(c, .85); bo(c); return b };

  /* ================= lịch bloc xưa ================= */
  const iso = (d, m, y) => `${y}-${String(m).padStart(2, '0')}-${String(d).padStart(2, '0')}`, ho = new Date(), nay = [ho.getDate(), ho.getMonth() + 1, ho.getFullYear()];
  const tet = (() => { for (let i = 0; i < 400; i++) { const d = new Date(nay[2], nay[1] - 1, nay[0] + i), a = Lich.am(d.getDate(), d.getMonth() + 1, d.getFullYear()); if (a[0] === 1 && a[1] === 1 && !a[3]) return d } })(), ngayD = d => [d.getDate(), d.getMonth() + 1, d.getFullYear()], giao = new Date(tet); giao.setDate(tet.getDate() - 1);
  const NHANH = [[iso(...nay), 'Hôm nay'], [iso(...ngayD(tet)), `Mùng 1 Tết ${tet.getFullYear()}`], [iso(...ngayD(giao)), 'Giao thừa'], [iso(nay[0] === 29 && nay[1] === 2 ? 28 : nay[0], nay[1], 1990), 'Ngày này năm 1990'], [iso(nay[0], nay[1], 1992), 'Ngày này năm 1992'], ['1990-01-27', 'Mùng 1 Tết 1990'], ['1992-02-04', 'Mùng 1 Tết 1992'], ['1975-04-30', '30/4/1975'], ['2000-01-01', '1/1/2000']];
  const KHO_B = { A4: ['A4 · 1 tờ', 1], A5: ['A5 · 2/tờ', 2], A6: ['A6 · 4/tờ', 4], A7: ['A7 · 8/tờ', 8] }, PHAM = [['ngay', 'Một ngày'], ['tuan', '7 ngày'], ['thang', 'Cả tháng']];
  const ngayB = T => T.ngay.split('-').map(Number), dsNgay = T => { const [y, m, d] = ngayB(T); return T.kieu === 'bia' || T.pham === 'ngay' ? [[d, m, y]] : T.pham === 'tuan' ? Array.from({ length: 7 }, (_, i) => ngayD(new Date(y, m - 1, d + i))) : Array.from({ length: new Date(y, m, 0).getDate() }, (_, i) => [i + 1, m, y]) };
  const toB = T => Math.ceil(dsNgay(T).length * T.so / KHO_B[T.kho][1]);
  const bloc = xuong({
    p: 'b', d: 'dBloc', khoa: 'anhxuan-bloc', tep: 'lich-bloc', tenMau: 'Mẫu lịch bloc', mau: Bloc.MAU, hinh: [212, 300], anhSan: true, chu: { Cau: 'cau', Tua: 'tua', Ten: 'ten' }, nap: T => Bloc.napPhong(T.cau + T.ten + T.tua), coAnh: T => T.kieu !== 'to', ve: Bloc.ve, co: Bloc.co,
    goc: () => ({ ngay: iso(...ngayD(tet)), kieu: 'to', mau: 'do90', cu: 1, trang: false, cau: '', tua: 'Chúc Mừng Năm Mới', ten: '', font: '', logo: true, kho: 'A4', pham: 'ngay', so: 1 }),
    chonAnh: T => { if (T.kieu === 'to') T.kieu = 'bia' }, mo: (T, co, anh) => { if (anh && T.kieu === 'to' && !T.daChon) T.kieu = 'bia'; if (!anh && T.kieu !== 'to') T.kieu = 'to' },
    o: T => { const [y, m, d] = ngayB(T); return { mau: T.mau, kieu: T.kieu, d, m, y, cau: T.cau, ten: T.ten, tua: T.tua, cu: T.cu, trang: T.trang && T.kieu !== 'bia', logo: T.logo, chan: T.logo ? App.CUOI.split('\n')[0] : '' } },
    tt: T => `${dsNgay(T).length * T.so} ${T.kieu === 'bia' ? 'tấm' : 'tờ lịch'} ${T.kho}, in trên ${toB(T)} tờ A4.`,
    dong(T, { doi, day, id }) {
      const [y, m, d] = ngayB(T), t = Bloc.tin(d, m, y); day('bNhanh', NHANH, T.ngay, v => doi({ ngay: v }, 1)); if (id('Ngay').value !== T.ngay) id('Ngay').value = T.ngay; id('NgayM').textContent = `${t.thu}, âm lịch ngày ${t.amNgay} tháng ${t.amThang} năm ${t.nam}${t.le.length ? '. ' + t.le.join(', ') : ''}. Nhập ngày sinh, ngày cưới của khách để ra đúng tờ lịch hôm đó.`;
      day('bKieu', [['to', 'Tờ lịch'], ['anh', 'Tờ có ảnh'], ['bia', 'Cả cuốn treo']], T.kieu, v => doi({ kieu: v, daChon: true }, 1)); id('AnhO').hidden = T.kieu === 'to'; day('bCu', [[0, 'Giấy mới'], [1, 'Ngả vàng'], [2, 'Rất cũ']], T.cu, v => doi({ cu: v }, 1)); id('TrangO').hidden = T.kieu === 'bia'; id('Trang').checked = T.trang; id('TuaO').hidden = id('LogoO').hidden = T.kieu !== 'bia';
      id('PhamO').hidden = T.kieu === 'bia'; day('bPham', PHAM, T.pham, v => doi({ pham: v })); day('bKho', Object.entries(KHO_B).map(([k, v]) => [k, v[0]]), T.kho, v => doi({ kho: v }));
    },
    async dung(T, o, thoi, msg) {
      const l = dsNgay(T), n = KHO_B[T.kho][1], [W, H] = Bloc.co(o()), q = n === 1 ? { w: 210, h: 297 } : Xuat.xepA4([{ w: W, h: H }], n).trang[0][0], [a, b] = q.xoay ? [q.h, q.w] : [q.w, q.h], r = l.length > 3 ? 300 / 25.4 : MM;
      let xong = 0; const bao1 = () => msg(l.length > 1 ? `Đang dựng tờ ${Math.min(xong + 1, l.length)}/${l.length}...` : 'Đang dựng bản in...'); bao1(); await cho(20); if (thoi()) return;
      const x = await Xuat.nhieu(l.length, async (i, lan) => { const [d, m, y] = l[i], v = await Xuat.dung(Math.round(a * r / 2) * 2, Math.round(b * r / 2) * 2, Math.round(r * 25.4), c => Bloc.ve(c, o({ d, m, y })), thoi, lan); if (v) { xong++; bao1() } return v }, thoi); if (!x) return;
      const du = Array(T.so).fill(x).flat(), trang = n === 1 ? Xuat.roi(du, 'A4') : { ...Xuat.xepA4(l.length > 1 ? Xuat.chong(du, n) : du, n), vien: true }, ten = ([d, m, y]) => `lich-bloc-${iso(d, m, y)}.jpg`;
      const choIn = n > 1 && l.length === 1 ? [{ loai: `Lịch bloc ${l[0].join('/')}`, w: a, h: b, x: x[0], nho: await hinhNho(Bloc.ve, o(), W, H), so: T.so }] : null;
      return { luu: x.map((v, i) => new File([v.b], ten(l[i]), { type: 'image/jpeg' })), trang, cho: choIn, xong: `Xong: ${trang.trang.length} tờ A4. ${l.length > 1 && n > 1 ? 'Cắt cả chồng, đặt các chồng nối nhau là đúng thứ tự ngày, bấm ghim ở mép trên.' : l.length > 1 ? 'Xếp theo thứ tự ngày, bấm ghim ở mép trên.' : 'Giấy mỏng, hơi ngà in lên giống lịch xưa nhất.'}` };
    },
  });
  $('bNgay').onchange = e => { if (/^(19|20)\d\d-\d\d-\d\d$/.test(e.target.value)) bloc.doi({ ngay: e.target.value }, 1); else e.target.value = bloc.T().ngay }; $('bTrang').onchange = e => bloc.doi({ trang: e.target.checked }, 1);

  /* ================= lịch nghệ thuật ================= */
  const so2 = n => String(n).padStart(2, '0'), toi = new Date(nay[2], nay[1] - 1, nay[0] + 15), KHOA_LOGO = 'anhxuan-nghe-logo', CO_N = [1, 2, 4], TEN_KHO = ['A4', 'A5', 'A6'], NEN_CO = { dt: [2160, 3840], mt: [3840, 2160] }; let logoShop = ''; try { logoShop = localStorage.getItem(KHOA_LOGO) || '' } catch { }
  const CAP = [['#0a6ebd', '#ffd400', 'Xanh dương, vàng'], ['#a3182a', '#f2c879', 'Đỏ đô, vàng kem'], ['#1f5c3a', '#e8c468', 'Xanh lá, vàng'], ['#f7b6c8', '#7a3b2e', 'Hồng, nâu'], ['#1b1d22', '#c9a15a', 'Đen, vàng đồng'], ['#f26a21', '#1f3a5f', 'Cam, xanh than'], ['#6a4c93', '#ffca7a', 'Tím, cam nhạt'], ['#0f8b8d', '#ffe3b3', 'Xanh ngọc, kem']];
  const mauN = T => Nghe.mauCua(T.mau), khoN = (M, n) => { const [W, H] = M.co, a = Math.abs(Math.max(W, H) / Math.min(W, H) - Math.SQRT2) < .01; if (n === 1 && a) return { a, w: W > H ? 297 : 210, h: W > H ? 210 : 297 }; const q = Xuat.xepA4([{ w: W, h: H }], n).trang[0][0]; return { a, w: q.xoay ? q.h : q.w, h: q.xoay ? q.w : q.h } };
  const thangN = T => mauN(T).nam || T.pham === '1' ? [T.thang] : Array.from({ length: 12 }, (_, i) => i + 1), chuKho = (M, n) => { const q = khoN(M, n); return q.a ? TEN_KHO[CO_N.indexOf(n)] : `${Math.round(q.w / 5) / 2} × ${Math.round(q.h / 5) / 2} cm`.replaceAll('.', ',') };
  const nghe = xuong({
    p: 'n', d: 'dNghe', khoa: 'anhxuan-nghe', tep: 'lich-nghe-thuat', tenMau: 'Mẫu lịch nghệ thuật', mau: Nghe.MAU, hinh: m => { const [W, H] = m.co, z = 330 / Math.max(W, H); return [Math.round(W * z), Math.round(H * z)] }, anhSan: true, anhMau: true, canMat: true, chu: { Cau: 'cau', Ten: 'ten', Muc: 'muc', K1: 'k1', K2: 'k2', Shop: 'shop', Nghe: 'nghe' },
    nap: (T, het) => Nghe.nap(het ? null : T.mau, [T.cau, T.ten, T.shop, T.nghe].join(''), logoShop), coAnh: T => !!mauN(T).anh, ve: Nghe.ve, co: Nghe.co, dongLai: Nghe.don, giuAnh: T => T.goc,
    suaAnh: (T, a) => T.goc ? { ...a, st: { ...a.st, dep: { mun: false, min: 0, sang: 0, tham: 0 }, mau: 'goc', sangAnh: 0, cham: [] } } : a,
    goc: () => ({ mau: 'bacau', thang: toi.getMonth() + 1, nam: toi.getFullYear(), cau: '', ten: '', muc: '', k1: '', k2: '', shop: '', nghe: '', m1: CAP[0][0], m2: CAP[0][1], font: '', logo: false, am: false, goc: true, pham: '1', kho: 1, so: 1, r: {} }),
    /* câu, logo và ngày âm nhớ riêng cho từng mẫu: r[mẫu]. Chưa sửa thì theo mẫu */
    doiMau(T, cu, o) { const M = mauN(T), r = T.r[M.id] ||= {}; if ('mau' in o) T.daChon = true; if (T.mau === cu) for (const x of ['cau', 'logo', 'am']) if (x in o) r[x] = o[x]; T.cau = r.cau ?? Nghe.cauGoc(M.id, T.nam); T.logo = r.logo ?? !!M.logo; T.am = r.am ?? M.am },
    mo(T, co, anh) { if (T.nam * 12 + T.thang < nay[2] * 12 + nay[1]) { T.thang = toi.getMonth() + 1; T.nam = toi.getFullYear() } if (anh && !T.daChon) T.mau = 'giadinh' },
    o: T => ({ mau: T.mau, thang: T.thang, nam: T.nam, ten: T.ten, muc: T.muc, k1: T.k1, k2: T.k2, shop: T.shop, nghe: T.nghe, m1: T.m1, m2: T.m2, r: T.r }),
    tt: T => { const M = mauN(T), n = thangN(T).length; return M.dan !== 'giay' ? `${n} hình nền ${NEN_CO[M.dan].join(' × ')} điểm ảnh.` : `${n * T.so} tờ ${chuKho(M, T.kho)}, in trên ${Math.ceil(n * T.so / T.kho)} tờ A4.` },
    dong(T, { doi, day, id }) {
      const M = mauN(T), co = x => M.o.includes(x), giay = M.dan === 'giay'; day('nThang', Array.from({ length: 12 }, (_, i) => [i + 1, `Tháng ${i + 1}`]), T.thang, v => doi({ thang: v }, 1)); id('Nam').textContent = T.nam; id('NamB').onclick = () => doi({ nam: Math.max(1900, T.nam - 1) }, 1); id('NamT').onclick = () => doi({ nam: Math.min(2099, T.nam + 1) }, 1); id('Am').checked = T.am; id('Goc').checked = T.goc;
      id('AnhO').hidden = !M.anh; id('ThangO').hidden = !!M.nam; id('ShopO').hidden = !co('shop'); id('MucO').hidden = !co('muc'); id('KhungO').hidden = !co('khung'); id('TenO').hidden = !co('ten'); id('LogoO').hidden = !giay; id('PhamO').hidden = !!M.nam; id('KhoO').hidden = !giay; id('LogoT').textContent = logoShop ? 'Logo của shop' : 'Logo Điện Máy Xanh'; id('LogoBo').hidden = !logoShop;
      const le = M.nam ? [] : Lich.thang(T.thang, T.nam).filter(q => q.nghi).map(q => `${q.d}/${T.thang} ${q.le.join(', ')}`); id('NgayM').textContent = M.nam ? `Đủ 12 tháng năm ${T.nam}, ${Lich.canChi(T.nam)}.` : le.length ? `Nghỉ lễ: ${le.join(', ')}.` : 'Tháng này không có ngày nghỉ lễ.';
      day('nCap', CAP.map(x => [x[0] + x[1], x[2]]), T.m1 + T.m2, v => doi({ m1: v.slice(0, 7), m2: v.slice(7) }, 1)); id('M1').value = T.m1; id('M2').value = T.m2; day('nPham', [['1', 'Một tháng'], ['12', `12 tháng năm ${T.nam}`]], T.pham, v => doi({ pham: v })); day('nKho', CO_N.map(n => [n, n === 1 ? chuKho(M, 1) : `${chuKho(M, n)} · ${n}/tờ`]), T.kho, v => doi({ kho: v }));
      id('Tao').textContent = giay ? 'Tạo bản in nét cao' : 'Tạo hình nền nét cao'; id('Ghi').textContent = M.nam ? 'Muốn khổ A3 dán tường: bấm Lưu ảnh rồi gửi tiệm in. Ảnh dài 7680 điểm, đủ nét cho A3.' : M.dan === 'dt' ? 'Phần trên để trống cho đồng hồ khóa màn hình. Lưu xong, mở ảnh và chọn Dùng làm hình nền.' : M.dan === 'mt' ? 'Chép ảnh sang máy tính, bấm chuột phải vào ảnh và chọn đặt làm hình nền.' : 'Giấy bìa mờ 200 đến 250 gsm hợp với lịch để bàn.';
    },
    async dung(T, o, thoi, msg) {
      const M = mauN(T), l = thangN(T), nen = NEN_CO[M.dan], n = nen ? 1 : T.kho, q = nen ? null : khoN(M, n), r = l.length > 3 ? 300 / 25.4 : MM, W = nen ? nen[0] : Math.round(q.w * r / 2) * 2, H = nen ? nen[1] : Math.round(q.h * r / 2) * 2;
      let xong = 0; const bao1 = () => msg(l.length > 1 ? `Đang dựng tháng ${Math.min(xong + 1, l.length)}/${l.length}...` : nen ? 'Đang dựng hình nền...' : 'Đang dựng bản in...'); bao1(); await cho(20); if (thoi()) return;
      const x = await Xuat.nhieu(l.length, async (i, lan) => { const v = await Xuat.dung(W, H, nen ? 300 : Math.round(r * 25.4), c => Nghe.ve(c, o({ thang: l[i] })), thoi, lan); if (v) { xong++; bao1() } return v }, thoi); if (!x) return;
      const luu = x.map((v, i) => new File([v.b], `lich-${M.id}-${M.nam ? '' : so2(l[i]) + '-'}${T.nam}.jpg`, { type: 'image/jpeg' })); if (nen) return { luu, trang: null, cho: null, xong: `Xong ${x.length} hình nền ${W} × ${H}. Bấm Lưu ảnh để đưa vào Ảnh.` };
      const du = Array(T.so).fill(x).flat(), trang = n === 1 && q.a ? Xuat.roi(du, 'A4') : { ...Xuat.xepA4(l.length > 1 ? Xuat.chong(du, n) : du, n), vien: true };
      const choIn = n > 1 && l.length === 1 ? [{ loai: `Lịch ${M.nam ? 'năm' : `tháng ${T.thang}/`}${M.nam ? ' ' : ''}${T.nam}`, w: q.w, h: q.h, x: x[0], nho: await hinhNho(Nghe.ve, o(), ...M.co), so: T.so }] : null;
      return { luu, trang, cho: choIn, xong: `Xong: ${trang.trang.length} tờ A4. ${l.length > 1 && n > 1 ? 'Cắt cả chồng, đặt các chồng nối nhau là đúng thứ tự tháng.' : M.nam ? 'Khổ A3 thì lưu ảnh rồi gửi tiệm in.' : 'In giấy bìa mờ là đẹp nhất.'}` };
    },
  });
  $('nAm').onchange = e => nghe.doi({ am: e.target.checked }, 1); $('nGoc').onchange = e => nghe.doi({ goc: e.target.checked }, 1); $('nM1').oninput = e => nghe.doi({ m1: e.target.value }, 1); $('nM2').oninput = e => nghe.doi({ m2: e.target.value }, 1);
  const datLogo = u => { logoShop = u; try { u ? localStorage.setItem(KHOA_LOGO, u) : localStorage.removeItem(KHOA_LOGO) } catch { } nghe.doi({ logo: true }, 1) }; $('nLogoBo').onclick = () => datLogo('');
  $('nLogoTep').onchange = async e => { // giữ nền trong suốt của logo
    const f = e.target.files[0]; e.target.value = ''; if (!f) return; const u = URL.createObjectURL(f), im = new Image(); try { im.src = u; await im.decode(); const rong = im.naturalWidth || 1000, cao = im.naturalHeight || 1000; for (const D of [1200, 800, 500]) { const z = Math.min(1, D / Math.max(rong, cao)), c = ve2d(Math.max(1, rong * z), Math.max(1, cao * z)), x = c.getContext('2d'); x.imageSmoothingQuality = 'high'; x.drawImage(im, 0, 0, c.width, c.height); const t = c.toDataURL('image/png'); bo(c); if (t.length < 1.4e6 || D === 500) return datLogo(t) } } catch { App.bao('Không mở được logo này. Chọn ảnh PNG hoặc JPG.') } finally { URL.revokeObjectURL(u) }
  };

  /* ================= bao lì xì ================= */
  let xemQ = 'gap';
  const lixi = xuong({
    p: 'q', d: 'dLixi', khoa: 'anhxuan-lixi', tep: 'bao-li-xi', tenMau: 'Mẫu bao lì xì', mau: Lixi.MAU, hinh: [176, 301], hinhO: { xem: 'mat' }, khongAnh: true, chu: { Chu: 'chu', Tua: 'tua', Cau: 'cau', Ten: 'ten' }, nap: T => Lixi.napPhong(T.chu + T.tua + T.cau + T.ten), coAnh: () => true, ve: Lixi.ve, co: Lixi.co, xem: () => ({ xem: xemQ }),
    goc: () => ({ mau: 'mai', chu: 'Lộc', tua: 'Chúc Mừng Năm Mới', cau: 'Hay ăn chóng lớn, học giỏi chăm ngoan', ten: '', font: '', logo: true, so: 2 }),
    o: T => ({ mau: T.mau, chu: T.chu, tua: T.tua, cau: T.cau, ten: T.ten, logo: T.logo, xem: 'gap', ngay: ngayD(tet) }), tt: T => `${T.so} bao, in trên ${Math.ceil(T.so / 2)} tờ A4.`,
    dong(T, { doi, day, ve, dong }) { day('qXem', [['gap', 'Đã gấp'], ['in', 'Bản in']], xemQ, v => { xemQ = v; dong(); ve() }); day('qChuC', Lixi.CHU.map(t => [t, t]), T.chu, v => doi({ chu: v }, 1)); day('qTuaC', Lixi.TUA.map(t => [t, t]), T.tua, v => doi({ tua: v }, 1)) },
    async dung(T, o, thoi, msg) {
      msg('Đang dựng bản in...'); await cho(20); const [w, h] = Lixi.mm, q = Xuat.xepA4([{ w, h }], 2).trang[0][0], x = await Xuat.dung(Math.round(w * MM / 2) * 2, Math.round(h * MM / 2) * 2, Math.round(MM * 25.4), c => Lixi.ve(c, o({ xem: 'in' })), thoi); if (!x || thoi()) return; msg('Đang dựng ảnh mặt trước...'); await cho(20); const t = await Xuat.dung(2280, 3900, 600, c => Lixi.ve(c, o({ xem: 'mat' })), thoi); if (!t || thoi()) return;
      const trang = { ...Xuat.xepA4(Array(T.so).fill(x), 2), vien: false }; return { luu: [App.tepAnh(t, 'bao-li-xi-mat-truoc.jpg'), App.tepAnh(x, 'bao-li-xi-ban-in.jpg')], trang, cho: [{ loai: 'Bao lì xì', w: q.w, h: q.h, x, nho: await hinhNho(Lixi.ve, o({ xem: 'in' }), w, h), so: T.so }], xong: `Xong: ${trang.trang.length} tờ A4. Cắt theo viền, gấp theo nét đứt rồi dán hai tai.` };
    },
  });

  /* ================= nút Viết giúp ở mọi ô chữ ================= */
  const dipT = () => $('tDip').querySelector('[aria-pressed=true]')?._v, dipA = () => Viet.chuDe(App.dangMo()?.st.dip), dipG = () => { const c = App.khach().ghep?.chude || 'giadinh'; return ['do', 'tet'].includes(c) ? 'tet' : Viet.chuDe(Viet.CD[c] ? c : c === 'valentine' || c === 'ongba' ? c : 'g_' + c) };
  for (const [o, k] of Object.entries({
    chuc: { ten: 'Lời chúc trên ảnh', dip: dipA, o: 'chucNut' }, tua: { ten: 'Tiêu đề trên mẫu', loai: 'tua', dip: dipA },
    lTua: { ten: 'Tiêu đề bìa lịch', loai: 'tua' }, lChuc: { ten: 'Câu chúc bìa lịch' },
    tChuc: { ten: 'Lời chúc trên thiệp', loai: 'thiep', dip: () => Viet.chuDe(dipT()) }, tTieu: { ten: 'Tiêu đề thiệp', loai: 'tua', dip: () => Viet.chuDe(dipT()) },
    gTua: { ten: 'Tiêu đề khung ghép', loai: 'tua', dip: dipG }, gChuc: { ten: 'Lời chúc trên khung', dip: dipG },
    pCau: { ten: 'Câu nhỏ trên tranh', loai: 'cau', dip: () => 'binhyen' }, pLac: { ten: 'Lạc khoản', loai: 'tua', dip: () => 'camon' },
    bCau: { ten: 'Câu trên tờ lịch', loai: 'cau', dip: () => 'binhyen' }, bTua: { ten: 'Tiêu đề trên bìa', loai: 'tua' },
    nCau: { ten: 'Câu trên lịch', loai: 'cau', dip: () => ({ tet27: 'tet', thuonghieu: 'camon', giadinh: 'giadinh' })[nghe.T().mau] || 'binhyen' },
    qChu: { ten: 'Chữ lớn trên bao', loai: 'chu' }, qTua: { ten: 'Tiêu đề trên bao', loai: 'tua' }, qCau: { ten: 'Lời chúc trên bao' },
  })) Viet.gan(o, k);
  Viet.gan('pChu', () => $('pTen').textContent.startsWith('Tranh') ? { ten: 'Chữ lớn trên tranh', loai: 'chu', dip: () => 'binhyen' } : $('pCauO').hidden ? { ten: 'Câu đối', loai: 'doi' } : { ten: 'Chữ lớn trên liễn', loai: 'chu' });
  /* viết riêng rồi đưa sang tính năng khác */
  const dat = (o, t) => { $(o).value = t; $(o).dispatchEvent(new Event('input', { bubbles: true })) }, cat = (t, n) => t.length <= n ? t : t.slice(0, n + 1).replace(/\s+\S*$/, '');
  const DUA = [['Làm thiệp', async t => { await App.moThiep(); dat('tChuc', cat(t, 260)) }], ['Lịch nghệ thuật', t => nghe.mo({ cau: cat(t, 110) })], ['Lịch bloc', t => bloc.mo({ cau: cat(t, 110) })], ['Bao lì xì', t => lixi.mo({ cau: cat(t, 80) })]];
  $('vDua').replaceChildren(...DUA.map(([t, f]) => nut(t, async () => { const v = $('vChu').value.trim(); if (!v) return App.bao('Chọn một câu trước đã'); $('dViet').close(); await f(v.replace(/\n/g, ', ')) })));
  const moViet = () => Viet.mo({ le: true, loai: 'chuc', dai: 160, ten: 'Lời chúc', lay: () => '', dip: () => 'tet' });
  const MO = { nghe: () => nghe.mo(), bloc: () => bloc.mo(), lixi: () => lixi.mo(), viet: moViet }; for (const b of document.querySelectorAll('[data-mo]')) if (MO[b.dataset.mo]) b.onclick = MO[b.dataset.mo]; $('moNghe').onclick = MO.nghe; $('moBloc').onclick = MO.bloc; $('moLixi').onclick = MO.lixi; $('moViet').onclick = MO.viet;
}
