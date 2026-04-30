import type { Order, OrderItem, Product } from "@prisma/client";
import { sendWhatsAppViaCallMeBotToNumber } from "@/lib/notifications";
import { formatEtbFromMinor } from "@/lib/format";
import { normalizePhoneE164NoPlus } from "@/lib/phone-normalize";

export type OrderWithItems = Order & {
  items: (OrderItem & { product: Product })[];
};

function customerNotifyEnabled(): boolean {
  if (process.env.NOTIFY_CUSTOMER_VIA_WHATSAPP === "false") return false;
  return Boolean(process.env.WHATSAPP_CALLMEBOT_APIKEY);
}

export async function notifyCustomerOrderReceived(order: OrderWithItems): Promise<void> {
  if (!customerNotifyEnabled()) return;
  const phone = normalizePhoneE164NoPlus(order.phone);
  if (!phone) {
    console.warn("[customer-notify] Could not normalize phone for order", order.id);
    return;
  }

  const ref = order.id.slice(0, 8).toUpperCase();
  const text =
    `Velvet Bloom: We received your order ${ref}. ` +
    `Total ${formatEtbFromMinor(order.totalCents)}. ` +
    `We'll reach out on this number about delivery and payment if needed. Thank you!`;

  await sendWhatsAppViaCallMeBotToNumber(phone, text).catch((e) =>
    console.error("[customer-notify] order received", e),
  );
}

const STATUS_CUSTOMER_COPY: Partial<Record<string, string>> = {
  CONFIRMED: "Your order is confirmed. We're preparing it.",
  PREPARING: "Your order is being prepared.",
  OUT_FOR_DELIVERY: "Your order is out for delivery.",
  COMPLETED: "Your order is completed. Thank you for choosing Velvet Bloom!",
  CANCELLED: "Your order was cancelled. Contact us if this was unexpected.",
};

export async function notifyCustomerOrderStatusChange(
  order: OrderWithItems,
  previousStatus: string,
): Promise<void> {
  if (!customerNotifyEnabled()) return;
  if (order.status === previousStatus) return;

  const line = STATUS_CUSTOMER_COPY[order.status];
  if (!line) return;

  const phone = normalizePhoneE164NoPlus(order.phone);
  if (!phone) return;

  const ref = order.id.slice(0, 8).toUpperCase();
  const text = `Velvet Bloom (${ref}): ${line}`;

  await sendWhatsAppViaCallMeBotToNumber(phone, text).catch((e) =>
    console.error("[customer-notify] status", e),
  );
}
