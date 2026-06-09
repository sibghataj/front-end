/**
 * OrderCard.jsx — One past order with items, status badge, actions
 *
 * Folder: src/components/account/
 * Data comes from src/data/orders.js
 */
import { Link } from "react-router-dom";
import { getOrderTotal } from "../../data/orders";
import { formatPrice } from "../../utils/price";

const statusStyles = {
  Delivered: "account-badge account-badge--delivered",
  Shipped: "account-badge account-badge--shipped",
  Processing: "account-badge account-badge--processing",
};

const OrderCard = ({ order }) => {
  const total = getOrderTotal(order);
  const formattedDate = new Date(order.date).toLocaleDateString("en-US", {
    year: "numeric",
    month: "short",
    day: "numeric",
  });

  return (
    <article className="account-card">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-md mb-md">
        <div>
          <p className="text-small text-textSecondary">Order ID</p>
          <p className="product-title">{order.id}</p>
          <p className="text-small mt-xs">{formattedDate}</p>
        </div>
        <div className="flex items-center gap-md sm:flex-col sm:items-end">
          <span className={statusStyles[order.status] || "account-badge"}>
            {order.status}
          </span>
          <p className="product-price">{formatPrice(total)}</p>
        </div>
      </div>

      <div className="space-y-sm">
        {order.items.map((item) => (
          <div key={`${order.id}-${item.slug}`} className="flex items-center gap-md py-sm border-t border-border first:border-0 first:pt-0">
            <img
              src={item.img}
              alt={item.name}
              className="w-14 h-14 object-contain rounded-card bg-surface border border-border shrink-0"
            />
            <div className="flex-1 min-w-0">
              <p className="product-title truncate">{item.name}</p>
              <p className="text-small">Qty: {item.quantity}</p>
            </div>
            <p className="product-price shrink-0">{item.price}</p>
          </div>
        ))}
      </div>

      <div className="flex flex-col sm:flex-row gap-sm mt-md pt-md border-t border-border">
        <button type="button" className="btn-outline flex-1 sm:flex-none">
          Track Order
        </button>
        <Link to={`/product/${order.items[0]?.slug}`} className="btn-primary flex-1 sm:flex-none text-center">
          Buy Again
        </Link>
      </div>
    </article>
  );
};

export default OrderCard;
