import { NextResponse } from "next/server";
import { z } from "zod";
import { CONTACT_PHONE_KEY } from "@/lib/contact-public";
import { ensureAdmin } from "@/lib/admin-api";
import { prisma } from "@/lib/db";

const patchSchema = z.object({
  settings: z.record(z.string(), z.string().max(2000)),
});

const SOCIAL_PREFIX = "social_";

function isAllowedSettingKey(key: string): boolean {
  return key.startsWith(SOCIAL_PREFIX) || key === CONTACT_PHONE_KEY;
}

const publicSettingsWhere = {
  OR: [{ key: { startsWith: SOCIAL_PREFIX } }, { key: CONTACT_PHONE_KEY }],
};

export async function GET() {
  const gate = await ensureAdmin();
  if (gate) return gate;

  const rows = await prisma.siteSetting.findMany({
    where: publicSettingsWhere,
    orderBy: { key: "asc" },
  });

  return NextResponse.json({
    settings: rows.map((r) => ({ key: r.key, value: r.value })),
  });
}

export async function PATCH(req: Request) {
  const gate = await ensureAdmin();
  if (gate) return gate;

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

  const entries = Object.entries(parsed.data.settings).filter(([k]) => isAllowedSettingKey(k));
  if (entries.length === 0) {
    return NextResponse.json({ error: "No valid settings keys" }, { status: 400 });
  }

  await prisma.$transaction(
    entries.map(([key, value]) =>
      prisma.siteSetting.upsert({
        where: { key },
        create: { key, value: value.trim() },
        update: { value: value.trim() },
      }),
    ),
  );

  const rows = await prisma.siteSetting.findMany({
    where: publicSettingsWhere,
    orderBy: { key: "asc" },
  });

  return NextResponse.json({
    settings: rows.map((r) => ({ key: r.key, value: r.value })),
  });
}
