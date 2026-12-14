import "server-only";

import { unstable_cache } from "next/cache";
import type { FacetItem, ProductProps } from "@/types/Product";
import { capitalize, formatTitle, normalize } from "./utils";

/** Tempo (segundos) que a planilha fica em cache antes de ser lida de novo. */
export const PRODUCTS_REVALIDATE = 300;

// Colunas da aba PRODUTOS_LOJA
const COL = {
  id: 0,
  qtd: 1,
  title: 2,
  sub: 3,
  description: 4,
  brand: 5,
  category: 6,
  cover: 7,
  video: 8,
  mostSell: 9,
  mostSearch: 10,
  variants: 11,
  active: 16,
} as const;

function sheetUrl() {
  // As variáveis sem NEXT_PUBLIC_ ficam só no servidor. As antigas continuam
  // funcionando como fallback para não quebrar o deploy atual.
  const id =
    process.env.GOOGLE_SHEETS_SPREADSHEET_ID ??
    process.env.NEXT_PUBLIC_GOOGLE_SHEETS_SPREADSHEET_ID;
  const key =
    process.env.GOOGLE_SHEETS_API_KEY ??
    process.env.NEXT_PUBLIC_GOOGLE_SHEETS_API_KEY;

  if (!id || !key) {
    throw new Error("Variáveis GOOGLE_SHEETS_SPREADSHEET_ID / GOOGLE_SHEETS_API_KEY não configuradas");
  }

  return `https://sheets.googleapis.com/v4/spreadsheets/${id}/values/PRODUTOS_LOJA!A:Q?key=${key}`;
}

/** Acentos que faltam nas categorias da planilha (só muda a exibição; filtros comparam sem acento). */
const CATEGORY_DISPLAY: Record<string, string> = {
  acessorio: "Acessório",
  informatica: "Informática",
  "camera de seguranca": "Câmera de segurança",
  "camera digital": "Câmera digital",
  "oculos vr": "Óculos VR",
  "perfumes arabes": "Perfumes árabes",
  games: "Games",
};

function formatCategory(value: string | undefined) {
  return CATEGORY_DISPLAY[normalize(value)] ?? capitalize(value);
}

/**
 * Boa parte das fotos foi copiada de um site que migrou de servidor: o endereço antigo
 * (media-production-bucket.us-southeast-1 /com/...) hoje dá 404, mas a mesma foto existe no novo
 * (bucket-prod.us-ord-10 /site/...). Corrigimos na leitura, sem precisar editar a planilha.
 */
function fixImageUrl(value: string | undefined) {
  return (value ?? "")
    .trim()
    .replace(
      "://media-production-bucket.us-southeast-1.linodeobjects.com/com/",
      "://bucket-prod.us-ord-10.linodeobjects.com/site/"
    );
}

function isYes(value: string | undefined) {
  return normalize(value) === "sim";
}

function parseRow(row: string[]): ProductProps | null {
  const id = Number(String(row[COL.id] ?? "").trim());
  if (!Number.isFinite(id) || id <= 0 || !isYes(row[COL.active])) return null;

  const title = formatTitle(row[COL.title]);
  if (!title) return null;

  return {
    id,
    qtd: Number(row[COL.qtd]) || 0,
    title,
    sub: (row[COL.sub] ?? "").trim(),
    description: (row[COL.description] ?? "").trim(),
    brand: capitalize(row[COL.brand]),
    category: formatCategory(row[COL.category]),
    cover: fixImageUrl(row[COL.cover]),
    videoURL: (row[COL.video] ?? "").trim(),
    mostSellHome: isYes(row[COL.mostSell]),
    mostSearchShop: isYes(row[COL.mostSearch]),
    variants: (row[COL.variants] ?? "")
      .split(",")
      .map((v) => v.trim())
      .filter(Boolean),
  };
}

export const getProducts = unstable_cache(
  async (): Promise<ProductProps[]> => {
    const res = await fetch(sheetUrl());
    if (!res.ok) {
      throw new Error(`Erro ao ler planilha: ${res.status} ${res.statusText}`);
    }
    const data: { values?: string[][] } = await res.json();
    const rows = data.values ?? [];

    const seen = new Set<number>();
    const products: ProductProps[] = [];
    for (const row of rows.slice(1)) {
      const product = parseRow(row);
      if (product && !seen.has(product.id)) {
        seen.add(product.id);
        products.push(product);
      }
    }
    return products;
  },
  ["sheet-products-v3"],
  { revalidate: PRODUCTS_REVALIDATE, tags: ["products"] }
);

export async function getProductById(id: number) {
  const products = await getProducts();
  return products.find((p) => p.id === id) ?? null;
}

function facet(products: ProductProps[], key: "brand" | "category"): FacetItem[] {
  const map = new Map<string, FacetItem>();
  for (const p of products) {
    const name = p[key];
    if (!name) continue;
    const k = normalize(name);
    const item = map.get(k);
    if (item) item.count++;
    else map.set(k, { name, count: 1 });
  }
  return [...map.values()];
}

