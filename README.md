# Cuiabá Imports — site

Vitrine da Cuiabá Imports. Os produtos vêm de uma planilha do Google Sheets e o fechamento é feito pelo WhatsApp.

## Stack

- **Next.js 15** (App Router). As páginas são renderizadas no servidor, com cache (ISR).
- **[Astryx](https://astryx.atmeta.com)** (design system da Meta) com o tema **stone** e textos em pt-BR
- **Tailwind CSS 4**: só para ajustes de layout, ligado aos tokens do tema (`bg-surface`, `text-primary`…)
- **lucide-react**: ícones

## Rodando localmente

```bash
cp .env.example .env   # preencha os valores
npm install
npm run dev
```

## Variáveis de ambiente

| Variável | Para quê |
| --- | --- |
| `GOOGLE_SHEETS_SPREADSHEET_ID` | ID da planilha de produtos (só no servidor) |
| `GOOGLE_SHEETS_API_KEY` | Chave da API do Google Sheets (só no servidor) |
| `NEXT_PUBLIC_SITE_URL` | Domínio público, ex.: `https://www.seudominio.com`. Usado em SEO, sitemap e preview de links |
| `NEXT_PUBLIC_GTM_ID` | Google Tag Manager (opcional) |

> As variáveis antigas `NEXT_PUBLIC_GOOGLE_SHEETS_*` ainda funcionam como fallback, mas devem ser renomeadas.
> Com o prefixo `NEXT_PUBLIC_`, o Next pode embutir o valor no JavaScript enviado ao navegador.

## Como os dados funcionam

- Aba **`PRODUTOS_LOJA`**, colunas A–Q: ID, QTD, TÍTULO, SUBTÍTULO, DESCRIÇÃO, MARCA, CATEGORIA, FOTO, VÍDEO,
  MAIS VENDIDO HOME, MAIS BUSCADO SHOP, VARIANTES (separadas por vírgula) e, na coluna Q, "Disponível no site" (`Sim`/`Não`).
- A planilha é lida **no servidor** e fica em cache por **5 minutos** (`src/lib/products.ts`). Uma alteração na
  planilha aparece no site em até 5 minutos.
- Títulos em CAIXA ALTA são exibidos formatados ("IPHONE 15 PRO" → "iPhone 15 Pro").
- Vitrines da home ignoram produtos com foto quebrada. Eles continuam aparecendo na loja.

## Onde mudar o quê

| O quê | Onde |
| --- | --- |
| WhatsApp, Instagram, endereço, horários | `src/lib/site.ts` |
| Banners da home | `src/components/home/hero-carousel.tsx` + `public/banners/` |
| Ícones das categorias | `src/lib/category-icons.ts` |
| Tema / cores | `src/astryx-themes.ts` (gerado por `npx astryx theme add`) |

## Rotas

- `/`: home (banners, categorias, mais vendidos, novidades, mais buscados)
- `/shop`: loja com busca (`?title=`), categoria (`?categorie=`), marca (`?brand=`) e paginação (`?page=`)
- `/shop/[id]`: produto (escolha de versão + orçamento no WhatsApp, vídeo, relacionados)
- `/assistance`, `/about`
- `/sitemap.xml` e `/robots.txt` (o sitemap precisa de `NEXT_PUBLIC_SITE_URL`)

O evento `whatsapp_click` continua sendo enviado ao `dataLayer` (GTM), agora com o campo `source` indicando
de qual botão veio o clique.
