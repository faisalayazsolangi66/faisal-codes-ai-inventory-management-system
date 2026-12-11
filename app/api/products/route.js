import { NextResponse } from "next/server";
import { readDb, writeDb } from "@/lib/store";

export async function GET() {
  const db = readDb();
  return NextResponse.json(db.products);
}

export async function POST(request) {
  const body = await request.json();
  const db = readDb();
  const product = {
    id: "p" + Date.now().toString(36),
    name: body.name,
    sku: body.sku || "",
    purchasePrice: Number(body.purchasePrice) || 0,
    salePrice: Number(body.salePrice) || 0,
    stock: Number(body.stock) || 0,
    lowStockLevel: Number(body.lowStockLevel) || 5,
    unit: body.unit || "piece",
  };
  db.products.push(product);
  writeDb(db);
  return NextResponse.json(product, { status: 201 });
}
