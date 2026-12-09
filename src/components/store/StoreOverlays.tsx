import { useState } from "react";
import { ArrowRight, Check, Minus, Plus, Ruler, Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTitle, SheetDescription } from "@/components/ui/sheet";
import { Dialog, DialogContent, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { getProduct, PRODUCTS, formatBRL, type Size } from "@/lib/products";
import { subtotalCents, hasFreeStickerPack } from "@/lib/cart";
import { FIT_TABLE, recommendSize } from "@/lib/fit";
import { useStore } from "./store-context";
import { SizeSelector } from "./SizeSelector";

export function StoreOverlays() {
  const store = useStore();
  const [size, setSize] = useState<Size | null>(null);
  const [qty, setQty] = useState(1);
  const [error, setError] = useState("");
  const [checkedOut, setCheckedOut] = useState(false);
  const [height, setHeight] = useState(175);
  const [weight, setWeight] = useState(75);
  const [extra, setExtra] = useState(false);
  const [query, setQuery] = useState("");
  const product = store.quickAddId ? getProduct(store.quickAddId) : undefined;
  const total = subtotalCents(store.lines);
  const matches = PRODUCTS.filter((p) =>
    `${p.name} ${p.kind}`.toLowerCase().includes(query.toLowerCase()),
  );
  return (
    <>
      <Sheet
        open={Boolean(product)}
        onOpenChange={(open) => {
          if (!open) {
            store.closeQuickAdd();
            setSize(null);
            setQty(1);
            setError("");
          }
        }}
      >
        <SheetContent className="flex w-full flex-col overflow-y-auto border-l-2 border-primary sm:max-w-lg">
          <SheetTitle className="font-display text-3xl uppercase">
            {product?.name ?? "Peça"}
          </SheetTitle>
          <SheetDescription className="font-mono text-xs">
            {product?.kind} / DROP 01
          </SheetDescription>
          {product && (
            <>
              <img
                src={product.front}
                alt={product.name}
                width={1000}
                height={1250}
                className="aspect-[4/5] max-h-80 w-full object-cover"
              />
              <div className="flex justify-between gap-3 font-mono text-sm">
                <span>{product.detail}</span>
                <strong className="text-primary">{formatBRL(product.priceCents)}</strong>
              </div>
              {product.numbered && (
                <>
                  <div className="flex items-center justify-between font-mono text-xs">
                    <span>TAMANHO</span>
                    <Button variant="ghost" onClick={() => store.setFitOpen(true)}>
                      <Ruler /> GUIA DE MEDIDAS
                    </Button>
                  </div>
                  <SizeSelector
                    value={size}
                    onChange={(s) => {
                      setSize(s);
                      setError("");
                    }}
                  />
                </>
              )}
              <div className="flex items-center gap-3 font-mono">
                <span className="mr-auto text-xs">QUANTIDADE</span>
                <Button
                  size="icon"
                  variant="outline"
                  aria-label="Diminuir quantidade"
                  onClick={() => setQty((q) => Math.max(1, q - 1))}
                >
                  <Minus />
                </Button>
                <span>{qty}</span>
                <Button
                  size="icon"
                  variant="outline"
                  aria-label="Aumentar quantidade"
                  disabled={qty >= store.remaining(product.id)}
                  onClick={() => setQty((q) => q + 1)}
                >
                  <Plus />
                </Button>
              </div>
              {error && (
                <p role="alert" className="font-mono text-xs text-destructive">
                  {error}
                </p>
              )}
              <Button
                className="mt-2 h-12 font-mono font-bold"
                disabled={store.remaining(product.id) === 0}
                onClick={() => {
                  if (product.numbered && !size) {
                    setError("Selecione seu tamanho.");
                    return;
                  }
                  store.add(product.id, product.numbered ? size : null, qty);
                  store.closeQuickAdd();
                  setSize(null);
                  setQty(1);
                  store.setCartOpen(true);
                }}
              >
                ADICIONAR AO CARRINHO <ArrowRight />
              </Button>
              <p className="font-mono text-xs text-muted-foreground">
                + PACK STICKERS BRINDE INCLUÍDO
              </p>
            </>
          )}
        </SheetContent>
      </Sheet>
      <Sheet
        open={store.cartOpen}
        onOpenChange={(open) => {
          store.setCartOpen(open);
          if (!open) setCheckedOut(false);
        }}
      >
        <SheetContent className="flex w-full flex-col border-l-2 border-primary sm:max-w-lg">
          <SheetTitle className="font-display text-4xl">CARRINHO [{store.count}]</SheetTitle>
          <SheetDescription className="font-mono text-xs">DROP 01 / ONIPRESENTE</SheetDescription>
          {checkedOut ? (
            <div className="flex flex-1 flex-col justify-center gap-5">
              <Check className="size-12 text-primary" />
              <h2 className="font-display text-4xl">PEDIDO SIMULADO.</h2>
              <p className="font-mono text-sm">
                Nenhum pagamento foi realizado. Seu carrinho continua aqui.
              </p>
              <Button onClick={() => setCheckedOut(false)}>VOLTAR AO CARRINHO</Button>
            </div>
          ) : (
            <>
              <div className="min-h-0 flex-1 overflow-y-auto">
                {store.lines.length === 0 ? (
                  <div className="py-20">
                    <p className="font-display text-3xl">O ASFALTO TE ESPERA.</p>
                    <p className="mt-3 font-mono text-xs text-muted-foreground">
                      Seu carrinho está vazio.
                    </p>
                    <Button
                      variant="outline"
                      className="mt-6"
                      onClick={() => store.setCartOpen(false)}
                    >
                      EXPLORAR O DROP <ArrowRight />
                    </Button>
                  </div>
                ) : (
                  store.lines.map((line) => {
                    const p = getProduct(line.productId);
                    if (!p) return null;
                    return (
                      <div
                        key={`${line.productId}-${line.size}`}
                        className="grid grid-cols-[90px_minmax(0,1fr)] gap-4 border-b border-border py-5"
                      >
                        <img
                          src={p.front}
                          alt={p.name}
                          width={90}
                          height={113}
                          className="aspect-[4/5] object-cover"
                        />
                        <div>
                          <h3 className="font-display text-xl uppercase">{p.name}</h3>
                          <p className="mt-1 font-mono text-xs text-muted-foreground">
                            {line.size ? `TAM. ${line.size}` : "15 STICKERS"} /{" "}
                            {formatBRL(p.priceCents)}
                          </p>
                          <div className="mt-3 flex items-center gap-2">
                            <Button
                              size="icon"
                              variant="outline"
                              aria-label={`Diminuir ${p.name}`}
                              onClick={() => store.setQty(p.id, line.size, line.qty - 1)}
                            >
                              <Minus />
                            </Button>
                            <span className="w-6 text-center font-mono text-sm">{line.qty}</span>
                            <Button
                              size="icon"
                              variant="outline"
                              aria-label={`Aumentar ${p.name}`}
                              disabled={store.remaining(p.id) === 0}
                              onClick={() => store.setQty(p.id, line.size, line.qty + 1)}
                            >
                              <Plus />
                            </Button>
                            <Button
                              size="icon"
                              variant="ghost"
                              className="ml-auto"
                              aria-label={`Remover ${p.name}`}
                              onClick={() => store.remove(p.id, line.size)}
                            >
                              <Trash2 />
                            </Button>
                          </div>
                        </div>
                      </div>
                    );
                  })
                )}
              </div>
              {hasFreeStickerPack(store.lines) && (
                <p className="border border-primary p-3 font-mono text-xs text-primary">
                  + PACK STICKERS BRINDE INCLUÍDO
                </p>
              )}
              <div className="space-y-3 border-t-2 border-foreground pt-4">
                <div className="flex justify-between font-mono text-xs">
                  <span>SUBTOTAL</span>
                  <span>{formatBRL(total)}</span>
                </div>
                <div className="flex justify-between font-mono text-xs text-muted-foreground">
                  <span>FRETE</span>
                  <span>Brasil / a calcular</span>
                </div>
                <div className="flex justify-between font-display text-3xl">
                  <span>TOTAL</span>
                  <span className="text-primary">{formatBRL(total)}</span>
                </div>
                <Button
                  disabled={!store.count}
                  className="h-12 w-full font-mono font-bold"
                  onClick={() => setCheckedOut(true)}
                >
                  CHECKOUT SIMULADO <ArrowRight />
                </Button>
                <p className="text-center font-mono text-[10px] text-muted-foreground">
                  DEMONSTRAÇÃO / SEM COBRANÇA REAL
                </p>
              </div>
            </>
          )}
        </SheetContent>
      </Sheet>
      <Dialog open={store.fitOpen} onOpenChange={store.setFitOpen}>
        <DialogContent className="max-h-[90dvh] w-[calc(100%-2rem)] overflow-y-auto border-2 border-primary sm:rounded-none">
          <DialogTitle className="font-display text-3xl">BOXY / OVERSIZED FIT</DialogTitle>
          <DialogDescription className="font-mono text-xs">
            Ombro caído. Corte amplo. Algodão 260g.
          </DialogDescription>
          <div className="grid grid-cols-2 gap-4">
            <label className="font-mono text-xs">
              ALTURA (CM)
              <input
                type="number"
                min="130"
                max="220"
                value={height}
                onChange={(e) => setHeight(Number(e.target.value))}
                className="mt-2 h-10 w-full border border-border bg-concrete px-3"
              />
            </label>
            <label className="font-mono text-xs">
              PESO (KG)
              <input
                type="number"
                min="35"
                max="180"
                value={weight}
                onChange={(e) => setWeight(Number(e.target.value))}
                className="mt-2 h-10 w-full border border-border bg-concrete px-3"
              />
            </label>
          </div>
          <label className="flex gap-3 font-mono text-xs">
            <input type="checkbox" checked={extra} onChange={(e) => setExtra(e.target.checked)} />{" "}
            QUERO AINDA MAIS LARGO
          </label>
          <p className="border-y-2 border-primary py-4 font-display text-3xl text-primary">
            SEU FIT: {recommendSize(height, weight, extra)}
          </p>
          <table className="w-full text-left font-mono text-xs">
            <thead>
              <tr>
                {["TAM.", "LARG.", "COMP.", "MANGA"].map((t) => (
                  <th key={t} className="py-2">
                    {t}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {FIT_TABLE.map((r) => (
                <tr key={r.size} className="border-t border-border">
                  <td className="py-2">{r.size}</td>
                  <td>{r.width} cm</td>
                  <td>{r.length} cm</td>
                  <td>{r.sleeve} cm</td>
                </tr>
              ))}
            </tbody>
          </table>
          <p className="font-mono text-[10px] text-muted-foreground">
            Estimativa de fit. Medidas ilustrativas: confirme as medidas finais antes da compra.
          </p>
        </DialogContent>
      </Dialog>
      <Dialog open={store.searchOpen} onOpenChange={store.setSearchOpen}>
        <DialogContent className="max-h-[85dvh] w-[calc(100%-2rem)] overflow-y-auto sm:rounded-none">
          <DialogTitle className="font-display text-3xl">BUSCAR NO DROP</DialogTitle>
          <DialogDescription className="font-mono text-xs">DROP 01 / ONIPRESENTE</DialogDescription>
          <input
            aria-label="Buscar produtos"
            autoFocus
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="POMBA, CAMISETA, STICKERS…"
            className="h-12 border-2 border-border bg-concrete px-3 font-mono text-sm"
          />
          <div className="space-y-2">
            {matches.map((p) => (
              <Button
                key={p.id}
                variant="ghost"
                className="h-auto w-full justify-start border border-border p-2"
                onClick={() => {
                  store.setSearchOpen(false);
                  store.openQuickAdd(p.id);
                }}
              >
                <img
                  src={p.front}
                  alt=""
                  width={48}
                  height={60}
                  className="h-15 w-12 object-cover"
                />
                <span className="flex flex-1 flex-col items-start font-mono">
                  <span>{p.name}</span>
                  <span className="text-primary">{formatBRL(p.priceCents)}</span>
                </span>
                <ArrowRight />
              </Button>
            ))}
            {matches.length === 0 && (
              <p className="py-8 font-mono text-xs">NENHUMA PEÇA ENCONTRADA.</p>
            )}
          </div>
        </DialogContent>
      </Dialog>
    </>
  );
}
