import fs from "node:fs";
import { createRequire } from "node:module";
import { registration } from "../apps/web/src/core/practice/registration.mjs";

const { Pool } = createRequire(new URL("../apps/web/package.json", import.meta.url))("pg");
if (!process.env.DATABASE_URL && fs.existsSync("apps/web/.env.local")) {
  process.loadEnvFile("apps/web/.env.local");
}
if (!process.env.DATABASE_URL) throw new Error("Set DATABASE_URL to register the practice catalog.");

const tasks = JSON.parse(fs.readFileSync("content/practice.json", "utf8"));
const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
  ssl: process.env.DATABASE_SSL === "true" ? { rejectUnauthorized: process.env.DATABASE_SSL_VERIFY !== "false" } : undefined,
});
try {
  let added = 0;
  for (const task of tasks) added += (await pool.query(registration(task))).rowCount;
  console.log(`Registered ${added} new practice problems. Existing rows were preserved.`);
} finally {
  await pool.end();
}
