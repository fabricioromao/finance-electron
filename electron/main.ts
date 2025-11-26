// electron/main.ts
import { app, BrowserWindow, ipcMain } from "electron"
import path from "node:path"
import { fileURLToPath } from "node:url"
import { createRequire } from "module"

const require = createRequire(import.meta.url)
const __filename = fileURLToPath(import.meta.url)
const __dirname = path.dirname(__filename)

// DB é inicializado no boot (opcional, ajuda a criar arquivo / schema logo)
const db = require("./db-mongo.cjs")

// carrega todos os handlers (o mesmo do dev)
require("./_ipc-load.cjs")

let win: BrowserWindow | null = null

const DEV_SERVER_URL = process.env.VITE_DEV_SERVER_URL || null

async function createWindow() {
  win = new BrowserWindow({
    width: 1200,
    height: 800,
    webPreferences: {
      preload: path.join(__dirname, "preload.js"),
      contextIsolation: true,
      nodeIntegration: false,
      sandbox: false,
    },
  })

  if (DEV_SERVER_URL) {
    // modo dev (npm run dev)
    await win.loadURL(DEV_SERVER_URL)
    win.webContents.openDevTools()
  } else {
    // modo build (dist + dist-electron)
    await win.loadFile(path.join(__dirname, "../dist/index.html"))
  }
}

app.whenReady().then(async () => {
  await db.init()
  console.log("[MAIN] pronto e handlers registrados")
  await createWindow()
})

app.on("window-all-closed", () => {
  if (process.platform !== "darwin") app.quit()
})

app.on("activate", () => {
  if (BrowserWindow.getAllWindows().length === 0) createWindow()
})

ipcMain.handle("ping", async () => "pong")
