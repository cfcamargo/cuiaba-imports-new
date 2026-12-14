"use client";

import { VStack } from "@astryxdesign/core/VStack";
import { Text } from "@astryxdesign/core/Text";
import { List, ListItem } from "@astryxdesign/core/List";
import { Collapsible } from "@astryxdesign/core/Collapsible";
import { Icon } from "@astryxdesign/core/Icon";
import { Divider } from "@astryxdesign/core/Divider";
import type { FacetItem } from "@/types/Product";
import { categoryIcon } from "@/lib/category-icons";
import { normalize } from "@/lib/utils";
import { shopHref, type ShopParams } from "@/lib/shop-url";

interface FilterPanelProps {
  params: ShopParams;
  categories: FacetItem[];
  brands: FacetItem[];
}

const BRANDS_VISIBLE = 10;

function Count({ value }: { value: number }) {
  return (
    <Text type="supporting" color="secondary" hasTabularNumbers>
      {value}
    </Text>
  );
}

export default function FilterPanel({ params, categories, brands }: FilterPanelProps) {
  const activeCategory = normalize(params.category);
  const activeBrand = normalize(params.brand);

  const brandItem = (b: FacetItem) => {
    const isSelected = normalize(b.name) === activeBrand;
    return (
      <ListItem
        key={b.name}
        label={b.name}
        endContent={<Count value={b.count} />}
        href={shopHref({ ...params, brand: isSelected ? undefined : b.name, page: undefined })}
        isSelected={isSelected}
      />
    );
  };

  // marca selecionada sempre visível, mesmo que esteja fora do top 10
  const visibleBrands = brands.slice(0, BRANDS_VISIBLE);
  const hiddenBrands = brands.slice(BRANDS_VISIBLE);
  const selectedHidden = hiddenBrands.find((b) => normalize(b.name) === activeBrand);

  return (
    <VStack gap={5}>
      <List
        density="compact"
        edge="flush"
        header={
          <Text as="h2" type="label" weight="semibold">
            Categorias
          </Text>
        }
      >
        <ListItem
          label="Todas as categorias"
          href={shopHref({ ...params, category: undefined, page: undefined })}
          isSelected={!activeCategory}
          />
        {categories.map((c) => {
          const isSelected = normalize(c.name) === activeCategory;
          return (
            <ListItem
              key={c.name}
              label={c.name}
              startContent={<Icon icon={categoryIcon(c.name)} size="sm" color="secondary" />}
              endContent={<Count value={c.count} />}
              href={shopHref({ ...params, category: isSelected ? undefined : c.name, page: undefined })}
              isSelected={isSelected}
                  />
          );
        })}
      </List>

      {brands.length > 0 && (
        <>
          <Divider />
          <List
            density="compact"
            edge="flush"
            header={
              <Text as="h2" type="label" weight="semibold">
                Marcas
              </Text>
            }
          >
            {visibleBrands.map(brandItem)}
            {selectedHidden && brandItem(selectedHidden)}
          </List>
          {hiddenBrands.length > 0 && (
            <Collapsible
              defaultIsOpen={false}
              trigger={
                <Text type="supporting" weight="medium">
                  Ver mais {hiddenBrands.length} marcas
                </Text>
              }
            >
              <List density="compact" edge="flush">
                {hiddenBrands.filter((b) => b !== selectedHidden).map(brandItem)}
              </List>
            </Collapsible>
          )}
        </>
      )}
    </VStack>
  );
}
