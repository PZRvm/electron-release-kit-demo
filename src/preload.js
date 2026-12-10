const { contextBridge, ipcRenderer } = require('electron')

contextBridge.exposeInMainWorld('demo', {
  info: () => ipcRenderer.invoke('demo:info'),
  checkUpdates: () => ipcRenderer.invoke('demo:check-updates'),
})
