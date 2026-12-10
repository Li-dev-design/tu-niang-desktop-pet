const { app, BrowserWindow, Tray, Menu, ipcMain, nativeImage } = require('electron');
const path = require('node:path');

let win;
let tray;
let quitting = false;

function createWindow() {
  win = new BrowserWindow({
    width: 300,
    height: 390,
    minWidth: 240,
    minHeight: 300,
    frame: false,
    transparent: true,
    resizable: true,
    hasShadow: false,
    alwaysOnTop: true,
    skipTaskbar: true,
    backgroundColor: '#00000000',
    webPreferences: {
      preload: path.join(__dirname, 'preload.js'),
      contextIsolation: true,
      nodeIntegration: false,
      sandbox: true
    }
  });
  win.setAlwaysOnTop(true, 'screen-saver');
  win.loadFile(path.join(__dirname, 'index.html'));
  win.on('close', (event) => {
    if (!quitting) {
      event.preventDefault();
      win.hide();
    }
  });
}

function createTray() {
  const image = nativeImage.createEmpty();
  tray = new Tray(image);
  tray.setToolTip('兔娘桌宠');
  tray.setContextMenu(Menu.buildFromTemplate([
    { label: '显示兔娘', click: () => { if (win) { win.show(); win.focus(); } } },
    { label: '开机启动', type: 'checkbox', checked: app.getLoginItemSettings().openAtLogin,
      click: (item) => app.setLoginItemSettings({ openAtLogin: item.checked }) },
    { type: 'separator' },
    { label: '退出兔娘', click: () => { quitting = true; app.quit(); } }
  ]));
  tray.on('double-click', () => { if (win) { win.show(); win.focus(); } });
}

app.whenReady().then(() => {
  app.setAppUserModelId('com.lidevdesign.tuniang');
  createWindow();
  createTray();
  if (process.platform === 'win32' && process.argv.includes('--hidden')) win.hide();
});

ipcMain.on('pet:minimize', () => win && win.hide());
ipcMain.on('pet:quit', () => { quitting = true; app.quit(); });
ipcMain.handle('pet:get-startup', () => app.getLoginItemSettings().openAtLogin);
ipcMain.handle('pet:set-startup', (_event, enabled) => {
  app.setLoginItemSettings({ openAtLogin: Boolean(enabled) });
  return app.getLoginItemSettings().openAtLogin;
});

app.on('activate', () => {
  if (BrowserWindow.getAllWindows().length === 0) createWindow();
  else if (win) { win.show(); win.focus(); }
});
app.on('window-all-closed', (event) => { /* keep tray app alive on Windows */ });
