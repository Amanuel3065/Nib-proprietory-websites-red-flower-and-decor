import type { Prisma } from "@prisma/client";
import { ORDER_STATUSES } from "@/lib/constants";
import { prisma } from "@/lib/db";

export type AdminOrderListFilters = {
  page?: number;
  pageSize?: number;
  status?: string;
  q?: string;
  from?: string;
  to?: string;
};

const DEFAULT_PAGE_SIZE = 20;
const MAX_PAGE_SIZE = 100;

export async function listAdminOrders(filters: AdminOrderListFilters) {
  const page = Math.max(1, filters.page ?? 1);
  const pageSize = Math.min(MAX_PAGE_SIZE, Math.max(1, filters.pageSize ?? DEFAULT_PAGE_SIZE));
  const skip = (page - 1) * pageSize;

  let statusParam: string | undefined;
  if (filters.status?.trim()) {
    const s = filters.status.trim();
    if (!ORDER_STATUSES.includes(s as (typeof ORDER_STATUSES)[number])) throw new Error("INVALID_STATUS");
    statusParam = s;
  }

  let fromDate: Date | undefined;
  let toDate: Date | undefined;
  if (filters.from?.trim()) {
    fromDate = new Date(filters.from.trim());
    if (Number.isNaN(fromDate.getTime())) throw new Error("INVALID_FROM");
  }
  if (filters.to?.trim()) {
    toDate = new Date(filters.to.trim());
    if (Number.isNaN(toDate.getTime())) throw new Error("INVALID_TO");
  }

  const q = filters.q?.trim();

  const where: Prisma.OrderWhereInput = {
    ...(statusParam ? { status: statusParam } : {}),
    ...(fromDate || toDate
      ? {
          createdAt: {
            ...(fromDate ? { gte: fromDate } : {}),
            ...(toDate ? { lte: toDate } : {}),
          },
        }
      : {}),
    ...(q
      ? {
          OR: [{ customerName: { contains: q } }, { phone: { contains: q } }, { id: { contains: q } }],
        }
      : {}),
  };

  const [total, orders] = await Promise.all([
    prisma.order.count({ where }),
    prisma.order.findMany({
      where,
      orderBy: { createdAt: "desc" },
      skip,
      take: pageSize,
      include: {
        items: {
          include: { product: true },
        },
      },
    }),
  ]);

  return {
    orders,
    pagination: {
      page,
      pageSize,
      total,
      totalPages: Math.ceil(total / pageSize) || 1,
    },
  };
}

export async function getAdminStatsSummary(filters: { from?: string; to?: string; status?: string }) {
  let statusParam: string | undefined;
  if (filters.status?.trim()) {
    const s = filters.status.trim();
    if (!ORDER_STATUSES.includes(s as (typeof ORDER_STATUSES)[number])) throw new Error("INVALID_STATUS");
    statusParam = s;
  }

  let fromDate: Date | undefined;
  let toDate: Date | undefined;
  if (filters.from?.trim()) {
    fromDate = new Date(filters.from.trim());
    if (Number.isNaN(fromDate.getTime())) throw new Error("INVALID_FROM");
  }
  if (filters.to?.trim()) {
    toDate = new Date(filters.to.trim());
    if (Number.isNaN(toDate.getTime())) throw new Error("INVALID_TO");
  }

  const where: Prisma.OrderWhereInput = {
    ...(statusParam
      ? { status: statusParam }
      : {
          NOT: { status: "CANCELLED" },
        }),
    ...(fromDate || toDate
      ? {
          createdAt: {
            ...(fromDate ? { gte: fromDate } : {}),
            ...(toDate ? { lte: toDate } : {}),
          },
        }
      : {}),
  };

  const [sumAgg, orderCount, itemQty, cancelledCount] = await Promise.all([
    prisma.order.aggregate({
      where,
      _sum: { totalCents: true },
    }),
    prisma.order.count({ where }),
    prisma.orderItem.aggregate({
      where: { order: where },
      _sum: { quantity: true },
    }),
    statusParam
      ? Promise.resolve(0)
      : prisma.order.count({
          where: {
            status: "CANCELLED",
            ...(fromDate || toDate
              ? {
                  createdAt: {
                    ...(fromDate ? { gte: fromDate } : {}),
                    ...(toDate ? { lte: toDate } : {}),
                  },
                }
              : {}),
          },
        }),
  ]);

  const revenueCents = sumAgg._sum.totalCents ?? 0;
  const itemsSold = itemQty._sum.quantity ?? 0;
  const averageOrderValueCents = orderCount > 0 ? Math.round(revenueCents / orderCount) : 0;

  return {
    orderCount,
    revenueCents,
    itemsSold,
    averageOrderValueCents,
    cancelledOrdersInPeriod: cancelledCount,
  };
}
