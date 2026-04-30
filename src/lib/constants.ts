/** Stored as strings in SQLite — keep in sync with order API validation */

export const ORDER_STATUSES = [
  "PENDING",
  "CONFIRMED",
  "PREPARING",
  "OUT_FOR_DELIVERY",
  "COMPLETED",
  "CANCELLED",
] as const;

export type OrderStatus = (typeof ORDER_STATUSES)[number];

export const PAYMENT_METHODS = ["COD", "UPI", "OTHER"] as const;

export type PaymentMethod = (typeof PAYMENT_METHODS)[number];

export const PAYMENT_STATUSES = [
  "PENDING",
  "AWAITING_VERIFICATION",
  "PAID",
  "REFUNDED",
] as const;

export type PaymentStatus = (typeof PAYMENT_STATUSES)[number];

/** Order-level box presentation hint (fulfillment); cart lines still set weight per item. */
export const BOX_SIZE_OPTIONS = ["as_in_cart", "standard", "nova"] as const;

export type BoxSizeOption = (typeof BOX_SIZE_OPTIONS)[number];
