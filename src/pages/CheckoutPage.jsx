/**
 * CheckoutPage.jsx — Shipping form + order summary (/checkout)
 *
 * Folder: src/pages/
 * Redirects to cart if empty; clears cart on successful "Place Order"
 */
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import PageHeader from "../components/common/PageHeader";
import OrderSummary from "../components/cart/OrderSummary";
import Footer from "../components/common/Footer";
import { selectCartItems, clearCart } from "../store/cartSlice";

const CheckoutPage = () => {
  const items = useSelector(selectCartItems);
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const [placed, setPlaced] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    dispatch(clearCart());
    setPlaced(true);
  };

  if (!items.length && !placed) {
    navigate("/cart");
    return null;
  }

  return (
    <div className="bg-background min-h-screen">
      <div className="max-w-[1600px] mx-auto px-md sm:px-lg lg:px-xl pt-md lg:pt-lg">
        <PageHeader />
      </div>
      <div className="page-container py-xl">
        {placed ? (
          <div className="text-center py-2xl">
            <h1 className="heading-md mb-sm">Order Placed Successfully!</h1>
            <p className="text-body text-textSecondary mb-lg">Thank you for shopping with Nexora.</p>
            <button type="button" onClick={() => navigate("/")} className="btn-primary">
              Back to Home
            </button>
          </div>
        ) : (
          <>
            <h1 className="heading-md mb-lg">Checkout</h1>
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-lg">
              <form onSubmit={handleSubmit} className="lg:col-span-2 space-y-md">
                <div className="bg-surface rounded-card p-lg shadow-sm space-y-md">
                  <h2 className="heading-md">Shipping Information</h2>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-md">
                    <input required placeholder="First Name" className="input-field" />
                    <input required placeholder="Last Name" className="input-field" />
                  </div>
                  <input required placeholder="Email" type="email" className="input-field" />
                  <input required placeholder="Address" className="input-field" />
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-md">
                    <input required placeholder="City" className="input-field" />
                    <input required placeholder="State" className="input-field" />
                    <input required placeholder="ZIP" className="input-field" />
                  </div>
                </div>
                <button type="submit" className="btn-primary w-full">
                  Place Order
                </button>
              </form>
              <OrderSummary />
            </div>
          </>
        )}
        <Footer />
      </div>
    </div>
  );
};

export default CheckoutPage;
