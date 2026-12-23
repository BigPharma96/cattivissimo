/* Cattivissimo Impostor: logica dell'app */

import { initializeApp } from 'https://www.gstatic.com/firebasejs/10.12.5/firebase-app.js';
import {
  getDatabase, ref, get, set, update, remove, onValue, onDisconnect,
  runTransaction, serverTimestamp, goOffline, goOnline
} from 'https://www.gstatic.com/firebasejs/10.12.5/firebase-database.js';

/* ---------------- stato ---------------- */

const LS = {
  get(k, d) { try { const v = localStorage.getItem('ci_' + k); return v === null ? d : v; } catch (e) { return d; } },
  set(k, v) { try { localStorage.setItem('ci_' + k, v); } catch (e) {} },
  del(k) { try { localStorage.removeItem('ci_' + k); } catch (e) {} }
};

const S = {
  screen: 'splash',
  pid: LS.get('pid', ''),
  nick: LS.get('nick', ''),
  code: '',          // stanza in cui sono (vuoto = nessuna)
  room: null,        // ultima copia della stanza
  scores: null,      // punti di questa stanza
  stops: [],         // ascolti da chiudere all'uscita
  seat: null,        // { ts, r }: quando sono entrato e per quale giro sono pronto
  connected: false,
  connId: '',        // identificativo della connessione corrente
  seen: '',          // ultimo esito mostrato (giro + risultato)
  declared: null,    // { id, chance, outcome }: risposta data da me, valida subito in locale
  skipped: '',       // giro di cui ho saltato l'attesa
  skew: 0,           // differenza fra l'orologio del telefono e quello del server
  starting: ''
};

const rand = () => Math.random().toString(36).slice(2, 10);
if (!S.pid) { S.pid = 'p' + rand(); LS.set('pid', S.pid); }
window.APP_LANG = LS.get('lang', 'en');

const $ = (s) => document.querySelector(s);
const $$ = (s) => Array.from(document.querySelectorAll(s));

/* ---------------- lingua ---------------- */

function applyLang() {
  document.documentElement.lang = window.APP_LANG;
  $$('[data-t]').forEach(el => { el.textContent = t(el.dataset.t); });
  $$('[data-h]').forEach(el => { el.innerHTML = t(el.dataset.h); });   // testi con le parole colorate
  $('#nick').placeholder = t('nickPh');
  $('#roomName').placeholder = t('roomNamePh');
  $('#hello').textContent = t('hello', { n: S.nick || '' });
  $('#setupText').innerHTML = t('setup');
  if (S.room) renderLobby();
}

/* ---------------- navigazione ---------------- */

const GUARDED = new Set(['lobby', 'game', 'chance', 'result', 'again']);

function show(id, push = true) {
  peek(false);
  $$('.screen').forEach(s => s.classList.toggle('on', s.id === id));
  S.screen = id;
  if (push) history.pushState({ s: id }, '', '#' + id);
  window.scrollTo(0, 0);
}

window.addEventListener('popstate', (e) => {
  if ($('#confirm').classList.contains('on')) { closeConfirm(); history.pushState({ s: S.screen }, '', '#' + S.screen); return; }
  if (GUARDED.has(S.screen)) {
    history.pushState({ s: S.screen }, '', '#' + S.screen);
    openConfirm();
    return;
  }
  const target = (e.state && e.state.s) || 'home';
  show(target === 'splash' ? 'home' : target, false);
});

function openConfirm() { $('#confirm').classList.add('on'); }
function closeConfirm() { $('#confirm').classList.remove('on'); }

let toastTimer;
function toast(msg) {
  const el = $('#toast');
  el.textContent = msg; el.classList.add('on');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => el.classList.remove('on'), 1800);
}
function setErr(sel, msg) { $(sel).textContent = msg || ''; }

/* ---------------- Firebase ---------------- */

let db = null;
const configured = typeof FIREBASE_CONFIG !== 'undefined' &&
  FIREBASE_CONFIG && FIREBASE_CONFIG.databaseURL &&
  FIREBASE_CONFIG.databaseURL.indexOf('INCOLLA') === -1;

if (configured) {
  try { db = getDatabase(initializeApp(FIREBASE_CONFIG)); }
  catch (err) { console.error(err); }
}

const at = (path) => ref(db, 'rooms/' + path);
const quiet = (p) => { Promise.resolve(p).catch(err => console.warn(err)); };

/* senza rete Firebase aspetta all'infinito: qui dopo un po' si rinuncia */
function withTimeout(promise, ms) {
  return Promise.race([promise, new Promise((_, no) => setTimeout(() => no(new Error('timeout')), ms))]);
}

/* ---------------- memoria legata al NOME della stanza ----------------
   Le parole e gli indizi già usciti stanno in un ramo ricavato dal nome, non dal codice:
   riaprendo la stanza "Casa" non si ripetono subito. I punti invece ripartono da zero.
   La chiave è minuscola e inizia con "_", quindi non può coincidere con un codice. */

