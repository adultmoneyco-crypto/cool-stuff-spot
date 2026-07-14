import { Link } from "@tanstack/react-router";
import { CartDrawer } from "./CartDrawer";
import logoAsset from "@/assets/logo-mark.png.asset.json";

const NAV = [
  { href: "#shop", label: "Shop" },
  { href: "#about", label: "About" },
];

export function SiteHeader() {
  return (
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
        </nav>
        <CartDrawer />
      </div>
    </header>
  );
}