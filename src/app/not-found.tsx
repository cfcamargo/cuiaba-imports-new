import PageContainer from "@/components/shared/page-container";
import EmptyResult from "@/components/shared/empty-result";
import { whatsappUrl } from "@/lib/site";

export default function NotFound() {
  return (
    <PageContainer paddingBlock={10}>
      <EmptyResult
        headingLevel={1}
        icon="package-open"
        title="Página não encontrada"
        description="O produto ou a página que você procura pode ter saído do ar. Confira a loja ou fale com a gente."
        actions={[
          { label: "Ir para a loja", href: "/shop", icon: "store" },
          {
            label: "Falar no WhatsApp",
            href: whatsappUrl("Olá! Não encontrei uma página no site, podem me ajudar?"),
            icon: "message",
            external: true,
            primary: true,
          },
        ]}
      />
    </PageContainer>
  );
}
