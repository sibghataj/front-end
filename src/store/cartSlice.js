/**
 * cartSlice.js — Everything about the shopping cart
 *
 * This is where cart logic lives: adding items, changing quantities,
 * removing items, and calculating totals. Any component can read or
 * update the cart through the helpers and actions exported here.
 */
import { createSlice } from "@reduxjs/toolkit";
import { parsePrice } from "../utils/price";

// --- Selectors: easy ways to read cart data from anywhere ---

/** All items currently in the cart */
export const selectCartItems = (state) => state.cart.items;

/** Total number of items (e.g. 3 products with qty 2 each = 6) */
export const selectCartCount = (state) =>
  state.cart.items.reduce((t, i) => t + i.quantity, 0);

/** Sum of all item prices before shipping */
export const selectCartSubtotal = (state) =>
  state.cart.items.reduce((t, i) => t + i.price * i.quantity, 0);

/** $5 shipping fee, unless the order is $50+ then it's free */
export const selectCartShipping = (state) => {
  const sub = selectCartSubtotal(state);
  if (!state.cart.items.length) return 0;
  return sub >= 50 ? 0 : 5;
};

/** Subtotal + shipping = what the customer actually pays */
export const selectCartTotal = (state) =>
  selectCartSubtotal(state) + selectCartShipping(state);

// --- Slice: the cart state and the actions that change it ---

const cartSlice = createSlice({
  name: "cart",
  initialState: { items: [] },
  reducers: {
    /** Add a product — if it's already in the cart, just bump the quantity */
    addToCart: (state, { payload }) => {
      const { slug, name, img, price, quantity = 1 } = payload;
      const existing = state.items.find((i) => i.slug === slug);
      if (existing) existing.quantity += quantity;
      else
        state.items.push({
          slug,
          name,
          img,
          priceLabel: price, // keeps "$24.00" for display
          price: parsePrice(price), // converts to 24 for math
          quantity,
        });
    },

    /** Remove a product completely by its slug */
    removeFromCart: (state, { payload }) => {
      state.items = state.items.filter((i) => i.slug !== payload);
    },

    /** Change how many of one item — quantity 0 removes it */
    updateQuantity: (state, { payload }) => {
      const { slug, quantity } = payload;
      const item = state.items.find((i) => i.slug === slug);
      if (!item) return;
      if (quantity <= 0) state.items = state.items.filter((i) => i.slug !== slug);
      else item.quantity = quantity;
    },

    /** Wipe the cart — used after placing an order */
    clearCart: (state) => {
      state.items = [];
    },
  },
});

export const { addToCart, removeFromCart, updateQuantity, clearCart } =
  cartSlice.actions;
export default cartSlice.reducer;
