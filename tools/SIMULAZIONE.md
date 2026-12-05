# Simulazione dell'economia

`node tools/simulazione.js game.js '{"costCurve":0.9}'` fa giocare 200 giocatori virtuali per ogni livello di abilità
(0,55 = principiante, 0,75 = medio, 0,9 = bravo) e stampa dopo quanti lanci (mediana) si arriva a ogni traguardo.
Un lancio dura circa un minuto.

## Prima (versione 0.6.0, costi originali)

| Abilità | Fiume | Mare | Abisso | Attrezzatura al massimo | 10 livelli Maestro |
|---|---|---|---|---|---|
| 0,75 | 18 | 25 | 32 | 32 | 41 |

Un giocatore medio finiva tutta l'attrezzatura in circa mezz'ora: troppo presto.

## Dopo (versione 0.7.0: `costCurve` 0,9 e `mxBase` 2,5)

| Abilità | Fiume | Mare | Abisso | Attrezzatura al massimo | 10 livelli Maestro | 25 livelli Maestro |
|---|---|---|---|---|---|---|
| 0,55 | 68 | 92 | 109 | 131 | 227 | 662 |
| 0,75 | 29 | 42 | 64 | 82 | 140 | 395 |
| 0,9 | 21 | 36 | 54 | 66 | 110 | 298 |

- I primi due livelli di ogni attrezzatura costano come prima: l'inizio resta veloce.
- Dal terzo livello in su il prezzo cresce (`costo × (1 + 0,9 × (livello − 2))`).
- I livelli Maestro partono da 2,5 volte il prezzo dell'ultimo livello e crescono del 45% a livello.
- Tutti i valori si cambiano da `balance.json` senza aggiornare l'app (`costMul`, `costCurve`, `mxBase`).

Il modello è semplificato (prende sempre i pesci dal basso, non conta potenziamenti, eventi e Pass), quindi va
confrontato con le statistiche vere dei tester (Opzioni › Copia statistiche).
