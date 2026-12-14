"use client";

import { useEffect } from "react";
import { RefreshCw, MessageCircle } from "lucide-react";
import { EmptyState } from "@astryxdesign/core/EmptyState";
import { Button } from "@astryxdesign/core/Button";
import { Icon } from "@astryxdesign/core/Icon";
import PageContainer from "@/components/shared/page-container";
import { whatsappUrl } from "@/lib/site";

export default function Error({ error, reset }: { error: Error & { digest?: string }; reset: () => void }) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <PageContainer paddingBlock={10}>
      <EmptyState
        headingLevel={1}
        icon={<Icon icon={RefreshCw} size="lg" color="secondary" />}
        title="Não conseguimos carregar os produtos agora"
        description="Pode ser uma instabilidade momentânea. Tente de novo em alguns segundos — ou fale direto com a gente no WhatsApp."
        actions={
          <>
            <Button label="Tentar novamente" onClick={reset} />
            <Button
              label="Falar no WhatsApp"
              variant="primary"
              icon={<Icon icon={MessageCircle} />}
              href={whatsappUrl("Olá! Tentei ver os produtos no site mas não carregou. Podem me ajudar?")}
              target="_blank"
              rel="noopener noreferrer"
            />
          </>
        }
      />
    </PageContainer>
  );
}
