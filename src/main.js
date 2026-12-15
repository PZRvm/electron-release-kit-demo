// 无打包器的 Electron 演示应用：主进程直接 require('electron-release-kit/main')。
// 前端按钮通过 preload 暴露的 window.demo.checkUpdates() 调用主进程的检查更新。
const path = require('node:path')
const { app, BrowserWindow, Menu, ipcMain } = require('electron')
const { initSparkle } = require('electron-release-kit/main')

let mainWindow = null

function createWindow() {
  const win = new BrowserWindow({
    width: 640,
    height: 420,
    webPreferences: {
      preload: path.join(__dirname, 'preload.js'),
    },
  })
  win.loadFile('index.html')
  return win
}

app.whenReady().then(() => {
  // 非打包（electron .）或非 macOS 时安全降级：available=false，不抛错。
  const sparkle = initSparkle()
  console.log('[sparkle] available:', sparkle.available, 'reason:', sparkle.reason)

  Menu.setApplicationMenu(
    Menu.buildFromTemplate([
      {
        label: 'Help',
        submenu: [
          {
            label: 'Check for Updates',
            click: () => sparkle.checkForUpdates(),
          },
        ],
      },
    ])
  )

  ipcMain.handle('demo:info', () => ({
    version: app.getVersion(),
    sparkleAvailable: sparkle.available,
  }))
  ipcMain.handle('demo:check-updates', () => {
    sparkle.checkForUpdates()
  })

  createWindow()
})

app.on('activate', () => {
  if (BrowserWindow.getAllWindows().length === 0) createWindow()
})

app.on('window-all-closed', () => app.quit())
