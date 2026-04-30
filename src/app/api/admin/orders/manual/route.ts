import { NextResponse } from "next/server";
import {
  adminManualBodySchema,
  createOrderFromCheckoutBody,
  type CheckoutBody,
} from "@/lib/order-create-shared";
import { ensureAdmin } from "@/lib/admin-api";
import type { OrderStatus, PaymentStatus } from "@/lib/constants";

export async function POST(req: Request) {
  const gate = await ensureAdmin();
  if (gate) return gate;

  let json: unknown;
  try {
    json = await req.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON" }, { status: 400 });
  }

  const parsed = adminManualBodySchema.safeParse(json);
  if (!parsed.success) {
    return NextResponse.json(
      { error: "Validation failed", details: parsed.error.flatten() },
      { status: 400 },
    );
  }

  const {
    orderStatus,
    paymentStatus,
    paymentReference,
    sendNotifications,
    allowInactiveProducts,
    ...checkout
  } = parsed.data;

  try {
    const { orderId } = await createOrderFromCheckoutBody(checkout as CheckoutBody, {
      allowInactiveProducts: allowInactiveProducts ?? true,
      orderStatus: orderStatus as OrderStatus | undefined,
      paymentStatus: paymentStatus as PaymentStatus | undefined,
      paymentReference: paymentReference ?? undefined,
      sendNotifications: sendNotifications ?? true,
    });
    return NextResponse.json({ orderId });
  } catch (e) {
    const code = e instanceof Error ? e.message : "";
    if (code === "PRODUCT_UNAVAILABLE" || code === "INVALID_PRODUCT") {
      return NextResponse.json({ error: "One or more products are unavailable" }, { status: 400 });
    }
    console.error(e);
    return NextResponse.json({ error: "Could not create order" }, { status: 500 });
  }
}
