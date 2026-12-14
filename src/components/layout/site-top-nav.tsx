"use client";

import Image from "next/image";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { MessageCircle, Search } from "lucide-react";
import {
  TopNav,
  TopNavHeading,
  TopNavItem,
  TopNavMegaMenu,
  TopNavMegaMenuFeaturedCard,
  TopNavMegaMenuItem,
  useTopNavRenderMode,
} from "@astryxdesign/core/TopNav";
import { Button } from "@astryxdesign/core/Button";
import { IconButton } from "@astryxdesign/core/IconButton";
import { Icon } from "@astryxdesign/core/Icon";
import { Dialog, DialogHeader } from "@astryxdesign/core/Dialog";
import { HStack } from "@astryxdesign/core/HStack";
import { VStack } from "@astryxdesign/core/VStack";
import type { FacetItem } from "@/types/Product";
import { categoryHref, categoryIcon } from "@/lib/category-icons";
import { navLinks, site, whatsappUrl } from "@/lib/site";
import { trackWhatsAppClick } from "@/lib/tracking";
import { normalize } from "@/lib/utils";
import SearchField from "./search-field";

const CONTACT_MESSAGE = "Olá! Vim pelo site e gostaria de mais informações.";
const MEGA_MENU_LIMIT = 12;

function EndActions() {
  const mode = useTopNavRenderMode();
  const [isSearchOpen, setIsSearchOpen] = useState(false);

  if (mode === "mobile-bar") {
    return (
      <HStack gap={1} vAlign="center">
        <IconButton
          label="Buscar produtos"
          variant="ghost"
          icon={<Icon icon={Search} />}
          onClick={() => setIsSearchOpen(true)}
        />
        <IconButton
          label="Falar no WhatsApp"
          variant="primary"
          icon={<Icon icon={MessageCircle} />}
          href={whatsappUrl(CONTACT_MESSAGE)}
          target="_blank"
          rel="noopener noreferrer"
          onClick={() => trackWhatsAppClick({ source: "header" })}
        />
        <Dialog isOpen={isSearchOpen} onOpenChange={setIsSearchOpen} position={{ top: 16 }} width={560}>
          <DialogHeader title="Buscar produtos" onOpenChange={setIsSearchOpen} />
          <VStack padding={4}>
            <SearchField hasAutoFocus onSubmit={() => setIsSearchOpen(false)} />
          </VStack>
        </Dialog>
      </HStack>
    );
  }

  return (
    <HStack gap={2} vAlign="center">
      <SearchField width={300} />
      <Button
        label="Fale conosco"
        variant="primary"
        icon={<Icon icon={MessageCircle} />}
        href={whatsappUrl(CONTACT_MESSAGE)}
        target="_blank"
        rel="noopener noreferrer"
        onClick={() => trackWhatsAppClick({ source: "header" })}
        className="shrink-0"
      />
    </HStack>
  );
}

export default function SiteTopNav({ categories }: { categories: FacetItem[] }) {
  const pathname = usePathname();
  // remonta o mega menu ao escolher um item: o painel abre no hover e ficaria aberto sobre a página nova
  const [menuKey, setMenuKey] = useState(0);
  const closeMenu = () => setMenuKey((k) => k + 1);
  const isActive = (href: string) => (href === "/" ? pathname === "/" : pathname.startsWith(href));

  const topCategories = [...categories]
    .filter((c) => normalize(c.name) !== "outro")
    .sort((a, b) => b.count - a.count)
    .slice(0, MEGA_MENU_LIMIT);

  return (
    <TopNav
      label="Navegação principal"
      heading={
        <TopNavHeading
          headingHref="/"
          logoLabel={`${site.name} — página inicial`}
          logo={
            <Image
              src="/dark-logo.png"
              alt={site.name}
              width={1984}
              height={390}
              priority
              className="h-7 w-auto md:h-9"
            />
          }
        />
      }
      startContent={
        <>
          {topCategories.length > 0 && (
            <TopNavMegaMenu
              key={menuKey}
              label="Categorias"
              items={topCategories.map((c) => {
                const CategoryIcon = categoryIcon(c.name);
                return (
                  <TopNavMegaMenuItem
                    key={c.name}
                    title={c.name}
                    description={`${c.count} ${c.count === 1 ? "produto" : "produtos"}`}
                    icon={<CategoryIcon />}
                    href={categoryHref(c.name)}
                    onClick={closeMenu}
                  />
                );
              })}
              featured={
                <TopNavMegaMenuFeaturedCard
                  title="Todas as categorias"
                  description={`São ${categories.length} categorias com produtos originais e pronta entrega.`}
                  image="/banners/iphone.png"
                  linkLabel="Ver loja completa"
                  linkHref="/shop"
                />
              }
            />
          )}
          {navLinks
            .filter((link) => link.href !== "/")
            .map((link) => (
              <TopNavItem key={link.href} label={link.label} href={link.href} isSelected={isActive(link.href)} />
            ))}
        </>
      }
      endContent={<EndActions />}
    />
  );
}
