import type { MetadataRoute } from "next";
import { getCategories, getProducts } from "@/lib/products";
import { categoryHref } from "@/lib/category-icons";
import { site } from "@/lib/site";

export const revalidate = 3600;

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  // sem o domínio configurado não dá para gerar URLs absolutas
  if (!site.url) return [];

  const [products, categories] = await Promise.all([getProducts(), getCategories()]);
  const url = (path: string) => `${site.url}${path}`;

  return [
    { url: url("/"), changeFrequency: "daily", priority: 1 },
    { url: url("/shop"), changeFrequency: "daily", priority: 0.9 },
    { url: url("/assistance"), changeFrequency: "monthly", priority: 0.6 },
    { url: url("/about"), changeFrequency: "monthly", priority: 0.5 },
    ...categories.map((c) => ({ url: url(categoryHref(c.name)), changeFrequency: "weekly" as const, priority: 0.7 })),
    ...products.map((p) => ({ url: url(`/shop/${p.id}`), changeFrequency: "weekly" as const, priority: 0.6 })),
  ];
}
