import type { MetadataRoute } from "next";
import { getSettings } from "@/lib/content";
import { siteUrl } from "@/lib/seo";

/**
 * Indicizzabile in produzione, quando c'è il dominio del cliente.
 * Le anteprime restano chiuse. L'indirizzo *.vercel.app di produzione
 * reindirizza a www, così non diventa un secondo sito.
 */
export default async function robots(): Promise<MetadataRoute.Robots> {
  const settings = await getSettings();
  const base = siteUrl(settings);
  const indicizzabile = process.env.VERCEL_ENV === "production" && Boolean(settings.dominio);
  if (!indicizzabile) {
    return { rules: [{ userAgent: "*", disallow: "/" }] };
  }
  return {
    rules: [{ userAgent: "*", allow: "/", disallow: ["/keystatic", "/api/"] }],
    sitemap: `${base}/sitemap.xml`,
    host: base,
  };
}
