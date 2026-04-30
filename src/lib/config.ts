export const SITE_NAME = "Velvet Bloom";

/** Flat delivery fee in ETB minor units (1 ETB = 100). Set to 0 while delivery is quoted separately. */
export const DELIVERY_FEE_MINOR = 0;

/** Public social URLs. Env overrides defaults. */
export const SOCIAL_LINKS = {
  instagram: process.env.NEXT_PUBLIC_SOCIAL_INSTAGRAM ?? "",
  tiktok: process.env.NEXT_PUBLIC_SOCIAL_TIKTOK ?? "",
  telegram: process.env.NEXT_PUBLIC_SOCIAL_TELEGRAM ?? "",
  facebook: process.env.NEXT_PUBLIC_SOCIAL_FACEBOOK ?? "",
  x: process.env.NEXT_PUBLIC_SOCIAL_X ?? "",
} as const;
