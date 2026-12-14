"use client";

import { usePathname } from "next/navigation";
import { MessageCircle } from "lucide-react";
import { IconButton } from "@astryxdesign/core/IconButton";
import { Icon } from "@astryxdesign/core/Icon";
import { whatsappUrl } from "@/lib/site";
import { trackWhatsAppClick } from "@/lib/tracking";

/** Botão flutuante de WhatsApp. Na página de produto ele some, porque lá existe a barra de orçamento. */
export default function WhatsAppFab() {
  const pathname = usePathname();
  if (/^\/shop\/[^/]+/.test(pathname)) return null;

  return (
    <IconButton
      label="Falar no WhatsApp"
      tooltip="Fale com a gente no WhatsApp"
      variant="primary"
      size="lg"
      elevation="high"
      icon={<Icon icon={MessageCircle} size="lg" />}
      href={whatsappUrl("Olá! Vim pelo site e gostaria de mais informações.")}
      target="_blank"
      rel="noopener noreferrer"
      onClick={() => trackWhatsAppClick({ source: "floating_button" })}
      className="fixed bottom-5 right-5 z-40 size-14 rounded-full bg-success text-on-success md:bottom-8 md:right-8"
    />
  );
}
