/**
 * price.js — Small helpers for money formatting
 *
 * Products store prices as strings like "$24.00".
 * These functions convert that to numbers for math, and back to nice display text.
 */

/** Turn "$24.00" into 24 — safe for calculations */
export const parsePrice = (priceLabel) => {
  if (typeof priceLabel === "number") return priceLabel;
  return parseFloat(String(priceLabel).replace(/[^0-9.]/g, "")) || 0;
};

/** Turn 24 into "$24.00" — nice for showing totals */
export const formatPrice = (amount) => `$${amount.toFixed(2)}`;
