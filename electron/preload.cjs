const { contextBridge, ipcRenderer } = require("electron")
require("dotenv").config()

contextBridge.exposeInMainWorld("api", {
  ping: () => ipcRenderer.invoke("ping"),
  importSaveRows: (payload) => ipcRenderer.invoke("import:saveRows", payload),
  titlesList: (opts) => ipcRenderer.invoke("titles:list", opts ?? {}),
  getResetPassword: () => process.env.RESET_DB_PASSWORD,
  dbReset: (opts) => ipcRenderer.invoke("db:reset", opts),
  getTituloById: (payload) => ipcRenderer.invoke("titles:getById", payload),
  titleGetState: (key) => ipcRenderer.invoke("title:getState", key),
  titleSetState: (payload) => ipcRenderer.invoke("title:setState", payload),
  titlesMarkOverdue: () => ipcRenderer.invoke("titles:markOverdue"),
  metaGet: (key) => ipcRenderer.invoke("meta:get", key),
  titleGet: (payload) => ipcRenderer.invoke("title:get", payload),
  clientTaxUpsert: (payload) => ipcRenderer.invoke("clientTax:upsert", payload),
  clientTaxGet: (cliente_documento) =>
    ipcRenderer.invoke("clientTax:get", { cliente_documento }),
  clientTaxList: (opts) => ipcRenderer.invoke("clientTax:list", opts ?? {}),
  clientTaxClientesDistinct: (opts) =>
    ipcRenderer.invoke("clientTax:clientesDistinct", opts ?? {}),
})
