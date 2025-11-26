// drizzle.config.ts
import { defineConfig } from "drizzle-kit"

export default defineConfig({
  schema: "./src/db/schema.ts",
  out: "./src/db/migrations",

  // campos novos exigidos pelo drizzle-kit
  dialect: "sqlite",
  dbCredentials: {
    // o drizzle-kit só usa isso para gerar/aplicar migrations
    url: "file:./db/finance.db",
  },
})
