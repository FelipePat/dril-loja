import { useState } from "react";
import { Plus, RefreshCw } from "lucide-react";

import { UNITS_PER_PIECE, formatBRL, type Product } from "@/lib/products";
import { useStore } from "./store-context";

export function ProductCard({ product, index }: { product: Product; index: number }) {
  const { openQuickAdd, remaining } = useStore();
  const [flipped, setFlipped] = useState(false);
  const left = remaining(product.id);
  const nextNumber = String(Math.min(UNITS_PER_PIECE, UNITS_PER_PIECE - left + 1)).padStart(2, "0");
  const soldOut = left === 0;

  return (
    <article
      data-testid={`product-${product.id}`}
      className="group flex flex-col border-2 border-border bg-concrete transition-colors hover:border-foreground"
    >
      <div className="grain relative aspect-[4/5] overflow-hidden bg-muted">
        <img
          src={product.front}
          alt={`${product.kind} ${product.name} — frente`}
          width={1000}
          height={1250}
          loading="lazy"
          className={`absolute inset-0 size-full object-cover transition-opacity duration-200 group-hover:opacity-0 ${flipped ? "opacity-0" : "opacity-100"}`}
        />
        <img
          src={product.back}
          alt={`${product.kind} ${product.name} — ${product.backLabel.toLowerCase()}`}
          width={1000}
          height={1250}
          loading="lazy"
          className={`absolute inset-0 size-full object-cover transition-opacity duration-200 group-hover:opacity-100 ${flipped ? "opacity-100" : "opacity-0"}`}
        />
        <div className="absolute left-2 top-2 z-10 flex flex-col items-start gap-1">
          {product.tags.map((tag) => (
            <span
              key={tag}
              className="bg-background px-1.5 py-0.5 font-mono text-[10px] font-bold tracking-widest text-foreground"
            >
              {tag}
            </span>
          ))}
          {product.numbered && (
            <span className="bg-primary px-1.5 py-0.5 font-mono text-[10px] font-bold tracking-widest text-primary-foreground">
              NUMERADA {nextNumber}/{UNITS_PER_PIECE}
            </span>
          )}
        </div>
        <span className="absolute right-2 top-2 z-10 font-mono text-[10px] font-bold tracking-widest text-foreground/70">
          Nº 0{index + 1}
        </span>
        <button
          type="button"
          onClick={() => setFlipped((f) => !f)}
          aria-pressed={flipped}
          className="absolute bottom-2 right-2 z-10 flex cursor-pointer items-center gap-1.5 border-2 border-foreground bg-background px-2 py-1 font-mono text-[10px] font-bold tracking-widest hover:border-primary hover:text-primary"
        >
          <RefreshCw className="size-3" />
          {flipped ? "FRENTE" : product.backLabel}
        </button>
      </div>

      <div className="flex flex-1 flex-col gap-3 border-t-2 border-border p-3">
        <div className="min-w-0">
          <p className="font-mono text-[10px] tracking-widest text-muted-foreground">
            {product.kind.toUpperCase()}
          </p>
          <h3 className="font-display text-2xl uppercase leading-tight tracking-wide">
            “{product.name}”
          </h3>
          <p className="mt-1 font-mono text-xs text-muted-foreground">{product.detail}</p>
        </div>
        <div className="mt-auto grid grid-cols-[minmax(0,1fr)_auto] items-end gap-2">
          <div className="min-w-0">
            <p className="font-mono text-lg font-bold text-primary">
              {formatBRL(product.priceCents)}
            </p>
            {product.numbered && (
              <p className="font-mono text-[10px] tracking-widest text-muted-foreground">
                {soldOut ? "ESGOTADO" : `RESTAM ${left}/${UNITS_PER_PIECE}`}
              </p>
            )}
          </div>
          <button
            type="button"
            disabled={soldOut}
            onClick={() => openQuickAdd(product.id)}
            aria-label={`Adicionar ${product.name}`}
            className="btn-glitch flex h-10 shrink-0 cursor-pointer items-center gap-1.5 bg-foreground px-3 font-mono text-xs font-bold tracking-widest text-background disabled:cursor-not-allowed disabled:opacity-40"
          >
            <Plus className="size-4" />
            ADD
          </button>
        </div>
      </div>
    </article>
  );
}
