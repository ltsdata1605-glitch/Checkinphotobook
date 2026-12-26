/* Trạm in PhotoGif: cửa sổ mở trang tram.html, thêm phần in thẳng ra máy in, nằm ở khay hệ thống, tự chạy khi mở máy */
const { app, BrowserWindow, Tray, Menu, Notification, ipcMain, nativeImage, powerSaveBlocker, shell, session } = require('electron');
const fs = require('fs'), path = require('path');

const TRANG = process.env.TRAM_THU && !app.isPackaged ? process.env.TRAM_THU : 'https://ltsdata1605-glitch.github.io/Checkinphotobook/tram.html';
const HINH = path.join(__dirname, 'icon.png'), TEP = () => path.join(app.getPath('userData'), 'cai.json'), NGAM = '--ngam';
let cai = { mayIn: '', kho: 'ban', tuChay: true }, cuaSo = null, khay = null, thoat = false, dangIn = false, tMo = 0;

const dungTrang = u => { try { const a = new URL(u), b = new URL(TRANG); return a.origin === b.origin && a.pathname === b.pathname } catch { return false } };
function docCai() { try { const o = JSON.parse(fs.readFileSync(TEP(), 'utf8')); for (const k in cai) if (typeof o[k] === typeof cai[k]) cai[k] = o[k] } catch { } }
function ghiCai() { try { fs.writeFileSync(TEP(), JSON.stringify(cai)) } catch { } }
function tuChay() { if (app.isPackaged && process.platform !== 'linux') app.setLoginItemSettings({ name: 'TramInPhotoGif', openAtLogin: cai.tuChay, args: [NGAM] }) }
function hien() { if (!cuaSo) return; if (cuaSo.isMinimized()) cuaSo.restore(); cuaSo.show(); cuaSo.focus() }
function datCai(o) { if (typeof o?.mayIn === 'string') cai.mayIn = o.mayIn.slice(0, 300); if (['ban', 'may'].includes(o?.kho)) cai.kho = o.kho; if (typeof o?.tuChay === 'boolean') { cai.tuChay = o.tuChay; tuChay() } ghiCai(); veKhay() }
function veKhay() {
  khay?.setContextMenu(Menu.buildFromTemplate([
    { label: 'Mở Trạm in', click: hien },
    { label: 'Tự chạy khi mở máy', type: 'checkbox', checked: cai.tuChay, click: m => { datCai({ tuChay: m.checked }); cuaSo?.webContents.reload() } },
    { type: 'separator' },
    { label: 'Thoát, ngừng nhận bản in', click: () => { thoat = true; app.quit() } },
  ]));
}
function bao(t) { if (!Notification.isSupported()) return; const n = new Notification({ title: 'Trạm in PhotoGif', body: String(t).slice(0, 200), icon: HINH }); n.on('click', hien); n.show() }

function mo() { clearTimeout(tMo); cuaSo?.loadURL(TRANG).catch(() => 0) }
function taoCuaSo() {
  const ngam = process.argv.includes(NGAM);
  cuaSo = new BrowserWindow({ width: 1000, height: 780, minWidth: 420, minHeight: 480, show: false, title: 'Trạm in PhotoGif', icon: HINH, backgroundColor: '#f2f2f7', autoHideMenuBar: true, webPreferences: { preload: path.join(__dirname, 'preload.js'), contextIsolation: true, sandbox: true, nodeIntegration: false, backgroundThrottling: false, spellcheck: false } });
  const w = cuaSo.webContents;
  if (ngam) cuaSo.minimize(); else cuaSo.once('ready-to-show', () => cuaSo.show()); // tự chạy lúc mở máy thì thu xuống thanh công việc
  cuaSo.on('close', e => { if (thoat) return; e.preventDefault(); cuaSo.hide(); if (!cai.daNhac) { cai.daNhac = true; bao('Trạm in vẫn chạy và nhận bản in. Mở lại ở biểu tượng cạnh đồng hồ.') } });
  w.setWindowOpenHandler(({ url }) => { if (/^https:\/\//.test(url)) shell.openExternal(url); return { action: 'deny' } });
  w.on('will-navigate', (e, u) => { if (!dungTrang(u)) e.preventDefault() });
  w.on('did-fail-load', (_e, ma, _t, _u, chinh) => { if (!chinh || ma === -3) return; cuaSo.loadFile('cho.html').catch(() => 0); clearTimeout(tMo); tMo = setTimeout(mo, 5000) }); // mở máy mà Wi-Fi chưa nối: chờ rồi thử lại
  w.on('render-process-gone', () => { clearTimeout(tMo); tMo = setTimeout(mo, 2000) });
  mo();
}

function inTrang(w, giay) { // in lặng lẽ, trả lời khi Windows đã nhận bản in
  const o = { silent: true, printBackground: true, color: true, margins: { marginType: 'none' } };
  if (cai.mayIn) o.deviceName = cai.mayIn; if (cai.kho === 'may') o.usePrinterDefaultPageSize = true; else o.pageSize = { width: Math.round(giay[0] * 1000), height: Math.round(giay[1] * 1000) };
  return new Promise(ok => { const t = setTimeout(() => ok({ ok: false, loi: 'quá lâu' }), 180000); w.print(o, (duoc, loi) => { clearTimeout(t); ok({ ok: duoc, loi: loi || '' }) }) });
}
const nghe = (ten, f) => ipcMain.handle(ten, (e, o) => { if (e.senderFrame !== e.sender.mainFrame || !dungTrang(e.senderFrame.url)) throw Error('không được phép'); return f(e.sender, o) });

if (!app.requestSingleInstanceLock()) app.quit();
else {
  app.setAppUserModelId('io.github.ltsdata1605.tramin'); app.on('second-instance', hien); app.on('before-quit', () => { thoat = true }); app.on('window-all-closed', () => 0);
  nghe('cai', async w => ({ ...cai, phienBan: app.getVersion(), dsMay: (await w.getPrintersAsync()).map(p => ({ ma: p.name, ten: p.displayName || p.name })) }));
  nghe('dat', (_w, o) => datCai(o)); nghe('bao', (_w, t) => { bao(t); cuaSo?.flashFrame(true) });
  nghe('in', async (w, g) => {
    if (dangIn) return { ok: false, loi: 'đang in' }; if (!Array.isArray(g) || g.length !== 2 || !g.every(x => typeof x === 'number' && x >= 40 && x <= 500)) return { ok: false, loi: 'khổ giấy' };
    dangIn = true; try { const l = await w.getPrintersAsync(); if (!l.length) return { ok: false, loi: 'chưa có máy in' }; if (cai.mayIn && !l.some(p => p.name === cai.mayIn)) return { ok: false, loi: 'không thấy máy in đã chọn' }; return await inTrang(w, g) } finally { dangIn = false }
  });
  app.whenReady().then(() => {
    docCai(); ghiCai(); tuChay(); session.defaultSession.setPermissionRequestHandler((_w, _q, tra) => tra(false)); powerSaveBlocker.start('prevent-app-suspension');
    khay = new Tray(nativeImage.createFromPath(HINH).resize({ width: 32, height: 32 })); khay.setToolTip('Trạm in PhotoGif'); khay.on('click', hien); veKhay(); taoCuaSo();
  });
}
