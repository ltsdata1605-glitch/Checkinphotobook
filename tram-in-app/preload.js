const { contextBridge, ipcRenderer } = require('electron');
contextBridge.exposeInMainWorld('tramApp', {
  cai: () => ipcRenderer.invoke('cai'), // máy in, cài đặt, phiên bản
  dat: o => ipcRenderer.invoke('dat', o),
  in: (giay, khay) => ipcRenderer.invoke('in', { giay, khay }), // giay: [rộng, cao] theo mm. Trả về { ok, loi, giu }
  giu: o => ipcRenderer.invoke('giu', o), // cài đặt máy in của trạm. o: { viec: 'doc' | 'chinh' | 'bang', khay, doi }
  bao: t => ipcRenderer.invoke('bao', t),
});
