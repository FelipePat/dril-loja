import teeGasmaskFront from "@/assets/tee-gasmask-front.jpg.asset.json";
import teeGasmaskBack from "@/assets/tee-gasmask-back.jpg.asset.json";
import teePixadoraFront from "@/assets/tee-pixadora-front.jpg.asset.json";
import teePixadoraBack from "@/assets/tee-pixadora-back.jpg.asset.json";
import teeDripFront from "@/assets/tee-drip-front.jpg.asset.json";
import teeDripBack from "@/assets/tee-drip-back.jpg.asset.json";
import stickersFront from "@/assets/stickers-front.jpg.asset.json";
import stickersAlt from "@/assets/stickers-alt.jpg.asset.json";

export const SIZES = ["P", "M", "G", "GG", "XG"] as const;
export type Size = (typeof SIZES)[number];

export type Category = "camisetas" | "stickers";

export const CATEGORIES: { id: Category; label: string }[] = [
  { id: "camisetas", label: "CAMISETAS" },
  { id: "stickers", label: "STICKERS" },
];

/** Every numbered piece of a drop is limited to this many units. */
export const UNITS_PER_PIECE = 30;

export type Product = {
  id: string;
  name: string;
  kind: string;
  category: Category;
  priceCents: number;
  detail: string;
  /** Numbered pieces are capped at UNITS_PER_PIECE and need a size. */
  numbered: boolean;
  tags: string[];
  front: string;
  back: string;
  backLabel: string;
};

export const PRODUCTS: Product[] = [
  {
    id: "pomba-gasmask",
    name: "Pomba Gasmask",
    kind: "Camiseta Heavyweight Boxy",
    category: "camisetas",
    priceCents: 13500,
    detail: "Black / algodão 260g",
    numbered: true,
    tags: ["HEAVYWEIGHT 260G", "DROP 01"],
    front: teeGasmaskFront.url,
    back: teeGasmaskBack.url,
    backLabel: "VERSO",
  },
  {
    id: "pomba-pixadora",
    name: "Pomba Pixadora",
    kind: "Camiseta Heavyweight Boxy",
    category: "camisetas",
    priceCents: 13500,
    detail: "Off-White / algodão 260g",
    numbered: true,
    tags: ["HEAVYWEIGHT 260G", "DROP 01"],
    front: teePixadoraFront.url,
    back: teePixadoraBack.url,
    backLabel: "VERSO",
  },
  {
    id: "original-drip",
    name: "Original Drip",
    kind: "Camiseta Heavyweight Boxy",
    category: "camisetas",
    priceCents: 13500,
    detail: "Carbon Grey / algodão 260g",
    numbered: true,
    tags: ["HEAVYWEIGHT 260G", "DROP 01"],
    front: teeDripFront.url,
    back: teeDripBack.url,
    backLabel: "VERSO",
  },
  {
    id: "pack-stickers-guerrilha",
    name: "DRIL Guerrilha",
    kind: "Pack Stickers",
    category: "stickers",
    priceCents: 2500,
    detail: "90x110mm / 15 unidades",
    numbered: false,
    tags: ["15 UNIDADES", "DROP 01"],
    front: stickersFront.url,
    back: stickersAlt.url,
    backLabel: "NA RUA",
  },
];

export function getProduct(id: string): Product | undefined {
  return PRODUCTS.find((p) => p.id === id);
}

export function formatBRL(cents: number): string {
  const [whole = "0", frac = "00"] = (cents / 100).toFixed(2).split(".");
  return `R$ ${whole.replace(/\B(?=(\d{3})+(?!\d))/g, ".")},${frac}`;
}
