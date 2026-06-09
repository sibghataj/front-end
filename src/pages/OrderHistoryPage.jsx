
import { useMemo, useState } from "react";
import AccountLayout from "../components/account/AccountLayout";
import OrderCard from "../components/account/OrderCard";
import { orderHistory, orderStatuses } from "../data/orders";

const OrderHistoryPage = () => {
  const [filter, setFilter] = useState("All");

  const filteredOrders = useMemo(() => {
    if (filter === "All") return orderHistory;
    return orderHistory.filter((o) => o.status === filter);
  }, [filter]);

  return (
    <AccountLayout
      title="Order History"
      subtitle="View and track all your Nexora purchases."
    >
      {/* Status filter pills */}
      <div className="flex gap-sm overflow-x-auto pb-md mb-lg scrollbar-hide">
        {orderStatuses.map((status) => (
          <button
            key={status}
            type="button"
            onClick={() => setFilter(status)}
            className={`account-filter ${filter === status ? "account-filter--active" : ""}`}
          >
            {status}
            {status !== "All" && (
              <span className="ml-xs opacity-70">
                ({orderHistory.filter((o) => o.status === status).length})
              </span>
            )}
            {status === "All" && (
              <span className="ml-xs opacity-70">({orderHistory.length})</span>
            )}
          </button>
        ))}
      </div>

      {filteredOrders.length === 0 ? (
        <div className="account-card text-center py-2xl">
          <p className="text-body text-textSecondary">No orders found for this filter.</p>
        </div>
      ) : (
        <div className="space-y-lg">
          {filteredOrders.map((order) => (
            <OrderCard key={order.id} order={order} />
          ))}
        </div>
      )}
    </AccountLayout>
  );
};

export default OrderHistoryPage;
