# Forma

App personale per dimagrire e allenarsi: pasti in base alla dieta del dietologo e alla scheda del PT, scanner dei prodotti stile Yuka, voglie con compensazione, lista della spesa con stima per supermercato.

**App:** apri l'indirizzo GitHub Pages di questo repository da Safari sull'iPhone → Condividi → **Aggiungi alla schermata Home**.

## Cosa fa
- **Scanner dal vivo**: inquadri il codice a barre e il prodotto viene cercato su [Open Food Facts](https://world.openfoodfacts.org). Ogni prodotto ha un punteggio stile Yuka (60% Nutri-Score, 30% additivi, 10% bio) e un punteggio "per te" che tiene conto di salute, paletti e obiettivo.
- **Storico prodotti** con il flag "in casa", usato per comporre i piatti.
- **Alternative migliori senza AI**: confronta il prodotto con quelli della stessa categoria su Open Food Facts e nel tuo storico, con il tuo punteggio personale.
- **Pasti, voglie, coach, foto dei pasti**: funzioni AI, attive inserendo nel profilo una chiave API di Claude, ChatGPT o Gemini (Gemini ha un piano gratuito).
- **Privacy dell'AI**: scegli cosa può leggere (salute, peso, dieta, scheda, foto, prodotti), con il registro degli ultimi invii.
- **Palestra**: macchinari con regolazioni e note (sedile, schienale, perni, pesi), collegati da soli agli esercizi della scheda, con istruzioni d'uso già pronte e senza AI. Registri le serie (kg × ripetizioni) per esercizio e macchinario e vedi i progressi. Il timer di recupero suona in cuffia, con voce e notifica, anche a schermo bloccato se lo attivi.
- **Senza AI, tutto sul telefono**: dieta e scheda da foto o PDF (lettura del testo locale), interpretate dalla app; pasti della settimana creati dalla tua dieta con le alternative a rotazione; calorie dei pasti scritti a parole da una tabella alimenti.
- **AI facoltativa**: con Gemini gratuito, se un modello finisce la quota la app passa da sola a un altro e rispetta le pause richieste da Google.
- **Liquidi, bevande, integratori, cheat day/meal, agenda** (esportabile in Calendario), **spesa** con stima per Eurospin, Lidl, Aldi, Emisfero, Rossetto, Famila ed Esselunga, invio su Telegram o WhatsApp.

## Dati e privacy
Forma non ha account, server, pubblicità o statistiche.
- **Blocco con Face ID** (o PIN), **backup cifrato** con password (AES-256), **conferma prima di ogni invio all'AI**, **cancella tutto**.
- Nel profilo, "Cosa esce dal telefono" elenca ogni collegamento esterno.
- I dati restano **sul telefono** (memoria del browser). Tieni l'app sulla schermata Home e fai ogni tanto un backup da Profilo → Esporta backup.
- La chiave AI resta solo sul telefono: non sta in questo repository e non finisce nel backup.
- Il repository contiene solo il codice dell'interfaccia.

## File
| File | Contenuto |
|---|---|
| `index.html` | struttura e stile |
| `app.js` | profilo, calcoli, pasti, allenamento, agenda, spesa, coach |
| `forma-cibo.js` | scanner, punteggi, storico, salute e paletti, voglie, bevande, prezzi |
| `forma-web.js` | fotocamera dal vivo e lettore EAN, AI (Claude, ChatGPT, Gemini) e privacy dell'AI, calendario .ics |
| `forma-palestra.js` | macchinari, serie, progressi, timer di recupero |
| `forma-extra.js` | blocco Face ID, backup cifrato, conferma invii, import PDF |
| `forma-locale.js` | lettura foto/PDF, dieta interpretata, pasti senza AI, tabella alimenti |
| `sw.js` | funzionamento offline e notifiche |

Valori nutrizionali e punteggi sono indicativi e non sostituiscono il parere del medico o del dietologo.
