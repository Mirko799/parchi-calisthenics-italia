# ParchiCalisthenics Italia

Con Node 24, eseguire `npm ci`, poi `npm run dev`. Per la versione statica eseguire `npm run build` e `npm run preview`. Pubblicare la cartella dist.

## Prima della pubblicazione

- Impostare SITE_URL nell'ambiente del comando di build per il dominio canonico e la sitemap. Il dominio .example è provvisorio.
- Impostare PUBLIC_REPORT_EMAIL nel file .env o nell'ambiente di build. Il modulo prepara una bozza nel client di posta del visitatore. Senza indirizzo lascia il destinatario vuoto.
- Verificare le schede dimostrative in src/data/parks.json, aggiornare last_verified da null a una data ISO e adeguare l'avviso nel footer. Usare slug univoci e aggiornare le etichette in src/lib.ts per nuove dotazioni.
- La guida in public/programma.pdf è scaricabile gratuitamente. AdSlot mostra un segnaposto solo in sviluppo. Per attivare annunci integrare il fornitore e gestire il consenso.
- Leaflet usa le tile standard OpenStreetMap. Rispettare https://operations.osmfoundation.org/policies/tiles/ e valutare un fornitore adatto al traffico prima di aumentare il volume. La base locale di emergenza usa Natural Earth (world-atlas 50m, pubblico dominio) e mostra solo la geografia generale.
