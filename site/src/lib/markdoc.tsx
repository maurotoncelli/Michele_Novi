import React from "react";
import Markdoc, { type Config, type Node, type RenderableTreeNode } from "@markdoc/markdoc";
import type { Locale } from "@/i18n/routing";
import { VideoApprofondimento } from "@/components/blocks/VideoApprofondimento";

/** Il reader Keystatic restituisce il corpo come funzione (lazy) o già risolto. */
type Body = (() => Promise<{ node: Node }>) | { node: Node };
const load = async (b: Body) => (typeof b === "function" ? b() : b);

type InlineVideo = { file?: string | null; youtube?: string | null; titolo: string };

const config: Config = {
  nodes: {
    heading: {
      ...Markdoc.nodes.heading,
      // Il transform di default emette direttamente h{level}: lo sostituiamo per passare dal componente Heading.
      transform(node, cfg) {
        const attributes = node.transformAttributes(cfg);
        const children = node.transformChildren(cfg);
        return new Markdoc.Tag("Heading", { ...attributes, level: node.attributes.level }, children);
      },
    },
    table: {
      ...Markdoc.nodes.table,
      transform(node, cfg) {
        const attributes = node.transformAttributes(cfg);
        const children = node.transformChildren(cfg);
        return new Markdoc.Tag("Tabella", attributes, children);
      },
    },
    image: {
      ...Markdoc.nodes.image,
      transform(node, cfg) {
        const attributes = node.transformAttributes(cfg);
        return new Markdoc.Tag("Figura", attributes);
      },
    },
  },
  tags: {
    // Numeri di citazione in apice nel testo dei paper: {% sup %}24{% /sup %}
    sup: { render: "sup", inline: true },
    affiancati: { render: "Affiancati" },
    colonna: {
      render: "Colonna",
      attributes: { titolo: { type: String, required: true } },
    },
    video: { render: "Video" },
  },
};

export function slugify(s: string) {
  return s
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");
}

function textOf(children: React.ReactNode): string {
  return React.Children.toArray(children)
    .map((c) => (typeof c === "string" || typeof c === "number" ? String(c) : React.isValidElement<{ children?: React.ReactNode }>(c) ? textOf(c.props.children) : ""))
    .join("");
}

function Heading({ level, children }: { level: number; children: React.ReactNode }) {
  // Nel corpo di una pagina il livello 1 è già usato dal titolo: # e ## diventano H2, ### H3, #### H4.
  const lvl = Math.min(Math.max(Number(level) || 2, 2), 4);
  const Tag = `h${lvl}` as "h2" | "h3" | "h4";
  return <Tag id={slugify(textOf(children))}>{children}</Tag>;
}

function Affiancati({ children }: { children?: React.ReactNode }) {
  return <div className="affiancati">{children}</div>;
}

function Colonna({ titolo, children }: { titolo: string; children?: React.ReactNode }) {
  return (
    <div>
      <h3>{titolo}</h3>
      {children}
    </div>
  );
}

function Tabella({ children }: { children?: React.ReactNode }) {
  return (
    <div className="tabella-wrap">
      <table>{children}</table>
    </div>
  );
}

function Figura({ src, alt }: { src?: string; alt?: string }) {
  if (!src) return null;
  return (
    <figure className="figura-articolo">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={src} alt={alt ?? ""} loading="lazy" />
      {alt && <figcaption>{alt}</figcaption>}
    </figure>
  );
}

const baseComponents = { Heading, Affiancati, Colonna, Tabella, Figura };

function hasVideoTag(node: Node): boolean {
  for (const child of node.walk()) {
    if (child.type === "tag" && child.tag === "video") return true;
  }
  return false;
}

/** Sceglie il corpo nella lingua richiesta; se EN manca, ricade sull'IT. */
export async function renderBody(corpoIt: Body, corpoEn: Body | undefined, locale: Locale, video?: InlineVideo) {
  let node: Node | null = null;
  let fallback = false;
  if (locale === "en" && corpoEn) {
    const en = await load(corpoEn);
    if (en.node.children.length > 0) node = en.node;
  }
  if (!node) {
    node = (await load(corpoIt)).node;
    fallback = locale === "en";
  }
  const hasInlineVideo = hasVideoTag(node);
  const Video = () => (video ? <VideoApprofondimento file={video.file} youtube={video.youtube} titolo={video.titolo} /> : null);
  const content: RenderableTreeNode = Markdoc.transform(node, config);
  return {
    element: Markdoc.renderers.react(content, React, { components: { ...baseComponents, Video } }),
    fallbackToIt: fallback,
    hasInlineVideo,
  };
}

/** Markdown puro (es. il testo integrale di un paper salvato come stringa in Keystatic). */
export function renderMarkdown(testo: string) {
  const node = Markdoc.parse(testo);
  const content: RenderableTreeNode = Markdoc.transform(node, config);
  return Markdoc.renderers.react(content, React, { components: { ...baseComponents, Video: () => null } });
}

/** H2 di una stringa markdown, per il sommario. */
export function headingsMarkdown(testo: string): { id: string; text: string }[] {
  const out: { id: string; text: string }[] = [];
  for (const child of Markdoc.parse(testo).walk()) {
    if (child.type === "heading" && child.attributes.level <= 2) {
      const text = [...child.walk()].filter((n) => n.type === "text").map((n) => String(n.attributes.content)).join("");
      out.push({ id: slugify(text), text });
    }
  }
  return out;
}

const testoDi = (n: Node) => [...n.walk()].filter((c) => c.type === "text").map((c) => String(c.attributes.content)).join("");

/**
 * I temi clinici di una scheda: i titoli iniziali seguiti da una frase in evidenza (blockquote).
 * La serie si ferma al primo titolo senza frase (es. "Curare o operare", "In visita").
 */
export async function temi(corpo: Body): Promise<{ id: string; text: string; frase: string }[]> {
  const { node } = await load(corpo);
  const out: { id: string; text: string; frase: string }[] = [];
  const figli = node.children;
  for (let i = 0; i < figli.length; i++) {
    const h = figli[i];
    if (h.type !== "heading" || h.attributes.level > 2) continue;
    const q = figli[i + 1];
    if (q?.type !== "blockquote") break;
    const text = testoDi(h);
    out.push({ id: slugify(text), text, frase: testoDi(q) });
  }
  return out;
}

/** Estrae gli H2 del corpo per un indice. */
export async function headings(corpo: Body): Promise<{ id: string; text: string }[]> {
  const { node } = await load(corpo);
  const out: { id: string; text: string }[] = [];
  for (const child of node.walk()) {
    if (child.type === "heading" && child.attributes.level <= 2) {
      const text = [...child.walk()].filter((n) => n.type === "text").map((n) => String(n.attributes.content)).join("");
      out.push({ id: slugify(text), text });
    }
  }
  return out;
}
