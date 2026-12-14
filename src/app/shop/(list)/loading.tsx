import { HStack } from "@astryxdesign/core/HStack";
import { VStack } from "@astryxdesign/core/VStack";
import { Skeleton } from "@astryxdesign/core/Skeleton";
import PageContainer from "@/components/shared/page-container";
import GridSkeleton from "@/components/shared/grid-skeleton";

export default function Loading() {
  return (
    <PageContainer gap={6} paddingBlock={6}>
      <Skeleton width={160} height={14} />
      <VStack gap={2}>
        <Skeleton width="45%" height={44} />
        <Skeleton width={180} height={16} />
      </VStack>
      <HStack gap={8} vAlign="start">
        <VStack gap={3} width={248} className="hidden shrink-0 lg:flex">
          {Array.from({ length: 10 }, (_, i) => (
            <Skeleton key={i} height={20} index={i} />
          ))}
        </VStack>
        <VStack className="min-w-0 flex-1">
          <GridSkeleton count={12} />
        </VStack>
      </HStack>
    </PageContainer>
  );
}
