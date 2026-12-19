# Alberto Scalia · Portfolio

## Avvio sul Mac

Estrai la cartella portfolio separatamente dal vecchio progetto. Apri il Terminale in quella che contiene package.json. Collaudo eseguito con Node 24 e npm.

```sh
npm ci --include=dev
npm run dev
```

Apri l’indirizzo indicato da Vite con il percorso /portfolio/. Per fermare il server premi Ctrl+C. Non copiare node_modules da un altro progetto. La preparazione usa l’immagine social originale e non richiede fontkit.

## Struttura

Base verificata sul repository https://github.com/AlbertoScalia/portfolio al commit 0ca77fd91aad73fe6fffcf17cb007fae39111b5b. La versione qui inclusa è una rielaborazione. I 19 allegati di partenza coincidevano con i file del repository.

- src/components e ui raccolgono componenti e controlli. src/pages raccoglie Home, Bio, Contact, Legal e NotFound. Work gestisce archivio e progetti. src/js/form-handler.js supporta il modulo.
- src/data contiene contenuti, testi alternativi e informativa. public contiene immagini originali, anteprima social e curriculum. Non serve importarli di nuovo.
- scripts prepara i dati e genera le pagine statiche. src/generated.json e public/generated vengono rigenerati. Le configurazioni Tailwind e PostCSS sono in formato .js.
- docs è il sito compilato, inclusi sitemap, 404 e .nojekyll. reference contiene la mappa, il catalogo media e i sorgenti leggibili. Non pubblicare reference in docs.
- Sono esclusi copie temporanee, cartelle vuote, moduli inutilizzati e dist. Il progetto usa React 19 e Vite 7. Le vecchie rotte #/bio e #/contact sono gestite dal client.

## Prima della pubblicazione

Controlla i recapiti e il CV. Il modulo apre una bozza nel programma di posta. L’invio diretto richiede tre parametri pubblici EmailJS e un test con il proprio account. Per cambiare origine, sottocartella o contatti copia .env.example in .env.local e modifica i valori. Non inserire segreti. Per un dominio alla radice usa VITE_BASE_PATH=/.

Completa paragraphs in src/data/privacy.json e imposta reviewed a true solo dopo la verifica. Il controllo npm run release richiede questa conferma. La build ordinaria funziona anche con l’informativa in bozza.

```sh
npm run build
npm test
npm run preview
```

Per le verifiche browser esegui npx playwright install chromium e npm run test:browser. Controlla anche Safari su iPhone, VoiceOver, tastiera, link, gallerie, PDF e contatti. Verifica le prestazioni sul dominio dopo il rilascio.

## GitHub Pages

Mantieni Deploy from a branch, main, /docs. La pagina iniziale prevista è https://albertoscalia.github.io/portfolio/. Prima di aggiornare salva le modifiche locali e crea un branch di backup. Confronta le cartelle, preserva .git e le configurazioni locali. Sostituisci per intero docs con la nuova build mantenendo .nojekyll. Evita di annidare portfolio o docs. Verifica le modifiche prima del commit su main. Nessun comando npm esegue il push.

Ogni build conserva la versione precedente in .pages-backup-<timestamp> fuori dalla cartella pubblica. Per tornare indietro ripristina la cartella salvata come docs oppure annulla il commit di pubblicazione con git revert.
