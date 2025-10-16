const { app, BrowserWindow, globalShortcut } = require('electron/main');
const path = require('node:path');

const createWindow = () => {
  const mainWindow = new BrowserWindow({
    width: 800,
    height: 600,
    webPreferences: {
      preload: path.join(__dirname, 'preload.js')
    }
  });

  mainWindow.loadFile('index.html');


  return mainWindow;
};

app.whenReady().then(() => {
  const mainWindow = createWindow();

  globalShortcut.register('CommandOrControl+1', () => {
    mainWindow.webContents.send('change-color', 'blue');
  });

  globalShortcut.register('CommandOrControl+2', () => {
    mainWindow.webContents.send('change-color', 'green');
  });

  globalShortcut.register('CommandOrControl+3', () => {
    mainWindow.webContents.send('change-color', 'red');
  });

  globalShortcut.register('CommandOrControl+Q', () => {
    app.quit();
  });

  app.on('activate', () => {
    if (BrowserWindow.getAllWindows().length === 0) createWindow();
  });
});

app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') app.quit();
});