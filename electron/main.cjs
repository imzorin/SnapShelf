let unsavedCount = 0;
let mainWindow;
let isQuitting = false;

const {
  app,
  BrowserWindow,
  ipcMain,
  nativeImage,
  dialog,
} = require('electron');

const path = require('path');
const fs = require('fs');

ipcMain.on('set-unsaved-count', (_, count) => {
  unsavedCount = count;

  console.log(
    'UNSAVED COUNT:',
    unsavedCount
  );
});

app.on('browser-window-created', (_, window) => {
  window.on('close', async (event) => {

    console.log('WINDOW CLOSE DETECTED');

    if (isQuitting) return;

    if (unsavedCount === 0) return;

    event.preventDefault();

    console.log('SHOWING DIALOG');

    const result = await dialog.showMessageBox(window, {
      type: 'warning',
      buttons: ['Close Anyway', 'Cancel'],
      defaultId: 1,
      cancelId: 1,
      title: 'Unsaved Screenshots',
      message: 'You have unsaved screenshots.',
      detail:
        'If you close SnapShelf now, your screenshots will be lost.',
    });

    if (result.response === 0) {
      isQuitting = true;
      window.destroy();
    }
  });
});

function createWindow() {
mainWindow = new BrowserWindow({
  width: 1200,
  height: 800,

  icon: path.join(
    __dirname,
    'assets',
    'icon.ico'
  ),

  webPreferences: {
    preload: path.join(__dirname, 'preload.cjs'),
    contextIsolation: true,
    nodeIntegration: false,
  },
});

if (app.isPackaged) {
  mainWindow.loadFile(
    path.join(__dirname, '../dist/index.html')
  );
} else {
  mainWindow.loadURL('http://localhost:5173');
}
}

ipcMain.on('start-drag', (event, dataUrl) => {
  try {
    console.log('START DRAG RECEIVED');

    const tempDir = path.join(
      app.getPath('temp'),
      'SnapShelf'
    );

    if (!fs.existsSync(tempDir)) {
      fs.mkdirSync(tempDir, { recursive: true });
    }

    const filePath = path.join(
      tempDir,
      `drag-${Date.now()}.png`
    );

    const base64Data = dataUrl.replace(
      /^data:image\/png;base64,/,
      ''
    );

    fs.writeFileSync(
      filePath,
      base64Data,
      'base64'
    );

console.log('FILE EXISTS:', fs.existsSync(filePath));
console.log('FILE PATH:', filePath);

event.sender.startDrag({
  file: filePath,
  icon: nativeImage.createEmpty(),
});

console.log('DRAG STARTED');

    console.log('DRAG STARTED:', filePath);

  } catch (err) {
    console.error('DRAG ERROR:', err);
  }
});

ipcMain.handle('save-image', async (_, dataUrl) => {
  try {
    const documentsPath = path.join(
      app.getPath('documents'),
      'SnapShelf'
    );

    if (!fs.existsSync(documentsPath)) {
      fs.mkdirSync(documentsPath, {
        recursive: true,
      });
    }

    const fileName = `shot-${Date.now()}.png`;

    const filePath = path.join(
      documentsPath,
      fileName
    );

    const base64Data = dataUrl.replace(
      /^data:image\/png;base64,/,
      ''
    );

    fs.writeFileSync(
      filePath,
      base64Data,
      'base64'
    );

    return {
      success: true,
      filePath,
    };
  } catch (err) {
    console.error(err);

    return {
      success: false,
    };
  }
});

app.whenReady().then(() => {
  app.setAppUserModelId('SnapShelf');
  createWindow();
});