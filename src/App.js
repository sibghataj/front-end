/**
 * App.js — Main router: connects URLs to pages
 *
 * PROJECT STRUCTURE (nexora-frontend/)
 * ─────────────────────────────────────
 * public/
 *   index.html          → HTML shell
 *   assets/             → Static images & icons
 *
 * src/
 *   components/
 *     common/           → Shared layout (Header, Footer, Navbar, CategorySidebar, PageHeader)
 *     products/         → Home page product sections & product detail UI
 *     cart/             → Cart item row & order summary box
 *     account/          → Profile & order history layout pieces
 *   pages/              → Full pages (one file per route)
 *   data/               → Static product, user, and order data
 *   store/              → Redux cart state
 *   utils/              → Price helpers
 *   App.js              → Routes (this file)
 *   index.js            → App entry point
 *   index.css           → Global styles & design tokens
 */
import { BrowserRouter, Routes, Route } from "react-router-dom";
import HomePage from "./pages/HomePage";
import ProductDetailPage from "./pages/ProductDetailPage";
import CartPage from "./pages/CartPage";
import CheckoutPage from "./pages/CheckoutPage";
import ProfilePage from "./pages/ProfilePage";
import OrderHistoryPage from "./pages/OrderHistoryPage";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/product/:slug" element={<ProductDetailPage />} />
        <Route path="/cart" element={<CartPage />} />
        <Route path="/checkout" element={<CheckoutPage />} />
        <Route path="/profile" element={<ProfilePage />} />
        <Route path="/orders" element={<OrderHistoryPage />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
