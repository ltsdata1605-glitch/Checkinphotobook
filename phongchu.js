/* Phông của cửa hàng thêm từ điện thoại (.ttf, .otf, .woff, .zip). Chỉ lưu trên máy đang dùng. */
const PhongChu = (() => {
  async function giaiNen(b) { // đọc phông trong file zip
    const a = new Uint8Array(b), v = new DataView(b), r = []; let e = a.length - 22; while (e >= 0 && v.getUint32(e, true) !== 0x06054b50) e--; if (e < 0) return r; let p = v.getUint32(e + 16, true);
    for (let i = v.getUint16(e + 10, true); i > 0 && v.getUint32(p, true) === 0x02014b50; i--) {
      const kieu = v.getUint16(p + 10, true), dai = v.getUint32(p + 20, true), n = v.getUint16(p + 28, true), x = v.getUint16(p + 30, true), g = v.getUint16(p + 32, true), o = v.getUint32(p + 42, true), ten = new TextDecoder().decode(a.subarray(p + 46, p + 46 + n)); p += 46 + n + x + g;
      if (!/\.(ttf|otf|woff2?)$/i.test(ten) || /__MACOSX/.test(ten)) continue; const d = o + 30 + v.getUint16(o + 26, true) + v.getUint16(o + 28, true), s = a.slice(d, d + dai);
      r.push([ten.split('/').pop(), kieu ? await new Response(new Blob([s]).stream().pipeThrough(new DecompressionStream('deflate-raw'))).arrayBuffer() : s.buffer]);
    }
    return r;
  }
  function tenTrong(b) { // tên phông ghi trong file
    try { const v = new DataView(b); for (let i = 0; i < v.getUint16(4); i++) { const p = 12 + i * 16; if (v.getUint32(p) !== 0x6e616d65) continue; const o = v.getUint32(p + 8), s = o + v.getUint16(o + 4); for (let j = 0; j < v.getUint16(o + 2); j++) { const q = o + 6 + j * 12, he = v.getUint16(q); if (v.getUint16(q + 6) !== 4) continue; const l = v.getUint16(q + 8), z = s + v.getUint16(q + 10); let t = ''; if (he === 1) for (let k = 0; k < l; k++) t += String.fromCharCode(v.getUint8(z + k)); else for (let k = 0; k < l; k += 2) t += String.fromCharCode(v.getUint16(z + k)); if (t.trim()) return t.trim() } } } catch { } return '';
  }
  const CHU = 'U+20,U+2E,U+3F,U+41-5A,U+61-7A,U+C0-D6,U+D8-F6,U+F8-1EF9,U+2026'; // các phông thư pháp hay gán hình trang trí vào số và ký hiệu
  const RIENG = [[/thien ?an/, 'Thiên An', CHU + ',U+21,U+2C', { ascentOverride: '95%', descentOverride: '45%' }], [/cong ?thuy ?_?(\d+)/, 'Công Thủy $1', CHU + ',U+21,U+2C,U+30-39'], [/thanh ?cong/, 'Thành Công', CHU + ',U+2C,U+30-39'], [/thu ?phap ?xuan/, 'Thư pháp Xuân', CHU + ',U+21,U+30-39'], [/ong ?do/, 'Ông Đồ']];
  function xem(tep, b) {
    const goc = (tenTrong(b) || tep.replace(/\.\w+$/, '')).replace(/^\.+/, ''), k = goc.toLowerCase().replace(/[_-]/g, ' '), r = RIENG.find(x => x[0].test(k)), m = r && k.match(r[0]);
    const ten = (r ? r[1].replace('$1', m[1]) : goc.replace(/[_-]+/g, ' ')).slice(0, 32); return { n: ten === 'Thiên An' ? 'TP Thien An' : 'TP ' + ten.replace(/["\\]/g, ''), ten, vni: /ong ?do|^vni/.test(k) ? 1 : 0, vung: r?.[2] || '', them: r?.[3] || {}, b };
  }
  async function mo(f) { const x = new FontFace(f.n, f.b, { display: 'block', ...(f.vung ? { unicodeRange: f.vung } : {}), ...f.them }); await x.load(); document.fonts.add(x); return x }
  async function doc(tep) { const b = await tep.arrayBuffer(); return (/\.zip$/i.test(tep.name) || new Uint8Array(b, 0, 2).join() === '80,75' ? await giaiNen(b) : [[tep.name, b]]).map(([t, x]) => xem(t, x)) }
  return { doc, mo };
})();
