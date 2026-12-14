import type { Metadata } from "next";
import Image from "next/image";
import { Grid } from "@astryxdesign/core/Grid";
import { VStack } from "@astryxdesign/core/VStack";
import { Heading } from "@astryxdesign/core/Heading";
import { Text } from "@astryxdesign/core/Text";
import { Card } from "@astryxdesign/core/Card";
import PageContainer from "@/components/shared/page-container";
import PageBreadcrumbs from "@/components/shared/page-breadcrumbs";
import SectionHeader from "@/components/shared/section-header";
import FeatureGrid from "@/components/shared/feature-grid";
import ContactCta from "@/components/shared/contact-cta";
import DarkScope from "@/components/shared/dark-scope";
import AssistanceHeroActions from "@/components/assistance/hero-actions";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Assistência técnica",
  description:
    "Assistência técnica especializada em celulares, tablets e notebooks — especialmente iPhone, iPad e MacBook. Soluções rápidas, transparência e peças originais.",
};

export default function Assistance() {
  return (
    <PageContainer gap={10} paddingBlock={6}>
      <VStack gap={6}>
        <PageBreadcrumbs items={[{ label: "Início", href: "/" }, { label: "Assistência técnica" }]} />

        <DarkScope>
          <Card padding={0} className="relative overflow-hidden">
            <Image
              src="/assistance-banner.jpg"
              alt=""
              fill
              priority
              sizes="(max-width: 1280px) 100vw, 1280px"
              className="object-cover opacity-35"
            />
            <VStack gap={5} hAlign="start" maxWidth={640} className="relative p-6 py-12 md:p-14 md:py-20">
              <Text type="label" color="accent">
                Assistência técnica especializada
              </Text>
              <Heading level={1} type="display-1" textWrap="balance" className="max-sm:text-3xl">
                Seu aparelho de volta à ação
              </Heading>
              <Text type="large" color="secondary" textWrap="pretty">
                Possuímos uma assistência técnica especializada em celulares, tablets e notebooks. Nossa equipe altamente
                qualificada oferece soluções rápidas e confiáveis para os seus dispositivos.
              </Text>
              <AssistanceHeroActions href={site.assistanceLink} />
            </VStack>
          </Card>
        </DarkScope>
      </VStack>

      <VStack gap={5}>
        <SectionHeader title="O que consertamos" description="Diagnóstico cuidadoso e peças originais." />
        <FeatureGrid
          features={[
            {
              icon: "smartphone",
              title: "iPhone e celulares",
              text: "Tela, bateria, câmera, conector de carga e muito mais.",
            },
            { icon: "tablet", title: "iPad e tablets", text: "Cuidado especial com cada modelo e suas peculiaridades." },
            { icon: "laptop", title: "MacBook e notebooks", text: "Desempenho, bateria, teclado e manutenção geral." },
            {
              icon: "shield",
              title: "Peças originais",
              text: "Usamos apenas peças originais para cuidar do seu aparelho.",
            },
          ]}
        />
      </VStack>

      <VStack gap={5}>
        <SectionHeader title="Como funciona" description="Simples, rápido e transparente do começo ao fim." />
        <FeatureGrid
          features={[
            { step: 1, icon: "message", title: "Fale com a gente", text: "Conte o que está acontecendo pelo WhatsApp." },
            { step: 2, icon: "search", title: "Diagnóstico", text: "Nossa equipe avalia o aparelho com atenção." },
            { step: 3, icon: "badge-check", title: "Orçamento claro", text: "Você aprova antes de qualquer serviço." },
            { step: 4, icon: "wrench", title: "Reparo", text: "Seu dispositivo volta para você pronto para a pista." },
          ]}
        />
      </VStack>

      <Grid columns={{ minWidth: 320, max: 2 }} gap={10} align="center">
        <Image
          src="/assistence.jpg"
          alt="Técnico realizando reparo em celular"
          width={1200}
          height={800}
          sizes="(max-width: 768px) 100vw, 600px"
          className="aspect-[3/2] w-full rounded-xl object-cover"
        />
        <VStack gap={4} className="reveal">
          <Heading level={2} type="display-3" textWrap="balance">
            Quem vai ao resgate? Nós!
          </Heading>
          <Text as="p" textWrap="pretty">
            Sabemos que seus celulares, tablets e notebooks são mais do que aparelhos: são seus parceiros do dia a dia.
            Quando eles começam a dar sinais de cansaço, nossa equipe transforma esses contratempos tecnológicos em
            meros obstáculos, facilmente superados.
          </Text>
          <Text as="p" textWrap="pretty">
            Aqui, a satisfação do cliente, a excelência e a transparência não são apenas palavras de ordem — são o nosso
            jeito de ser.
          </Text>
        </VStack>
      </Grid>

      <Grid columns={{ minWidth: 320, max: 2 }} gap={10} align="center">
        <VStack gap={4} className="reveal max-md:order-2">
          <Heading level={2} type="display-3" textWrap="balance">
            Especialistas na Maçã
          </Heading>
          <Text as="p" textWrap="pretty">
            Você é fã de produtos Apple? Ótimo, nós também! Sabemos que cada iPhone, iPad e MacBook tem suas
            peculiaridades e merece um cuidado especial. Nossa equipe, além de altamente qualificada, é entusiasta da
            Apple e está pronta para trazer seu dispositivo de volta à vida com precisão.
          </Text>
          <Text as="p" textWrap="pretty">
            Afinal, acreditamos que o serviço técnico não precisa ser uma dor de cabeça. Sinta a diferença de um serviço
            feito por quem entende e ama o que faz.
          </Text>
        </VStack>
        <Image
          src="/assistence2.png"
          alt="Assistência técnica Apple"
          width={1200}
          height={675}
          sizes="(max-width: 768px) 100vw, 600px"
          className="aspect-[16/9] w-full rounded-xl object-cover"
        />
      </Grid>

      <ContactCta
        title="Pronto para trazer seu aparelho de volta à ação?"
        text="Fale com a nossa equipe técnica e receba um orçamento."
        whatsappHref={site.assistanceLink}
        whatsappLabel="Solicitar orçamento"
        source="assistance_page"
      />
    </PageContainer>
  );
}
