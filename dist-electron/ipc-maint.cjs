const { ipcMain } = require("electron")
const { markOverduePendentes, getMeta } = require("./db-mongo.cjs")

// util: hoje em ISO (YYYY-MM-DD) no fuso "data civil"
function todayISO() {
  const now = new Date()
  const y = now.getFullYear()
  const m = String(now.getMonth() + 1).padStart(2, "0")
  const d = String(now.getDate()).padStart(2, "0")
  return `${y}-${m}-${d}`
}

ipcMain.handle("titles:markOverdue", async () => {
  const today = todayISO()

  // Agora é async, precisa de await
  const { updated } = await markOverduePendentes(today)

  return { ok: true, updated, date: today }
})

ipcMain.handle("meta:get", async (_evt, key) => {
  // getMeta também é async
  const meta = await getMeta(key)
  return meta
})
