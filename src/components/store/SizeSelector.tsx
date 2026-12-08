import { SIZES, type Size } from "@/lib/products";

export function SizeSelector({
  value,
  onChange,
}: {
  value: Size | null;
  onChange: (size: Size) => void;
}) {
  return (
    <div role="radiogroup" aria-label="Tamanho" className="grid grid-cols-5 gap-2">
      {SIZES.map((size) => {
        const active = value === size;
        return (
          <button
            key={size}
            type="button"
            role="radio"
            aria-checked={active}
            onClick={() => onChange(size)}
            className={`edge-glitch h-12 cursor-pointer border-2 font-mono text-sm font-bold ${
              active
                ? "border-primary bg-primary text-primary-foreground"
                : "border-border bg-background text-foreground"
            }`}
          >
            {size}
          </button>
        );
      })}
    </div>
  );
}