function plain(s) {
  return String(s).toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/\s+/g, ' ').trim();
}
function nameKey(name) {
  let h1 = 0x811c9dc5, h2 = 0x1234567;
  for (const ch of plain(name)) {
    const c = ch.codePointAt(0);
    h1 = Math.imul(h1 ^ c, 0x01000193) >>> 0;
    h2 = Math.imul(h2 + c, 0x5bd1e995) >>> 0;
    h2 ^= h2 >>> 13;
  }
  const n = ((h1 % 7776) * 7776 + ((h2 >>> 0) % 7776));
  return '_' + n.toString(36).padStart(5, '0').slice(-5);
}
function nickKey(nick) {
  const k = plain(nick).replace(/[^a-z0-9]+/g, '_').replace(/^_+|_+$/g, '');
  return k || 'u' + Array.from(plain(nick)).map(c => c.codePointAt(0).toString(16)).join('_');
}

/* ---------------- sessione: sopravvive a schermo spento e ricaricamenti ---------------- */

const SESSION_MS = 3 * 60 * 60 * 1000;

function saveSession() {
  if (!S.code || !S.seat) return;
  LS.set('session', JSON.stringify({
    code: S.code, name: (S.room && S.room.meta && S.room.meta.name) || '',
    ts: S.seat.ts, r: S.seat.r, seen: S.seen, at: Date.now()
  }));
}
function loadSession() {
  try {
    const s = JSON.parse(LS.get('session', 'null'));
    return s && s.code && Date.now() - s.at < SESSION_MS ? s : null;
  } catch (e) { return null; }
}

/* ---------------- avvio ---------------- */

const started = Date.now();
async function bootDone() {
  applyLang();
  const wait = new Promise(r => setTimeout(r, Math.max(0, 1000 - (Date.now() - started))));
  if (!configured || !db) { await wait; show('setup'); return; }
  $('#nick').value = S.nick;
  $('#lang').value = window.APP_LANG;
  onValue(ref(db, '.info/serverTimeOffset'), (snap) => { S.skew = snap.val() || 0; });
  onValue(ref(db, '.info/connected'), (snap) => onConnection(snap.val() === true));

  // se ero in una stanza (il telefono ha chiuso la pagina), ci torno da solo
  const s = loadSession();
  if (s && S.nick) {
    const back = resume(s);
    await wait;
    if (await back) return;
    show('home');
    return;
  }
  await wait;
  show('profile');
}

async function resume(s) {
  try {
    const err = await joinRoom(s.code, s);
    if (err === 'errNotFound') LS.del('session');
    refreshResume();
    return !err;
  } catch (e) { refreshResume(); return false; }
}

function refreshResume() {
  const s = loadSession(), b = $('#btnResume');
  b.style.display = s && !S.code ? '' : 'none';
  if (s) b.textContent = t('resume', { r: s.name || s.code });
}
$('#btnResume').addEventListener('click', async () => {
  const s = loadSession();
  if (!s || !(await resume(s))) toast(t(s ? 'errNet' : 'errNotFound'));
});

/* ---------------- profilo ---------------- */

$('#lang').addEventListener('change', () => {
  window.APP_LANG = $('#lang').value;
  LS.set('lang', window.APP_LANG);
  applyLang();
});

$('#goProfile').addEventListener('click', () => {
  const n = $('#nick').value.trim();
  if (!n) { setErr('#profileErr', t('errNick')); return; }
  setErr('#profileErr', '');
  S.nick = n; LS.set('nick', n);
  $('#hello').textContent = t('hello', { n: S.nick });
  goHome();
});

$('#editProfile').addEventListener('click', () => show('profile'));
$$('[data-back]').forEach(b => b.addEventListener('click', () => goHome()));

function goHome() { refreshResume(); show('home'); }

/* ---------------- home ---------------- */

$('#btnCreate').addEventListener('click', () => {
  fillSelects();
  if (!$('#code').value) $('#code').value = randomCode();
  setErr('#createErr', '');
  show('create');
});

$('#btnJoin').addEventListener('click', () => {
  setErr('#joinErr', '');
  show('join');
});

function randomCode() {
  const a = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
  let s = '';
  for (let i = 0; i < 6; i++) s += a[Math.floor(Math.random() * a.length)];
  return s;
}

function fillSelects() {
  const mp = $('#maxPlayers');
  if (mp.options.length === 0) {
    for (let i = 3; i <= 12; i++) {
      const o = document.createElement('option');
      o.value = String(i); o.textContent = String(i);
      mp.appendChild(o);
    }
    mp.value = '4';
    mp.addEventListener('change', fillImpostors);
  }
  fillImpostors();
}

/* restano sempre almeno due giocatori normali, anche con il giullare */
const JESTER_MIN = 4;
const impostorCap = (max, jester) => Math.max(1, Math.min(4, max - (jester ? 3 : 2)));
const pressed = (sel) => $(sel).getAttribute('aria-pressed') === 'true';
const wantsJester = () => pressed('#jesterToggle') && parseInt($('#maxPlayers').value, 10) >= JESTER_MIN;

function fillImpostors() {
  const max = parseInt($('#maxPlayers').value, 10) || 4;
  $('#jesterToggle').style.display = max >= JESTER_MIN ? '' : 'none';
  const top = impostorCap(max, wantsJester());
  const sel = $('#numImp');
  const prev = parseInt(sel.value, 10) || 1;
  sel.innerHTML = '';
  for (let i = 1; i <= top; i++) {
    const o = document.createElement('option');
    o.value = String(i); o.textContent = String(i);
    sel.appendChild(o);
  }
  sel.value = String(Math.min(prev, top));
}

