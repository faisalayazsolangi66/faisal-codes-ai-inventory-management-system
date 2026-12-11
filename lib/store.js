import fs from "fs";
import path from "path";

// Tiny JSON-file store — no database needed for this starter.
// Products and sales live in data/db.json at the project root.
const dbPath = path.join(process.cwd(), "data", "db.json");

export function readDb() {
  const raw = fs.readFileSync(dbPath, "utf-8");
  return JSON.parse(raw);
}

export function writeDb(db) {
  fs.writeFileSync(dbPath, JSON.stringify(db, null, 2));
}

export function lowStockProducts(products) {
  return products.filter((p) => p.stock <= p.lowStockLevel);
}
