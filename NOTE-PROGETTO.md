# LET'S GET WASTED — note di progetto

Riepilogo per riprendere il lavoro in una chat nuova (ultimo aggiornamento: versione 20, 19/12/2026).
Come usarlo: incolla questo file e `LETSGETWASTED.html` in una nuova chat e di' cosa vuoi cambiare.

## Cos'è
Gioco da bevute per feste, da giocare dal telefono (anche in cast su TV). Una sola pagina HTML (`LETSGETWASTED.html`): grafica, regole e logica dentro lo stesso file, JavaScript senza librerie. Nessun build: si carica il file su GitHub e GitHub Pages lo pubblica.

- Indirizzo online: https://didacus85.github.io/letsgetwasted/LETSGETWASTED.html
- Pubblicazione: GitHub Pages dal ramo `main`, cartella principale. Dopo un push l'aggiornamento arriva in 1-2 minuti. Per controllare cosa c'è online guarda "Versione N" in fondo alla prima pagina (costante `VERSION` nel codice: va aumentata a ogni rilascio).
- Audio (`*.mp3`), immagini (`img/`) e video (`video/`) stanno nel repository e sono richiamati dal foglio Google.

## Contenuti: Google Sheet
Il foglio ha i fogli `Azioni`, `AzioniEnglish`, `Audio`, `Players`. Le carte vengono lette con le API di Google Sheets (chiave in `CONFIG.apiKey`, id foglio in `CONFIG.sheetId`) e tenute in cache nel telefono (`localStorage`, chiave `lgw.cache.<lingua>`); se manca la rete si usano alcune carte di riserva (`DEMO`).

Colonne di una riga di `Azioni`: `[1]` categoria, `[2]` titolo, `[3]` testo (con `%NOME%` e `%PLAYERIMG_n%` per i nomi dei giocatori), `[4]` immagine, `[5]` suono, `[6]` video.

**Sicurezza:** la chiave API è visibile a chiunque apra la pagina. Va limitata in Google Cloud Console a "Google Sheets API" e al referrer `https://didacus85.github.io/*`. Non scriverla in chat o in documenti.

