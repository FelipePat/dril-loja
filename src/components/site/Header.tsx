import { useState } from "react";
import { Link } from "@tanstack/react-router";
import { Menu, Search, ShoppingBag } from "lucide-react";

import logo from "@/assets/logo-badge.jpg.asset.json";
import { Sheet, SheetContent, SheetDescription, SheetTitle } from "@/components/ui/sheet";
import { useStore } from "@/components/store/store-context";

const linkClass =
  "font-mono text-xs font-bold tracking-widest text-foreground/80 transition-colors hover:text-primary data-[status=active]:text-primary";

function NavLinks({ onNavigate }: { onNavigate?: () => void }) {
  const click = onNavigate ? { onClick: onNavigate } : {};
  return (
    <>
      <Link to="/" hash="drop-01" className={linkClass} activeOptions={{ includeHash: true }} {...click}>
        [DROP 01]
      </Link>
      <Link to="/catalog" className={linkClass} {...click}>
        [CATALOG]
      </Link>
      <Link to="/manifesto" className={linkClass} {...click}>
        [MANIFESTO]
      </Link>
      <Link to="/sticker-map" className={linkClass} {...click}>
        [STICKER MAP]
      </Link>
    </>
  );
}

export function Header() {
  const { count, setCartOpen, setSearchOpen } = useStore();
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 px-3 pt-3 sm:px-6">
      <div className="mx-auto flex max-w-7xl items-center gap-3 border-2 border-foreground bg-background/90 px-3 py-2 shadow-[6px_6px_0_0_var(--primary)] backdrop-blur-md sm:gap-6 sm:px-4">
        <Link to="/" className="flex min-w-0 items-center gap-2.5" aria-label="DRIL — início">
          <img
            src={logo.url}
            alt=""
            width={40}
            height={40}
            className="size-10 shrink-0 border border-border object-cover"
          />
          <span className="font-display text-3xl leading-none tracking-wide">DRIL</span>
        </Link>

        <nav className="ml-4 hidden items-center gap-6 lg:flex" aria-label="Principal">
          <NavLinks />
        </nav>

        <div className="ml-auto flex items-center gap-1.5">
          <button
            type="button"
            onClick={() => setSearchOpen(true)}
            className="edge-glitch flex h-10 cursor-pointer items-center gap-2 border-2 border-border px-3 font-mono text-xs font-bold tracking-widest"
          >
            <Search className="size-4 shrink-0" />
            <span className="hidden sm:inline">[SEARCH]</span>
            <span className="sr-only sm:hidden">Buscar</span>
          </button>
          <button
            type="button"
            onClick={() => setCartOpen(true)}
            className="edge-glitch relative flex h-10 cursor-pointer items-center gap-2 border-2 border-border px-3 font-mono text-xs font-bold tracking-widest"
          >
            <ShoppingBag className="size-4 shrink-0" />
            <span className="hidden sm:inline">[CART]</span>
            <span className="sr-only sm:hidden">Carrinho</span>
            <span
              data-testid="cart-badge"
              className={`flex min-w-5 items-center justify-center px-1 text-[11px] leading-5 ${count > 0 ? "bg-primary text-primary-foreground" : "bg-concrete text-foreground"}`}
            >
              {count}
            </span>
          </button>
          <button
            type="button"
            onClick={() => setMenuOpen(true)}
            aria-label="Abrir menu"
            className="edge-glitch flex size-10 cursor-pointer items-center justify-center border-2 border-border lg:hidden"
          >
            <Menu className="size-4" />
          </button>
        </div>
      </div>

      <Sheet open={menuOpen} onOpenChange={setMenuOpen}>
        <SheetContent side="top" className="border-b-2 border-primary">
          <SheetTitle className="font-display text-4xl font-normal tracking-wide">DRIL</SheetTitle>
          <SheetDescription className="font-mono text-xs tracking-widest">
            CURITIBA / SUBTERRÂNEO
          </SheetDescription>
          <nav className="mt-6 flex flex-col gap-5" aria-label="Menu">
            <NavLinks onNavigate={() => setMenuOpen(false)} />
          </nav>
        </SheetContent>
      </Sheet>
    </header>
  );
}
