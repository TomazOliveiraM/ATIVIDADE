const { contextBridge, ipcRenderer } = require('electron');


contextBridge.exposeInMainWorld('electronAPI', {
  onChangeColor: (callback) => ipcRenderer.on('change-color', (_event, value) => {
    callback(value);
  })
});