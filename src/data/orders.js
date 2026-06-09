/**
 * orders.js — Demo order history for the Orders page
 *
 * Folder: src/data/
 * Each order pulls product info from products.js by slug
 */
import { allProducts } from "./products";

const bySlug = (slug) => allProducts.find((p) => p.slug === slug);

export const orderHistory = [
  {
    id: "NXR-10482",
    date: "2026-03-28",
    status: "Delivered",
    shipping: 0,
    items: [
      { ...bySlug("eos-losion"), quantity: 2 },
      { ...bySlug("dove-shampoo"), quantity: 1 },
    ],
  },
  {
    id: "NXR-10391",
    date: "2026-03-15",
    status: "Delivered",
    shipping: 5,
    items: [
      { ...bySlug("playsation-5-joystick"), quantity: 1 },
      { ...bySlug("vl-ladies-hand-bag"), quantity: 1 },
    ],
  },
  {
    id: "NXR-10244",
    date: "2026-02-22",
    status: "Shipped",
    shipping: 0,
    items: [
      { ...bySlug("fogg-body-sprey"), quantity: 1 },
      { ...bySlug("maybelline-lash"), quantity: 2 },
      { ...bySlug("vitamin-c"), quantity: 1 },
    ],
  },
  {
    id: "NXR-10108",
    date: "2026-02-05",
    status: "Processing",
    shipping: 5,
    items: [{ ...bySlug("hydro-silk"), quantity: 1 }],
  },
  {
    id: "NXR-09956",
    date: "2026-01-18",
    status: "Delivered",
    shipping: 0,
    items: [
      { ...bySlug("fogg-body-sprey-2"), quantity: 1 },
      { ...bySlug("eos-losion"), quantity: 1 },
    ],
  },
];

export const getOrderTotal = (order) => {
  const subtotal = order.items.reduce((sum, item) => {
    const price = parseFloat(String(item.price).replace(/[^0-9.]/g, "")) || 0;
    return sum + price * item.quantity;
  }, 0);
  return subtotal + order.shipping;
};

export const orderStatuses = ["All", "Delivered", "Shipped", "Processing"];
