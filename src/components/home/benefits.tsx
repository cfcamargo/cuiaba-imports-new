"use client";

import { BadgeCheck, MapPin, MessageCircle, Wrench } from "lucide-react";
import { Grid } from "@astryxdesign/core/Grid";
import { HStack } from "@astryxdesign/core/HStack";
import { VStack } from "@astryxdesign/core/VStack";
import { Text } from "@astryxdesign/core/Text";
import { Icon } from "@astryxdesign/core/Icon";
import { Center } from "@astryxdesign/core/Center";

const BENEFITS = [
  { icon: BadgeCheck, title: "Produtos 100% originais", text: "Apple, Samsung, Xiaomi, JBL e muito mais" },
  { icon: MessageCircle, title: "Atendimento no WhatsApp", text: "Tire dúvidas e faça seu orçamento na hora" },
  { icon: Wrench, title: "Assistência técnica", text: "Equipe especializada e peças originais" },
  { icon: MapPin, title: "Visite nossa loja", text: "Venha conhecer os produtos pessoalmente" },
];

export default function Benefits() {
  return (
    <Grid columns={{ minWidth: 220, max: 4 }} gap={4}>
      {BENEFITS.map((b) => (
        <HStack key={b.title} gap={3} vAlign="center">
          <Center className="size-11 shrink-0 rounded-full bg-muted">
            <Icon icon={b.icon} color="accent" />
          </Center>
          <VStack gap={0.5}>
            <Text weight="semibold">{b.title}</Text>
            <Text type="supporting" color="secondary">
              {b.text}
            </Text>
          </VStack>
        </HStack>
      ))}
    </Grid>
  );
}
