/* Cất sẵn toàn bộ app để mở nhanh và dùng được khi mất mạng. Đổi BAN mỗi lần sửa bất kỳ file nào.
   Phông, thư viện và biểu tượng nằm ở kho riêng (BEN) nên mỗi lần cập nhật chỉ tải vài trăm KB thay vì 6 MB. Đổi nội dung của một file trong BEN mà giữ nguyên tên thì tăng số ở LAN. */
const BAN = '2026-12-31-35', LAN = 1;
const TEP = ['./', 'giaodien.css', 'cauhinh.js', 'chunhu.js', 'phong.css', 'logo.js', 'vni.js', 've.js', 'mau.js', 'dep.js', 'loichuc.js', 'lich.js', 'lichmoi.js', 'thiep.js', 'thiepmoi.js', 'tranh.js', 'cautranh.js', 'khomau.js', 'tranhui.js', 'maumoi.js', 'bloc.js', 'mauxua.js', 'lixi.js', 'nghe.js', 'phongchu.js', 'nen.js', 'moanh.js', 'cau.js', 'tram.html', 'tram.css', 'tram.js', 'kho.js', 'xuat.js', 'ghep.js', 'nguoi.js', 'app.js', 'tienich.js', 'viet.js', 'xuong.js', 'buoc.js', 'manifest.webmanifest'];
const BEN = ['vendor/face-api.js', 'vendor/face-model.js', 'vendor/nguoi-model.js', 'icons/p910-180.png', 'icons/p910-192.png', 'icons/p910-512.png', 'icons/p910-mask.png', 'icons/bia-1.webp', 'icons/lich-cafe.webp', 'icons/lich-de.webp', 'fonts/thien-an.woff',
  ...['dancing-script:700', 'charm:700', 'pacifico:400', 'lobster:400', 'playfair-display:800', 'be-vietnam-pro:600', 'be-vietnam-pro:800', 'great-vibes:400', 'alex-brush:400', 'imperial-script:400', 'allura:400', 'charmonman:700', 'water-brush:400', 'splash:400', 'kolker-brush:400', 'comforter-brush:400', 'hurricane:400', 'praise:400', 'pattaya:400', 'sriracha:400', 'lora:700', 'tapestry:400', 'baloo-2:700', 'mali:700', 'grandstander:700', 'patrick-hand:400', 'meow-script:400', 'ephesis:400', 'corinthia:700', 'mea-culpa:400', 'montecarlo:400', 'lavishly-yours:400', 'qwigley:400', 'windsong:500', 'anton:400', 'oswald:600', 'cormorant-garamond:600', 'josefin-sans:600', 'montserrat:300', 'montserrat:800', 'unbounded:700', 'smooch:400', 'carattere:400', 'kings:400', 'birthstone-bounce:500', 'arizonia:400', 'gwendolyn:700', 'style-script:400', 'srisakdi:700', 'festive:400', 'comforter:400', 'birthstone:400', 'the-nautigal:700', 'vujahday-script:400', 'story-script:400', 'sansita-swashed:700', 'protest-revolution:400', 'sedgwick-ave-display:400', 'momo-signature:400', 'ms-madi:400', 'whisper:400', 'luxurious-script:400', 'pinyon-script:400', 'beau-rivage:400', 'qwitcher-grypen:700', 'italianno:400', 'alfa-slab-one:400', 'old-standard-tt:400', 'old-standard-tt:700', 'yeseva-one:400', 'prata:400', 'saira-stencil-one:400', 'dela-gothic-one:400', 'bungee:400', 'cousine:400', 'cousine:700', 'chonburi:400', 'bevan:400', 'sigmar-one:400', 'lemonada:700'].flatMap(x => { const [f, w] = x.split(':'); return ['latin', 'vietnamese'].map(s => `fonts/${f}-${s}-${w}-normal.woff2`) })];
const TEN = 'anhxuan-' + BAN, TEN_BEN = 'anhxuan-ben-' + LAN, laApp = k => k.startsWith('anhxuan-');
async function napBen() { // file nào có sẵn ở bản cũ thì chép qua, thiếu mới tải
  const b = await caches.open(TEN_BEN), co = new Set((await b.keys()).map(r => r.url)), cu = await Promise.all((await caches.keys()).filter(k => /^anhxuan-\d/.test(k) && k !== TEN).map(k => caches.open(k))), can = BEN.map(u => new URL(u, location).href).filter(u => !co.has(u));
  const mot = async u => { let r; if (LAN === 1) for (const c of cu) if (r = await c.match(u)) break; r ||= await fetch(new Request(u, { cache: 'reload' })); if (!r.ok) throw Error(u); await b.put(u, r) };
  await Promise.all(Array.from({ length: 8 }, async () => { while (can.length) await mot(can.pop()) }));
}
/* gộp mọi tệp mã trong index.html thành một tệp ngay trên máy: mở app chỉ đọc một lần thay vì hơn 30 lần. Tệp trong kho mã vẫn để riêng, không cần build */
async function gop(c) {
  const h = await (await c.match('./')).text(), the = /<script src="([\w-]+\.js)"><\/script>\s*/g, ma = await Promise.all([...h.matchAll(the)].map(async x => (await c.match(x[1])).text())), tep = (t, loai) => new Response(t, { headers: { 'content-type': loai + '; charset=utf-8' } });
  await c.put('gop.js', tep(ma.join('\n;\n'), 'text/javascript')); await c.put('gop.html', tep(h.replace(the, '').replace('</body>', () => '<script src="gop.js"></script>\n</body>'), 'text/html'));
}
self.addEventListener('install', e => e.waitUntil(Promise.all([caches.open(TEN).then(async c => { await c.addAll(TEP.map(u => new Request(u, { cache: 'reload' }))); await gop(c).catch(() => 0) }), napBen()]).then(() => self.skipWaiting())));
self.addEventListener('activate', e => e.waitUntil((async () => {
  for (const k of await caches.keys()) if (laApp(k) && k !== TEN && k !== TEN_BEN) await caches.delete(k);
  const b = await caches.open(TEN_BEN), dung = new Set(BEN.map(u => new URL(u, location).href)); for (const r of await b.keys()) if (!dung.has(r.url)) await b.delete(r); await self.clients.claim();
})()));
self.addEventListener('fetch', e => {
  const u = new URL(e.request.url); if (e.request.method !== 'GET' || u.origin !== location.origin) return;
  const trangApp = e.request.mode === 'navigate' && /\/(index\.html)?$/.test(u.pathname), ben = /\/(fonts|vendor|icons)\//.test(u.pathname); // tram.html và tệp tải về không phải là app
  e.respondWith(caches.open(ben ? TEN_BEN : TEN).then(async c => trangApp ? await c.match('gop.html') || c.match('./') : c.match(u.origin + u.pathname)).then(r => r || fetch(e.request)));
});
