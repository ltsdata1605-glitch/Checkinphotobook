/* Màn hình làm tranh thư pháp và liễn Tết. Nét vẽ ở tranh.js */
{
  const { $, cho, hoi, jpg, bo, ve2d, F_CHUC, phongCua, chuP } = App, mm1 = v => (v / 10).toLocaleString('vi-VN', { maximumFractionDigits: 1 });
  const nut = (t, f, bat) => { const b = document.createElement('button'); b.type = 'button'; b.textContent = t; if (bat !== undefined) b.setAttribute('aria-pressed', !!bat); b.onclick = f; return b };
  const day = (id, l, nay, dat) => { const g = $(id), x = g.scrollLeft; g.replaceChildren(...l.map(([v, t]) => nut(t, () => dat(v), v === nay))); g.scrollLeft = x };
  const m0 = Tranh.MAU[0], GOC = {
    tranh: () => ({ mau: m0.id, chu: m0.chu, cau: m0.cau, tay: false, lac: 'Xuân Đinh Mùi 2027', dau: 'Phúc', font: '', logo: true, kho: 'A4', so: 1 }),
    lien: () => ({ mau: 'thoi-dokim', chu: 'Phúc', doi: Tranh.CAU_DOI[0], cau: 'Xuân Đinh Mùi 2027', font: '', logo: true, lo: true, kho: '1', so: 1 }),
  };
  let D = 'tranh', xem = 'treo', pSan = null, luot = 0, luotVe = 0, raf = 0, tGhi = 0, tHen = 0; const nho = {}; for (const k of ['tranh', 'lien']) { nho[k] = GOC[k](); try { const x = JSON.parse(localStorage.getItem('anhxuan-' + k)); if (x && (k === 'tranh' ? Tranh.MAU : Tranh.LIEN).some(m => m.id === x.mau)) nho[k] = { ...nho[k], ...x } } catch { } }
  const P = () => nho[D], mauP = () => (D === 'tranh' ? Tranh.MAU : Tranh.LIEN).find(m => m.id === P().mau), laDoi = () => D === 'lien' && mauP().hinh === 'doi';
  const oP = (m = mauP()) => { const p = P(), font = p.font && F_CHUC.some(f => f[0] === p.font) ? phongCua(F_CHUC, p.font) : null; return D === 'tranh' ? { mau: m.id, chu: p.tay ? p.chu : m.chu, cau: p.tay ? p.cau : m.cau, lac: p.lac, dau: p.dau, font, logo: p.logo } : { mau: m.id, chu: m.hinh === 'doi' ? p.doi : p.chu, cau: p.cau, font, logo: p.logo, lo: p.lo } };
  const phongP = () => { const f = P().font && phongCua(F_CHUC, P().font), l = new Set([...Object.keys(Tranh.GIONG).map(g => Tranh.canPhong(g)), '400 40px "TP Thien An"', ...(f ? [`${f.w} 40px "${f.n}"`] : [])]); return Promise.all([...l].map(x => document.fonts.load(x, 'Phúc Lộc ợửữấ' + P().chu + (P().cau || '') + (P().doi || '')).catch(() => 0))) };

  /* ---- khổ in ---- */
  const TO = [200, 287], KHO_TR = { A4: ['A4 · 1 tờ', 1, 0], A5: ['A5 · 2 tranh/tờ', 2, 0], A6: ['A6 · 4 tranh/tờ', 4, 0], A3: ['A3 · ghép 2 tờ', 0, [1, 2, 283, 400]], A2: ['A2 · ghép 4 tờ', 0, [2, 2, 400, 566]] };
  function lon() { // liễn khổ lớn: [cột, hàng, rộng mm, cao mm]
    const [W, H] = Tranh.coLien(oP()), r = H / W, c = r > 2 ? 1 : 2, h = r < .5 ? 1 : 2; let tot = 0; for (const [a, b] of [TO, [TO[1], TO[0]]]) tot = Math.max(tot, Math.min(a * c / W, b * h / H)); return [c, h, W * tot, H * tot];
  }
  const nhieu = n => { const [W, H] = Tranh.coLien(oP()), o = Xuat.xepA4([{ w: W, h: H }], n).trang[0][0]; return o.xoay ? [o.h, o.w] : [o.w, o.h] };
  const khoL = () => { const cm = ([w, h]) => `${mm1(w)} × ${mm1(h)} cm`, L = lon(), doi = laDoi(); return [...(doi ? [['2', `${cm(nhieu(2))} · 1 cặp/tờ`], ['4', `${cm(nhieu(4))} · 2 cặp/tờ`]] : [['1', `${cm(nhieu(1))} · 1/tờ`], ['2', `${cm(nhieu(2))} · 2/tờ`], ['4', `${cm(nhieu(4))} · 4/tờ`]]), ['to', `${cm([L[2], L[3]])} · ghép ${L[0] * L[1]} tờ`]] };
  const cach = () => { const p = P(); if (D === 'tranh') { const [, n, g] = KHO_TR[p.kho]; return { n, g } } return p.kho === 'to' ? { n: 0, g: lon() } : { n: +p.kho } };
  const soTo = () => { const { n, g } = cach(), s = P().so * (laDoi() ? 2 : 1); return g ? g[0] * g[1] * s : Math.ceil(s / n) };

  /* ---- xem trước ---- */
  async function veP() {
    if (!$('dTranh').open) return; const me = ++luotVe; await phongP(); if (me !== luotVe) return; const o = oP(), treo = xem === 'treo', [W, H] = treo ? [1000, 1240] : D === 'tranh' ? Tranh.co() : Tranh.coLien(o), r = $('pSan').getBoundingClientRect(), c = $('pCv'), k = Math.min((r.width - 24) / W, (r.height - 16) / H), z = 1240 / Math.max(W, H);
    c.width = Math.round(W * z); c.height = Math.round(H * z); treo ? (D === 'tranh' ? Tranh.veTuong : Tranh.veTreo)(c, o) : D === 'tranh' ? Tranh.ve(c, o) : Tranh.veLien(c, o); c.style.width = W * k + 'px'; c.style.height = H * k + 'px';
  }
  const henP = () => { cancelAnimationFrame(raf); raf = requestAnimationFrame(veP) };
  const coHinh = m => D === 'tranh' ? [212, 300] : [240, 298], veHinh = (c, m) => D === 'tranh' ? Tranh.ve(c, oP(m)) : Tranh.veTreo(c, oP(m));
  let nhomP = ''; const dsNhom = () => D === 'tranh' ? Tranh.NHOM : Object.entries(Tranh.HINH).map(([k, v]) => [k, v[0]]);
  function dayMau(cuon) { const l = (D === 'tranh' ? Tranh.MAU : Tranh.LIEN).filter(m => m.nhom === nhomP); $('pMau').replaceChildren(...l.map(m => KhoMau.the(m, coHinh(m), m.id === P().mau, () => chon(m)))); if (cuon) $('pMau').scrollLeft = 0; phongP().then(() => $('dTranh').open && KhoMau.dan($('pMau'), veHinh)) }
  function chon(m) { const p = P(); p.mau = m.id; if (D === 'tranh' && !p.tay) { p.chu = m.chu; p.cau = m.cau } if (m.nhom !== nhomP) { nhomP = m.nhom; dayMau(1) } doiP() }
  function doiP(o, hinh) { Object.assign(P(), o || {}); pSan = null; luot++; dongP(); henP(); clearTimeout(tGhi); tGhi = setTimeout(() => { try { localStorage.setItem('anhxuan-' + D, JSON.stringify(P())) } catch { } }, 400); if (hinh) { clearTimeout(tHen); tHen = setTimeout(dayMau, 700) } }
  /* ---- câu nhỏ hợp với chữ lớn: có sẵn ngay trong máy, Claude viết thêm khi có mạng ---- */
  const khoa = t => t.normalize('NFC').trim().replace(/\s+/g, ' ').toLowerCase(), nhoCau = new Map(); let chuNay = null, cdP = CAU_TRANH[0].id, luotC = 0, tC = 0, hinhCau = '';
  const cdCua = t => { const k = khoa(t); return k && (CAU_TRANH.find(c => c.chu.some(x => khoa(x) === k)) || CAU_TRANH.find(c => c.chu.some(x => ` ${k} `.includes(` ${khoa(x)} `)))) };
  const cauSan = t => { const k = khoa(t), rieng = Tranh.MAU.filter(m => khoa(m.chu) === k).map(m => m.cau).filter(x => x && x.length <= 60 && !x.includes('\n')), l = (rieng.length ? rieng : cdCua(t)?.cau || []).filter(x => x !== P().cau); return l.length ? l[Math.random() * l.length | 0] : '' };
  function dongCauP() {
    if (D !== 'tranh') return; const p = P(), k = khoa(p.chu); if (k !== chuNay) { chuNay = k; luotC++; $('pCauMoi').disabled = false; $('pCauMsg').textContent = ''; cdP = cdCua(p.chu)?.id || cdP }
    const moi = nhoCau.get(k) || [], h = JSON.stringify([k, cdP, moi]), co = App.coClaude(); $('pCauMoi').hidden = !co;
    const cau = t => { const b = nut(t, () => doiP({ cau: t, tay: true, cauTay: false }, 1)); b._v = t; return b };
    if (h !== hinhCau) { hinhCau = h; $('pCauC').replaceChildren(...moi.map(cau)); $('pCauDs').replaceChildren(...CAU_TRANH.find(c => c.id === cdP).cau.map(cau)); $('pCauDs').scrollTop = 0; day('pCd', CAU_TRANH.map(c => [c.id, c.ten]), cdP, v => { cdP = v; dongCauP() }); const n = $('pCd').querySelector('[aria-pressed=true]'); if (n && $('dTranh').open) $('pCd').scrollLeft = n.offsetLeft - ($('pCd').clientWidth - n.offsetWidth) / 2 }
    for (const b of [...$('pCauC').children, ...$('pCauDs').children]) b.setAttribute('aria-pressed', b._v === p.cau);
  }
  async function claudeCau(them) { // them: bấm viết câu khác. Không thì chỉ thay câu máy vừa chọn, không đụng câu tự gõ
    const p = P(), t = p.chu.trim(), k = khoa(t); if (!t || D !== 'tranh' || !App.coClaude()) return; const cu = nhoCau.get(k), truoc = p.cau, dat = l => { if ((them || !p.cauTay) && p.cau === truoc && !$('pTao').hidden) doiP({ cau: l[0], tay: true, cauTay: false }, 1); else dongCauP() };
    if (cu && !them) return dat(cu); const me = ++luotC; $('pCauMsg').textContent = `Claude đang viết câu cho chữ "${t.replace(/\n/g, ' ')}"...`; $('pCauMoi').disabled = true; let loi = '';
    try { const r = await App.hoiCau(t, [...new Set([...(cu || []), truoc])].filter(Boolean)), l = [...new Set((Array.isArray(r.cau) ? r.cau : []).filter(x => typeof x === 'string').map(x => x.trim().replace(/\s+/g, ' ')).filter(x => x && x.length <= 120))].slice(0, 5); if (!l.length) throw Error('rong'); nhoCau.set(k, l); if (me !== luotC || D !== 'tranh' || !$('dTranh').open) return; $('pCauMsg').textContent = ''; dat(l) }
    catch (e) { loi = e.ma === 401 ? App.loiClaude(401) : 'Claude chưa viết được. Chọn câu có sẵn ở dưới, hoặc bấm viết lại.' } finally { if (me === luotC) { $('pCauMoi').disabled = false; $('pCauMsg').textContent = loi } }
  }
  function doiChu(chu, cho = 0) { // chữ lớn vừa đổi: câu nhỏ đổi theo
    clearTimeout(tC); doiP({ chu, tay: true }, 1); const lam = () => { if (D !== 'tranh' || P().chu !== chu) return; if (!P().cauTay) doiP({ cau: cauSan(chu) }, 1); claudeCau() }; cho ? tC = setTimeout(lam, cho) : lam();
  }
  $('pCauMoi').onclick = () => claudeCau(true);
  function dongP() {
    const p = P(), tr = D === 'tranh', doi = laDoi(); $('pTen').textContent = tr ? 'Tranh thư pháp' : 'Liễn Tết thư pháp'; $('pNhomT').textContent = tr ? 'Loại tranh' : 'Hình dáng'; $('pChuT').textContent = doi ? 'Hai vế câu đối, mỗi dòng một vế' : 'Chữ lớn'; $('pCauT').textContent = tr ? 'Câu nhỏ' : 'Dòng nhỏ';
    day('pXem', [['treo', tr ? 'Treo trên tường' : 'Khi treo lên'], ['in', 'Bản in']], xem, v => { xem = v; dongP(); henP() }); day('pNhom', dsNhom(), nhomP, v => { nhomP = v; if (!tr) { const c = p.mau.split('-')[1], cu = laDoi(); p.mau = v + '-' + c; if (cu !== laDoi() && laDoi() && p.kho === '1') p.kho = '2'; doiP() } else dongP(); dayMau(1) });
    for (const b of $('pMau').children) b.setAttribute('aria-pressed', b._v === p.mau); $('pTatCa').textContent = `Xem tất cả ${(tr ? Tranh.MAU : Tranh.LIEN).length} mẫu`;
    const G = doi ? Tranh.CAU_DOI.map(t => [t, t.split('\n')[0]]) : (tr ? Tranh.CHU_TRANH : Tranh.CHU_LIEN).map(t => [t, t]); day('pGoi', G, doi ? p.doi : p.chu, v => tr ? doiChu(v) : doiP(doi ? { doi: v } : { chu: v, tay: true }, 1));
    for (const [id, v] of [['pChu', doi ? p.doi : p.chu], ['pCau', p.cau], ['pLac', p.lac ?? ''], ['pDau', p.dau ?? '']]) if ($(id).value !== v) $(id).value = v; $('pCauO').hidden = doi; $('pCauG').hidden = !tr; dongCauP(); $('pLacO').hidden = !tr; $('pLoO').hidden = tr; $('pLogo').checked = p.logo; $('pLo').checked = !!p.lo;
    [...$('pFont').children].forEach(b => b.setAttribute('aria-pressed', b._v === p.font)); const K = tr ? Object.entries(KHO_TR).map(([k, v]) => [k, v[0]]) : khoL(); if (!K.some(k => k[0] === p.kho)) p.kho = K[0][0]; day('pKho', K, p.kho, v => doiP({ kho: v })); $('pSo').textContent = p.so;
    if (!pSan) { const { g } = cach(); $('pMsg').textContent = `${p.so} ${tr ? 'bức' : doi ? 'cặp' : 'tấm'}, in trên ${soTo()} tờ A4${g ? ', cắt mép rồi dán ghép' : ''}.`; $('pTao').hidden = false; $('pXong').hidden = true }
  }
  function dayPhong() { $('pFont').replaceChildren(...[['', 700, 'Theo mẫu'], ...F_CHUC.slice(1)].map((f, i) => { const b = nut(i ? chuP(f, 'Chúc Xuân') : f[2], () => doiP({ font: f[0] }, 1)); b._v = f[0]; if (i) { b.style.fontFamily = `"${f[0]}","Charm",cursive`; b.style.fontWeight = f[1]; b.setAttribute('aria-label', f[2] || f[0]) } return b })) }
  $('pChu').oninput = e => D === 'tranh' ? doiChu(e.target.value, 1000) : doiP(laDoi() ? { doi: e.target.value } : { chu: e.target.value, tay: true }, 1); $('pCau').oninput = e => doiP({ cau: e.target.value, tay: true, cauTay: true }, 1); $('pLac').oninput = e => doiP({ lac: e.target.value }, 1); $('pDau').oninput = e => doiP({ dau: e.target.value }, 1);
  $('pLogo').onchange = e => doiP({ logo: e.target.checked }, 1); $('pLo').onchange = e => doiP({ lo: e.target.checked }); $('pBot').onclick = () => doiP({ so: Math.max(1, P().so - 1) }); $('pThem').onclick = () => doiP({ so: Math.min(50, P().so + 1) });
  $('pTatCa').onclick = async () => { await phongP(); const tr = D === 'tranh'; KhoMau.mo({ ten: tr ? 'Mẫu tranh thư pháp' : 'Mẫu liễn Tết', nhom: dsNhom(), mau: tr ? Tranh.MAU : Tranh.LIEN, co: coHinh, ve: veHinh, chon: P().mau, nhomNay: '', dat: chon }) };
  $('pDatLai').onclick = async () => { if (!await hoi('Làm lại từ đầu?', 'Chữ, mẫu và khổ in trở về mặc định.', [['Làm lại', 'do', true], ['Giữ nguyên', 'phu', false]])) return; nho[D] = GOC[D](); nhomP = mauP().nhom; dayMau(1); doiP() };
  new ResizeObserver(henP).observe($('pSan'));
  function mo(k) { D = k; pSan = null; nhomP = mauP().nhom; dayPhong(); $('dTranh').showModal(); document.activeElement?.blur(); dongP(); veP(); dayMau(1); for (const id of ['pNhom', 'pMau']) $(id).querySelector('[aria-pressed=true]')?.scrollIntoView({ block: 'nearest', inline: 'center' }); $('dTranh').querySelector('.than').scrollTop = 0;
    const p = P(); if (k === 'tranh' && p.tay && p.cauTay === undefined && Tranh.MAU.some(m => m.cau === p.cau) && !Tranh.MAU.some(m => m.cau === p.cau && khoa(m.chu) === khoa(p.chu))) doiChu(p.chu) } // bản cũ để sót câu của chữ khác
  $('dTranh').onclose = () => { clearTimeout(tC); luotC++; luot++; luotVe++; pSan = null; KhoMau.thoi($('pMau')); $('pMau').replaceChildren(); Tranh.donNen() };

  /* ---- bản in ---- */
  $('pTao').onclick = async () => {
    const p = P(), me = ++luot, thoi = () => me !== luot, tr = D === 'tranh', msg = t => $('pMsg').textContent = t, { n, g } = cach(), o = oP(), [W, H] = tr ? Tranh.co() : Tranh.coLien(o), ve = (c, q) => tr ? Tranh.ve(c, q) : Tranh.veLien(c, q), bo2 = laDoi() ? [0, 1] : [0], ten = tr ? 'tranh-thu-phap' : 'lien-tet'; $('pTao').hidden = true;
    try {
      await phongP(); const luu = [], x = []; let trang;
      const dung = async (w, h, q) => { const r = Xuat.K8 / 297, [a, b] = [Math.round(w * r / 2) * 2, Math.round(h * r / 2) * 2], y = await Xuat.dung(a, b, Math.round(r * 25.4), c => ve(c, q), thoi); await cho(0); return y };
      if (g) { // ghép nhiều tờ: mỗi tờ một mảnh
        const [c, h, gw, gh] = g, w0 = W / c, h0 = H / h; for (const v of bo2) for (let i = 0; i < c * h; i++) { msg(`Đang dựng tờ ${x.length + 1}/${bo2.length * c * h}...`); await cho(20); if (thoi()) return; const y = await dung(gw / c, gh / h, { ...o, ve: v, cat: [i % c * w0, (i / c | 0) * h0, w0] }); if (!y || thoi()) return; x.push(y) }
        const w = gw / c, h1 = gh / h, xoay = w > h1; trang = { giay: [210, 297], vien: true, trang: Array(p.so).fill(x).flat().map(y => { const [a, b] = xoay ? [h1, w] : [w, h1]; return [{ x: y, xoay, w: a, h: b, l: (210 - a) / 2, t: (297 - b) / 2 }] }) };
        for (const v of bo2) { const k = 5400 / Math.max(W, H); msg('Đang dựng ảnh để lưu...'); await cho(20); const y = await Xuat.dung(Math.round(W * k), Math.round(H * k), 300, c => ve(c, { ...o, ve: v }), thoi); if (!y || thoi()) return; luu.push(y) }
      } else {
        for (const v of bo2) { msg('Đang dựng bản in...'); await cho(20); if (thoi()) return; const q = n === 1 && tr ? { w: 210, h: 297 } : Xuat.xepA4([{ w: W, h: H }], n).trang[0][0], y = await dung(q.xoay ? q.h : q.w, q.xoay ? q.w : q.h, { ...o, ve: v }); if (!y || thoi()) return; x.push(y); luu.push(y) }
        trang = tr && n === 1 ? Xuat.roi(Array(p.so).fill(x[0]), 'A4') : { ...Xuat.xepA4(Array(p.so).fill(x).flat(), n), vien: tr || ['truc', 'doi'].includes(mauP().hinh) };
      }
      const inF = [new File([await Xuat.pdf(trang)], ten + '-A4.pdf', { type: 'application/pdf' })]; if (thoi()) return; let choIn = null;
      if (!g && !(tr && n === 1)) { choIn = []; for (const [i, y] of x.entries()) { const q = trang.trang[0][i] || trang.trang[1]?.[0], c = ve2d(360, 360 * H / W); ve(c, { ...o, ve: i }); choIn.push({ loai: tr ? `Tranh "${o.chu.trim().replace(/\n/g, ' ')}" ${p.kho}` : `Liễn ${Tranh.HINH[mauP().hinh][0].toLowerCase()}`, w: q.xoay ? q.h : q.w, h: q.xoay ? q.w : q.h, x: y, nho: await jpg(c, .85), so: p.so }); bo(c) } }
      if (thoi()) return; pSan = { luu: luu.map((y, i) => new File([y.b], `${ten}${luu.length > 1 ? '-ve-' + (i + 1) : ''}.jpg`, { type: 'image/jpeg' })), inF, trang, cho: choIn }; Tranh.donNen(); henP();
      msg(`Xong: ${trang.trang.length} tờ A4. ${g ? 'Cắt theo viền mảnh rồi dán các tờ sát mép nhau.' : tr ? n === 1 ? 'In xong lồng khung A4 là treo được.' : 'Cắt theo viền mảnh.' : p.lo && !laDoi() ? 'Cắt theo hình, bấm lỗ ở chấm trắng rồi xỏ dây.' : 'Cắt theo mép hình.'}`); $('pCho').hidden = !choIn; $('pXong').hidden = false;
    } catch (e) { console.warn(e); if (!thoi()) { dongP(); msg('Chưa dựng được. Đóng bớt app khác rồi thử lại.') } } finally { if (thoi() && !pSan) $('pTao').hidden = false }
  };
  const msgP = t => $('pMsg').textContent = t; $('pLuu').onclick = () => App.gui(pSan, 'luu', msgP, 'Chọn "Lưu hình ảnh" để lưu vào Ảnh, hoặc gửi thẳng qua Zalo.'); $('pIn').onclick = () => App.gui(pSan, 'inF', msgP, 'Trong bảng Chia sẻ, kéo xuống và chọn "In", khổ A4.');
  $('pCho').onclick = () => App.vaoCho(pSan?.cho, $('pCho'), msgP);
  $('moTranh').onclick = () => mo('tranh'); $('moLien').onclick = () => mo('lien'); for (const b of document.querySelectorAll('[data-mo=tranh],[data-mo=lien]')) b.onclick = () => mo(b.dataset.mo);
}
