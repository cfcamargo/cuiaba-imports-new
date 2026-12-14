"use client";

import { useEffect, useState } from "react";
import { SlidersHorizontal } from "lucide-react";
import { Button } from "@astryxdesign/core/Button";
import { Drawer, DrawerHeader } from "@astryxdesign/core/Drawer";
import { Icon } from "@astryxdesign/core/Icon";
import { VStack } from "@astryxdesign/core/VStack";
import type { FacetItem } from "@/types/Product";
import type { ShopParams } from "@/lib/shop-url";
import FilterPanel from "./filter-panel";

interface MobileFiltersProps {
  params: ShopParams;
  categories: FacetItem[];
  brands: FacetItem[];
  activeCount: number;
}

export default function MobileFilters({ params, categories, brands, activeCount }: MobileFiltersProps) {
  const [isOpen, setIsOpen] = useState(false);

  // fecha a gaveta quando o filtro muda (a navegação acontece pelo link do item)
  useEffect(() => {
    setIsOpen(false);
  }, [params.q, params.category, params.brand, params.page]);

  return (
    <>
      <Button
        label={activeCount > 0 ? `Filtros (${activeCount})` : "Filtros"}
        icon={<Icon icon={SlidersHorizontal} />}
        onClick={() => setIsOpen(true)}
      />
      <Drawer isOpen={isOpen} onOpenChange={setIsOpen} label="Filtros" side="start" width={360}>
        <DrawerHeader title="Filtrar produtos" onOpenChange={setIsOpen} />
        <VStack padding={4}>
          <FilterPanel params={params} categories={categories} brands={brands} />
        </VStack>
      </Drawer>
    </>
  );
}
