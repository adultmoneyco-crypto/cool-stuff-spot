import { useCartStore } from "@/stores/cartStore";
import { DIY_BRICK_TIERS, MICRO_BRICK_HANDLES } from "@/lib/microBricks";

/** Live count of DIY Bricks units in the cart. Subscribes to the cart store. */
export function useDiyBrickCount(): number {
  return useCartStore((s) =>
    s.items.reduce(
      (sum, i) => (MICRO_BRICK_HANDLES.includes(i.product.node.handle) ? sum + i.quantity : sum),
      0,
    ),
  );
}

const MAX_TIER = DIY_BRICK_TIERS[DIY_BRICK_TIERS.length - 1];

function message(count: number) {
  const next = DIY_BRICK_TIERS.find((t) => count < t.qty);
  const unlocked = [...DIY_BRICK_TIERS].reverse().find((t) => count >= t.qty);
  if (!next) return `You have unlocked ${unlocked!.pct}% off`;
  const need = next.qty - count;
  const brick = need === 1 ? "DIY Brick" : "DIY Bricks";
  if (unlocked) {
    return `You have unlocked ${unlocked.pct}% off. Add ${need} more ${brick} to unlock ${next.pct}% off`;
  }
  return `Add ${need} more ${brick} to unlock ${next.pct}% off`;
}

export function DiyBrickDiscountTracker({ className = "" }: { className?: string }) {
  const count = useDiyBrickCount();
  const pct = Math.min(100, (count / MAX_TIER.qty) * 100);
  const unlockedTop = count >= MAX_TIER.qty;

  return (
    <div className={`border border-border rounded-xl bg-background p-3.5 shadow-hard-sm ${className}`}>
      <div className="flex items-center justify-between gap-3 flex-wrap">
        <p className="font-mono text-[12px] font-bold uppercase tracking-wider text-muted-foreground m-0">
          Bundle discount
        </p>
        <p className="font-mono text-[12px] font-bold m-0">
          {count} in cart
        </p>
      </div>

      <p className={`mt-1.5 text-[14px] font-semibold m-0 ${unlockedTop ? "text-primary-deep" : ""}`}>
        {message(count)}
      </p>

      <div className="mt-3 h-2 bg-secondary border border-border rounded-full overflow-hidden">
        <div className="h-full bg-primary transition-all duration-300" style={{ width: `${pct}%` }} />
      </div>

      <div className="mt-2 flex items-center justify-between gap-2">
        {DIY_BRICK_TIERS.map((t) => (
          <span
            key={t.qty}
            className={`font-mono text-[11px] font-bold ${count >= t.qty ? "text-primary-deep" : "text-muted-foreground"}`}
          >
            {count >= t.qty ? "✓ " : ""}
            {t.qty} items = {t.pct}% off
          </span>
        ))}
      </div>

      <p className="mt-2 text-[12px] text-muted-foreground m-0">
        Applied automatically at checkout.
      </p>
    </div>
  );
}

/** Cart drawer variant: renders nothing when the cart holds no DIY Bricks. */
export function CartDiyBrickTracker() {
  const count = useDiyBrickCount();
  if (count === 0) return null;
  return <DiyBrickDiscountTracker />;
}
