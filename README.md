# Forma

App personale per dimagrire e allenarsi: pasti in base alla dieta del dietologo e alla scheda del PT, scanner dei prodotti stile Yuka, voglie con compensazione, lista della spesa con stima per supermercato.

**App:** apri l'indirizzo GitHub Pages di questo repository da Safari sull'iPhone → Condividi → **Aggiungi alla schermata Home**.

## Cosa fa
- **Scanner dal vivo**: inquadri il codice a barre e il prodotto viene cercato su [Open Food Facts](https://world.openfoodfacts.org). Ogni prodotto ha un punteggio stile Yuka (60% Nutri-Score, 30% additivi, 10% bio) e un punteggio "per te" che tiene conto di salute, paletti e obiettivo.
- **Storico prodotti** con il flag "in casa", usato per comporre i piatti.
- **Alternative migliori senza AI**: confronta il prodotto con quelli della stessa categoria su Open Food Facts e nel tuo storico, con il tuo punteggio personale.
- **Pasti, voglie, coach, foto dei pasti**: funzioni AI, attive inserendo nel profilo una chiave API di Claude, ChatGPT o Gemini (Gemini ha un piano gratuito).
- **Privacy dell'AI**: scegli cosa può leggere (salute, peso, dieta, scheda, foto, prodotti), con il registro degli ultimi invii.
- **Liquidi, bevande, integratori, cheat day/meal, agenda** (esportabile in Calendario), **spesa** con stima per Eurospin, Lidl, Aldi, Emisfero, Rossetto, Famila ed Esselunga, invio su Telegram o WhatsApp.

## Dati e privacy
- I dati restano **sul telefono** (memoria del browser). Tieni l'app sulla schermata Home e fai ogni tanto un backup da Profilo → Esporta backup.
- La chiave AI resta solo sul telefono: non sta in questo repository e non finisce nel backup.
- Il repository contiene solo il codice dell'interfaccia.

## File
| File | Contenuto |
|---|---|
| `index.html` | struttura e stile |
| `app.js` | profilo, calcoli, pasti, allenamento, agenda, spesa, coach |
| `forma-cibo.js` | scanner, punteggi, storico, salute e paletti, voglie, bevande, prezzi |
| `forma-web.js` | fotocamera dal vivo e lettore EAN, AI con chiave Anthropic, calendario .ics |

Valori nutrizionali e punteggi sono indicativi e non sostituiscono il parere del medico o del dietologo.
