import {
  Ban, Package, Magnet, Droplets, Recycle, PartyPopper, Timer, Leaf, Power,
  Popcorn, Sparkles, Home, Bird, KeyRound, Backpack, ShieldCheck, Gift, Brain, Check,
} from "lucide-react";
import type { HighlightIcon as IconKey } from "@/lib/productHighlights";

const MAP = {
  ban: Ban, package: Package, magnet: Magnet, droplets: Droplets, recycle: Recycle,
  party: PartyPopper, timer: Timer, leaf: Leaf, power: Power, popcorn: Popcorn,
  sparkles: Sparkles, home: Home, bird: Bird, keyround: KeyRound, backpack: Backpack,
  shield: ShieldCheck, gift: Gift, brain: Brain, check: Check,
} as const;

export function HighlightIcon({ name }: { name: IconKey }) {
  const Icon = MAP[name] ?? Check;
  return <Icon className="w-[18px] h-[18px] shrink-0 text-primary-deep" aria-hidden />;
}