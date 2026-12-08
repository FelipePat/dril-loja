import { SIZES, type Size } from "./products";

/** Boxy cut measurements in cm (flat width, length). */
export const FIT_TABLE: { size: Size; width: number; length: number; sleeve: number }[] = [
  { size: "P", width: 56, length: 68, sleeve: 22 },
  { size: "M", width: 59, length: 70, sleeve: 23 },
  { size: "G", width: 62, length: 72, sleeve: 24 },
  { size: "GG", width: 65, length: 74, sleeve: 25 },
  { size: "XG", width: 68, length: 76, sleeve: 26 },
];

const HEIGHT_STEPS = [165, 173, 181, 189];
const WEIGHT_STEPS = [60, 72, 84, 96];

const stepIndex = (value: number, steps: number[]) => steps.filter((s) => value >= s).length;

/** Estimated size for the boxy cut; "extra" goes one size up for a baggier fit. */
export function recommendSize(heightCm: number, weightKg: number, extra: boolean): Size {
  const base = Math.max(stepIndex(heightCm, HEIGHT_STEPS), stepIndex(weightKg, WEIGHT_STEPS));
  const index = Math.min(SIZES.length - 1, base + (extra ? 1 : 0));
  return SIZES[index] ?? "M";
}
