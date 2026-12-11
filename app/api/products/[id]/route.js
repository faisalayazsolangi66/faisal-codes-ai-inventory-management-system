import { NextResponse } from "next/server";
import { readDb, writeDb } from "@/lib/store";

export async function PUT(request, { params }) {
  const body = await request.json();
  const db = readDb();
  const product = db.products.find((p) => p.id === params.id);
  if (!product) return NextResponse.json({ error: "Not found" }, { status: 404 });
  Object.assign(product, {
    name: body.name ?? product.name,
    sku: body.sku ?? product.sku,
    purchasePrice: body.purchasePrice !== undefined ? Number(body.purchasePrice) : product.purchasePrice,
    salePrice: body.salePrice !== undefined ? Number(body.salePrice) : product.salePrice,
    stock: body.stock !== undefined ? Number(body.stock) : product.stock,
    lowStockLevel: body.lowStockLevel !== undefined ? Number(body.lowStockLevel) : product.lowStockLevel,
    unit: body.unit ?? product.unit,
  });
  writeDb(db);
  return NextResponse.json(product);
}

export async function DELETE(_request, { params }) {
  const db = readDb();
  db.products = db.products.filter((p) => p.id !== params.id);
  writeDb(db);
  return NextResponse.json({ ok: true });
}
