# Costa il Pescatore

Gioco di pesca per Android (Play Store), Mondo 1: lago alpino.
Gioco HTML5 su canvas; diventerà app Android (fase 4).
Si aggiorna da solo a ogni apertura (service worker "rete prima").

Grafica generata con l'AI (ElevenLabs, Seedream 5.5; rocce, piante e relitti con Higgsfield).

## Aggiornamenti dell'app (dalla 1.5.0)
L'app legge `files.json` (elenco dei file con la loro impronta) e scarica solo i file cambiati, applicandoli tutti insieme.
`files.json` lo rigenera GitHub da solo a ogni modifica (`.github/workflows/manifest.yml`); a mano: `python3 tools/manifest.py`.
AAB e video promo non stanno più nel repo (sono sul Mac e in Drive).
