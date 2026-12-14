"use client";

import Image from "next/image";
import { Clock, Facebook, Instagram, MapPin, MessageCircle } from "lucide-react";
import { Section } from "@astryxdesign/core/Section";
import { Grid } from "@astryxdesign/core/Grid";
import { VStack } from "@astryxdesign/core/VStack";
import { HStack } from "@astryxdesign/core/HStack";
import { Text } from "@astryxdesign/core/Text";
import { Link } from "@astryxdesign/core/Link";
import { Icon } from "@astryxdesign/core/Icon";
import { Divider } from "@astryxdesign/core/Divider";
import DarkScope from "@/components/shared/dark-scope";
import PageContainer from "@/components/shared/page-container";
import { navLinks, site, whatsappUrl } from "@/lib/site";

const contacts = [
  { label: "WhatsApp", href: whatsappUrl("Olá! Vim pelo site e gostaria de mais informações."), icon: MessageCircle },
  { label: "Instagram", href: site.instagram, icon: Instagram },
  ...(site.facebook ? [{ label: "Facebook", href: site.facebook, icon: Facebook }] : []),
  { label: "Como chegar", href: site.maps, icon: MapPin },
];

export default function Footer() {
  return (
    <DarkScope>
      <Section variant="section" padding={0} role="contentinfo">
        <PageContainer paddingBlock={10} gap={8}>
          <Grid columns={{ minWidth: 200, max: 4 }} gap={8}>
            <VStack gap={4} hAlign="start">
              <Image src="/white-logo.png" alt={site.name} width={1984} height={390} className="h-10 w-auto" />
              <Text color="secondary">
                Tecnologia original, perfumes importados e atendimento de verdade — do primeiro contato à
                assistência técnica.
              </Text>
            </VStack>

            <VStack gap={3}>
              <Text as="h2" type="label" weight="semibold">
                Navegação
              </Text>
              {navLinks.map((link) => (
                <Link key={link.href} href={link.href} color="secondary">
                  {link.label}
                </Link>
              ))}
            </VStack>

            <VStack gap={3}>
              <Text as="h2" type="label" weight="semibold">
                Fale com a gente
              </Text>
              {contacts.map((c) => (
                <Link key={c.label} href={c.href} target="_blank" rel="noopener noreferrer" color="secondary">
                  <HStack as="span" gap={2} vAlign="center">
                    <Icon icon={c.icon} size="sm" />
                    {c.label}
                  </HStack>
                </Link>
              ))}
            </VStack>

            <VStack gap={3}>
              <Text as="h2" type="label" weight="semibold">
                Horário de atendimento
              </Text>
              {site.hours.map((h) => (
                <HStack key={h.days} gap={2} vAlign="center">
                  <Icon icon={Clock} size="sm" color="secondary" />
                  <Text color="secondary">
                    <Text weight="semibold" color="primary">
                      {h.days}
                    </Text>{" "}
                    {h.time}
                  </Text>
                </HStack>
              ))}
            </VStack>
          </Grid>

          <Divider />

          <HStack gap={4} hAlign="between" wrap="wrap">
            <Text type="supporting" color="secondary">
              © {new Date().getFullYear()} {site.name}. Todos os direitos reservados.
            </Text>
            <Text type="supporting" color="secondary">
              Produtos 100% originais · Atendimento personalizado
            </Text>
          </HStack>
        </PageContainer>
      </Section>
    </DarkScope>
  );
}
