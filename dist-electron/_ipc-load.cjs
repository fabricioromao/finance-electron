// electron/_ipc-load.cjs
if (global.__IPC_LOADED__) {
  console.log("[IPC] já carregado, ignorando segundo require")
  return
}
global.__IPC_LOADED__ = true

console.log("[IPC] registrando handlers…")

require("./ipc-import.cjs")
require("./ipc-titles.cjs")
require("./ipc-reset.cjs")
require("./ipc-maint.cjs")
require("./ipc-taxas.cjs") // <- o novo das taxas por cliente

console.log("[IPC] pronto.")
