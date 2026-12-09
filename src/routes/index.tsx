import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";
import { Hero } from "@/components/sections/Hero";
import { ProductGrid } from "@/components/store/ProductGrid";
import { ManifestoSection } from "@/components/sections/ManifestoSection";
import { StickerMap } from "@/components/sections/StickerMap";
import { Newsletter } from "@/components/sections/Newsletter";
import { Button } from "@/components/ui/button";
import { pageHead } from "@/lib/head";
export const Route = createFileRoute("/")({
  head: () =>
    pageHead(
      "DRIL / DROP 01: Onipresente",
      "Streetwear subterrâneo de Curitiba. Camisetas heavyweight boxy, 30 peças numeradas por modelo e guerrilha adesiva.",
    ),
  component: Index,
});
function Index() {
  return (
    <main>
      <Hero />
      <div className="border-b border-border bg-primary py-3 text-center font-mono text-[10px] font-bold tracking-[.2em] text-primary-foreground sm:text-xs">
        260G DE PRESENÇA • BOXY / OVERSIZED • FEITO EM CURITIBA
      </div>
      <section id="drop-01" className="mx-auto max-w-7xl px-4 pt-16 sm:px-6">
        <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="font-mono text-xs tracking-[.25em] text-primary">
              [01] / PRIMEIRA INVASÃO
            </p>
            <h2 className="mt-3 font-display text-5xl sm:text-7xl">THE DROP.</h2>
          </div>
          <Button variant="ghost" asChild className="font-mono text-xs">
            <Link to="/catalog">
              CATÁLOGO COMPLETO <ArrowUpRight />
            </Link>
          </Button>
        </div>
        <ProductGrid />
      </section>
      <StickerMap />
      <ManifestoSection />
      <Newsletter />
    </main>
  );
}
