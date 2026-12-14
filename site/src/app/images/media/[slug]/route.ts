import { readFile } from "node:fs/promises";
import { basename, extname, join } from "node:path";
import { getMediaPubblici } from "@/lib/content";

export const dynamic = "force-static";
export const dynamicParams = false;

export async function generateStaticParams() {
  return Array.from((await getMediaPubblici()).keys(), (slug) => ({ slug }));
}

const tipi: Record<string, string> = {
  ".jpg": "image/jpeg", ".jpeg": "image/jpeg", ".webp": "image/webp",
  ".png": "image/png", ".avif": "image/avif",
};

export async function GET(_request: Request, { params }: RouteContext<"/images/media/[slug]">) {
  const { slug } = await params;
  const file = (await getMediaPubblici()).get(slug)?.file;
  const tipo = file && tipi[extname(file).toLowerCase()];
  if (!file || !tipo || basename(file) !== file) return new Response(null, { status: 404 });
  const bytes = await readFile(join(process.cwd(), "content/media", slug, file));
  return new Response(new Uint8Array(bytes), { headers: { "Content-Type": tipo } });
}
