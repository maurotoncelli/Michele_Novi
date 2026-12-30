import "server-only";
import { cache } from "react";
import { createReader } from "@keystatic/core/reader";
import keystaticConfig from "../../keystatic.config";
import type { Locale } from "@/i18n/routing";

/**
 * Unico punto di accesso ai dati. Nessuna pagina legge content/ direttamente.
 */
const reader = createReader(process.cwd(), keystaticConfig);

type Collections = typeof reader.collections;
type EntryOf<K extends keyof Collections> = NonNullable<Awaited<ReturnType<Collections[K]["read"]>>>;

export type Settings = NonNullable<Awaited<ReturnType<typeof reader.singletons.settings.read>>>;
export type Profilo = NonNullable<Awaited<ReturnType<typeof reader.singletons.profilo.read>>>;
export type Home = NonNullable<Awaited<ReturnType<typeof reader.singletons.home.read>>>;
export type PaginaCosaCuro = NonNullable<Awaited<ReturnType<typeof reader.singletons.cosaCuro.read>>>;
export type Disegni = NonNullable<Awaited<ReturnType<typeof reader.singletons.disegni.read>>>;
export type CatalogoDisegni = Record<string, { src: string; alt: { it: string; en: string } }>;
export type Patologia = EntryOf<"patologie"> & { slug: string };
export type Sede = EntryOf<"sedi"> & { slug: string };
export type Pubblicazione = EntryOf<"pubblicazioni"> & { slug: string };
export type Nota = EntryOf<"approfondimenti"> & { slug: string };
export type Faq = EntryOf<"faq"> & { slug: string };
export type Recensione = EntryOf<"recensioni"> & { slug: string };

const peso = (a: { peso: number | null }, b: { peso: number | null }) => (a.peso ?? 99) - (b.peso ?? 99);

export const getSettings = cache(async (): Promise<Settings> => {
  const s = await reader.singletons.settings.read();
  if (!s) throw new Error("content/settings.yaml mancante");
  return s;
});

// Gli originali della libreria restano accanto alla scheda Keystatic, fuori da public.
const getMedia = cache(async () => {
  const entries = await reader.collections.media.all();
  return new Map(entries.map(({ slug, entry }) => [slug, entry]));
});

export async function fotoMedia(slug: string | null) {
  const foto = slug && (await getMedia()).get(slug);
  return foto && foto.file ? { src: `/images/media/${slug}`, alt: foto.alt } : null;
}

export const getProfilo = cache(async (): Promise<Profilo> => {
  const p = await reader.singletons.profilo.read();
  if (!p) throw new Error("content/profilo.yaml mancante");
  return { ...p, visita: (await fotoMedia(p.visitaMedia)) ?? p.visita };
});

export const getHome = cache(async (): Promise<Home> => {
  const h = await reader.singletons.home.read();
  if (!h) throw new Error("content/home.yaml mancante");
  return h;
});

/** Facoltativo: senza il file la pagina Cosa curo nasconde sintomi e percorso. */
export const getPaginaCosaCuro = cache(async (): Promise<PaginaCosaCuro> => {
  return (await reader.singletons.cosaCuro.read()) ?? { sintomi: [], percorso: [] };
});

function publicDisegno(file: string | null | undefined, id: string) {
  if (file) return file.startsWith("/") ? file : `/images/disegni/${file}`;
  return `/images/disegni/${id}.png`;
}

/** Catalogo disegni da Keystatic. Se manca il file in CMS si usa public/images/disegni/{id}.png */
export const getDisegni = cache(async (): Promise<CatalogoDisegni> => {
  const d = await reader.singletons.disegni.read();
  const map: CatalogoDisegni = {};
  for (const v of d?.voci ?? []) {
    if (!v.id) continue;
    map[v.id] = { src: publicDisegno(v.file, v.id), alt: v.alt ?? { it: v.id, en: v.id } };
  }
  return map;
});

