import clsx, { type ClassValue } from "clsx";

export function cn(...inputs: ClassValue[]) {
  return clsx(inputs);
}

/** minúsculas, sem acento e sem espaços duplicados — usado para comparar textos da planilha */
export function normalize(value: string | undefined | null) {
  return (value ?? "")
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .toLowerCase()
    .replace(/\s+/g, " ")
    .trim();
}

/** "PERFUMES ÁRABES " -> "Perfumes árabes" */
export function capitalize(value: string | undefined | null) {
  const v = (value ?? "").replace(/\s+/g, " ").trim().toLowerCase();
  return v.charAt(0).toUpperCase() + v.slice(1);
}

/** Palavras com grafia própria que não devem virar "Iphone", "Jbl" etc. */
const SPECIAL_WORDS: Record<string, string> = {
  iphone: "iPhone",
  ipad: "iPad",
  imac: "iMac",
  ipod: "iPod",
  macbook: "MacBook",
  airpods: "AirPods",
  airpod: "AirPod",
  airtag: "AirTag",
  homepod: "HomePod",
  magsafe: "MagSafe",
  playstation: "PlayStation",
  gopro: "GoPro",
  jbl: "JBL",
  dji: "DJI",
  hp: "HP",
  lg: "LG",
  tcl: "TCL",
  aoc: "AOC",
  tv: "TV",
  usb: "USB",
  "usb-c": "USB-C",
  hdmi: "HDMI",
  ssd: "SSD",
  hd: "HD",
  fhd: "FHD",
  uhd: "UHD",
  led: "LED",
  oled: "OLED",
  qled: "QLED",
  amoled: "AMOLED",
  ram: "RAM",
  gps: "GPS",
  nfc: "NFC",
  wifi: "WiFi",
  "wi-fi": "Wi-Fi",
  vr: "VR",
  se: "SE",
  pro: "Pro",
  max: "Max",
  edp: "EDP",
  edt: "EDT",
  ml: "ml",
  tp: "TP",
  ps4: "PS4",
  ps5: "PS5",
  xbox: "Xbox",
  m1: "M1",
  m2: "M2",
  m3: "M3",
  m4: "M4",
};

const LOWER_WORDS = new Set(["de", "da", "do", "das", "dos", "e", "com", "para", "em", "x"]);

/**
 * Títulos na planilha costumam estar em CAIXA ALTA ("IPHONE 15 PRO MAX 256GB").
 * Converte para um formato mais legível ("iPhone 15 Pro Max 256GB"),
 * mantendo intactos títulos que já foram escritos com maiúsculas/minúsculas.
 */
export function formatTitle(value: string | undefined | null) {
  const text = (value ?? "").replace(/\s+/g, " ").trim();
  const letters = text.replace(/[^a-zA-ZÀ-ÿ]/g, "");
  const upper = letters.replace(/[^A-ZÀ-Þ]/g, "");
  if (!letters || upper.length / letters.length < 0.8) return text;

  return text
    .split(" ")
    .map((word, i) => {
      const lower = word.toLowerCase();
      if (SPECIAL_WORDS[lower]) return SPECIAL_WORDS[lower];
      // códigos e medidas: 256GB, A15, S24, 6.1'', 5G...
      if (/\d/.test(word)) return word.toUpperCase();
      if (i > 0 && LOWER_WORDS.has(lower)) return lower;
      return lower.charAt(0).toUpperCase() + lower.slice(1);
    })
    .join(" ");
}

export function youtubeId(url: string | undefined | null) {
  if (!url) return null;
  try {
    const u = new URL(url.trim());
    const host = u.hostname.replace(/^www\.|^m\./, "");
    if (host === "youtu.be") return u.pathname.slice(1).split("/")[0] || null;
    if (host === "youtube.com" || host === "youtube-nocookie.com") {
      if (u.searchParams.get("v")) return u.searchParams.get("v");
      const match = u.pathname.match(/^\/(?:embed|shorts|live|v)\/([^/?#]+)/);
      return match?.[1] ?? null;
    }
  } catch {
    return null;
  }
  return null;
}
