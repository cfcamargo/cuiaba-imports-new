"use client";

import NextLink from "next/link";
import { Theme } from "@astryxdesign/core/theme";
import { LinkProvider } from "@astryxdesign/core/Link";
import { InternationalizationProvider } from "@astryxdesign/core/i18n";
import ptBR from "@astryxdesign/core/locales/pt-BR.generated.js";
import { themes, defaultThemeSlug } from "@/astryx-themes";

/** Tema do Astryx, textos internos dos componentes em português e roteamento do Next em todos os links. */
export default function Providers({ children }: { children: React.ReactNode }) {
  return (
    <InternationalizationProvider locale="pt-BR" messages={{ "pt-BR": ptBR }}>
      <Theme theme={themes[defaultThemeSlug]} mode="light">
        <LinkProvider component={NextLink}>{children}</LinkProvider>
      </Theme>
    </InternationalizationProvider>
  );
}