const TAG_A_DISEGNO: Record<string, string> = {
  spalla: "spalla",
  instabilità: "spalla",
  instabilita: "spalla",
  cuffia: "spalla",
  protesi: "spalla",
  artroscopia: "artroscopia",
  sport: "sport",
  traumatologia: "sport",
  gomito: "gomito",
  mano: "gomito",
  polso: "gomito",
  bicipite: "gomito",
  tendine: "gomito",
  scafoide: "gomito",
  anca: "anca",
  ginocchio: "anca",
  pediatrico: "gomito",
  frattura: "spalla",
  tecnologia: "artroscopia",
};

/** Disegno di catalogo a partire da tag / patologie. Sempre un id usabile. */
export function idDisegnoDaTag(
  tag: readonly (string | null)[] | null | undefined,
  patologie: readonly (string | null)[] | null | undefined = [],
): string {
  const pool = [...(tag ?? []), ...(patologie ?? [])]
    .filter((t): t is string => Boolean(t))
    .map((t) => t.toLowerCase());
  for (const t of pool) {
    if (TAG_A_DISEGNO[t]) return TAG_A_DISEGNO[t];
    const hit = Object.keys(TAG_A_DISEGNO).find((k) => t.includes(k));
    if (hit) return TAG_A_DISEGNO[hit];
  }
  return "approfondimenti";
}

export function srcDisegno(catalogo: CatalogoDisegni, id: string | null | undefined, locale: Locale): { src: string; alt: string } | null {
  if (!id) return null;
  const voce = catalogo[id];
  const src = voce?.src ?? `/images/disegni/${id}.png`;
  return { src, alt: voce ? (locale === "en" ? voce.alt.en || voce.alt.it : voce.alt.it) || id : id };
}

export const getPatologie = cache(async (): Promise<Patologia[]> => {
  const all = await reader.collections.patologie.all();
  const pagine = await Promise.all(all.map(async ({ slug, entry }) => ({
    ...entry, slug, immagine: (await fotoMedia(entry.immagineMedia)) ?? entry.immagine,
  })));
  return pagine.sort(peso);
});

/** Risolve per slug IT o, se locale EN, per slugEn. */
export const getPatologia = cache(async (slug: string, locale: Locale): Promise<Patologia | null> => {
  const all = await getPatologie();
  return all.find((p) => (locale === "en" && p.slugEn ? p.slugEn === slug : p.slug === slug)) ?? all.find((p) => p.slug === slug) ?? null;
});

export const slugPatologia = (p: Patologia, locale: Locale) => (locale === "en" && p.slugEn ? p.slugEn : p.slug);

export const getSedi = cache(async (): Promise<Sede[]> => {
  const all = await reader.collections.sedi.all();
  return all.map(({ slug, entry }) => ({ ...entry, slug })).sort(peso);
});

export const getSede = cache(async (slug: string): Promise<Sede | null> => {
  const s = await reader.collections.sedi.read(slug);
  return s ? { ...s, slug } : null;
});

export const getPubblicazioni = cache(async (): Promise<Pubblicazione[]> => {
  const all = await reader.collections.pubblicazioni.all();
  return all
    .map(({ slug, entry }) => ({ ...entry, slug }))
    .filter((p) => p.pubblicato)
    .sort((a, b) => b.anno - a.anno || a.titolo.localeCompare(b.titolo));
});

export const getPubblicazione = cache(async (slug: string): Promise<Pubblicazione | null> => {
  const p = await reader.collections.pubblicazioni.read(slug);
  return p && p.pubblicato ? { ...p, slug } : null;
});

export const getNote = cache(async (): Promise<Nota[]> => {
  const all = await reader.collections.approfondimenti.all();
  const note = await Promise.all(all.filter(({ entry }) => entry.pubblicato).map(async ({ slug, entry }) => ({
    ...entry, slug, copertina: (await fotoMedia(entry.copertinaMedia)) ?? entry.copertina,
  })));
  const prioritaria = "prima-visita-cambia-il-percorso";
  return note.sort((a, b) =>
    Number(b.slug === prioritaria) - Number(a.slug === prioritaria) ||
    (b.data ?? "").localeCompare(a.data ?? ""));
});

