import { Link } from "@tanstack/react-router";
import { CartDrawer } from "./CartDrawer";
import logoAsset from "@/assets/adult-money-logo.jpg.asset.json";

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-40 w-full border-b border-border bg-background/85 backdrop-blur-sm">
      <div className="mx-auto max-w-6xl px-4 h-14 flex items-center justify-between">
        <Link to="/" className="flex items-center gap-2">
          <img src={logoAsset.url} alt="Adult Money" width={36} height={36} className="rounded-md" />
          <span className="font-pixel text-primary text-sm hidden sm:inline">ADULT MONEY</span>
        </Link>
        <CartDrawer />
      </div>
    </header>
  );
}