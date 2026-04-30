/**
 * Editorial imagery & video (Unsplash / Mixkit — replace with owned assets in production).
 * Unsplash license: https://unsplash.com/license · Mixkit: https://mixkit.co/license/
 */
export const HOME_MEDIA = {
  /** Fallback / poster when video is blocked or reduced-motion */
  heroPoster:
    "https://images.unsplash.com/photo-1606800052052-a36af9dada6f?auto=format&fit=crop&w=2400&q=90",
  /** Ambient loop — Mixkit license: https://mixkit.co/license/ */
  heroVideo: "https://assets.mixkit.co/videos/4483/4483-720.mp4",
  events: [
    {
      key: "wedding",
      image:
        "https://images.unsplash.com/photo-1519225421980-715cb0215aed?auto=format&fit=crop&w=2000&q=88",
    },
    {
      key: "corporate",
      image:
        "https://images.unsplash.com/photo-1540575467063-178a50c2df87?auto=format&fit=crop&w=2000&q=88",
    },
    {
      key: "intimate",
      image:
        "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?auto=format&fit=crop&w=2000&q=88",
    },
    {
      key: "editorial",
      image:
        "https://images.unsplash.com/photo-1509042239860-f550ce710b93?auto=format&fit=crop&w=2000&q=88",
    },
  ],
} as const;
