"use client";

import { useRouter } from "next/navigation";
import { HStack } from "@astryxdesign/core/HStack";
import { Token } from "@astryxdesign/core/Token";
import { Button } from "@astryxdesign/core/Button";

interface ActiveFiltersProps {
  filters: Array<{ label: string; removeHref: string }>;
}

export default function ActiveFilters({ filters }: ActiveFiltersProps) {
  const router = useRouter();
  if (filters.length === 0) return null;

  return (
    <HStack gap={2} vAlign="center" wrap="wrap">
      {filters.map((f) => (
        <Token key={f.label} label={f.label} onRemove={() => router.push(f.removeHref)} />
      ))}
      {filters.length > 1 && <Button label="Limpar tudo" variant="ghost" size="sm" href="/shop" />}
    </HStack>
  );
}
