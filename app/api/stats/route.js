import { NextResponse } from "next/server";
import { readDb, lowStockProducts } from "@/lib/store";

export async function GET() {
  const db = readDb();
  const today = new Date().toISOString().slice(0, 10);
  const stockValue = db.products.reduce((sum, p) => sum + p.purchasePrice * p.stock, 0);
  const todaysSales = db.sales.filter((s) => s.date === today);
  const byProduct = {};
  for (const s of db.sales) {
    byProduct[s.productId] = byProduct[s.productId] || { name: s.productName, qty: 0, revenue: 0 };
    byProduct[s.productId].qty += s.qty;
    byProduct[s.productId].revenue += s.total;
  }
  const topProducts = Object.values(byProduct).sort((a, b) => b.revenue - a.revenue);
  const byDay = {};
  for (const s of db.sales) {
    byDay[s.date] = (byDay[s.date] || 0) + s.total;
  }
  const salesByDay = Object.entries(byDay).map(([date, total]) => ({ date, total })).sort((a, b) => a.date.localeCompare(b.date));
  return NextResponse.json({
    totalProducts: db.products.length,
    stockValue,
    lowStock: lowStockProducts(db.products),
    lowStockCount: lowStockProducts(db.products).length,
    todaysSalesTotal: todaysSales.reduce((sum, s) => sum + s.total, 0),
    todaysSalesCount: todaysSales.length,
    recentSales: [...db.sales].reverse().slice(0, 5),
    topProducts,
    salesByDay,
  });
}
