import { PrismaClient } from "@prisma/client";
import { ARRANGEMENT_IMAGES } from "../src/lib/arrangement-media";
import { adminPasswordSchema, hashAdminPassword, normalizeAdminUsername } from "../src/lib/admin-auth";

const prisma = new PrismaClient();

/** Base price = one Petite arrangement. Grand = 2× base. Cart/API use packaging `standard` | `nova`. */
const PETITE_BASE_MINOR = 950 * 100;

const FLOWER_SLUGS = [
  "velvet-noir-roses",
  "blush-garden-bouquet",
  "orchid-zen-column",
  "editorial-arch-spray",
] as const;

async function seedAdminUser() {
  const rawUser = process.env.ADMIN_USERNAME?.trim();
  const rawPass = process.env.ADMIN_PASSWORD;

  if (!rawUser || rawPass === undefined || rawPass === "") {
    console.log("[seed] Skipping admin: set ADMIN_USERNAME and ADMIN_PASSWORD to create the initial admin user.");
    return;
  }

  const existing = await prisma.adminUser.count();
  if (existing > 0) {
    console.log("[seed] Admin user(s) already exist — leaving them unchanged.");
    return;
  }

  const parsed = adminPasswordSchema.safeParse(rawPass);
  if (!parsed.success) {
    console.error("[seed] ADMIN_PASSWORD does not meet policy (12+ chars, upper, lower, number).");
    console.error(parsed.error.flatten());
    process.exit(1);
  }

  const username = normalizeAdminUsername(rawUser);

  await prisma.adminUser.create({
    data: {
      username,
      passwordHash: hashAdminPassword(parsed.data),
    },
  });

  console.log(`[seed] Created admin user "${username}".`);
}

async function main() {
  await prisma.product.updateMany({
    where: { slug: { notIn: [...FLOWER_SLUGS] } },
    data: { active: false },
  });

  const products = [
    {
      name: "Velvet Noir roses",
      slug: "velvet-noir-roses",
      description:
        "Deep burgundy reflexed roses, black baccara accents, and smoked foliage — for candlelit tables.",
      priceCents: PETITE_BASE_MINOR,
      imageUrl: ARRANGEMENT_IMAGES["velvet-noir-roses"],
      sortOrder: 1,
      featured: true,
    },
    {
      name: "Blush garden bouquet",
      slug: "blush-garden-bouquet",
      description: "Quicksand roses, ranunculus, and airy astilbe in a cloud of shell pink and sage.",
      priceCents: PETITE_BASE_MINOR,
      imageUrl: ARRANGEMENT_IMAGES["blush-garden-bouquet"],
      sortOrder: 2,
      featured: true,
    },
    {
      name: "Orchid zen column",
      slug: "orchid-zen-column",
      description: "Phalaenopsis stacks with mossed stems — sculptural height for entry consoles.",
      priceCents: PETITE_BASE_MINOR,
      imageUrl: ARRANGEMENT_IMAGES["orchid-zen-column"],
      sortOrder: 3,
      featured: true,
    },
    {
      name: "Editorial arch spray",
      slug: "editorial-arch-spray",
      description: "Asymmetric branching roses and amaranthus for arches, aisles, and photo moments.",
      priceCents: PETITE_BASE_MINOR,
      imageUrl: ARRANGEMENT_IMAGES["editorial-arch-spray"],
      sortOrder: 4,
      featured: true,
    },
  ];

  for (const p of products) {
    await prisma.product.upsert({
      where: { slug: p.slug },
      create: p,
      update: {
        name: p.name,
        description: p.description,
        priceCents: p.priceCents,
        imageUrl: p.imageUrl,
        sortOrder: p.sortOrder,
        featured: p.featured,
        active: true,
      },
    });
  }

  await seedAdminUser();
}

main()
  .then(() => prisma.$disconnect())
  .catch(async (e) => {
    console.error(e);
    await prisma.$disconnect();
    process.exit(1);
  });
