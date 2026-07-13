import { Link } from "@tanstack/react-router";
import { CartDrawer } from "./CartDrawer";

const NAV = [
  { href: "#shop", label: "Shop" },
  { href: "#drops", label: "Drops" },
  { href: "#about", label: "About" },
];

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-40 w-full border-b-2 border-border bg-background/90 backdrop-blur-sm">
      <div className="mx-auto max-w-6xl px-4 h-16 flex items-center justify-between gap-4">
        <Link to="/" className="flex items-center gap-2 group">
          <span className="inline-flex items-center justify-center h-9 w-9 rounded-md bg-primary border-2 border-border shadow-hard font-pixel text-[11px] text-primary-foreground">
            A$
          </span>
          <span className="font-pixel text-foreground text-xs sm:text-sm">ADULT MONEY</span>
        </Link>
        <nav className="hidden sm:flex items-center gap-6 text-sm font-medium">
          {NAV.map((n) => (
            <a key={n.href} href={n.href} className="hover:text-primary transition-colors">
              {n.label}
            </a>
          ))}
        </nav>
        <CartDrawer />
      </div>
    </header>
  );
}