['#knowToggle', '#jesterToggle'].forEach(sel => $(sel).addEventListener('click', () => {
  $(sel).setAttribute('aria-pressed', String(!pressed(sel)));
  fillImpostors();
}));

/* ---------------- letture sulla stanza ---------------- */

const online = (p) => !!(p.conn && Object.keys(p.conn).length);
const categoryOf = (meta) => meta.cat || meta.category || 'animals';

function playersOf(room) {
  const p = (room && room.players) || {};
  return Object.keys(p).filter(id => p[id] && p[id].nick)
    .map(id => Object.assign({ id }, p[id]))
    .sort((a, b) => (a.ts || 0) - (b.ts || 0) || (a.id < b.id ? -1 : 1));
}
/* il giro in corso, se qualcuno di chi lo giocava è ancora qui */
function activeRound(room) {
  const r = room && room.round;
  if (!r || r.outcome) return null;
  return playersOf(room).some(p => r.roster && r.roster[p.id]) ? r : null;
}
const nextRound = (room) => ((room.round && room.round.n) || 0) + 1;

/* il capo stanza, oppure chi lo sostituisce mentre ha lo schermo spento */
function hostOf(room) {
  const list = playersOf(room), owner = list.find(p => p.id === room.meta.host);
  return (owner && online(owner) && owner) || list.find(online) || owner || list[0] || null;
}
function canStart(room) {
  if (!room || !room.meta || activeRound(room)) return false;
  const list = playersOf(room), n = nextRound(room);
  return list.length >= Math.max(3, room.meta.max) && list.every(p => p.r === n);
}
function lastSign(room) {
  return Math.max((room.meta && room.meta.at) || 0, (room.round && room.round.at) || 0,
    ...playersOf(room).map(p => Math.max(p.off || 0, p.ts || 0)));
}

/* ---------------- creazione stanza ---------------- */

let busy = false;
async function guarded(button, errBox, job) {
  if (busy) return;
  busy = true; $(button).disabled = true; setErr(errBox, '');
  try {
    const err = await job();
    if (err) setErr(errBox, t(err));
  } catch (err) {
    console.error(err);
    setErr(errBox, t('errNet'));
  } finally { busy = false; $(button).disabled = false; }
}

$('#doCreate').addEventListener('click', () => guarded('#doCreate', '#createErr', async () => {
  const name = $('#roomName').value.trim();
  const code = $('#code').value.trim().toUpperCase();
  const max = parseInt($('#maxPlayers').value, 10);
  const imp = parseInt($('#numImp').value, 10);
  if (!name) return 'errName';
  if (!/^[A-Z0-9]{6}$/.test(code)) return 'errCode';
  if (imp >= max) return 'errImp';

  const snap = await withTimeout(get(at(code)), 10000);
  if (snap.exists()) {
    // il codice è occupato se c'è qualcuno collegato, o se se ne sono andati
    // tutti da meno di dieci minuti (magari hanno solo lo schermo spento)
    const old = snap.val() || {}, people = playersOf(old);
    if (old.meta && people.length && (people.some(online) || Date.now() - lastSign(old) < 10 * 60 * 1000)) return 'errExists';
  }
  await withTimeout(set(at(code), {
    meta: {
      name, host: S.pid, max, impostors: imp,
      know: pressed('#knowToggle'), jester: wantsJester(),
      cat: $('#category').value, at: Date.now()
    }
  }), 10000);
  return joinRoom(code);
}));

/* ---------------- accesso stanza ---------------- */

$('#joinCode').addEventListener('input', (e) => { e.target.value = e.target.value.toUpperCase(); });
$('#code').addEventListener('input', (e) => { e.target.value = e.target.value.toUpperCase(); });

$('#doJoin').addEventListener('click', () => guarded('#doJoin', '#joinErr', async () => {
  const code = $('#joinCode').value.trim().toUpperCase();
  if (!/^[A-Z0-9]{6}$/.test(code)) return 'errCode';
  const s = loadSession();
  return joinRoom(code, s && s.code === code ? s : null);
}));

