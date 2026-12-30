/* Ghép nhiều ảnh, ảnh thẻ và hàng chờ in. Dùng chung khách, ảnh và cách xuất bản in của app.js qua App */
{
  const { $, cho, kep, bao, hoi, ve2d, bo, jpg, urlNho, chung, anhSach, ngau } = App, KH = App.khach, DS = App.ds;
  const nut = (t, f, bat) => { const b = document.createElement('button'); b.type = 'button'; b.textContent = t; if (bat !== undefined) b.setAttribute('aria-pressed', !!bat); b.onclick = f; return b };
  const day = (id, l, nay, dat) => $(id).replaceChildren(...l.map(([v, t]) => nut(t, () => dat(v), v === nay)));
  const buKho = l => { const k = chung.bu / 100; return l.map(o => ({ ...o, w: o.w * k, h: o.h * k })) };
  const xep = (l, giay) => { for (let k = 1; k > .85; k -= .01) { const t = Ghep.xep(buKho(l).map(o => ({ ...o, w: o.w * k, h: o.h * k })), giay); if (t) return t } return Ghep.xep(l, giay) }; // bù khổ quá tay thì thu lại cho vừa giấy
  const canKhung = (c, W, H, w, h) => { const k = Math.min(w / W, h / H); c.style.width = W * k + 'px'; c.style.height = H * k + 'px' };
  let tLuu = 0; const henLuu = () => { clearTimeout(tLuu); tLuu = setTimeout(App.luuKhach, 600) };

  /* ảnh vừa cỡ để xem trước, đã làm đẹp */
  const hinh = new Map(), hinhCua = a => { const k = JSON.stringify([a.st.dep, a.st.mau, a.st.sangAnh, a.st.cham]); let o = hinh.get(a.id); if (o?.k !== k) { o?.p.then(bo, () => 0); o = { k, p: anhSach(a, 1300) }; o.p.catch(() => hinh.delete(a.id)); hinh.set(a.id, o) } return o.p };
  const donHinh = () => { for (const o of hinh.values()) o.p.then(bo, () => 0); hinh.clear() };
  function dayAnh(id, dung, chon, sau, nhieu) {
    const l = document.createElement('label'), f = document.createElement('input'); l.className = 'them'; l.textContent = '+'; f.type = 'file'; f.accept = 'image/*'; f.multiple = nhieu; f.setAttribute('aria-label', 'Thêm ảnh'); f.onchange = async () => { const fs = [...f.files], cu = DS().length; f.value = ''; if (!fs.length) return; await App.nhan(fs); if (DS().length > cu) sau(cu) }; l.append(f);
    $(id).replaceChildren(...DS().map((a, i) => { const b = nut('', () => chon(a), a.id === dung), im = new Image(); im.alt = ''; im.src = urlNho(a); b.setAttribute('aria-label', `Dùng ảnh ${i + 1}`); b.append(im); return b }), l);
  }
  /* kéo, chụm trên canvas. dat(dx, dy, tỉ lệ) theo điểm ảnh của canvas */
  function keoTha(cv, bam, dat, xong) {
    const tay = new Map(); let chum = 0, di = 0; const toa = e => { const r = cv.getBoundingClientRect(), k = cv.width / r.width; return [(e.clientX - r.left) * k, (e.clientY - r.top) * k] };
    cv.onpointerdown = e => { cv.setPointerCapture(e.pointerId); const p = toa(e); tay.set(e.pointerId, p); chum = 0; if (tay.size === 1) { di = 0; bam(p) } };
    cv.onpointermove = e => { const o = tay.get(e.pointerId); if (!o) return; const p = toa(e); tay.set(e.pointerId, p); di = 1; if (tay.size === 2) { const [a, b] = [...tay.values()], d = Math.hypot(a[0] - b[0], a[1] - b[1]); if (chum) dat(0, 0, d / chum, p); chum = d } else if (tay.size === 1) dat(p[0] - o[0], p[1] - o[1], 1, p) };
    cv.onpointerup = cv.onpointercancel = e => { if (tay.delete(e.pointerId)) { chum = 0; if (!tay.size) xong(di) } };
    cv.addEventListener('wheel', e => { e.preventDefault(); dat(0, 0, Math.exp(-e.deltaY / 600), toa(e)); xong(1) }, { passive: false });
  }
  const tenNgay = () => new Date().toLocaleDateString('sv').replace(/-/g, '');
  const tepAnh = (x, t) => new File([x.b], t, { type: 'image/jpeg' });
  const tepPdf = async (t, ten) => new File([await Xuat.pdf(t)], ten, { type: 'application/pdf' });
  Object.assign(App, { hinhCua, donHinh, dayAnh, keoTha, canKhung, tepAnh, tepPdf });

  /* ================= ghép nhiều ảnh ================= */
  const cauGhep = (chude, tranh) => { const l = App.co(chude)[1].filter(t => t.length <= 70 && t !== tranh); return ngau(l.length ? l : App.co(chude)[1]) };
  const ghepMoi = () => { const n = kep(DS().length, 2, 9), chude = 'giadinh'; return { so: n, bo: Ghep.BO[n][0], kieu: 'vien', chude, mau: 0, chu: true, tua: Ve.CHUDE.find(l => l[0] === chude)[3][0], chuc: cauGhep(chude), tay: false, ten: App.ten(), logo: true, font: '', kho: '10x15', ngang: false, ban: 1, anh: {}, keo: {} } };
  const G = () => KH().ghep ||= ghepMoi();
  let gO = 0, gSan = null, gVe = 0, gRaf = 0, gHinh = 0, gRa = null;
  const anhO = i => DS().find(a => a.id === G().anh[i]) || DS()[i % DS().length];
  const fontG = () => G().font ? App.phongCua(App.F_CHUC, G().font) : null;
  const phongG = () => { const l = Ve.CHUDE.find(l => l[0] === G().chude), f = fontG(); return Promise.all([...new Set([...l[2].flat(), ['Be Vietnam Pro', 600], ...(f ? [[f.n, f.w]] : [])].filter(f => Array.isArray(f)).map(f => `${f[1]} 40px "${f[0]}"`))].map(f => document.fonts.load(f, 'Aấợửđ' + G().tua + G().chuc).catch(() => 0))) };
  const cuoiG = () => { const c = G().chude; return App.doiMua(App.CUOI, c === 'valentine' ? c : ['do', 'tet', 'ongba'].includes(c) ? 'tet' : 'g_' + c, App.homNay()) };
  const oGhep = (im, them) => { const g = G(); return { ...g, font: fontG(), cuoi: cuoiG(), anh: Array.from({ length: g.so }, (_, i) => { const a = anhO(i); return a && { im: im.get(a.id), rot: a.st.rot, mat: a.mat, keo: g.keo[i] } }), ...them } };
  async function hinhG() { const l = [...new Set(Array.from({ length: G().so }, (_, i) => anhO(i)))].filter(Boolean), m = new Map(); for (const [i, a] of l.entries()) { if (!hinh.has(a.id)) $('gMsg').textContent = l.length > 1 ? `Đang chuẩn bị ảnh ${i + 1}/${l.length}` : 'Đang chuẩn bị ảnh'; m.set(a.id, await hinhCua(a)) } return m }
  async function veGhep() {
    if (!$('dGhep').open || !DS().length) return; const me = ++gVe; let im; try { [im] = await Promise.all([hinhG(), phongG()]) } catch { $('gMsg').textContent = 'Không mở được một ảnh. Bỏ ảnh đó rồi thử lại.'; return } if (me !== gVe || !$('dGhep').open) return;
    const o = oGhep(im, { chon: gSan ? -1 : gO }), [W, H] = Ghep.co(o), r = $('gSan').getBoundingClientRect(), c = $('gCv'), z = 1300 / Math.max(W, H); c.width = Math.round(W * z); c.height = Math.round(H * z); canKhung(c, W, H, r.width - 24, r.height - 16); Ghep.ve(c, o); gRa = o; if (!gSan && $('gXong').hidden && !$('gTao').hidden) ttGhep();
  }
  const henGhep = () => { cancelAnimationFrame(gRaf); gRaf = requestAnimationFrame(veGhep) };
  function ttGhep() { const g = G(), n = DS().length, [w, h] = Ghep.mm(g.kho, g.ngang), t = xep(Array.from({ length: g.ban }, () => ({ x: 1, w, h }))); $('gMsg').textContent = `${g.ban} tấm ${Xuat.KHO[g.kho][0]}, in trên ${t.trang.length} tờ A4.${n < g.so ? ` Có ${n}/${g.so} ảnh nên một số ô dùng lại ảnh.` : ''}` }
  async function veMauG() { // hình nhỏ của từng cách xếp
    const me = ++gHinh; let im; try { im = await hinhG() } catch { return } await phongG(); for (const b of $('gBo').children) { if (me !== gHinh || !$('dGhep').open) return; const o = oGhep(im, { bo: b._v }), [W, H] = Ghep.co(o), c = b.firstChild; c.width = W * .3; c.height = H * .3; Ghep.ve(c, o); await cho(0) }
  }
  let tMauG = 0; function doiG(o, hinhNho) { Object.assign(G(), o); gSan = null; App.batDau(); dongG(); henGhep(); henLuu(); if (hinhNho) { clearTimeout(tMauG); tMauG = setTimeout(veMauG, hinhNho === 1 ? 80 : 900) } }
  function dongG() {
    const g = G(), L = Ve.CHUDE.find(l => l[0] === g.chude); $('gAnhT').textContent = `Ảnh cho ô ${gO + 1}`; $('gDem').textContent = `${DS().length} ảnh`; [...$('gAnh').children].forEach((b, i) => DS()[i] && b.setAttribute('aria-pressed', DS()[i] === anhO(gO)));
    day('gSo', [2, 3, 4, 5, 6, 7, 8, 9].map(n => [n, n]), g.so, v => { gO = 0; doiG({ so: v, bo: Ghep.BO[v][0] }); boG(); veMauG() }); for (const b of $('gBo').children) b.setAttribute('aria-pressed', b._v === g.bo);
    day('gKieu', Ghep.KIEU, g.kieu, v => doiG({ kieu: v }, 1)); const cu = $('gChude').scrollLeft; day('gChude', Ve.CHUDE.map(l => [l[0], l[1]]), g.chude, v => { const M = Ve.CHUDE.find(l => l[0] === v); doiG({ chude: v, mau: 0, tua: M[3][0], ...(g.tay ? {} : { chuc: cauGhep(v) }) }, 1) }); $('gChude').scrollLeft = cu;
    $('gMau').replaceChildren(...L[6].map((m, i) => { const b = nut('', () => doiG({ mau: i }, 1), i === g.mau); b.style.setProperty('--c', g.kieu === 'dam' ? m[4] : m[0]); b.style.setProperty('--c2', m[2]); b.setAttribute('aria-label', `Màu ${i + 1}`); return b }));
    [...$('gFont').children].forEach(b => b.setAttribute('aria-pressed', b._v === (g.font || 'theo'))); day('gTuaC', L[3].map(t => [t, t]), g.tua, v => doiG({ tua: v }, 2)); $('gChuO').hidden = !g.chu; $('gChu').checked = g.chu; $('gLogo').checked = g.logo; for (const [id, v] of [['gTua', g.tua], ['gTen', g.ten], ['gChuc', g.chuc]]) if ($(id).value !== v) $(id).value = v;
    day('gKho', Object.entries(Xuat.KHO).map(([k, v]) => [k, v[0]]), g.kho, v => doiG({ kho: v }, 1)); day('gNgang', [[false, 'Dọc'], [true, 'Ngang']], g.ngang, v => doiG({ ngang: v }, 1)); $('gBan').textContent = g.ban; if (!gSan) { $('gTao').hidden = false; $('gXong').hidden = true }
  }
  function boG() { $('gBo').replaceChildren(...Ghep.BO[G().so].map((v, i) => { const b = nut('', () => doiG({ bo: v })), c = document.createElement('canvas'); [c.width, c.height] = G().ngang ? [156, 104] : [70, 104]; b._v = v; b.setAttribute('aria-label', `Cách xếp ${i + 1}`); b.append(c); return b })); $('gBo').scrollLeft = 0; dongG() }
  const dayG = () => dayAnh('gAnh', anhO(gO)?.id, a => { const g = G(); g.anh[gO] = a.id; delete g.keo[gO]; gO = (gO + 1) % g.so; doiG({}, 2) }, cu => { // ảnh mới vào các ô còn trống hoặc đang dùng lại
    const g = G(), moi = DS().slice(cu), tay = !!Object.keys(g.anh).length; if (!tay && DS().length > g.so) { g.so = kep(DS().length, 2, 9); g.bo = Ghep.BO[g.so][0] } else if (tay) { const thay = new Set(); for (let i = 0; i < g.so && moi.length; i++) { const a = anhO(i); if (thay.has(a.id)) { g.anh[i] = moi.shift().id; delete g.keo[i] } else thay.add(a.id) } } gO = 0; dayG(); doiG({}); boG(); veMauG();
  }, true);
  $('gDatLai').onclick = async () => { if (!await hoi('Đặt lại khung ghép?', 'Cách xếp, chữ và chủ đề trở về mặc định. Ảnh của khách vẫn còn.', [['Đặt lại', 'do', true], ['Giữ nguyên', 'phu', false]])) return; KH().ghep = null; gO = 0; dayG(); doiG({}); boG(); veMauG() };
  for (const [id, k] of [['gTua', 'tua'], ['gTen', 'ten'], ['gChuc', 'chuc']]) $(id).oninput = e => doiG({ [k]: e.target.value, ...(k === 'chuc' ? { tay: !!e.target.value.trim() } : {}) }, 2);
  $('gChu').onchange = e => doiG({ chu: e.target.checked }, 1); $('gLogo').onchange = e => doiG({ logo: e.target.checked }, 1); $('gDoi').onclick = () => doiG({ chuc: cauGhep(G().chude, G().chuc), tay: false }, 2);
  $('gBot').onclick = () => doiG({ ban: Math.max(1, G().ban - 1) }); $('gThem').onclick = () => doiG({ ban: Math.min(50, G().ban + 1) });
  keoTha($('gCv'), ([x, y]) => { if (!gRa) return; const z = $('gCv').width / Ghep.co(gRa)[0], i = Ghep.khuon(gRa).o.findIndex(p => x / z >= p.x && x / z <= p.x + p.w && y / z >= p.y && y / z <= p.y + p.h); if (i >= 0 && (i !== gO || gSan)) { gO = i; dongG(); henGhep() } },
    (dx, dy, t) => { const a = gRa?.anh[gO], l = a?.lech; if (!l) return; const z = $('gCv').width / Ghep.co(gRa)[0], cu = a.keo?.[2] || 1, m = kep(cu * t, 1, 4), p = Ghep.khuon(gRa).o[gO], sx = (l.sx + p.w / 2) * m / cu - p.w / 2, sy = (l.sy + p.h / 2) * m / cu - p.h / 2; a.keo = G().keo[gO] = [sx > .5 ? kep((l.px * m / cu + dx / z) / sx, -1, 1) : 0, sy > .5 ? kep((l.py * m / cu + dy / z) / sy, -1, 1) : 0, m]; if (gSan) doiG({}); gRa.chon = gO; Ghep.ve($('gCv'), gRa) }, di => { if (di) doiG({}, 2) });
  new ResizeObserver(henGhep).observe($('gSan'));
  async function moGhep() { if (!DS().length) return; await App.luuNgay(); if (!KH().ghep) G(); else if (!G().ten) G().ten = App.ten(); gO = 0; gSan = null; dayG(); App.hangPhong($('gFont'), App.F_CHUC, v => doiG({ font: v === 'theo' ? '' : v }, 1), G().font); $('dGhep').showModal(); document.activeElement?.blur(); $('dGhep').querySelector('.than').scrollTop = 0; boG(); await veGhep(); veMauG() }
  $('dGhep').onclose = () => { gVe++; gHinh++; App.batDau(); gSan = null; clearTimeout(tLuu); App.luuKhach(); donHinh() };
  $('gTao').onclick = async () => {
    const g = G(), me = App.batDau(), thoi = () => me !== App.luotNay(), msg = t => $('gMsg').textContent = t; $('gTao').hidden = true; let net = new Map();
    try {
      const nho = await hinhG(); await phongG(); const o0 = oGhep(nho), [W, H] = Ghep.co(o0), O = Ghep.khuon(o0).o, [mw, mh] = Ghep.mm(g.kho, g.ngang); let x = null;
      for (const D of [5400, 3600]) try { // mỗi ảnh chỉ mở đúng cỡ cần cho ô của nó để đỡ tốn bộ nhớ
        const k = D / Math.max(W, H), can = new Map(); O.forEach((p, i) => { const a = anhO(i), im = nho.get(a.id), q = a.st.rot % 2, z = Math.max(p.w / (q ? im.height : im.width), p.h / (q ? im.width : im.height)) * (g.keo[i]?.[2] || 1) * k; can.set(a, Math.max(can.get(a) || 0, Math.max(im.width, im.height) * z)) });
        let j = 0; for (const [a, d] of can) { msg(`Đang làm nét ảnh ${++j}/${can.size}...`); await cho(20); if (thoi()) return; net.set(a.id, Ve.net(await anhSach(a, Math.round(kep(d, 600, 8192))), .6)) }
        msg('Đang dựng khung ghép...'); await cho(20); if (thoi()) return; const o = oGhep(net); x = await Xuat.dung(Math.round(W * k), Math.round(H * k), Math.round(D / Math.max(mw, mh) * 25.4), c => Ghep.ve(c, o), thoi); break;
      } catch (e) { net.forEach(bo); net = new Map(); if (D === 3600) throw e }
      if (!x || thoi()) return; const trang = xep(Array.from({ length: g.ban }, () => ({ x, w: mw, h: mh }))), inF = [await tepPdf(trang, 'photogif-ghep-A4.pdf')], c = ve2d(W * .4, H * .4); Ghep.ve(c, o0); const n = await jpg(c, .85); bo(c); if (thoi()) return;
      gSan = { luu: [tepAnh(x, `photogif-ghep-${tenNgay()}.jpg`)], inF, trang, cho: [{ loai: `Ghép ${g.so} ảnh ${Xuat.KHO[g.kho][0]}`, w: mw, h: mh, x, nho: n, so: g.ban, ten: g.ten.trim() }] }; msg(`Xong: ${trang.trang.length} tờ A4. Ảnh lưu ${x.w} × ${x.h}.`); $('gXong').hidden = false; App.somTram(gSan, $('dGhep')); henGhep();
    } catch { if (!thoi()) { dongG(); msg('Chưa dựng được. Đóng bớt app khác rồi thử lại.') } } finally { net.forEach(bo); if (thoi() && !gSan && $('dGhep').open) $('gTao').hidden = false }
  };

  /* ================= ảnh thẻ ================= */
  const NEN = [['#ffffff', 'Trắng'], ['#3b8fd9', 'Xanh dương'], ['#a9d3f5', 'Xanh nhạt'], ['#e9eaec', 'Xám nhạt'], ['', 'Giữ nền cũ']], GIAY = { A4: [210, 297], '10x15': [101.6, 152.4] };
  const theMoi = () => ({ id: '', nen: '#ffffff', sl: { '3x4': 8, '4x6': 4 }, xem: '3x4', giay: 'A4', chinh: {} }), E = () => KH().the ||= theMoi(), C0 = { dx: 0, dy: 0, z: 1, goc: 0, ng: 0, net: [] };
  const anhE = () => DS().find(a => a.id === E().id) || App.dangMo() || DS()[0], chinh = () => E().chinh[anhE().id] ||= structuredClone(C0);
  let eMat = null, eAnhN = null, eCheDo = 'keo', eSan = null, eVe = 0, eRaf = 0, eT = null, eNetMoi = null;
  const nguoiE = a => { const l = [...(a.mat || [])].sort((m, n) => Math.abs(n[16][0] - n[0][0]) - Math.abs(m[16][0] - m[0][0])); return [l, l[Math.min(chinh().ng, l.length - 1)]] };
  /* phần ảnh quanh người, tính theo tỉ lệ 0..1 */
  function vung(D, W, H) { if (!D) return [0, 0, 1, 1]; const r = D.cao * 1.5, x0 = Math.max(0, D.x - r), y0 = Math.max(0, D.y - r * .9), x1 = Math.min(W, D.x + r), y1 = Math.min(H, D.y + r * 1.1); return [x0 / W, y0 / H, (x1 - x0) / W, (y1 - y0) / H] }
  const catVung = (im, v) => { const x = Math.round(v[0] * im.width), y = Math.round(v[1] * im.height), w = Math.round(v[2] * im.width), h = Math.round(v[3] * im.height), c = ve2d(w, h); c.getContext('2d', { willReadFrequently: true }).drawImage(im, x, y, w, h, 0, 0, w, h); return [c, [x, y, w, h]] };
  function toNet(m, net) { // nét cọ của nhân viên: xóa hoặc lấy lại
    if (!net.length) return m; const a = m.a.slice(), { w, h } = m; for (const [x, y, r, v] of net) { const X = x * w, Y = y * h, R = Math.max(1.5, r * w); for (let j = Math.max(0, Math.floor(Y - R)); j <= Math.min(h - 1, Y + R); j++) for (let i = Math.max(0, Math.floor(X - R)); i <= Math.min(w - 1, X + R); i++) { const d = Math.hypot(i - X, j - Y) / R; if (d < 1) { const t = Math.min(1, (1 - d) * 3), k = j * w + i; a[k] += (v - a[k]) * t } } } return { ...m, a };
  }
  async function nenE() { // tách nền một lần cho mỗi người, đổi màu thì dùng lại
    const a = anhE(), im = await hinhCua(a); if (!a.mat) { $('eMsg').textContent = 'Đang canh khuôn mặt'; await cho(30); await App.timMat(a, im, [416]).catch(() => 0) } const [, mat] = nguoiE(a), D = mat && Ghep.dau(mat, im.width, im.height), c = chinh(), e = E(), v = vung(D, im.width, im.height), khoa = a.id + '|' + c.ng + JSON.stringify(v);
    if (!e.nen) return { a, D, im: im, o: [0, 0, im.width, im.height], W: im.width, H: im.height, v };
    if (eMat?.khoa !== khoa) { $('eMsg').textContent = 'Đang tách nền'; await cho(30); const [g] = catVung(im, v); eMat = { khoa, m: await Nguoi.tach(g) }; bo(g) }
    const k2 = khoa + e.nen + JSON.stringify(c.net); if (eAnhN?.k !== k2) { const [g, o] = catVung(im, v); Nguoi.thay(g, toNet(eMat.m, c.net), e.nen); bo(eAnhN?.g); eAnhN = { k: k2, g, o } } return { a, D, im: eAnhN.g, o: eAnhN.o, W: im.width, H: im.height, v };
  }
  const demThe = () => Object.entries(E().sl).flatMap(([k, n]) => Array.from({ length: Ghep.THE[k] ? n : 0 }, () => ({ x: k, w: Ghep.THE[k][0], h: Ghep.THE[k][1] })));
  async function veE() {
    if (!$('dThe').open || !DS().length) return; const me = ++eVe, e = E(), c = chinh(); let N; try { N = await nenE() } catch { if (me === eVe) $('eMsg').textContent = e.nen ? 'Chưa tách được nền. Chọn "Giữ nền cũ" hoặc thử ảnh khác.' : 'Không mở được ảnh này.'; return } if (me !== eVe || !$('dThe').open) return;
    const [w, h] = Ghep.THE[e.xem], r = $('eSan').getBoundingClientRect(), cv = $('eCv'), to = $('eTo'), T = Ghep.canThe(e.xem, N.D, N.W, N.H, c, N.a.st.rot, !e.nen), giay = GIAY[e.giay]; cv.width = Math.round(w * 18); cv.height = Math.round(h * 18); const toW = Math.min(r.width * .42, (r.height - 16) * giay[0] / giay[1]); canKhung(cv, w, h, r.width - toW - 48, r.height - 16);
    Ghep.veThe(cv, e.xem, T, N.im, N.o, e.nen || '#ffffff'); eT = { T, N };
    const l = demThe(), t = l.length ? xep(l, giay) : null, z = 3; to.width = giay[0] * z; to.height = giay[1] * z; canKhung(to, giay[0], giay[1], toW, r.height - 16); const x = to.getContext('2d'); x.fillStyle = '#fff'; x.fillRect(0, 0, to.width, to.height);
    if (t) { const m = {}; for (const k of new Set(l.map(q => q.x))) { const q = m[k] = ve2d(Ghep.THE[k][0] * 5, Ghep.THE[k][1] * 5); Ghep.veThe(q, k, Ghep.canThe(k, N.D, N.W, N.H, c, N.a.st.rot, !e.nen), N.im, N.o, e.nen || '#ffffff') } for (const q of t.trang[0]) { x.save(); x.translate((q.l + q.w / 2) * z, (q.t + q.h / 2) * z); const [a, b] = q.xoay ? [q.h, q.w] : [q.w, q.h]; if (q.xoay) x.rotate(-Math.PI / 2); x.drawImage(m[q.x], -a * z / 2, -b * z / 2, a * z, b * z); x.strokeStyle = '#bbb'; x.strokeRect(-a * z / 2, -b * z / 2, a * z, b * z); x.restore() } Object.values(m).forEach(bo) }
    if (!eSan && !$('eTao').hidden) $('eMsg').textContent = !t ? 'Chọn số tấm cần in.' : `${l.length} tấm trên ${t.trang.length} tờ ${e.giay === 'A4' ? 'A4' : '10 × 15'}.${N.D ? (N.D.cao / N.W * (N.a.st.rot % 2 && N.a.w < N.a.h !== N.W < N.H ? N.a.h : N.a.w) / (Ghep.THE[e.xem][2] * h / 25.4) < 200 ? ' Mặt trong ảnh hơi nhỏ, in ra sẽ mờ. Nên chụp gần hơn.' : '') : ' Không thấy gương mặt rõ, hãy tự kéo ảnh cho vừa khuôn.'}`;
  }
  const henE = () => { cancelAnimationFrame(eRaf); eRaf = requestAnimationFrame(veE) };
  function doiE(o, c) { Object.assign(E(), o || {}); if (c) Object.assign(chinh(), c); eSan = null; App.batDau(); dongE(); henE(); henLuu() }
  function dongE() {
    const e = E(), c = chinh(), a = anhE(), [l] = nguoiE(a); [...$('eAnh').children].forEach((b, i) => DS()[i] && b.setAttribute('aria-pressed', DS()[i] === a)); $('eNguoi').hidden = l.length < 2; day('eNguoi', l.slice(0, 12).map((_, i) => [i, `Người ${i + 1}`]), Math.min(c.ng, l.length - 1), v => doiE(null, { ...structuredClone(C0), ng: v }));
    day('eNen', NEN, e.nen, v => { if (!v) eCheDo = 'keo'; doiE({ nen: v }) }); [...$('eNen').children].forEach((b, i) => b.style.setProperty('--c', NEN[i][0] || 'linear-gradient(135deg,#7bb274,#c9b08a)')); $('eSuaO').hidden = !e.nen; day('eSua', [['keo', 'Dời ảnh'], ['xoa', 'Xóa phần thừa'], ['lay', 'Lấy phần thiếu']], eCheDo, v => { eCheDo = v; dongE() });
    $('eSuaMo').textContent = { keo: 'Kéo để dời ảnh trong khuôn, chụm hai ngón để phóng.', xoa: 'Tô lên phần nền cũ còn sót để xóa.', lay: 'Tô lên tóc, tai hoặc vai bị mất để lấy lại.' }[eCheDo]; $('eCoO').hidden = eCheDo === 'keo'; $('eLui').disabled = !c.net.length;
    $('eCoAnh').replaceChildren(...Object.entries(Ghep.THE).map(([k, v]) => { const n = e.sl[k] || 0, d = document.createElement('div'), s = document.createElement('div'), so = document.createElement('b'), dat = x => doiE({ sl: { ...e.sl, [k]: kep(x, 0, 200) }, xem: k }); d.className = 'dong'; d.setAttribute('aria-current', k === e.xem); s.className = 'buocSo'; so.textContent = n; const bot = nut('−', () => dat(n - 1)), them = nut('+', () => dat(n + 1)); bot.setAttribute('aria-label', `Bớt một tấm ${v[3]}`); them.setAttribute('aria-label', `Thêm một tấm ${v[3]}`); s.append(bot, so, them); d.append(nut(v[3], () => doiE({ xem: k })), s); return d }));
    $('eKin').textContent = `Thêm ảnh ${Ghep.THE[e.xem][3]} cho kín tờ`; day('eGiay', [['A4', 'A4'], ['10x15', 'Giấy ảnh 10 × 15']], e.giay, v => doiE({ giay: v })); for (const [id, v] of [['eZ', c.z], ['eGoc', c.goc]]) if (+$(id).value !== v) $(id).value = v; if (!eSan) { $('eTao').hidden = false; $('eXong').hidden = true }
  }
  const dayE = () => dayAnh('eAnh', anhE()?.id, a => { E().id = a.id; doiE() }, cu => { E().id = DS()[cu].id; dayE(); doiE() }, false);
  $('eKin').onclick = () => { // thêm tới khi vừa đầy tờ cuối
    const e = E(), giay = GIAY[e.giay], [w, h] = Ghep.THE[e.xem], l = demThe(), so = n => xep([...l, ...Array.from({ length: n }, () => ({ x: e.xem, w, h }))], giay)?.trang.length || 0, to = Math.max(1, so(0)); let a = 0, b = 1; while (so(b) <= to && b < 200) { a = b; b *= 2 } while (b - a > 1) { const m = a + b >> 1; so(m) <= to ? a = m : b = m } if (!a) return bao('Tờ này đã kín'); doiE({ sl: { ...e.sl, [e.xem]: (e.sl[e.xem] || 0) + a } });
  };
  $('eZ').oninput = e => doiE(null, { z: +e.target.value }); $('eGoc').oninput = e => doiE(null, { goc: +e.target.value }); $('eLui').onclick = () => { const n = chinh().net, v = n.at(-1)?.[4]; doiE(null, { net: n.filter(x => x[4] !== v) }) };
  $('eDatLai').onclick = async () => { if (!await hoi('Đặt lại ảnh thẻ?', 'Màu nền, số tấm và phần chỉnh tay trở về mặc định.', [['Đặt lại', 'do', true], ['Giữ nguyên', 'phu', false]])) return; const id = E().id; KH().the = { ...theMoi(), id }; eCheDo = 'keo'; doiE() };
  const toCo = p => { if (!eT) return; const { T, N } = eT, cv = $('eCv'), z = cv.width / Ghep.THE[E().xem][0], x = p[0] / z - T.X, y = p[1] / z - T.Y, c = Math.cos(-T.a), s = Math.sin(-T.a), X = (x * c - y * s) / T.k + T.x, Y = (x * s + y * c) / T.k + T.y, [ox, oy, ow, oh] = N.o, R = +$('eCo').value / 2 * cv.width / cv.getBoundingClientRect().width / z / T.k; chinh().net.push([(X - ox) / ow, (Y - oy) / oh, R / ow, eCheDo === 'lay' ? 1 : 0, eNetMoi]); doiE() };
  keoTha($('eCv'), p => { if (eCheDo !== 'keo') { eNetMoi = (chinh().net.at(-1)?.[4] || 0) + 1; toCo(p) } }, (dx, dy, t, p) => { const c = chinh(), cv = $('eCv'); if (t !== 1) return doiE(null, { z: kep(c.z * t, .75, 1.6) }); if (eCheDo !== 'keo') return toCo(p); doiE(null, { dx: kep(c.dx + dx / cv.width, -.6, .6), dy: kep(c.dy + dy / cv.height, -.6, .6) }) }, () => 0);
  new ResizeObserver(henE).observe($('eSan'));
  async function moThe() { if (!DS().length) return; await App.luuNgay(); if (!E().id) E().id = App.dangMo()?.id || ''; eSan = null; eCheDo = 'keo'; dayE(); $('dThe').showModal(); document.activeElement?.blur(); $('dThe').querySelector('.than').scrollTop = 0; dongE(); await veE(); if ($('dThe').open) dongE() }
  $('dThe').onclose = () => { eVe++; App.batDau(); eSan = eMat = eT = null; bo(eAnhN?.g); eAnhN = null; clearTimeout(tLuu); App.luuKhach(); donHinh() };
  $('eTao').onclick = async () => {
    const e = E(), c = chinh(), me = App.batDau(), thoi = () => me !== App.luotNay(), msg = t => $('eMsg').textContent = t, l = demThe(); if (!l.length) return msg('Chọn số tấm cần in.'); $('eTao').hidden = true; let g = null;
    try {
      msg('Đang làm nét ảnh...'); const N = await nenE(); await cho(20); if (thoi()) return; const im = Ve.net(await anhSach(N.a, 5000), .6); let o; [g, o] = e.nen ? catVung(im, N.v) : [im, [0, 0, im.width, im.height]]; const W = im.width, H = im.height; if (e.nen) { bo(im); Nguoi.thay(g, toNet(eMat.m, c.net), e.nen) }
      const D = N.D && Ghep.dau(nguoiE(N.a)[1], W, H), r = {}, n = {}; for (const k of new Set(l.map(q => q.x))) { msg(`Đang dựng ảnh ${Ghep.THE[k][3]}...`); await cho(20); if (thoi()) return; const [w, h] = Ghep.THE[k], T = Ghep.canThe(k, D, W, H, c, N.a.st.rot, !e.nen), v = q => Ghep.veThe(q, k, T, g, o, e.nen || '#ffffff'); r[k] = await Xuat.dung(Math.round(w / 25.4 * 800), Math.round(h / 25.4 * 800), 800, v, thoi); if (!r[k] || thoi()) return; const t = ve2d(w * 6, h * 6); v(t); n[k] = await jpg(t, .88); bo(t) }
      const trang = xep(l.map(q => ({ ...q, x: r[q.x] })), GIAY[e.giay]), a4 = e.giay === 'A4'; const inF = [await tepPdf(trang, `anh-the-${a4 ? 'A4' : '10x15'}.pdf`)]; if (thoi()) return;
      eSan = { luu: Object.entries(r).map(([k, x]) => tepAnh(x, `anh-the-${k}.jpg`)), inF, trang, giay: a4 ? 'A4' : '10 × 15', cho: Object.entries(r).map(([k, x]) => ({ loai: `Ảnh thẻ ${Ghep.THE[k][3]}`, w: Ghep.THE[k][0], h: Ghep.THE[k][1], x, nho: n[k], so: e.sl[k] })) };
      msg(`Xong: ${trang.trang.length} tờ ${eSan.giay}. In xong nên đo thử một tấm.`); $('eXong').hidden = false; App.somTram(eSan, $('dThe'));
    } catch { if (!thoi()) { dongE(); msg('Chưa dựng được. Đóng bớt app khác rồi thử lại.') } } finally { bo(g); if (thoi() && !eSan && $('dThe').open) $('eTao').hidden = false }
  };
  for (const [p, san] of [['g', () => gSan], ['e', () => eSan]]) {
    const msg = t => $(p + 'Msg').textContent = t; $(p + 'Luu').onclick = () => App.gui(san(), 'luu', msg, 'Chọn "Lưu hình ảnh" để lưu vào Ảnh, hoặc gửi thẳng qua Zalo.'); $(p + 'In').onclick = () => App.gui(san(), 'inF', msg, `Trong bảng Chia sẻ, kéo xuống và chọn "In", khổ ${san()?.giay || 'A4'}.`);
    $(p + 'Cho').onclick = () => App.vaoCho(san()?.cho, $(p + 'Cho'), msg);
  }

  /* ================= hàng chờ in ================= */
  let H = [], hSan = null, hLuot = 0, hTat = new Set(), hXep = null, tH = 0; const hNho = new Map();
  const soCho = () => H.reduce((s, x) => s + x.so, 0), dsXep = () => H.flatMap(x => Array.from({ length: x.so }, () => ({ x, w: x.w, h: x.h }))), tomTat = () => { const t = H.length ? xep(dsXep()) : null; return t ? `${soCho()} tấm đang chờ, in trên ${t.trang.length} tờ A4.` : '' };
  const urlH = x => { if (!hNho.has(x.id)) hNho.set(x.id, URL.createObjectURL(new Blob([x.nho], { type: 'image/jpeg' }))); return hNho.get(x.id) };
  async function themCho(l) { for (const q of l) { const x = { id: Kho.id(), khach: KH().id, ten: KH().ten || q.ten || KH().sdt || App.ten() || 'Khách', loai: q.loai, w: q.w, h: q.h, pw: q.x.w, ph: q.x.h, nho: q.nho, so: q.so, tao: Date.now() + H.length }; await Kho.themCho(x, await q.x.b.arrayBuffer()); H.push(x) } Kho.ben(); demH() }
  function demH() { const n = soCho(); $('choBia').hidden = !n; $('choBia').querySelector('span').textContent = `Hàng chờ in · ${n} tấm`; $('choDem').textContent = n ? `${n} tấm đang chờ` : 'Gom nhiều khách' }
  App.vaoCho = async (l, b, msg) => { if (!l?.length) return; b.disabled = true; try { await themCho(l); msg(`Đã để vào hàng chờ. ${tomTat()}`) } catch { msg('Chưa lưu được. Kiểm tra dung lượng trống của điện thoại.') } b.disabled = false };
  App.veCho = async () => { try { H = await Kho.dsCho() } catch { H = [] } demH() }; App.demCho = id => H.filter(x => x.khach === id).length;
  function veH() {
    $('cTrong').hidden = H.length > 0; $('cNoi').hidden = !H.length; $('cIn').parentElement.hidden = !H.length; demH(); if (!H.length) { hSan = null; $('cMsg').textContent = ''; return }
    const t = hXep = xep(dsXep()), cu = $('cTo').scrollLeft; $('cTo').replaceChildren(...t.trang.map((tr, i) => { const b = nut('', () => { hTat.has(i) ? hTat.delete(i) : hTat.add(i); veH() }, !hTat.has(i)), d = document.createElement('span'); d.className = 'to4'; d.append(...tr.map(q => Xuat.oAnh(q, urlH(q.x), t.giay))); b.append(d, `Tờ ${i + 1} · ${hTat.has(i) ? 'chưa in' : tr.length + ' tấm'}`); return b })); $('cTo').scrollLeft = cu;
    let con = 0; const [w, h] = Ghep.mm('10x15'); while (con < 3 && xep([...dsXep(), ...Array.from({ length: con + 1 }, () => ({ x: 0, w, h }))]).trang.length === t.trang.length) con++;
    $('cGoiY').textContent = (con ? `Còn chỗ cho ${con} ảnh 10 × 15 nữa. ` : 'Các tờ đã gần kín. ') + (t.trang.length > 1 ? 'Bấm vào một tờ để bỏ qua, chưa in lần này.' : '');
    $('cDs').replaceChildren(...H.map(x => { const li = document.createElement('li'), im = new Image(), d = document.createElement('div'), s = document.createElement('strong'), p = document.createElement('span'), k = document.createElement('div'), so = document.createElement('b'); im.alt = ''; im.src = urlH(x); s.textContent = x.ten; p.textContent = x.loai; d.append(s, p); k.className = 'buocSo'; so.textContent = x.so; const bot = nut('−', () => datH(x, x.so - 1)), them = nut('+', () => datH(x, x.so + 1)); bot.setAttribute('aria-label', `Bớt một tấm của ${x.ten}`); them.setAttribute('aria-label', `Thêm một tấm của ${x.ten}`); k.append(bot, so, them); li.append(im, d, k); return li })); chuanH();
  }
  async function boH(x) { await Kho.xoaCho(x.id); H = H.filter(y => y !== x); if (hNho.has(x.id)) { URL.revokeObjectURL(hNho.get(x.id)); hNho.delete(x.id) } }
  async function datH(x, n) { if (n < 1) { if (!await hoi('Bỏ khỏi hàng chờ?', `${x.loai} của ${x.ten} sẽ không được in.`, [['Bỏ khỏi hàng chờ', 'do', true], ['Giữ lại', 'phu', false]])) return; await boH(x) } else { x.so = Math.min(99, n); await Kho.luuCho(x) } hTat.clear(); veH() }
  /* dựng sẵn file để bấm In là mở ngay bảng Chia sẻ */
  function chuanH() {
    const me = ++hLuot; hSan = null; $('cIn').disabled = true; const chon = hXep.trang.filter((_, i) => !hTat.has(i)); if (!chon.length) { $('cMsg').textContent = 'Chọn ít nhất một tờ.'; return } $('cMsg').textContent = 'Đang chuẩn bị bản in'; clearTimeout(tH);
    tH = setTimeout(async () => { try { const m = new Map(); for (const x of new Set(chon.flat().map(q => q.x))) { const b = await Kho.goc(x.id); if (me !== hLuot) return; if (!b) throw Error('mat'); m.set(x, { b, w: x.pw, h: x.ph }) } const trang = { ...hXep, trang: chon.map(t => t.map(q => ({ ...q, x: m.get(q.x) }))) }, f = await tepPdf(trang, 'photogif-hang-cho-A4.pdf'); if (me !== hLuot) return; hSan = { inF: [f], trang, in: chon.flat().map(q => q.x) }; $('cIn').disabled = false; App.somTram(hSan, $('dCho')); $('cMsg').textContent = `Sẵn sàng: ${chon.length} tờ A4, ${chon.flat().length} tấm.` } catch { if (me === hLuot) $('cMsg').textContent = 'Chưa dựng được bản in. Đóng bớt app khác rồi mở lại.' } }, 250);
  }
  $('cIn').onclick = async () => { const s = hSan, kq = s && await App.gui(s, 'inF', t => $('cMsg').textContent = t, 'Trong bảng Chia sẻ, kéo xuống và chọn "In", khổ A4.'); if (!s || !kq) return; if (kq !== 'tram' && !await hoi('Máy in đã in xong chưa?', 'Nếu bản in đẹp, app bỏ các ảnh này khỏi hàng chờ. Nếu kẹt giấy hoặc hết mực, giữ lại để in lần nữa.', [['Đã in xong', 'chinh', true], ['Chưa, giữ lại', 'phu', false]])) return; const n = new Map(); s.in.forEach(x => n.set(x, (n.get(x) || 0) + 1)); for (const [x, k] of n) if (x.so > k) { x.so -= k; await Kho.luuCho(x) } else await boH(x); hTat.clear(); veH(); bao(kq === 'tram' ? 'Đã gửi tới laptop và bỏ khỏi hàng chờ' : 'Đã bỏ khỏi hàng chờ') };
  $('cXoaHet').onclick = async () => { if (!await hoi('Xóa cả hàng chờ?', `${soCho()} tấm đang chờ sẽ không được in.`, [['Xóa cả hàng chờ', 'do', true], ['Giữ lại', 'phu', false]])) return; for (const x of [...H]) await boH(x); veH() };
  async function moCho() { await App.veCho(); hTat.clear(); $('dCho').showModal(); document.activeElement?.blur(); veH() }
  $('dCho').onclose = () => { hLuot++; clearTimeout(tH); hSan = null; for (const u of hNho.values()) URL.revokeObjectURL(u); hNho.clear() };
  /* từ hộp "In và lưu": dựng đúng khổ, 600 điểm mỗi inch */
  $('xCho').onclick = async () => {
    const l = App.banXuat(); if (!l.length) return App.xMsg('Chọn ít nhất một ảnh.'); const me = App.batDau(), thoi = () => me !== App.luotNay(), kho = chung.kho; $('xCho').disabled = $('xIn').disabled = $('xLuu').disabled = true;
    try { const r = []; for (const [i, [a, n]] of l.entries()) { App.xMsg(`Đang dựng ảnh ${i + 1}/${l.length}...`); await cho(20); if (thoi()) return; const x = await App.anhNet(a, Math.round(Xuat.KHO[kho][4] / 25.4 * 600), thoi); if (!x || thoi()) return; const [w, h] = Ghep.mm(kho, a.st.ngang); r.push({ loai: `Ảnh ${Xuat.KHO[kho][0]}`, w, h, x, nho: a.nho, so: n }) } await themCho(r); $('dXuat').close(); bao(`Đã để vào hàng chờ. ${tomTat()}`) } catch { if (!thoi()) { App.dungLai(); bao('Chưa để vào hàng chờ được. Kiểm tra dung lượng trống.') } } finally { $('xCho').disabled = false }
  };

  /* ================= lối vào ================= */
  const MO = { ghep: moGhep, the: moThe, lich: App.moLich, thiep: App.moThiep, cho: moCho }; for (const b of document.querySelectorAll('[data-mo]')) if (MO[b.dataset.mo]) b.onclick = () => MO[b.dataset.mo](); $('choBia').onclick = moCho;
  for (const [id, mo] of [['tepGhep', moGhep], ['tepThe', moThe]]) $(id).onchange = async e => { const l = [...e.target.files]; e.target.value = ''; if (!l.length) return; await App.nhan(l); if (DS().length) mo() };
  const veBu = () => { $('bu').textContent = chung.bu + '%' }; $('buBot').onclick = () => { chung.bu = Math.max(95, chung.bu - 1); App.nhoCai(); veBu() }; $('buThem').onclick = () => { chung.bu = Math.min(106, chung.bu + 1); App.nhoCai(); veBu() }; veBu(); App.veCho();
}
