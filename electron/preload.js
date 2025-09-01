const { contextBridge, ipcRenderer } = require('electron');

// Expose secure APIs to renderer
contextBridge.exposeInMainWorld('electronAPI', {
  setApiUrl: (url) => ipcRenderer.invoke('setApiUrl', url),
  uploadFile: (filePath) => ipcRenderer.invoke('uploadFile', filePath),
  reconcile: (filePath, fileType) => ipcRenderer.invoke('reconcile', filePath, fileType),
  matchPattern: (pattern) => ipcRenderer.invoke('matchPattern', pattern),
  createDataset: () => ipcRenderer.invoke('createDataset'),
  queryGrok: (query) => ipcRenderer.invoke('queryGrok', query),
  exportLogs: (format) => ipcRenderer.invoke('exportLogs', format),
  getLogs: () => ipcRenderer.invoke('getLogs'),
});