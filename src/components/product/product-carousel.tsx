import { Carousel } from "@astryxdesign/core/Carousel";
import { VStack } from "@astryxdesign/core/VStack";
import type { ProductProps } from "@/types/Product";
import ProductCard from "./product-card";

interface ProductCarouselProps {
  products: ProductProps[];
  label: string;
}

/** Trilho horizontal de produtos com setas (desktop) e arraste/scroll (mobile). */
export default function ProductCarousel({ products, label }: ProductCarouselProps) {
  return (
    <Carousel label={label} gap={4} hasSnap>
      {products.map((product) => (
        <VStack key={product.id} className="w-[62vw] shrink-0 sm:w-64">
          <ProductCard product={product} />
        </VStack>
      ))}
    </Carousel>
  );
}
