export interface ShopParams {
  q?: string;
  category?: string;
  brand?: string;
  page?: number;
}

/** Monta a URL da loja mantendo os nomes de parâmetro antigos (title, categorie, brand) para não quebrar links já divulgados. */
export function shopHref({ q, category, brand, page }: ShopParams) {
  const params = new URLSearchParams();
  if (q) params.set("title", q);
  if (category) params.set("categorie", category);
  if (brand) params.set("brand", brand);
  if (page && page > 1) params.set("page", String(page));
  const query = params.toString();
  return query ? `/shop?${query}` : "/shop";
}
