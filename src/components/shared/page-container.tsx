import { VStack } from "@astryxdesign/core/VStack";
import { cn } from "@/lib/utils";

type Gap = 0 | 0.5 | 1 | 1.5 | 2 | 3 | 4 | 5 | 6 | 8 | 10;

interface PageContainerProps {
  children: React.ReactNode;
  gap?: Gap;
  paddingBlock?: Gap;
  as?: React.ElementType;
  className?: string;
  id?: string;
}

/** Coluna central do site: largura máxima de 1280px com respiro lateral responsivo. */
export default function PageContainer({ children, gap = 6, paddingBlock = 8, as, className, id }: PageContainerProps) {
  return (
    <VStack
      as={as}
      gap={gap}
      paddingBlock={paddingBlock}
      maxWidth={1280}
      className={cn("mx-auto w-full px-4 sm:px-6 lg:px-8", className)}
      id={id}
    >
      {children}
    </VStack>
  );
}
