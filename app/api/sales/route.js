import { NextResponse } from "next/server";
import { readDb, writeDb } from "@/lib/store";

export async function GET() {
  const db = readDb();
  return NextResponse.json([...db.sales].reverse());
}

export async function POST(request) {
  const body = await request.json();
  const db = readDb();
  const product = db.products.find((p) => p.id === body.productId);
  if (!product) return NextResponse.json({ error: "Product not found" }, { status: 404 });
  const qty = Number(body.qty) || 1;
  if (qty <= 0) return NextResponse.json({ error: "Quantity must be at least 1" }, { status: 400 });
  if (product.stock < qty) {
    return NextResponse.json({ error: `Only ${product.stock} in stock` }, { status: 400 });
  }
  // POS billing: reduce stock as soon as the sale is made.
  product.stock -= qty;
  const sale = {
    id: "s" + Date.now().toString(36),
    productId: product.id,
    productName: product.name,
    qty,
    price: product.salePrice,
    total: product.salePrice * qty,
    date: new Date().toISOString().slice(0, 10),
  };
  db.sales.push(sale);
  writeDb(db);
  return NextResponse.json(sale, { status: 201 });
}
