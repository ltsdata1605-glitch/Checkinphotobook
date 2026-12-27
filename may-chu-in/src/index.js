/* Trạm in: điện thoại gửi bản in lên, laptop ở cửa hàng nhận về rồi in. Bản in bị xóa ngay khi laptop báo đã in,
   bản chưa in tự xóa sau 12 giờ. Mã nhân viên do Worker anh-xuan kiểm tra. */
import { DurableObject } from 'cloudflare:workers';

const NGUON = 'https://ltsdata1605-glitch.github.io';
const PHAN = 1.5 * 1048576, TOI_DA = 120 * 1048576, KHO = 1024 * 1048576, SO_VIEC = 80, HAN = 12 * 36e5, HAN_DO = 30 * 6e4, GIU = 3 * 6e4;
const chu = (x, n) => typeof x === 'string' ? x.slice(0, n) : '', so = (x, a, b) => typeof x === 'number' && x >= a && x <= b;
const tra = (o, status = 200) => Response.json(o, { status });

// Kho nằm mãi ở nơi nó được gọi lần đầu. Kho cũ 'cua-hang' lỡ nằm ở Mỹ nên bản in đi vòng rất chậm; kho này đặt ở châu Á.
export default {
  async fetch(req, env) {
    const nguon = env.NGUON_THU || NGUON, dau = { 'access-control-allow-origin': nguon, 'access-control-allow-headers': 'content-type,x-ma,x-may', 'access-control-allow-methods': 'GET,POST,PUT,DELETE', 'access-control-max-age': '86400', 'cache-control': 'no-store', vary: 'origin' };
    const gan = r => { if (r.webSocket) return r; const q = new Response(r.body, r); for (const [k, v] of Object.entries(dau)) q.headers.set(k, v); return q };
    if (req.headers.get('origin') !== nguon) return new Response(null, { status: 403 });
    if (req.method === 'OPTIONS') return new Response(null, { status: 204, headers: dau });
    const ip = req.headers.get('cf-connecting-ip') || '-'; if (!(await env.GIOI_HAN.limit({ key: ip })).success) return gan(tra({ loi: 'qua nhanh' }, 429));
    if (+(req.headers.get('content-length') || 0) > PHAN + 1024) return gan(tra({ loi: 'qua lon' }, 413));
    return gan(await env.TRAM.get(env.TRAM.idFromName('cua-hang-a'), { locationHint: 'apac' }).fetch(req));
  },
};

