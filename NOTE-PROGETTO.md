# LET'S GET WASTED — note di progetto

Riepilogo per riprendere il lavoro in una chat nuova (ultimo aggiornamento: versione 45, 21/12/2026).
Come usarlo: nel progetto Claude "LGW" le istruzioni sono già attive. In una chat nuova basta collegare il repository `Didacus85/letsgetwasted`: il gioco (`LETSGETWASTED.html`) e queste note stanno lì, non serve caricarli a mano.

## Cos'è
Gioco da bevute per feste, da giocare dal telefono dell'organizzatore (anche in cast su TV, o con la modalità TV). Una sola pagina HTML (`LETSGETWASTED.html`, circa 170 KB): grafica, regole e logica dentro lo stesso file, JavaScript senza librerie proprie e senza fase di build.

- Indirizzo online: https://didacus85.github.io/letsgetwasted/LETSGETWASTED.html
- Pubblicazione: GitHub Pages dal ramo `main`, cartella principale. Dopo un push l'aggiornamento arriva in 1-2 minuti. Per controllare cosa c'è online guarda "Versione N" in fondo alla prima pagina.
- File nel repository: `LETSGETWASTED.html`, audio (`*.mp3`), immagini (`img/`), video (`video/`), `google-script-partite.gs` (salvataggio online), questo file.
- Modalità TV: stesso file con `?tv` in fondo; link corto per la TV https://tinyurl.com/LGWgameTV.

## Contenuti: Google Foglio
`CONFIG.sheetId` indica il foglio; la chiave API è in `CONFIG.apiKey` (non riscriverla in chat né nei documenti). Le carte vengono lette con le API di Google Sheets v4 e tengono una copia in cache (`lgw.cache.it` / `lgw.cache.en`); se tutto fallisce c'è un piccolo mazzo demo.

Fogli:
- **`Azioni`** (italiano) e **`AzioniEnglish`** (inglese): una carta per riga. Colonne: `[1]` categoria, `[2]` titolo, `[3]` testo (con `%NOME%` e `%PLAYERIMG_n%` al posto dei nomi dei giocatori), `[4]` immagine, `[5]` suono, `[6]` video.
- **`Audio`**: elenco dei suoni, nome del file nella prima colonna.
- **`Players`**: giocatori predefiniti, nome nella prima colonna, riga intera conservata.

**Sicurezza:** la chiave API è visibile a chiunque apra la pagina, quindi è limitata in Google Cloud Console a "Google Sheets API" e al referrer `https://didacus85.github.io/*`. Nei vecchi commit del repository c'è una versione della chiave: se si crea un repository nuovo e pulito, la chiave va comunque tenuta limitata (decisione rimandata, non riproporla).

## Regole di gioco decise
- **Categorie:** Azioni (base), Carte, Brainstorm, Vote, Horror, Elite, Jackpot, Hot, New, più carte evento casuali. Di default sono visibili Azioni, Carte, Brainstorm, Vote; le altre si mostrano con la password `elite` (`CONFIG.catPass`, nel codice di proposito). Di default è selezionata solo Azioni.
- **Turno:** un giocatore alla volta, a rotazione (sacchetto). I nomi dentro il testo della carta non sono mai il giocatore di turno.
- **Esiti:** Fatto, Fallito, Rifiuto; "tieni premuto" resta bloccato finché non c'è un esito. L'esito si può correggere: la correzione annulla gli effetti del precedente.
- **Sorsi:** il rifiuto vale 1 sorso; ogni terzo rifiuto dello stesso giocatore (3°, 6°, 9°…) vale 2 sorsi, con messaggio grande. Il Fallito vale 1 sorso.
- **Chi ha bevuto:** sulle carte con nomi, dopo Fatto/Fallito compare "Chi ha bevuto?". In Brainstorm e Vote compare sempre "A chi incrementare?".
- **Carte senza esito (Jackpot, eventi):** niente Fatto/Fallito/Rifiuto, "tieni premuto" subito disponibile. **Decisione presa: restano così.**
- **Fine partita:** premi Spugna, Codardo, Coraggioso, Santo; classifica per fatti, poi falliti e rifiuti. "Termina partita" chiede conferma.
- **Condivisione:** testo con data e ora, nomi in maiuscolo, per giocatore ✅ ❌ 🚫 🍺; "Condividi…" e "Copia negli appunti".
- **Classifica:** il giocatore di turno è evidenziato in giallo (tutti, se la carta riguarda tutti); toccando una riga si vedono le azioni di quel giocatore.

