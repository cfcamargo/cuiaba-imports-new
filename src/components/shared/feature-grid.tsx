"use client";

import {
  BadgeCheck,
  Clock,
  Gem,
  HeartHandshake,
  Laptop,
  MessageCircle,
  Search,
  ShieldCheck,
  Smartphone,
  Tablet,
  Wrench,
  type LucideIcon,
} from "lucide-react";
import { Grid } from "@astryxdesign/core/Grid";
import { VStack } from "@astryxdesign/core/VStack";
import { Text } from "@astryxdesign/core/Text";
import { Heading } from "@astryxdesign/core/Heading";
import { Icon } from "@astryxdesign/core/Icon";
import { Center } from "@astryxdesign/core/Center";
import { Card } from "@astryxdesign/core/Card";

/** Ícones por nome (componentes não atravessam a fronteira servidor → cliente). */
const ICONS = {
  "badge-check": BadgeCheck,
  clock: Clock,
  gem: Gem,
  handshake: HeartHandshake,
  laptop: Laptop,
  message: MessageCircle,
  search: Search,
  shield: ShieldCheck,
  smartphone: Smartphone,
  tablet: Tablet,
  wrench: Wrench,
} satisfies Record<string, LucideIcon>;

export interface Feature {
  icon: keyof typeof ICONS;
  title: string;
  text: string;
  step?: number;
}

export default function FeatureGrid({ features, minWidth = 240 }: { features: Feature[]; minWidth?: number }) {
  return (
    <Grid columns={{ minWidth, max: 4 }} gap={4}>
      {features.map((f) => (
        <Card key={f.title} className="reveal">
          <VStack gap={3}>
            <Center className="size-12 rounded-full bg-muted">
              <Icon icon={ICONS[f.icon]} color="accent" />
            </Center>
            <VStack gap={1}>
              {f.step && (
                <Text type="supporting" color="secondary" weight="semibold">
                  Passo {f.step}
                </Text>
              )}
              <Heading level={3}>{f.title}</Heading>
              <Text color="secondary" textWrap="pretty">
                {f.text}
              </Text>
            </VStack>
          </VStack>
        </Card>
      ))}
    </Grid>
  );
}
