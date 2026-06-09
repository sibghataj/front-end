/**
 * store/index.js — The app's shared memory
 *
 * Redux holds data that multiple pages need at once (like the shopping cart).
 * This file creates that store and plugs in the cart reducer.
 */
import { configureStore } from "@reduxjs/toolkit";
import cartReducer from "./cartSlice";

const store = configureStore({
  reducer: { cart: cartReducer },
});

export default store;
