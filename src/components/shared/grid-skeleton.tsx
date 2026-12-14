import { Grid } from "@astryxdesign/core/Grid";
import { VStack } from "@astryxdesign/core/VStack";
import { Skeleton } from "@astryxdesign/core/Skeleton";
import { Card } from "@astryxdesign/core/Card";
import { AspectRatio } from "@astryxdesign/core/AspectRatio";

export default function GridSkeleton({ count = 8 }: { count?: number }) {
  return (
    <Grid columns={{ minWidth: 160, max: 4 }} gap={4}>
      {Array.from({ length: count }, (_, i) => (
        <Card key={i} padding={0} className="overflow-hidden">
          <AspectRatio ratio={1}>
            <Skeleton radius="none" index={i} />
          </AspectRatio>
          <VStack gap={2} padding={4}>
            <Skeleton width="30%" height={12} index={i} />
            <Skeleton width="85%" height={16} index={i} />
            <Skeleton width="50%" height={12} index={i} />
          </VStack>
        </Card>
      ))}
    </Grid>
  );
}
