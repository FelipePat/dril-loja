import { describe, expect, it } from "vitest";

import {
  addItem,
  countItems,
  hasFreeStickerPack,
  remainingUnits,
  removeItem,
  setQty,
  subtotalCents,
  type CartLine,
} from "@/lib/cart";
import { formatBRL } from "@/lib/products";

describe("cart rules", () => {
  it("charges R$ 135,00 per tee and R$ 25,00 per sticker pack", () => {
    let lines: CartLine[] = [];
    lines = addItem(lines, "pomba-gasmask", "M", 2);
    lines = addItem(lines, "pack-stickers-guerrilha", null, 1);
    expect(subtotalCents(lines)).toBe(29500);
    expect(formatBRL(subtotalCents(lines))).toBe("R$ 295,00");
  });

  it("limits each numbered piece to 30 units across all sizes", () => {
    let lines: CartLine[] = [];
    lines = addItem(lines, "pomba-pixadora", "P", 20);
    lines = addItem(lines, "pomba-pixadora", "GG", 20);
    expect(countItems(lines)).toBe(30);
    expect(remainingUnits(lines, "pomba-pixadora")).toBe(0);
    expect(addItem(lines, "pomba-pixadora", "M", 1)).toEqual(lines);
    expect(setQty(lines, "pomba-pixadora", "P", 25).find((l) => l.size === "P")?.qty).toBe(20);
    // Other pieces keep their own 30.
    expect(remainingUnits(lines, "original-drip")).toBe(30);
  });

  it("merges the same size, changes quantity and removes lines", () => {
    let lines: CartLine[] = [];
    lines = addItem(lines, "original-drip", "G", 1);
    lines = addItem(lines, "original-drip", "G", 1);
    lines = addItem(lines, "original-drip", "XG", 1);
    expect(lines).toHaveLength(2);
    lines = setQty(lines, "original-drip", "G", 5);
    expect(countItems(lines)).toBe(6);
    lines = setQty(lines, "original-drip", "XG", 0);
    lines = removeItem(lines, "original-drip", "G");
    expect(lines).toEqual([]);
  });

  it("includes a free sticker pack in every order", () => {
    expect(hasFreeStickerPack([])).toBe(false);
    expect(hasFreeStickerPack(addItem([], "pomba-gasmask", "M", 1))).toBe(true);
    expect(hasFreeStickerPack(addItem([], "pack-stickers-guerrilha", null, 1))).toBe(true);
  });
});
