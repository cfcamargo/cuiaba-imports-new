import { site } from "./site";

type WhatsAppSource =
  | "product_details_button"
  | "product_details_sticky"
  | "product_card"
  | "floating_button"
  | "header"
  | "footer"
  | "assistance_page"
  | "about_page";

interface WhatsAppClickData {
  source: WhatsAppSource;
  product_id?: number;
  product_title?: string;
  variant?: string | null;
}

/** Dispara o evento whatsapp_click (GTM / GA4 / Meta Pixel) — mesmo nome usado antes do redesign. */
export function trackWhatsAppClick(data: WhatsAppClickData) {
  if (typeof window === "undefined") return;
  const w = window as any;

  w.dataLayer = w.dataLayer || [];
  w.dataLayer.push({ event: "whatsapp_click", phone: site.whatsapp, variant: null, ...data });

  if (w.gtag) {
    w.gtag("event", "whatsapp_click", {
      product_id: data.product_id,
      item_name: data.product_title,
      variant: data.variant || undefined,
      source: data.source,
    });
  }

  if (w.fbq) {
    w.fbq("trackCustom", "WhatsAppClick", {
      product_id: data.product_id,
      variant: data.variant || undefined,
      source: data.source,
    });
  }
}
