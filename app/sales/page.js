"use client";
import { useEffect, useState } from "react";

export default function Sales() {
  const [products, setProducts] = useState([]);
  const [sales, setSales] = useState([]);
  const [productId, setProductId] = useState("");
  const [qty, setQty] = useState(1);
  const [msg, setMsg] = useState("");

  const load = () => {
    fetch("/api/products").then((r) => r.json()).then((ps) => { setProducts(ps); if (ps.length && !productId) setProductId(ps[0].id); });
    fetch("/api/sales").then((r) => r.json()).then(setSales);
  };
  useEffect(load, []);

  const sell = async (e) => {
    e.preventDefault();
    const res = await fetch("/api/sales", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ productId, qty }) });
    const data = await res.json();
    if (!res.ok) { setMsg("❌ " + (data.error || "Sale failed")); return; }
    setMsg(`✅ Bill: ${data.productName} × ${data.qty} = Rs ${data.total.toLocaleString()}`);
    load();
  };
  const selected = products.find((p) => p.id === productId);

  return (
    <>
      <h1>Sales / POS billing</h1>
      <form onSubmit={sell}>
        <select value={productId} onChange={(e) => setProductId(e.target.value)}>
          {products.map((p) => <option key={p.id} value={p.id}>{p.name} — Rs {p.salePrice} ({p.stock} in stock)</option>)}
        </select>
        <input type="number" min="1" value={qty} onChange={(e) => setQty(e.target.value)} style={{ width: 90 }} />
        <button>Charge Rs {selected ? (selected.salePrice * (Number(qty) || 0)).toLocaleString() : 0}</button>
      </form>
      {msg && <p>{msg}</p>}
      <h2>Sales so far</h2>
      <table>
        <thead><tr><th>Date</th><th>Product</th><th>Qty</th><th>Price</th><th>Total</th></tr></thead>
        <tbody>
          {sales.map((s) => (
            <tr key={s.id}><td>{s.date}</td><td>{s.productName}</td><td>{s.qty}</td><td>Rs {s.price.toLocaleString()}</td><td>Rs {s.total.toLocaleString()}</td></tr>
          ))}
        </tbody>
      </table>
    </>
  );
}
