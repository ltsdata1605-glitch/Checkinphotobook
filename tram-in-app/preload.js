const { contextBridge, ipcRenderer } = require('electron');
contextBridge.exposeInMainWorld('tramApp', {
  cai: () => ipcRenderer.invoke('cai'), // máy in, cài đặt, phiên bản
  dat: o => ipcRenderer.invoke('dat', o),
  in: giay => ipcRenderer.invoke('in', giay), // giay: [rộng, cao] theo mm. Trả về { ok, loi }
  bao: t => ipcRenderer.invoke('bao', t),
});
