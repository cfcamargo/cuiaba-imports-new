"use client";

import { useState } from "react";
import { ImageOff } from "lucide-react";
import { Center } from "@astryxdesign/core/Center";
import { Icon } from "@astryxdesign/core/Icon";
import { cn } from "@/lib/utils";

interface ProductImageProps {
  src: string;
  alt: string;
  className?: string;
  priority?: boolean;
}

/**
 * As fotos vêm de dezenas de sites diferentes (cadastradas na planilha), então usamos <img> direto
 * com carregamento preguiçoso e um placeholder quando o link estiver quebrado.
 */
export default function ProductImage({ src, alt, className, priority }: ProductImageProps) {
  const [hasError, setHasError] = useState(!src);

  if (hasError) {
    return (
      <Center className="size-full bg-muted">
        <Icon icon={ImageOff} size="lg" color="disabled" label="Imagem indisponível" />
      </Center>
    );
  }

  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={src}
      alt={alt}
      loading={priority ? "eager" : "lazy"}
      fetchPriority={priority ? "high" : "auto"}
      decoding="async"
      referrerPolicy="no-referrer"
      onError={() => setHasError(true)}
      className={cn("size-full bg-white object-contain p-4 mix-blend-multiply", className)}
    />
  );
}
