import { MERCH_CATALOG, MERCH_SIZES } from './merch-catalog.js';

const MERCH_STORE_URL = 'https://script.google.com/macros/s/AKfycbywrT14t_Jw_sCfAqKOcyTX_bvzPgG6HVPcRmKsnSAcinWMGG9EMiGk-98C_NHjHWXGhA/exec';

// Rappresentanti VIBE — Interactive Front-End Engine (Vanilla JS)

import { initializeApp } from 'https://www.gstatic.com/firebasejs/10.8.0/firebase-app.js';
import {
  getAuth,
  onAuthStateChanged,
  signInWithEmailAndPassword,
  signOut,
} from 'https://www.gstatic.com/firebasejs/10.8.0/firebase-auth.js';
import {
  addDoc,
  collection,
  deleteDoc,
  doc,
  getDoc,
  getFirestore,
  limit,
  onSnapshot,
  orderBy,
  query,
  serverTimestamp,
  updateDoc,
  writeBatch,
} from 'https://www.gstatic.com/firebasejs/10.8.0/firebase-firestore.js';

const firebaseConfig = {
  apiKey: 'AIzaSyA9aV_JPsuWVnEjAR3XHHUjR7yFZRAFs-M',
  authDomain: 'listareset.firebaseapp.com',
  projectId: 'listareset',
  storageBucket: 'listareset.firebasestorage.app',
  messagingSenderId: '1010556812511',
  appId: '1:1010556812511:web:3a2f1b188b634213be3d6a',
};

const firebaseApp = initializeApp(firebaseConfig);
const db = getFirestore(firebaseApp);
const auth = getAuth(firebaseApp);

const STORAGE_KEYS = {
  votes: 'lista_vibe_votes_v2',
  rsvp: 'lista_vibe_rsvp_v2',
};

const PRIVACY_POLICY_VERSION = 'v1.0-2026-12-08';

const REPRESENTATIVES = [
  {
    id: '01',
    name: 'Nick Caminati',
    role: "Rappresentante d'Istituto",
    initial: 'NC',
    photo: './assets/immaginiRappre/nick-caminati.jpeg',
    handle: '@nickcaminati',
    url: 'https://www.instagram.com/nickcaminati/',
  },
  {
    id: '02',
    name: 'Noemi Giorgetti',
    role: "Rappresentante d'Istituto",
    initial: 'NG',
    photo: './assets/immaginiRappre/noemi-giorgetti.jpeg',
    handle: '@noemi.giorgettii',
    url: 'https://www.instagram.com/noemi.giorgettii/',
  },
  {
    id: '03',
    name: 'Alessia Scarpetta',
    role: "Rappresentante d'Istituto",
    initial: 'AS',
    photo: './assets/immaginiRappre/alessia-scarpetta.jpeg',
    handle: '@alessiascarpetta_',
    url: 'https://www.instagram.com/alessiascarpetta_/',
  },
  {
    id: '04',
    name: 'Noemi Sordano',
    role: "Rappresentante d'Istituto",
    initial: 'NS',
    photo: './assets/immaginiRappre/noemi-sordano.jpeg',
    handle: '@noemi.sordano',
    url: 'https://www.instagram.com/noemi.sordano/',
  },
];

const PROPOSALS = [
  {
    num: '01',
    cat: 'sport',
    catLabel: 'Sport & Tornei',
    title: 'Tornei Natalizi & Pasquali',
    desc: 'Campionati interni di pallavolo, basket, calcetto e tennis tra classi del Pascal e del Comandini con tabellone aggiornato.',
    baseVotes: 54,
    steps: [
      'Iscrizioni rapide per squadra direttamente online per ogni classe',
      'Gironi mattutini dedicati nelle settimane pre-festive',
      'Finali aperte al tifo d’istituto con trofeo dei Rappresentanti VIBE',
    ],
  },
  {
    num: '02',
    cat: 'community',
    catLabel: 'Merch & Stile',
    title: 'Official VIBE Streetwear Drop',
    desc: 'Vetrina della collezione dei Rappresentanti VIBE per Pascal e Comandini. Catalogo e ordini sullo store ufficiale.',
    baseVotes: 49,
    steps: [
      'Campioni fisici disponibili in entrambi i plessi per provare la taglia',
      'Prezzi accessibili grazie all’ordine collettivo d’istituto',
      'Ritiro diretto in classe senza spese di spedizione',
    ],
  },
  {
    num: '03',
    cat: 'nightlife',
    catLabel: 'Nightlife Romagna',
    title: 'Convenzioni Club & Discoteche',
    desc: 'Collaborazioni ufficiali con i principali club di Cesena e Riviera con riduzioni bloccate e servizio navetta.',
    baseVotes: 62,
    steps: [
      'Prevendite garantite tramite rappresentanti d’Istituto',
      'Navette andata e ritorno organizzate dai punti centrali',
      'Serate invernali ed estive aperte agli studenti di entrambi i plessi',
    ],
  },
  {
    num: '04',
    cat: 'nightlife',
    catLabel: 'Rete Scuole',
    title: 'Collabs Inter-Istituto Cittadine',
    desc: 'Rete attiva con gli altri licei e istituti del territorio per realizzare tornei e grandi eventi su scala cittadina.',
    baseVotes: 37,
    steps: [
      'Coordinamento costante tra i rappresentanti delle scuole di Cesena',
      'Sfide sportive inter-istituto durante la primavera',
      'Maxi-eventi condivisi di metà e fine anno scolastico',
    ],
  },
  {
    num: '05',
    cat: 'sport',
    catLabel: 'Closing Event',
    title: 'VIBE Festival di Fine Anno',
    desc: 'Giornata finale di giugno con finalissime sportive, musica dal vivo, area relax e saluto ufficiale alle quinte.',
    baseVotes: 46,
    steps: [
      'Tornei conclusivi di calcio, volley e tennis tra indirizzi',
      'DJ set curato dagli studenti e spazio ristoro',
      'Galleria fotografica condivisa della giornata',
    ],
  },
  {
    num: '06',
    cat: 'community',
    catLabel: 'Format Speciali',
    title: 'San Valentino Cross-School',
    desc: 'Consegna rose, dediche tra Pascal e Comandini e festa serale a tema per connettere gli studenti.',
    baseVotes: 33,
    steps: [
      'Raccolta dediche digitale e nei corridoi nella settimana del 14 febbraio',
      'Consegna coordinata in tutte le aule da parte dello staff VIBE',
      'Evento serale con dress-code Black & White',
    ],
  },
  {
    num: '07',
    cat: 'scuola',
    catLabel: 'Partecipazione',
    title: 'Assemblee che Lasciano il Segno',
    desc: 'Format dinamici con ospiti reali, dibattiti su attualità e diritti, musica live e microfono aperto agli studenti.',
    baseVotes: 31,
    steps: [
      'Sondaggio aperto prima di ogni assemblea per scegliere temi e ospiti',
      'Alternanza tra talk brevi, domande dal vivo e momenti creativi',
      'Sintesi delle decisioni pubblicata subito sul portale',
    ],
  },
  {
    num: '08',
    cat: 'scuola',
    catLabel: 'Orientamento',
    title: 'Career & Future Lab',
    desc: 'Incontri pratici con aziende, università, ex-studenti e professionisti per orientarsi concretamente dopo il diploma.',
    baseVotes: 24,
    steps: [
      'Percorsi dedicati sia agli indirizzi tecnici sia ai licei',
      'Workshop pratici su CV, test d’ingresso, ITS e facoltà',
      'Dialogo diretto con ex-studenti del Pascal–Comandini',
    ],
  },
  {
    num: '09',
    cat: 'nightlife',
    catLabel: 'Gran Gala',
    title: 'Closing Party in Discoteca',
    desc: 'La notte conclusiva dell’anno scolastico con ingresso agevolato e accesso prioritario per il nostro istituto.',
    baseVotes: 44,
    steps: [
      'Scelta della location estiva tramite votazione studentesca',
      'Bracciale prioritario riservato alle classi del Pascal–Comandini',
      'Servizio fotografico gratuito per tutte le quinte e le classi',
    ],
  },
  {
    num: '10',
    cat: 'scuola',
    catLabel: 'Ascolto 24/7',
    title: 'Sportello Segnalazioni Diretto',
    desc: 'Sportello studenti per segnalare guasti, aule fredde o altre criticità.',
    baseVotes: 39,
    steps: [
      'Invio rapido da smartphone con generazione immediata di ticket',
      'Confronto settimanale dei rappresentanti con presidenza e uffici',
      'Aggiornamento pubblico dello stato di risoluzione sul sito',
    ],
  },
  {
    num: '11',
    cat: 'scuola',
    catLabel: 'Spazi Comuni',
    title: 'Riapertura Biblioteca & Co-Study',
    desc: 'Spazio biblioteca attivo anche il pomeriggio per studiare in gruppo, preparare progetti o attendere i trasporti.',
    baseVotes: 41,
    steps: [
      'Fascia pomeridiana fissa concordata con la dirigenza',
      'Tavoli attrezzati con punti di ricarica per portatili e tablet',
      'Divisione tra area studio silenziosa e area progetti di gruppo',
    ],
  },
  {
    num: '12',
    cat: 'community',
    catLabel: 'Benessere & Cura',
    title: 'Care Box Gratuite nei Bagni',
    desc: 'Dispenser gratuiti e riforniti di assorbenti e beni essenziali nei bagni femminili di entrambi i plessi.',
    baseVotes: 58,
    steps: [
      'Installazione ordinata dei dispenser su tutti i piani',
      'Controllo scorte settimanale gestito dalle rappresentanti',
      'Segnalazione rapida scorte esaurite direttamente dallo sportello',
    ],
  },
];

function offsetDateISO(daysFromToday) {
  const d = new Date();
  d.setHours(12, 0, 0, 0);
  d.setDate(d.getDate() + daysFromToday);
  return d.toISOString().slice(0, 10);
}

