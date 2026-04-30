import { NextResponse } from "next/server";
import { ORDER_STATUSES } from "@/lib/constants";
import { ensureAdmin } from "@/lib/admin-api";
import { getAdminStatsSummary } from "@/lib/admin-queries";

export async function GET(req: Request) {
  const gate = await ensureAdmin();
  if (gate) return gate;

  const url = new URL(req.url);
  const statusParam = url.searchParams.get("status")?.trim();
  const from = url.searchParams.get("from")?.trim();
  const to = url.searchParams.get("to")?.trim();

  if (statusParam && !ORDER_STATUSES.includes(statusParam as (typeof ORDER_STATUSES)[number])) {
    return NextResponse.json({ error: "Invalid status filter" }, { status: 400 });
  }

  try {
    const summary = await getAdminStatsSummary({
      from: from ?? undefined,
      to: to ?? undefined,
      status: statusParam ?? undefined,
    });

    return NextResponse.json({
      summary: {
        orderCount: summary.orderCount,
        revenueCents: summary.revenueCents,
        itemsSold: summary.itemsSold,
        averageOrderValueCents: summary.averageOrderValueCents,
        cancelledOrdersInPeriod: summary.cancelledOrdersInPeriod,
      },
      filters: {
        from: from ?? null,
        to: to ?? null,
        status: statusParam ?? null,
      },
    });
  } catch (e) {
    const code = e instanceof Error ? e.message : "";
    if (code === "INVALID_STATUS") return NextResponse.json({ error: "Invalid status filter" }, { status: 400 });
    if (code === "INVALID_FROM") return NextResponse.json({ error: "Invalid from date" }, { status: 400 });
    if (code === "INVALID_TO") return NextResponse.json({ error: "Invalid to date" }, { status: 400 });
    console.error(e);
    return NextResponse.json({ error: "Could not load stats" }, { status: 500 });
  }
}
