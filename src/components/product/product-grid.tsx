import { Grid } from "@astryxdesign/core/Grid";
import type { ProductProps } from "@/types/Product";
import ProductCard from "./product-card";

export default function ProductGrid({ products, priorityCount = 0 }: { products: ProductProps[]; priorityCount?: number }) {
  return (
    <Grid columns={{ minWidth: 160, max: 4 }} gap={4}>
      {products.map((product, i) => (
        <ProductCard key={product.id} product={product} priority={i < priorityCount} />
      ))}
    </Grid>
  );
}
