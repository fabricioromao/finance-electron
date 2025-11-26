// electron/ipc-reset.cjs
const { ipcMain } = require("electron")
const { truncateTables, hardResetFile } = require("./db-mongo.cjs")

// senha vem do .env
const RESET_PASSWORD = process.env.RESET_DB_PASSWORD || "reset@2025"

ipcMain.handle(
  "db:reset",
  async (_evt, { mode = "soft", keepState = false, password } = {}) => {
    if (mode === "hard") {
      // valida senha
      if (!password || password !== RESET_PASSWORD) {
        return { ok: false, error: "INVALID_PASSWORD" }
      }

      await hardResetFile()
      return { ok: true, mode: "hard" }
    } else {
      await truncateTables({ keepState })
      return { ok: true, mode: "soft", keepState }
    }
  }
)
