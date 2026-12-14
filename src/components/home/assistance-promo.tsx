"use client";

import Image from "next/image";
import { Wrench } from "lucide-react";
import { Card } from "@astryxdesign/core/Card";
import { VStack } from "@astryxdesign/core/VStack";
import { HStack } from "@astryxdesign/core/HStack";
import { Heading } from "@astryxdesign/core/Heading";
import { Text } from "@astryxdesign/core/Text";
import { Button } from "@astryxdesign/core/Button";
import { Icon } from "@astryxdesign/core/Icon";
import DarkScope from "@/components/shared/dark-scope";

export default function AssistancePromo() {
  return (
    <DarkScope>
      <Card padding={0} className="relative overflow-hidden">
        <Image
          src="/assistance-banner.jpg"
          alt=""
          fill
          sizes="(max-width: 1280px) 100vw, 1280px"
          className="object-cover opacity-40"
        />
        <VStack gap={4} hAlign="start" maxWidth={560} className="relative p-8 md:p-14">
          <HStack gap={2} vAlign="center">
            <Icon icon={Wrench} color="accent" />
            <Text type="label" color="accent">
              Assistência técnica
            </Text>
          </HStack>
          <Heading level={2} type="display-1" textWrap="balance">
            Seu aparelho em boas mãos
          </Heading>
          <Text type="large" color="secondary" textWrap="pretty">
            Celulares, tablets e notebooks — com atenção especial para iPhone, iPad e MacBook. Diagnóstico rápido,
            transparência e peças originais.
          </Text>
          <HStack gap={2} wrap="wrap">
            <Button label="Conhecer a assistência" variant="primary" size="lg" href="/assistance" />
          </HStack>
        </VStack>
      </Card>
    </DarkScope>
  );
}