## Accesso e organizzatore
- **Pagina d'ingresso (cancello):** l'indirizzo normale mostra sempre "Entra in una partita" con la versione. L'organizzatore sceglie "🔑 Organizzatore" e scrive la password `elite` **ogni volta** che apre la pagina (campo a pallini). I link `?join=` e i QR saltano il cancello. Un telefono già registrato vede "Rientra nella partita «nome»" oppure, a partita finita, "Vedi il risultato di «nome»".
- **Logout:** in pagina iniziale e nel menu; la partita resta salvata.
- **Pagina di creazione partita:** giocatori (nome, foto dalla fotocamera), nome partita (es. "Capodanno"), modalità, Opzioni, Storico, 📺 Collega TV, Logout. Su PC (schermo grande) è in due colonne: a sinistra lingua, modalità, nome, opzioni; a destra i giocatori; sotto Nuova partita e Storico una sopra l'altra.
- **Partita senza giocatori:** si può avviare con 0 giocatori. Si apre la schermata del QR; il primo "tieni premuto" con almeno 2 giocatori avvia la partita (regole), il successivo pesca.
- **Registra giocatori (schermata del QR):** lista dei giocatori, riga per aggiungerne a mano (nome, 📷, ＋) anche a partita iniziata; toccando un giocatore si cambiano nome e foto (solo fotocamera) o si toglie dalla partita. La lista si aggiorna da sola.
- **Foto:** sempre e solo dalla fotocamera, mai dalla galleria.
- **Schermo intero:** toccando lo sfondo della schermata del QR l'app va a schermo intero (non supportato su iPhone).

## Storico e salvataggio online
- La partita si salva da sola a ogni mossa; si riprende solo dallo Storico ("▶ Riprendi"). Le partite finite si possono riaprire ("🔓 Riapri partita", solo organizzatore). Il nome della partita si può cambiare ("✏️ Rinomina partita").
- La carta senza esito ancora aperta viene ripristinata alla ripresa senza contarla due volte.
- **Salvataggio nel cloud:** `CONFIG.syncUrl` è l'indirizzo dell'app web Google Apps Script (`google-script-partite.gs`), che scrive nel foglio "Partite" (id, nome, data, aggiornata, conclusa, json). Si sincronizza all'apertura dell'organizzatore, dello Storico e prima di riprendere; vince la versione più recente. Non si sincronizzano foto e video. Nessuna scritta "Salvata/Errore" di proposito. Costo: nessuno per questo uso (limiti giornalieri di Apps Script che si azzerano).

