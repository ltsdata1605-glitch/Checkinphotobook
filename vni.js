/* Font TMC-Ong Do dùng bảng mã VNI: đổi chữ Unicode sang VNI ngay trước khi vẽ. */
const Vni = (() => {
  const m = {}, dau = ['ø', 'ù', 'û', 'õ', 'ï'];
  const them = (chu, goc, d) => [...chu].forEach((c, i) => { m[c] = goc + d[i]; m[c.toUpperCase()] = goc.toUpperCase() + d[i].toUpperCase() });
  for (const [c, g] of [['àáảãạ', 'a'], ['èéẻẽẹ', 'e'], ['òóỏõọ', 'o'], ['ùúủũụ', 'u'], ['ờớởỡợ', 'ô'], ['ừứửữự', 'ö'], ['ỳýỷỹ', 'y']]) them(c, g, dau);
  for (const [c, g] of [['âầấẩẫậ', 'a'], ['êềếểễệ', 'e'], ['ôồốổỗộ', 'o']]) them(c, g, [...'âàáåãä']);
  them('ăằắẳẵặ', 'a', [...'êèéúüë']);
  for (const [a, b] of ['ìì', 'íí', 'ỉæ', 'ĩó', 'ịò', 'ơô', 'ưö', 'ỵî', 'đñ'].map(x => [...x])) { m[a] = b; m[a.toUpperCase()] = b.toUpperCase() }
  m['·'] = '-'; m['×'] = 'x';
  return s => [...s.normalize('NFC')].map(c => m[c] ?? c).join('');
})();
