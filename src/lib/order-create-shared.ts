import { DELIVERY_FEE_MINOR } from "@/lib/config";
import {
  BOX_SIZE_OPTIONS,
  PAYMENT_METHODS,
  type PaymentMethod,
  type PaymentStatus,
  type OrderStatus,
  ORDER_STATUSES,
  PAYMENT_STATUSES,
} from "@/lib/constants";
import { prisma } from "@/lib/db";
import { notifyCustomerOrderReceived } from "@/lib/customer-notify";
import { notifyNewOrderHtml } from "@/lib/notifications";
import { formatEtbFromMinor } from "@/lib/format";
import { PACKAGING_KINDS, arrangementLineSummary, unitPriceForPackaging } from "@/lib/packaging";
import { z } from "zod";

export const checkoutItemSchema = z.object({
  productId: z.string().min(1),
  packaging: z.enum(PACKAGING_KINDS),
  quantity: z.number().int().min(1).max(99),
});

export const checkoutBodySchema = z.object({
  items: z.array(checkoutItemSchema).min(1),
  customerName: z.string().min(2).max(120),
  phone: z.string().min(8).max(20),
  email: z.string().email().optional().or(z.literal("")),
  address: z.string().min(10).max(500),
  notes: z.string().max(500).optional(),
  personalMessage: z.string().max(280).optional().or(z.literal("")),
  boxSize: z.enum(BOX_SIZE_OPTIONS).optional(),
  paymentMethod: z.enum(PAYMENT_METHODS).optional(),
  paymentNote: z.string().max(200).optional(),
});

export type CheckoutBody = z.infer<typeof checkoutBodySchema>;

export const adminManualBodySchema = checkoutBodySchema.extend({
  orderStatus: z.enum(ORDER_STATUSES).optional(),
  paymentStatus: z.enum(PAYMENT_STATUSES).optional(),
  paymentReference: z.string().max(120).optional().nullable(),
  sendNotifications: z.boolean().optional(),
  allowInactiveProducts: z.boolean().optional(),
});

export type AdminManualBody = z.infer<typeof adminManualBodySchema>;

export async function createOrderFromCheckoutBody(
  data: CheckoutBody,
  opts: {
    allowInactiveProducts?: boolean;
    orderStatus?: OrderStatus;
    paymentStatus?: PaymentStatus;
    paymentReference?: string | null;
    sendNotifications?: boolean;
  } = {},
): Promise<{ orderId: string }> {
  const email = data.email?.trim() || null;

  const productIds = [...new Set(data.items.map((i) => i.productId))];
  const products = await prisma.product.findMany({
    where: {
      id: { in: productIds },
      ...(opts.allowInactiveProducts ? {} : { active: true }),
    },
  });

  if (products.length !== productIds.length) {
    throw new Error("PRODUCT_UNAVAILABLE");
  }

  const byId = new Map(products.map((p) => [p.id, p]));

  let subtotalCents = 0;
  const lines: { productId: string; quantity: number; unitPriceCents: number }[] = [];

  for (const line of data.items) {
    const p = byId.get(line.productId);
    if (!p) throw new Error("INVALID_PRODUCT");
    const unit = unitPriceForPackaging(p.priceCents, line.packaging);
    subtotalCents += unit * line.quantity;
    lines.push({ productId: p.id, quantity: line.quantity, unitPriceCents: unit });
  }

  const deliveryFeeCents = DELIVERY_FEE_MINOR;
  const totalCents = subtotalCents + deliveryFeeCents;

  const paymentMethod = (data.paymentMethod ?? "COD") as PaymentMethod;
  let paymentStatus: PaymentStatus;
  if (opts.paymentStatus !== undefined) {
    paymentStatus = opts.paymentStatus;
  } else if (paymentMethod === "UPI") {
    paymentStatus = "AWAITING_VERIFICATION";
  } else {
    paymentStatus = "PENDING";
  }

  const paymentNote =
    paymentMethod === "UPI" && data.paymentNote?.trim() ? data.paymentNote.trim() : null;

  const boxSize = data.boxSize ?? "as_in_cart";
  const personalMessage = data.personalMessage?.trim() || null;
  const orderStatus: OrderStatus = opts.orderStatus ?? "PENDING";

  const order = await prisma.order.create({
    data: {
      customerName: data.customerName.trim(),
      phone: data.phone.trim(),
      email,
      address: data.address.trim(),
      notes: data.notes?.trim() || null,
      personalMessage,
      boxSize,
      status: orderStatus,
      subtotalCents,
      deliveryFeeCents,
      totalCents,
      paymentMethod,
      paymentStatus,
      paymentReference: opts.paymentReference?.trim() || null,
      paymentNote,
      items: {
        create: lines.map((l) => ({
          productId: l.productId,
          quantity: l.quantity,
          unitPriceCents: l.unitPriceCents,
        })),
      },
    },
    include: {
      items: { include: { product: true } },
    },
  });

  const sendNotifications = opts.sendNotifications !== false;
  if (sendNotifications) {
    const linesHtml = order.items
      .map((it) => {
        const line = arrangementLineSummary(it.unitPriceCents, it.product.priceCents, it.quantity);
        return `• ${escapeHtml(it.product.name)} — ${escapeHtml(line)} — ${formatEtbFromMinor(it.unitPriceCents * it.quantity)}`;
      })
      .join("\n");

    const msg = [
      `<b>New order — ${escapeHtml(order.id.slice(0, 8).toUpperCase())}</b>`,
      "",
      `<b>Customer:</b> ${escapeHtml(order.customerName)}`,
      `<b>Phone:</b> ${escapeHtml(order.phone)}`,
      order.email ? `<b>Email:</b> ${escapeHtml(order.email)}` : null,
      `<b>Address:</b> ${escapeHtml(order.address)}`,
      order.notes ? `<b>Notes:</b> ${escapeHtml(order.notes)}` : null,
      `<b>Presentation preference:</b> ${escapeHtml(formatBoxSizeLabel(order.boxSize))}`,
      order.personalMessage ? `<b>Card message:</b> ${escapeHtml(order.personalMessage)}` : null,
      "",
      `<b>Items</b>`,
      linesHtml,
      "",
      `<b>Subtotal:</b> ${formatEtbFromMinor(order.subtotalCents)}`,
      order.deliveryFeeCents > 0
        ? `<b>Delivery:</b> ${formatEtbFromMinor(order.deliveryFeeCents)}`
        : `<b>Delivery:</b> not included in item prices (quoted separately)`,
      `<b>Total:</b> ${formatEtbFromMinor(order.totalCents)}`,
      "",
      `<b>Payment:</b> ${escapeHtml(order.paymentMethod)} (${escapeHtml(order.paymentStatus)})`,
      order.paymentNote ? `<b>UPI ref / note:</b> ${escapeHtml(order.paymentNote)}` : null,
      "",
      `<code>${escapeHtml(order.id)}</code>`,
    ]
      .filter(Boolean)
      .join("\n");

    notifyNewOrderHtml(msg).catch((e) => console.error("notifyNewOrderHtml", e));
    notifyCustomerOrderReceived(order).catch((e) => console.error("notifyCustomerOrderReceived", e));
  }

  return { orderId: order.id };
}

function escapeHtml(s: string): string {
  return s.replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;");
}

function formatBoxSizeLabel(size: string): string {
  if (size === "standard") return "Petite presentation (matches smaller cart lines)";
  if (size === "nova") return "Grand presentation (statement scale)";
  return "Match cart lines";
}