## Regole di gioco decise
- **Categorie:** Azioni (base), Carte, Brainstorm, Vote, Horror, Elite, Jackpot, Hot, New, più le carte evento casuali. Di default sono visibili Azioni, Carte, Brainstorm, Vote; selezionata solo Azioni. Le altre si mostrano con il pulsante "🔒 Categorie" (nelle Opzioni, password `elite`, scritta nel codice: non è un vero segreto). Le categorie nascoste non escono nel gioco.
- **Turno:** un giocatore alla volta, a rotazione. I nomi dentro il testo della carta non sono mai il giocatore di turno.
- **Esiti:** Fatto, Fallito, Rifiuto (il pulsante "tieni premuto" resta bloccato finché non c'è un esito). L'esito si può correggere: la correzione annulla gli effetti del precedente.
- **Sorsi:** il rifiuto vale 1 sorso; ogni terzo rifiuto dello stesso giocatore (3°, 6°, 9°…) vale 2 sorsi, con messaggio grande che resta finché lo tocchi. Il Fallito vale 1 sorso.
- **Chi ha bevuto:** sulle carte con nomi, dopo Fatto/Fallito compare un popup "Chi ha bevuto?". In **Brainstorm** e **Vote** compare sempre "A chi incrementare?" (tutti i giocatori, nessuna preselezione, conferma disabilitata finché non scegli): il conteggio (e per il Fallito 1 sorso) va al giocatore scelto. Il Rifiuto resta al giocatore di turno, senza popup.
- **Carte senza esito** (Jackpot, eventi): non hanno i pulsanti Fatto/Fallito/Rifiuto. *Decisione ancora aperta:* come devono comportarsi.
- **Fine partita:** premi Spugna, Codardo, Coraggioso, Santo; classifica finale ordinata per fatti (più è meglio), poi falliti e rifiuti (meno è meglio). Il pulsante "Termina partita" chiede conferma.
- **Condivisione:** testo con data e ora, nomi in maiuscolo, per giocatore ✅ ❌ 🚫 🍺. Pulsante "Condividi…" (condivisione del telefono) e "Copia negli appunti".

## Schermate e menu
- **Prima pagina:** giocatori (con foto dalla fotocamera), pulsante 📲 QR, tessere delle modalità, Opzioni (si aprono toccando il titolo), Storico partite, scritta "Versione N".
- **In partita:** contatore, barra di avanzamento, timer, menu; riquadro del giocatore con i suoi risultati e "poi: …"; carta (un tocco la ingrandisce, solo sul telefono principale); a destra o in basso i pulsanti. Funziona in verticale e in orizzontale (TV).
- **Menu (telefono principale):** Classifica, Rivedi azioni, Timer, Font size (barra 10–200%), Registra giocatori (QR), Audio, Schermo intero, Regole, d20, Termina partita.
- **Regole:** a schermo intero, si chiudono solo con "HO CAPITO".
- **Storico:** la partita si salva da sola a ogni mossa; le partite interrotte si possono riprendere ("▶ Riprendi").
- **Suoni:** generati dal codice (Web Audio), nessun file; rispettano l'opzione Audio.

## Telefoni degli ospiti (collegamento via QR o link)
- **Tecnologia:** WebRTC tramite PeerJS (librerie caricate da `cdn.jsdelivr.net`: `peerjs@1.5.5`, `qrcode-generator@2.0.4`). Il server pubblico gratuito di PeerJS serve solo alla "stretta di mano" iniziale; poi i telefoni parlano direttamente. Se quel servizio sparisse, il collegamento non parte: la soluzione sarebbe un server PeerJS proprio. Serve la pagina online (https): dal file aperto da Telegram non funziona.
- **Codice partita stabile:** salvato sul telefono principale (`lgw.hostId`), quindi il link resta valido anche dopo un ricaricamento. Il QR sta sullo schermo in orizzontale (piccolo, nella colonna a destra) e nel pulsante 📲 in alto in verticale; "Condividi link" è nella schermata del QR.
- **Registrazione:** l'ospite inserisce nome e foto. Ogni telefono ha un codice casuale (`lgw.uid`) che lo identifica: cambiare nome non crea un altro giocatore, anche in partita ("✏️ Cambia nome" nel menu dell'ospite; punteggi, azioni e storico passano al nuovo nome). I nomi doppi sono rifiutati.
- **Ospite = spettatore:** vede carta, turno, risultati, classifica, Rivedi azioni e Regole in sola lettura; nessun pulsante di gioco, timer o fine partita; la carta non va a schermo intero; ognuno regola il proprio font. Chi arriva a partita iniziata è solo spettatore.
- **"Tocca a te":** sul telefono dell'ospite, al suo turno, vibrazione, cornice dorata, scritta che si dissolve dopo 4 secondi, riquadro che pulsa; quando è il prossimo, il "poi" si evidenzia. Nessun suono.
- **Riconnessione:** automatica (chiusura pagina, schermo bloccato, rete persa); il telefono dell'ospite ricorda partita, nome e foto, e riaprendo l'indirizzo normale si ricollega. "🚪 Esci dalla partita" cancella il ricordo.
- **Schermo acceso:** sui telefoni degli ospiti è attivo il blocco dello spegnimento. Sul telefono principale è rimasta la versione minima: miglioramento rimandato per scelta dell'utente.

## Dati salvati sul telefono (`localStorage`, prefisso `lgw.`)
`lang, cats, opts, players, save, cache.it/en, history, hiddenCats, uid, hostId, guest`.

## Come si lavora (accordi con l'utente)
1. Le richieste si accodano e si eseguono solo dopo il "via". Le domande semplici hanno risposta senza modifiche.
2. Dopo ogni modifica: controllo della sintassi, prova in browser (verticale, orizzontale, TV) e consegna del file chiamato sempre `LETSGETWASTED.html`.
3. Chiusura del messaggio di consegna: ricordare le carte senza esito ancora aperte.
4. Il collegamento tra telefoni si prova con due contesti del browser e un server di segnalazione locale; non si può provare con la rete vera dalla sandbox.

## Cose aperte / idee
- Comportamento delle carte senza esito (Jackpot, eventi).
- Da provare su telefoni veri: QR e collegamento con il server PeerJS pubblico, vibrazione, condivisione, schermo intero su Android, suoni (volume del buzzer a orecchio).
- Blocco dello schermo del telefono principale (richiesta di riattivazione al ritorno sulla pagina, video nascosto di riserva).
- I giocatori aggiunti a mano non hanno il codice del telefono finché un ospite non si registra con quel nome.
- Eventuale server PeerJS proprio se il servizio gratuito dà problemi.
