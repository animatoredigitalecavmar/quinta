
# Guida tascabile "I.I.S. Cavalieri Marignoni" — PWA
Pronto per essere pubblicato come **web app installabile su Android**.

## Come usare
1. Pubblica il contenuto di questa cartella su un hosting **HTTPS** (GitHub Pages, Netlify, Vercel, server della scuola).
2. Apri l'URL sullo smartphone Android (Chrome o Edge).
3. Tocca **Aggiungi a schermata Home** quando compare il banner **Installa**. Se non compare, apri il menu ⋮ e scegli **Installa app**.

## Come personalizzare contenuti
- **Immagine Home**: dal pulsante **Impostazioni** carica la foto della scuola.
- **Icona dell'app**: carica l'immagine; verranno generate automaticamente le versioni 192×192 e 512×512, aggiornando il manifest in modo che l'icona venga usata all'installazione.
- **Audio delle sezioni**: per ciascuna sezione seleziona un file audio (MP3, M4A, OGG…). Al tocco della sezione si apre il player.

Tutti i file scelti vengono salvati **in locale** (IndexedDB) e funzionano **offline**. Puoi **Esportare**/ **Importare** i contenuti come JSON per spostarli su altri dispositivi.

## Struttura
- `index.html` — interfaccia, logica e gestione contenuti (senza build).
- `manifest.webmanifest` — manifest PWA di fallback (viene sovrascritto a runtime in base all'icona scelta).
- `service-worker.js` — cache dell'app shell per uso offline.
- `assets/placeholder-*` — segnaposto da sostituire se vuoi file predefiniti nel repo.

## Note importanti
- Il service worker richiede **HTTPS** o `localhost` per funzionare.
- Su iOS l'installazione è supportata ma il banner può non comparire: usa **Condividi → Aggiungi alla schermata Home**.
- Cambiare icona dopo l'installazione potrebbe richiedere una **reinstallazione** per vedere l'aggiornamento.
