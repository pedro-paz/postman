import IpcEvent from 'constants/ipc-events';
import { app, BrowserWindow, ipcMain, session } from 'electron';
import RequestResponse from 'models/requester/response';
import Store from 'electron-store';

declare const MAIN_WINDOW_WEBPACK_ENTRY: string;
declare const MAIN_WINDOW_PRELOAD_WEBPACK_ENTRY: string;

process.env.NODE_TLS_REJECT_UNAUTHORIZED = '0'


// Handle creating/removing shortcuts on Windows when installing/uninstalling.
if (require('electron-squirrel-startup')) {
  app.quit();
}

const createWindow = (): void => {
  // Create the browser window.
  const mainWindow = new BrowserWindow({
    height: 600,
    width: 800,
    webPreferences: {
      preload: MAIN_WINDOW_PRELOAD_WEBPACK_ENTRY,
      nodeIntegration: true,
      contextIsolation: false
    },
  });

  // and load the index.html of the app.
  mainWindow.loadURL(MAIN_WINDOW_WEBPACK_ENTRY);

  // Open the DevTools.
  mainWindow.webContents.openDevTools();


  session.defaultSession.webRequest.onHeadersReceived((details, callback) => {
    callback({
      responseHeaders: Object.assign({
        "Content-Security-Policy": ["default-src 'self'; worker-src 'self' blob:"]
      }, details.responseHeaders)
    });
  });
};


// This method will be called when Electron has finished
// initialization and is ready to create browser windows.
// Some APIs can only be used after this event occurs.
app.on('ready', createWindow);

// Quit when all windows are closed, except on macOS. There, it's common
// for applications and their menu bar to stay active until the user quits
// explicitly with Cmd + Q.
app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') {
    app.quit();
  }
});

app.on('activate', () => {
  // On OS X it's common to re-create a window in the app when the
  // dock icon is clicked and there are no other windows open.
  if (BrowserWindow.getAllWindows().length === 0) {
    createWindow();
  }
});

//Store
const store = new Store()

//IPC Events

ipcMain.handle(IpcEvent.Fetch, async (event, [{url, request}]: { url: string, request: RequestInit }[]) => {
  const response = await fetch(url, request);  
  let body = "";
  try {
    body = await response.text()
  }
  catch(e){
    console.error(`Unable to parse read text. Exception: ${e}`)
  }
  
  return {
    status: response?.status,
    statusText: response?.statusText,
    body
  } as RequestResponse
})

ipcMain.handle(IpcEvent.SetElectronStore, async (event, [{ namespace, data }]: { namespace: string, data: any }[]) => {
  store.set(namespace, data)
})

ipcMain.handle(IpcEvent.GetElectronStore, async (event, [{ namespace }]: { namespace: string }[]) => {
  return store.get(namespace)
})

ipcMain.handle(IpcEvent.DeleteElectronStore, async (event, [{ namespace }]: { namespace: string }[]) => {
  return store.delete(namespace)
})