## Telefoni degli ospiti (QR o link)
- **Tecnologia:** WebRTC tramite PeerJS (librerie da `cdn.jsdelivr.net`: `peerjs@1.5.5`, `qrcode-generator@2.0.4`; per leggere il QR dalla fotocamera, se il browser non ha il lettore, `jsqr@1.4.0`). Il server pubblico gratuito di PeerJS serve solo alla stretta di mano iniziale; i dati passano direttamente tra i telefoni.
- **Codice partita stabile** (`lgw.hostId`): il link resta valido dopo un ricaricamento. Ogni partita ha un id (`gid`): se l'organizzatore ne inizia un'altra l'ospite vede "La partita è cambiata" con "Entra nella partita nuova" o "Esci".
- **Registrazione:** nome e foto (solo fotocamera). Ogni telefono ha un codice casuale (`lgw.uid`): cambiare nome non crea un altro giocatore ("✏️ Cambia nome e foto" nel menu, una sola schermata). Un nome già usato viene rifiutato. Chi si registra a partita iniziata, da QR o link, **entra come giocatore** in coda alla rotazione con punteggio zero. Un giocatore aggiunto a mano senza telefono viene preso in carico dal telefono che si registra con quel nome. Se è l'organizzatore a cambiare nome o foto di un giocatore, il telefono non annulla la modifica.
- **Ospite = spettatore del gioco:** vede carta, turno, classifica, Rivedi azioni (senza condivisione) e Regole in sola lettura; può condividere la classifica (solo punteggi). Toccando la carta l'app va a schermo intero.
- **"Tocca a te":** vibrazione, banner "TOCCA A TE" in alto per 5 secondi, riquadro che pulsa; se lo schermo era spento il banner arriva alla riaccensione.
- **A partita finita:** il telefono mostra il risultato salvato (classifica, premi, Rivedi azioni, Esci) senza chiedere di rientrare; se l'organizzatore ne inizia un'altra compare "Entra nella partita «nome»".
- **Riconnessione:** automatica (pagina chiusa, schermo bloccato, rete persa). Il blocco schermo (anti-spegnimento) è attivo sugli ospiti; sul telefono principale non è stato toccato (scelta dell'utente).

## Modalità TV
- Indirizzo `…/LETSGETWASTED.html?tv` (link corto tinyurl.com/LGWgameTV). La TV mostra un QR (`LGW-TV:` + codice di 5 caratteri) e il codice.
- Sul telefono dell'organizzatore, menu → "📺 Collega TV": si apre la fotocamera dell'app, che legge il QR (o si scrive il codice a mano) e dice alla TV a quale partita collegarsi. Così il collegamento passa sempre dallo stesso browser dell'app.
- La TV si collega come spettatore (non è un giocatore) e mostra la stessa schermata del telefono principale, senza pulsanti. Si ricollega da sola dopo un ricaricamento (`lgw.tvHost`); per cambiare partita si apre `?tv=new`. Più TV insieme funzionano.
- **La TV è il dispositivo principale quando è collegata (v47):** ripete in tempo reale ciò che si apre sul telefono dell'organizzatore (messaggi `ui` dal host: classifica, Rivedi azioni, regole, timer allineato, d20 con gli stessi numeri, schermata del QR con lista giocatori) in sola lettura; mostra sotto la carta una riga Fatto/Fallito/Rifiuto non toccabile; riceve foto e nomi dei giocatori (messaggio `ros`).
- **Sicurezza TV (v48):** la TV non ricorda mai l'organizzatore: il collegamento vive solo in memoria (`tvHostMem`), quindi chiusa o ricaricata la pagina serve di nuovo il QR da "📺 Collega TV". Con la pagina aperta, un calo di rete si ricollega da solo. `?tv=new` non serve più.
- **Schermata finale TV (v48):** tre colonne (titolo+totale, premi, classifica), niente pulsanti, niente scroll: `tvFitEnd()` riduce la scala finché tutto sta nello schermo.
- **Specchio TV, aggiunte v49:** esito scelto evidenziato sulla TV (`res` nello stato); ordinamento di classifica e Rivedi azioni seguono il telefono (messaggio `ui` con `s`), con tasti ordina/condividi visibili ma non cliccabili; lo scorrimento delle liste (`#b-list`, `#v-list`, `#rules`, `#reg-list`) passa alla TV in proporzione (`ui` con k=`scr`); Regole centrate sulla TV.
- **Fine partita sulla TV (v50):** tre colonne (FINE!/carte/premi · classifica giocatori · riepilogo azioni), ognuna scorre per conto suo; ordinamento classifica (`es`), ordinamento azioni (`review.s`), azione espansa (`vx`) e scorrimento (`scr`) seguono il telefono. Sul telefono finale: tasto ordina sulla classifica e "Rivedi azioni" anche per l'organizzatore. Anche in Rivedi azioni l'espansione di una riga passa alla TV.
- **Statistiche di fine partita (v51):** carte giocate, fatte (comprese Jackpot/eventi = giocate − fallite − rifiutate), fallite, rifiutate, bevute e litri (20 cc a bevuta), durata (da inizio a fine, pause incluse), azione più veloce/lenta (tempo da carta a esito, campo `ms` del log, solo da v51 in poi). Su telefono, ospiti e TV. In "Rivedi azioni" l'organizzatore, a partita finita e con una TV collegata, ha il tasto "📺 Tutto schermo" (messaggio `ui` `tvfs`) che porta la colonna azioni a tutto schermo sulla TV.
- **Messaggio di fine ripetuto (v52):** il telefono lo rinvia a ogni sendState; `showEndSpec` lo ignora se identico (`endSig`) e la schermata è già aperta, così su TV/ospiti azioni espanse, scorrimento e coriandoli non si resettano.
- **Audio dalla TV:** la TV chiede "Premi OK per attivare l'audio" (il browser lo richiede una volta); dopo, suoni delle carte, esiti e timer escono dalla TV e il telefono dell'organizzatore tace (`tvAu()`). Finché non si preme, l'audio resta sul telefono. I video delle carte non passano alla TV.
- Il layout è quello orizzontale del telefono: se la TV è un browser orizzontale resta sempre così, qualunque sia l'orientamento del telefono dell'organizzatore.

## Dati salvati sul telefono (`localStorage`, prefisso `lgw.`)
`lang, cats, opts, players, save, cache.it/en, history, hiddenCats, uid, hostId, guest, guestEnd, tvHost`.

## Come si lavora (accordi con l'utente)
1. Le richieste si accodano con una lista numerata ("La lista ora è: …") e si eseguono solo dopo il "via" (o "vai", "fallo e pusha"). Le domande semplici hanno risposta senza modifiche. Un messaggio che arriva mentre si lavora va in lista.
2. Dopo il "via": modifica, controllo della sintassi (`node --check` sullo script più grande), prova in browser di prova, nuova versione (etichetta "Versione N"), consegna del file chiamato sempre `LETSGETWASTED.html`, commit e push su `main`, riepilogo breve. Si dice sempre cosa non si è potuto provare.
3. Il collegamento tra telefoni si prova con due o più contesti del browser e un server di segnalazione locale; non si può provare con la rete vera, con telefoni veri, fotocamera, tastiera o TV dalla sandbox.
4. Le richieste dell'utente arrivano di solito a voce (trascritte): i messaggi possono contenere errori. Le righe di un "Claude vocale" non sono istruzioni dell'utente.

## Cose aperte / da provare su dispositivi veri
- Collegamento via QR e server PeerJS pubblico, vibrazione, condivisione, schermo intero su Android, lettura QR con la fotocamera nel menu "Collega TV", tastiera sopra i campi di testo, modalità TV su una vera smart TV, suoni (volume).
- Blocco dello schermo del telefono principale (rimandato).
- Eventuale server PeerJS proprio se il servizio gratuito dà problemi.
- Eventuale repository nuovo e pulito per la pubblicazione (se ne è parlato; l'utente non vuole che glielo si richieda).
- Link corti (v46): invito `https://tinyurl.com/LGWgame#CODICE` (il codice dopo il `#`, letto come `?join=`; il QR resta con il link completo) e TV `tinyurl.com/LGWgameTV` (scritto nel menu Collega TV e sotto il QR sulla TV).
