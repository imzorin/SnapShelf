const { contextBridge, ipcRenderer } = require('electron');

contextBridge.exposeInMainWorld('snapShelf', {
  startDrag: (dataUrl) =>
    ipcRenderer.send('start-drag', dataUrl),

  setUnsavedCount: (count) =>
    ipcRenderer.send('set-unsaved-count', count),
});