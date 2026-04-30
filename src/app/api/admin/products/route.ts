import { NextResponse } from "next/server";
import { z } from "zod";
import { ensureAdmin } from "@/lib/admin-api";
import { prisma } from "@/lib/db";

const createSchema = z.object({
  name: z.string().min(1).max(200),
  slug: z
    .string()
    .min(1)
    .max(120)
    .regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/),
  description: z.string().max(5000).optional().nullable(),
  priceCents: z.number().int().min(0),
  imageUrl: z.string().max(500).optional().nullable(),
  active: z.boolean().optional(),
  featured: z.boolean().optional(),
  sortOrder: z.number().int().optional(),
});

export async function GET() {
  const gate = await ensureAdmin();
  if (gate) return gate;

  const products = await prisma.product.findMany({
    orderBy: [{ sortOrder: "asc" }, { name: "asc" }],
  });

  return NextResponse.json({ products });
}

export async function POST(req: Request) {
  const gate = await ensureAdmin();
  if (gate) return gate;

  let json: unknown;
  try {
    json = await req.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON" }, { status: 400 });
  }

  const parsed = createSchema.safeParse(json);
  if (!parsed.success) {
    return NextResponse.json({ error: "Validation failed", details: parsed.error.flatten() }, { status: 400 });
  }

  const d = parsed.data;
  const imageUrl = d.imageUrl?.trim() || null;

  try {
    const product = await prisma.product.create({
      data: {
        name: d.name.trim(),
        slug: d.slug.trim(),
        description: d.description?.trim() || null,
        priceCents: d.priceCents,
        imageUrl,
        active: d.active ?? true,
        featured: d.featured ?? false,
        sortOrder: d.sortOrder ?? 0,
      },
    });
    return NextResponse.json({ product });
  } catch (e) {
    const msg = e instanceof Error ? e.message : "";
    if (msg.includes("Unique constraint")) {
      return NextResponse.json({ error: "Slug already exists" }, { status: 409 });
    }
    console.error(e);
    return NextResponse.json({ error: "Could not create product" }, { status: 500 });
  }
}
