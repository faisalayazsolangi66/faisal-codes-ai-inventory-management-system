# Inventory Management System — built with AI

The working project for **Faisal Codes AI** long video #5:
**"Build a Complete Inventory Management System with AI (Full Tutorial) | Next.js, Laravel & MERN"**
— https://www.youtube.com/@faisalcodesai

A complete starter inventory system for a small shop, built with Next.js
(App Router). No database setup needed — products and sales live in
`data/db.json`, so it runs anywhere with Node.js.

## What it does

- **Dashboard** — total products, stock value, low-stock count, today's
  sales, and recent sales at a glance
- **Products** — add, edit, search and delete products, with SKU, purchase
  price, sale price, stock quantity and a low-stock level per product
- **Low-stock alerts** — every product at or below its low-stock level is
  flagged on the dashboard and listed on the Products page
- **Sales / POS billing** — pick a product and quantity, create a sale;
  stock is reduced automatically and a bill total is shown
- **Reports** — top products by revenue and quantity, sales by day, and
  total stock value

## Run it

```bash
npm install
npm run dev
```

Then open http://localhost:3000

For a production build:

```bash
npm run build
npm start
```

## Try it

1. Open the **Dashboard** — note the low-stock alerts (Tea and Sugar
   start below their low-stock level on purpose, so you can see the alerts).
2. Go to **Products** and add a product, or edit a stock quantity.
3. Go to **Sales / POS**, sell a few units of something, and watch the
   stock drop and the sale appear on the Dashboard and in **Reports**.

## Project structure

```
app/
  page.js            Dashboard
  products/page.js   Product list + add / edit / delete
  sales/page.js      POS billing
  reports/page.js    Top products, sales by day, stock value
  api/
    products/route.js        GET / POST products
    products/[id]/route.js   PUT / DELETE one product
    sales/route.js           GET / POST sales (POST reduces stock)
    stats/route.js           Dashboard + report numbers
lib/store.js         Tiny JSON-file store (data/db.json)
data/db.json         Seed products + sales
```

## Built with

Next.js, React — the same stack shown in the video. The video walks
through the exact prompt used to generate this system with AI, then the
dashboard, products, low-stock alerts, POS billing, reports and deploy.

Made by Faisal Ayaz Solangi — https://www.codingsolution24.com
