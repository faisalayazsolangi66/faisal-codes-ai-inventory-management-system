import { readDb, lowStockProducts } from "@/lib/store";

export default function Dashboard() {
  const db = readDb();
  const today = new Date().toISOString().slice(0, 10);
  const stockValue = db.products.reduce((s, p) => s + p.purchasePrice * p.stock, 0);
  const low = lowStockProducts(db.products);
  const todaysSales = db.sales.filter((s) => s.date === today);
  const todaysTotal = todaysSales.reduce((s, x) => s + x.total, 0);
  const recent = [...db.sales].reverse().slice(0, 5);
  return (
    <>
      <h1>Dashboard</h1>
      <div className="cards">
        <div className="card"><span>Total products</span><b>{db.products.length}</b></div>
        <div className="card"><span>Stock value (cost)</span><b>Rs {stockValue.toLocaleString()}</b></div>
        <div className="card"><span>Low-stock items</span><b>{low.length}</b></div>
        <div className="card"><span>Today&apos;s sales</span><b>Rs {todaysTotal.toLocaleString()}</b></div>
      </div>
      {low.length > 0 && (
        <div className="alert">
          ⚠️ Low stock: {low.map((p) => `${p.name} (${p.stock} left, reorder at ${p.lowStockLevel})`).join(" · ")}
        </div>
      )}
      <h2>Recent sales</h2>
      <table>
        <thead><tr><th>Date</th><th>Product</th><th>Qty</th><th>Total</th></tr></thead>
        <tbody>
          {recent.map((s) => (
            <tr key={s.id}><td>{s.date}</td><td>{s.productName}</td><td>{s.qty}</td><td>Rs {s.total.toLocaleString()}</td></tr>
          ))}
        </tbody>
      </table>
    </>
  );
}