export class Tram extends DurableObject {
  constructor(ctx, env) {
    super(ctx, env); this.q = ctx.storage.sql; this.muoi = null;
    this.q.exec(`CREATE TABLE IF NOT EXISTS viec(id TEXT PRIMARY KEY, tao INTEGER, ten TEXT, bo TEXT, phan INTEGER, dai INTEGER, du INTEGER DEFAULT 0, may TEXT DEFAULT '', luc INTEGER DEFAULT 0);
      CREATE TABLE IF NOT EXISTS manh(viec TEXT, i INTEGER, b BLOB, PRIMARY KEY(viec, i)); CREATE TABLE IF NOT EXISTS ma(k TEXT PRIMARY KEY, het INTEGER); CREATE TABLE IF NOT EXISTS ve(k TEXT PRIMARY KEY, het INTEGER, may TEXT); CREATE TABLE IF NOT EXISTS dat(k TEXT PRIMARY KEY, v TEXT)`);
    ctx.setWebSocketAutoResponse(new WebSocketRequestResponsePair('ping', 'pong'));
  }
  mot(s, ...a) { return this.q.exec(s, ...a).toArray()[0] }
  async dungMa(req) { // mã đúng được nhớ một giờ dưới dạng băm có muối
    let m = this.mot(`SELECT v FROM dat WHERE k='muoi'`)?.v; if (!m) { m = crypto.randomUUID() + crypto.randomUUID(); this.q.exec(`INSERT INTO dat VALUES('muoi',?)`, m) }
    const ma = req.headers.get('x-ma') || ''; if (!ma || ma.length > 400) return 401;
    const k = [...new Uint8Array(await crypto.subtle.digest('SHA-256', new TextEncoder().encode(m + ma)))].map(x => x.toString(16).padStart(2, '0')).join(''), n = Date.now();
    if (this.mot('SELECT 1 x FROM ma WHERE k=? AND het>?', k, n)) return 200;
    const r = await this.env.HOI_MA.fetch('https://anh-xuan/thu', { headers: { origin: NGUON, 'x-ma': ma, 'cf-connecting-ip': req.headers.get('cf-connecting-ip') || '-' } }); await r.body?.cancel();
    if (r.ok) this.q.exec('INSERT OR REPLACE INTO ma VALUES(?,?)', k, n + 36e5); return r.ok ? 200 : r.status === 401 ? 401 : r.status === 429 ? 429 : 503;
  }
  bao(o) { const t = JSON.stringify(o); for (const w of this.ctx.getWebSockets()) try { w.send(t) } catch { } }
  xoa(id) { this.q.exec('DELETE FROM manh WHERE viec=?', id); this.q.exec('DELETE FROM viec WHERE id=?', id) }
  don() { const n = Date.now(); for (const v of this.q.exec('SELECT id FROM viec WHERE tao<? OR (du=0 AND tao<?)', n - HAN, n - HAN_DO).toArray()) this.xoa(v.id); this.q.exec('DELETE FROM ma WHERE het<?', n); this.q.exec('DELETE FROM ve WHERE het<?', n) }
  async alarm() { this.don(); if (this.mot('SELECT 1 x FROM viec LIMIT 1')) await this.ctx.storage.setAlarm(Date.now() + 15 * 6e4) }
  tt() { return { mo: this.ctx.getWebSockets().length, cho: this.mot('SELECT count(*) n FROM viec WHERE du=1').n } }