/* Entra o rientra. Restituisce il codice di un errore, oppure niente. */
async function joinRoom(code, session) {
  const snap = await withTimeout(get(at(code)), 10000);
  const room = snap.val();
  if (!room || !room.meta) return 'errNotFound';

  const list = playersOf(room), roster = (activeRound(room) && room.round.roster) || {};
  if (!list.some(p => p.id === S.pid)) {
    // stesso nickname ma browser "nuovo" (dati cancellati, incognito): riprende il suo posto
    const twin = list.find(p => nickKey(p.nick) === nickKey(S.nick));
    if (twin && online(twin)) return 'errNickUsed';
    const gone = Object.keys(roster).find(id => !list.some(p => p.id === id) && nickKey(String(roster[id])) === nickKey(S.nick));
    const id = twin ? twin.id : (!roster[S.pid] && gone);
    if (id) { S.pid = id; LS.set('pid', id); }
    if (!twin && !roster[S.pid] && !session && list.length >= room.meta.max) return 'errFull';
  }
  const mine = list.find(p => p.id === S.pid);
  S.seat = { ts: (mine && mine.ts) || (session && session.ts) || Date.now(), r: (mine && mine.r) || 0 };
  const last = room.round;
  S.seen = session ? session.seen || '' : last && last.outcome ? seenKey(last, last.outcome, last.chance) : '';
  S.declared = null; S.starting = ''; S.scores = null;
  S.code = code; S.room = room;
  if (!mine && list.length >= room.meta.max) quiet(update(at(code + '/meta'), { max: Math.min(12, list.length + 1) }));

  sit();
  S.stops = [
    onValue(at(code), (sn) => { if (S.code === code) { S.room = sn.val(); onRoom(); } }),
    onValue(at(code + '/score'), (sn) => { if (S.code === code) { S.scores = sn.val() || {}; renderScores(); } })
  ];
  show('lobby');
  onRoom();
  saveSession();
}

/* ---------------- presenza ----------------
   Chi perde la connessione NON viene più tolto dalla stanza: resta al suo posto,
   segnato come assente, e quando torna riprende da dov'era. */

function sit() {
  if (!S.code) return;
  const base = S.code + '/players/' + S.pid;
  if (S.connected && !S.connId) S.connId = 'c' + rand();
  const me = { nick: S.nick, lang: window.APP_LANG, ts: S.seat.ts, r: S.seat.r };
  if (S.connId) {
    quiet(onDisconnect(at(base + '/conn/' + S.connId)).remove());
    quiet(onDisconnect(at(base + '/off')).set(serverTimestamp()));
    me['conn/' + S.connId] = true;
  }
  // si scrive sempre il posto completo: mai un giocatore a metà
  quiet(update(at(base), me));
}

async function onConnection(ok) {
  S.connected = ok;
  if (!ok) { S.connId = ''; netBanner(); return; }
  netBanner();
  const code = S.code;
  if (!code) return;
  try {
    const meta = await withTimeout(get(at(code + '/meta')), 10000);
    if (S.code !== code) return;
    if (!meta.exists()) { roomGone(); return; }
  } catch (e) { /* si riprova al prossimo giro di controllo */ }
  if (S.code === code) { sit(); settle(); }
}

let netTimer;
function netBanner() {
  clearTimeout(netTimer);
  if (S.connected || !S.code) { $('#net').classList.remove('on'); return; }
  netTimer = setTimeout(() => { if (!S.connected && S.code) $('#net').classList.add('on'); }, 1500);
}

/* al risveglio la vecchia connessione può sembrare viva ma essere morta:
   se la pausa è stata lunga se ne apre subito una nuova */
let hiddenAt = 0;
function wake() {
  const slept = hiddenAt ? Date.now() - hiddenAt : 0;
  hiddenAt = 0;
  keepAwake();
  if (!db || !S.code) return;
  if (slept > 15000 || !S.connected) { goOffline(db); goOnline(db); }
  onRoom();
}
document.addEventListener('visibilitychange', () => {
  if (document.visibilityState === 'hidden') { hiddenAt = Date.now(); saveSession(); }
  else wake();
});
window.addEventListener('pageshow', (e) => { if (e.persisted) wake(); });
window.addEventListener('online', wake);

/* finché sei in una stanza lo schermo non si spegne da solo (dove il browser lo permette) */
let lock = null;
async function keepAwake() {
  const want = !!S.code && document.visibilityState === 'visible';
  try {
    if (want && !lock && navigator.wakeLock) {
      lock = await navigator.wakeLock.request('screen');
      lock.addEventListener('release', () => { lock = null; });
    } else if (!want && lock) { const l = lock; lock = null; await l.release(); }
  } catch (e) { lock = null; }
}
document.addEventListener('click', () => { if (S.code && !lock) keepAwake(); });

/* controllo periodico: se un aggiornamento si è perso, si rimette tutto in pari */
setInterval(() => { if (S.code && document.visibilityState === 'visible') onRoom(); }, 3000);

/* ---------------- uscita ---------------- */

function closeRoom() {
  const code = S.code;
  S.stops.forEach(stop => stop());
  S.stops = []; S.code = ''; S.room = null; S.scores = null; S.declared = null; S.starting = '';
  LS.del('session');
  netBanner(); keepAwake();
  return code;
}

function leaveRoom() {
  const pid = S.pid, conn = S.connId, code = closeRoom();
  // la schermata cambia subito, la rete lavora dietro
  closeConfirm();
  goHome();
  if (!code) return;
  const base = code + '/players/' + pid;
  if (conn) quiet(onDisconnect(at(base + '/conn/' + conn)).cancel());
  quiet(onDisconnect(at(base + '/off')).cancel());
  quiet((async () => {
    await remove(at(base));
    const snap = await get(at(code));
    if (S.code !== code && snap.exists() && playersOf(snap.val()).length === 0) await remove(at(code));
  })());
}

function roomGone() { closeRoom(); goHome(); toast(t('roomClosed')); }

