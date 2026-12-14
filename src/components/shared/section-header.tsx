"use client";

import { ArrowRight } from "lucide-react";
import { HStack } from "@astryxdesign/core/HStack";
import { VStack } from "@astryxdesign/core/VStack";
import { Heading } from "@astryxdesign/core/Heading";
import { Text } from "@astryxdesign/core/Text";
import { Button } from "@astryxdesign/core/Button";
import { Icon } from "@astryxdesign/core/Icon";

interface SectionHeaderProps {
  title: string;
  description?: string;
  action?: { label: string; href: string };
  level?: 1 | 2;
}

export default function SectionHeader({ title, description, action, level = 2 }: SectionHeaderProps) {
  return (
    <HStack gap={4} hAlign="between" vAlign="end" wrap="wrap">
      <VStack gap={1}>
        <Heading level={level} type="display-2" textWrap="balance" className="max-sm:text-2xl">
          {title}
        </Heading>
        {description && (
          <Text color="secondary" textWrap="pretty">
            {description}
          </Text>
        )}
      </VStack>
      {action && (
        <Button label={action.label} variant="ghost" href={action.href} endContent={<Icon icon={ArrowRight} />} />
      )}
    </HStack>
  );
}
