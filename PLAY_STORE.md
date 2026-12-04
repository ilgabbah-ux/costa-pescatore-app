# Costa il Pescatore: pubblicazione su Google Play

Pacchetto: `com.gabbah.costapescatore` · versione 1.0.0 (1) · Android 8 e successivi · target API 36

## File
- `download/CostaPescatore.aab`: da caricare nella Play Console.
- `download/CostaPescatore.apk`: per provarla sul telefono prima di pubblicare (link diretto: https://ilgabbah-ux.github.io/costa-pescatore-app/download/CostaPescatore.apk).
- `store/icona-play-512.png`: icona dello Store (512×512).
- `store/feature_1024x500.png`: immagine in evidenza.
- `store/it_1..7.png` e `store/en_1..7.png`: screenshot telefono 1080×1920, con didascalie.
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
5. **Sicurezza dei dati**: nessun dato raccolto né condiviso. Acquisti gestiti da Google Play.
6. **Accesso alle app**: nessun login.
7. **Pubblicità**: no.
8. **Classificazione dei contenuti (IARC)**: gioco di pesca, nessuna violenza. Acquisti digitali: sì. Interazione tra utenti: no. Riferimenti ad alcol: lievi e umoristici (battute su birra e aperitivo); rispondi "sì" alla domanda sui riferimenti all'alcol se presente. Ci si aspetta PEGI 3–12.
9. **Pubblico target**: 13 anni e più (consigliato, per i riferimenti scherzosi alla birra).
10. **Categoria**: Giochi → Casual. Tag: pesca, arcade.

## Scheda dello Store — Italiano

**Titolo (30):** Costa il Pescatore

**Descrizione breve (80):**
Lancia l'amo, scendi negli abissi e risali con il bottino. Pesca da record!

**Descrizione completa:**
Lancia l'amo, scendi più giù che puoi schivando i pesci… e quando uno abbocca risali e prendi tutto quello che incontri!

Costa il Pescatore è un gioco di pesca arcade con grafica realistica, tanta ironia e un pescatore che parla (e commenta tutto).

• Due mondi: il Lago alpino e il Fiume, con 24 pesci da collezionare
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

• Two worlds: the Alpine Lake and the River, with 24 fish to collect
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
