import { NextResponse } from "next/server";
import { z } from "zod";
import { ORDER_STATUSES, PAYMENT_STATUSES } from "@/lib/constants";
import { ensureAdmin } from "@/lib/admin-api";
import { notifyCustomerOrderStatusChange } from "@/lib/customer-notify";
import { prisma } from "@/lib/db";

const patchSchema = z.object({
  status: z.enum(ORDER_STATUSES).optional(),
  paymentStatus: z.enum(PAYMENT_STATUSES).optional(),
  paymentReference: z.string().max(120).optional().nullable(),
});

export async function GET(_req: Request, ctx: { params: Promise<{ id: string }> }) {
  const gate = await ensureAdmin();
  if (gate) return gate;

  const { id } = await ctx.params;
  const order = await prisma.order.findUnique({
    where: { id },
    include: {
      items: { include: { product: true } },
    },
  });

  if (!order) return NextResponse.json({ error: "Not found" }, { status: 404 });
  return NextResponse.json({ order });
}

export async function PATCH(req: Request, ctx: { params: Promise<{ id: string }> }) {
  const gate = await ensureAdmin();
  if (gate) return gate;

  const { id } = await ctx.params;

  let json: unknown;
  try {
    json = await req.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON" }, { status: 400 });
  }

  const parsed = patchSchema.safeParse(json);
  if (!parsed.success) {
    return NextResponse.json({ error: "Validation failed", details: parsed.error.flatten() }, { status: 400 });
  }

  const d = parsed.data;
  if (d.status === undefined && d.paymentStatus === undefined && d.paymentReference === undefined) {
    return NextResponse.json({ error: "No changes" }, { status: 400 });
  }

  try {
    const before = await prisma.order.findUnique({
      where: { id },
      include: { items: { include: { product: true } } },
    });
    if (!before) return NextResponse.json({ error: "Not found" }, { status: 404 });

    const order = await prisma.order.update({
      where: { id },
      data: {
        ...(d.status !== undefined ? { status: d.status } : {}),
        ...(d.paymentStatus !== undefined ? { paymentStatus: d.paymentStatus } : {}),
        ...(d.paymentReference !== undefined
          ? { paymentReference: d.paymentReference?.trim() || null }
          : {}),
      },
      include: {
        items: { include: { product: true } },
      },
    });

    if (d.status !== undefined && d.status !== before.status) {
      notifyCustomerOrderStatusChange(order, before.status).catch((e) =>
        console.error("notifyCustomerOrderStatusChange", e),
      );
    }

    return NextResponse.json({ order });
  } catch (e) {
    const msg = e instanceof Error ? e.message : "";
    if (msg.includes("Record to update not found")) {
      return NextResponse.json({ error: "Not found" }, { status: 404 });
    }
    console.error(e);
    return NextResponse.json({ error: "Could not update order" }, { status: 500 });
  }
}

