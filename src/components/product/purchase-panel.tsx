"use client";

import { useRef, useState } from "react";
import { Check, MessageCircle, Share2 } from "lucide-react";
import { VStack } from "@astryxdesign/core/VStack";
import { HStack } from "@astryxdesign/core/HStack";
import { Text } from "@astryxdesign/core/Text";
import { Button } from "@astryxdesign/core/Button";
import { Icon } from "@astryxdesign/core/Icon";
import { ToggleButton, ToggleButtonGroup } from "@astryxdesign/core/ToggleButton";
import { useToast } from "@astryxdesign/core/Toast";
import type { ProductProps } from "@/types/Product";
import { whatsappUrl } from "@/lib/site";
import { trackWhatsAppClick } from "@/lib/tracking";
import { cn } from "@/lib/utils";

interface PurchasePanelProps {
  product: Pick<ProductProps, "id" | "title" | "variants">;
}

/** Escolha de versão + botão de orçamento no WhatsApp (com barra fixa no celular). */
export default function PurchasePanel({ product }: PurchasePanelProps) {
  const showToast = useToast();
  const [variant, setVariant] = useState<string | null>(null);
  const [hasError, setHasError] = useState(false);
  const [shakeKey, setShakeKey] = useState(0);
  const variantsRef = useRef<HTMLDivElement>(null);
  const hasVariants = product.variants.length > 0;

  const requestQuote = (source: "product_details_button" | "product_details_sticky") => {
    if (hasVariants && !variant) {
      setHasError(true);
      setShakeKey((k) => k + 1);
      variantsRef.current?.scrollIntoView({ behavior: "smooth", block: "center" });
      return;
    }

    const lines = [
      `Olá! Gostaria de um orçamento do *${product.title}*${variant ? ` na versão *${variant}*` : ""}.`,
      typeof window !== "undefined" ? window.location.href.split("?")[0] : "",
    ].filter(Boolean);

    trackWhatsAppClick({ source, product_id: product.id, product_title: product.title, variant });
    // nova aba mantém a página viva para as tags de conversão dispararem
    window.open(whatsappUrl(lines.join("\n")), "_blank", "noopener,noreferrer");
  };

  const share = async () => {
    const url = window.location.href.split("?")[0];
    try {
      if (navigator.share) {
        await navigator.share({ title: product.title, url });
      } else {
        await navigator.clipboard.writeText(url);
        showToast({ body: "Link copiado! Agora é só colar onde quiser.", uniqueID: "share" });
      }
    } catch {
      // usuário cancelou o compartilhamento
    }
  };

  return (
    <>
      <VStack gap={5}>
        {hasVariants && (
          <VStack gap={2} ref={variantsRef}>
            <Text type="label" weight="semibold">
              Escolha a versão
            </Text>
            <VStack key={shakeKey} hAlign="start" className={cn(hasError && "animate-[shake_0.4s_ease-in-out]")}>
              <ToggleButtonGroup
                label="Versão do produto"
                className="flex-wrap gap-2"
                value={variant}
                onChange={(value) => {
                  setVariant(typeof value === "string" ? value : null);
                  setHasError(false);
                }}
              >
                {product.variants.map((v) => (
                  <ToggleButton
                    key={v}
                    value={v}
                    label={v}
                    className="border border-border aria-pressed:border-transparent aria-pressed:bg-inverted aria-pressed:text-on-dark"
                  />
                ))}
              </ToggleButtonGroup>
            </VStack>
            {hasError && (
              <Text type="supporting" className="text-error">
                Selecione uma versão para continuar.
              </Text>
            )}
          </VStack>
        )}

        <HStack gap={2} wrap="wrap">
          <Button
            id="whatsapp_button"
            data-gtm="whatsapp_button"
            label="Solicitar orçamento no WhatsApp"
            variant="primary"
            size="lg"
            icon={<Icon icon={MessageCircle} />}
            onClick={() => requestQuote("product_details_button")}
            className="grow bg-success text-on-success sm:grow-0"
          />
          <Button label="Compartilhar" size="lg" icon={<Icon icon={Share2} />} onClick={share} />
        </HStack>

        <VStack gap={2}>
          {["Produto 100% original", "Atendimento personalizado pelo WhatsApp", "Assistência técnica especializada"].map(
            (item) => (
              <HStack key={item} gap={2} vAlign="center">
                <Icon icon={Check} size="sm" color="success" />
                <Text color="secondary">{item}</Text>
              </HStack>
            )
          )}
        </VStack>
      </VStack>

      {/* Barra fixa no celular: o botão de orçamento fica sempre ao alcance do polegar */}
      <HStack
        gap={2}
        vAlign="center"
        className="fixed inset-x-0 bottom-0 z-40 border-t border-border bg-surface/95 px-4 pt-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] backdrop-blur md:hidden"
      >
        <VStack className="min-w-0 flex-1">
          <Text type="supporting" color="secondary" maxLines={1}>
            {variant ? `Versão: ${variant}` : product.title}
          </Text>
        </VStack>
        <Button
          label="Pedir orçamento"
          variant="primary"
          icon={<Icon icon={MessageCircle} />}
          onClick={() => requestQuote("product_details_sticky")}
          className="shrink-0 bg-success text-on-success"
        />
      </HStack>
    </>
  );
}
