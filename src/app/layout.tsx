import "./globals.css"; // primeiro: declara a ordem das camadas de CSS

import type { Metadata, Viewport } from "next";
import Script from "next/script";
import { AppShell } from "@astryxdesign/core/AppShell";
import { VStack } from "@astryxdesign/core/VStack";
import Providers from "@/components/providers";
import SiteTopNav from "@/components/layout/site-top-nav";
import Footer from "@/components/layout/footer";
import WhatsAppFab from "@/components/shared/whatsapp-fab";
import { getCategories } from "@/lib/products";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  metadataBase: site.url ? new URL(site.url) : undefined,
  title: {
    default: `${site.name} | Eletrônicos, iPhone, perfumes e mais`,
    template: `%s | ${site.name}`,
  },
  description: site.description,
  keywords: [
    "celulares",
    "iphone",
    "starlink",
    "notebook",
    "apple",
    "samsung",
    "perfume",
    "alexa",
    "eletronicos",
    "smartwatch",
    "tv",
    "receptor",
  ],
  openGraph: {
    type: "website",
    locale: "pt_BR",
    siteName: site.name,
    title: site.name,
    description: site.description,
    images: [{ url: "/banners/iphone.png", width: 1600, height: 400 }],
  },
};

export const viewport: Viewport = {
  viewportFit: "cover",
};

const gtmId = process.env.NEXT_PUBLIC_GTM_ID;

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  // Se a planilha estiver fora do ar, o site continua de pé (só sem o menu de categorias)
  const categories = await getCategories().catch((error) => {
    console.error("Erro ao carregar categorias:", error);
    return [];
  });

  return (
    <html lang="pt-BR" suppressHydrationWarning>
      <head>
        {gtmId && (
          <Script
            id="gtm-script"
            strategy="afterInteractive"
            dangerouslySetInnerHTML={{
              __html: `
              (function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':
              new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],
              j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src=
              'https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);
              })(window,document,'script','dataLayer','${gtmId}');
            `,
            }}
          />
        )}
      </head>
      <body>
        {gtmId && (
          <noscript>
            <iframe
              src={`https://www.googletagmanager.com/ns.html?id=${gtmId}`}
              height="0"
              width="0"
              style={{ display: "none", visibility: "hidden" }}
            />
          </noscript>
        )}
        <Providers>
          <AppShell height="auto" variant="surface" topNav={<SiteTopNav categories={categories} />}>
            <VStack className="min-h-[calc(100dvh-4rem)]">{children}</VStack>
            <Footer />
          </AppShell>
          <WhatsAppFab />
        </Providers>
      </body>
    </html>
  );
}
