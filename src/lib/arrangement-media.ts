/**
 * Photoreal rose stem (Unsplash). Arrangement heroes: owned assets in `/public`.
 * Rose stem — Unsplash: https://unsplash.com/license
 */
export const ROSE_STEM_PHOTO =
  "https://images.unsplash.com/photo-1518709268805-4e9042af9f23?auto=format&fit=crop&w=480&h=1400&q=88";

export const ARRANGEMENT_IMAGES: Record<string, string> = {
  "velvet-noir-roses": "/velvet-noir.png",
  "blush-garden-bouquet": "/blush-garden.png",
  "orchid-zen-column": "/orchid-zen.png",
  "editorial-arch-spray": "/arch-spray.png",
};

const DEFAULT_ARRANGEMENT_HERO = "/velvet-noir.png";

/** Local hero by catalog slug, else stored `imageUrl`, else `null` (no fabricated default). */
export function arrangementHeroSrc(slug: string, imageUrl: string | null): string | null {
  const mapped = ARRANGEMENT_IMAGES[slug];
  if (mapped) return mapped;
  const url = imageUrl?.trim();
  return url || null;
}

export function arrangementHeroSrcOrDefault(slug: string, imageUrl: string | null): string {
  return arrangementHeroSrc(slug, imageUrl) ?? DEFAULT_ARRANGEMENT_HERO;
}
