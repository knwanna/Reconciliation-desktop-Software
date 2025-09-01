const { app, BrowserWindow, ipcMain } = require('electron');
const path = require('path');
const sqlite3 = require('sqlite3').verbose();
const fs = require('fs').promises;
const axios = require('axios');
require('dotenv').config({ path: path.join(__dirname, '../.env.production') });

// Initialize SQLite database
const db = new sqlite3.Database(path.join(app.getPath('userData'), 'logs.db'), (err) => {
  if (err) console.error('Database error:', err);
  db.run(`CREATE TABLE IF NOT EXISTS logs (id INTEGER PRIMARY KEY AUTOINCREMENT, timestamp TEXT, message TEXT, data TEXT)`);
});

let mainWindow;
let apiUrl = process.env.API_URL || 'http://localhost:8888';

function createWindow() {
  mainWindow = new BrowserWindow({
    width: 1280,
    height: 720,
    icon: path.join(__dirname, '../public/favicon.ico'),
    webPreferences: {
      preload: path.join(__dirname, 'preload.js'),
      contextIsolation: true,
      enableRemoteModule: false,
      nodeIntegration: false,
    },
  });

  mainWindow.loadFile(path.join(__dirname, '../dist/index.html'));

  // Remove dev tools in production
  if (process.env.NODE_ENV !== 'development') {
    mainWindow.removeMenu();
  }
}

app.whenReady().then(createWindow);

app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') app.quit();
});

app.on('activate', () => {
  if (BrowserWindow.getAllWindows().length === 0) createWindow();
});

// IPC handlers
ipcMain.handle('setApiUrl', async (event, url) => {
  apiUrl = url;
});

ipcMain.handle('uploadFile', async (event, filePath) => {
  try {
    const file = await fs.readFile(filePath);
    db.run('INSERT INTO logs (timestamp, message, data) VALUES (?, ?, ?)', [
      new Date().toISOString(),
      'File Uploaded',
      JSON.stringify({ fileName: path.basename(filePath) }),
    ]);
    return { name: path.basename(filePath), size: file.length };
  } catch (err) {
    throw new Error('File upload failed: ' + err.message);
  }
});

ipcMain.handle('reconcile', async (event, filePath, fileType) => {
  try {
    const file = await fs.readFile(filePath);
    const formData = new FormData();
    formData.append('file', new Blob([file]), path.basename(filePath));
    formData.append('type', fileType);
    const response = await axios.post(`${apiUrl}/reconcile`, formData, {
      headers: { 'Content-Type': 'multipart/form-data' },
    });
    db.run('INSERT INTO logs (timestamp, message, data) VALUES (?, ?, ?)', [
      new Date().toISOString(),
      'Reconciliation',
      JSON.stringify(response.data),
    ]);
    return response.data;
  } catch (err) {
    throw new Error('Reconciliation failed: ' + err.message);
  }
});

ipcMain.handle('matchPattern', async (event, pattern) => {
  try {
    const response = await axios.post(`${apiUrl}/match`, { pattern });
    db.run('INSERT INTO logs (timestamp, message, data) VALUES (?, ?, ?)', [
      new Date().toISOString(),
      'Pattern Match',
      JSON.stringify({ pattern, matches: response.data }),
    ]);
    return response.data;
  } catch (err) {
    throw new Error('Pattern match failed: ' + err.message);
  }
});

ipcMain.handle('createDataset', async () => {
  try {
    const response = await axios.post(`${apiUrl}/dataset`);
    db.run('INSERT INTO logs (timestamp, message, data) VALUES (?, ?, ?)', [
      new Date().toISOString(),
      'Dataset Created',
      JSON.stringify(response.data),
    ]);
    return response.data;
  } catch (err) {
    throw new Error('Dataset creation failed: ' + err.message);
  }
});

ipcMain.handle('queryGrok', async (event, query) => {
  try {
    const response = await axios.post(`${apiUrl}/grok`, { query });
    db.run('INSERT INTO logs (timestamp, message, data) VALUES (?, ?, ?)', [
      new Date().toISOString(),
      'Grok Query',
      JSON.stringify({ query, response: response.data }),
    ]);
    return response.data;
  } catch (err) {
    throw new Error('Grok query failed: ' + err.message);
  }
});

ipcMain.handle('exportLogs', async (event, format) => {
  try {
    const response = await axios.get(`${apiUrl}/logs/export?format=${format}`);
    db.run('INSERT INTO logs (timestamp, message, data) VALUES (?, ?, ?)', [
      new Date().toISOString(),
      'Logs Exported',
      JSON.stringify({ format }),
    ]);
    return response.data;
  } catch (err) {
    throw new Error('Log export failed: ' + err.message);
  }
});

ipcMain.handle('getLogs', async () => {
  return new Promise((resolve, reject) => {
    db.all('SELECT * FROM logs', [], (err, rows) => {
      if (err) reject(new Error('Failed to fetch logs: ' + err.message));
      resolve(rows);
    });
  });
});