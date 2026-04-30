import { NextResponse } from "next/server";
import { checkoutBodySchema, createOrderFromCheckoutBody } from "@/lib/order-create-shared";

export async function POST(req: Request) {
  let json: unknown;
  try {
    json = await req.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON body" }, { status: 400 });
  }

  const parsed = checkoutBodySchema.safeParse(json);
  if (!parsed.success) {
    return NextResponse.json(
      { error: "Validation failed", details: parsed.error.flatten() },
      { status: 400 },
    );
  }

  try {
    const { orderId } = await createOrderFromCheckoutBody(parsed.data, { allowInactiveProducts: false });
    return NextResponse.json({ orderId });
  } catch (e) {
    const code = e instanceof Error ? e.message : "";
    if (code === "PRODUCT_UNAVAILABLE" || code === "INVALID_PRODUCT") {
      return NextResponse.json({ error: "One or more products are unavailable" }, { status: 400 });
    }
    console.error("createOrderFromCheckoutBody", e);
    return NextResponse.json({ error: "Could not create order" }, { status: 500 });
  }
}
