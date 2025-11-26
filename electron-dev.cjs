// electron-dev.cjs
const { app, BrowserWindow } = require("electron")
const path = require("node:path")
const fs = require("node:fs")
// Load all IPC handlers
require("./electron/_ipc-load.cjs")

let win = null
async function createWindow() {
  const preloadPath = path.join(__dirname, "electron", "preload.cjs")
  console.log(
    "[main] preloadPath =",
    preloadPath,
    "| exists =",
    fs.existsSync(preloadPath)
  )

  win = new BrowserWindow({
    width: 1200,
    height: 800,
    webPreferences: {
      preload: preloadPath,
      contextIsolation: true,
      nodeIntegration: false,
      sandbox: false,
    },
  })

  await win.loadURL("http://localhost:5173")
  win.webContents.openDevTools()
}

app.whenReady().then(createWindow)
app.on("window-all-closed", () => {
  if (process.platform !== "darwin") app.quit()
})
