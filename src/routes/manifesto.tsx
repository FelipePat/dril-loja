import { createFileRoute } from "@tanstack/react-router";
import { ManifestoSection } from "@/components/sections/ManifestoSection";
import { Newsletter } from "@/components/sections/Newsletter";
import { pageHead } from "@/lib/head";
export const Route = createFileRoute("/manifesto")({
  head: () =>
    pageHead(
      "Manifesto — DRIL / Onipresente no Asfalto",
      "Invasão silenciosa. A DRIL nasceu no frio e no concreto de Curitiba. Conheça a Pomba Marrenta.",
    ),
  component: Manifesto,
});
function Manifesto() {
  return (
    <main>
      <div className="mx-auto max-w-7xl px-4 pt-16 sm:px-6">
        <p className="font-mono text-xs tracking-[.3em] text-primary">CURITIBA / SUBTERRÂNEO</p>
        <h1 className="mt-4 font-display text-6xl sm:text-8xl">MANIFESTO.</h1>
      </div>
      <ManifestoSection full />
      <Newsletter />
    </main>
  );
}
