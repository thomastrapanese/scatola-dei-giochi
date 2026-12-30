# Scatola dei giochi

Apri `index.html` con un doppio clic.

## Aggiungere un gioco

1. Copia la cartella `giochi/_modello` e rinominala, per esempio `giochi/trenino` (solo lettere minuscole, numeri e trattini).
2. In `giochi/trenino/gioco.js` scrivi nome, colore (`#rrggbb`) e, se vuoi, la copertina. Il gioco va in `giochi/trenino/index.html`.
3. Aggiungi `'trenino',` all'elenco in `giochi.js`.

Per togliere un gioco dal menu basta cancellare la sua riga da `giochi.js`.

## Come parlano menu e gioco

Ogni gioco è una pagina indipendente, aperta in un riquadro: non può rompere il menu o gli altri giochi.
Il collegamento è facoltativo. Con `<script src="../../shell/plugin.js"></script>` il gioco può usare:

| Comando | Cosa fa |
|---|---|
| `Shell.collega(({ pilota, muto }) => …)` | riceve il nome del bambino e se i suoni sono spenti, all'inizio e a ogni cambio |
| `Shell.indietro(fn, 'Torna al garage')` | mostra nella barra la freccia per tornare indietro dentro il gioco; `Shell.indietro(null)` la toglie |
| `Shell.salvaPilota(nome)` | cambia il nome per tutti i giochi |
| `Shell.esci()` | torna al menu |
| `Shell.schermoIntero()` | accende o spegne lo schermo intero |

Per un gioco disegnato su canvas c'è anche `shell/base.js`: suoni, misure e festa finale già pronti. Lo usano `bruco-goloso`, `foca-boing`, `ruspina-missioni`, `pesce-gnam`, `coccode`, `trenino-frecce` e `aeroplanini`. In `shell/animali.js` ci sono i dodici animali già disegnati.

## La barra in alto

È la stessa per tutti i giochi e sta in `index.html`: ritorno al menu, freccia indietro (se il gioco la chiede), titolo, nome del bambino, suoni e schermo intero. Il nome si scrive nella home ("Ciao, …") e nei giochi si legge soltanto. Prende nome e colore da `gioco.js`.
Il gioco occupa lo spazio sotto, quindi non deve lasciare angoli liberi né rifare questi pulsanti. Aperto da solo, senza menu, il gioco funziona ma non ha la barra.

## Installarla come app

Serve un indirizzo `https://` (o `localhost`): con il doppio clic i giochi funzionano, ma il browser non può installarli.

- **Computer e Android (Chrome, Edge):** pulsante con la freccia in giù nella home, oppure "Installa" nel menu del browser.
- **iPhone e iPad:** in Safari, Condividi → Aggiungi alla schermata Home.
- **Mac con Safari:** File → Aggiungi al Dock.

Installata su telefoni e tablet si apre già a tutto schermo, quindi lì il pulsante dello schermo intero non compare.

Dopo la prima apertura con internet funziona anche senza rete. I giochi nuovi si aggiungono da soli: basta `giochi.js`.
