import { readFileSync } from "node:fs";
import { neon } from "@neondatabase/serverless";

const sql = neon(process.env.DATABASE_URL);
const schema = readFileSync(new URL("../db/schema.sql", import.meta.url), "utf8");

for (const statement of schema.split(";").map((s) => s.trim()).filter(Boolean)) {
  await sql.query(statement);
}

const colunas = await sql.query(
  "SELECT column_name FROM information_schema.columns WHERE table_name = 'pedidos' ORDER BY ordinal_position",
);
console.log("Tabela pedidos:", colunas.map((c) => c.column_name).join(", "));
