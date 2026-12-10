const { contextBridge, ipcRenderer } = require('electron');

contextBridge.exposeInMainWorld('tuNiang', {
  hide: () => ipcRenderer.send('pet:minimize'),
  quit: () => ipcRenderer.send('pet:quit'),
  getStartup: () => ipcRenderer.invoke('pet:get-startup'),
  setStartup: (enabled) => ipcRenderer.invoke('pet:set-startup', enabled)
});
