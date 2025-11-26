// src/db/index.ts
import Database from "better-sqlite3";
import { drizzle } from "drizzle-orm/better-sqlite3";
import * as schema from "./schema";
// usa o MESMO path do drizzle.config.ts
const sqlite = new Database("db/finance.db");
export const db = drizzle(sqlite, { schema });
