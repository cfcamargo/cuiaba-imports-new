"use client";

import { Home, MessageCircle, PackageOpen, SearchX, Store, type LucideIcon } from "lucide-react";
import { EmptyState } from "@astryxdesign/core/EmptyState";
import { Button } from "@astryxdesign/core/Button";
import { Icon } from "@astryxdesign/core/Icon";

/** Ícones por nome: componentes não podem ser passados do servidor para o cliente. */
const ICONS = {
  "search-x": SearchX,
  "package-open": PackageOpen,
  message: MessageCircle,
  home: Home,
  store: Store,
} satisfies Record<string, LucideIcon>;

export type EmptyIconName = keyof typeof ICONS;

interface EmptyAction {
  label: string;
  href: string;
  icon?: EmptyIconName;
  external?: boolean;
  primary?: boolean;
}

interface EmptyResultProps {
  icon: EmptyIconName;
  title: string;
  description?: string;
  actions?: EmptyAction[];
  headingLevel?: 1 | 2 | 3;
}

export default function EmptyResult({ icon, title, description, actions = [], headingLevel = 2 }: EmptyResultProps) {
  return (
    <EmptyState
      headingLevel={headingLevel}
      icon={<Icon icon={ICONS[icon]} size="lg" color="secondary" />}
      title={title}
      description={description}
      actions={actions.map((a) => (
        <Button
          key={a.label}
          label={a.label}
          href={a.href}
          variant={a.primary ? "primary" : "secondary"}
          icon={a.icon ? <Icon icon={ICONS[a.icon]} /> : undefined}
          target={a.external ? "_blank" : undefined}
          rel={a.external ? "noopener noreferrer" : undefined}
        />
      ))}
    />
  );
}
