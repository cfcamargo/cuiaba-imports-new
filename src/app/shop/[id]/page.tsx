import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Grid } from "@astryxdesign/core/Grid";
import { VStack } from "@astryxdesign/core/VStack";
import { HStack } from "@astryxdesign/core/HStack";
import { Heading } from "@astryxdesign/core/Heading";
import { Text } from "@astryxdesign/core/Text";
import { Card } from "@astryxdesign/core/Card";
import { AspectRatio } from "@astryxdesign/core/AspectRatio";
import { Badge } from "@astryxdesign/core/Badge";
import { StatusDot } from "@astryxdesign/core/StatusDot";
import { Link } from "@astryxdesign/core/Link";
import { Divider } from "@astryxdesign/core/Divider";
import PageContainer from "@/components/shared/page-container";
import PageBreadcrumbs from "@/components/shared/page-breadcrumbs";
import SectionHeader from "@/components/shared/section-header";
import ProductImage from "@/components/product/product-image";
import PurchasePanel from "@/components/product/purchase-panel";
import YouTubeEmbed from "@/components/product/youtube-embed";
import ProductCarousel from "@/components/product/product-carousel";
import { getProductById, getRelatedProducts, isYouTubeVideoAvailable } from "@/lib/products";
import { categoryHref } from "@/lib/category-icons";
import { shopHref } from "@/lib/shop-url";
import { youtubeId } from "@/lib/utils";

export const revalidate = 300;

// Nenhuma página é gerada no build: cada produto é renderizado no primeiro acesso e fica em cache (ISR)
export function generateStaticParams() {
  return [];
}

type Params = Promise<{ id: string }>;

async function loadProduct(params: Params) {
  const { id } = await params;
  const numericId = Number(id);
  if (!Number.isInteger(numericId) || numericId <= 0) return null;
  return getProductById(numericId);
}

function summary(text: string, max = 160) {
  const clean = text.replace(/\s+/g, " ").trim();
  return clean.length > max ? `${clean.slice(0, max - 1).trimEnd()}…` : clean;
}

export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
  const product = await loadProduct(params);
  if (!product) return { title: "Produto não encontrado" };

  const description =
    summary(product.description) || `${product.title} ${product.sub} — peça seu orçamento pelo WhatsApp.`.trim();

  return {
    title: product.title,
    description,
    alternates: { canonical: `/shop/${product.id}` },
    // preview bonito quando o link é compartilhado no WhatsApp / Instagram
    openGraph: {
      type: "website",
      title: product.title,
      description,
      images: product.cover ? [{ url: product.cover, alt: product.title }] : undefined,
    },
    twitter: {
      card: "summary_large_image",
      title: product.title,
      description,
      images: product.cover ? [product.cover] : undefined,
    },
  };
}

export default async function ProductDetails({ params }: { params: Params }) {
  const product = await loadProduct(params);
  if (!product) notFound();

  const rawVideoId = youtubeId(product.videoURL);
  const [related, hasVideo] = await Promise.all([
    getRelatedProducts(product),
    rawVideoId ? isYouTubeVideoAvailable(rawVideoId) : false,
  ]);
  const videoId = hasVideo ? rawVideoId : null;
  const isAvailable = product.qtd > 0;

  return (
    <PageContainer gap={10} paddingBlock={6} className="pb-28 md:pb-8">
      <VStack gap={6}>
        <PageBreadcrumbs
          items={[
            { label: "Início", href: "/" },
            { label: "Loja", href: "/shop" },
            ...(product.category ? [{ label: product.category, href: categoryHref(product.category) }] : []),
            { label: product.title },
          ]}
        />

        <Grid columns={{ minWidth: 320, max: 2 }} gap={10} align="start">
          <Card padding={0} className="overflow-hidden md:sticky md:top-24">
            <AspectRatio ratio={1}>
              <ProductImage src={product.cover} alt={product.title} priority className="p-8" />
            </AspectRatio>
          </Card>

          <VStack gap={6}>
            <VStack gap={3}>
              <HStack gap={2} vAlign="center" wrap="wrap">
                {product.brand && (
                  <Link href={shopHref({ brand: product.brand })} color="secondary" weight="medium">
                    {product.brand}
                  </Link>
                )}
                {product.mostSellHome && <Badge variant="orange" label="Mais vendido" />}
                {!product.mostSellHome && product.mostSearchShop && <Badge variant="blue" label="Em alta" />}
              </HStack>
              <Heading level={1} type="display-2" textWrap="balance" className="max-sm:text-2xl">
                {product.title}
              </Heading>
              {product.sub && (
                <Text type="large" color="secondary">
                  {product.sub}
                </Text>
              )}
              <HStack gap={2} vAlign="center">
                <StatusDot
                  variant={isAvailable ? "success" : "neutral"}
                  label={isAvailable ? "Em estoque" : "Sob consulta"}
                  isPulsing={isAvailable}
                />
                <Text weight="medium">{isAvailable ? "Em estoque — pronta entrega" : "Disponibilidade sob consulta"}</Text>
              </HStack>
            </VStack>

            <Divider />

            <PurchasePanel product={{ id: product.id, title: product.title, variants: product.variants }} />
          </VStack>
        </Grid>
      </VStack>

      {(product.description || videoId) && (
        <Grid columns={{ minWidth: 320, max: videoId && product.description ? 2 : 1 }} gap={10} align="start">
          {product.description && (
            <VStack gap={3} as="section">
              <Heading level={2}>Sobre o produto</Heading>
              <Text as="p" textWrap="pretty" className="leading-relaxed whitespace-pre-line">
                {product.description}
              </Text>
            </VStack>
          )}
          {videoId && (
            <VStack gap={3} as="section">
              <Heading level={2}>Vídeo</Heading>
              <YouTubeEmbed id={videoId} title={product.title} />
            </VStack>
          )}
        </Grid>
      )}

      {related.length > 0 && (
        <VStack gap={5} as="section" className="reveal">
          <SectionHeader
            title="Você também pode gostar"
            action={product.category ? { label: `Ver ${product.category.toLowerCase()}`, href: categoryHref(product.category) } : undefined}
          />
          <ProductCarousel label="Produtos relacionados" products={related} />
        </VStack>
      )}
    </PageContainer>
  );
}
