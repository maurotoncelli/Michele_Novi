import { makeRouteHandler } from "@keystatic/next/route-handler";
import config, { pannelloLocale } from "../../../../../keystatic.config";

// Cloud gestisce direttamente autenticazione e salvataggi. Solo next dev usa i file locali.
const nonDisponibile = () => new Response(null, { status: 404 });

export const { POST, GET } = pannelloLocale
  ? makeRouteHandler({ config })
  : { POST: nonDisponibile, GET: nonDisponibile };
