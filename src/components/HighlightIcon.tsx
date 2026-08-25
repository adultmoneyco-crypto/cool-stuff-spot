import {
  Ban, Package, Magnet, Droplets, Recycle, PartyPopper, Timer, Leaf, Power,
  Popcorn, Sparkles, Home, Bird, KeyRound, Backpack, ShieldCheck, Gift, Brain, Check,
  Frame, Gem, Heart, PauseCircle, Palette,
  Ruler, Blocks, BookOpen, Monitor, Grid2x2, Eye, Zap, Hand, Glasses,
} from "lucide-react";
import type { HighlightIcon as IconKey } from "@/lib/productHighlights";

const MAP = {
  ban: Ban, package: Package, magnet: Magnet, droplets: Droplets, recycle: Recycle,
  party: PartyPopper, timer: Timer, leaf: Leaf, power: Power, popcorn: Popcorn,
  sparkles: Sparkles, home: Home, bird: Bird, keyround: KeyRound, backpack: Backpack,
  shield: ShieldCheck, gift: Gift, brain: Brain, check: Check,
  frame: Frame, gem: Gem, heart: Heart, pause: PauseCircle, palette: Palette,
  ruler: Ruler, blocks: Blocks, bookopen: BookOpen, monitor: Monitor, grid: Grid2x2,
  eye: Eye, zap: Zap, hand: Hand, glasses: Glasses,
} as const;


export function HighlightIcon({ name }: { name: IconKey }) {
  const Icon = MAP[name] ?? Check;
  return <Icon className="w-[18px] h-[18px] shrink-0 text-primary-deep" aria-hidden />;
}