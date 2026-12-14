import type { Metadata } from "next";
import Image from "next/image";
import { Grid } from "@astryxdesign/core/Grid";
import { VStack } from "@astryxdesign/core/VStack";
import { Heading } from "@astryxdesign/core/Heading";
import { Text } from "@astryxdesign/core/Text";
import PageContainer from "@/components/shared/page-container";
import PageBreadcrumbs from "@/components/shared/page-breadcrumbs";
import FeatureGrid from "@/components/shared/feature-grid";
import ContactCta from "@/components/shared/contact-cta";
import { whatsappUrl } from "@/lib/site";

export const metadata: Metadata = {
  title: "Sobre nós",
  description:
    "Conheça a Cuiabá Imports: especialistas em Apple e Samsung, produtos 100% originais, assistência técnica especializada e atendimento que faz a diferença.",
};

export default function About() {
  return (
    <PageContainer gap={10} paddingBlock={6}>
      <VStack gap={6}>
        <PageBreadcrumbs items={[{ label: "Início", href: "/" }, { label: "Sobre" }]} />

        <Grid columns={{ minWidth: 320, max: 2 }} gap={10} align="center">
          <VStack gap={5}>
            <Text type="label" color="accent">
              Sobre a Cuiabá Imports
            </Text>
            <Heading level={1} type="display-1" textWrap="balance" className="max-sm:text-3xl">
              Tecnologia de ponta, qualidade e ótimo atendimento
            </Heading>
            <VStack gap={4}>
              <Text type="large" color="secondary" textWrap="pretty">
                Somos especializados em Apple e Samsung, trazendo até você os modelos mais desejados do mercado:
                iPhones, iPads, MacBooks, Galaxies e muito mais.
              </Text>
              <Text as="p" textWrap="pretty">
                Nosso compromisso é oferecer sempre os lançamentos mais recentes, com produtos 100% originais e preços
                que valem a pena. Tudo isso em um ambiente moderno, seguro e com atendimento que faz a diferença.
              </Text>
              <Text as="p" textWrap="pretty">
                Nossa equipe está pronta para te ajudar a escolher o produto ideal, com um atendimento personalizado e
                atencioso. Mais do que vender, queremos garantir uma experiência de compra completa — da escolha à
                manutenção.
              </Text>
            </VStack>
          </VStack>
          <Image
            src="/about1.png"
            alt="Loja Cuiabá Imports"
            width={3024}
            height={4032}
            priority
            sizes="(max-width: 768px) 100vw, 600px"
            className="aspect-[4/5] w-full rounded-xl object-cover"
          />
        </Grid>
      </VStack>

      <FeatureGrid
        features={[
          {
            icon: "badge-check",
            title: "100% originais",
            text: "Trabalhamos apenas com produtos autênticos das melhores marcas.",
          },
          {
            icon: "gem",
            title: "Sempre os lançamentos",
            text: "Os modelos mais recentes e desejados do mercado, com preços que valem a pena.",
          },
          {
            icon: "handshake",
            title: "Atendimento de verdade",
            text: "Um time pronto para te ajudar a escolher o produto ideal para você.",
          },
          {
            icon: "wrench",
            title: "Assistência técnica",
            text: "Profissionais qualificados que usam apenas peças originais.",
          },
        ]}
      />

      <Grid columns={{ minWidth: 320, max: 2 }} gap={10} align="center">
        <Image
          src="/about2.png"
          alt="Produtos da Cuiabá Imports"
          width={4032}
          height={3024}
          sizes="(max-width: 768px) 100vw, 600px"
          className="aspect-[4/3] w-full rounded-xl object-cover max-md:order-2"
        />
        <VStack gap={4} className="reveal">
          <Text type="label" color="accent">
            Nossa missão
          </Text>
          <Heading level={2} type="display-2" textWrap="balance" className="max-sm:text-2xl">
            A ponte entre produtos internacionais exclusivos e você
          </Heading>
          <Text as="p" textWrap="pretty">
            Operando no Paraguai, temos orgulho em oferecer uma vasta seleção de artigos importados, garantindo a
            autenticidade e a qualidade em cada produto.
          </Text>
          <Text as="p" textWrap="pretty">
            Estamos dedicados a proporcionar uma experiência de compra excepcional, com uma equipe de atendimento
            preparada para esclarecer todas as suas dúvidas. Nosso objetivo é firmar a Cuiabá Imports como referência
            em lojas de importados, onde a confiança, a diversidade de produtos e o compromisso com o cliente são a
            nossa principal marca.
          </Text>
        </VStack>
      </Grid>

      <ContactCta
        title="Venha nos visitar"
        text="Se você busca tecnologia de verdade, confiança e um ótimo atendimento, será um prazer te receber. Ou chame a gente no WhatsApp."
        whatsappHref={whatsappUrl("Olá! Vim pela página Sobre do site e gostaria de mais informações.")}
        source="about_page"
      />
    </PageContainer>
  );
}
