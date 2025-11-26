"use strict";
const electron = require("electron");
electron.contextBridge.exposeInMainWorld("api", {
  // IMPORTAÇÃO
  importSaveRows: (payload) => electron.ipcRenderer.invoke("import:saveRows", payload),
  // TÍTULOS / LISTA
  titlesList: (args) => electron.ipcRenderer.invoke("titles:list", args),
  // TÍTULO / DETALHE
  titleGet: (args) => electron.ipcRenderer.invoke("title:get", args),
  // STATE DO TÍTULO (status/obs/pago)
  titleGetState: (args) => electron.ipcRenderer.invoke("title:getState", args),
  titleSetState: (payload) => electron.ipcRenderer.invoke("title:setState", payload),
  // RESET BANCO
  dbReset: (args) => electron.ipcRenderer.invoke("db:reset", args),
  // MARCAR ATRASADOS
  titlesMarkOverdue: () => electron.ipcRenderer.invoke("titles:markOverdue"),
  // META (last_overdue_run etc.)
  metaGet: (key) => electron.ipcRenderer.invoke("meta:get", key),
  // TAXAS POR CLIENTE
  clientTaxUpsert: (payload) => electron.ipcRenderer.invoke("clientTax:upsert", payload),
  clientTaxGet: (args) => electron.ipcRenderer.invoke("clientTax:get", args),
  clientTaxList: (args) => electron.ipcRenderer.invoke("clientTax:list", args),
  clientTaxClientesDistinct: (args) => electron.ipcRenderer.invoke("clientTax:clientesDistinct", args),
  // TESTE
  ping: () => electron.ipcRenderer.invoke("ping")
});
