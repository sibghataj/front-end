/**
 * CartPage.jsx — Shopping cart (/cart)
 *
 * Folder: src/pages/
 * Empty state → link home | Filled → CartItem list + OrderSummary
 */
import { Link } from "react-router-dom";
import { useSelector } from "react-redux";
import PageHeader from "../components/common/PageHeader";
import CartItem from "../components/cart/CartItem";
import OrderSummary from "../components/cart/OrderSummary";
import Footer from "../components/common/Footer";
import { selectCartItems } from "../store/cartSlice";

const CartPage = () => {
  const items = useSelector(selectCartItems);

  return (
    <div className="bg-background min-h-screen">
      <div className="max-w-[1600px] mx-auto px-md sm:px-lg lg:px-xl pt-md lg:pt-lg">
        <PageHeader />
      </div>

      <div className="page-container py-xl">
        <h1 className="heading-md mb-lg">Shopping Cart</h1>

        {items.length === 0 ? (
          <div className="text-center py-2xl">
            <p className="text-body text-textSecondary mb-md">Your cart is empty.</p>
            <Link to="/" className="btn-primary">
              Continue Shopping
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-lg">
            <div className="lg:col-span-2 space-y-md">
              {items.map((item) => (
                <CartItem key={item.slug} item={item} />
              ))}
            </div>
            <OrderSummary showCheckout />
          </div>
        )}
        <Footer />
      </div>
    </div>
  );
};

export default CartPage;
