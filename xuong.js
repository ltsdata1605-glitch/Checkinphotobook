/* Lịch bloc xưa, bao lì xì và bộ viết lời chúc. Nét vẽ ở bloc.js, lixi.js. Hai màn hình dùng chung một khung: xem trước, mẫu, chữ, bản in */
{
  const { $, cho, kep, hoi, jpg, bo, ve2d, F_CHUC, phongCua, chung } = App, DS = App.ds;
  const nut = (t, f, bat) => { const b = document.createElement('button'); b.type = 'button'; b.textContent = t; if (bat !== undefined) b.setAttribute('aria-pressed', !!bat); b.onclick = f; return b };
  const day = (id, l, nay, dat) => { const g = $(id), x = g.scrollLeft; g.replaceChildren(...l.map(([v, t]) => nut(t, () => dat(v), v === nay))); g.scrollLeft = x };

  /* k: {p: tiền tố id, d: hộp thoại, khoa: nơi nhớ, goc(): giá trị đầu, mau, co(o), hinh: cỡ hình mẫu, o(): đầu vào cho hàm vẽ, ve(cv, o), nap(): chờ phông, dong(): cập nhật nút, dung(o, thoi, msg): dựng bản in, chu: {ô: khóa}} */
  function xuong(k) {
    const { p } = k, id = x => $(p + x), D = $(k.d); let T = k.goc(), san = null, luot = 0, luotVe = 0, raf = 0, tGhi = 0, tHen = 0, oAnh = null; const A = { id: '', keo: null, tat: false }, nhoAnh = new Map();
    try { const x = JSON.parse(localStorage.getItem(k.khoa)); if (x && k.mau.some(m => m.id === x.mau)) T = { ...T, ...x } } catch { }
    const anhNay = () => A.tat ? null : DS().find(a => a.id === A.id) || (k.anhSan ? DS()[0] : null) || null, coAnh = () => k.coAnh(T) && !!anhNay();
    const phong = () => T.font && F_CHUC.some(f => f[0] === T.font) ? phongCua(F_CHUC, T.font) : null;
    async function hinh() { const a = coAnh() && anhNay(); if (!a) return null; const im = await App.hinhCua(a); return { im, rot: a.st.rot, mat: a.mat, keo: A.keo } }
    /* hàm vẽ ảnh khách vào ô, nhớ lại vị trí ô để kéo và chụm */
    const veAnh = (q, nho) => q && (c => (x, y, w, h) => { Ghep.anh(c, q, { x, y, w, h }); if (nho) { const t = c.getTransform(); oAnh = { q, w, h, z: Math.hypot(t.a, t.b), lech: q.lech } } });
    const dau = (q, them, nho) => ({ ...k.o(T), font: phong(), anh: veAnh(q, nho), ...them });
    const nap = () => { const f = phong(); return Promise.all([k.nap(T), f && document.fonts.load(`${f.w} 40px "${f.n}"`, 'Chúc ợửữấ' + Object.values(T).filter(v => typeof v === 'string').join(' ')).catch(() => 0)]) };
    async function ve() {
      if (!D.open) return; const me = ++luotVe; let q = null; try { [q] = await Promise.all([hinh(), nap()]) } catch { id('Msg').textContent = 'Không mở được ảnh này. Chọn ảnh khác.' } if (me !== luotVe || !D.open) return;
      oAnh = null; const o = dau(q, k.xem?.(T), 1), [W, H] = k.co(o), r = id('San').getBoundingClientRect(), c = id('Cv'), z = 1240 / Math.max(W, H), w = Math.round(W * z), h = Math.round(H * z); if (c.width !== w || c.height !== h) { c.width = w; c.height = h } App.canKhung(c, W, H, r.width - 24, r.height - 16);
      const v = () => k.ve(c, o), l = Tranh.nhanh(v); if (l.length) { await Tranh.bu(l, () => me !== luotVe); if (me === luotVe && D.open) v() }
    }
    const hen = () => { cancelAnimationFrame(raf); raf = requestAnimationFrame(ve) };
    const veHinh = (c, m) => k.ve(c, dau(nhoAnh.get('q') || null, { ...k.hinhO, mau: m.id })), coHinh = () => k.hinh;
    async function dayMau() { id('Mau').replaceChildren(...k.mau.map(m => KhoMau.the(m, k.hinh, m.id === T.mau, () => doi({ mau: m.id })))); await nap(); try { nhoAnh.set('q', await hinh()) } catch { } if (D.open) KhoMau.dan(id('Mau'), veHinh) }
    function doi(o, lai) { Object.assign(T, o || {}); san = null; luot++; dong(); hen(); clearTimeout(tGhi); tGhi = setTimeout(() => { try { localStorage.setItem(k.khoa, JSON.stringify(T)) } catch { } }, 400); if (lai) { clearTimeout(tHen); tHen = setTimeout(dayMau, 600) } }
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
    new ResizeObserver(hen).observe(id('San'));
    async function mo(o) {
      await App.luuNgay(); san = null; if (!DS().some(a => a.id === A.id)) { A.id = App.dangMo()?.id || ''; A.keo = null; A.tat = !!k.khongAnh } k.mo?.(T, coAnh, !!anhNay()); if (o) Object.assign(T, o); App.hangPhong(id('Font'), F_CHUC, v => doi({ font: v === 'theo' ? '' : v }, 1), T.font); dayAnh(); D.showModal(); document.activeElement?.blur(); dong(); hen(); dayMau();
    }
    D.addEventListener('close', () => { luot++; luotVe++; san = null; nhoAnh.clear(); KhoMau.thoi(id('Mau')); id('Mau').replaceChildren(); App.donHinh(); Tranh.donNen() });
    id('Tao').onclick = async () => {
      const me = ++luot, thoi = () => me !== luot, msg = t => { id('Msg').textContent = t }; id('Tao').hidden = true; let net = null;
      try {
        msg('Đang chuẩn bị...'); await nap(); const q = await hinh(); if (q) { q.im = net = Ve.net(await App.anhSach(anhNay(), 5000), .6); if (thoi()) return } const r = await k.dung(T, them => dau(q, them), thoi, msg); if (!r || thoi()) return; const inF = [await App.tepPdf(r.trang, k.tep + '-A4.pdf')]; if (thoi()) return;
        san = { ...r, inF }; Tranh.donNen(); hen(); msg(r.xong); id('Cho').hidden = !r.cho; id('Xong').hidden = false; App.somTram(san, D);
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
    qChu: { ten: 'Chữ lớn trên bao', loai: 'chu' }, qTua: { ten: 'Tiêu đề trên bao', loai: 'tua' }, qCau: { ten: 'Lời chúc trên bao' },
  })) Viet.gan(o, k);
  Viet.gan('pChu', () => $('pTen').textContent.startsWith('Tranh') ? { ten: 'Chữ lớn trên tranh', loai: 'chu', dip: () => 'binhyen' } : $('pCauO').hidden ? { ten: 'Câu đối', loai: 'doi' } : { ten: 'Chữ lớn trên liễn', loai: 'chu' });
  /* viết riêng rồi đưa sang tính năng khác */
  const dat = (o, t) => { $(o).value = t; $(o).dispatchEvent(new Event('input', { bubbles: true })) }, cat = (t, n) => t.length <= n ? t : t.slice(0, n + 1).replace(/\s+\S*$/, '');
  const DUA = [['Làm thiệp', async t => { await App.moThiep(); dat('tChuc', cat(t, 260)) }], ['Lịch bloc', t => bloc.mo({ cau: cat(t, 110) })], ['Bao lì xì', t => lixi.mo({ cau: cat(t, 80) })]];
  $('vDua').replaceChildren(...DUA.map(([t, f]) => nut(t, async () => { const v = $('vChu').value.trim(); if (!v) return App.bao('Chọn một câu trước đã'); $('dViet').close(); await f(v.replace(/\n/g, ', ')) })));
  const moViet = () => Viet.mo({ le: true, loai: 'chuc', dai: 160, ten: 'Lời chúc', lay: () => '', dip: () => 'tet' });
  const MO = { bloc: () => bloc.mo(), lixi: () => lixi.mo(), viet: moViet }; for (const b of document.querySelectorAll('[data-mo]')) if (MO[b.dataset.mo]) b.onclick = MO[b.dataset.mo]; $('moBloc').onclick = MO.bloc; $('moLixi').onclick = MO.lixi; $('moViet').onclick = MO.viet;
}