export async function getCategories() {
  const products = await getProducts();
  return facet(products, "category").sort((a, b) => a.name.localeCompare(b.name, "pt-BR"));
}

export async function getBrands() {
  const products = await getProducts();
  return facet(products, "brand").sort((a, b) => b.count - a.count || a.name.localeCompare(b.name, "pt-BR"));
}

export interface ProductQuery {
  q?: string;
  category?: string;
  brand?: string;
  page?: number;
  perPage?: number;
}

function matchesSearch(product: ProductProps, terms: string[]) {
  if (terms.length === 0) return true;
  const haystack = normalize(`${product.title} ${product.brand} ${product.category} ${product.sub}`);
  return terms.every((t) => haystack.includes(t));
}

/**
 * Consulta da loja: filtra por busca/categoria/marca, pagina e devolve as facetas.
 * As categorias disponíveis respeitam a marca escolhida e vice-versa.
 */
export async function queryProducts({ q, category, brand, page = 1, perPage = 24 }: ProductQuery) {
  const all = await getProducts();

  // todas as palavras precisam aparecer em algum campo (título, marca, categoria, subtítulo)
  const terms = normalize(q).split(" ").filter(Boolean);
  const c = normalize(category);
  const b = normalize(brand);

  const searched = all.filter((p) => matchesSearch(p, terms));
  const byCategory = c ? searched.filter((p) => normalize(p.category) === c) : searched;
  const byBrand = b ? searched.filter((p) => normalize(p.brand) === b) : searched;
  const products = b ? byCategory.filter((p) => normalize(p.brand) === b) : byCategory;

  const total = products.length;
  const pages = Math.max(1, Math.ceil(total / perPage));
  const current = Math.min(Math.max(1, page), pages);
  const start = (current - 1) * perPage;

  return {
    products: products.slice(start, start + perPage),
    total,
    page: current,
    pages,
    perPage,
    categories: facet(byBrand, "category").sort((x, y) => x.name.localeCompare(y.name, "pt-BR")),
    brands: facet(byCategory, "brand").sort((x, y) => y.count - x.count || x.name.localeCompare(y.name, "pt-BR")),
  };
}

/**
 * Verifica se a foto ainda existe na origem. Só descarta quando o servidor confirma que não existe
 * (404/410) ou o link é inválido; timeouts e bloqueios contam como "ok" para não esconder produto à toa.
 */
async function hasWorkingImage(url: string) {
  if (/^data:image\//i.test(url)) return true; // imagem embutida no próprio link
  if (!/^https?:\/\//i.test(url)) return false;
  try {
    const res = await fetch(url, {
      method: "HEAD",
      signal: AbortSignal.timeout(4000),
      cache: "no-store",
    });
    return res.status !== 404 && res.status !== 410;
  } catch (error) {
    // DNS inexistente / conexão recusada => link morto; timeout => assume que funciona
    return error instanceof Error && error.name === "TimeoutError";
  }
}

async function withWorkingImages(products: ProductProps[], limit: number) {
  const checks = await Promise.all(products.map((p) => hasWorkingImage(p.cover)));
  return products.filter((_, i) => checks[i]).slice(0, limit);
}

/** Vitrines da home. Produtos com foto quebrada ficam de fora (eles continuam na loja). */
export const getHighlights = unstable_cache(
  async () => {
    const products = await getProducts();
    const [mostSell, mostSearch, newest] = await Promise.all([
      withWorkingImages(products.filter((p) => p.mostSellHome).slice(0, 20), 12),
      withWorkingImages(products.filter((p) => p.mostSearchShop).slice(0, 20), 12),
      withWorkingImages([...products].sort((a, b) => b.id - a.id).slice(0, 40), 8),
    ]);
    return { mostSell, mostSearch, newest };
  },
  ["home-highlights-v2"],
  { revalidate: 900, tags: ["products"] }
);

export async function getRelatedProducts(product: ProductProps, limit = 12) {
  const products = await getProducts();
  const category = normalize(product.category);
  const brand = normalize(product.brand);
  return products
    .filter((p) => p.id !== product.id && normalize(p.category) === category)
    .sort((a, b) => Number(normalize(b.brand) === brand) - Number(normalize(a.brand) === brand))
    .slice(0, limit);
}

/** Confere se o vídeo do YouTube ainda está disponível (vídeos removidos/privados somem da página). */
export async function isYouTubeVideoAvailable(id: string) {
  try {
    const res = await fetch(
      `https://www.youtube.com/oembed?format=json&url=${encodeURIComponent(`https://www.youtube.com/watch?v=${id}`)}`,
      { next: { revalidate: 86400 }, signal: AbortSignal.timeout(4000) }
    );
    return res.ok;
  } catch {
    return true; // na dúvida, mostra
  }
}