  async fetch(req) {
    const u = new URL(req.url), [, a, id, i] = u.pathname.split('/'), g = req.method, n = Date.now();
    if (a === 'nghe') { // vé dùng một lần, vì trình duyệt không gửi được mã trong đầu WebSocket
      const k = u.searchParams.get('ve') || '', v = this.mot('SELECT may FROM ve WHERE k=? AND het>?', k, n); this.q.exec('DELETE FROM ve WHERE k=?', k); if (!v || req.headers.get('upgrade') !== 'websocket') return tra({ loi: 've' }, 401);
      for (const w of this.ctx.getWebSockets(v.may)) try { w.close(4000, 'thay') } catch { }
      const [x, y] = Object.values(new WebSocketPair()); this.ctx.acceptWebSocket(y, [v.may]); return new Response(null, { status: 101, webSocket: x });
    }
    const m = await this.dungMa(req); if (m !== 200) return tra({ loi: 'ma' }, m); const may = chu(req.headers.get('x-may'), 40);
    if (a === 'tt' && g === 'GET') return tra(this.tt());
    if (a === 've' && g === 'POST') { const k = crypto.randomUUID(); this.q.exec('INSERT INTO ve VALUES(?,?,?)', k, n + 3e4, may || k); return tra({ ve: k }) }
    if (a !== 'viec') return tra({ loi: 'khong co' }, 404);
    if (!id && g === 'GET') { this.don(); return tra({ viec: this.q.exec('SELECT id,tao,ten,bo,phan,dai,may,luc FROM viec WHERE du=1 ORDER BY tao').toArray().map(v => ({ ...v, bo: JSON.parse(v.bo), ban: v.may && v.may !== may && n - v.luc < GIU, may: undefined, luc: undefined })) }) }
    if (!id && g === 'POST') return this.taoViec(await req.json().catch(() => null), n);
    const v = id && this.mot('SELECT id,phan,dai,du,may,luc FROM viec WHERE id=?', id); if (!v) return tra({ loi: 'khong thay' }, 404);
    if (i === undefined && g === 'DELETE') { this.xoa(id); this.bao({ xoa: id }); return tra({ ok: true }) }
    if (i === 'xong' && g === 'POST') {
      const d = this.mot('SELECT count(*) n, coalesce(sum(length(b)),0) s FROM manh WHERE viec=?', id); if (d.n !== v.phan || d.s !== v.dai) return tra({ loi: 'thieu', co: d.n }, 409);
      if (!v.du) { this.q.exec('UPDATE viec SET du=1 WHERE id=?', id); this.bao({ moi: id }) } return tra({ ok: true, ...this.tt() });
    }
    if (i === 'nhan' && g === 'POST') { if (v.may && v.may !== may && n - v.luc < GIU) return tra({ loi: 'may khac' }, 409); this.q.exec('UPDATE viec SET may=?,luc=? WHERE id=?', may, n, id); return tra({ ok: true }) }
    const k = +i; if (!Number.isInteger(k) || k < 0 || k >= v.phan) return tra({ loi: 'phan' }, 400);
    if (g === 'PUT') { const b = await req.arrayBuffer(), can = Math.min(PHAN, v.dai - k * PHAN); if (v.du || b.byteLength !== can) return tra({ loi: 'phan' }, 400); this.q.exec('INSERT OR REPLACE INTO manh VALUES(?,?,?)', id, k, b); return tra({ ok: true }) }
    if (g === 'GET') { const r = this.mot('SELECT b FROM manh WHERE viec=? AND i=?', id, k); return r ? new Response(r.b, { headers: { 'content-type': 'application/octet-stream' } }) : tra({ loi: 'phan' }, 404) }
    return tra({ loi: 'khong co' }, 404);
  }
  async taoViec(o, n) { // bo: khổ giấy, các trang, kích thước từng ảnh; ảnh nối liền nhau thành một dải byte
    this.don(); const g = o?.giay, A = Array.isArray(o?.anh) ? o.anh : [], T = Array.isArray(o?.trang) ? o.trang : [];
    const dung = Array.isArray(g) && g.length === 2 && g.every(x => so(x, 40, 500)) && A.length > 0 && A.length <= 100 && A.every(x => so(x?.w, 1, 3e4) && so(x?.h, 1, 3e4) && Number.isInteger(x?.dai) && so(x.dai, 1, TOI_DA)) && T.length > 0 && T.length <= 100 && T.every(t => Array.isArray(t) && t.length > 0 && t.length <= 100 && t.every(q => Number.isInteger(q?.x) && so(q.x, 0, A.length - 1) && ['l', 't', 'w', 'h'].every(k => so(q[k], -50, 600))));
    if (!dung) return tra({ loi: 'du lieu' }, 400);
    const dai = A.reduce((s, x) => s + x.dai, 0), co = this.mot('SELECT count(*) n, coalesce(sum(dai),0) s FROM viec'); if (dai > TOI_DA) return tra({ loi: 'qua lon' }, 413); if (co.n >= SO_VIEC || co.s + dai > KHO) return tra({ loi: 'day' }, 507);
    const bo = { giay: g, vien: !!o.vien, loai: chu(o.loai, 40), anh: A.map(({ w, h, dai }) => ({ w, h, dai })), trang: T.map(t => t.map(q => ({ x: q.x, l: q.l, t: q.t, w: q.w, h: q.h, xoay: !!q.xoay }))) }, id = crypto.randomUUID(), phan = Math.ceil(dai / PHAN);
    this.q.exec('INSERT INTO viec(id,tao,ten,bo,phan,dai) VALUES(?,?,?,?,?,?)', id, n, chu(o.ten, 60), JSON.stringify(bo), phan, dai); if (!await this.ctx.storage.getAlarm()) await this.ctx.storage.setAlarm(n + 15 * 6e4); return tra({ id, phan, co: PHAN });
  }
  webSocketMessage() { }
  webSocketClose(w, m) { try { w.close(m === 1006 || m === 1005 ? 1000 : m) } catch { } }
  webSocketError() { }
}
