# Portfolio — Alberto Scalia

Sito portfolio e curriculum vitae di **Alberto Scalia** (Visual Designer), realizzato con React, Vite, React Router e Tailwind CSS[cite: 1, 5, 6, 9].

## Pagine e funzionalità
- **Home (`Home.jsx`)**: sequenza editoriale (print, packaging, screen) con parallax hero, presentazione dello studio, progetti selezionati, manifesto, statistiche, marquee clienti e hook opzionale `prepareStaticPage` per SSR/build statica.
- **Archivio e progetti (`Work`)**: elenco e dettaglio dei progetti sulla rotta `/projects/`.
- **Bio / CV (`Bio.jsx`)**: profilo, competenze e strumenti, esperienze e formazione con sezioni espandibili/collassabili (`details`), gestione della stampa (`beforeprint`/`afterprint`) e download del CV in PDF.
- **Contatti (`Contact.jsx`)**: form con validazione, campo honeypot, supporto a EmailJS, apertura client `mailto:` o bozza copiabile negli appunti, più canali diretti e social.
- **Legale (`Legal.jsx`)**: informativa su utilizzo del sito (inclusa preferenza "Reduce motion" in `localStorage`), privacy, crediti e licenze (`Inter`, `Phosphor icons`, software).
- **404 (`NotFound.jsx`)**: pagina di fallback con link alla home e all'archivio progetti[cite: 1, 2, 3, 4, 5, 10].

## Routing e rendering
- L'app è montata in `main.jsx` con `BrowserRouter` e supporto a `hydrateRoot` per pagine pre-renderizzate o `createRoot` per rendering client-side.
- È presente un redirect automatico dai vecchi URL con hash (`#/`) o query legacy.
- `App.jsx` gestisce la navigazione, il titolo di pagina (`usePageTitle`), l'error boundary (`Boundary`), la transizione e il ripristino dello scroll/focus[cite: 9, 10].

## Design system e stili
- **Palette** (`tailwind.config.js` e `index.css`): `ink` (`#000000`), `paper` (`#F5F5F5`), `accent` (`#F54B32`), `soft` (`#E9E9E9`).
- **Tipografia**: `Inter` (variabile `/generated/inter-latin.woff2` con fallback `Inter Fallback`) e font monospace di sistema per i metadati.
- **Architettura CSS**: foglio di stile organizzato in `@layer` (`reset-site`, `theme-site`, `foundation`, `layout`, `controls`, `home`, `portfolio`, `profile`, `footer`, `interactions`, `adaptive`, `tools-site`, `accessibility`, `paper`), con temi light/dark/accent e container queries.
- **Accessibilità e stampa**: supporto a `prefers-reduced-motion` e classe `.no-motion`, `prefers-contrast: more`, `forced-colors: active`, skip link, focus visibile e regole `@media print` dedicate al CV[cite: 7, 8].

## Struttura del repository
- `src/` — codice sorgente (`pages`, `components`, `hooks`, `utils`, `data`, `js`, `index.css`, `main.jsx`, `App.jsx`)
- `public/` — asset statici
- `scripts/` — script di supporto e build
- `reference/` — materiali di riferimento
- `tests/` — test del progetto
- `docs/` — documentazione
- `dist/` — output di build
- `vite.config.js`, `tailwind.config.js`, `postcss.config.js`, `index.html`, `package.json`

## Sviluppo
```bash
npm install
npm run dev