/* ---------------- ciclo della stanza ----------------
   La schermata si ricava sempre dallo stato attuale, mai da passaggi intermedi:
   chi si perde qualche aggiornamento si riallinea al primo che riceve. */

function onRoom() {
  if (!S.code) return;
  if (!S.room || !S.room.meta) { if (S.connected) roomGone(); return; }
  const me = S.room.players && S.room.players[S.pid];
  if (!me || !me.nick || (S.connId && !(me.conn && me.conn[S.connId]))) sit();

  const r = S.room.round;
  const inRound = !!(r && r.roster && r.roster[S.pid]);
  dropStale();
  const { outcome, chance } = verdictOf(r);

  if (r && inRound && !outcome && chance) {
    if (chanceRunning(r)) showChance();
    else { renderResult(); if (S.screen !== 'result') { resultAt = Date.now(); show('result'); } }
  } else if (r && inRound && !outcome) {
    renderGame(); renderResult();
    if (S.screen !== 'game' && S.screen !== 'result') show('game');
  } else if (r && inRound && S.seen !== seenKey(r, outcome, chance)) {
    showOutcome(r, outcome, chance);
  } else if (S.screen === 'game' || S.screen === 'result' || S.screen === 'chance') {
    show('lobby');
  }
  if (S.screen === 'lobby') renderLobby();
  retryDeclare();
  settle();
  maybeStart();
}

/* nazione di riferimento: lingua della maggioranza, in caso di parità l'Italia */
function mainNation(list) {
  const count = {};
  list.forEach(p => { count[p.lang] = (count[p.lang] || 0) + 1; });
  const top = Math.max(...Object.values(count));
  const first = Object.keys(count).filter(l => count[l] === top);
  return first.length === 1 ? first[0] : 'it';
}

/* Quando tutti sono pronti il giro lo avvia il capo stanza; se il suo telefono dorme
   ci pensa il successivo. La transazione garantisce che ne parta uno solo. */
function maybeStart() {
  if (!canStart(S.room)) return;
  const tag = S.code + ':' + nextRound(S.room);
  if (S.starting === tag) return;
  S.starting = tag;
  const host = hostOf(S.room), list = playersOf(S.room).filter(online);
  const turn = host && host.id === S.pid ? 0 : 1 + Math.max(0, list.findIndex(p => p.id === S.pid));
  setTimeout(async () => {
    try { if (S.starting === tag && canStart(S.room)) await withTimeout(startRound(), 10000); }
    catch (e) { console.warn(e); }
    if (S.starting === tag) S.starting = '';
  }, turn * 900);
}

async function startRound() {
  const code = S.code, room = S.room, n = nextRound(room), store = nameKey(room.meta.name);
  const cat = categoryOf(room.meta), nation = mainNation(playersOf(room));
  const recent = (await get(at(store + '/hist/recent'))).val() || [];
  const pick = pickWord(cat, nation, recent);
  const past = (await get(at(store + '/hist/w/' + pick.id))).val() || [];

  let history = null;
  const res = await runTransaction(at(code), (cur) => {
    if (!canStart(cur) || nextRound(cur) !== n) return undefined;
    const list = playersOf(cur), ids = list.map(p => p.id);
    for (let i = ids.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [ids[i], ids[j]] = [ids[j], ids[i]];
    }
    const jester = !!cur.meta.jester && ids.length >= JESTER_MIN;
    const bad = ids.slice(0, Math.min(cur.meta.impostors, impostorCap(ids.length, jester)));
    const drawn = pickClues(pick.word, bad.map(id => cur.players[id].lang), past);
    history = drawn.history;
    const clues = {}, roster = {};
    bad.forEach((id, i) => { clues[id] = langObject(l => hintLabel(drawn.clues[i], l)); });
    list.forEach(p => { roster[p.id] = p.nick; });
    cur.round = {
      id: Date.now().toString(36) + rand(), n, at: Date.now(),
      word: langObject(l => wordLabel(pick.word.labels, l)), clues, roster
    };
    if (jester) cur.round.jester = ids[bad.length];
    return cur;
  }, { applyLocally: false });

  if (res.committed) {
    quiet(update(at(store), {
      'hist/recent': [pick.id].concat(recent).slice(0, 40),
      ['hist/w/' + pick.id]: history
    }));
  }
}

/* ---------------- lobby ---------------- */

/* s = punti, w = vittorie, l = sconfitte; prima della 7.0 ogni vittoria valeva un punto */
const starsOf = (p) => !p ? 0 : p.s != null ? p.s : p.w || 0;
const pointsOf = (nick) => starsOf(S.scores && S.scores.p && S.scores.p[nickKey(nick)]);

