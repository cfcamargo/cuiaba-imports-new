"use client";

import { MessageCircle } from "lucide-react";
import { ClickableCard } from "@astryxdesign/core/ClickableCard";
import { AspectRatio } from "@astryxdesign/core/AspectRatio";
import { VStack } from "@astryxdesign/core/VStack";
import { HStack } from "@astryxdesign/core/HStack";
import { Text } from "@astryxdesign/core/Text";
import { Badge } from "@astryxdesign/core/Badge";
import { StatusDot } from "@astryxdesign/core/StatusDot";
import { IconButton } from "@astryxdesign/core/IconButton";
import { Icon } from "@astryxdesign/core/Icon";
import type { ProductProps } from "@/types/Product";
import { whatsappUrl } from "@/lib/site";
import { trackWhatsAppClick } from "@/lib/tracking";
import ProductImage from "./product-image";

interface ProductCardProps {
  product: ProductProps;
  priority?: boolean;
}

export default function ProductCard({ product, priority }: ProductCardProps) {
  const isAvailable = product.qtd > 0;
  const message = `Olá! Gostaria de um orçamento do ${product.title}.`;

  return (
    <ClickableCard
      label={product.title}
      href={`/shop/${product.id}`}
      padding={0}
      height="100%"
      className="group overflow-hidden transition-shadow duration-300 hover:shadow-lg"
    >
      <VStack height="100%">
        <AspectRatio ratio={1} className="overflow-hidden">
          <ProductImage
            src={product.cover}
            alt={product.title}
            priority={priority}
            className="transition-transform duration-500 ease-out group-hover:scale-105"
          />
        </AspectRatio>

        {(product.mostSellHome || product.mostSearchShop) && (
          <HStack gap={1} className="absolute left-3 top-3">
            {product.mostSellHome && <Badge variant="orange" label="Mais vendido" />}
            {!product.mostSellHome && product.mostSearchShop && <Badge variant="blue" label="Em alta" />}
          </HStack>
        )}

        <VStack gap={1} padding={4} className="flex-1">
          {product.brand && (
            <Text type="supporting" color="secondary" weight="medium" maxLines={1}>
              {product.brand}
            </Text>
          )}
          <Text weight="semibold" maxLines={2} hasTruncateTooltip={false}>
            {product.title}
          </Text>
          {product.sub && (
            <Text type="supporting" color="secondary" maxLines={1} hasTruncateTooltip={false}>
              {product.sub}
            </Text>
          )}

          <HStack gap={2} vAlign="center" hAlign="between" className="mt-auto pt-3">
            <HStack gap={1.5} vAlign="center">
              <StatusDot variant={isAvailable ? "success" : "neutral"} label={isAvailable ? "Em estoque" : "Sob consulta"} />
              <Text type="supporting" color="secondary">
                {isAvailable ? "Em estoque" : "Sob consulta"}
              </Text>
            </HStack>
            <IconButton
              label={`Pedir orçamento de ${product.title} no WhatsApp`}
              tooltip="Orçamento no WhatsApp"
              variant="ghost"
              size="sm"
              icon={<Icon icon={MessageCircle} />}
              href={whatsappUrl(message)}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() =>
                trackWhatsAppClick({ source: "product_card", product_id: product.id, product_title: product.title })
              }
            />
          </HStack>
        </VStack>
      </VStack>
    </ClickableCard>
  );
}
