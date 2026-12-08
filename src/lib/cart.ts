import { UNITS_PER_PIECE, getProduct, type Size } from "./products";

export type CartLine = {
  productId: string;
  /** null for products without sizes (stickers). */
  size: Size | null;
  qty: number;
};

/** Sanity cap for products that are not numbered. */
export const MAX_UNNUMBERED_QTY = 99;

export function maxUnits(productId: string): number {
  return getProduct(productId)?.numbered ? UNITS_PER_PIECE : MAX_UNNUMBERED_QTY;
}

/** Units of a product in the cart, across every size. */
export function unitsOf(lines: CartLine[], productId: string): number {
  return lines.reduce((sum, l) => (l.productId === productId ? sum + l.qty : sum), 0);
}

/** Units of a product that can still be added. */
export function remainingUnits(lines: CartLine[], productId: string): number {
  return Math.max(0, maxUnits(productId) - unitsOf(lines, productId));
}

const sameLine = (l: CartLine, productId: string, size: Size | null) =>
  l.productId === productId && l.size === size;

export function addItem(
  lines: CartLine[],
  productId: string,
  size: Size | null,
  qty = 1,
): CartLine[] {
  if (!getProduct(productId)) return lines;
  const add = Math.min(Math.max(0, Math.floor(qty)), remainingUnits(lines, productId));
  if (add === 0) return lines;
  if (lines.some((l) => sameLine(l, productId, size))) {
    return lines.map((l) => (sameLine(l, productId, size) ? { ...l, qty: l.qty + add } : l));
  }
  return [...lines, { productId, size, qty: add }];
}

export function setQty(
  lines: CartLine[],
  productId: string,
  size: Size | null,
  qty: number,
): CartLine[] {
  const current = lines.find((l) => sameLine(l, productId, size));
  if (!current) return lines;
  const wanted = Math.floor(qty);
  if (wanted <= 0) return removeItem(lines, productId, size);
  const others = unitsOf(lines, productId) - current.qty;
  const capped = Math.min(wanted, maxUnits(productId) - others);
  return lines.map((l) => (sameLine(l, productId, size) ? { ...l, qty: capped } : l));
}

export function removeItem(lines: CartLine[], productId: string, size: Size | null): CartLine[] {
  return lines.filter((l) => !sameLine(l, productId, size));
}

export function countItems(lines: CartLine[]): number {
  return lines.reduce((sum, l) => sum + l.qty, 0);
}

export function subtotalCents(lines: CartLine[]): number {
  return lines.reduce((sum, l) => sum + (getProduct(l.productId)?.priceCents ?? 0) * l.qty, 0);
}

/** Every order ships with one free sticker pack. */
export function hasFreeStickerPack(lines: CartLine[]): boolean {
  return countItems(lines) > 0;
}
