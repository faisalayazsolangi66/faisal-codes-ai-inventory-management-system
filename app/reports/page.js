import { readDb } from "@/lib/store";

export default function Reports() {
  const db = readDb();
  const stockValue = db.products.reduce((s, p) => s + p.purchasePrice * p.stock, 0);
  const byProduct = {};
  for (const s of db.sales) {
    byProduct[s.productId] = byProduct[s.productId] || { name: s.productName, qty: 0, revenue: 0 };
    byProduct[s.productId].qty += s.qty;
    byProduct[s.productId].revenue += s.total;
  }
  const top = Object.values(byProduct).sort((a, b) => b.revenue - a.revenue);
  const byDay = {};
  for (const s of db.sales) byDay[s.date] = (byDay[s.date] || 0) + s.total;
  const days = Object.entries(byDay).map(([date, total]) => ({ date, total })).sort((a, b) => a.date.localeCompare(b.date));
  return (
    <>
      <h1>Reports</h1>
      <div className="cards">
        <div className="card"><span>Total stock value (cost)</span><b>Rs {stockValue.toLocaleString()}</b></div>
        <div className="card"><span>Total revenue (seed sales)</span><b>Rs {db.sales.reduce((s, x) => s + x.total, 0).toLocaleString()}</b></div>
      </div>
      <h2>Top products by revenue</h2>
      <table>
        <thead><tr><th>Product</th><th>Qty sold</th><th>Revenue</th></tr></thead>
        <tbody>
          {top.map((t) => (
            <tr key={t.name}><td>{t.name}</td><td>{t.qty}</td><td>Rs {t.revenue.toLocaleString()}</td></tr>
          ))}
        </tbody>
      </table>
      <h2>Sales by day</h2>
      <table>
        <thead><tr><th>Date</th><th>Total</th></tr></thead>
        <tbody>
          {days.map((d) => (
            <tr key={d.date}><td>{d.date}</td><td>Rs {d.total.toLocaleString()}</td></tr>
          ))}
        </tbody>
      </table>
    </>
  );
}
