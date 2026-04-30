import { NextResponse } from "next/server";
import type { Prisma } from "@prisma/client";
import { z } from "zod";
import { ensureAdmin } from "@/lib/admin-api";
import { prisma } from "@/lib/db";

const patchSchema = z.object({
  name: z.string().min(1).max(200).optional(),
  slug: z
    .string()
    .min(1)
    .max(120)
    .regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/)
    .optional(),
  description: z.string().max(5000).optional().nullable(),
  priceCents: z.number().int().min(0).optional(),
  imageUrl: z.string().max(500).optional().nullable(),
  active: z.boolean().optional(),
  featured: z.boolean().optional(),
  sortOrder: z.number().int().optional(),
});

export async function GET(_req: Request, ctx: { params: Promise<{ id: string }> }) {
  const gate = await ensureAdmin();
  if (gate) return gate;

  const { id } = await ctx.params;
  const product = await prisma.product.findUnique({ where: { id } });
  if (!product) return NextResponse.json({ error: "Not found" }, { status: 404 });
  return NextResponse.json({ product });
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
  const data: Prisma.ProductUpdateInput = {};
  if (d.name !== undefined) data.name = d.name.trim();
  if (d.slug !== undefined) data.slug = d.slug.trim();
  if (d.description !== undefined) data.description = d.description?.trim() || null;
  if (d.priceCents !== undefined) data.priceCents = d.priceCents;
  if (d.imageUrl !== undefined) data.imageUrl = d.imageUrl?.trim() || null;
  if (d.active !== undefined) data.active = d.active;
  if (d.featured !== undefined) data.featured = d.featured;
  if (d.sortOrder !== undefined) data.sortOrder = d.sortOrder;

  if (Object.keys(data).length === 0) {
    return NextResponse.json({ error: "No changes" }, { status: 400 });
  }

  try {
    const product = await prisma.product.update({
      where: { id },
      data,
    });
    return NextResponse.json({ product });
  } catch (e) {
    const msg = e instanceof Error ? e.message : "";
    if (msg.includes("Record to update not found")) {
      return NextResponse.json({ error: "Not found" }, { status: 404 });
    }
    if (msg.includes("Unique constraint")) {
      return NextResponse.json({ error: "Slug already exists" }, { status: 409 });
    }
    console.error(e);
    return NextResponse.json({ error: "Could not update product" }, { status: 500 });
  }
}

export async function DELETE(_req: Request, ctx: { params: Promise<{ id: string }> }) {
  const gate = await ensureAdmin();
  if (gate) return gate;

  const { id } = await ctx.params;

  try {
    await prisma.product.delete({ where: { id } });
    return NextResponse.json({ ok: true });
  } catch (e) {
    const msg = e instanceof Error ? e.message : "";
    if (msg.includes("Record to delete does not exist")) {
      return NextResponse.json({ error: "Not found" }, { status: 404 });
    }
    if (msg.includes("Foreign key constraint")) {
      return NextResponse.json(
        { error: "Product is referenced by orders. Deactivate it instead." },
        { status: 409 },
      );
    }
    console.error(e);
    return NextResponse.json({ error: "Could not delete product" }, { status: 500 });
  }
}
