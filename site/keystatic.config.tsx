import { config, collection, singleton, fields } from "@keystatic/core";

/**
 * Schema dei contenuti. Unica fonte di verità per tutto ciò che appare a schermo
 * (vedi ../bibbia/09_tecnica.md → "Principio: tutto è dato").
 *
 * - Sviluppo senza progetto Cloud: scrive su content/.
 * - Online: Keystatic Cloud gestisce l'accesso al progetto GitHub dedicato.
 *
 * Ogni testo ha campo IT e campo EN affiancati. Il sito non duplica mai file per lingua.
 */

// L'identificativo team/progetto è pubblico e deve essere identico nel browser e sul server.
const project = process.env.NEXT_PUBLIC_KEYSTATIC_CLOUD_PROJECT?.trim();
if (project && !/^[\w-]+\/[\w-]+$/.test(project)) {
  throw new Error("NEXT_PUBLIC_KEYSTATIC_CLOUD_PROJECT deve avere il formato team/progetto");
}

// Il reader del sito può leggere i file anche in una build senza pannello.
// Le rotte di amministrazione locale invece sono riservate a next dev.
export const pannelloLocale = !project && process.env.NODE_ENV === "development";
export const pannelloAttivo = Boolean(project) || pannelloLocale;

/** Testo breve bilingue. */
const testo = (label: string, opts?: { multiline?: boolean; description?: string; required?: boolean }) =>
  fields.object(
    {
      it: fields.text({
        label: `${label} (IT)`,
        multiline: opts?.multiline,
        validation: opts?.required ? { isRequired: true } : undefined,
      }),
      en: fields.text({ label: `${label} (EN)`, multiline: opts?.multiline }),
    },
    { label, description: opts?.description },
  );

const seo = fields.object(
  {
    title: testo("Title", { description: "Vuoto = titolo della pagina." }),
    description: testo("Description", { multiline: true }),
    ogImage: fields.image({
      label: "Immagine social",
      directory: "public/images/og",
      publicPath: "/images/og/",
    }),
    noindex: fields.checkbox({ label: "Non indicizzare", defaultValue: false }),
  },
  { label: "SEO", description: "Opzionale. Il sito genera fallback da titolo e lead." },
);

const immagine = (label: string, dir: string, description?: string) =>
  fields.object(
    {
      src: fields.image({ label, directory: `public/images/${dir}`, publicPath: `/images/${dir}/` }),
      alt: testo("Testo alternativo"),
    },
    { label, description },
  );

const dallaLibreria = (label: string) =>
  fields.relationship({
    label,
    collection: "media",
    description: "Usa la foto e i testi alternativi della libreria al posto del caricamento diretto. Seleziona solo foto autorizzate alla pubblicazione.",
  });

const AREE = [
  { label: "Spalla", value: "spalla" },
  { label: "Arto superiore (gomito, mano)", value: "arto-superiore" },
  { label: "Traumatologia sportiva", value: "sport" },
  { label: "Come si opera", value: "metodo" },
  { label: "Anca e ginocchio", value: "anca-ginocchio" },
] as const;

const SEGNI = [
  "spalla",
  "gomito",
  "mano",
  "sport",
  "artroscopia",
  "anca",
  "ginocchio",
  "eco",
  "ospedale",
  "studio",
  "clinica",
  "protesi",
  "frattura",
  "esercizio",
  "globo",
  "approfondimenti",
  "doc",
  "check",
].map((v) => ({ label: v, value: v }));

