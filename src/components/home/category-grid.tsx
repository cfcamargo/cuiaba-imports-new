"use client";

import { Grid } from "@astryxdesign/core/Grid";
import { VStack } from "@astryxdesign/core/VStack";
import { Text } from "@astryxdesign/core/Text";
import { Icon } from "@astryxdesign/core/Icon";
import { Center } from "@astryxdesign/core/Center";
import { ClickableCard } from "@astryxdesign/core/ClickableCard";
import type { FacetItem } from "@/types/Product";
import { categoryHref, categoryIcon } from "@/lib/category-icons";
import { cn } from "@/lib/utils";

export default function CategoryGrid({ categories }: { categories: FacetItem[] }) {
  return (
    <Grid columns={{ minWidth: 150, max: 6 }} gap={3}>
      {categories.map((c, i) => {
        const CategoryIcon = categoryIcon(c.name);
        return (
          <ClickableCard
            key={c.name}
            label={`${c.name} — ${c.count} produtos`}
            href={categoryHref(c.name)}
            className={cn("group transition-shadow duration-300 hover:shadow-md", i >= 8 && "max-sm:hidden")}
          >
            <VStack gap={3} hAlign="center" paddingBlock={2}>
              <Center className="size-14 rounded-full bg-muted transition-transform duration-300 group-hover:scale-110">
                <Icon icon={CategoryIcon} size="lg" color="accent" />
              </Center>
              <VStack gap={0.5} hAlign="center">
                <Text weight="semibold" justify="center" maxLines={1}>
                  {c.name}
                </Text>
                <Text type="supporting" color="secondary">
                  {c.count} {c.count === 1 ? "produto" : "produtos"}
                </Text>
              </VStack>
            </VStack>
          </ClickableCard>
        );
      })}
    </Grid>
  );
}
