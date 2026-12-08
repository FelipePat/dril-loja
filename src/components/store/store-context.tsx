import { createContext, useCallback, useContext, useMemo, useState, type ReactNode } from "react";

import * as cart from "@/lib/cart";
import type { CartLine } from "@/lib/cart";
import type { Size } from "@/lib/products";

type StoreValue = {
  lines: CartLine[];
  count: number;
  add: (productId: string, size: Size | null, qty?: number) => void;
  setQty: (productId: string, size: Size | null, qty: number) => void;
  remove: (productId: string, size: Size | null) => void;
  clear: () => void;
  remaining: (productId: string) => number;
  cartOpen: boolean;
  setCartOpen: (open: boolean) => void;
  quickAddId: string | null;
  openQuickAdd: (productId: string) => void;
  closeQuickAdd: () => void;
  fitOpen: boolean;
  setFitOpen: (open: boolean) => void;
  searchOpen: boolean;
  setSearchOpen: (open: boolean) => void;
};

const StoreContext = createContext<StoreValue | null>(null);

export function StoreProvider({ children }: { children: ReactNode }) {
  const [lines, setLines] = useState<CartLine[]>([]);
  const [cartOpen, setCartOpen] = useState(false);
  const [quickAddId, setQuickAddId] = useState<string | null>(null);
  const [fitOpen, setFitOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);

  const add = useCallback((productId: string, size: Size | null, qty = 1) => {
    setLines((prev) => cart.addItem(prev, productId, size, qty));
  }, []);
  const setQty = useCallback((productId: string, size: Size | null, qty: number) => {
    setLines((prev) => cart.setQty(prev, productId, size, qty));
  }, []);
  const remove = useCallback((productId: string, size: Size | null) => {
    setLines((prev) => cart.removeItem(prev, productId, size));
  }, []);
  const clear = useCallback(() => setLines([]), []);

  const value = useMemo<StoreValue>(
    () => ({
      lines,
      count: cart.countItems(lines),
      add,
      setQty,
      remove,
      clear,
      remaining: (productId) => cart.remainingUnits(lines, productId),
      cartOpen,
      setCartOpen,
      quickAddId,
      openQuickAdd: setQuickAddId,
      closeQuickAdd: () => setQuickAddId(null),
      fitOpen,
      setFitOpen,
      searchOpen,
      setSearchOpen,
    }),
    [lines, add, setQty, remove, clear, cartOpen, quickAddId, fitOpen, searchOpen],
  );

  return <StoreContext.Provider value={value}>{children}</StoreContext.Provider>;
}

export function useStore(): StoreValue {
  const ctx = useContext(StoreContext);
  if (!ctx) throw new Error("useStore must be used inside StoreProvider");
  return ctx;
}
