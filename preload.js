const { contextBridge, ipcRenderer } = require('electron');
contextBridge.exposeInMainWorld('api', {
  save: (j) => ipcRenderer.invoke('save', j),
  open: () => ipcRenderer.invoke('open'),
  auto: (j) => ipcRenderer.invoke('auto', j),
  loadAuto: () => ipcRenderer.invoke('loadAuto'),
  mp4Start: (fps) => ipcRenderer.invoke('mp4Start', fps),
  mp4Frame: (d) => ipcRenderer.invoke('mp4Frame', d),
  mp4End: () => ipcRenderer.invoke('mp4End'),
  exportFiles: (f) => ipcRenderer.invoke('exportFiles', f)
});
