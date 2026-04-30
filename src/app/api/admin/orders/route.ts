import { NextResponse } from "next/server";
import { ORDER_STATUSES } from "@/lib/constants";
import { ensureAdmin } from "@/lib/admin-api";
import { listAdminOrders } from "@/lib/admin-queries";

export async function GET(req: Request) {
  const gate = await ensureAdmin();
  if (gate) return gate;

  const url = new URL(req.url);
  const page = Math.max(1, Number(url.searchParams.get("page") ?? "1") || 1);
  const pageSize = Number(url.searchParams.get("pageSize") ?? "20") || 20;
  const statusParam = url.searchParams.get("status")?.trim();
  const q = url.searchParams.get("q")?.trim();
  const from = url.searchParams.get("from")?.trim();
  const to = url.searchParams.get("to")?.trim();

  if (statusParam && !ORDER_STATUSES.includes(statusParam as (typeof ORDER_STATUSES)[number])) {
    return NextResponse.json({ error: "Invalid status filter" }, { status: 400 });
  }

  try {
    const result = await listAdminOrders({
      page,
      pageSize,
      status: statusParam,
      q,
      from,
      to,
    });
    return NextResponse.json(result);
  } catch (e) {
    const code = e instanceof Error ? e.message : "";
    if (code === "INVALID_STATUS") return NextResponse.json({ error: "Invalid status filter" }, { status: 400 });
    if (code === "INVALID_FROM") return NextResponse.json({ error: "Invalid from date" }, { status: 400 });
    if (code === "INVALID_TO") return NextResponse.json({ error: "Invalid to date" }, { status: 400 });
    console.error(e);
    return NextResponse.json({ error: "Could not load orders" }, { status: 500 });
  }
}
