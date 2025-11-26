// electron/preload.ts
import { contextBridge, ipcRenderer } from "electron"

contextBridge.exposeInMainWorld("api", {
  // IMPORTAÇÃO
  importSaveRows: (payload: {
    filename: string
    rows: Record<string, any>[]
  }) => ipcRenderer.invoke("import:saveRows", payload),

  // TÍTULOS / LISTA
  titlesList: (args: {
    q?: string
    page?: number
    pageSize?: number
    sortBy?: string
    sortDir?: "asc" | "desc"
  }) => ipcRenderer.invoke("titles:list", args),

  // TÍTULO / DETALHE
  titleGet: (args: { id: string }) => ipcRenderer.invoke("title:get", args),

  // STATE DO TÍTULO (status/obs/pago)
  titleGetState: (args: { documento: string; destino_codigo?: string }) =>
    ipcRenderer.invoke("title:getState", args),

  titleSetState: (payload: {
    documento: string
    destino_codigo?: string
    status?: string
    observacao?: string
    paid_at?: string | null
  }) => ipcRenderer.invoke("title:setState", payload),

  // RESET BANCO
  dbReset: (args: {
    mode: "soft" | "hard"
    keepState?: boolean
    password?: string
  }) => ipcRenderer.invoke("db:reset", args),

  // MARCAR ATRASADOS
  titlesMarkOverdue: () => ipcRenderer.invoke("titles:markOverdue"),

  // META (last_overdue_run etc.)
  metaGet: (key: string) => ipcRenderer.invoke("meta:get", key),

  // TAXAS POR CLIENTE
  clientTaxUpsert: (payload: {
    cliente_id?: number | null
    cliente_documento: string
    cliente_nome?: string | null
    csll_pct?: number | null
    ir_pct?: number | null
  }) => ipcRenderer.invoke("clientTax:upsert", payload),

  clientTaxGet: (args: { cliente_documento: string }) =>
    ipcRenderer.invoke("clientTax:get", args),

  clientTaxList: (args: { q?: string; page?: number; pageSize?: number }) =>
    ipcRenderer.invoke("clientTax:list", args),

  clientTaxClientesDistinct: (args: { q?: string; limit?: number }) =>
    ipcRenderer.invoke("clientTax:clientesDistinct", args),

  // TESTE
  ping: () => ipcRenderer.invoke("ping"),
})
