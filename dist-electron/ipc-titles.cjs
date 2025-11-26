// electron/ipc-titles.cjs
const { ipcMain } = require("electron")
const {
  listTitulos,
  getTituloById,
  upsertTituloState,
  getTituloState,
} = require("./db-mongo.cjs")

ipcMain.handle("title:get", async (_evt, { id }) => {
  // getTituloById é async → precisa de await
  const titulo = await getTituloById(id)
  return titulo
})

ipcMain.handle(
  "titles:list",
  async (
    _evt,
    { q = "", page = 1, pageSize = 50, sortBy = "id", sortDir = "desc" } = {}
  ) => {
    const limit = Math.max(1, pageSize)
    const offset = (Math.max(1, page) - 1) * limit

    // listTitulos também é async
    const { rows, totals } = await listTitulos({
      q,
      offset,
      limit,
      sortBy,
      sortDir,
    })

    return { rows, totals, page, pageSize }
  }
)

ipcMain.handle(
  "title:getState",
  async (_evt, { documento, destino_codigo }) => {
    const state = await getTituloState({ documento, destino_codigo })
    return state
  }
)

ipcMain.handle("title:setState", async (_e, payload) => {
  const { documento, destino_codigo, status, observacao, paid_at } = payload
  await upsertTituloState({
    documento,
    destino_codigo,
    status,
    observacao,
    paid_at,
  })
  return { ok: true }
})