export default config({
  ...(project
    ? { storage: { kind: "cloud" as const, pathPrefix: "site" }, cloud: { project } }
    : { storage: { kind: "local" as const } }),
  ui: {
    brand: { name: "Michele Novi — Sito" },
    navigation: {
      Sito: ["settings", "home", "profilo", "cosaCuro", "media", "disegni"],
      Contenuti: ["patologie", "sedi", "approfondimenti", "pubblicazioni", "faq", "recensioni"],
    },
  },

  singletons: {
    settings: singleton({
      label: "Impostazioni",
      path: "content/settings",
      format: { data: "yaml" },
      schema: {
        nome: fields.text({ label: "Nome pubblico", defaultValue: "Dott. Michele Novi" }),
        ruolo: testo("Ruolo (una riga)"),
        dominio: fields.url({ label: "Dominio (https://…)", description: "Senza slash finale." }),
        telefono: fields.text({
          label: "Telefono segreteria",
          description: "Formato internazionale, es. +39 348 0000000. Un numero per tutte le sedi. Se vuoto, il sito non mostra nessun bottone Chiama.",
        }),
        whatsapp: fields.text({
          label: "WhatsApp (solo cifre, es. 39348…)",
          description: "Vuoto = nessun bottone WhatsApp.",
        }),
        whatsappTesto: testo("Testo precompilato WhatsApp", {
          description: "Non clinico. Es. «Vorrei informazioni per una visita».",
        }),
        email: fields.text({ label: "Email pubblica (info@…)" }),
        emailDestinazioneForm: fields.text({
          label: "Email che riceve il form",
          description: "Non è mostrata. Se vuota si usa quella pubblica.",
        }),
        orari: testo("Orari segreteria", {
          multiline: true,
          description: "Lasciare vuoto: gli orari non si pubblicano (deciso il 26/11/2026). Se compilato, compaiono in Contatti e nel piè di pagina.",
        }),
        instagram: fields.url({ label: "Instagram" }),
        linkedin: fields.url({ label: "LinkedIn" }),
        youtube: fields.url({ label: "YouTube" }),
        piva: fields.text({ label: "P. IVA" }),
        albo: fields.text({ label: "Albo (es. OMCeO Pisa n. 5749)" }),
        pec: fields.text({ label: "PEC" }),
        disclaimer: testo("Disclaimer sanitario (breve)", { multiline: true }),
      },
    }),

    profilo: singleton({
      label: "Chi sono",
      path: "content/profilo",
      format: { data: "yaml" },
      schema: {
        nome: fields.text({ label: "Nome e cognome", defaultValue: "Michele Novi" }),
        titolo: testo("Titolo professionale", { multiline: true }),
        apertura: testo("Apertura (2–3 frasi)", { multiline: true }),
        ritratto: immagine("Ritratto", "profilo"),
        attivitaScientifica: fields.object(
          {
            documenti: fields.integer({ label: "Documenti su riviste internazionali" }),
            citazioni: fields.integer({ label: "Citazioni" }),
            hIndex: fields.integer({ label: "H-index" }),
            scopusId: fields.text({ label: "Scopus Author ID" }),
            orcid: fields.text({ label: "ORCID" }),
          },
          { label: "Attività scientifica (Scopus / ORCID)" },
        ),
        inEvidenza: fields.array(
          fields.object({
            anno: fields.text({ label: "Anno" }),
            annoEn: fields.text({ label: "Periodo in inglese (se diverso)" }),
            titolo: testo("Titolo"),
            testo: testo("Una riga", { multiline: true }),
            attuale: fields.checkbox({ label: "Incarico attuale (in Chi sono va in grande)", defaultValue: false }),
          }),
          { label: "In evidenza (fellowship, incarichi)", description: "Dal più recente al meno recente: la home le scorre così. In Chi sono l'incarico attuale resta in grande.", itemLabel: (p) => `${p.fields.anno.value} — ${p.fields.titolo.fields.it.value}` },
        ),
        salaMedia: dallaLibreria("Foto operativa accanto all’incarico attuale"),
        timeline: fields.array(
          fields.object({
            periodo: fields.text({ label: "Periodo" }),
            periodoEn: fields.text({ label: "Periodo in inglese (se diverso)" }),
            tipo: fields.select({
              label: "Barra",
              options: [
                { label: "Esperienze lavorative", value: "lavoro" },
                { label: "Fellowship internazionali", value: "fellowship" },
                { label: "Formazione", value: "formazione" },
              ],
              defaultValue: "formazione",
            }),
            titolo: testo("Cosa"),
            luogo: fields.text({ label: "Dove" }),
            luogoEn: fields.text({ label: "Dove in inglese (se diverso)" }),
          }),
          { label: "Percorso (barre in Chi sono)", itemLabel: (p) => `${p.fields.periodo.value} · ${p.fields.tipo.value} — ${p.fields.titolo.fields.it.value}` },
        ),
        docenza: fields.array(
          fields.object({ periodo: fields.text({ label: "Periodo" }), testo: testo("Cosa", { multiline: true }) }),
          { label: "Docenza", itemLabel: (p) => p.fields.testo.fields.it.value },
        ),
        societa: fields.array(fields.object({
          nome: fields.text({ label: "Società scientifica", validation: { isRequired: true } }),
          url: fields.url({ label: "Sito ufficiale" }),
        }), {
          label: "Società scientifiche",
          itemLabel: (p) => p.fields.nome.value,
        }),
        visitaMedia: dallaLibreria("Foto della visita dalla libreria"),
        visita: immagine("Foto della visita (accanto ai passi, non la lastra del percorso)", "profilo"),
        comeValuto: testo("Come valuto (prima frase come titolo, poi introduzione)", { multiline: true }),
        comeValutoPassi: fields.array(
          fields.object({
            titolo: testo("Titolo"),
            testo: testo("Una riga", { multiline: true }),
          }),
          { label: "Come valuto: i passi della visita (tre)", itemLabel: (p) => p.fields.titolo.fields.it.value },
        ),
        territorio: testo("Territorio e didattica (paragrafo)", { multiline: true }),
        lingue: fields.array(fields.text({ label: "Lingua" }), { label: "Lingue", itemLabel: (p) => p.value }),
        seo,
      },
    }),

    home: singleton({
      label: "Home",
      path: "content/home",
      format: { data: "yaml" },
      schema: {
        eyebrow: testo("Riga sopra il titolo"),
        titolo: testo("Titolo (H1)", { required: true }),
        sottotitolo: testo("Sottotitolo", { multiline: true }),
        ritratto: immagine("Immagine hero (a tutto schermo su desktop; a tema, non un ritratto)", "home"),
        percorso: testo("Testo del percorso (sotto il titolo della fascia 03)", { multiline: true }),
        lavoro: fields.object(
          {
            foto: immagine("Foto del lavoro (ambulatorio, sala, ecografo)", "home"),
            video: fields.text({
              label: "Video breve (opzionale)",
              description: "File in public/videos, es. «sala.mp4». Muto, in loop, 8–10 secondi. Se vuoto si usa la foto.",
            }),
          },
          { label: "Fascia Percorso: lastra a sinistra" },
        ),
        fasce: fields.array(
          fields.object({
            tipo: fields.select({
              label: "Fascia",
              options: [
                { label: "Cosa curo", value: "patologie" },
                { label: "Dove", value: "sedi" },
                { label: "Percorso (incarico e fellowship)", value: "fiducia" },
                { label: "Recensioni", value: "recensioni" },
                { label: "Approfondimenti (articoli per pazienti)", value: "approfondimenti" },
                { label: "Pubblicazioni scientifiche", value: "pubblicazioni" },
                { label: "Contatto", value: "contatto" },
              ],
              defaultValue: "patologie",
            }),
            attiva: fields.checkbox({ label: "Attiva", defaultValue: true }),
          }),
          {
            label: "Ordine delle fasce",
            description: "Accende e spegne le fasce. I numeri delle sezioni (01 Cosa curo, 02 Dove, 03 Percorso…) sono fissi: se cambi l'ordine, non lo seguono.",
            itemLabel: (p) => `${p.fields.tipo.value}${p.fields.attiva.value ? "" : " (off)"}`,
          },
        ),
        seo,
      },
    }),

    cosaCuro: singleton({
      label: "Cosa curo — pagina",
      path: "content/cosa-curo",
      format: { data: "yaml" },
      schema: {
        sintomi: fields.array(
          fields.object({
            testo: testo("Frase, come la direbbe un paziente", { required: true }),
            patologia: fields.relationship({ label: "Scheda", collection: "patologie" }),
            tema: fields.text({
              label: "Capitolo della scheda",
              description: "Il titolo italiano del capitolo, es. «Cuffia dei rotatori». Vuoto o non trovato = inizio della scheda. In inglese si apre il capitolo corrispondente.",
            }),
          }),
          { label: "Parti da quello che senti (6–8 frasi)", itemLabel: (p) => p.fields.testo.fields.it.value || "frase" },
        ),
        percorso: fields.array(
          fields.object({
            titolo: testo("Titolo"),
            testo: testo("Una riga", { multiline: true }),
          }),
          { label: "Come funziona: i passi (quattro)", itemLabel: (p) => p.fields.titolo.fields.it.value || "passo" },
        ),
      },
    }),

    disegni: singleton({
      label: "Disegni",
      path: "content/disegni",
      format: { data: "yaml" },
      schema: {
        voci: fields.array(
          fields.object({
            id: fields.select({ label: "Segno", options: SEGNI, defaultValue: "spalla" }),
            file: fields.image({
              label: "Disegno",
              directory: "public/images/disegni",
              publicPath: "/images/disegni/",
            }),
            alt: testo("Testo alternativo"),
          }),
          { label: "Catalogo", description: "Una voce per segno. I file stanno in public/images/disegni/. Se una patologia ha una Immagine propria, quella vince.", itemLabel: (p) => p.fields.id.value },
        ),
      },
    }),
  },

  collections: {
    media: collection({
      label: "Libreria media",
      slugField: "slug",
      path: "content/media/*/",
      format: { data: "yaml" },
      schema: {
        slug: fields.slug({ name: { label: "Nome della foto" } }),
        file: fields.image({ label: "Foto (WebP, JPEG, PNG o AVIF)", validation: { isRequired: true } }),
        alt: testo("Testo alternativo", { required: true }),
      },
    }),

    patologie: collection({
      label: "Cosa curo",
      slugField: "slug",
      path: "content/patologie/*/",
      format: { contentField: "corpo" },
      entryLayout: "content",
      schema: {
        slug: fields.slug({ name: { label: "Slug IT" } }),
        slugEn: fields.text({ label: "Slug EN", description: "Es. shoulder" }),
        titolo: testo("Titolo", { required: true }),
        area: fields.select({ label: "Area", options: AREE, defaultValue: "spalla" }),
        segno: fields.select({ label: "Segno", options: SEGNI, defaultValue: "spalla" }),
        peso: fields.integer({ label: "Ordine (1 = primo)", defaultValue: 10 }),
        secondaria: fields.checkbox({ label: "Secondaria (stessa scheda delle altre aree, messa in coda)", defaultValue: false }),
        lead: testo("Lead", { multiline: true }),
        corpo: fields.markdoc({ label: "Corpo (IT)" }),
        corpoEn: fields.markdoc({ label: "Corpo (EN)" }),
        faq: fields.array(
          fields.object({ domanda: testo("Domanda"), risposta: testo("Risposta", { multiline: true }) }),
          { label: "FAQ", itemLabel: (p) => p.fields.domanda.fields.it.value },
        ),
        sedi: fields.array(fields.relationship({ label: "Sede", collection: "sedi" }), {
          label: "Dove si tratta",
          itemLabel: (p) => p.value ?? "",
        }),
        correlate: fields.array(fields.relationship({ label: "Pagina", collection: "patologie" }), {
          label: "Pagine correlate",
          itemLabel: (p) => p.value ?? "",
        }),
        pubblicazioni: fields.array(fields.relationship({ label: "Paper", collection: "pubblicazioni" }), {
          label: "Pubblicazioni correlate",
          itemLabel: (p) => p.value ?? "",
        }),
        immagineMedia: dallaLibreria("Immagine dalla libreria"),
        immagine: immagine("Immagine", "patologie"),
        seo,
      },
    }),

    sedi: collection({
      label: "Dove",
      slugField: "slug",
      path: "content/sedi/*",
      format: { data: "yaml" },
      schema: {
        slug: fields.slug({ name: { label: "Slug" } }),
        nome: fields.text({ label: "Nome struttura", validation: { isRequired: true } }),
        citta: fields.text({ label: "Città" }),
        provincia: fields.text({ label: "Provincia (sigla)" }),
        indirizzo: fields.text({ label: "Indirizzo (via e civico)" }),
        cap: fields.text({ label: "CAP" }),
        coordinate: fields.object({
          lat: fields.number({ label: "Latitudine" }),
          lng: fields.number({ label: "Longitudine" }),
        }, { label: "Coordinate" }),
        tipo: fields.select({
          label: "Tipo",
          options: [
            { label: "Ospedale pubblico", value: "ospedale" },
            { label: "Casa di cura", value: "clinica" },
            { label: "Studio / centro medico", value: "studio" },
          ],
          defaultValue: "clinica",
        }),
        propria: fields.checkbox({
          label: "Sede propria (LocalBusiness in JSON-LD)",
          description: "Solo per la sede in cui il titolare è Michele. Non si ostenta nel testo.",
          defaultValue: false,
        }),
        visite: fields.checkbox({ label: "Visite", defaultValue: true }),
        chirurgia: fields.checkbox({ label: "Chirurgia", defaultValue: false }),
        infiltrazioni: fields.checkbox({ label: "Infiltrazioni", defaultValue: true }),
        ecografo: fields.checkbox({ label: "Ecografo in sede (strumento della visita)", defaultValue: false }),
        regime: testo("Regime (una riga)", { description: "Es. «Ricovero e chirurgia in SSN» / «Libera professione»." }),
        ruolo: testo("Cosa faccio qui (paragrafo)", { multiline: true }),
        comeArrivare: testo("Come arrivare", { multiline: true }),
        accessibilita: testo("Accessibilità e parcheggio", { multiline: true }),
        orari: testo("Orari in questa sede", { description: "Vuoto = «su appuntamento»." }),
        peso: fields.integer({ label: "Ordine", defaultValue: 10 }),
        mapsUrl: fields.url({ label: "Link Google Maps" }),
        gbpUrl: fields.url({ label: "Scheda Google (struttura o propria)" }),
        sitoStruttura: fields.url({ label: "Sito della struttura" }),
        foto: fields.array(immagine("Foto", "sedi"), { label: "Foto", itemLabel: (p) => p.fields.alt.fields.it.value || "foto" }),
        patologie: fields.array(fields.relationship({ label: "Pagina", collection: "patologie" }), {
          label: "Patologie tipiche qui",
          itemLabel: (p) => p.value ?? "",
        }),
        seo,
      },
    }),

    pubblicazioni: collection({
      label: "Pubblicazioni scientifiche",
      slugField: "slug",
      path: "content/pubblicazioni/*",
      format: { data: "yaml" },
      schema: {
        slug: fields.slug({ name: { label: "Slug" } }),
        titolo: fields.text({ label: "Titolo originale", validation: { isRequired: true } }),
        titoloBreve: testo("Titolo breve per il sito"),
        autori: fields.text({ label: "Autori (come in rivista)" }),
        rivista: fields.text({ label: "Rivista" }),
        anno: fields.integer({ label: "Anno", validation: { isRequired: true } }),
        volume: fields.text({ label: "Volume / pagine" }),
        doi: fields.text({ label: "DOI (solo il codice, es. 10.3390/…)" }),
        pubmedId: fields.text({ label: "PubMed ID" }),
        url: fields.url({ label: "Link alternativo alla fonte" }),
        pdf: fields.file({ label: "PDF (solo se lecito)", directory: "public/paper", publicPath: "/paper/" }),
        abstract: fields.text({ label: "Abstract (originale, EN)", multiline: true }),
        riassunto: testo("Riassunto per pazienti", { multiline: true }),
        licenza: fields.text({ label: "Riga di attribuzione (© autori, rivista, licenza)", description: "Compare sotto la Lettura o sotto l'abstract." }),
        testoIntegrale: fields.text({
          label: "Testo integrale (markdown: ## titoli, paragrafi, 1. bibliografia)",
          description: "Solo se la licenza lo permette (open access CC BY / BY-NC). Per i paper con copyright dell'editore lasciare vuoto: si mostra l'abstract.",
          multiline: true,
        }),
        tag: fields.array(fields.text({ label: "Parola chiave" }), {
          label: "Parole chiave",
          description: "Mostrate nella pagina del paper e usate per suggerire le pubblicazioni sullo stesso tema. Non creano pagine tag.",
          itemLabel: (p) => p.value,
        }),
        principale: fields.checkbox({ label: "Tra le principali (CV)", defaultValue: false }),
        patologie: fields.array(fields.relationship({ label: "Pagina", collection: "patologie" }), {
          label: "Patologie correlate",
          itemLabel: (p) => p.value ?? "",
        }),
        pubblicato: fields.checkbox({ label: "Pubblicato", defaultValue: true }),
      },
    }),

    approfondimenti: collection({
      label: "Approfondimenti (articoli per pazienti)",
      slugField: "slug",
      path: "content/approfondimenti/*/",
      format: { contentField: "corpo" },
      entryLayout: "content",
      schema: {
        slug: fields.slug({ name: { label: "Slug IT" } }),
        slugEn: fields.text({ label: "Slug EN" }),
        titolo: testo("Titolo", { required: true }),
        data: fields.date({ label: "Data", validation: { isRequired: true } }),
        aggiornato: fields.date({ label: "Aggiornato il" }),
        lead: testo("Lead", { multiline: true }),
        copertinaMedia: dallaLibreria("Copertina dalla libreria"),
        copertina: immagine("Immagine in anteprima", "approfondimenti"),
        corpo: fields.markdoc({ label: "Corpo (IT)" }),
        corpoEn: fields.markdoc({ label: "Corpo (EN)" }),
        tag: fields.array(fields.text({ label: "Tag" }), {
          label: "Tag",
          description: "Ogni tag crea una pagina in Approfondimenti con gli articoli che lo condividono.",
          itemLabel: (p) => p.value,
        }),
        video: fields.file({
          label: "Video (file)",
          description: "MP4 o WebM. Se c'è anche YouTube, il file ha la precedenza.",
          directory: "public/video/approfondimenti",
          publicPath: "/video/approfondimenti/",
        }),
        youtube: fields.text({
          label: "YouTube",
          description: "URL completo (watch, youtu.be, shorts) oppure solo l'ID del video.",
        }),
        patologie: fields.array(fields.relationship({ label: "Pagina", collection: "patologie" }), {
          label: "Patologie correlate",
          itemLabel: (p) => p.value ?? "",
        }),
        pubblicazioni: fields.array(fields.relationship({ label: "Paper", collection: "pubblicazioni" }), {
          label: "Pubblicazioni correlate",
          itemLabel: (p) => p.value ?? "",
        }),
        pubblicato: fields.checkbox({ label: "Pubblicato", defaultValue: false }),
        seo,
      },
    }),

    faq: collection({
      label: "FAQ generali",
      slugField: "slug",
      path: "content/faq/*",
      format: { data: "yaml" },
      schema: {
        slug: fields.slug({ name: { label: "Slug" } }),
        domanda: testo("Domanda", { required: true }),
        risposta: testo("Risposta", { multiline: true }),
        contesto: fields.select({
          label: "Dove appare",
          options: [{ label: "Contatti / prima visita", value: "contatti" }],
          defaultValue: "contatti",
        }),
        peso: fields.integer({ label: "Ordine", defaultValue: 10 }),
      },
    }),

    recensioni: collection({
      label: "Recensioni",
      slugField: "slug",
      path: "content/recensioni/*",
      format: { data: "yaml" },
      schema: {
        slug: fields.slug({ name: { label: "Slug" } }),
        nome: fields.text({ label: "Nome e cognome", description: "Vuoto se chi scrive resta anonimo: compare solo la firma." }),
        firma: testo("Firma", { description: "Facoltativa, accanto o al posto del nome. Es. «Paziente operato alla spalla»." }),
        testo: testo("Testo", { multiline: true }),
        piattaforma: fields.text({ label: "Piattaforma (Google, Doctolib, WhatsApp, …)" }),
        stelle: fields.integer({ label: "Stelle (1–5)", description: "Vuoto = nessuna stella (es. un messaggio privato, che non ha un voto).", defaultValue: 5, validation: { min: 1, max: 5 } }),
        peso: fields.integer({ label: "Ordine in home (più basso = prima)", defaultValue: 10 }),
        mostra: fields.checkbox({ label: "Mostra sul sito", defaultValue: false }),
      },
    }),
  },
});