/** Solo foto associate a contenuti pubblici, mai la libreria intera né le bozze. */
export const getMediaPubblici = cache(async () => {
  const [media, profilo, patologie, note] = await Promise.all([getMedia(), getProfilo(), getPatologie(), getNote()]);
  const usati = new Set([
    profilo.visitaMedia, profilo.salaMedia,
    ...patologie.map((p) => p.immagineMedia),
    ...note.map((n) => n.copertinaMedia),
  ]);
  return new Map([...media].filter(([slug, entry]) => usati.has(slug) && entry.file));
});

export const getNota = cache(async (slug: string, locale: Locale): Promise<Nota | null> => {
  const all = await getNote();
  return all.find((n) => (locale === "en" && n.slugEn ? n.slugEn === slug : n.slug === slug)) ?? all.find((n) => n.slug === slug) ?? null;
});

export const slugNota = (n: Nota, locale: Locale) => (locale === "en" && n.slugEn ? n.slugEn : n.slug);

/** Tag degli approfondimenti divulgativi, con conteggio. Le pubblicazioni hanno un archivio separato. */
export const getTags = cache(async (): Promise<{ tag: string; n: number }[]> => {
  const note = await getNote();
  const m = new Map<string, number>();
  for (const x of note) for (const t of x.tag ?? []) m.set(t, (m.get(t) ?? 0) + 1);
  return [...m.entries()].map(([tag, n]) => ({ tag, n })).sort((a, b) => b.n - a.n || a.tag.localeCompare(b.tag));
});

export const getFaq = cache(async (contesto?: Faq["contesto"]): Promise<Faq[]> => {
  const all = await reader.collections.faq.all();
  return all
    .map(({ slug, entry }) => ({ ...entry, slug }))
    .filter((f) => !contesto || f.contesto === contesto)
    .sort(peso);
});

export const getRecensioni = cache(async (): Promise<Recensione[]> => {
  const all = await reader.collections.recensioni.all();
  return all
    .map(({ slug, entry }) => ({ ...entry, slug }))
    .filter((r) => r.mostra)
    .sort((a, b) => (a.peso ?? 10) - (b.peso ?? 10) || a.nome.localeCompare(b.nome));
});

export type TipoPercorso = "lavoro" | "fellowship" | "formazione";

export function tipoPercorso(v: { tipo?: string | null } | null | undefined): TipoPercorso {
  return v?.tipo === "lavoro" || v?.tipo === "fellowship" ? v.tipo : "formazione";
}

export function annoPercorso(periodo: string): number {
  const m = periodo.match(/(\d{4})/);
  return m ? Number(m[1]) : 0;
}

/** Prefisso internazionale da mostrare: vuoto se il numero in Keystatic lo ha già (+… o 00…). */
export const telPrefisso = (tel: string | null | undefined) => (tel && !/^\s*(\+|00)/.test(tel) ? "(+39)" : "");

/** Numero da mostrare in testo semplice, con prefisso. */
export const telVisibile = (tel: string | null | undefined) => (tel ? [telPrefisso(tel), tel.trim()].filter(Boolean).join(" ") : "");

/** Telefono in forma `tel:` internazionale (solo cifre e +), così funziona anche da un cellulare estero. */
export const telHref = (tel: string | null | undefined) => {
  if (!tel) return null;
  const cifre = tel.replace(/[^\d+]/g, "").replace(/^00/, "+");
  return `tel:${cifre.startsWith("+") ? cifre : `+39${cifre}`}`;
};

export const waHref = (numero: string | null | undefined, testo: string) =>
  numero ? `https://wa.me/${numero.replace(/\D/g, "")}${testo ? `?text=${encodeURIComponent(testo)}` : ""}` : null;
