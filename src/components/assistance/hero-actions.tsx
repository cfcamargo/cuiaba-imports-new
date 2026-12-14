"use client";

import { MessageCircle } from "lucide-react";
import { HStack } from "@astryxdesign/core/HStack";
import { Button } from "@astryxdesign/core/Button";
import { Icon } from "@astryxdesign/core/Icon";
import { trackWhatsAppClick } from "@/lib/tracking";

export default function AssistanceHeroActions({ href }: { href: string }) {
  return (
    <HStack gap={2} wrap="wrap">
      <Button
        label="Solicitar orçamento"
        variant="primary"
        size="lg"
        icon={<Icon icon={MessageCircle} />}
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        onClick={() => trackWhatsAppClick({ source: "assistance_page" })}
        className="bg-success text-on-success"
      />
    </HStack>
  );
}