const REMOVED_EVENT_IDS = new Set(['ev-2', 'ev-3', 'ev-4', 'ev-5', 'ev-6']);

const OFFENSIVE_TERMS = [
  'cazzo', 'cazzi', 'vaffanculo', 'stronzo', 'stronza', 'stronzi', 'merda',
  'puttana', 'troia', 'bastardo', 'bastarda', 'coglione', 'coglioni',
  'fanculo', 'negro', 'frocio', 'handicappato', 'ritardato', 'porcodio',
  'diocane', 'madonnaputtana',
];

function normalizePlainText(value) {
  return String(value || '')
    .normalize('NFC')
    .replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F\u200B-\u200D\uFEFF]/g, '');
}

function containsOffensiveLanguage(value) {
  const normalized = normalizePlainText(value)
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9]/g, '');
  return OFFENSIVE_TERMS.some((term) => normalized.includes(term));
}

function containsMarkupDelimiters(value) {
  return /[<>]/.test(value);
}

function staffLoginErrorMessage(error) {
  switch (error?.code) {
    case 'auth/invalid-credential':
    case 'auth/wrong-password':
    case 'auth/user-not-found':
    case 'auth/invalid-email':
      return 'Email o password non corretti.';
    case 'auth/user-disabled':
      return 'Questo account Staff è disabilitato in Firebase Authentication.';
    case 'auth/operation-not-allowed':
      return 'Abilita Email/Password in Firebase Authentication.';
    case 'auth/app-not-authorized':
      return 'Firebase rifiuta questo sito: verifica il dominio autorizzato e le restrizioni della Web API key.';
    case 'auth/unauthorized-domain':
      return 'Aggiungi il dominio del sito a Authentication → Settings → Authorized domains.';
    case 'auth/invalid-api-key':
      return 'Configurazione Firebase non valida: controlla il progetto e la Web API key.';
    case 'invalid-argument':
      return 'Richiesta Firestore non valida: verifica il percorso e l’ID del documento di controllo.';
    case 'auth/too-many-requests':
      return 'Troppi tentativi: attendi e riprova.';
    case 'auth/network-request-failed':
      return 'Connessione a Firebase non disponibile.';
    case 'permission-denied':
      return 'Firebase ha autenticato l’account ma Firestore nega l’accesso. Verifica allowlist e regole pubblicate.';
    default:
      return `Accesso non riuscito (codice Firebase: ${error?.code || 'non disponibile'}).`;
  }
}

function reportWriteErrorMessage(error) {
  switch (error?.code) {
    case 'permission-denied':
      return 'Firestore ha rifiutato il ticket: pubblica le regole aggiornate e verifica il progetto Firebase.';
    case 'unauthenticated':
      return 'L’invio pubblico non richiede un account: controlla le regole Firestore aggiornate.';
    case 'unavailable':
    case 'network-request-failed':
      return 'Firestore non raggiungibile: controlla connessione, firewall e blocchi del browser.';
    default:
      return `Invio fallito (${error?.code || 'errore Firestore'}). Controlla le regole e riprova.`;
  }
}

function mapFirebaseEvent(snapshot) {
  const data = snapshot.data();
  const storedDate = data.data ?? data.date;
  const date =
    typeof storedDate === 'string'
      ? storedDate.slice(0, 10)
      : storedDate && typeof storedDate.toDate === 'function'
        ? storedDate.toDate().toISOString().slice(0, 10)
        : '';
  const rawCategory = data.categoria ?? data.cat;
  const categories = ['festa', 'assemblea', 'torneo', 'incontro', 'elezioni'];
  const rsvpCount = Number(data.rsvpCount);

  return {
    id: snapshot.id,
    firebaseBacked: true,
    title: String(data.titolo ?? data.title ?? '').trim(),
    cat: categories.includes(rawCategory) ? rawCategory : 'incontro',
    date,
    place: String(data.luogo ?? data.place ?? data.orario ?? '').trim(),
    desc: String(data.descrizione ?? data.desc ?? '').trim(),
    rsvpCount: Number.isFinite(rsvpCount) && rsvpCount >= 0 ? rsvpCount : 0,
  };
}

function escapeHtml(raw) {
  return String(raw || '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function sanitizeHref(raw, fallback = '#') {
  const value = String(raw || '').trim();
  if (!value) return fallback;
  if (value.startsWith('./') || (value.startsWith('/') && !value.startsWith('//'))) {
    return value;
  }
  try {
    const parsed = new URL(value, window.location.origin);
    return parsed.protocol === 'https:' || parsed.protocol === 'http:' ? parsed.href : fallback;
  } catch {
    return fallback;
  }
}

function createEl(tag, options = {}, children = []) {
  const node = document.createElement(tag);
  if (options.className) node.className = options.className;
  if (options.text !== undefined) node.textContent = String(options.text);
  if (options.attrs) {
    for (const [k, v] of Object.entries(options.attrs)) {
      if (v === false || v === null || v === undefined) continue;
      node.setAttribute(k, v === true ? '' : String(v));
    }
  }
  if (options.style) node.style.cssText = options.style;
  for (const child of children) {
    if (child === null || child === undefined || child === false) continue;
    node.append(typeof child === 'string' ? document.createTextNode(child) : child);
  }
  return node;
}

function loadJson(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
}

function saveJson(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // Ignore storage quota errors
  }
}

function loadRsvp() {
  const saved = loadJson(STORAGE_KEYS.rsvp, {}) || {};
  const current = Object.fromEntries(Object.entries(saved).filter(([id]) => !REMOVED_EVENT_IDS.has(id)));
  if (Object.keys(current).length !== Object.keys(saved).length) saveJson(STORAGE_KEYS.rsvp, current);
  return current;
}

