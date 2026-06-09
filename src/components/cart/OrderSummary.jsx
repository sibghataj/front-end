/**
 * OrderSummary.jsx — Subtotal, shipping, total (reads from Redux cart)
 *
 * Folder: src/components/cart/
 * Used on CartPage and CheckoutPage
 * Free shipping when subtotal ≥ $50
 */
import { Link } from "react-router-dom";
import { useSelector } from "react-redux";
import {
  selectCartSubtotal,
  selectCartShipping,
  selectCartTotal,
} from "../../store/cartSlice";
import { formatPrice } from "../../utils/price";

const OrderSummary = ({ showCheckout = false }) => {
  const subtotal = useSelector(selectCartSubtotal);
  const shipping = useSelector(selectCartShipping);
  const total = useSelector(selectCartTotal);

  return (
    <div className="bg-surface rounded-card p-lg shadow-sm h-fit">
      <h2 className="heading-md mb-md">Order Summary</h2>

      <div className="space-y-sm text-small">
        <div className="flex justify-between">
          <span>Subtotal</span>
          <span>{formatPrice(subtotal)}</span>
        </div>
        <div className="flex justify-between">
          <span>Shipping</span>
          <span>{shipping === 0 ? "Free" : formatPrice(shipping)}</span>
        </div>
        {subtotal > 0 && subtotal < 50 && (
          <p className="text-small">Free shipping on orders over $50</p>
        )}
        <div className="flex justify-between product-price pt-sm border-t border-border">
          <span>Total</span>
          <span>{formatPrice(total)}</span>
        </div>
      </div>

      {showCheckout && (
        <Link to="/checkout" className="btn-primary w-full mt-md text-center">
          Proceed to Checkout
        </Link>
      )}
    </div>
  );
};

export default OrderSummary;
