/* Giữ cài đặt của máy in (loại giấy, chất lượng, không viền...) cho riêng trạm in.
   Windows để các cài đặt này trong một khối DEVMODE của driver. App cất nguyên khối đó, rồi nạp lại trước mỗi lần in,
   nên ai đổi cài đặt trong Windows thì bản in của trạm vẫn như cũ. Chỉ động tới cài đặt của người dùng hiện tại, không cần quyền quản trị. */
const { execFile } = require('child_process');
const koffi = require('koffi');
const W = koffi.load('winspool.drv'), P = koffi.load('prntvpt.dll'), S = koffi.load('shlwapi.dll'), A = koffi.load('oleaut32.dll'), O = koffi.load('ole32.dll');
const moMay = W.func('int __stdcall OpenPrinterW(str16 ten, _Out_ void **h, void *md)'), dongMay = W.func('int __stdcall ClosePrinter(void *h)');
const thuocTinh = W.func('int __stdcall DocumentPropertiesW(void *w, void *h, str16 ten, void *ra, void *vao, uint32_t kieu)');
const THONG9 = koffi.struct('PRINTER_INFO_9W', { pDevMode: 'void *' }), datMay = W.func('int __stdcall SetPrinterW(void *h, uint32_t muc, PRINTER_INFO_9W *p, uint32_t lenh)');
const moVe = P.func('int32_t __stdcall PTOpenProvider(str16 ten, uint32_t ban, _Out_ void **h)'), dongVe = P.func('int32_t __stdcall PTCloseProvider(void *h)'), thaVe = P.func('int32_t __stdcall PTReleaseMemory(void *p)');
const khaNang = P.func('int32_t __stdcall PTGetPrintCapabilities(void *h, void *ve, void *ra, _Out_ void **loi)');
const raVe = P.func('int32_t __stdcall PTConvertDevModeToPrintTicket(void *h, uint32_t n, void *dm, int pham, void *ra)');
const gopVe = P.func('int32_t __stdcall PTMergeAndValidatePrintTicket(void *h, void *goc, void *them, int pham, void *ra, _Out_ void **loi)');
const raDm = P.func('int32_t __stdcall PTConvertPrintTicketToDevMode(void *h, void *ve, int goc, int pham, _Out_ uint32_t *n, _Out_ void **dm, _Out_ void **loi)');
const taoLuong = S.func('void * __stdcall SHCreateMemStream(void *p, uint32_t n)'), veDau = S.func('int32_t __stdcall IStream_Reset(void *s)'), coLuong = S.func('int32_t __stdcall IStream_Size(void *s, _Out_ uint64_t *n)'), docLuong = S.func('int32_t __stdcall IStream_Read(void *s, void *p, uint32_t n)');
const moCom = O.func('int32_t __stdcall CoInitializeEx(void *p, uint32_t kieu)'), dongCom = O.func('void __stdcall CoUninitialize()'), boChuoi = A.func('void __stdcall SysFreeString(void *s)'), THA = koffi.proto('uint32_t __stdcall ThaLuong(void *s)');
const VIEC = 2, RA = 2, VAO = 8, OK = 1; // kPTJobScope, DM_OUT_BUFFER, DM_IN_BUFFER, IDOK

const kt = (hr, ten) => { if (hr < 0) throw Error(`${ten} 0x${(hr >>> 0).toString(16)}`) };
function voiMay(ten, f) { const h = [null]; if (!moMay(ten, h, null) || !h[0]) throw Error('không mở được máy in'); try { return f(h[0]) } finally { dongMay(h[0]) } }
function voiVe(ten, f) { const c = moCom(null, 2); try { const h = [null]; kt(moVe(ten, 1, h), 'PTOpenProvider'); try { return f(h[0]) } finally { dongVe(h[0]) } } finally { if (c >= 0) dongCom() } }
function voiLuong(ds, f) { // ds: nội dung ban đầu của từng luồng, null là luồng trống
  const l = []; try { for (const x of ds) { const b = x && Buffer.from(x, 'utf8'), s = taoLuong(b, b ? b.length : 0); if (!s) throw Error('hết bộ nhớ'); l.push(s) } return f(...l) }
  finally { for (const s of l) koffi.call(koffi.decode(koffi.decode(s, 'void *'), 2 * koffi.sizeof('void *'), 'void *'), THA, s) }
}
function docHet(s) { const n = [0]; kt(coLuong(s, n), 'IStream_Size'); const b = Buffer.alloc(Number(n[0])); kt(veDau(s), 'IStream_Reset'); if (b.length) kt(docLuong(s, b, b.length), 'IStream_Read'); return b[0] === 0xff && b[1] === 0xfe ? b.toString('utf16le', 2) : b.toString('utf8').replace(/^\ufeff/, '') }
const coLoi = (hr, l, ten) => { if (l[0]) boChuoi(l[0]); kt(hr, ten) };