export function initVibeApp() {
  const abortController = new AbortController();
  const { signal } = abortController;

  let isAdmin = false;
  let staffConsoleOpen = false;
  let privateReports = [];
  let stopPrivateReports = null;
  let authDialog = null;
  let rosterFilter = 'all';
  let propostaCategory = 'all';
  let propostaQuery = '';
  let eventCategory = 'all';
  let selectedPlesso = 'ITT Pascal';
  let selectedType = 'Strutture & Aule';
  let mantraIndex = 0;
  let footerTapCount = 0;
  let footerTapTimer = null;
  let toastTimer = null;

  const votedMap = loadJson(STORAGE_KEYS.votes, {});
  let eventsList = [];
  const rsvpMap = loadRsvp();
  let ticketsList = [];

  const $ = (id) => document.getElementById(id);

  document.addEventListener(
    'input',
    (event) => {
      const input = event.target;
      if (
        !(input instanceof HTMLInputElement || input instanceof HTMLTextAreaElement)
        || (input instanceof HTMLInputElement && !['text', 'search'].includes(input.type))
      ) {
        return;
      }

      const normalized = normalizePlainText(input.value);
      if (normalized === input.value) return;
      const cursor = input.selectionStart;
      input.value = normalized;
      if (cursor !== null) {
        const safeCursor = Math.min(cursor, normalized.length);
        input.setSelectionRange(safeCursor, safeCursor);
      }
    },
    { signal }
  );

  const motionPreference = window.matchMedia('(prefers-reduced-motion: reduce)');
  const revealObserver = typeof IntersectionObserver === 'function' && new IntersectionObserver((entries) => {
    entries.forEach(({ target, isIntersecting }) => {
      if (!isIntersecting) return;
      target.classList.remove('will-reveal');
      if (!motionPreference.matches) target.classList.add('is-revealed');
      revealObserver.unobserve(target);
    });
  }, { threshold: 0.06 });

  function observeReveals(root) {
    if (!revealObserver || motionPreference.matches) return;
    root.querySelectorAll('[data-reveal]:not(.is-revealed, .will-reveal)').forEach((element, index) => {
      element.style.setProperty('--reveal-delay', `${(index % 4) * 55}ms`);
      element.classList.add('will-reveal');
      revealObserver.observe(element);
    });
  }

  function showToast(message) {
    const toast = $('app-toast');
    if (!toast) return;
    toast.textContent = message;
    toast.classList.add('is-shown');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toast.classList.remove('is-shown');
    }, 2500);
  }

  $('vibe-footer')?.setAttribute('title', 'Triplo tap per aprire l’accesso Staff');

  // ==================== NAVIGATION ====================
  function navigateTo(viewName, updateHash = true) {
    const validViews = ['home', 'proposte', 'eventi', 'badge', 'uniklas', 'segnala'];
    const target = validViews.includes(viewName) ? viewName : 'home';

    validViews.forEach((v) => {
      $(`view-${v}`)?.classList.toggle('is-visible', v === target);
    });

    document.querySelectorAll('.rail-nav__btn, .mobile-tab__btn').forEach((btn) => {
      const active = btn.getAttribute('data-nav') === target;
      btn.classList.toggle('is-active', active);
      if (active) btn.setAttribute('aria-current', 'page');
      else btn.removeAttribute('aria-current');
    });

    if (updateHash) {
      window.history.replaceState(null, '', target === 'home' ? '#' : `#${target}`);
    }
    window.scrollTo({ top: 0, behavior: 'instant' });
    observeReveals($('view-' + target));
  }

  document.querySelectorAll('[data-nav]').forEach((el) => {
    el.addEventListener(
      'click',
      () => {
        const dest = el.getAttribute('data-nav');
        if (dest) navigateTo(dest);
      },
      { signal }
    );
    el.addEventListener(
      'keydown',
      (e) => {
        if ((e.key === 'Enter' || e.key === ' ') && el.tagName !== 'BUTTON') {
          e.preventDefault();
          const dest = el.getAttribute('data-nav');
          if (dest) navigateTo(dest);
        }
      },
      { signal }
    );
  });

  document.querySelectorAll('[data-suggest-idea]').forEach((btn) => {
    btn.addEventListener(
      'click',
      () => {
        navigateTo('segnala');
        selectedType = 'Proposta & Eventi';
        document.querySelectorAll('#seg-type-chips .choice-chip').forEach((chip) => {
          chip.classList.toggle('is-active', chip.getAttribute('data-type-val') === selectedType);
        });
        setTimeout(() => $('seg-message')?.focus(), 180);
      },
      { signal }
    );
  });

  // ==================== HERO POSTER INTERACTION ====================
  const MANTRAS = [
    'Pascal e Comandini, un’unica voce.',
    'Idee e proposte per migliorare la scuola.',
    'Lo sportello studenti è aperto 24/7.',
    'Rappresentanti VIBE · Pascal e Comandini.',
  ];

  const heroPoster = $('hero-poster');
  const crestFrame = $('poster-crest-frame');
  const posterMantra = $('poster-mantra');

  function pulsePoster() {
    if (!heroPoster) return;
    heroPoster.classList.remove('is-pulsing');
    void heroPoster.offsetWidth;
    heroPoster.classList.add('is-pulsing');
    mantraIndex = (mantraIndex + 1) % MANTRAS.length;
    if (posterMantra) posterMantra.textContent = MANTRAS[mantraIndex];
  }

  if (heroPoster) {
    heroPoster.addEventListener('click', pulsePoster, { signal });
    heroPoster.addEventListener(
      'keydown',
      (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          pulsePoster();
        }
      },
      { signal }
    );
    heroPoster.addEventListener(
      'pointermove',
      (e) => {
        if (!crestFrame || e.pointerType === 'touch' || motionPreference.matches) return;
        const rect = heroPoster.getBoundingClientRect();
        const nx = (e.clientX - rect.left) / rect.width - 0.5;
        const ny = (e.clientY - rect.top) / rect.height - 0.5;
        crestFrame.style.transform = `rotateX(${(-ny * 14).toFixed(1)}deg) rotateY(${(nx * 14).toFixed(1)}deg)`;
      },
      { signal }
    );
    heroPoster.addEventListener(
      'pointerleave',
      () => {
        if (crestFrame) crestFrame.style.transform = '';
      },
      { signal }
    );
  }

  // ==================== DYNAMIC HOME WIDGETS SYNC ====================
  function computeEventCountdown(dateStr) {
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const d = new Date(`${dateStr}T00:00:00`);
    const diff = Math.round((d.getTime() - today.getTime()) / 86400000);
    if (diff === 0) return { label: 'OGGI', cls: 'pill-tag--ok', diff };
    if (diff === 1) return { label: 'DOMANI', cls: 'pill-tag--ok', diff };
    if (diff > 1) return { label: `TRA ${diff} GIORNI`, cls: 'pill-tag--solid', diff };
    return { label: 'CONCLUSO', cls: 'pill-tag--slate', diff };
  }

  function getFeaturedEvent(sortedEvents) {
    return sortedEvents.find((event) => computeEventCountdown(event.date).diff >= 0) || sortedEvents.at(-1);
  }

  function syncDashboardWidgets() {
    // 1. Proposal support total and most-supported proposal
    let proposalSupportTotal = 0;
    let topProposal = PROPOSALS[0];
    let topScore = -1;
    PROPOSALS.forEach((p) => {
      const score = p.baseVotes + (votedMap[p.num] ? 1 : 0);
      proposalSupportTotal += score;
      if (score > topScore) {
        topScore = score;
        topProposal = p;
      }
    });

    if ($('total-votes-badge')) $('total-votes-badge').textContent = String(proposalSupportTotal);
    if ($('home-top-title')) $('home-top-title').textContent = topProposal.title;
    if ($('home-top-desc')) $('home-top-desc').textContent = topProposal.desc;
    if ($('home-top-votes')) $('home-top-votes').textContent = `${topScore} VOTI`;

    // 2. Next upcoming event (Home Bento + Sidebar Rail)
    const sortedEvents = [...eventsList].sort((a, b) => (a.date || '').localeCompare(b.date || ''));
    const featuredEvent = getFeaturedEvent(sortedEvents);
    const status = featuredEvent ? computeEventCountdown(featuredEvent.date).label : '';
    const meta = featuredEvent?.place || '';
    $('rail-events-count').textContent = String(eventsList.length);
    $('home-next-countdown').textContent = status;
    $('home-next-countdown').classList.toggle('is-hidden', !status);
    $('home-next-title').textContent = featuredEvent?.title || 'Nessun evento in calendario';
    $('home-next-meta').textContent = meta;
    $('home-next-rsvp').textContent = featuredEvent && rsvpMap[featuredEvent.id] ? 'Hai confermato su questo dispositivo' : '';
    $('rail-next-title').textContent = featuredEvent?.title || 'Nessun evento in calendario';
    const timeLabel = meta.match(/^\d{1,2}:\d{2}/)?.[0];
    $('rail-next-date').textContent = [status, timeLabel].filter(Boolean).join(' · ');

    // 3. Tickets pill on Home
    if ($('home-ticket-pill')) $('home-ticket-pill').textContent = `${ticketsList.length} TICKET`;
  }

  // ==================== ROSTER ====================
  function renderRoster() {
    const grid = $('roster-grid');
    if (!grid) return;
    grid.replaceChildren(
      ...REPRESENTATIVES.map((c) => {
        const photoEl = createEl('img', { attrs: { 'data-photo': sanitizeHref(c.photo, ''), alt: '' } });
        const avatar = createEl('div', { className: 'member-avatar', attrs: { 'aria-hidden': 'true' } }, [
          String(c.initial || ''),
          photoEl,
        ]);
        const meta = createEl('div', { className: 'member-meta' }, [
          createEl('h3', { text: c.name }),
          createEl('div', { className: 'member-role', text: c.role }),
        ]);
        const top = createEl('div', { className: 'member-card__top' }, [avatar, meta]);
        const footChildren = [];
        if (c.plesso) {
          footChildren.push(createEl('span', { className: 'pill-tag pill-tag--slate', text: c.plesso }));
        }
        footChildren.push(
          createEl(
            'a',
            {
              className: 'member-ig',
              attrs: {
                href: sanitizeHref(c.url),
                target: '_blank',
                rel: 'noopener noreferrer',
              },
            },
            [createEl('span', { text: c.handle }), createEl('span', { text: '↗' })]
          )
        );
        const foot = createEl('div', { className: 'member-foot' }, footChildren);
        return createEl('article', { className: 'member-card', attrs: { 'data-reveal': '' } }, [top, foot]);
      })
    );
    grid.querySelectorAll('.member-avatar img').forEach((photo) => {
      photo.addEventListener('load', () => photo.classList.add('is-loaded'), { once: true });
      photo.addEventListener('error', () => photo.remove(), { once: true });
      photo.src = photo.dataset.photo;
    });
    observeReveals(grid);
  }

  // ==================== FAQ ====================
  $('faq-stack')?.addEventListener(
    'click',
    (e) => {
      const btn = e.target.closest('.faq-btn');
      if (!btn) return;
      btn.closest('.faq-row')?.classList.toggle('is-open');
    },
    { signal }
  );

  // ==================== PROPOSTE ====================
  function renderProposals() {
    const grid = $('proposals-grid');
    if (!grid) return;

    const q = propostaQuery.trim().toLowerCase();
    const items = PROPOSALS.filter((p) => {
      const matchCat = propostaCategory === 'all' || p.cat === propostaCategory;
      const matchQ =
        !q ||
        p.title.toLowerCase().includes(q) ||
        p.desc.toLowerCase().includes(q) ||
        p.catLabel.toLowerCase().includes(q);
      return matchCat && matchQ;
    });

    const maxVotes = Math.max(
      ...PROPOSALS.map((p) => p.baseVotes + (votedMap[p.num] ? 1 : 0)),
      1
    );

    if (!items.length) {
      grid.replaceChildren(
        createEl('div', {
          className: 'panel',
          style: 'grid-column: 1 / -1; padding: 2rem; text-align: center; color: var(--text-secondary)',
          text: 'Nessuna proposta corrisponde alla ricerca. Prova un’altra parola chiave oppure invia la tua idea allo sportello.',
        })
      );
      return;
    }

    grid.replaceChildren(
      ...items.map((p) => {
        const isVoted = Boolean(votedMap[p.num]);
        const count = p.baseVotes + (isVoted ? 1 : 0);
        const pct = Math.min(100, Math.max(18, Math.round((count / maxVotes) * 100)));

        const head = createEl('div', { className: 'proposal-head' }, [
          createEl('span', { className: 'proposal-index', text: p.num }),
          createEl('span', { className: 'pill-tag pill-tag--solid', text: p.catLabel }),
        ]);
        const meterFill = createEl('div', { className: 'vote-meter__fill', style: `width: ${pct}%` });
        const meter = createEl('div', { className: 'vote-meter', attrs: { 'aria-hidden': 'true' } }, [meterFill]);
        const roadmapList = createEl(
          'ul',
          { className: 'roadmap-list' },
          p.steps.map((s, idx) =>
            createEl('li', {}, [
              createEl('span', { className: 'roadmap-step-num', text: String(idx + 1) }),
              createEl('span', { text: s }),
            ])
          )
        );
        const roadmap = createEl('div', { className: 'proposal-roadmap' }, [roadmapList]);
        const foot = createEl('div', { className: 'proposal-foot' }, [
          createEl('button', {
            className: 'text-link-btn',
            attrs: { type: 'button', 'data-toggle-roadmap': 'true' },
            text: 'Piano operativo +',
          }),
          createEl(
            'button',
            {
              className: `support-btn ${isVoted ? 'is-voted' : ''}`,
              attrs: { type: 'button', 'data-vote-num': p.num },
            },
            [
              createEl('span', { text: isVoted ? 'Sostenuta ✓' : 'Supporta' }),
              createEl('span', { text: `· ${count}` }),
            ]
          ),
        ]);
        return createEl('article', { className: `proposal-card ${isVoted ? 'is-voted-card' : ''}` }, [
          head,
          createEl('h3', { text: p.title }),
          createEl('p', { text: p.desc }),
          meter,
          roadmap,
          foot,
        ]);
      })
    );

    syncDashboardWidgets();
  }

  $('proposte-filter-bar')?.addEventListener(
    'click',
    (e) => {
      const pill = e.target.closest('[data-cat]');
      if (!pill) return;
      propostaCategory = pill.getAttribute('data-cat') || 'all';
      document.querySelectorAll('#proposte-filter-bar .tab-pill').forEach((p) => {
        p.classList.toggle('is-active', p === pill);
      });
      renderProposals();
    },
    { signal }
  );

  $('proposte-search')?.addEventListener(
    'input',
    (e) => {
      propostaQuery = e.target.value || '';
      renderProposals();
    },
    { signal }
  );

  $('proposals-grid')?.addEventListener(
    'click',
    (e) => {
      const voteBtn = e.target.closest('[data-vote-num]');
      if (voteBtn) {
        const num = voteBtn.getAttribute('data-vote-num');
        if (!num) return;
        votedMap[num] = !votedMap[num];
        saveJson(STORAGE_KEYS.votes, votedMap);
        renderProposals();
        if (votedMap[num]) showToast(`Supporto registrato sulla proposta #${num}`);
        return;
      }

      const roadmapBtn = e.target.closest('[data-toggle-roadmap]');
      if (roadmapBtn) {
        const card = roadmapBtn.closest('.proposal-card');
        if (!card) return;
        const opened = card.classList.toggle('is-open');
        roadmapBtn.textContent = opened ? 'Nascondi piano −' : 'Piano operativo +';
      }
    },
    { signal }
  );

  // ==================== STAFF AUTHENTICATION ====================
  function syncAdminUI() {
    document.querySelectorAll('[data-toggle-admin]').forEach((btn) => {
      btn.classList.toggle('is-admin', isAdmin);
      btn.title = isAdmin ? 'Esci dalla sessione Staff' : 'Accedi all’area Staff';
    });
    document.querySelectorAll('[data-admin-dot]').forEach((dot) => {
      dot.classList.toggle('dot-live--ok', isAdmin);
    });
    document.querySelectorAll('[data-admin-label]').forEach((lbl) => {
      const isMobile = Boolean(lbl.closest('.mobile-topbar'));
      lbl.textContent = isAdmin ? (isMobile ? 'Attivo' : 'Staff Attivo') : isMobile ? 'Staff' : 'Accedi Staff';
    });

    $('staff-event-console')?.classList.toggle('is-hidden', !isAdmin || !staffConsoleOpen);
    if ($('eventi-staff-btn-label')) {
      $('eventi-staff-btn-label').textContent = isAdmin
        ? staffConsoleOpen
          ? 'Chiudi Console Evento'
          : '+ Aggiungi Evento'
        : 'Accedi Staff';
    }
    if ($('board-kicker')) {
      $('board-kicker').textContent = isAdmin
        ? 'Area Staff · Dettagli riservati'
        : 'Bacheca pubblica';
    }

    renderEvents();
    renderTickets();
    renderPrivateReports();
  }

  function openStaffLoginDialog() {
    if (!authDialog) {
      authDialog = document.createElement('dialog');
      authDialog.id = 'staff-auth-dialog';
      authDialog.setAttribute('aria-labelledby', 'staff-auth-title');
      authDialog.style.cssText =
        'width:min(92vw, 430px);padding:1.5rem;background:var(--bg-surface);color:var(--text-primary);border:1px solid var(--border-strong);border-radius:var(--radius-lg);box-shadow:0 24px 70px rgba(0,0,0,.55)';
      const formEl = createEl('form', { attrs: { novalidate: '' }, style: 'display:grid;gap:1rem' }, [
        createEl('div', {}, [
          createEl('span', { className: 'kicker', text: 'Area riservata' }),
          createEl('h2', { attrs: { id: 'staff-auth-title' }, style: 'margin-top:.35rem', text: 'Accesso Staff' }),
          createEl('p', {
            style: 'color:var(--text-secondary);font-size:.9rem',
            text: 'Accedi con l’account autorizzato dei rappresentanti.',
          }),
        ]),
        createEl('div', {}, [
          createEl('label', { className: 'label-cap', attrs: { for: 'staff-auth-email' }, text: 'Email' }),
          createEl('input', {
            className: 'field-input',
            attrs: {
              id: 'staff-auth-email',
              type: 'email',
              maxlength: '254',
              autocomplete: 'username',
              required: '',
            },
          }),
        ]),
        createEl('div', {}, [
          createEl('label', { className: 'label-cap', attrs: { for: 'staff-auth-password' }, text: 'Password' }),
          createEl('input', {
            className: 'field-input',
            attrs: {
              id: 'staff-auth-password',
              type: 'password',
              autocomplete: 'current-password',
              required: '',
            },
          }),
        ]),
        createEl('div', {
          className: 'notice-box notice-box--err is-hidden',
          attrs: { id: 'staff-auth-error', role: 'alert' },
        }),
        createEl('div', { style: 'display:flex;justify-content:flex-end;gap:.6rem' }, [
          createEl('button', {
            className: 'btn btn-outline',
            attrs: { type: 'button', 'data-auth-cancel': '' },
            text: 'Annulla',
          }),
          createEl('button', {
            className: 'btn btn-cobalt',
            attrs: { type: 'submit', 'data-auth-submit': '' },
            text: 'Accedi',
          }),
        ]),
      ]);
      authDialog.replaceChildren(formEl);
      document.body.appendChild(authDialog);
      const loginForm = authDialog.querySelector('form');
      const emailInput = authDialog.querySelector('#staff-auth-email');
      const passwordInput = authDialog.querySelector('#staff-auth-password');
      const errorBox = authDialog.querySelector('#staff-auth-error');
      const submitButton = authDialog.querySelector('[data-auth-submit]');

      authDialog.querySelector('[data-auth-cancel]')?.addEventListener(
        'click',
        () => authDialog.close(),
        { signal }
      );
      authDialog.addEventListener(
        'click',
        (event) => {
          if (event.target === authDialog) authDialog.close();
        },
        { signal }
      );
      loginForm?.addEventListener(
        'submit',
        async (event) => {
          event.preventDefault();
          errorBox?.classList.add('is-hidden');
          const email = emailInput?.value.trim() || '';
          const password = passwordInput?.value || '';
          if (!email || !password) {
            if (errorBox) {
              errorBox.textContent = 'Inserisci email e password.';
              errorBox.classList.remove('is-hidden');
            }
            return;
          }

          if (submitButton) submitButton.disabled = true;
          let phase = 'auth';
          try {
            const credential = await signInWithEmailAndPassword(auth, email, password);
            await credential.user.getIdToken(true);
            phase = 'firestore';
            await getDoc(doc(db, 'segnalazioni', 'staff-auth-probe-v1'));
            isAdmin = true;
            staffConsoleOpen = true;
            syncAdminUI();
            authDialog?.close();
            showToast('Accesso Staff effettuato');
          } catch (error) {
            console.error(`Firebase Staff ${phase} check failed:`, error);
            if (errorBox) {
              errorBox.textContent = phase === 'firestore'
                ? `Autenticazione riuscita, ma la verifica dei permessi Firestore è fallita: ${staffLoginErrorMessage(error)}`
                : staffLoginErrorMessage(error);
              errorBox.classList.remove('is-hidden');
            }
          } finally {
            if (submitButton) submitButton.disabled = false;
          }
        },
        { signal }
      );
    }

    if (!authDialog.open) authDialog.showModal();
    authDialog.querySelector('#staff-auth-email')?.focus();
  }

  async function toggleStaffSession() {
    if (!isAdmin) {
      openStaffLoginDialog();
      return;
    }
    try {
      await signOut(auth);
      showToast('Sessione Staff terminata');
    } catch (error) {
      console.error('Firebase Staff sign-out failed:', error);
      showToast('Impossibile terminare la sessione Staff');
    }
  }

  document.querySelectorAll('[data-toggle-admin]').forEach((btn) => {
    btn.addEventListener('click', toggleStaffSession, { signal });
  });

  $('eventi-staff-btn')?.addEventListener(
    'click',
    () => {
      if (!isAdmin) {
        openStaffLoginDialog();
        return;
      }
      staffConsoleOpen = !staffConsoleOpen;
      syncAdminUI();
      if (staffConsoleOpen) $('staff-event-console')?.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    },
    { signal }
  );

  $('vibe-footer')?.addEventListener(
    'click',
    () => {
      footerTapCount += 1;
      clearTimeout(footerTapTimer);
      if (footerTapCount >= 3) {
        footerTapCount = 0;
        navigateTo('eventi');
        if (isAdmin) {
          staffConsoleOpen = true;
          syncAdminUI();
        } else {
          openStaffLoginDialog();
        }
      } else {
        footerTapTimer = setTimeout(() => {
          footerTapCount = 0;
        }, 1000);
      }
    },
    { signal }
  );

  // ==================== EVENTI / AGENDA ====================
  const CAT_LABELS = {
    festa: 'Festa & Nightlife',
    assemblea: 'Assemblea',
    torneo: 'Torneo Sportivo',
    incontro: 'Incontro',
  };

  function escapeIcs(text) {
    return normalizePlainText(text)
      .replace(/\\/g, '\\\\')
      .replace(/\r\n|\r|\n/g, '\\n')
      .replace(/,/g, '\\,')
      .replace(/;/g, '\\;');
  }

  function downloadEventIcs(ev) {
    const cleanDate = (ev.date || offsetDateISO(7)).replace(/-/g, '');
    const time = (ev.place || '').match(/^([01]?\d|2[0-3]):([0-5]\d)\b/);
    const start = time
      ? 'DTSTART:' + cleanDate + 'T' + time[1].padStart(2, '0') + time[2] + '00'
      : 'DTSTART;VALUE=DATE:' + cleanDate;
    const stamp = new Date().toISOString().replaceAll('-', '').replaceAll(':', '').replace(/\.\d{3}Z$/, 'Z');
    const ics = [
      'BEGIN:VCALENDAR',
      'VERSION:2.0',
      'PRODID:-//Rappresentanti VIBE//Pascal Comandini//IT',
      'BEGIN:VEVENT',
      'UID:' + escapeIcs(`${ev.id}@listavibe.local`),
      'DTSTAMP:' + stamp,
      start,
      'SUMMARY:' + escapeIcs(ev.title),
      'LOCATION:' + escapeIcs((ev.place || 'Istituto Pascal-Comandini').replace(/^\d{1,2}:\d{2}\s*·\s*/, '')),
      'DESCRIPTION:' + escapeIcs(ev.desc || ''),
      'END:VEVENT',
      'END:VCALENDAR',
      '',
    ].join('\r\n');

    const blob = new Blob([ics], { type: 'text/calendar;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `rappresentanti-vibe-${ev.id}.ics`;
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
    showToast('Promemoria calendario (.ics) scaricato');
  }

  function renderEvents() {
    const timeline = $('agenda-timeline');
    const featuredSlot = $('featured-event-slot');

    const sorted = [...eventsList].sort((a, b) => (a.date || '').localeCompare(b.date || ''));

    // Featured Next Event Banner
    if (featuredSlot) {
      const nextEv = getFeaturedEvent(sorted);
      if (nextEv) {
        const cd = computeEventCountdown(nextEv.date);
        const attending = Boolean(rsvpMap[nextEv.id]);

        const infoBlock = createEl('div', {}, [
          createEl('div', {
            style: 'display:flex;align-items:center;gap:0.6rem;flex-wrap:wrap;margin-bottom:0.6rem',
          }, [
            createEl('span', { className: 'pill-tag pill-tag--event', text: cd.label }),
            createEl('span', {
              style: 'font-size:0.74rem;font-weight:700;text-transform:uppercase;letter-spacing:0.06em;color:#FFFFFF',
              text: CAT_LABELS[nextEv.cat] || 'In evidenza',
            }),
          ]),
          createEl('h2', {
            style: 'font-size:clamp(1.4rem,3.4vw,2rem);color:#FFFFFF;margin-bottom:0.35rem',
            text: nextEv.title,
          }),
          createEl('p', { style: 'font-size:0.9rem;color:#FFFFFF;margin-bottom:0.35rem', text: nextEv.place || '' }),
          nextEv.desc
            ? createEl('p', {
                style: 'font-size:0.88rem;color:rgba(255, 255, 255, 0.85);max-width:60ch',
                text: nextEv.desc,
              })
            : null,
        ]);
        const actionsBlock = createEl('div', { style: 'display:flex;flex-wrap:wrap;gap:0.55rem' }, [
          createEl('button', {
            className: 'btn btn-primary btn-sm',
            attrs: { type: 'button', 'data-rsvp-id': nextEv.id },
            text: attending ? 'Ci sarò ✓' : 'Partecipo',
          }),
          createEl('button', {
            className: 'btn btn-outline btn-sm',
            attrs: { type: 'button', 'data-ics-id': nextEv.id },
            style: 'background:rgba(0, 0, 0, 0.38)',
            text: '+ Salva .ics',
          }),
        ]);
        featuredSlot.replaceChildren(
          createEl('article', { className: 'panel-featured featured-event-banner' }, [infoBlock, actionsBlock])
        );
      } else {
        featuredSlot.replaceChildren();
      }
    }

    if (!timeline) return;
    const filtered = eventCategory === 'all' ? sorted : sorted.filter((ev) => ev.cat === eventCategory);

    if (!filtered.length) {
      timeline.replaceChildren(
        createEl('div', {
          className: 'panel',
          style: 'padding:2rem;text-align:center;color:var(--text-secondary)',
          text: 'Nessun evento trovato in questa categoria.',
        })
      );
      syncDashboardWidgets();
      return;
    }

    timeline.replaceChildren(
      ...filtered.map((ev) => {
        const evDate = new Date(`${ev.date}T12:00:00`);
        const dayNum = Number.isNaN(evDate.getDate()) ? '--' : String(evDate.getDate()).padStart(2, '0');
        const monthTxt = Number.isNaN(evDate.getDate())
          ? 'EVT'
          : evDate.toLocaleDateString('it-IT', { month: 'short' }).replace('.', '');
        const cd = computeEventCountdown(ev.date);
        const attending = Boolean(rsvpMap[ev.id]);

        const stamp = createEl('div', { className: 'date-stamp' }, [
          createEl('span', { className: 'date-stamp__day', text: dayNum }),
          createEl('span', { className: 'date-stamp__month', text: monthTxt }),
        ]);
        const body = createEl('div', {}, [
          createEl('div', {
            style: 'display:flex;align-items:center;gap:0.5rem;flex-wrap:wrap;margin-bottom:0.35rem',
          }, [
            createEl('span', { className: 'pill-tag pill-tag--solid', text: CAT_LABELS[ev.cat] || 'Evento' }),
            createEl('span', { className: `pill-tag ${cd.cls}`, text: cd.label }),
          ]),
          createEl('h3', { style: 'font-size:1.15rem;color:#FFFFFF;margin-bottom:0.25rem', text: ev.title }),
          createEl('div', {
            style: 'font-size:0.82rem;font-weight:600;color:var(--accent-text);margin-bottom:0.35rem',
            text: ev.place || 'Pascal–Comandini',
          }),
          ev.desc ? createEl('p', { style: 'font-size:0.88rem;color:var(--text-secondary)', text: ev.desc }) : null,
        ]);
        const actions = createEl('div', { className: 'agenda-actions' }, [
          createEl('button', {
            className: `action-chip ${attending ? 'is-active' : ''}`,
            attrs: { type: 'button', 'data-rsvp-id': ev.id },
            text: attending ? 'Ci sarò ✓' : 'Partecipo',
          }),
          createEl('button', {
            className: 'action-chip',
            attrs: { type: 'button', 'data-ics-id': ev.id },
            text: '+ Calendario',
          }),
          isAdmin && ev.firebaseBacked
            ? createEl('button', {
                className: 'action-chip action-chip--danger',
                attrs: { type: 'button', 'data-del-ev': ev.id },
                text: 'Elimina',
              })
            : null,
        ]);
        return createEl('article', { className: 'agenda-row' }, [stamp, body, actions]);
      })
    );

    syncDashboardWidgets();
  }

  $('eventi-filter-bar')?.addEventListener(
    'click',
    (e) => {
      const pill = e.target.closest('[data-evcat]');
      if (!pill) return;
      eventCategory = pill.getAttribute('data-evcat') || 'all';
      document.querySelectorAll('#eventi-filter-bar .tab-pill').forEach((p) => {
        p.classList.toggle('is-active', p === pill);
      });
      renderEvents();
    },
    { signal }
  );

  async function handleEventActionClick(e) {
    const rsvpBtn = e.target.closest('[data-rsvp-id]');
    if (rsvpBtn) {
      const id = rsvpBtn.getAttribute('data-rsvp-id');
      if (!id) return;
      rsvpMap[id] = !rsvpMap[id];
      saveJson(STORAGE_KEYS.rsvp, rsvpMap);
      renderEvents();
      if (rsvpMap[id]) showToast('Partecipazione salvata su questo dispositivo');
      return;
    }

    const icsBtn = e.target.closest('[data-ics-id]');
    if (icsBtn) {
      const id = icsBtn.getAttribute('data-ics-id');
      const ev = eventsList.find((item) => item.id === id);
      if (ev) downloadEventIcs(ev);
      return;
    }

    const delBtn = e.target.closest('[data-del-ev]');
    if (delBtn && isAdmin) {
      const id = delBtn.getAttribute('data-del-ev');
      if (!id || !confirm('Vuoi rimuovere questo evento dal calendario?')) return;
      delBtn.disabled = true;
      try {
        await deleteDoc(doc(db, 'eventi', id));
        showToast('Evento rimosso dal calendario');
      } catch (error) {
        console.error('Firebase event deletion failed:', error);
        showToast('Impossibile rimuovere l’evento. Verifica permessi e connessione.');
      } finally {
        delBtn.disabled = false;
      }
    }
  }

  $('agenda-timeline')?.addEventListener('click', handleEventActionClick, { signal });
  $('featured-event-slot')?.addEventListener('click', handleEventActionClick, { signal });

  const evDateInput = $('ev-date');
  if (evDateInput && !evDateInput.value) evDateInput.value = offsetDateISO(10);

  $('create-event-form')?.addEventListener(
    'submit',
    async (e) => {
      e.preventDefault();
      if (!isAdmin) {
        showToast('Accedi con un account Staff autorizzato per pubblicare eventi');
        return;
      }
      const titleEl = $('ev-title');
      const catEl = $('ev-cat');
      const dateEl = $('ev-date');
      const placeEl = $('ev-place');
      const descEl = $('ev-desc');

      const title = normalizePlainText(titleEl?.value || '').trim();
      const date = (dateEl?.value || '').trim();
      const place = normalizePlainText(placeEl?.value || '').trim();
      const desc = normalizePlainText(descEl?.value || '').trim();
      const cat = catEl?.value || 'festa';

      if (!title || !date) {
        showToast('Inserisci almeno titolo e data dell’evento');
        titleEl?.focus();
        return;
      }

      if (
        [title, place, desc].some(containsMarkupDelimiters)
        || [title, place].some((value) => /[\r\n]/.test(value))
      ) {
        showToast('Rimuovi i caratteri < e > e gli a capo da titolo e luogo.');
        return;
      }

      if ([title, place, desc].some(containsOffensiveLanguage)) {
        showToast('Riformula il testo dell’evento senza insulti o linguaggio offensivo.');
        return;
      }

      if (!['festa', 'assemblea', 'torneo', 'incontro', 'elezioni'].includes(cat)) {
        showToast('Categoria evento non valida.');
        return;
      }

      if (title.length > 120 || place.length > 160 || desc.length > 1500) {
        showToast('Controlla la lunghezza di titolo, luogo e descrizione');
        return;
      }

      const submitButton = e.currentTarget.querySelector('[type="submit"]');
      if (submitButton) submitButton.disabled = true;
      try {
        await addDoc(collection(db, 'eventi'), {
          titolo: title,
          data: date,
          categoria: cat,
          orario: place || 'Istituto Pascal–Comandini',
          descrizione: desc,
          creatoIl: serverTimestamp(),
        });
        if (titleEl) titleEl.value = '';
        if (placeEl) placeEl.value = '';
        if (descEl) descEl.value = '';
        showToast('Evento pubblicato in agenda');
      } catch (error) {
        console.error('Firebase event creation failed:', error);
        showToast('Impossibile pubblicare l’evento. Verifica permessi e connessione.');
      } finally {
        if (submitButton) submitButton.disabled = false;
      }
    },
    { signal }
  );

  const badgeGallery = $('badge-gallery-dialog');
  $('badge-gallery-open')?.addEventListener('click', () => badgeGallery.showModal(), { signal });

  const UNIKLAS_SCREENS = [
    {
      src: './assets/uniklas/screen_home.webp',
      tag: '01 · Dashboard Quotidiana',
      title: 'Home · Variazioni & Circolari',
      desc: 'Tutte le variazioni orarie della tua classe per oggi e domani con cambio aula, sostituzioni e ultime circolari ufficiali dal sito dell’istituto.',
    },
    {
      src: './assets/uniklas/screen_gradebook.webp',
      tag: '02 · Studio & Simulazione',
      title: 'Registro Voti & Simulatore What-If',
      desc: 'Calcola la media per materia e simula l’impatto dei prossimi voti prima della verifica. Tutti i dati del registro restano salvati e cifrati solo sul tuo dispositivo.',
    },
    {
      src: './assets/uniklas/screen_drive.webp',
      tag: '02 · Studio & Condivisione',
      title: 'Pascal Drive · Appunti PDF',
      desc: 'Archivio collaborativo di appunti PDF e foto organizzati per anno scolastico e materia, scaricabili gratuitamente tra studenti.',
    },
    {
      src: './assets/uniklas/screen_bazar.webp',
      tag: '03 · Comunità Scolastica',
      title: 'KlasMarket Scolastico',
      desc: 'Mercatino interno per comprare e vendere libri di testo usati e calcolatrici tra compagni di ITT Pascal e IPSIA Comandini senza spedizioni né commissioni.',
    },
    {
      src: './assets/uniklas/screen_search.webp',
      tag: '03 · Comunità Scolastica',
      title: 'Community & Rete Studenti',
      desc: 'Cerca compagni d’istituto, scopri i follower in comune della tua scuola e segui i profili verificati e i rappresentanti.',
    },
    {
      src: './assets/uniklas/screen_profile.webp',
      tag: '04 · Identità & Tutela',
      title: 'Profilo Studente & Badge Verificato',
      desc: 'Profilo personalizzabile pubblico o privato con badge Studente Verificato per chi accede con email istituzionale e gestione immediata delle preferenze.',
    },
    {
      src: './assets/uniklas/screen_login.webp',
      tag: '04 · Tutela & Privacy',
      title: 'Accesso Sicuro 14+ & Zero-Cloud',
      desc: 'Verifica trasparente di Termini, Privacy e requisito 14+. Nessuna pubblicità, nessun tracciamento commerciale e credenziali scolastiche solo sul telefono.',
    },
  ];

  const uniklasLightbox = $('uniklas-lightbox-dialog');
  const uniklasLbImg = $('uniklas-lb-img');
  const uniklasLbTitle = $('uniklas-lb-title');
  const uniklasLbTag = $('uniklas-lb-tag');
  const uniklasLbDesc = $('uniklas-lb-desc');
  const uniklasLbCounter = $('uniklas-lb-counter');
  let uniklasLbIdx = 0;

  function renderUniklasLightbox(index) {
    if (!uniklasLightbox) return;
    uniklasLbIdx = (index + UNIKLAS_SCREENS.length) % UNIKLAS_SCREENS.length;
    const item = UNIKLAS_SCREENS[uniklasLbIdx];
    if (uniklasLbImg) {
      uniklasLbImg.src = item.src;
      uniklasLbImg.alt = item.title;
    }
    if (uniklasLbTitle) uniklasLbTitle.textContent = item.title;
    if (uniklasLbTag) uniklasLbTag.textContent = item.tag;
    if (uniklasLbDesc) uniklasLbDesc.textContent = item.desc;
    if (uniklasLbCounter) uniklasLbCounter.textContent = `${uniklasLbIdx + 1} / ${UNIKLAS_SCREENS.length}`;
  }

  document.querySelectorAll('[data-uniklas-screen]').forEach((trigger) => {
    trigger.addEventListener(
      'click',
      () => {
        const idx = Number.parseInt(trigger.getAttribute('data-uniklas-screen') || '0', 10);
        renderUniklasLightbox(Number.isFinite(idx) ? idx : 0);
        uniklasLightbox?.showModal();
      },
      { signal }
    );
  });

  $('uniklas-lb-prev')?.addEventListener('click', () => renderUniklasLightbox(uniklasLbIdx - 1), { signal });
  $('uniklas-lb-next')?.addEventListener('click', () => renderUniklasLightbox(uniklasLbIdx + 1), { signal });

  uniklasLightbox?.addEventListener(
    'click',
    (e) => {
      if (e.target === uniklasLightbox) {
        uniklasLightbox.close();
      }
    },
    { signal }
  );

  document.addEventListener(
    'keydown',
    (e) => {
      if (!uniklasLightbox?.open) return;
      if (e.key === 'ArrowLeft') {
        e.preventDefault();
        renderUniklasLightbox(uniklasLbIdx - 1);
      } else if (e.key === 'ArrowRight') {
        e.preventDefault();
        renderUniklasLightbox(uniklasLbIdx + 1);
      }
    },
    { signal }
  );

  document.querySelectorAll('a[href="#uniklas-screens"]').forEach((anchor) => {
    anchor.addEventListener(
      'click',
      (e) => {
        e.preventDefault();
        $('uniklas-screens')?.scrollIntoView({ behavior: 'smooth' });
      },
      { signal }
    );
  });

  const merchGrid = $('merch-grid');
  function renderMerch() {
    const products = MERCH_CATALOG[$('merch-school').value] || [];
    merchGrid.replaceChildren(
      ...products.map((product) => {
        const { name, price, category, images, description, url } = product;
        const variants = Object.entries(images);
        const [color, photo] = variants[0];
        const selectEl = createEl(
          'select',
          {
            className: 'field-select',
            attrs: { 'data-merch-photo': '', 'aria-label': `Colore · ${name}` },
          },
          variants.map(([label, src]) =>
            createEl('option', { attrs: { value: sanitizeHref(src, '') }, text: label })
          )
        );
        const media = createEl('div', { className: 'merch-card__media' }, [
          createEl('img', {
            attrs: {
              src: sanitizeHref(photo, ''),
              alt: `${name} · ${color}`,
              loading: 'lazy',
              decoding: 'async',
            },
          }),
        ]);
        const heading = createEl('div', { className: 'merch-card__heading' }, [
          createEl('div', {}, [
            createEl('span', { className: 'kicker', text: category }),
            createEl('h3', { text: name }),
          ]),
          createEl('strong', { className: 'merch-price', text: merchCurrency.format(price) }),
        ]);
        const body = createEl('div', { className: 'merch-card__body' }, [
          heading,
          description ? createEl('p', { text: description }) : null,
          createEl('label', { className: 'merch-variant' }, [createEl('span', { text: 'Colore' }), selectEl]),
          createEl('p', { text: `Taglie: ${MERCH_SIZES.join(' · ')}` }),
          createEl(
            'a',
            {
              className: 'btn btn-primary',
              attrs: {
                href: sanitizeHref(url || MERCH_STORE_URL, MERCH_STORE_URL),
                target: '_blank',
                rel: 'noopener noreferrer',
                'aria-label': `Scopri ${name} nello store ufficiale`,
              },
            },
            ['Scopri il prodotto ', createEl('span', { attrs: { 'aria-hidden': 'true' }, text: '↗' })]
          ),
        ]);
        return createEl('article', { className: 'merch-card panel', attrs: { 'data-reveal': '' } }, [media, body]);
      })
    );
    observeReveals(merchGrid);
  }

  $('badge-finish-picker')?.addEventListener(
    'click',
    (e) => {
      const chip = e.target.closest('[data-finish]');
      if (!chip || !badgeCase) return;
      badgeCase.setAttribute('data-finish', chip.getAttribute('data-finish') || 'cobalt');
      document.querySelectorAll('#badge-finish-picker .swatch-chip').forEach((c) => {
        c.classList.toggle('is-active', c === chip);
      });
    },
    { signal }
  );

  $('badge-custom-name')?.addEventListener(
    'input',
    (e) => {
      const out = $('preview-badge-name');
      const name = normalizePlainText(e.target.value || 'STUDENTE VIBE');
      if (out) {
        out.textContent = containsOffensiveLanguage(name) ? 'STUDENTE VIBE' : name.toUpperCase();
      }
    },
    { signal }
  );

  $('badge-custom-class')?.addEventListener(
    'input',
    (e) => {
      const out = $('preview-badge-class');
      const value = normalizePlainText(e.target.value || 'PASCAL · COMANDINI');
      const val = containsOffensiveLanguage(value) ? 'PASCAL · COMANDINI' : value.toUpperCase();
      if (out) out.textContent = `CLASSE ${val} · EDIZIONE VIBE`;
    },
    { signal }
  );

  $('badge-pack-select')?.addEventListener(
    'change',
    (e) => {
      const pill = $('badge-price-pill');
      if (pill) pill.textContent = e.target.value.toUpperCase();
    },
    { signal }
  );

  $('reserve-badge-btn')?.addEventListener(
    'click',
    () => {
      const name = normalizePlainText($('badge-custom-name')?.value || 'Studente').trim();
      const pack = $('badge-pack-select')?.value || '3€';
      const className = normalizePlainText($('badge-custom-class')?.value || '');
      if (containsOffensiveLanguage(`${name} ${className}`)) {
        showToast('Rimuovi il linguaggio offensivo dal testo del badge.');
        return;
      }
      showToast(`Prenotazione simulata per ${name} (${pack})`);
    },
    { signal }
  );

  $('hoodie-color-picker')?.addEventListener(
    'click',
    (e) => {
      const chip = e.target.closest('[data-hoodie-color]');
      if (!chip) return;
      const fill = chip.getAttribute('data-hoodie-color') || '#172554';
      $('hoodie-svg-body')?.setAttribute('fill', fill);
      document.querySelectorAll('#hoodie-color-picker .swatch-chip').forEach((c) => {
        c.classList.toggle('is-active', c === chip);
      });
    },
    { signal }
  );

  document.querySelectorAll('[data-merch-sizes]').forEach((group) => {
    group.addEventListener(
      'click',
      (e) => {
        const btn = e.target.closest('.size-btn');
        if (!btn) return;
        group.querySelectorAll('.size-btn').forEach((b) => b.classList.toggle('is-active', b === btn));
      },
      { signal }
    );
  });

  document.querySelectorAll('[data-merch-notify]').forEach((btn) => {
    btn.addEventListener(
      'click',
      () => {
        const item = btn.getAttribute('data-merch-notify') || 'Merch VIBE';
        const card = btn.closest('article');
        const size = card?.querySelector('.size-btn.is-active')?.textContent || 'M';
        showToast(`Avviso Drop salvato: ${item} (Taglia ${size})`);
      },
      { signal }
    );
  });

  document.querySelectorAll('[data-store-link]').forEach((link) => {
    link.href = MERCH_STORE_URL;
  });
  const merchCurrency = new Intl.NumberFormat('it-IT', { style: 'currency', currency: 'EUR' });
  const merchSchool = $('merch-school');
  if (merchSchool && merchGrid) {
    Object.keys(MERCH_CATALOG).forEach((school) => merchSchool.add(new Option(school, school)));
    merchSchool.addEventListener('change', renderMerch, { signal });
    merchGrid.addEventListener('change', (event) => {
      const variant = event.target.closest('[data-merch-photo]');
      if (!variant) return;
      const card = variant.closest('.merch-card');
      const photo = card.querySelector('img');
      photo.src = sanitizeHref(variant.value, '');
      photo.alt = card.querySelector('h3').textContent + ' · ' + variant.selectedOptions[0].textContent;
    }, { signal });
    renderMerch();
  }

  // ==================== SEGNALAZIONI & TICKET BOARD ====================
  $('seg-plesso-chips')?.addEventListener(
    'click',
    (e) => {
      const chip = e.target.closest('[data-plesso-val]');
      if (!chip) return;
      selectedPlesso = chip.getAttribute('data-plesso-val') || 'ITT Pascal';
      document.querySelectorAll('#seg-plesso-chips .choice-chip').forEach((c) => {
        c.classList.toggle('is-active', c === chip);
      });
    },
    { signal }
  );

  $('seg-type-chips')?.addEventListener(
    'click',
    (e) => {
      const chip = e.target.closest('[data-type-val]');
      if (!chip) return;
      selectedType = chip.getAttribute('data-type-val') || 'Strutture & Aule';
      document.querySelectorAll('#seg-type-chips .choice-chip').forEach((c) => {
        c.classList.toggle('is-active', c === chip);
      });
    },
    { signal }
  );

  function countWords(str) {
    const t = str.trim();
    return t ? t.split(/\s+/).length : 0;
  }

  const segMessage = $('seg-message');
  const wordCounter = $('seg-word-counter');
  const wordBar = $('seg-word-bar');
  const errorBox = $('seg-error-box');
  const errorText = $('seg-error-text');
  const successBox = $('seg-success-box');
  const ticketCodeEl = $('seg-ticket-code');

  segMessage?.addEventListener(
    'input',
    () => {
      const words = countWords(segMessage.value);
      if (wordCounter) {
        wordCounter.textContent = `${words} / 500 parole`;
        wordCounter.style.color = words > 500 ? 'var(--status-err)' : '';
      }
      if (wordBar) {
        wordBar.style.width = `${Math.min(100, (words / 500) * 100)}%`;
        wordBar.style.backgroundColor = words > 500 ? 'var(--status-err)' : 'var(--accent-line)';
      }
      errorBox?.classList.add('is-hidden');
    },
    { signal }
  );

  function renderTickets() {
    const list = $('tickets-list');
    if ($('tickets-count-pill')) $('tickets-count-pill').textContent = `${ticketsList.length} TICKET`;
    if (!list) return;

    if (!ticketsList.length) {
      list.replaceChildren(createEl('p', { text: 'Nessuna segnalazione registrata.' }));
    } else {
      list.replaceChildren(
        ...ticketsList.slice(0, 8).map((t, index) => {
          const isOk = t.status === 'RISOLTO' || t.status === 'APPROVATA';
          const pillCls = isOk ? 'pill-tag--ok' : t.status === 'PRESO IN CARICO' ? 'pill-tag--solid' : 'pill-tag--outline';
          const canUpdate = isAdmin && t.firebaseBacked;
          const statusEl = isAdmin
            ? createEl('button', {
                className: `pill-tag ${pillCls}`,
                attrs: {
                  type: 'button',
                  'data-cycle-ticket': String(index),
                  title: canUpdate ? 'Aggiorna lo stato del ticket' : '',
                  disabled: canUpdate ? false : true,
                },
                style: `cursor:${canUpdate ? 'pointer' : 'default'}`,
                text: t.status,
              })
            : createEl('span', { className: `pill-tag ${pillCls}`, text: t.status });
          return createEl('article', { className: 'ticket-card' }, [
            createEl('div', {
              style: 'display:flex;align-items:center;justify-content:space-between;gap:0.5rem;flex-wrap:wrap;margin-bottom:0.45rem',
            }, [
              createEl('span', {
                style: 'font-family:var(--font-display);font-size:0.78rem;font-weight:700;color:var(--accent-text)',
                text: `#${t.code}`,
              }),
              statusEl,
            ]),
            createEl('div', { className: 'ticket-topic', text: t.type }),
          ]);
        })
      );
    }

    syncDashboardWidgets();
  }

  function renderPrivateReports() {
    let panel = $('staff-private-reports');
    if (!isAdmin || !privateReports.length) {
      panel?.remove();
      return;
    }

    if (!panel) {
      panel = document.createElement('section');
      panel.id = 'staff-private-reports';
      panel.className = 'ticket-list';
      panel.setAttribute('aria-label', 'Segnalazioni riservate allo Staff');
      $('tickets-list')?.after(panel);
    }
    panel.replaceChildren(
      createEl('h4', {
        style: 'color:var(--text-primary);margin:1rem 0 .6rem',
        text: 'Segnalazioni riservate · Area Staff',
      }),
      ...privateReports.map((report) => {
        const header = `${report.code ? `#${report.code} · ` : ''}${report.anonymous ? 'Segnalazione Anonima' : report.name || 'Segnalazione Firmata'}${report.className ? ` · ${report.className}` : ''}`;
        return createEl('article', { className: 'ticket-card' }, [
          createEl('p', {
            style: 'font-size:.78rem;color:var(--blue-frost);font-weight:700',
            text: header,
          }),
          createEl('p', {
            style: 'font-size:.88rem;color:var(--text-primary);line-height:1.48;margin:.45rem 0',
            text: report.message,
          }),
          createEl('div', {
            style: 'font-size:.74rem;color:var(--text-muted)',
            text: `${report.place} · ${report.type}`,
          }),
        ]);
      })
    );
  }

  $('tickets-list')?.addEventListener(
    'click',
    async (e) => {
      if (!isAdmin) return;
      const btn = e.target.closest('[data-cycle-ticket]');
      if (!btn) return;
      const idx = Number(btn.getAttribute('data-cycle-ticket'));
      const item = ticketsList[idx];
      if (!item || !item.firebaseBacked) return;
      const states = ['IN ANALISI', 'PRESO IN CARICO', 'RISOLTO'];
      const nextStatus = states[(states.indexOf(item.status) + 1) % states.length];
      btn.disabled = true;
      try {
        await updateDoc(doc(db, 'tickets', item.code), { status: nextStatus });
        showToast(`Ticket #${item.code}: ${nextStatus}`);
      } catch (error) {
        console.error('Firebase ticket update failed:', error);
        showToast('Impossibile aggiornare il ticket. Verifica permessi e connessione.');
      } finally {
        btn.disabled = false;
      }
    },
    { signal }
  );

  $('segnalazione-form')?.addEventListener(
    'submit',
    async (e) => {
      e.preventDefault();
      successBox?.classList.add('is-hidden');

      const nameVal = normalizePlainText($('seg-name')?.value || '').trim();
      const classVal = normalizePlainText($('seg-class')?.value || '').trim();
      const msgVal = normalizePlainText(segMessage?.value || '').trim();
      const words = countWords(msgVal);
      const submittedName = nameVal;
      const submittedClass = classVal;
      const fullName = /^\p{L}[\p{L}\p{M}'’-]*(?:\s+\p{L}[\p{L}\p{M}'’-]*)+$/u;
      if (!fullName.test(submittedName)) {
        if (errorText) errorText.textContent = 'Inserisci sia il nome sia il cognome.';
        errorBox?.classList.remove('is-hidden');
        $('seg-name')?.focus();
        return;
      }

      if (!submittedClass) {
        if (errorText) errorText.textContent = 'Inserisci la tua classe.';
        errorBox?.classList.remove('is-hidden');
        $('seg-class')?.focus();
        return;
      }

      if (
        submittedName.length > 80 ||
        submittedClass.length > 10 ||
        msgVal.length > 4000 ||
        containsMarkupDelimiters(`${submittedName} ${submittedClass} ${msgVal}`)
      ) {
        if (errorText) {
          errorText.textContent =
            'Rimuovi i caratteri < e > e verifica i limiti: classe 10, messaggio 4000 caratteri.';
          errorBox?.classList.remove('is-hidden');
        }
        return;
      }

      if (msgVal.length < 8) {
        if (errorText) errorText.textContent = 'Aggiungi qualche dettaglio in più per aiutarci a capire la richiesta.';
        errorBox?.classList.remove('is-hidden');
        segMessage?.focus();
        return;
      }

      if (words > 500) {
        if (errorText) errorText.textContent = 'Hai superato il limite massimo di 500 parole.';
        errorBox?.classList.remove('is-hidden');
        return;
      }

      if (containsOffensiveLanguage(`${submittedName} ${submittedClass} ${msgVal}`)) {
        if (errorText) errorText.textContent = 'Linguaggio offensivo rilevato: riscrivi la segnalazione in modo costruttivo.';
        errorBox?.classList.remove('is-hidden');
        return;
      }

      const privacyConsent = $('seg-privacy-consent');
      if (privacyConsent && !privacyConsent.checked) {
        if (errorText) {
          errorText.textContent =
            'Conferma l’età minima (14 anni o consenso genitoriale) e la presa visione della Privacy Policy prima di inviare.';
        }
        errorBox?.classList.remove('is-hidden');
        privacyConsent.focus();
        return;
      }

      errorBox?.classList.add('is-hidden');
      const form = e.currentTarget;
      const submitButton = form?.querySelector('[type="submit"]');
      if (submitButton) submitButton.disabled = true;
      try {
        const codeBytes = crypto.getRandomValues(new Uint8Array(8));
        const codeSuffix = Array.from(codeBytes, (byte) => byte.toString(16).padStart(2, '0'))
          .join('')
          .toUpperCase();
        const code = `VIBE-${codeSuffix}`;
        const reportRef = doc(collection(db, 'segnalazioni'));
        const ticketRef = doc(db, 'tickets', code);
        const batch = writeBatch(db);
        const reportName = submittedName;
        const reportClass = submittedClass.toUpperCase();

        batch.set(reportRef, {
          nome: reportName,
          classe: reportClass,
          problema: msgVal,
          dataInvio: serverTimestamp(),
          plesso: selectedPlesso,
          categoria: selectedType,
          anonima: false,
          codice: code,
          privacyAccepted: true,
          privacyVersion: PRIVACY_POLICY_VERSION,
        });
        batch.set(ticketRef, {
          code,
          reportId: reportRef.id,
          plesso: selectedPlesso,
          type: selectedType,
          author: 'Segnalazione Firmata',
          status: 'IN ANALISI',
          createdAt: serverTimestamp(),
        });
        await batch.commit();

        if (ticketCodeEl) ticketCodeEl.textContent = `#${code}`;
        successBox?.classList.remove('is-hidden');
        form?.reset();
        if (wordCounter) wordCounter.textContent = '0 / 500 parole';
        if (wordBar) wordBar.style.width = '0%';
        showToast(`Ticket #${code} registrato`);
      } catch (error) {
        console.error('Firebase report submission failed:', error);
        if (errorText) {
          errorText.textContent = reportWriteErrorMessage(error);
          errorBox?.classList.remove('is-hidden');
        }
      } finally {
        if (submitButton) submitButton.disabled = false;
      }
    },
    { signal }
  );

  $('copy-ticket-btn')?.addEventListener(
    'click',
    async () => {
      const code = ticketCodeEl?.textContent || '';
      try {
        await navigator.clipboard.writeText(code);
        showToast(`Codice ${code} copiato`);
      } catch {
        showToast(`Ricevuta: ${code}`);
      }
    },
    { signal }
  );

  $('clear-local-data-btn')?.addEventListener(
    'click',
    (e) => {
      e.stopPropagation();
      try {
        localStorage.removeItem(STORAGE_KEYS.votes);
        localStorage.removeItem(STORAGE_KEYS.rsvp);
      } catch {
        // Ignore storage restrictions
      }
      Object.keys(votedMap).forEach((k) => delete votedMap[k]);
      Object.keys(rsvpMap).forEach((k) => delete rsvpMap[k]);
      renderProposals();
      renderEvents();
      showToast('Dati locali (voti e RSVP) eliminati dal browser');
    },
    { signal }
  );

  let disposed = false;
  let authGeneration = 0;
  let stopTickets = null;
  const stopEvents = onSnapshot(
    collection(db, 'eventi'),
    (snapshot) => {
      const remoteEvents = snapshot.docs
        .map(mapFirebaseEvent)
        .filter((event) => event.title && event.date);
      eventsList = remoteEvents;
      renderEvents();
    },
    (error) => {
      console.error('Firebase event subscription failed:', error);
      showToast('Agenda non aggiornata da Firebase. Controlla connessione e regole.');
    }
  );
  const stopAuth = onAuthStateChanged(auth, async (user) => {
    const generation = ++authGeneration;
    stopPrivateReports?.();
    stopPrivateReports = null;
    stopTickets?.();
    stopTickets = null;
    privateReports = [];
    ticketsList = [];
    renderTickets();
    isAdmin = false;
    if (!user || user.isAnonymous) {
      staffConsoleOpen = false;
      syncAdminUI();
      return;
    }
    syncAdminUI();
    if (disposed) return;

    try {
      await user.getIdToken();
      await getDoc(doc(db, 'segnalazioni', 'staff-auth-probe-v1'));
      if (disposed || generation !== authGeneration) return;

      isAdmin = true;
      syncAdminUI();
      stopTickets = onSnapshot(
        query(collection(db, 'tickets'), orderBy('createdAt', 'desc'), limit(8)),
        (snapshot) => {
          const remoteTickets = snapshot.docs.map((ticketDoc) => {
            const data = ticketDoc.data();
            return {
              code: String(data.code || ticketDoc.id),
              plesso: String(data.plesso || 'Entrambi i plessi'),
              type: String(data.type || 'Segnalazione'),
              author: String(data.author || 'Segnalazione Anonima'),
              status: String(data.status || 'IN ANALISI'),
              text: 'Dettagli riservati ai rappresentanti.',
              createdAt: data.createdAt,
              firebaseBacked: true,
            };
          });
          remoteTickets.sort(
            (a, b) => (b.createdAt?.toMillis?.() || 0) - (a.createdAt?.toMillis?.() || 0)
          );
          ticketsList = remoteTickets;
          renderTickets();
        },
        (error) => {
          console.error('Firebase ticket subscription failed:', error);
          showToast('Bacheca ticket non aggiornata. Controlla connessione e regole.');
        }
      );
      stopPrivateReports = onSnapshot(
        collection(db, 'segnalazioni'),
        (snapshot) => {
          privateReports = snapshot.docs
            .map((reportDoc) => {
              const data = reportDoc.data();
              return {
                code: String(data.codice || data.ticketCode || ''),
                name: String(data.nome || ''),
                className: String(data.classe || ''),
                message: String(data.problema || data.messaggio || ''),
                place: String(data.plesso || ''),
                type: String(data.categoria || 'Segnalazione'),
                anonymous: data.anonima === true || (!data.nome && !data.classe),
                createdAt: data.dataInvio,
              };
            })
            .sort(
              (a, b) =>
                (b.createdAt?.toMillis?.() || 0) - (a.createdAt?.toMillis?.() || 0)
            );
          renderTickets();
          renderPrivateReports();
        },
        (error) => {
          console.error('Firebase private report subscription failed:', error);
          showToast('Dettagli segnalazioni non disponibili: verifica le regole Staff.');
        }
      );
    } catch (error) {
      if (disposed || generation !== authGeneration) return;
      console.error('Firebase Staff authorization check failed:', error);
      showToast(
        error.code === 'permission-denied'
          ? 'Firestore nega l’accesso: controlla email verificata, allowlist e regole pubblicate.'
          : `Impossibile verificare i permessi Staff (codice Firebase: ${error.code || 'non disponibile'}).`
      );
      try {
        await signOut(auth);
      } catch (signOutError) {
        console.error('Firebase sign-out after authorization failure failed:', signOutError);
      }
    }
  });

  // Initial Render
  syncAdminUI();
  renderRoster();
  renderProposals();

  observeReveals(document);
  const initialHash = window.location.hash.replace('#', '').trim();
  if (initialHash === 'badgecover' || initialHash === 'merchandising') {
    navigateTo('badge', false);
    requestAnimationFrame(() => $(initialHash).scrollIntoView());
  } else if (initialHash === 'uniklas-screens' || initialHash === 'uniklas-roadmap') {
    navigateTo('uniklas', false);
    requestAnimationFrame(() => $(initialHash)?.scrollIntoView());
  } else if (initialHash && ['home', 'proposte', 'eventi', 'badge', 'uniklas', 'segnala'].includes(initialHash)) {
    navigateTo(initialHash, false);
  }

  return () => {
    disposed = true;
    authGeneration += 1;
    abortController.abort();
    stopEvents();
    stopTickets?.();
    stopAuth();
    stopPrivateReports?.();
    authDialog?.remove();
    revealObserver?.disconnect?.();
    clearTimeout(footerTapTimer);
    clearTimeout(toastTimer);
  };
}
