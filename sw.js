/* Cất sẵn toàn bộ app để mở nhanh và dùng được khi mất mạng. Đổi BAN mỗi lần sửa bất kỳ file nào. */
const BAN = '2026-12-26-2';
const TEP = ['./', 'giaodien.css', 'cauhinh.js', 'phong.css', 'logo.js', 'vni.js', 've.js', 'mau.js', 'dep.js', 'loichuc.js', 'lich.js', 'lichmoi.js', 'thiep.js', 'maumoi.js', 'phongchu.js', 'nen.js', 'kho.js', 'xuat.js', 'ghep.js', 'nguoi.js', 'app.js', 'tienich.js', 'manifest.webmanifest', 'vendor/face-api.js', 'vendor/face-model.js', 'vendor/nguoi-model.js', 'icons/icon-180.png', 'icons/icon-192.png', 'icons/icon-512.png', 'fonts/thien-an.woff',
  ...['dancing-script:700', 'charm:700', 'pacifico:400', 'lobster:400', 'playfair-display:800', 'be-vietnam-pro:600', 'be-vietnam-pro:800', 'great-vibes:400', 'alex-brush:400', 'imperial-script:400', 'allura:400', 'charmonman:700', 'water-brush:400', 'splash:400', 'kolker-brush:400', 'comforter-brush:400', 'hurricane:400', 'praise:400', 'pattaya:400', 'sriracha:400', 'lora:700', 'tapestry:400', 'baloo-2:700', 'mali:700', 'grandstander:700', 'patrick-hand:400', 'meow-script:400', 'ephesis:400', 'corinthia:700', 'mea-culpa:400', 'montecarlo:400', 'lavishly-yours:400', 'qwigley:400', 'windsong:500', 'anton:400', 'oswald:600', 'cormorant-garamond:600', 'josefin-sans:600', 'montserrat:300', 'montserrat:800', 'unbounded:700'].flatMap(x => { const [f, w] = x.split(':'); return ['latin', 'vietnamese'].map(s => `fonts/${f}-${s}-${w}-normal.woff2`) })];
const TEN = 'anhxuan-' + BAN;
self.addEventListener('install', e => e.waitUntil(caches.open(TEN).then(c => c.addAll(TEP.map(u => new Request(u, { cache: 'reload' })))).then(() => self.skipWaiting())));
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(l => Promise.all(l.filter(k => k.startsWith('anhxuan-') && k !== TEN).map(k => caches.delete(k)))).then(() => self.clients.claim())));
self.addEventListener('fetch', e => {
  const u = new URL(e.request.url); if (e.request.method !== 'GET' || u.origin !== location.origin) return;
  e.respondWith(caches.open(TEN).then(c => c.match(e.request.mode === 'navigate' ? './' : e.request, { ignoreSearch: true })).then(r => r || fetch(e.request)));
});
