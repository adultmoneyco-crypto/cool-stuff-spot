import type { ProductKey } from "@/lib/reviews";

export interface Highlight {
  icon: string;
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
      { icon: "🚭", label: "Zero nicotine, zero smoke" },
      { icon: "📦", label: "Looks and feels like a real pack" },
      { icon: "🧲", label: "Magnetic flip lid" },
      { icon: "🫧", label: "5 bubble sticks in the tray" },
      { icon: "♻️", label: "Rinse and refill, use again" },
      { icon: "🎉", label: "Instant icebreaker at parties" },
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
      { icon: "⏱️", label: "Fresh popcorn in about 2 minutes" },
      { icon: "🫗", label: "Hot air, no oil needed" },
      { icon: "🔘", label: "Single button operation" },
      { icon: "🍿", label: "Pops a full family-size bowl" },
      { icon: "🧽", label: "Wipe clean, no greasy bowl" },
      { icon: "🏠", label: "Compact enough for small kitchens" },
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
      { icon: "🦆", label: "Satisfying click every squeeze" },
      { icon: "🔑", label: "Keyring clip included" },
      { icon: "🎒", label: "Clips to bags, keys and lanyards" },
      { icon: "💧", label: "Holds up to rain and daily use" },
      { icon: "🎁", label: "Easy gift, always gets a laugh" },
      { icon: "🧠", label: "Quiet fidget for calls and meetings" },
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
    .map((label) => ({ icon: "✓", label }));
}