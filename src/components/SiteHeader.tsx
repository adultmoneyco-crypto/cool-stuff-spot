import { Link } from "@tanstack/react-router";
import { CartDrawer } from "./CartDrawer";
import logoAsset from "@/assets/logo-mark.png.asset.json";

const NAV = [
  { href: "#shop", label: "Shop" },
];

const MARQUEE_ITEMS = [
  "✓ FREE SHIPPING",
  "✓ VERIFIED SELLER",
  "✓ DISPATCHED IN 24H",
  "✓ QUALITY CHECKED",
  "✓ SECURE CHECKOUT",
];

function MarqueeBar() {
  const sequence = Array.from({ length: 8 }, () => MARQUEE_ITEMS).flat();
  return (
    <div className="w-full overflow-hidden border-b border-border bg-primary text-primary-foreground">
      <div className="marquee-track py-1.5 font-mono text-[12px] font-bold tracking-[0.5px]">
        {sequence.map((item, i) => (
          <span key={i} className="mx-5 inline-block">
            {item}
          </span>
        ))}
      </div>
    </div>
  );
}

export function SiteHeader() {
  return (
    <>
    <MarqueeBar />
    <header className="sticky top-0 z-40 w-full border-b border-border bg-background/90 backdrop-blur-sm">
      <div className="mx-auto max-w-6xl px-5 sm:px-6 h-16 sm:h-[72px] flex items-center justify-between gap-4">
        <Link to="/" className="flex items-center shrink-0">
          <img
            src={logoAsset.url}
            alt="Adult Money"
            className="h-10 sm:h-11 w-auto block border border-border rounded-[10px]"
          />
        </Link>
        <nav className="hidden sm:flex items-center gap-8 text-[15px] font-semibold">
          {NAV.map((n) => (
            <a key={n.href} href={n.href} className="hover:text-primary-deep transition-colors">
              {n.label}
            </a>
          ))}
          <Link to="/diy-bricks" className="hover:text-primary-deep transition-colors">
            DIY Bricks
          </Link>
          <a href="#about" className="hover:text-primary-deep transition-colors">About</a>
        </nav>
        <CartDrawer />
      </div>
    </header>
    </>
  );
}