function renderLobby() {
  if (!S.room || !S.room.meta) return;
  const room = S.room, meta = room.meta, list = playersOf(room), host = hostOf(room);
  const amHost = !!host && host.id === S.pid, n = nextRound(room), playing = activeRound(room);
  $('#counter').textContent = list.length + '/' + meta.max;
  $('#roomTag').textContent = t('roomTag', { r: meta.name });
  $('#codeChip').textContent = S.code;
  const roles = t('rolesImp', { n: meta.impostors }) + (meta.jester && meta.max >= JESTER_MIN ? ' · ' + t('rolesJester') : '');
  if ($('#roles').dataset.now !== roles) { $('#roles').innerHTML = roles; $('#roles').dataset.now = roles; }

  const catSel = $('#lobbyCategory');
  if (document.activeElement !== catSel) catSel.value = categoryOf(meta);
  catSel.disabled = !amHost;
  $('#catHint').textContent = amHost ? '' : t('catHostOnly', { h: (host && host.nick) || t('host') });

  const html = list.map(p => {
    const here = online(p) || p.id === S.pid, ok = p.r === n && !playing;
    return '<li' + (here ? '' : ' class="away"') + '><span>' + escapeHtml(p.nick) +
      (p.id === meta.host ? ' <small>(' + t('host') + ')</small>' : '') + '</span>' +
      '<span class="pts">⭐ ' + pointsOf(p.nick) + '</span>' +
      '<span class="tick">' + (ok ? '✅' : here ? '⏳' : '💤') + '</span>' +
      (amHost && !here ? '<button class="kick" data-kick="' + escapeHtml(p.id) + '" aria-label="' + t('kick') + '">✕</button>' : '') + '</li>';
  }).join('');
  if ($('#players').innerHTML !== html) $('#players').innerHTML = html;

  const full = list.length >= meta.max, me = list.find(p => p.id === S.pid), ready = !!me && me.r === n;
  const missing = list.filter(p => p.r !== n).map(p => p.nick + (online(p) ? '' : ' 💤'));
  $('#readyBtn').style.display = !playing && full && !ready ? '' : 'none';
  $('#shrinkBtn').style.display = !playing && !full && amHost && list.length >= 3 ? '' : 'none';
  $('#shrinkBtn').textContent = t('playWith', { n: list.length });
  $('#lobbyMsg').textContent = playing ? t('waitingRoundEnd')
    : !full ? t('waitingPlayers')
    : !ready ? t('allHere')
    : missing.length ? t('missing', { n: missing.join(', ') }) : t('starting');
}

function cap(s) { return s.charAt(0).toUpperCase() + s.slice(1); }
function escapeHtml(s) {
  return String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
}

$('#readyBtn').addEventListener('click', () => {
  if (!S.room || !S.room.meta) return;
  S.seat.r = nextRound(S.room);
  sit(); saveSession();
  onRoom();
});

/* se qualcuno se n'è andato davvero, si gioca con chi è rimasto */
$('#shrinkBtn').addEventListener('click', () => {
  const n = playersOf(S.room).length;
  if (n >= 3) quiet(update(at(S.code + '/meta'), { max: n, impostors: Math.min(S.room.meta.impostors, impostorCap(n, S.room.meta.jester && n >= JESTER_MIN)) }));
});
$('#players').addEventListener('click', (e) => {
  const id = e.target.dataset && e.target.dataset.kick;
  if (id) quiet(remove(at(S.code + '/players/' + id)));
});

$('#lobbyCategory').addEventListener('change', (e) => {
  if (!S.room) return;
  const value = e.target.value;
  e.target.blur();
  quiet(update(at(S.code + '/meta'), { cat: value }));
  toast(t('catChanged', { c: t('cat' + cap(value)) }));
});

$('#codeChip').addEventListener('click', async () => {
  try { await navigator.clipboard.writeText(S.code); toast(t('copied')); }
  catch (e) { toast(t('tapCode')); }
});

$('#leaveLobby').addEventListener('click', leaveRoom);

/* ---------------- gioco ---------------- */

