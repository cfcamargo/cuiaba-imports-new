"use client";

import { useRouter } from "next/navigation";
import NextLink from "next/link";
import { Pagination } from "@astryxdesign/core/Pagination";
import { shopHref, type ShopParams } from "@/lib/shop-url";

interface ShopPaginationProps {
  params: ShopParams;
  page: number;
  totalPages: number;
}

export default function ShopPagination({ params, page, totalPages }: ShopPaginationProps) {
  const router = useRouter();
  if (totalPages <= 1) return null;

  const hrefFor = (p: number) => shopHref({ ...params, page: p });

  return (
    <Pagination
      label="Páginas de produtos"
      page={page}
      totalPages={totalPages}
      getPageHref={hrefFor}
      as={NextLink}
      onChange={(p) => router.push(hrefFor(p))}
    />
  );
}
