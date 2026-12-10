import type { MetadataRoute } from "next";
import { headers } from "next/headers";
import { getSettings } from "@/lib/content";
import { siteUrl } from "@/lib/seo";

/**
 * Indicizzabile solo il dominio del cliente, in produzione.
 * Anteprime e l'indirizzo *.vercel.app restano chiusi.
 * Dinamico: deve leggere l'host della richiesta.
 */
export const dynamic = "force-dynamic";

export default async function robots(): Promise<MetadataRoute.Robots> {
  const settings = await getSettings();
  const base = siteUrl(settings);
  const host = (await headers()).get("host") ?? "";
  const dominio = settings.dominio?.replace(/\/$/, "") ?? "";
  const sulDominio = Boolean(dominio) && host === new URL(dominio).host;
  const indicizzabile = process.env.VERCEL_ENV !== "preview" && sulDominio;
  if (!indicizzabile) {
    return { rules: [{ userAgent: "*", disallow: "/" }] };
  }
  return {
    rules: [{ userAgent: "*", allow: "/", disallow: ["/keystatic", "/api/"] }],
    sitemap: `${base}/sitemap.xml`,
    host: base,
  };
}
