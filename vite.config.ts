import { defineConfig } from "vite"
import vue from "@vitejs/plugin-vue"
import electron from "vite-plugin-electron/simple"
import tailwindcss from "tailwindcss"
import autoprefixer from "autoprefixer"
import fs from "fs"
import path from "path"

export default defineConfig({
  plugins: [
    vue(),
    electron({
      main: { entry: "electron/main.ts" },
      preload: { input: "electron/preload.ts" },
    }),
    {
      name: "copy-electron-cjs",
      closeBundle() {
        const files = [
          "db-mongo.cjs",
          "_ipc-load.cjs",
          "ipc-import.cjs",
          "ipc-titles.cjs",
          "ipc-reset.cjs",
          "ipc-maint.cjs",
          "ipc-taxas.cjs",
        ]

        for (const file of files) {
          const from = path.resolve("electron", file)
          const to = path.resolve("dist-electron", file)

          if (fs.existsSync(from)) {
            fs.copyFileSync(from, to)
            console.log(`[copy-electron-cjs] Copiado: ${file}`)
          } else {
            console.warn(`[copy-electron-cjs] Arquivo não encontrado: ${from}`)
          }
        }
      },
    },
  ],
  css: {
    postcss: {
      plugins: [tailwindcss(), autoprefixer()],
    },
  },
})
