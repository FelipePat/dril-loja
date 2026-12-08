import { PRODUCTS, type Category } from "@/lib/products";
import { ProductCard } from "./ProductCard";

export function ProductGrid({ category }: { category?: Category }) {
  const items = category ? PRODUCTS.filter((p) => p.category === category) : PRODUCTS;
  return (
    <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
      {items.map((product) => (
        <ProductCard key={product.id} product={product} index={PRODUCTS.indexOf(product)} />
      ))}
    </div>
  );
}
