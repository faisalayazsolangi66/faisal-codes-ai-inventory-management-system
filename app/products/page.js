"use client";
import { useEffect, useState } from "react";

export default function Products() {
  const [products, setProducts] = useState([]);
  const [q, setQ] = useState("");
  const [form, setForm] = useState({ name: "", sku: "", purchasePrice: "", salePrice: "", stock: "", lowStockLevel: 5, unit: "piece" });

  const load = () => fetch("/api/products").then((r) => r.json()).then(setProducts);
  useEffect(load, []);

  const add = async (e) => {
    e.preventDefault();
    await fetch("/api/products", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(form) });
    setForm({ name: "", sku: "", purchasePrice: "", salePrice: "", stock: "", lowStockLevel: 5, unit: "piece" });
    load();
  };
  const remove = async (id) => {
    if (!confirm("Delete this product?")) return;
    await fetch(`/api/products/${id}`, { method: "DELETE" });
    load();
  };
  const shown = products.filter((p) => p.name.toLowerCase().includes(q.toLowerCase()) || p.sku.toLowerCase().includes(q.toLowerCase()));

  return (
    <>
      <h1>Products &amp; stock levels</h1>
      <input placeholder="Search products…" value={q} onChange={(e) => setQ(e.target.value)} style={{ width: "100%" }} />
      <form onSubmit={add}>
        <input required placeholder="Product name" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
        <input placeholder="SKU" value={form.sku} onChange={(e) => setForm({ ...form, sku: e.target.value })} />
        <input type="number" placeholder="Purchase price" value={form.purchasePrice} onChange={(e) => setForm({ ...form, purchasePrice: e.target.value })} />
        <input type="number" placeholder="Sale price" value={form.salePrice} onChange={(e) => setForm({ ...form, salePrice: e.target.value })} />
        <input type="number" placeholder="Stock qty" value={form.stock} onChange={(e) => setForm({ ...form, stock: e.target.value })} />
        <input type="number" placeholder="Low-stock level" value={form.lowStockLevel} onChange={(e) => setForm({ ...form, lowStockLevel: e.target.value })} />
        <button>Add product</button>
      </form>
      <table>
        <thead><tr><th>Product</th><th>SKU</th><th>Sale price</th><th>Stock</th><th>Status</th><th></th></tr></thead>
        <tbody>
          {shown.map((p) => (
            <tr key={p.id}>
              <td>{p.name}</td><td>{p.sku}</td><td>Rs {p.salePrice.toLocaleString()}</td><td>{p.stock} {p.unit}</td>
              <td>{p.stock <= p.lowStockLevel ? <span className="badge">Low stock</span> : <span className="ok">In stock</span>}</td>
              <td><button className="ghost" onClick={() => remove(p.id)}>Delete</button></td>
            </tr>
          ))}
        </tbody>
      </table>
    </>
  );
}
