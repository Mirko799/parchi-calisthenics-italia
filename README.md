# ParchiCalisthenics Italia

Con Node 24, eseguire `npm ci`, poi `npm run dev`. Per la versione statica eseguire `npm run build` e `npm run preview`. Pubblicare la cartella dist.

## Prima della pubblicazione

- Il dominio predefinito per sitemap, canonical e Schema.org è https://parchicalisthenicsitalia.com. Se impostata, la variabile di build `SITE_URL` ha la precedenza.
- Il modulo apre una bozza indirizzata a mirkomma79@gmail.com. Il visitatore completa l’invio nella sua app di posta. Per cambiare il destinatario pubblico, impostare `PUBLIC_REPORT_EMAIL` prima della build.
- Verificare le schede dimostrative in src/data/parks.json, aggiornare last_verified da null a una data ISO e adeguare l'avviso nel footer. Usare slug univoci e aggiornare le etichette in src/lib.ts per nuove dotazioni.
- La guida in public/programma.pdf è scaricabile gratuitamente. AdSlot mostra un segnaposto solo in sviluppo. Per attivare annunci integrare il fornitore e gestire il consenso.
- Leaflet usa le tile standard OpenStreetMap. Rispettare https://operations.osmfoundation.org/policies/tiles/ e valutare un fornitore adatto al traffico prima di aumentare il volume. La base locale di emergenza usa Natural Earth (world-atlas 50m, pubblico dominio) e mostra solo la geografia generale.
