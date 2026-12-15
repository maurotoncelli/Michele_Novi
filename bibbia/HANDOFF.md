# Handoff

> **15 dicembre 2026 — correzioni flash WhatsApp di Michele (CRM interazione 131).** Peccioli: parcheggio Multipiano antistante gratuito la prima ora. Tolta la sezione «Cosa faccio qui» dalle pagine sede (restano tag ed info logistiche). Su sedi solo-chirurgia/ospedale (CESAT Fucecchio) tolto «Come si prenota». In Come valuto: «funzionalità dell'articolazione» al posto di «della spalla». Solo file contenuti/UI sede; commit e push su `main` per Vercel.


> **14 dicembre 2026 — copia principale** `/Volumes/Siti web/Michele Novi/Hero 1`. La cartella superiore è solo un contenitore. Sito e comandi npm in `Hero 1/site`, accessi in `Hero 1/RISERVATO/ACCESSI.md`, documentazione in `Hero 1/bibbia`. Ramo `home-hero-wide`, `main` e `origin/main` a `bd47ed2`; non entrare in `Hero 2` se non richiesto. Le note di settembre/novembre sotto sono storiche.
>
> **14/12 ore 12:36 — Anca e ginocchio online.** Mail aggiuntiva di Michele: testo IT integrale, traduzione EN e pubblicazione immediata autorizzate da Mauro. Commit `bd47ed2`, solo `site/content/patologie/anca-e-ginocchio/{index,corpoEn}.mdoc`, inclusi metadati SEO. URL, FAQ e pubblicazione scientifica invariati. Vercel `dpl_BeVKPri4mCgxJDNbEhUCQjJ5VpJV` Ready su entrambi i domini. Chrome: testi e sommario verificati in locale a 320/390/768/1440 px; entrambe le pagine pubbliche 200, otto paragrafi e quattro voci del sommario con destinazioni valide. Da rivedere separatamente il menu generale: in locale il pulsante esce a destra di 15 px a 320 px IT (anche in home e Cosa curo) e di 7 px a 768 px EN.
>
> **14/12 ore 12:25 — Correzioni 2 online.** Mauro ha autorizzato la pubblicazione e confermato liberatoria della foto di visita e validazione dei testi clinici inglesi. Commit `5ad75a8` pubblicato su `main`, Vercel Production `dpl_7mrDci2Kip4nBtmpxsEGtqpsMJeM` Ready su [www.michelenovi.it](https://www.michelenovi.it/it) e dominio senza www. Lint, typecheck e build isolata dei soli file selezionati superati (122 pagine, avviso preesistente `metadataBase`). Verificati online 16 URL IT/EN con i nuovi contenuti e `/keystatic` (200), immagini visita e sala e ottimizzazione della visita (200 WebP); media non selezionato `congressi` e `/bozze.html` non pubblici (404). Nessuna scrittura via pannello. Restano locali la variante hero, le bozze, le altre immagini estranee alla revisione, script, documenti e manuali. La libreria indicata come futura nei PDF è ora disponibile.
>
> **Accesso Michele, 14/12 — [progetto Keystatic Cloud](https://keystatic.cloud/teams/michele-novi/project/sito).** Mauro ha autorizzato la GitHub App; unico repository selezionabile `maurotoncelli/Michele_Novi`. Collegato il progetto, consentita solo l'origine `https://www.michelenovi.it`, accesso Cloud locale disattivato. In Vercel `atstudio/michele-novi-sito`, Production: `NEXT_PUBLIC_KEYSTATIC_CLOUD_PROJECT=michele-novi/sito`. Prefisso `site` nel codice. Il commit `db6629f` comprende solo la configurazione e le due rotte del pannello.
>
> **Invito Keystatic 14/12:** su conferma esplicita di Mauro inviato alla Gmail «Lavoro + privato» indicata in `03_sedi_e_contatti.md`, ruolo Contributor (solo contenuti). [Users](https://keystatic.cloud/teams/michele-novi/users) conferma «Invite sent», in attesa di accettazione, scadenza 21/12/2026. Non duplicare.
>
> **Verifica online 14/12:** deploy Vercel `db6629f` Ready, dominio assegnato. Da visitatore, [pannello](https://www.michelenovi.it/keystatic) con pulsante «Log in with Keystatic Cloud» a 390 e 1440 px e profilo IT/EN 200, senza la nuova foto. Con l'account di Mauro il login Cloud apre la dashboard su `main`. Nessuna modifica o prova di salvataggio via pannello; accesso personale di Michele da verificare dopo l'accettazione. Lint, typecheck e build isolata superati. Manuali A4 e telefono rigenerati e controllati con le istruzioni Cloud.
>
> **Correzioni 2** (`~/Downloads/CORREZIONI 2 SITO DR NOVI.pptx`, 17 slide): aggiornati IT/EN profilo e CV (Pisa 2018–19 come da slide, diverso da vecchie note), docenza e link alle società, spalla, gomito/polso/mano, FAQ chirurgia e contatti, prima visita con RX e URL invariati. Tolti i due paper solo da Attività chirurgica (slide 8); archivio intatto. Ripristinati i collegamenti dei sintomi e la numerazione dell'ultimo capitolo.
>
> **Media**: Keystatic → Libreria media (`site/content/media/`), selezione da profilo, patologie e approfondimenti. Solo le foto selezionate hanno una rotta statica `/images/media/[slug]`. Nove file da Drive `Novi Michele/Michele Novi + Mauro Toncelli/foto sito` + la foto in sala già presente sul sito. Usata `visita sfondo neutro.jpeg` in Come valuto; altre otto solo in libreria. `visita.webp` non scaricabile dal provider Drive (file solo online). Verificare l’autorizzazione prima di pubblicare altre immagini riconoscibili.
>
> **Prove locali**: lint, typecheck e build (122 pagine) riusciti; avviso Next `metadataBase` in build. Chrome a 320, 390 e 1440 px, 16 URL IT/EN a ciascuna larghezza, sommari, FAQ e immagini; pannello locale, scheda foto e campi relazione verificati in lettura. Nessuna verifica di scrittura in produzione.
>
> **Manuale per il dottore (14/12)**: `fonti/manuale/Manuale Michele Novi.pdf` (A4, 4 pagine) e `Manuale Michele Novi - telefono.pdf` (8 pagine), da `Manuale Michele Novi.md` con `node genera-manuale.mjs` nella stessa cartella. Sostituiscono la vecchia `Guida al sito.pdf` di novembre. Aggiornati profilo personale, ruolo Contributor, scadenza del primo invito, login e pubblicazione. Libreria media indicata come futura. Verificati margini, pagine, collegamenti e dati estratti con PDFKit. Password sempre su canale separato. Moduli futuri esclusi e senza prezzi.
>
> **Mail inviata 14/12/2026 ore 11:39.** Su richiesta di Mauro, «Aggiornamenti del sito, manuale di gestione e prossimi sviluppi» dal suo indirizzo professionale alla Gmail personale di Michele usata per Keystatic. Verificati destinatario e i due allegati in Inviata di Apple Mail. Non reinviare. Richiesta conferma della liberatoria e proposta revisione dei testi clinici EN prima della pubblicazione. Ricordate istruzioni WhatsApp e scadenza invito. Ultimo giro incluso, prossimi interventi a pagamento previo accordo. Offerte facoltative e indipendenti: 390 € per il 2027 (10 ore complessive e massimo 6 articoli forniti da Michele), 200 € per mezza giornata aggiuntiva di visite simulate con liberatorie, selezione, postproduzione, ottimizzazione e inserimento. In attesa di risposta.
>
> **Riferimenti interni:** CRM lavoro 64 confermato 31/08 e allegato tecnico 29/08: 1.500 €, giro di revisione, manutenzione a parte, mezza giornata di ritratti e ambienti, «nessuna foto stock». PDF principale JOB 0064 su Drive non scaricabile; nessuna tariffa extra riscontrata nel CRM/allegato. Mauro conferma tre shooting già svolti. Da chiarire la credenziale della casella con Mauro; registro non modificato. Nessun segreto in mail.
>
> **10 dicembre 2026**, pomeriggio. Dominio verificato su Resend. Il modulo parte da `Dott. Michele Novi <info@michelenovi.it>` (`RESEND_FROM` in produzione). Prova inviata a quella casella.
>
> Stesso pomeriggio. Ritratto di Chi sono: foto a colori in divisa, ritagliata un filo più stretta (`profilo/ritratto-michele.jpg`, 1180×1650). Prima era 1282×1920. La reception di San Verano è in `fonti/foto/sede-san-verano-interno.jpg` (1600×1067): la scheda sede non ha foto, quindi non è sul sito.
>
> Stesso pomeriggio, prima. Percorso in home, su richiesta di Michele: tappe di `inEvidenza` dal 2025 al 2015; testo sotto il titolo in Keystatic `home.percorso` (IT e EN).
>
> Stessa data, mattina. Con Michele: comprato `michelenovi.it` (Netsons, intestato a lui, scadenza 10/12/2027) e, a parte, **Mail Hosting Pro Start** sullo stesso nome. L'SSD 30 di `centrosaluteonline.it` non si usa. Su Vercel i domini sono nel progetto `michele-novi-sito`. DNS Netsons già a posto e verificato: **A** `76.76.21.21`, **CNAME** `www` → `7df644fc09fd3c83.vercel-dns-017.com`, MX e posta intatti. Alle 13:23 il Registro .it rispondeva **NXDOMAIN**: la delega non è ancora pubblica, il sito non si apre. Ricontrollare, poi creare `info@`. `settings.dominio` resta vuoto finché il dominio non risponde: compilarlo apre Google.
>
> Prima: **26 novembre 2026**. Due giri nello stesso giorno, dettaglio in [`../fonti/appunti/2026-11-26_correzioni-michele.md`](../fonti/appunti/2026-11-26_correzioni-michele.md):
> - **Mattina:** correzioni di Michele dalla presentazione `correzioni.pptx` (12 slide), dati Scopus/ORCID, 15 pubblicazioni aggiunte (29 in archivio), testi integrali dove la licenza lo consente.
> - **Pomeriggio (revisione di Mauro):** tolta la frase «Gli orari saranno pubblicati a breve» (**gli orari non si pubblicano**); corretta l'**anteprima social** della home e l'immagine del JSON-LD (prima uscivano indirizzi rotti); indirizzo del tag con lo spazio codificato in sitemap; **«Michele Novi» in evidenza** tra gli autori (elenco e pagina del paper, `site/src/lib/autori.ts`); **mappa leggibile su telefono** (sotto 640px solo le tre città in grande accanto ai pin) e aree di tocco da ~44px nel piè di pagina; nelle 15 schede nuove **abstract parola per parola dalla fonte, autori come in rivista, righe di copyright e licenza verificate, sintesi riscritte** senza affermazioni che l'abstract non contiene.
> - **In attesa da Mauro:** la foto hero migliorata (`site/public/images/home/hero-novi-v8.jpg`, 2048×1142, 1,1 MB). Quando torna: sostituire il file, togliere `unoptimized` dall'`<Image>` in `Home.tsx` (o aggiungere una versione leggera per telefono).
> - **Al go-live ricordarsi:** `robots.txt` blocca tutto finché `settings.dominio` è vuoto. Compilare il dominio è il passo che apre il sito a Google.
>
> Prima: **3 novembre 2026**. Recepiti e implementati **tutti i feedback del Dott. Michele Novi** dalla presentazione `MODIFICHE SITO MN.pptx` (archiviata in `fonti/pdf/2026-11-03_MODIFICHE_SITO_MN.pptx`, dettaglio slide per slide in [`../fonti/appunti/2026-11-03_feedback-pptx-michele.md`](../fonti/appunti/2026-11-03_feedback-pptx-michele.md)):
> - **Hero Home & Fascia Profilo clinico**: invertita gerarchia (`Dott. Michele Novi` piccolo elegante **in bianco** sopra, H1 grande su **3 righe distinte** `Chirurgia della Spalla.` / `Arto Superiore.` / `Protesica` sotto). Il sottotitolo (`Chirurgia della spalla, trattamento delle patologie complesse e chirurgia ricostruttiva.`) e i due paragrafi descrittivi di Michele (`Mi occupo del trattamento chirurgico…` / `Svolgo inoltre attività chirurgica…`) stanno subito sotto la Hero nella nuova fascia a colonna singola **`FasciaIntro`** (eyebrow `Profilo clinico`), al posto della vecchia `FasciaFatti` coi numeri (rimossa su richiesta del dottore).
> - **Patologie trattate & Percorsi di cura**: voce di menu e pagina `/cosa-curo` rinominate in **«Percorsi di cura»** (con nuovo sottotitolo e rimozione della scritta a destra dei sintomi); in Home l'eyebrow `01` è **«Patologie trattate»**; aggiornati i lead di *La spalla* e *Anca e ginocchio*; **rimosse le caption** (`2 pubblicazioni · Pisa · Peccioli`, ecc.) sotto tutte le card; eyebrow dei sintomi cambiato in **«Per il paziente»**, aggiunto il 9° sintomo sul ginocchio (*«Ho sempre più difficoltà a camminare e fare le scale»*), griglia sintomi in `/cosa-curo` portata a **3×3** con sfondo distinto azzurro chiaro (`bg-petrolio-3`) per staccare da *La spalla* (su sfondo bianco).
> - **Attività chirurgica (ex Come si opera)**: titolo cambiato in **«Attività chirurgica»**, nuovo copy introduttivo, **4 icone senza didascalia sotto il titoletto** (`Artroscopia`, `Chirurgia open`, `Chirurgia protesica`, `Ecografia interventistica`), nuova foto in sala col **camice sterile** (`come-si-opera-chirurgo.jpg`, compressa da 1.81 MB a 103.7 KB), più il 4° capitolo dedicato a `Ecografia interventistica` / `Interventional ultrasound` in `come-si-opera/index.mdoc` e `corpoEn.mdoc`.
> - **Dove visito vs Dove opero**: divise nettamente in due sezioni in **Home**, **`/dove`**, **`/contatti`** e nelle schede patologia (oltre al menu a tendina del form contatti che ora propone solo le 3 sedi di visita). **Dove visito** usa `MappaToscana.tsx` (tracciato vettoriale reale ad alto dettaglio della Toscana e dell'Arcipelago preso da Novaterra, scalato a `0.71` per lasciare ampio mare blu tutto intorno ai confini, senza linee tratteggiate o tracciato stradale/fluviale, con intestazione `TOSCANA · SEDI DI VISITA` con attributo nativo `fill="#ffffff"`, 3 pin interattivi, callout che scompaiono a `opacity: 0` quando si passa il mouse su un'altra sede, e lista allineata con riquadri uniformi per i 3 loghi: San Rossore, San Verano e il logo vettoriale estratto dal cartello di **Studi Medici San Pietro — Piazza Toscanini 3, Fucecchio**, `logo-san-pietro.svg`/`.png`, scheda `fucecchio-san-pietro.yaml` con foto esterno `sede-fucecchio-esterno.jpg`). **Dove opero** mostra le 3 strutture chirurgiche (San Rossore, CESAT Fucecchio, Villa Donatello) con le foto reali degli edifici fornite da Michele.
> - **Percorso formativo (03 in Home)**: eyebrow **«Percorso formativo»**, titolo **«Incarichi professionali e fellowship internazionali.»**, mantenendo lo **scorrimento sticky originale** (data grande + foto a sinistra che si aggiorna dinamicamente scorrendo le tappe a destra; nello screenshot statico della presentazione il dottore vedeva solo il `2015` fisso).
> - **Logo ufficiale Dott. Michele Novi, Header & Menu mobile sticky**: estratto il tracciato vettoriale puro da `fonti/pdf/logo_michele_novi.ai`/`.pdf` in `site/src/components/ui/Logo.tsx` (con compensazione ottica dell'asta verticale destra e senza riquadro di contorno) e `site/public/images/logo-michele-novi.svg`/`.png`, inserito in `Header.tsx`, `Footer.tsx`, `opengraph-image.tsx`, `icon.svg`, `apple-icon.png` e `favicon.ico`. Aumentata la spaziatura tra le voci del menu desktop (`lg:gap-x-6 xl:gap-x-8`). Risolto il bug per cui aprendo il menu mobile dopo aver scrollato in basso l'header sticky saltava in cima alla pagina (causato da `document.body.style.overflow = "hidden"` insieme a `html { overflow-x: clip }`). Alzato `.hero-scorri` a `bottom: 2.5rem` in `globals.css`. Aggiornato anche il **CRM** (scheda contatto `#1003` e lavoro `#64`).
> - **Ottimizzazione Smartphone (Hero verticale, 4 icone in riga e richiami alla prenotazione)**: Hero mobile portata a tutto schermo verticale (`min-height: min(calc(100svh - var(--header-h)), 48rem)`) con foto centrata sul dottore e titolo + pulsanti in bianco in sovraimpressione sul velo in petrolio profondo; le 4 icone tecniche in *Attività chirurgica* sono ora allineate tutte su una singola riga (`grid-cols-4`) anche su smartphone; aggiunto il pulsante `Chiama` sempre visibile nell'header sticky mobile accanto al menu hamburger e due richiami alla prenotazione lungo il percorso di lettura (dopo i sintomi *Parti da quello che senti* e sotto gli ambulatori di *Dove visito* in Home e `/dove`).
>
> Prima: **27 settembre 2026**. Home: riga dei fatti bassa, **Cosa curo su fondo bianco con segni blu e in una schermata** (spalla grande + tre aree alla pari), **foto a colori** da Unsplash al posto del bianco e nero, **icone delle tre tecniche** in Come si opera. **Cosa curo (hub)**: tre aree alla pari, niente più «Inoltre». **Dove** con le quattro sedi una volta sola. **Chi sono**: foto vera di una visita e passi con animazione al passaggio del mouse. Sottotitolo di **Pubblicazioni** riscritto. Committato, `main` portato avanti e pubblicato su Vercel (vedi «Deploy e repo»).  
> Prima: 21 settembre 2026, notte. Upgrade visivo «miaobau» su `main`; «quaderno» sparito dal codice; pagina patologia con **sommario che segue**; **«Lettura» dei paper fatta** (5 integrali + 2 abstract, serif Source Serif 4); recensioni e approfondimenti in home su **striscia guidata dallo scroll** (desktop) / colonna (telefono), niente più frecce; recensioni **ridimensionate**, parole che si compongono.

## Prossima volta — da fare col prossimo agente (segnato il 03/11)

1. ~~**Pulsante «SCORRI ↓» nella Hero (desktop)**~~ *(Fatto il 03/11: alzato a `bottom: 2.5rem` in `site/src/app/globals.css`).*
2. ~~**Inserimento del logo ufficiale del Dott. Michele Novi**~~ *(Fatto il 03/11: creato `Logo.tsx` vettoriale e aggiornati `Header.tsx`, `Footer.tsx`, `opengraph-image.tsx`, `icon.svg`, `apple-icon.png`, `favicon.ico` e `public/images/logo-michele-novi.svg`/`.png`).*
3. **Valutazione finale mappa Toscana (`Dove visito`):** decidere se mantenere l'attuale tracciato vettoriale ad alto dettaglio della Toscana (`MappaToscana.tsx`) oppure passare a una mappa geografica interattiva (Leaflet/OpenStreetMap filtrata in palette stile Novaterra) o a un'immagine illustrata dedicata.

## Prossimamente online — Cookie, Analytics, Mail e Piano per il prossimo contatto con il Dott. Novi (03/11)

### 1. Cosa è già pronto e attivo nel codice (IT + EN)

- **Cookie Banner & Gestione Consenso (`site/src/components/CookieBanner.tsx`, `site/src/app/[locale]/layout.tsx`):**
  - Il banner compare al primo accesso in basso a destra (in stile Aesop/Odyssée: fondo `bg-osso`, bordo `border-linea`, ombra discreta `shadow-osso`) con due scelte paritetiche: **«Accetta»** (`mn_consenso = "si"`) e **«Solo tecnici»** (`mn_consenso = "no"`).
  - Nella pagina `/it/cookie` (`/en/cookie`) è presente il pulsante interattivo **«Rivedi preferenze cookie»** (`BottonePreferenzeCookie`) che riapre istantaneamente il banner per modificare o revocare il consenso in qualsiasi momento (obbligo GDPR / Linee Guida Garante 2021).
- **Google Analytics 4 + Eventi di conversione (`CookieBanner.tsx`, `ContactForm.tsx`):**
  - Predisposto per caricare `gtag.js` (con `anonymize_ip: true`) **esclusivamente dopo il consenso** (`mn_consenso === "si"`) non appena su Vercel viene valorizzata la variabile d'ambiente `NEXT_PUBLIC_GA_ID` (`G-XXXXXXXXXX`).
  - Tracciamento automatico già cablato per i 4 eventi chiave:
    1. `click_call` — click su qualsiasi numero di telefono (`tel:`)
    2. `click_whatsapp` — click su link WhatsApp (`wa.me`)
    3. `click_maps` — click su «Apri in Google Maps» nelle schede sede
    4. `form_submit` — invio completato del modulo in `/contatti` (con parametro `sede` e `locale`)
- **Informativa Privacy, Cookie Policy e Disclaimer medico (`site/src/i18n/legale.ts`, `site/src/components/blocks/Legale.tsx`):**
  - Rimosso il badge provvisorio *«Testo in bozza»*.
  - Testi completi in italiano e inglese ai sensi dell'art. 13 GDPR con i dati ufficiali del titolare (`Dott. Michele Novi`, `OMCeO Pisa n. 5749`, `P. IVA 02296540509`, PEC `michele.novi.w5is@pi.omceo.it`), clausola di **esclusione di raccolta dati sanitari** nel form e **disclaimer deontologico sanitario** (Legge 145/2018 e artt. 55–56 Codice di Deontologia Medica).
  - Nel form contatti (`ContactForm.tsx`) il checkbox di accettazione dell'Informativa Privacy è obbligatorio (`required`) e viene registrato con timestamp nella mail inviata alla segreteria.
- **Collegamento alla mail (`site/content/settings.yaml`, `site/src/app/api/contatto/route.ts`):**
  - Impostato `emailDestinazioneForm: michelenoviortopedico@gmail.com` come destinatario immediato delle richieste inviate dal form (mentre `email` pubblico resta vuoto finché non è attiva la casella `info@` sul dominio definitivo, così la Gmail personale non compare in chiaro nel footer).

### 2. Piano operativo per il prossimo contatto con il Dott. Michele Novi (Dominio, Mail e Go-Live)

#### Situazione domini verificata via `whois` (03/11/2026)
- **`michelenovi.it`**: **LIBERO** (`AVAILABLE`) — *scelta principale consigliata*.
- **`michelenoviortopedico.it`**: **LIBERO** (`AVAILABLE`).
- **`michelenovi.com`**: **LIBERO** (`No match`).
- **`centrosaluteonline.it`** (vecchio sito): registrato su **Netsons S.r.l.** (`dns1–4.netsons.net`), intestato a **Michele Novi** (*Via Di Monti 73, Peccioli*), scadenza **`17/06/2027`**.

#### Architettura consigliata «Zero-Sbatti» (gestita al 100% dall'agente AI via API / CLI)
Per evitare di configurare manualmente record DNS, caselle e redirect nei pannelli dei provider, la combinazione ideale è **Netsons (solo registrazione `.it`) + Cloudflare Free (DNS, Email Routing e Redirect 301 via API) + Resend API + Vercel CLI**:

1. **Acquisto del dominio su Netsons (5 minuti insieme a Michele):**
   - Poiché Michele ha già un account **Netsons** (dove detiene `centrosaluteonline.it`), acquistare lì **`michelenovi.it`** (solo dominio base ~10–12 €/anno, intestato a lui).
   - Nel pannello Netsons fare **una sola operazione** (sia su `michelenovi.it` sia su `centrosaluteonline.it`): sostituire i nameserver `dns1–4.netsons.net` con i **2 Nameserver di Cloudflare** (piano Free, come già fatto per *Successioni Armellin*). Non servirà più toccare il pannello di Netsons.
   - *(Alternativa: se preferite usare la casella email nativa di Netsons anziché Cloudflare, si possono puntare i nameserver a **Vercel DNS** `ns1.vercel-dns.com` / `ns2.vercel-dns.com` o lasciare Cloudflare, e l'agente configurerà via `npx vercel dns add` o API Cloudflare i record MX di Netsons).*

2. **Credenziali da passare all'agente AI in chat:**
   - **API Token di Cloudflare** (con permessi *Zone:DNS:Edit*, *Zone:Email Routing Rules:Edit*, *Zone:Single Redirect:Edit*).
   - **API Key di Resend** (`re_...`).
   - *(La **Vercel CLI** è già autenticata sul Mac sotto il team `atstudio`).*

3. **Cosa esegue in automatico l'agente AI in 60 secondi via API e CLI:**
   - **Collegamento dominio e SSL su Vercel (`npx vercel domains` / `vercel env`):** aggancia `michelenovi.it` e `www.michelenovi.it` al progetto `michele-novi-sito`, emette il certificato SSL e imposta le variabili d'ambiente di produzione (`RESEND_API_KEY`, `RESEND_FROM="Dott. Michele Novi <info@michelenovi.it>"`, `NEXT_PUBLIC_GA_ID`).
   - **Puntamento DNS del sito (API Cloudflare):** crea i record `A @ → 76.76.21.21` (DNS only) e `CNAME www → cname.vercel-dns.com` (DNS only).
   - **Ricezione Email gratuita per la segreteria (API Cloudflare Email Routing):** crea l'indirizzo **`info@michelenovi.it`** con inoltro automatico istantaneo a **`michelenoviortopedico@gmail.com`** (zero canoni annui, nessuna password o IMAP da configurare sui telefoni della segreteria).
   - **Invio Email dal modulo contatti (API Resend + API Cloudflare):** registra il dominio `michelenovi.it` su Resend via API, legge i record `DKIM`, `SPF` (`send`), `DMARC` richiesti, li scrive automaticamente nel DNS di Cloudflare e lancia la verifica del dominio su Resend.
   - **Redirect 301 SEO dal vecchio sito `centrosaluteonline.it` (API Cloudflare Redirect Rules):** crea la regola di **Redirect 301 permanente** da `centrosaluteonline.it/*` a `https://www.michelenovi.it` direttamente a livello edge su Cloudflare (così alla scadenza di giugno 2027 Michele potrà anche disdire il vecchio hosting WordPress tenendo solo il dominio da ~10 €/anno per conservare tutta l'autorità SEO).
   - **Sblocco SEO nel codice (`site/content/settings.yaml`):** imposta `dominio: https://www.michelenovi.it` ed `email: info@michelenovi.it`, sbloccando automaticamente `robots.txt` (`Allow: /` + `sitemap.xml`), canonical, `hreflang`, JSON-LD, OpenGraph e `/llms.txt`.

4. **Ultime 2 conferme rapide da chiedere a Michele / segreteria durante il contatto:**
   - **Numero di telefono unico:** confermare che il numero definitivo sia **`348 4331733`** (già attivo sul sito) e chiedere se vuole attivare anche il pulsante **WhatsApp** (`settings.whatsapp`).
   - ~~**Orari della segreteria**~~ *(Chiuso il 26/11: gli orari non si pubblicano. `settings.orari` resta vuoto e la riga non compare.)*

5. **Attivazione Google Analytics 4, Search Console e Google Business Profile:**
   - Creare lo stream **GA4** del nuovo dominio e passare il `G-XXXXXXXXXX` all'agente (che lo inserisce in `NEXT_PUBLIC_GA_ID` su Vercel).
   - Verificare il dominio su **Google Search Console** (tramite record TXT aggiunto via API dall'agente su Cloudflare), inviare `https://www.michelenovi.it/sitemap.xml` e avviare il *Cambio di indirizzo* da `centrosaluteonline.it`.
   - Aggiornare l'URL del sito web sulle 4 schede **Google Business Profile**, su Instagram e su LinkedIn.

### Segnati in precedenza (23/09)

1. **Pubblicazioni e Approfondimenti.** (Già separati il 27/09).
2. **Copy.** Rilettura dei testi vari.
3. **Galleria negli approfondimenti.** Possibilità di inserire una galleria di foto dentro un approfondimento.
4. **Controllo tecnico.** SEO e HTML, SEO per gli AI, cookie, analytics.

## In una frase

Sito vetrina **veloce, SEO, italiano + inglese, data-driven** per il Dott. Michele Novi: chirurgo di **spalla e arto superiore**, riferimento in Toscana. Deve far capire **cosa fa, dove, come contattarlo**. Niente WordPress, niente prenotazione in v1. Il codice in `site/` **c’è**: v1 strutturale (16/09) + passata visiva (17/09) + upgrade editoriale in movimento (21/09, ramo `versione-miaobau`). Manca il contenuto che dipende da Michele (telefono, dominio, shooting, 7 PDF a pagamento, validazione dei testi in prima persona). Il prototipo HTML in `_archivio/demo-sito-2026-09/` **non si usa**.

## Stato del sito (`site/`)

- **Stack**: Next.js 16 App Router, TypeScript, Tailwind v4, Keystatic (local ora, GitHub in produzione), i18n `/it` `/en` con slug tradotti, Resend per il form, Vercel (`michele-novi-sito`).
- **Pagine**: home · chi-sono · cosa-curo (+ schede) · dove (+ 4 sedi) · **Approfondimenti** (`/it/approfondimenti`, EN `/en/in-depth`; cartella `approfondimenti/`) · **Pubblicazioni** in menu · contatti · privacy · cookie · 404. I vecchi `/quaderno`, `/notebook`, `/insights` fanno 301.
- **Ramo**: si lavora su **`versione-miaobau`**. Mauro (21/09): «è il nostro nuovo ramo principale». `main` è indietro di 4 commit (`4de5b19`…`5fdf69a`): si porta avanti con un fast-forward quando lo dice lui. Build, lint e typecheck puliti all’ultimo commit.
- **Dev**: `cd site && npm run dev` → `:3000`, pannello `/keystatic`. Vedi `site/README.md`. Se si spostano cartelle in `app/`, il dev server va riavviato (le rewrite si calcolano all’avvio).
- **Quando arrivano i dati** si compilano **solo in Keystatic** (o nei YAML): niente da toccare nel codice, salvo bug.
- **Appunti del 21/09** (cosa, perché, come): [`../fonti/appunti/2026-09-21_upgrade-visivo.md`](../fonti/appunti/2026-09-21_upgrade-visivo.md).

## Scelte importanti (chiuse il 17/09)

Non riaprire in una chat nuova se non lo chiede Mauro. Dettaglio: [DECISIONI.md](DECISIONI.md), appunti in [`../fonti/appunti/2026-09-17_restyling-estetico.md`](../fonti/appunti/2026-09-17_restyling-estetico.md).

### Presenza

1. **Riferimenti: Aesop + Odyssée.** Pulizia, crema, un accento, aria. Non si implementano le tavole C/D come fork; non si torna al ramo `restyling-osseo` (sagome).
2. **Lastre piatte.** Niente ombre, niente raggio a blob, niente vetro, niente aloni. Scheda = immagine a vivo + titolo. Hover = titolo petrolio.
3. **Accento azzurro `#1E6AA8`** (`--color-petrolio`). Eyebrow, tag, link, bottone, voce attiva. Non il teal vecchio, non l’azzurro da portale.
4. **Niente trattini sotto i titoli, niente filo a tutta riga, niente cucitura a onda.** Mauro (17/09): sembrano un quaderno; prima era più moderno. Il ritmo è **spazio + fascia crema** (`bg-osso-3` su `Sezione tinta="osso"` e sulle Intestazioni), non una riga. Componente `Cucitura.tsx` **eliminato**.
5. **Font: General Sans** (variabile, self-hosted, `--font-sito`), chiuso il 21/09. Percorso: Geist (neutro) → Cabinet Grotesk (Mauro: «troppo femminile») → General Sans («maschile e moderno»). Pesi: **500** per titoli e display (il 600 era «eccessivamente pesante»), 400 per il corpo; `.citazione`/`.citazione-l` (400) per i testi grandi che non sono titoli (recensioni, chiusure), così titolo e sottotitolo non pesano uguale. Un serif entra **solo** per la «Lettura» dei paper, se approvata (vedi sotto): è una voce diversa voluta, non una seconda famiglia di sito.
6. **Disegni:** quelli in `public/images/disegni/` sono atlas a matita, tappabuchi. Serve un’altra mano (Ciccolella / Ponzi / Amargo…). Non copiare un pezzo.

### Movimento e ritmo (chiusi il 21/09, ramo `versione-miaobau`)

Riferimento portato da Mauro: skyclinics.al. Preso il gesto, non il peso: **niente WebGL, niente GSAP/Lenis, niente smooth-scroll dirottato**. Tutto è CSS scroll-driven (`animation-timeline: scroll()` / `view()`) più tre componenti client piccoli (`Contatore`, `PercorsoScorrevole`, `VideoLastra`), tutto dietro `prefers-reduced-motion`.

17. **Banda scura = petrolio profondo `#0f3a5a`** (`--color-profondo`, classe `.fascia-scura`), non nera: «colori più medici». Una sola banda per pagina (contatto + footer continui). Bottone primario dentro la banda in osso.
18. **Hero home** (rivista il 23/09): su desktop **immagine a tutto schermo** e testo sopra, in basso a sinistra, su un velo di petrolio profondo (`.hero-media::after`); su mobile immagine sopra e testo sotto. CSS esplicito (`.hero-griglia`, `.hero-media`, `.hero-testo`, non classi arbitrarie Tailwind: nel browser di Mauro non si applicavano). Allo scroll l'immagine «si posa» nei margini (`clip-path`, inset 6%/5%, meno del padding del testo) e il testo sale e si attenua. Solo ≥1024px. L'immagine è **a tema, non un ritratto** (Mauro, 23/09: «non titolo a sinistra immagine a destra»; il dottore sta in Chi sono): oggi placeholder `hero-sala-placeholder.jpg` (mani con artroscopio, generato, 1280px: da sostituire con lo shooting). Il campo Keystatic si chiama ancora `home.ritratto` per non toccare i contenuti.
19. **Riga dei fatti** sotto l’hero: cifre che si contano (`Contatore`) in **`.cifra-s`**, cifra e didascalia sulla stessa riga, fascia bassa (~86px desktop). Mauro: le grandi erano «troppo»; il 27/09 «è solo transazionale», occupava troppo spazio.
19b. **Cosa curo in home = fascia bianca con segni blu** (27/09, `Sezione tinta="bianca"`, `.fascia-bianca`: fondo osso `#fff`, titoli in petrolio profondo, testo grigio-azzurro, fili azzurri; si ridefiniscono i token colore dentro la sezione). Mauro prima l'ha voluta su petrolio profondo («deve risaltare di più»), poi ha cambiato idea: «sfondo bianco, elementi grafici blu». La banda scura resta una sola (17). **Tutto in una schermata su desktop** (Mauro: «troppo lunga, compattala, spalla più grande»): a sinistra la spalla (`SchedaPatologia apertura`, foto 3/2, titolo display-m sotto), a destra **Gomito e mano · Anca e ginocchio** in colonna (`riga`: foto 5/4 da 15rem, divise da un filo), allineate alla spalla con una sottogriglia a due righe: gomito parte con la foto, il filo cade sul bordo basso della foto, anca parte con il titolo «La spalla.» (solo con esattamente due aree; altrimenti la colonna si distribuisce da sola); sotto, a tutta larghezza, **Traumatologia sportiva in una fascia bassa a parte** (`SchedaPatologia fascia`: fondo azzurro chiaro, foto 16/9 a sinistra, titolo, lead, crediti e «Scopri» a destra; si riconosce da `area: sport`), poi i sintomi. Mauro (27/09): lo sport va «concettualmente separato perché la spalla fa anche parte della traumatologia sportiva». La riga «Inoltre» non c’è più, né in home né nell’hub (vedi 25). **Come si opera** (`SchedaMetodo`, home e hub): sotto la descrizione tre icone con nome e nota (`IconaTecnica`: artroscopia, chirurgia aperta, protesi; testi in `cosaCuro.tecniche`). **Foto a colori** (Unsplash, crediti in `public/images/patologie/ATTRIBUZIONI.txt`), luce morbida e fondi chiari; il bianco e nero resta solo sul ritratto di Chi sono.
20. *(Superato: la home ora è come in 19b; nell'hub la spalla è `ampia` e le altre tre aree sono `colonna`, vedi 25. Resta valido che «Come si opera» è `area: metodo`.)* **Cosa curo (home e hub) = tre colonne** (`SchedaPatologia colonna`): Spalla · Gomito e mano · Traumatologia sportiva, lastra 4/5, indice 01–03, lead intero, città, «Scopri». Il disegno **fluttua** nella lastra allo scroll (`.fluttua`, velocità diverse per colonna). Su mobile scorrono in orizzontale (`.binario`). **«Come si opera» è `area: metodo`, non una patologia**: sta in una fascia sua (`SchedaMetodo`) tra Cosa curo e Dove, con eyebrow «Il metodo».
21. **Percorso (home)**: sticky a sinistra l’anno grande + la lastra del lavoro (`home.lavoro`: foto o video muto in loop, `public/videos/`), a destra le tappe che si accendono a metà schermo. Sotto 1024px scorre normale.
22. **Approfondimenti in home = striscia guidata dallo scroll** (`Striscia`, `.striscia`; la `Rotaia` con frecce è stata tolta il 21/09 sera, Mauro: «controlli scomodi»). Su desktop (≥64rem, browser con scroll-driven animations, no `prefers-reduced-motion`) la sezione **si appunta** e le sette schede scorrono in orizzontale mentre la pagina scende: solo CSS, `view-timeline` sulla sezione, `animation-range: contain`, `translateX(-100% + 100cqw)` sul binario, altezza della sezione = un viewport + la corsa (rapporto scroll/scorrimento ≈ 1:1). Su telefono è una **colonna** con le prime quattro; senza supporto (Firefox) griglia a tre. Bottone **«Vedi tutto in griglia»** → hub, che resta griglia a tre colonne con i tab (Mauro: «io Approfondimenti lo vedo sempre così»).
23. **Trama** a punti al 7% sulle fasce osso; frecce dei bottoni che scorrono di 4px all’hover; titoli con reveal a maschera.
24. **Chi sono**: ritratto **a tutta altezza del testo** (colonna 23rem, `h-full`, min 28rem), fatti allineati al bordo basso della foto. Ritratto **in bianco e nero** (mezzo busto in posa, fondo neutro): a Mauro «fa impazzire» insieme allo stile editoriale, è la direzione anche per lo shooting vero. **Come valuto** = titolo forte + foto di una visita (dal 27/09 `visita-spalla.jpg`, foto vera di archivio Unsplash al posto della bozza generata; resta da sostituire con lo shooting) + **tre passi della visita** numerati (`profilo.comeValutoPassi`, campo Keystatic), chiusi tra due fili; al passaggio del mouse un fondo chiaro attraversa la voce e numero e testo scivolano di poco. I numeri 01–03 sono in petrolio (27/09, prima rame).
25. **Cosa curo (hub)**: spalla grande (`ampia`) con i suoi capitoli, poi **Gomito e mano · Traumatologia sportiva · Anca e ginocchio alla pari** in tre colonne (`SchedaPatologia colonna`, lastra 5/4; sottogriglia, così crediti e capitoli partono dalla stessa riga), i capitoli di ciascuna sotto la scheda. Il 27/09 Mauro: «queste 3 sono tutte allo stesso livello». Tolti «Inoltre», `SchedaSecondaria` e la chiave `cosaCuro.secondarie`; il flag Keystatic `secondaria` ora mette solo l'area in coda; **Dove (hub)**: `SchedaSede` riga compatta, quattro sedi in 2×2 con etichette Visite/Chirurgia (vedi 10), tutto in una schermata; **Contatti**: sedi come lista compatta (`ModuloSede compatto`), non 2×2 con foto grandi.
26. **La sezione si chiama Approfondimenti, punto.** Mauro (21/09): «non voglio che si chiami quaderno da nessuna parte». Rinominato nel codice, nel CMS, nelle cartelle. Non reintrodurre il nome nemmeno in un commento.
27. **Pagina patologia = «la pagina che i pazienti leggono davvero»** (Mauro). Sommario **sticky a sinistra** (`Sommario`, `.sommario`), voci numerate 01… prese dagli H2 del corpo Markdoc più **Dove si tratta**, **Ne ho scritto qui**, **Domande frequenti**, che ora stanno nel flusso dell'articolo con ancora (`#dove`, `#pubblicazioni`, `#faq`, classe `.ancora`), non più in una colonna destra di scatoline. La voce **si accende** in petrolio e si sposta di mezzo rem quando il suo titolo passa a un terzo dello schermo (scroll listener puro, niente rAF: non serve e nel webview di Cursor non gira). Sotto 1024px il sommario sta in testa all'articolo, senza sticky. Le voci del sommario **le decide il contenuto**: se Michele struttura un corpo in Sintomi / Diagnosi / Cure / Chirurgia / Recupero, il sommario lo segue da solo.
28. **Recensioni = citazioni tipografiche in misura da lettura** (`FasciaRecensioni` su `Striscia`, `.recensione`). Prima versione (una alla volta al 78% del contenitore, `.citazione` grande) bocciata da Mauro: «mega recensioni giganti». Ora sei schede da **24rem**, testo **1.2rem/1.55** (`.recensione-testo`), virgolette **piccole** in petrolio chiaro (`.virgolette`, 4.5rem) come segno, **eyebrow con piattaforma e stelle** (`Stelle`), nome sotto. **Effetto tipografico**: il testo è spezzato in parole (`Parole`, `.parola`) che salgono e appaiono una dopo l'altra (26ms l'una) quando la scheda entra in vista (`Reveal solo`: mette solo `is-in`, senza fade proprio). In desktop scorrono con lo scroll della pagina come gli Approfondimenti (vedi 22); in telefono colonna. Campo Keystatic `recensioni.stelle` (1–5, default 5): **le 9 recensioni sono a 5 senza verificare**: controllare sulle schede Google/Doctolib/MioDottore prima del go-live.
29. **«Lettura» dei paper: fatta** (`pubblicazioni.testoIntegrale` + `pubblicazioni.licenza` in Keystatic; sezione `#lettura` in `approfondimenti/pubblicazioni/[slug]`). Serif **Source Serif 4** (OFL, variabile, `src/app/fonts/SourceSerif4-*.woff2`, caricato con `next/font/local` **solo su quella pagina**, `--font-lettura`), colonna 38rem, 1.125rem/1.65, `hyphens: auto`, numerali old-style; titoli di sezione in **maiuscoletto sans** petrolio con filetto sopra (`.lettura h2`), sottotitoli in corsivo (`h3`), **capolettera** solo sull'abstract, citazioni in apice (`{% sup %}`, tag Markdoc) dove la rivista le aveva (Dove, SAGE), bibliografia numerata piccola con numeri a margine, riga di attribuzione in coda (`licenza` + DOI). A sinistra il **sommario sticky** (`Sommario`, stesso della pagina patologia) con «In breve» + gli H2 del testo (+ scorre da sé se sono venti), tag e pagine correlate sotto. Per i 2 paper con copyright dell'editore la pagina mostra **abstract + licenza + nota** «il testo integrale è sulla rivista». I testi sono stati estratti dai PDF con PyMuPDF (ordine a colonne, titoli dal font, sillabazioni ricomposte) e ripuliti con regole + ritocchi per paper; **figure e tabelle non ci sono** (lo dice la nota sotto l'eyebrow), la bibliografia del paper sul bicipite è stata omessa perché estratta a pezzi. Da rileggere una volta con calma: qualche riga di tabella o didascalia potrebbe essere sfuggita.

### Header e albero

7. **Header desktop = una riga:** nome a sinistra, voci al centro, lingua + Scrivi a destra. Sticky, crema, bordo basso. Il **ruolo sotto il nome è nascosto da `lg` in su**: collideva con il menu. In tablet/mobile il ruolo può restare; hamburger sotto `lg`.
8. **Menu:** Chi sono · Cosa curo · Dove · Approfondimenti · **Pubblicazioni** · Contatti. Non si toglie Pubblicazioni.

### Pagine

9. **Chi sono — apertura.** Ritratto a sinistra, testo a destra. Dal 21/09 il ritratto **prende tutta l’altezza del testo** (vedi 24), non più 4:5 fisso «allineato in alto»: Mauro lo voleva «alto almeno fino alla fine del testo». Sotto il nome sta il titolo professionale (corpo, non maiuscoletto sotto la foto). Poi l’apertura, poi la riga dei fatti (albo, incarico, lingue) in basso. **Niente** monogramma MN, **niente** colophon dei fellowship (è già In evidenza), **niente** didascalia sotto il ritratto.
10. **Dove (hub).** Le quattro sedi una volta sola, griglia 2×2 (27/09; prima due colonne Dove visito | Dove opero, che ripetevano Fucecchio e Pisa). In ogni scheda, sotto il nome, le etichette **Visite** e/o **Chirurgia**.
11. **Scheda sede.** A destra (sticky in desktop) iframe **Google Maps** (`maps.google.com/...&output=embed`). Query = `nome + indirizzo` (Google piazza il posto; le coordinate in YAML restano per JSON-LD). Info in **griglia iconografica** 2×2: prenota, come arrivare, accessibilità, parcheggio (si spezza il testo se c’è «parchegg-»). Bottone «Apri in Google Maps».
12. **Barre CV** (Formazione e percorso): tre colonne, ogni voce è `grid` **binario + testo**. I puntini stanno nella colonna del filo, **non sopra i titoli**. Non tornare al posizionamento assoluto.

### Pubblicazioni

13. Rosa «tra le principali»: 14 voci, fede in [`../fonti/pdf/PUBBLICAZIONI.md`](../fonti/pdf/PUBBLICAZIONI.md).
14. **PDF originali solo se open access.** 7 file in `site/public/paper/` (+ copia in `fonti/pdf/paper/`). Campo Keystatic `pdf`. Bottone **PDF**.
15. **Paywall (7):** niente file hostato. Bottone **Articolo** → DOI (`hrefArticolo`). Li deve mandare lui (accepted manuscript / copia autore) se li vuole in sito: 3D Minerva, scafoide Minerva, gomito AOTS, lussazione bloccata, Gartland/Injury, claims PTH, head-split JBJS.
15b. **Sottotitolo della pagina Pubblicazioni** (27/09, `approfondimenti.pubblicazioniLead`, fa anche da meta description): «Le pubblicazioni scientifiche del Dott. Michele Novi su riviste con revisione tra pari. Per ogni lavoro, una sintesi in italiano e il collegamento all'articolo originale.» Tolta la frase «I paper restano in inglese…» (chiave `soloInglese` eliminata). Mauro: il testo di prima «non è adatto al sito finale».

## Cosa è ancora aperto (design)

- ~~Font con più carattere~~ chiuso: General Sans (21/09).
- Famiglia illustrazioni. Nella rotaia i paper sulla spalla mostrano tutti lo stesso disegno (scelto dal tag): se serve varietà, si assegna un’`immagine` ai paper principali da Keystatic, non un trucco nel codice.
- Shooting: ritratto (**in bianco e nero, mezzo busto in posa**, è la direzione) e foto delle sedi e del lavoro (`home.lavoro`). Oggi placeholder generati; nomi file e alt già pronti.
- Scelta C vs D del 16/09: **superata come fork**; l’hero è già foto full-bleed, le fasce sono piatte + disegni-tappabuchi.

### «Lettura» dei paper: fatta il 21/09 sera (vedi 29)

Copyright letto dentro ogni PDF, e rispettato così:

| Paper | Rivista | Copyright | Sul sito |
|---|---|---|---|
| Remplissage Hill-Sachs 2022 | Osteology (MDPI) | © autori, CC BY | testo integrale + bibliografia |
| Cuffia irreparabile 2018 | Orthopedic Research and Reviews (Dove) | © Novi et al., CC BY-NC | testo integrale + bibliografia |
| Frattura periprotesica omero 2021 | Geriatric Orthop. Surg. & Rehab. (SAGE) | © autori, CC BY-NC | testo integrale + bibliografia |
| Tecnologia protesi spalla 2019 | J. Orthop. Traumatol. (Springer OA) | © autori, CC BY | testo integrale + bibliografia |
| Bicipite distale 2020 | Acta Biomedica (Mattioli) | OA, CC BY-NC-ND | testo integrale **tal quale**, senza bibliografia |
| Chirurgia assistita protesi inversa 2021 | Indian J. Orthop. | © Indian Orthopaedics Association | **solo abstract** + link |
| Fratture periprotesiche spalla 2018 | Lo Scalpello 2018 (Springer) | © SIOT | **solo abstract** + link |

Il campo `abstract` è ora compilato per tutti e sette (prima era vuoto). Per aggiungere la Lettura a un paper futuro: markdown con `## Abstract`, `## Introduction`… e `1. …` per la bibliografia nel campo `testoIntegrale`, riga `licenza`; il sommario e l'impaginato vengono da soli.

### Idee proposte il 21/09, non decise

(Sommario in patologia, recensioni tipografiche e Lettura dei paper: **fatte**, vedi 27, 28, 29.)

- Pagina sede come luogo: foto grande a vivo, orari e come arrivare come «scheda di viaggio», mappa monocroma nei colori del sito al posto dell’embed Google colorato.
- Cifre animate anche in Chi sono (stesso `Contatore`, misura `cifra-m`).
- Transizioni di pagina con la View Transitions API (il titolo della scheda «vola» al titolo della pagina), solo CSS.
- Piè di pagina con la firma: nome in display-l a tutta larghezza come chiusura editoriale.

### Idee per i prossimi sviluppi (segnate il 26/11)

- **Prenotazione online con calendario**: possibile espansione del sito. Oggi si prenota solo per telefono o dal modulo; l'idea è un calendario con le disponibilità per sede. Da progettare con Michele e la segreteria (chi gestisce l'agenda, quale strumento). Era già in «Fuori v1».
- **Approfondimenti**: oggi c'è un solo articolo. La sezione va studiata (temi, cadenza, chi scrive) prima di spingerla; finché è vuota conviene non darle spazio in home.
- **Home più corta**: proposta fatta a Mauro il 26/11, non decisa. Percorso formativo in una fascia compatta al posto della sequenza sticky, recensioni in griglia al posto della striscia orizzontale, Approfondimenti in home solo da tre articoli in su, «Dove opero» su una riga.
- **Foto hero per telefono**: versione più leggera dedicata, dopo la foto nuova.

### Da far vedere a Michele (26/11)

- Le **sintesi «in breve»** delle 15 pubblicazioni aggiunte: riscritte restando dentro l'abstract, ma non le ha ancora lette.
- **Quali 26 documenti conta Scopus**: l'anteprima pubblica conferma 26 documenti, 310 citazioni, h-index 11, ma ne elenca solo due. L'archivio del sito ne ha 29; la nota in pagina ora dice le due cose separatamente. Se serve la corrispondenza esatta, Michele può esportare l'elenco da Scopus.
- **Simone Nicoletti** compare come coautore in tre schede (machine learning 2025, tenotomia 2024, remplissage 2022). È l'elenco autori della rivista, non una citazione nostra; la regola «non nominarlo» va confermata o precisata per questo caso.
- Lasciate fuori per scelta dell'agente: l'abstract di una pagina su JSE 2022 (`10.1016/j.jse.2022.01.015`) e una voce del 2015 sulla colonna.
- Testi integrali con licenza **NC / NC-SA** (zona grigia per un sito professionale): Mauro ha deciso di lasciarli così per ora.

## Deploy e repo

- **Vercel**: `michele-novi-sito`, team ATSTUDIO, root `site`, Node 24. <https://michele-novi-sito.vercel.app>. Env: `KEYSTATIC_STORAGE=github`, owner/repo `maurotoncelli/Michele_Novi`, `KEYSTATIC_PATH_PREFIX=site`. Da aggiungere: chiavi GitHub App, `KEYSTATIC_SECRET`, `RESEND_API_KEY`, `NEXT_PUBLIC_GA_ID`.
- **Git**: un repo alla radice (bibbia + fonti + site). GitHub `maurotoncelli/Michele_Novi`, **privato**. Vercel builda solo `site/`.
- **robots.txt**: `Disallow: /` finché `settings.dominio` è vuoto. Appena c’è il dominio, Keystatic → settings → Dominio.
- **Dominio**: lo compra il cliente. Poi Vercel Domains + DNS.
- Tutto il lavoro del 21/09 è **committato** su `versione-miaobau` (ultimo: `5fdf69a`), non pushato: il push e il fast-forward di `main` li decide Mauro.
- **27/09:** ramo di lavoro **`home-hero-wide`**; il lavoro del giorno è in un commit su quel ramo, `main` portato avanti con fast-forward (`git push origin HEAD:main`) e pubblicato da Vercel in produzione su <https://michele-novi-sito.vercel.app>. Nel commit anche le immagini di cinque paper (`pubblicazioni/*.yaml` + `public/images/approfondimenti/*.jpg`, crediti in `ATTRIBUZIONI.txt`), che erano nell'albero da prima e il sito locale già usava. **Lasciati fuori di proposito:** `public/bozze.html` e `public/images/bozze/` (pagina interna di confronto delle bozze generate del dottore in sala: pubblicata sarebbe raggiungibile). Tipi, lint e `next build` puliti prima del commit.
- **Browser di sviluppo:** aprendo `/it/dove` il browser integrato di Cursor finiva su `/en/it/dove` (404). Il proxy è corretto e il server risponde bene: è un vecchio redirect 308 rimasto in cache nel browser. Se capita, svuotare la cache o aggiungere `?v=1`.

## Cosa è successo

| Data | Cosa |
|------|------|
| 28/08/2026 | Primo contatto. Brief: chiarezza, SEO, vetrina, IT+EN. |
| 31/08 | Preventivo 1.500 € confermato. |
| 4/09 | Prima bibbia. |
| ~inizio/09 | Demo HTML magnetica. **Archiviata.** |
| set 2026 | Incontro San Verano. Sedi, perimetro, P. IVA. |
| 16/09 | CV 2026. Stack + v1 in `site/`. Repo + Vercel. Mauro: troppo statico, serif no → Geist, hero full-bleed. |
| 16/09 sera | Menu **Approfondimenti**. |
| 17/09 | **Pubblicazioni** in menu. 14 paper da Drive; 7 PDF OA. Recensioni in Keystatic. Restyling Aesop/Odyssée: header a una riga, lastre piatte, petrolio `#1E6AA8`, Dove a due colonne, Maps + icone in sede, barre CV sistemate. **Trattini e cucitura via** (effetto quaderno). |
| 21/09 mattina | Piano «upgrade awwwards» e prima passata (ramo `passata-visiva-schede`, poi in `main`): copy dei titoli come affermazioni, tre tipi di fascia, banda scura, hero a due colonne, Chi sono ristrutturata, placeholder generati. Correzioni di Mauro: hero rotta nel suo browser → CSS esplicito; Cabinet Grotesk «troppo femminile» → General Sans; pesi 600 «troppo pesanti» → 500 + `.citazione`; Cosa curo e Dove «più informazioni a colpo d’occhio» → righe dense; banda «non nera» → `#0f3a5a`; sedi in Contatti e ritratto in Chi sono «troppo grandi» → compatti. |
| 21/09 notte | Mauro: «mega recensioni giganti», «controlli a scorrimento scomodi: automatici su desktop scrollando, verticali su smartphone», «non vedo l'articolo incorporato». Fatto: `Striscia` scroll-driven al posto di `Rotaia` (recensioni e approfondimenti), recensioni a 24rem con parole che si compongono, **Lettura dei paper** con Source Serif 4, `testoIntegrale`/`licenza` in Keystatic, sommario sticky anche lì. |
| 21/09 sera | Mauro: «sì» a testi integrali (**poi**), sommario sticky in patologia, recensioni tipografiche. Fatti gli ultimi due: `Sommario` con voce che si accende e Dove/Ne ho scritto/FAQ nel flusso; `FasciaRecensioni` in rotaia intera con virgolette in petrolio chiaro, piattaforma e stelle in eyebrow; campo `stelle` in Keystatic. |
| 21/09 pomeriggio | Ramo **`versione-miaobau`** («nuovo ramo principale»). Da skyclinics.al senza librerie: hero che si posa, cifre che si contano, Percorso sticky con lastra del lavoro, trama, frecce. Poi: cifre `cifra-m`; **Come si opera fuori da Cosa curo** (fascia «Il metodo»); Cosa curo a **tre colonne che fluttuano**; Chi sono con **ritratto b/n a tutta altezza** (Mauro: «mi fa impazzire»); **Come valuto** con lastra e tre passi; Approfondimenti in **rotaia** + «Vedi tutto in griglia»; **«quaderno» rinominato ovunque** in `approfondimenti`. Proposta «Lettura» dei paper con verifica copyright: in attesa. |

| 27/09 | Mauro sulla home: riga dei fatti «solo transazionale» → bassa, cifra e didascalia sulla stessa riga (`.cifra-s`). «Togli il bianco e nero»: non era un filtro, i file erano b/n (bozze generate e uno Unsplash b/n); cercate **quattro foto a colori** su Unsplash, stesso stile (luce morbida, fondi chiari, pelle calda), Come si opera nella sua versione a colori. **Cosa curo su fondo blu**, poi «troppo lunga» → **in una schermata**: spalla grande a sinistra, gomito · sport · anca e ginocchio **alla pari** a destra; infine «ho cambiato idea» → **fondo bianco, segni blu** (`.fascia-bianca`). Nell'hub le tre aree alla pari in tre colonne, «Inoltre» eliminato. Secondo giro, dopo il deploy di `886e30c`: in home anca e ginocchio al posto dello sport accanto alla spalla, **sport in una fascia a parte** sotto; colonna di destra allineata alla spalla con sottogriglia e miniature più grandi; numeri di Come valuto in petrolio. Committato e pubblicato anche questo. **Icone delle tecniche** in Come si opera (`IconaTecnica`, disegnate a mano in SVG). **Dove**: niente più due colonne con sedi ripetute, quattro sedi con etichette Visite/Chirurgia. **Chi sono**: foto generata della visita → foto vera Unsplash; passi di Come valuto con animazione al passaggio del mouse. **Pubblicazioni**: sottotitolo riscritto. |
| 03/11 | Presentazione `MODIFICHE SITO MN.pptx` mandata da Michele (12 slide + nuova foto in sala col camice sterile). Implementate tutte le modifiche: Hero con `Dott. Michele Novi` piccolo sopra e `Chirurgia della Spalla. Arto Superiore. Protesica` grande + nuovo copy; rimossa `FasciaFatti`; rinominati menu/hub in **Percorsi di cura** e sezione 01 in **Patologie trattate**; rimosse le caption pubblicazioni/città sotto le card; eyebrow sintomi **Per il paziente** + sintomo ginocchio; **Attività chirurgica** (ex Come si opera) con 4 icone senza sottotitolo (aggiunta `Ecografia interventistica`) e foto col camice sterile compressa a 103.7 KB; separazione **Dove visito** (mappa Toscana SVG + 3 pin + loghi San Rossore / San Verano + nuova sede **Studi Medici San Pietro, Piazza Toscanini 3, Fucecchio**) e **Dove opero** (foto reali di San Rossore, CESAT e Villa Donatello); **Percorso formativo** con date grandi alternate destra/sinistra. |

## Cosa fare adesso (ordine)

**Dati (bloccano il go-live, non il design)**

1. Far **ricontrollare il cellulare** (348 4332733 detto vs 348 4331733 online). Poi `settings.telefono` / `whatsapp`.
2. Dominio (cliente) → `settings.dominio` (sblocca anche `robots.txt`). ~~Orari segreteria~~: non si pubblicano (26/11).
3. 7 PDF paywall da Michele, se li vuole sul sito.
4. URL delle 4 schede Google. Shooting: scheda per il fotografo in [`fonti/appunti/2026-09-23_scheda-shooting.md`](../fonti/appunti/2026-09-23_scheda-shooting.md) (luci, focali, quattro schemi). Riferimento pose in sala: **grigoriak.doctor**, annotato in [06_design.md](06_design.md#riferimenti-visivi-in-ordine-di-arrivo). La foto stock in **Come si opera** (`public/images/patologie/come-si-opera-sala.jpg`) si sostituisce con lo shooting.
5. Far validare le bozze `site/content/patologie/*`.
6. **Far validare a Michele i testi in prima persona scritti il 21/09** (sono in Keystatic/messages, non nel codice): titoli-affermazione delle fasce home (`home.*Titolo`), i tre **passi della visita** (`profilo.comeValutoPassi`), la riga del **metodo** (`cosaCuro.metodoLead`: «Prima di dire come si opera, si decide se operare…»), la chiusura di Cosa curo, le tappe del Percorso.
6b. **Testi nuovi del 27/09 da far validare:** il sottotitolo di Pubblicazioni (`approfondimenti.pubblicazioniLead`), le note sotto le icone delle tecniche (`cosaCuro.tecniche`: «Accessi di pochi millimetri», «Fratture, innesti, transfer», «Anatomica o inversa», prese dai capitoli di Come si opera), il titolo `home.cosaCuroRestoTitolo` («Gomito e mano, sport, anca e ginocchio.», oggi visibile solo nell'hub).
6c. **Foto di archivio da sostituire con lo shooting:** le quattro di Cosa curo e `visita-spalla.jpg` in Chi sono (crediti nei rispettivi `ATTRIBUZIONI.txt`). Le vecchie bozze b/n restano in cartella, non usate.

**Decisioni di Mauro in sospeso**

7. Fast-forward di `main` su `versione-miaobau`.
8. Lettura dei paper: fatta con **Source Serif 4** (Newsreader non provato); se Michele preferisce un altro serif si cambia un file di font e una variabile. Rileggere i cinque testi una volta con calma.
9. Quale delle idee del 21/09 fare per prima (sede come luogo, transizioni, cifre in Chi sono, firma nel piè di pagina).
9b. **Verificare le stelle** delle 9 recensioni sulle piattaforme (oggi tutte a 5 per default).
9c. **Lead della pagina Approfondimenti** (`approfondimenti.lead`: «Due binari: le pubblicazioni scientifiche, impaginate da paper, e le note dal lavoro…»): stesso tono da bozza del vecchio sottotitolo di Pubblicazioni. Proposto di riscriverlo il 27/09, non ancora deciso.

**Design (non bloccante, non mescolare)**

10. Nuova mano di disegni; sostituire l’atlas. Foto/video vero del lavoro al posto di `lavoro-placeholder.jpg`.
11. Telefono: quando arriva, appare in display nella chiusura di Contatti (già predisposto).

Il codice è pronto ma i campi vuoti restano vuoti. Non inventare telefono, orari o civici «tanto poi si cambia».

## Vincoli che non si riaprono

Elenco pieno: [DECISIONI.md](DECISIONI.md). I quattro che evitano errori:

1. **Multipagina**, non one-page.
2. **Quattro sedi**, stop. CESAT, San Rossore, San Verano (solo visite), Villa Donatello (solo chirurgia).
3. Stack: Next.js + Tailwind + TypeScript + Keystatic + Vercel + i18n `/it` `/en`.
4. Form: nome + recapito + consenso. **Mai** dati clinici. Prezzi **non** online.

## Cosa non fare

- Non copiare `_archivio/demo-sito-2026-09/`.
- Non rimettere trattini sotto i titoli, filo a tutta riga, cucitura a onda, monogramma MN, ruolo in header desktop.
- Non hostare PDF di riviste a pagamento. Non riprodurre il testo integrale dei paper con copyright dell’editore (Indian J. Orthop. 2021, Lo Scalpello 2018): solo abstract.
- Non chiamare la sezione «quaderno», da nessuna parte.
- Non aggiungere librerie di animazione (GSAP, Lenis, Framer, WebGL): il movimento è CSS scroll-driven + componenti client piccoli, sempre dietro `prefers-reduced-motion`.
- Non usare classi Tailwind arbitrarie per griglie critiche (hero): CSS esplicito in `globals.css`.
- Non inventare sedi. Non nominare Nicoletti. Non ostentare che San Verano è suo.
- Non pubblicare Alonso senza consenso. Non fondere quattro indirizzi in una scheda Google.
- Non committare `.env`, token, password. Non committare se non lo chiede Mauro.

## Chi è

- **Dott. Michele Novi**, nato 27/10/1987. Albo Pisa n. 5749.
- Dirigente medico, **SOC Ortopedia Protesica**, San Pietro Igneo / CESAT, Fucecchio, dal 2021. Fellowship 2025 a **Harvard / MGH** (Elhassan). Focus spalla e arto superiore; anche sport, artroscopia, protesi; anca/ginocchio in ospedale.
- Segreteria. Studio pieno: il sito **allinea**, non “riempie l’agenda”.
- Introdotto da Lorenzo Querci. Ha visto il sito di Mauro: troppo complicato.

Contatti di lavoro: [03_sedi_e_contatti.md](03_sedi_e_contatti.md).

## Prompt minimo per una chat nuova

```
Leggi bibbia/HANDOFF.md e bibbia/DECISIONI.md, poi site/README.md
e fonti/appunti/2026-09-21_upgrade-visivo.md.
Workspace: /Volumes/Siti web/Michele Novi/Hero 1. Il sito è in site/ (Next.js + Keystatic).
Controlla il ramo con git status -sb in Hero 1. Non usare Hero 2 senza richiesta.
Non usare _archivio/demo-sito-2026-09.
Non rimettere trattini sotto i titoli né la cucitura. Niente librerie di animazione.
La sezione si chiama Approfondimenti, mai «quaderno».
Testi e dati stanno in site/content e site/src/i18n/messages: niente hardcoded nelle pagine.
Compito: …
```
