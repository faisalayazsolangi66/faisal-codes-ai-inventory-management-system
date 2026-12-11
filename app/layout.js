import "./globals.css";

export const metadata = {
  title: "Inventory Management System — Faisal Codes AI",
  description: "Dashboard, products, low-stock alerts, POS billing and reports for a small shop. Built with AI.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <nav>
          <strong>📦 Inventory System</strong>
          <a href="/">Dashboard</a>
          <a href="/products">Products</a>
          <a href="/sales">Sales / POS</a>
          <a href="/reports">Reports</a>
        </nav>
        <main>{children}</main>
        <footer>Built with AI — Faisal Codes AI · youtube.com/@faisalcodesai</footer>
      </body>
    </html>
  );
}
