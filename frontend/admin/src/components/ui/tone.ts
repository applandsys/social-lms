import type { Tone } from "@/lib/dashboard/types";

/**
 * Tailwind scans for literal class names, so every combination is spelled out
 * here rather than built from a template string.
 */
export const toneChip: Record<Tone, string> = {
  brand: "bg-brand-soft text-brand",
  flame: "bg-flame-soft text-flame",
  grass: "bg-grass-soft text-grass",
  sea: "bg-sea-soft text-sea",
  rose: "bg-rose-soft text-rose",
  amber: "bg-amber-soft text-amber",
  sky: "bg-sky-soft text-sky",
};

export const toneSolid: Record<Tone, string> = {
  brand: "bg-brand text-white",
  flame: "bg-flame text-white",
  grass: "bg-grass text-white",
  sea: "bg-sea text-white",
  rose: "bg-rose text-white",
  amber: "bg-amber text-white",
  sky: "bg-sky text-white",
};

export const cardTint = {
  flame: "bg-tint-flame",
  violet: "bg-tint-violet",
  amber: "bg-tint-amber",
  none: "bg-surface",
} as const;

/** Small class-name joiner — keeps conditional styling readable. */
export const cx = (...parts: Array<string | false | null | undefined>): string =>
  parts.filter(Boolean).join(" ");
