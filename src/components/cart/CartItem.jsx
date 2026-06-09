/**
 * CartItem.jsx — One line in the shopping cart
 *
 * Folder: src/components/cart/
 * Shows image, name, price, +/- quantity, remove button
 */
import { useDispatch } from "react-redux";
import { removeFromCart, updateQuantity } from "../../store/cartSlice";
import { formatPrice } from "../../utils/price";

const CartItem = ({ item }) => {
  const dispatch = useDispatch();

  return (
    <div className="bg-surface rounded-card p-md shadow-sm flex gap-md items-center">
      <img
        src={item.img}
        alt={item.name}
        className="w-20 h-20 object-cover rounded-card"
      />
      <div className="flex-1 min-w-0">
        <h3 className="product-title truncate">{item.name}</h3>
        <p className="product-price text-primary">{item.priceLabel}</p>
      </div>
      <div className="flex items-center gap-sm">
        <button
          onClick={() =>
            dispatch(updateQuantity({ slug: item.slug, quantity: item.quantity - 1 }))
          }
          className="qty-btn"
        >
          −
        </button>
        <span className="w-8 text-center text-body font-medium">{item.quantity}</span>
        <button
          onClick={() =>
            dispatch(updateQuantity({ slug: item.slug, quantity: item.quantity + 1 }))
          }
          className="qty-btn"
        >
          +
        </button>
      </div>
      <p className="product-price w-20 text-right">{formatPrice(item.price * item.quantity)}</p>
      <button
        onClick={() => dispatch(removeFromCart(item.slug))}
        className="text-small hover:text-red-500 transition-all"
      >
        Remove
      </button>
    </div>
  );
};

export default CartItem;