/* driver tự điền và sửa cho hợp lệ. vao: null thì lấy cài đặt đang dùng trong Windows */
function qua(h, ten, vao = null) {
  const n = thuocTinh(null, h, ten, null, null, 0); if (n < 100) throw Error('DocumentProperties'); const b = Buffer.alloc(n * 2 + 8192); let v = null; if (vao) { v = Buffer.alloc(vao.length + 8192); vao.copy(v) }
  if (thuocTinh(null, h, ten, b, v, v ? RA | VAO : RA) !== OK) throw Error('DocumentProperties'); return Buffer.from(b.subarray(0, Math.min(n, b.readUInt16LE(68) + b.readUInt16LE(70)) || n)); // dmSize + dmDriverExtra
}
const doc = ten => voiMay(ten, h => qua(h, ten));
function nap(ten, dm) { return voiMay(ten, h => { const m = qua(h, ten, dm); if (m.equals(qua(h, ten))) return m; if (!datMay(h, 9, { pDevMode: m }, 0)) throw Error('SetPrinter'); return m }) }
const ve = (h, dm) => voiLuong([null], s => { kt(raVe(h, dm.length, dm, VIEC, s), 'DevModeToTicket'); return docHet(s) });
/* kha: XML mọi lựa chọn của máy in. ve: XML lựa chọn trong dm */
const xem = (ten, dm) => voiVe(ten, h => { const t = ve(h, dm); return { ve: t, kha: voiLuong([t, null], (a, b) => { const l = [null]; coLoi(khaNang(h, a, b, l), l, 'PTGetPrintCapabilities'); return docHet(b) }) } });
/* doi: [{ muc, ns, ten }], muc là tên tính năng chuẩn psk, ns và ten là tên lựa chọn lấy từ kha */
function chinh(ten, dm, doi) {
  const x = s => String(s).replace(/[&<>"]/g, c => `&#${c.charCodeAt(0)};`), K = 'http://schemas.microsoft.com/windows/2003/08/printing/printschemakeywords';
  const them = `<?xml version="1.0" encoding="UTF-8"?><psf:PrintTicket xmlns:psf="http://schemas.microsoft.com/windows/2003/08/printing/printschemaframework" xmlns:psk="${K}" xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance" xmlns:xsd="http://www.w3.org/2001/XMLSchema" version="1"${doi.map((d, i) => ` xmlns:n${i}="${x(d.ns)}"`).join('')}>${doi.map((d, i) => `<psf:Feature name="psk:${x(d.muc)}"><psf:Option name="${d.ns === K ? 'psk' : 'n' + i}:${x(d.ten)}"/></psf:Feature>`).join('')}</psf:PrintTicket>`;
  const m = nap(ten, dm), moi = voiVe(ten, h => voiLuong([ve(h, m), them, null], (a, b, r) => { // nạp dm trước để các cài đặt riêng của driver được giữ làm nền
    let l = [null]; coLoi(gopVe(h, a, b, VIEC, r, l), l, 'PTMergeAndValidate'); kt(veDau(r), 'IStream_Reset'); const n = [0], p = [null]; l = [null]; coLoi(raDm(h, r, 0, VIEC, n, p, l), l, 'TicketToDevMode');
    try { return Buffer.from(koffi.decode(p[0], koffi.array('uint8_t', n[0], 'Typed'))) } finally { thaVe(p[0]) }
  }));
  return nap(ten, moi);
}
/* mở bảng cài đặt của hãng, chờ người dùng đóng rồi đọc lại */
const bang = ten => new Promise((ok, k) => execFile('rundll32.exe', ['printui.dll,PrintUIEntry', '/e', '/n', ten], { windowsHide: false }, e => { if (e) return k(e); try { ok(doc(ten)) } catch (l) { k(l) } }));
module.exports = { doc, nap, xem, chinh, bang };
