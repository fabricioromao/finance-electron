const { ipcMain } = require("electron")
const {
  upsertClienteTaxa,
  getClienteTaxa,
  listClienteTaxas,
  listClientesDistinct,
} = require("./db-mongo.cjs")

ipcMain.handle("clientTax:upsert", async (_evt, payload) => {
  const result = await upsertClienteTaxa(payload)
  return result
})

ipcMain.handle("clientTax:get", async (_evt, { cliente_documento }) => {
  const row = await getClienteTaxa(cliente_documento)
  return row
})

ipcMain.handle(
  "clientTax:list",
  async (_evt, { q = "", page = 1, pageSize = 50 } = {}) => {
    const limit = Math.max(1, pageSize)
    const offset = (Math.max(1, page) - 1) * limit

    const { rows, total } = await listClienteTaxas({ q, offset, limit })

    return {
      rows,
      total,
      page,
      pageSize: limit,
    }
  }
)

ipcMain.handle(
  "clientTax:clientesDistinct",
  async (_evt, { q = "", limit = 100 } = {}) => {
    const rows = await listClientesDistinct({ q, limit })
    return rows
  }
)
