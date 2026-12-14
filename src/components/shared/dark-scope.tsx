"use client";

import { Theme } from "@astryxdesign/core/theme";
import { themes, defaultThemeSlug } from "@/astryx-themes";

/** Aplica o modo escuro do tema só neste trecho (rodapé, faixas de destaque). */
export default function DarkScope({ children }: { children: React.ReactNode }) {
  return (
    <Theme theme={themes[defaultThemeSlug]} mode="dark">
      {children}
    </Theme>
  );
}
