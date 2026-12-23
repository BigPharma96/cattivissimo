# Cattivissimo Impostor 7.1: come metterlo online

Due cose da fare, una volta sola: creare il database su Firebase e pubblicare i file su GitHub Pages.
Servono circa 15 minuti in tutto.

---

## 1. Firebase (il "centralino" che fa parlare i telefoni tra loro)

I file statici su GitHub Pages non possono scambiarsi dati da soli: serve un piccolo
servizio che tenga la stanza sincronizzata. Il piano gratuito Spark basta e avanza.

1. Vai su <https://console.firebase.google.com> e accedi (puoi usare `mgunibackup@gmail.com`).
2. **Aggiungi progetto** → nome `cattivissimo-impostor` → puoi disattivare Google Analytics → **Crea**.
3. Nel menu a sinistra: **Crea** → **Realtime Database** → **Crea database**.
   - Posizione: scegli **europe-west1** (Belgio), è la più vicina.
   - Regole: seleziona **Avvia in modalità di test** (le sostituiamo subito dopo).
4. Apri la scheda **Regole** del database, cancella tutto e incolla il contenuto del file
   `database.rules.json` che trovi in questa cartella, poi premi **Pubblica**.
5. Torna su **Panoramica progetto** → icona `</>` (**Web**) → nickname `web` →
   **Registra app**. Non serve Firebase Hosting.
6. Firebase ti mostra un blocco `const firebaseConfig = { ... }`. Copia i valori.
7. Apri `config.js` di questo progetto e incolla i valori al posto dei `INCOLLA_QUI`.
   La riga `databaseURL` è la più importante: se manca, l'app mostra la schermata di setup.

> `config.js` usa `var` e non `const`: deve restare una variabile globale, altrimenti
> l'app non la vede. Il service worker `sw.js` è già impostato per non metterlo mai
> in cache, così se cambi le chiavi basta ricaricare la pagina.

### Un appunto sulla sicurezza

Le regole in `database.rules.json` aprono in lettura e scrittura solo il ramo `/rooms`,
e solo per codici di 6 caratteri. Nessun dato personale finisce nel database: soltanto
nickname, lingua e la parola della partita in corso. Chi conoscesse l'URL del database
potrebbe comunque scrivere delle stanze: per un gioco tra amici va benissimo, e se un
giorno vorrai stringere le maglie si aggiunge l'autenticazione anonima di Firebase.

---

## 2. GitHub Pages

1. Crea un repository nuovo sull'account `bigpharma96`, per esempio `cattivissimo`.
2. Carica tutti i file di questa cartella nella radice del repository
   (`index.html`, `app.js`, `words.js`, `i18n.js`, `config.js`, `sw.js`,
   `manifest.json`, `database.rules.json` e la cartella `icons/`).
3. **Settings** → **Pages** → Source: **Deploy from a branch** → Branch: `main`, cartella `/ (root)` → **Save**.
4. Dopo un paio di minuti l'app è su `https://bigpharma96.github.io/cattivissimo/`.

HTTPS è già attivo, quindi il service worker e l'installazione come app funzionano subito.

---

## 3. Installarla come app

- **Android (Chrome):** apri il link → menu ⋮ → *Installa app*.
- **iPhone/iPad (Safari):** apri il link → tasto Condividi → *Aggiungi a Home*.
- **Windows/Mac (Chrome o Edge):** apri il link → icona di installazione nella barra
  degli indirizzi → *Installa*.

L'icona è la faccia cartoon; su Android viene ritagliata dalla versione *maskable*,
già preparata con i margini giusti.

---

## Come si gioca

1. Ognuno apre l'app, scrive il nickname e sceglie la lingua.
2. Uno crea la stanza: nome, numero di giocatori, numero di impostori, se gli impostori
   si riconoscono tra loro, categoria (calcio, città, animali, sport, nomi comuni) e un
   codice di 6 caratteri.
3. Gli altri scelgono *Entra in una stanza* e digitano lo stesso codice.
4. Quando ci sono tutti compare **Sono pronto/a**. Appena tutti hanno premuto, si parte.
5. In lobby il capo stanza può cambiare categoria quando vuole: vale dal giro successivo.
6. Appare una **busta**: la parola si vede solo finché si tiene premuto lo schermo.
   I giocatori la vedono in bianco. Ogni impostore vede in rosso un **indizio**: con
   *Buffon* può essere "Portiere", "Superman" o "Juventus". Un indizio già uscito per una
   parola torna disponibile solo dalla quinta volta successiva in cui quella parola esce
   nelle stanze con lo stesso nome.
7. **Giullare** (facoltativo, da 4 giocatori in su, si attiva creando la stanza): vede la
   stessa parola dei giocatori, in giallo scuro, e vince se viene votato al posto
   dell'impostore.
8. Alla fine risponde una persona sola e vale per tutti. Se gli impostori sono stati
   scoperti parte l'**ultima chance**: 30 secondi per indovinare la parola, poi si risponde
   di nuovo. Se l'impostore ha già risposto, chiunque può premere **Salta**. Con il giullare in gioco l'app chiede direttamente chi ha vinto.

### Punti

| Chi vince | Punti |
|---|---|
| Giocatori | 1 |
| Impostori mai scoperti | 2 |
| Impostori salvati dall'ultima chance | 1 |
| Giullare | 1 |

I punti valgono per la stanza in corso: ogni volta che si crea una stanza si riparte da
zero, anche con lo stesso nome e le stesse persone. Restano se un giocatore esce e rientra
nella stessa stanza. Parole e indizi già usciti, invece, si ricordano per nome della stanza,
così non si ripetono subito.

### Schermo spento, rete persa, uscite

- Se lo schermo si spegne o la rete cade, il posto resta e l'app si ricollega da sola.
- Se il telefono chiude la pagina, riaprendola si torna in partita; altrimenti c'è il
  pulsante *Rientra in «nome stanza»* nella home.
- Chi è assente compare con 💤. Il capo stanza può toglierlo con ✕ e giocare in meno.
- Il codice torna libero quando esce l'ultimo giocatore, o dopo 10 minuti senza nessuno
  collegato.

La nazione di riferimento per le parole è quella della lingua scelta dalla maggioranza
dei giocatori; in caso di parità è l'Italia.

---

## Modificare parole e indizi

Tutto sta in `words.js`, una parola per riga. Il formato è spiegato nelle prime righe del
file. Due esempi:

- `casa|house|maison|casa:tetto,mutuo,indirizzo,chiave`
- `Gennaro Gattuso: Sion, Rangers, Creta, Calabria ~ grinta, barba`

Gli indizi dopo `~` sono di riserva: escono solo quando gli altri sono finiti. Un buon
indizio fa pensare a poche parole, non a tutta la categoria: "Sion" sì, "calciatore" no.
Gli indizi si scrivono in italiano; la traduzione va nella sezione `dict`
(`italiano|inglese|francese|spagnolo`).

Dopo una modifica basta caricare il file su GitHub: chi riapre l'app riceve da solo la
versione nuova.
