import {
  BatteryCharging,
  Camera,
  Car,
  Cctv,
  Gamepad2,
  Glasses,
  Headphones,
  Keyboard,
  Laptop,
  Monitor,
  Package,
  Plane,
  PlugZap,
  Router,
  Smartphone,
  Speaker,
  SprayCan,
  Tablet,
  Tv,
  Volume2,
  Watch,
  type LucideIcon,
} from "lucide-react";
import { normalize } from "./utils";

/** Ícone por categoria da planilha (comparação sem acento/maiúsculas, por "contém"). */
const RULES: Array<[string, LucideIcon]> = [
  ["celular", Smartphone],
  ["notebook", Laptop],
  ["tablet", Tablet],
  ["smartwatch", Watch],
  ["fone", Headphones],
  ["caixa de som", Speaker],
  ["alto falante", Volume2],
  ["amplificador", Volume2],
  ["som automotivo", Car],
  ["perfume", SprayCan],
  ["games", Gamepad2],
  ["camera de seguranca", Cctv],
  ["camera", Camera],
  ["televisor", Tv],
  ["drone", Plane],
  ["oculos", Glasses],
  ["roteador", Router],
  ["repetidor", Router],
  ["receptor", Router],
  ["carregador", BatteryCharging],
  ["teclado", Keyboard],
  ["informatica", Monitor],
  ["suporte", PlugZap],
  ["acessorio", PlugZap],
];

export function categoryIcon(category: string): LucideIcon {
  const c = normalize(category);
  return RULES.find(([key]) => c.includes(key))?.[1] ?? Package;
}

export const categoryHref = (name: string) => `/shop?categorie=${encodeURIComponent(name)}`;
