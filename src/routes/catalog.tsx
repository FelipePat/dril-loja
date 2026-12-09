import { createFileRoute, Link } from "@tanstack/react-router";
import { ProductGrid } from "@/components/store/ProductGrid";
import { CATEGORIES, type Category } from "@/lib/products";
import { pageHead } from "@/lib/head";
export const Route = createFileRoute("/catalog")({
  validateSearch: (search: Record<string, unknown>): { category?: string } =>
    typeof search["category"] === "string" ? { category: search["category"] } : {},
  head: () =>
    pageHead(
      "Catálogo / DROP 01 — DRIL",
      "Camisetas heavyweight boxy e stickers DRIL. Drop 01: Onipresente, produzido em Curitiba.",
    ),
  component: Catalog,
});
function Catalog() {
  const { category } = Route.useSearch();
  const selected: Category | undefined =
    category === "camisetas" || category === "stickers" ? category : undefined;
  return (
    <main className="mx-auto max-w-7xl px-4 pt-16 sm:px-6">
      <p className="font-mono text-xs tracking-[.3em] text-primary">DROP 01 / ONIPRESENTE</p>
      <h1 className="mt-4 font-display text-6xl sm:text-8xl">CATALOG.</h1>
      <p className="mt-4 font-mono text-xs text-muted-foreground">
        30 PEÇAS NUMERADAS POR MODELO. SEM REPOSIÇÃO.
      </p>
      <nav aria-label="Filtrar categoria" className="my-8 flex flex-wrap gap-3">
        {[{ id: "", label: "TODOS" }, ...CATEGORIES].map((c) => (
          <Link
            key={c.id}
            to="/catalog"
            search={c.id ? { category: c.id } : {}}
            className={`border-2 px-4 py-2 font-mono text-xs font-bold ${selected === c.id || (!selected && !c.id) ? "border-primary bg-primary text-primary-foreground" : "border-border hover:border-primary"}`}
          >
            {c.label}
          </Link>
        ))}
      </nav>
      <ProductGrid {...(selected ? { category: selected } : {})} />
    </main>
  );
}
