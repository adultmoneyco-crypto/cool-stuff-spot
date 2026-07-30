import type { ProductKey } from "@/lib/reviews";

export type HighlightIcon =
  | "ban"
  | "package"
  | "magnet"
  | "droplets"
  | "recycle"
  | "party"
  | "timer"
  | "leaf"
  | "power"
  | "popcorn"
  | "sparkles"
  | "home"
  | "bird"
  | "keyround"
  | "backpack"
  | "shield"
  | "gift"
  | "brain"
  | "check";

export interface Highlight {
  icon: HighlightIcon;
  label: string;
}

export interface ProductContent {
  tagline: string;
  highlights: Highlight[];
  specs: { label: string; value: string }[];
  why: string[];
}

export const PRODUCT_CONTENT: Record<ProductKey, ProductContent> = {
  "chill-lights": {
    tagline: "The ritual, minus the residue. Zero nicotine, zero tobacco, zero smoke.",
    highlights: [
      { icon: "ban", label: "Zero nicotine, zero smoke" },
      { icon: "package", label: "Looks and feels like a real pack" },
      { icon: "magnet", label: "Magnetic flip lid" },
      { icon: "droplets", label: "5 bubble sticks in the tray" },
      { icon: "recycle", label: "Rinse and refill, use again" },
      { icon: "party", label: "Instant icebreaker at parties" },
    ],
    specs: [
      { label: "Material", value: "ABS shell with soft-touch finish" },
      { label: "Size", value: "Standard pack size, fits a pocket" },
      { label: "In the box", value: "1 pack, 5 bubble sticks, bubble solution" },
      { label: "Care", value: "Rinse sticks with water, air dry" },
      { label: "Best for", value: "Smoke breaks, desk fidgeting, parties" },
    ],
    why: [
      "Keeps the hands-busy habit without anything to inhale.",
      "Big, slow bubbles instead of the flimsy pop-instantly kind.",
      "Small enough to live in a jacket pocket or a desk drawer.",
    ],
  },
  "binge-engine": {
    tagline: "Hot air popcorn in about two minutes. One button, no oil, nothing to scrub.",
    highlights: [
      { icon: "timer", label: "Fresh popcorn in about 2 minutes" },
      { icon: "leaf", label: "Hot air, no oil needed" },
      { icon: "power", label: "Single button operation" },
      { icon: "popcorn", label: "Pops a full family-size bowl" },
      { icon: "sparkles", label: "Wipe clean, no greasy bowl" },
      { icon: "home", label: "Compact enough for small kitchens" },
    ],
    specs: [
      { label: "Method", value: "Hot air, oil free" },
      { label: "Pop time", value: "Roughly 2 to 3 minutes" },
      { label: "In the box", value: "Popcorn maker, measuring cup, lid" },
      { label: "Care", value: "Unplug, cool down, wipe with a dry cloth" },
      { label: "Best for", value: "Movie nights, office snacks, late cravings" },
    ],
    why: [
      "No burnt microwave bag smell in the whole flat.",
      "Cheaper per bowl than pre-packed microwave popcorn.",
      "Nothing oily to wash up afterwards.",
    ],
  },
  duckeys: {
    tagline: "A tiny rubber duck with a click. Pocket-sized stress relief that goes everywhere.",
    highlights: [
      { icon: "bird", label: "Satisfying click every squeeze" },
      { icon: "keyround", label: "Keyring clip included" },
      { icon: "backpack", label: "Clips to bags, keys and lanyards" },
      { icon: "shield", label: "Holds up to rain and daily use" },
      { icon: "gift", label: "Easy gift, always gets a laugh" },
      { icon: "brain", label: "Quiet fidget for calls and meetings" },
    ],
    specs: [
      { label: "Material", value: "Soft squeezable rubber" },
      { label: "Size", value: "Pocket-sized, roughly keychain scale" },
      { label: "In the box", value: "1 duck with clip" },
      { label: "Care", value: "Wipe with a damp cloth" },
      { label: "Best for", value: "Desk toy, bag charm, small gifts" },
    ],
    why: [
      "Something to do with your hands during long calls.",
      "Sturdier rubber than the usual cheap keychain ducks.",
      "Cheap enough to buy three and give two away.",
    ],
  },
};

/** Fallback bullets derived from the Shopify description for products without curated copy. */
export function autoHighlights(description: string): Highlight[] {
  return description
    .split(/\r?\n|(?<=\.)\s+/)
    .map((line) => line.trim().replace(/^[-•*]\s*/, ""))
    .filter((line) => line.length > 8 && line.length < 90)
    .slice(0, 6)
    .map((label) => ({ icon: "check", label }));
}