function renderGame() {
  const r = S.room.round, clue = r.clues && r.clues[S.pid], box = clue || r.word || {};
  const word = box[window.APP_LANG] || box.en || box.it || '???';

  const el = $('#theWord');
  el.textContent = word;
  const jester = r.jester === S.pid;
  el.classList.toggle('impostor', !!clue);
  el.classList.toggle('jester', jester);
  const longest = word.split(/[\s\-']/).reduce((m, p) => Math.max(m, p.length), 0);
  el.classList.toggle('long', longest > 11 && longest <= 16);
  el.classList.toggle('xlong', longest > 16);
  $('#wordLabel').textContent = t(clue ? 'yourClue' : jester ? 'yourJester' : 'yourWord');

  const mates = $('#mates');
  if (clue && S.room.meta.know) {
    const others = Object.keys(r.clues).filter(id => id !== S.pid).map(id => r.roster[id]);
    mates.style.display = '';
    mates.textContent = others.length === 0 ? t('aloneImpostor')
      : others.length === 1 ? t('matesOne', { n: others[0] })
      : t('matesMany', { n: others.join(', ') });
  } else {
    mates.style.display = 'none';
  }
}

/* la parola sta in una busta: si vede solo finché si tiene premuto lo schermo */
function peek(open) { $('#game').classList.toggle('open', open); }
const onButton = (e) => !!(e.target.closest && e.target.closest('button'));
$('#game').addEventListener('pointerdown', (e) => { if (!onButton(e)) peek(true); });
['pointerup', 'pointercancel', 'blur'].forEach(ev => window.addEventListener(ev, () => peek(false)));
document.addEventListener('visibilitychange', () => peek(false));
/* niente menu, selezione o lente d'ingrandimento durante la pressione lunga */
$('#game').addEventListener('touchstart', (e) => { if (!onButton(e)) e.preventDefault(); }, { passive: false });
$('#game').addEventListener('contextmenu', (e) => e.preventDefault());
window.addEventListener('keydown', (e) => { if (e.key === ' ' && S.screen === 'game' && !onButton(e)) { e.preventDefault(); peek(true); } });
window.addEventListener('keyup', (e) => { if (e.key === ' ') peek(false); });

$('#homeCorner').addEventListener('click', leaveRoom);
$('#nextCorner').addEventListener('click', () => { renderResult(); show('result'); });

/* ---------------- esito ----------------
   Il primo che risponde decide per tutti. In locale la schermata cambia subito;
   la transazione scarta le risposte arrivate dopo.
   Se gli impostori vengono scoperti il giro non finisce: parte l'ultima chance
   (round.chance = ora del server in cui è iniziata), poi si risponde di nuovo. */

const INTRO_MS = 3000;
const CHANCE_MS = 30000;
const RING = 2 * Math.PI * 88;
const serverNow = () => Date.now() + S.skew;

const roleOf = (r, id) => r.clues && r.clues[id] ? 'impostors' : r.jester === id ? 'jester' : 'crew';
const seenKey = (r, outcome, chance) => r.id + ':' + outcome + (chance ? ':c' : '');
const prizeOf = (outcome, chance) => outcome === 'impostors' && !chance ? 2 : 1;

/* stato dell'esito: quello della stanza, o la mia risposta non ancora arrivata */
function verdictOf(r) {
  if (!r) return {};
  const d = S.declared && S.declared.id === r.id ? S.declared : {};
  return { outcome: r.outcome || d.outcome, chance: r.chance || (r.outcome ? null : d.chance) };
}

/* l'attesa finisce allo scadere del tempo o quando qualcuno preme "salta" */
function chanceRunning(r) {
  const { outcome, chance } = verdictOf(r);
  return !!chance && !outcome && r.skip !== r.id && S.skipped !== r.id && serverNow() - chance < INTRO_MS + CHANCE_MS;
}

/* la mia risposta non serve più se è già registrata o se qualcuno è arrivato prima */
function dropStale() {
  const d = S.declared, r = S.room && S.room.round;
  if (d && r && (r.id !== d.id || r.outcome || (r.chance && !(d.chance && d.outcome)))) S.declared = null;
}

/* Con il giullare "ho perso" non basterebbe a capire chi ha vinto: si sceglie la squadra. */
function renderResult() {
  const r = S.room && S.room.round;
  if (!r) return;
  const { chance } = verdictOf(r), teams = !!r.jester;
  $('#resultQ').textContent = t(teams ? 'whoWon' : 'resultQ');
  $('#resultHint').textContent = t(chance ? 'afterChance' : 'resultHint');
  ['#btnWon', '#btnLost'].forEach(b => { $(b).style.display = teams ? 'none' : ''; });
  ['#btnCrew', '#btnImp'].forEach(b => { $(b).style.display = teams ? '' : 'none'; });
  $('#btnJester').style.display = teams && !chance ? '' : 'none';
}

/* appena finisce l'attesa i tocchi destinati a "salta" non devono valere come risposta */
let resultAt = 0;
function declare(outcome) {
  if (Date.now() - resultAt < 600) return;
  const r = S.room && S.room.round;
  if (r && !r.outcome) {
    const { chance } = verdictOf(r);
    if (outcome === 'crew' && !chance) S.declared = { id: r.id, chance: serverNow() };
    else S.declared = { id: r.id, chance: chance || null, outcome };
  }
  onRoom();
}

async function retryDeclare() {
  const d = S.declared;
  if (!d || d.sending || !S.room || !S.room.round) return;
  d.sending = true;
  try {
    await withTimeout(runTransaction(at(S.code + '/round'), (cur) => {
      if (!cur || cur.id !== d.id || cur.outcome) return undefined;
      if (cur.chance && !(d.chance && d.outcome)) return undefined;
      if (d.chance && !cur.chance) cur.chance = d.chance;
      if (d.outcome) cur.outcome = d.outcome;
      return cur;
    }, { applyLocally: false }), 10000);
  } catch (e) { console.warn(e); }
  d.sending = false;
}

/* ---------------- ultima chance ----------------
   Il tempo si calcola dall'ora del server: tutti vedono lo stesso numero,
   anche chi riaccende lo schermo a metà. */

let chanceTick = null;
function showChance() {
  drawChance();
  if (S.screen !== 'chance') show('chance');
  if (!chanceTick) chanceTick = setInterval(() => {
    if (S.screen === 'chance' && chanceRunning(S.room && S.room.round)) { drawChance(); return; }
    clearInterval(chanceTick); chanceTick = null;
    if (S.screen === 'chance') onRoom();
  }, 100);
}
$('#btnSkip').addEventListener('click', () => {
  const r = S.room && S.room.round;
  if (!r || S.screen !== 'chance') return;
  S.skipped = r.id;
  quiet(set(at(S.code + '/round/skip'), r.id));   // vale solo per questo giro
  onRoom();
});
function drawChance() {
  const past = Math.max(0, serverNow() - verdictOf(S.room.round).chance);
  const left = Math.min(CHANCE_MS, INTRO_MS + CHANCE_MS - past);
  $('#chance').classList.toggle('counting', past >= INTRO_MS);
  $('#chanceNum').textContent = Math.max(0, Math.ceil(left / 1000));
  $('#chanceRing').style.strokeDasharray = RING;
  $('#chanceRing').style.strokeDashoffset = RING * (1 - Math.max(0, left) / CHANCE_MS);
  $('#chance').classList.toggle('hurry', left <= 10000);
}

/* Punti: 1 a chi vince, 2 agli impostori mai scoperti, 0 a chi perde.
   Stanno dentro la stanza: ogni stanza nuova riparte da zero.
   Li può scrivere chiunque, ma ogni giro viene registrato una volta sola. */
let settling = '';
function settle() {
  const r = S.room && S.room.round;
  if (!r || !r.outcome || !S.scores || settling === r.id) return;
  if ((S.scores.done || []).includes(r.id)) return;
  settling = r.id;
  quiet(runTransaction(at(S.code + '/score'), (cur) => {
    cur = cur || {};
    const done = cur.done || [];
    if (done.includes(r.id)) return undefined;
    cur.p = cur.p || {};
    Object.keys(r.roster).forEach(id => {
      const k = nickKey(r.roster[id]), p = cur.p[k] || { w: 0, l: 0 };
      const won = roleOf(r, id) === r.outcome;
      p.s = starsOf(p) + (won ? prizeOf(r.outcome, r.chance) : 0);
      p.n = r.roster[id]; p.w = (p.w || 0) + (won ? 1 : 0); p.l = (p.l || 0) + (won ? 0 : 1);
      cur.p[k] = p;
    });
    cur.done = done.concat([r.id]).slice(-30);
    return cur;
  }, { applyLocally: false }).finally(() => { if (settling === r.id) settling = ''; }));
}

function showOutcome(r, outcome, chance) {
  S.seen = seenKey(r, outcome, chance);
  saveSession();
  const iWon = roleOf(r, S.pid) === outcome;
  const v = $('#verdict');
  v.textContent = t(iWon ? 'verdictWon' : 'verdictLost');
  v.classList.toggle('verdict-lost', !iWon);
  $('#outcomeLine').textContent = t(outcome === 'jester' ? 'jesterWon' : outcome === 'crew' ? 'crewWon' : chance ? 'impostorsSaved' : 'impostorsWon') +
    ' · ' + t(prizeOf(outcome, chance) === 2 ? 'plus2' : 'plus1');
  const lang = window.APP_LANG, word = r.word[lang] || r.word.en;
  const bad = Object.keys(r.clues || {}).map(id => r.roster[id] + ' (' + (r.clues[id][lang] || r.clues[id].en) + ')');
  $('#recap').textContent = t('recap', { w: word, i: bad.join(', ') }) + (r.jester ? '. ' + t('recapJester', { n: r.roster[r.jester] }) : '');
  renderScores();
  show('again');
}

function renderScores() {
  if (!S.room || !S.room.meta) return;
  const all = Object.values((S.scores && S.scores.p) || {}).sort((a, b) => starsOf(b) - starsOf(a) || a.l - b.l);
  $('#boardTitle').textContent = t('board', { r: S.room.meta.name });
  $('#board').innerHTML = all.slice(0, 12).map(p =>
    '<li><span>' + escapeHtml(p.n) + '</span><span class="pts">⭐ ' + starsOf(p) + ' <small>· ' + t('played', { n: p.w + p.l }) + '</small></span></li>').join('');
  if (S.screen === 'lobby') renderLobby();
}

const myRole = () => roleOf((S.room && S.room.round) || {}, S.pid);
$('#btnWon').addEventListener('click', () => declare(myRole()));
$('#btnLost').addEventListener('click', () => declare(myRole() === 'impostors' ? 'crew' : 'impostors'));
$('#btnCrew').addEventListener('click', () => declare('crew'));
$('#btnImp').addEventListener('click', () => declare('impostors'));
$('#btnJester').addEventListener('click', () => declare('jester'));
$('#btnAgain').addEventListener('click', () => { show('lobby'); onRoom(); });
$('#btnHome').addEventListener('click', leaveRoom);

$('#confirmYes').addEventListener('click', leaveRoom);
$('#confirmNo').addEventListener('click', closeConfirm);

/* ---------------- tastiera ---------------- */

function onEnter(input, button) {
  $(input).addEventListener('keydown', (e) => { if (e.key === 'Enter') { e.preventDefault(); $(button).click(); } });
}
onEnter('#nick', '#goProfile');
onEnter('#joinCode', '#doJoin');
onEnter('#code', '#doCreate');
onEnter('#roomName', '#doCreate');

/* ---------------- service worker ---------------- */

if ('serviceWorker' in navigator) {
  const reg = () => navigator.serviceWorker.register('sw.js').catch(() => {});
  if (document.readyState === 'complete') reg();
  else window.addEventListener('load', reg);
}

if (document.readyState === 'complete') bootDone();
else window.addEventListener('load', bootDone);
