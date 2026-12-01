# Smart Cart — Full-Stack E-Commerce Platform with Payment Gateway

A full-stack e-commerce web application for **Cool Stuff** (premium protein spreads), featuring interactive scroll-driven 3D jar animations, a slide-out smart shopping cart, multi-step checkout, and a Node.js backend integrated with the **Razorpay** payment gateway.

---

## Features

- **Scroll-Driven 3D Jar Animations:** HTML5 `<canvas>` + Framer Motion frame-sequence animations across 3 product flavors (`Cream Chocolate`, `Dark Chocolate`, and `Hazelnut` / `public/images/{chocolate,dark,hazelnut}`).
- **Smart Shopping Cart:** Slide-out cart sidebar (`CartSidebar`) with item quantity controls, live subtotal calculation, and checkout routing.
- **Razorpay Payment Integration:**
  - Lightweight native Node.js backend ([`server.js`](server.js)) exposing `POST /create-order` on `http://127.0.0.1:3001` to securely create Razorpay orders via `api.razorpay.com/v1/orders`.
  - Dynamic Razorpay Checkout SDK (`checkout.js`) integration on the frontend with order confirmation screen.
- **Dual Frontend Architecture:**
  - **Standalone SPA ([`index.html`](index.html)):** Self-contained React + Framer Motion + Tailwind CSS single-page app with full Razorpay checkout flow.
  - **Next.js 14 + TypeScript App (`app/`, `components/`, `context/`, `data/`):** Modular Next.js App Router implementation using React Context (`CartContext`) and Tailwind CSS.

---

## Tech Stack

- **Frontend:** Next.js 14 (`next@14.2.3`), React 18, TypeScript, Tailwind CSS, Framer Motion, Lucide React
- **Backend:** Node.js (`http` & `https` native modules)
- **Payments:** Razorpay Orders API & Checkout SDK

---

## Project Structure

```text
├── app/                   # Next.js App Router pages & global styles
├── components/            # Modular React components (Navbar, CartSidebar, ProductJarScroll, etc.)
├── context/               # React Context for global cart state (CartContext.tsx)
├── data/                  # Product catalog & theme metadata (products.ts)
├── public/images/         # 200-frame image sequences per flavor (chocolate, dark, hazelnut)
├── assets/                # Raw scroll animation frame assets
├── index.html             # Standalone React SPA with Razorpay checkout
├── server.js              # Node.js Razorpay order creation server (port 3001)
├── package.json           # Dependencies & Next.js scripts
└── project_summary.md     # Detailed architecture notes
```

---

## Getting Started

### 1. Clone the repository

```bash
git clone https://github.com/stromberg007/smart-cart-full-stack-E-com-platform-with-payment-gateway.git
cd smart-cart-full-stack-E-com-platform-with-payment-gateway
```

### 2. Configure Razorpay API Keys

Generate Test API Keys from the [Razorpay Dashboard](https://dashboard.razorpay.com/) (**Account Settings → API Keys**) and export them in your environment before starting the backend:

```bash
export RAZORPAY_KEY_ID="your_razorpay_key_id"
export RAZORPAY_KEY_SECRET="your_razorpay_key_secret"
```

### 3. Start the Payment Backend (`server.js`)

```bash
node server.js
```

The server listens on `http://127.0.0.1:3001` (`POST /create-order`).

### 4. Run the Frontend

**Option A — Next.js Dev Server:**

```bash
npm install
npm run dev
```

Open `http://localhost:3000` in your browser.

**Option B — Standalone SPA:**

Serve the root directory with any static server (e.g. `npx serve .`) and open `index.html`.
