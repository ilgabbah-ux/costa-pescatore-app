# Costa il Pescatore: pubblicazione su Google Play

Pacchetto: `com.gabbah.costapescatore` · versione 1.5.0 (9) · Android 8 e successivi · target API 36

## File
- `download/CostaPescatore.aab`: da caricare nella Play Console.
- `download/CostaPescatore.apk`: per provarla sul telefono prima di pubblicare (link diretto: https://ilgabbah-ux.github.io/costa-pescatore-app/download/CostaPescatore.apk).
- `store/icona-play-512.png`: icona dello Store (512×512).
- `store/feature_1024x500.png`: immagine in evidenza.
- `store/it_1..8.png` e `store/en_1..8.png` (8 per lingua: menu, schiva, abisso, calamaro, Natale, costumi, medaglie, torneo): screenshot telefono 1080×1920, con didascalie.
- `store/promo_30s.mp4`: video promo verticale di 30 s. Lo Store vuole un link YouTube: caricalo su YouTube (anche non in elenco) e incolla il link.
- Chiave di caricamento `CostaPescatore-upload-key.jks` + password: in Drive "Progetti Claude/Costa il Pescatore". Da conservare.

## Come si aggiorna
L'app all'apertura scarica l'ultima versione del gioco da GitHub Pages (così le novità arrivano subito, senza passare dallo Store). Senza rete usa l'ultima copia scaricata o quella inclusa nell'app. Serve un nuovo AAB solo se cambia la parte Android (es. acquisti).
Rigenerare l'AAB: `android/build.sh` (copia il gioco dentro l'app e firma). Ricordarsi di alzare `versionCode` in `android/app/build.gradle.kts`.

## Passi nella Play Console
1. **Crea app**: nome "Costa il Pescatore", lingua predefinita Italiano, Gioco, Gratuita.
2. **Test chiuso**: carica l'AAB, aggiungi almeno 12 tester (es. l'EDT) per 14 giorni di fila, poi chiedi l'accesso alla produzione.
3. **Prodotti in-app** (Monetizza → Prodotti → Prodotti in-app; si possono creare dopo aver caricato un AAB). ID esatti:
   - `pass_pescatore`: "Pass del Pescatore", 2,99 € (non consumabile: monete ×2 per sempre e costume Capitano Pirata)
   - `perle_100`: "100 Perle", 0,99 €
   - `perle_550`: "550 Perle", 4,99 €
   - `perle_1200`: "1200 Perle", 9,99 €
   Il gioco mostra da solo i prezzi impostati qui.
4. **Informativa privacy**: https://github.com/ilgabbah-ux/costa-pescatore-app/blob/main/PRIVACY.md
5. **Sicurezza dei dati**: dati raccolti e condivisi solo dall'SDK AdMob per i video premio: "ID dispositivo o altri ID" (ID pubblicità) e "Diagnostica / interazioni con l'app", finalità "Pubblicità o marketing" e "Analisi"; dati crittografati in transito; non obbligatori per usare il gioco. Acquisti gestiti da Google Play.
6. **Accesso alle app**: nessun login (Play Games è facoltativo).
7. **Pubblicità**: sì (solo video premio facoltativi, mai obbligatori; col Pass i primi 3 raddoppi al giorno sono senza video).
8. **Classificazione dei contenuti (IARC)**: gioco di pesca, nessuna violenza. Acquisti digitali: sì. Interazione tra utenti: no. Riferimenti ad alcol: lievi e umoristici (battute su birra e aperitivo); rispondi "sì" alla domanda sui riferimenti all'alcol se presente. Ci si aspetta PEGI 3–12.
9. **Pubblico target**: 13 anni e più (consigliato, per i riferimenti scherzosi alla birra).
10. **Categoria**: Giochi → Casual. Tag: pesca, arcade.

## Video premio (AdMob) — da fare prima della produzione
Ora l'app usa gli **ID di prova di Google**: i video si vedono ma sono finti e non pagano. Prima di andare in produzione:
1. Su https://admob.google.com crea l'app (Android, collegata a Google Play) e un'unità pubblicitaria **Con premio**.
2. In AdMob → Privacy e messaggi crea il messaggio **GDPR** (il gioco lo mostra da solo al primo avvio).
3. Incolla i due ID in `android/app/src/main/res/values/strings.xml` (`admob_app_id` e `admob_rewarded`), alza `versionCode` e rilancia `android/build.sh`. Posso farlo io: basta mandarmi i due ID.
4. Aggiungi il file `app-ads.txt` che ti dà AdMob (lo metto io sul sito del gioco).

