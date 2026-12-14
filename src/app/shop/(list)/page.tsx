import type { Metadata } from "next";
import { HStack } from "@astryxdesign/core/HStack";
import { VStack } from "@astryxdesign/core/VStack";
import { Text } from "@astryxdesign/core/Text";
import PageContainer from "@/components/shared/page-container";
import SectionHeader from "@/components/shared/section-header";
import PageBreadcrumbs from "@/components/shared/page-breadcrumbs";
import EmptyResult from "@/components/shared/empty-result";
import ProductGrid from "@/components/product/product-grid";
import FilterPanel from "@/components/shop/filter-panel";
import MobileFilters from "@/components/shop/mobile-filters";
import ActiveFilters from "@/components/shop/active-filters";
import ShopPagination from "@/components/shop/shop-pagination";
import { queryProducts } from "@/lib/products";
import { shopHref, type ShopParams } from "@/lib/shop-url";
import { whatsappUrl } from "@/lib/site";

type SearchParams = Promise<Record<string, string | string[] | undefined>>;

const PER_PAGE = 24;

function readParams(raw: Record<string, string | string[] | undefined>): ShopParams {
  const one = (v: string | string[] | undefined) => (Array.isArray(v) ? v[0] : v)?.trim() || undefined;
  return {
    q: one(raw.title),
    category: one(raw.categorie),
    brand: one(raw.brand),
    page: Number(one(raw.page)) || 1,
  };
}

function pageTitle({ q, category, brand }: ShopParams) {
  if (q) return `Resultados para “${q}”`;
  if (category && brand) return `${category} ${brand}`;
  return category || brand || "Todos os produtos";
}

export async function generateMetadata({ searchParams }: { searchParams: SearchParams }): Promise<Metadata> {
  const params = readParams(await searchParams);
  const title = params.q || params.category || params.brand ? pageTitle(params) : "Loja";
  return {
    title,
    description: `Confira ${title.toLowerCase()} na Cuiabá Imports: produtos originais e atendimento personalizado pelo WhatsApp.`,
    // páginas de busca não devem ser indexadas; categorias e marcas sim
    robots: params.q ? { index: false, follow: true } : undefined,
  };
}

export default async function Shop({ searchParams }: { searchParams: SearchParams }) {
  const params = readParams(await searchParams);
  const result = await queryProducts({ ...params, perPage: PER_PAGE });

  const activeFilters = [
    params.q && { label: `Busca: ${params.q}`, removeHref: shopHref({ ...params, q: undefined, page: undefined }) },
    params.category && {
      label: params.category,
      removeHref: shopHref({ ...params, category: undefined, page: undefined }),
    },
    params.brand && { label: params.brand, removeHref: shopHref({ ...params, brand: undefined, page: undefined }) },
  ].filter(Boolean) as Array<{ label: string; removeHref: string }>;

  const first = (result.page - 1) * result.perPage + 1;
  const last = first + result.products.length - 1;

  return (
    <PageContainer gap={6} paddingBlock={6}>
      <PageBreadcrumbs
        items={[
          { label: "Início", href: "/" },
          { label: "Loja", href: params.category || params.brand || params.q ? "/shop" : undefined },
          ...(params.category ? [{ label: params.category }] : []),
        ]}
      />

      <SectionHeader
        level={1}
        title={pageTitle(params)}
        description={`${result.total} ${result.total === 1 ? "produto encontrado" : "produtos encontrados"}`}
      />

      <HStack gap={8} vAlign="start">
        <VStack width={248} className="sticky top-24 hidden max-h-[calc(100dvh-7rem)] shrink-0 overflow-y-auto pr-2 lg:flex">
          <FilterPanel params={params} categories={result.categories} brands={result.brands} />
        </VStack>

        <VStack gap={5} className="min-w-0 flex-1">
          <HStack gap={3} vAlign="center" hAlign="between" wrap="wrap">
            <ActiveFilters filters={activeFilters} />
            <HStack gap={3} vAlign="center" className="ml-auto">
              {result.total > 0 && (
                <Text type="supporting" color="secondary" hasTabularNumbers>
                  Mostrando {first}–{last} de {result.total}
                </Text>
              )}
              <VStack className="lg:hidden">
                <MobileFilters
                  params={params}
                  categories={result.categories}
                  brands={result.brands}
                  activeCount={activeFilters.length}
                />
              </VStack>
            </HStack>
          </HStack>

          {result.products.length > 0 ? (
            <ProductGrid products={result.products} priorityCount={4} />
          ) : (
            <EmptyResult
              icon="search-x"
              title="Nenhum produto encontrado"
              description="Tente buscar com outras palavras ou remova algum filtro. Se preferir, fale com a gente: temos produtos que nem sempre estão no site."
              actions={[
                { label: "Ver todos os produtos", href: "/shop" },
                {
                  label: "Perguntar no WhatsApp",
                  href: whatsappUrl(
                    params.q
                      ? `Olá! Procurei por "${params.q}" no site e não encontrei. Vocês têm?`
                      : "Olá! Não encontrei o que procurava no site, podem me ajudar?"
                  ),
                  icon: "message",
                  external: true,
                  primary: true,
                },
              ]}
            />
          )}

          <HStack hAlign="center">
            <ShopPagination params={params} page={result.page} totalPages={result.pages} />
          </HStack>
        </VStack>
      </HStack>
    </PageContainer>
  );
}
