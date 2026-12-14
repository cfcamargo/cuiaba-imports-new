export const site = {
  name: "Cuiabá Imports",
  tagline: "Su compra inteligente",
  description:
    "Descubra os melhores eletrônicos na nossa loja. Smartphones, TVs e mais. Produtos autênticos das melhores marcas. Entrega rápida. Atendimento ao cliente de qualidade. Visite-nos agora!",
  /** Domínio público do site. Usado em SEO, sitemap e links compartilhados (pode ser sobrescrito por NEXT_PUBLIC_SITE_URL). */
  url: (process.env.NEXT_PUBLIC_SITE_URL || "https://www.cuiabaimports.com").replace(/\/$/, ""),
  whatsapp: "5567984513860",
  instagram: "https://www.instagram.com/cuiabaimportspy/",
  /** Preencha com a página real do Facebook para exibir no rodapé. */
  facebook: null as string | null,
  maps: "https://goo.gl/maps/iGCUGsx5cNLuY2eh8",
  assistanceLink: "http://bit.ly/3IMA32v",
  hours: [
    { days: "Seg a Sáb", time: "08:00 às 18:00" },
    { days: "Domingo", time: "08:00 às 12:00" },
  ],
} as const;

export const navLinks = [
  { href: "/", label: "Início" },
  { href: "/shop", label: "Loja" },
  { href: "/assistance", label: "Assistência técnica" },
  { href: "/about", label: "Sobre" },
] as const;

export function whatsappUrl(message?: string) {
  const base = `https://api.whatsapp.com/send?phone=${site.whatsapp}`;
  return message ? `${base}&text=${encodeURIComponent(message)}` : base;
}