## Classifiche Google Play Games — facoltative
1. Play Console → Crescita → **Servizi per i giochi di Play** → Configura (usa la stessa app).
2. Crea due classifiche: **Profondità record** (valori interi, più alti meglio) e **Bottino migliore** (interi, più alti meglio).
3. Mandami l'ID dei servizi (numero) e i due ID classifica (iniziano con `Cgk…`): li metto in `strings.xml` e il pulsante "Classifica Google Play" si accende. Finché sono vuoti, il gioco usa le sue classifiche interne (record per mondo, torneo del weekend, "Sfida un amico").

## Salvataggio nel cloud
- Con Play Games configurato (vedi sopra) attiva anche **Partite salvate** (Play Console → Servizi per i giochi di Play → Proprietà → Partite salvate: Sì). Il gioco salva da solo nel cloud e, su un telefono nuovo, riprende la partita più avanti.
- Senza Play Games: Opzioni → **Salvataggio → Copia** dà un codice da tenere (es. su WhatsApp); su un altro telefono Opzioni → **Carica** e lo incolli.
- Il Pass si recupera sempre da solo (è un acquisto non consumabile).

## Notifiche
Promemoria locali, senza server: premio del giorno alle 18:30 (se non ritirato) e torneo del weekend il sabato alle 10:30. Al primo avvio Android chiede il permesso. In "Sicurezza dei dati" non cambia nulla.

## Bilanciamento senza aggiornare l'app
Il file `balance.json` sul sito regola densità e valore dei pesci, ostacoli, prezzi, bonus profondità, premi del torneo e può forzare un evento (`easy`, `rari`, `tesori`, `none`). I tester copiano i loro numeri da Opzioni → "Statistiche per i test" e li mandano: con quelli si tarano i valori.

## Scheda dello Store — Italiano

**Titolo (30):** Costa il Pescatore

**Descrizione breve (80):**
Lancia l'amo, scendi negli abissi e risali con il bottino. Pesca da record!

**Descrizione completa:**
Lancia l'amo, scendi più giù che puoi schivando i pesci… e quando uno abbocca risali e prendi tutto quello che incontri!

Costa il Pescatore è un gioco di pesca arcade con grafica realistica, tanta ironia e un pescatore che parla (e commenta tutto).

• Tre mondi: il Lago alpino, il Fiume e il Mare, con 37 pesci da collezionare e lo Squalo Easy
• Eventi ogni settimana e torneo del weekend con premi
• Boss giganti: il Luccio Gigante e il Siluro Gigante
• Tesori assurdi sul fondo: forzieri, anelli d'oro, il casco di Mirco…
• Ostacoli: rami, reti, meduse e gomme abbandonate
• Combo, lancio perfetto e bonus profondità
• Migliora lenza, amo, mulinello ed esca
• Costumi per Costa, ognuno con il suo bonus
• Missioni ogni giorno e un premio che cresce se torni
• La voce di Costa, musica ed effetti sonori
• Funziona anche offline

Gratis, con acquisti facoltativi: Pass del Pescatore (monete doppie per sempre) e Perle.
Tranquilli, è un giro easy.

## Store listing — English (en-US)

**Title:** Costa the Fisherman

**Short description (80):**
Cast your line, dive deep, reel up a fortune. Record-breaking fishing fun!

**Full description:**
Cast your line, dive as deep as you can dodging the fish… and when one bites, reel up and grab everything on your way!

Costa the Fisherman is an arcade fishing game with realistic graphics, plenty of humour and a fisherman who talks (and comments on everything).

• Three worlds: the Alpine Lake, the River and the Sea, with 37 fish to collect and the Easy Shark
• Weekly events and a weekend tournament with rewards
• Giant bosses: the Giant Pike and the Giant Catfish
• Crazy treasures on the bottom: chests, gold rings, a lost motocross helmet…
• Obstacles: branches, nets, jellyfish and old tyres
• Combos, perfect casts and depth bonuses
• Upgrade your line, hook, reel and bait
• Outfits for Costa, each with its own bonus
• Daily missions and a reward that grows every day
• Costa's voice (Italian), music and sound effects
• Works offline

Free, with optional purchases: the Angler Pass (double coins forever) and Pearls.
