# Week 4 — E-Commerce Storefront (Northloom Goods)

A modern, responsive e-commerce storefront powered by [FakeStoreAPI](https://fakestoreapi.com/) for **Week 4** of the **Datheon Full Stack Web Development Internship**.

---

## Features

- **Live Catalog Integration:** Fetches products, images, ratings, categories, and descriptions via `fetch` (`async/await`) in [`src/services/productService.js`](./src/services/productService.js).
- **Search, Category Filtering & Sorting:**
  - Filter by `All Products`, `Electronics`, `Jewelry`, `Men's Clothing`, and `Women's Clothing`
  - Live keyword search across product titles and descriptions
  - Sort by Featured, Price (Low to High / High to Low), and Top Rated
  - Clear filters control and empty/error/skeleton loading states
- **Product Quick View Modal:** Detailed view with full description, customer ratings, and multi-quantity add-to-cart.
- **Persistent Slide-Out Shopping Cart:**
  - Context-managed cart persisted to `localStorage`
  - Live item count badge in header
  - Increment, decrement, and remove controls
  - Free-shipping progress indicator (free over $100)
  - Itemized Subtotal, Estimated Tax (8%), Shipping, and Final Total
- **Simulated Checkout Flow:** Validated customer information form (no real payment/card details collected), itemized order summary, and order confirmation screen.

---

## Technologies Used

- React 19 (Context API + Hooks)
- Vite 6
- JavaScript (ES6+)
- FakeStoreAPI (`https://fakestoreapi.com/products`)
- CSS3 (Responsive Grid, Flexbox, Drawer & Modal UI)
- Lucide React Icons

---

## Getting Started

```bash
cd Week-4-Ecommerce-Store
npm install
npm run dev
```

The development server runs at `http://localhost:5176`.

### Production Build

```bash
npm run build
npm run preview
```

---

## Deployment on Vercel

1. Import the `Datheon_Full_Stack_Web_Development_Internship` repository in Vercel.
2. Set **Root Directory** to `Week-4-Ecommerce-Store`.
3. Configure build settings:
   - **Framework Preset:** `Vite`
   - **Install Command:** `npm install`
   - **Build Command:** `npm run build`
   - **Output Directory:** `dist`
4. Deploy.
