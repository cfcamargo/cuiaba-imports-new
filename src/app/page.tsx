import { VStack } from "@astryxdesign/core/VStack";
import HeroCarousel from "@/components/home/hero-carousel";
import Benefits from "@/components/home/benefits";
import CategoryGrid from "@/components/home/category-grid";
import AssistancePromo from "@/components/home/assistance-promo";
import ProductCarousel from "@/components/product/product-carousel";
import ProductGrid from "@/components/product/product-grid";
import PageContainer from "@/components/shared/page-container";
import SectionHeader from "@/components/shared/section-header";
import { getCategories, getHighlights } from "@/lib/products";
import { normalize } from "@/lib/utils";

export const revalidate = 300;

export default async function Home() {
  const [categories, highlights] = await Promise.all([getCategories(), getHighlights()]);
  const topCategories = [...categories]
    .filter((c) => normalize(c.name) !== "outro")
    .sort((a, b) => b.count - a.count)
    .slice(0, 12);

  return (
    <PageContainer gap={10} paddingBlock={6}>
      <HeroCarousel />

      <Benefits />

      <VStack gap={5} as="section" className="reveal">
        <SectionHeader
          title="Compre por categoria"
          description="Encontre rápido o que você procura."
          action={{ label: "Ver todas", href: "/shop" }}
        />
        <CategoryGrid categories={topCategories} />
      </VStack>

      {highlights.mostSell.length > 0 && (
        <VStack gap={5} as="section" className="reveal">
          <SectionHeader title="Mais vendidos" description="Os queridinhos dos nossos clientes." />
          <ProductCarousel label="Mais vendidos" products={highlights.mostSell} />
        </VStack>
      )}

      <VStack gap={5} as="section" className="reveal">
        <SectionHeader
          title="Chegaram na loja"
          description="Os últimos produtos adicionados ao catálogo."
          action={{ label: "Ver loja completa", href: "/shop" }}
        />
        <ProductGrid products={highlights.newest} />
      </VStack>

      {highlights.mostSearch.length > 0 && (
        <VStack gap={5} as="section" className="reveal">
          <SectionHeader title="Mais buscados" description="O que todo mundo está procurando agora." />
          <ProductCarousel label="Mais buscados" products={highlights.mostSearch} />
        </VStack>
      )}

      <VStack as="section" className="reveal">
        <AssistancePromo />
      </VStack>
    </PageContainer>
  );
}
