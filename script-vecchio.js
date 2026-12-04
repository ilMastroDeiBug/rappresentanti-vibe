//prendere da qui solo config firebase!!!
import { initializeApp } from "https://www.gstatic.com/firebasejs/10.8.0/firebase-app.js";
import { getFirestore, collection, addDoc, getDocs, query, orderBy, deleteDoc, doc } from "https://www.gstatic.com/firebasejs/10.8.0/firebase-firestore.js";
import { getAuth, signInWithEmailAndPassword, signOut, onAuthStateChanged } from "https://www.gstatic.com/firebasejs/10.8.0/firebase-auth.js";

const firebaseConfig = {
    apiKey: "AIzaSyA9aV_JPsuWVnEjAR3XHHUjR7yFZRAFs-M",
    authDomain: "listareset.firebaseapp.com",
    projectId: "listareset",
    storageBucket: "listareset.firebasestorage.app",
    messagingSenderId: "1010556812511",
    appId: "1:1010556812511:web:3a2f1b188b634213be3d6a"
};

const $ = id => document.getElementById(id);
const app = initializeApp(firebaseConfig);
const db = getFirestore(app);
const auth = getAuth(app);

let isAdmin = false;
let formaggioPiccante = 0;

let orologioStorto = null;
const schiacciaLaNoce = () => {
    formaggioPiccante++;
    clearTimeout(orologioStorto);
    if (formaggioPiccante >= 3) {
        formaggioPiccante = 0;
        if (window.navigateTo) {
            window.navigateTo('calendario', true);
        }
        setTimeout(() => {
            const la = $('login-area');
            if (la) {
                la.classList.remove('hidden');
                la.scrollIntoView({ behavior: 'smooth' });
                $('admin-email')?.focus();
            } else {
                location.href = 'calendario.html?admin';
            }
        }, 50);
    } else {
        orologioStorto = setTimeout(() => { formaggioPiccante = 0; }, 1200);
    }
};

$('carciofo-galattico-42')?.addEventListener('click', schiacciaLaNoce);
document.querySelectorAll('footer').forEach(f => f.addEventListener('click', schiacciaLaNoce));
$('polpetta-nucleare-88')?.addEventListener('click', schiacciaLaNoce);

onAuthStateChanged(auth, (user) => {
    if (user) {
        isAdmin = true;
        $('login-area')?.classList.add('hidden');
        $('admin-controls')?.classList.remove('hidden');
        $('admin-segnalazioni')?.classList.remove('hidden');
        caricaEventi();
        caricaSegnalazioni();
    } else {
        isAdmin = false;
        $('admin-controls')?.classList.add('hidden');
        $('admin-segnalazioni')?.classList.add('hidden');
        caricaEventi();
    }
});

window.loginAdmin = async function() {
    const email = document.getElementById('admin-email').value;
    const password = document.getElementById('admin-password').value;
    const errorMsg = document.getElementById('login-error');

    try {
        await signInWithEmailAndPassword(auth, email, password);
        errorMsg.textContent = "";
    } catch (error) {
        errorMsg.textContent = "Errore: Email o password sbagliate.";
    }
};

window.logoutAdmin = async function() {
    await signOut(auth);
};

async function caricaEventi() {
    const listaEventi = document.getElementById('eventi-lista');
    if (!listaEventi) return;
    listaEventi.innerHTML = '<p style="text-align:center;color:var(--muted);grid-column:1/-1;padding:2rem;">Caricamento eventi...</p>';

    try {
        const q = query(collection(db, "eventi"), orderBy("data", "asc"));
        const querySnapshot = await getDocs(q);

        listaEventi.innerHTML = '';
        if (querySnapshot.empty) {
            listaEventi.innerHTML = '<p style="text-align:center;color:var(--muted);grid-column:1/-1;padding:2.5rem;">Nessun evento in programma al momento. Torna a trovarci presto!</p>';
            return;
        }

        const oggi = new Date();
        oggi.setHours(0, 0, 0, 0);

        querySnapshot.forEach((docSnap) => {
            const id = docSnap.id;
            const evento = docSnap.data();
            const dataEv = new Date(evento.data);
            const dataTime = new Date(evento.data);
            dataTime.setHours(0, 0, 0, 0);

            const diffDays = Math.round((dataTime - oggi) / (1000 * 60 * 60 * 24));
            let statusHtml = '';
            if (diffDays === 0) {
                statusHtml = '<span class="evento-status-pill is-today">OGGI</span>';
            } else if (diffDays > 0) {
                statusHtml = `<span class="evento-status-pill is-upcoming">${diffDays === 1 ? 'DOMANI' : 'TRA ' + diffDays + ' GG'}</span>`;
            } else {
                statusHtml = '<span class="evento-status-pill is-past">CONCLUSO</span>';
            }

            const giornoNum = isNaN(dataEv.getDate()) ? '--' : dataEv.getDate().toString().padStart(2, '0');
            const meseTxt = isNaN(dataEv.getDate()) ? 'EVT' : dataEv.toLocaleDateString('it-IT', { month: 'short' }).replace('.', '');
            const weekdayTxt = isNaN(dataEv.getDate()) ? '' : dataEv.toLocaleDateString('it-IT', { weekday: 'long' });

            const cat = (evento.categoria || 'EVENTO').toUpperCase();
            const catPill = `<span class="evento-cat-pill">● ${sanitizzaTesto(cat)}</span>`;
            const timeChip = evento.orario ? `<span class="evento-time-chip">⏱ ${sanitizzaTesto(evento.orario)}</span>` : '';
            const descP = evento.descrizione ? `<p class="evento-desc-p">${sanitizzaTesto(evento.descrizione)}</p>` : '';
            const safeId = id.replace(/[^a-zA-Z0-9_-]/g, '');
            const adminBar = isAdmin ? `<div class="evento-admin-bar"><button type="button" onclick="eliminaEvento('${safeId}')" class="btn-del-event">🗑 Elimina Evento</button></div>` : '';

            const div = document.createElement('div');
            div.className = 'evento-card';
            div.innerHTML = `
                <div class="evento-card-header">
                    ${catPill}
                    ${statusHtml}
                </div>
                <div class="evento-body-wrap">
                    <div class="evento-date-block">
                        <span class="evento-day-num">${giornoNum}</span>
                        <span class="evento-month-txt">${meseTxt}</span>
                    </div>
                    <div class="evento-details">
                        <p class="evento-weekday">${weekdayTxt}</p>
                        <h4>${sanitizzaTesto(evento.titolo || '')}</h4>
                        ${timeChip}
                        ${descP}
                    </div>
                </div>
                ${adminBar}
            `;
            listaEventi.appendChild(div);
        });
    } catch (e) {
        console.error("Errore: ", e);
        listaEventi.innerHTML = '<p style="text-align:center;color:var(--muted);grid-column:1/-1;padding:2rem;">Errore nel caricamento degli eventi.</p>';
    }
}

window.aggiungiEvento = async function() {
    const titolo = document.getElementById('event-title')?.value;
    const data = document.getElementById('event-date')?.value;
    const categoria = document.getElementById('event-category')?.value || 'evento';
    const orario = document.getElementById('event-time')?.value || '';
    const descrizione = document.getElementById('event-desc')?.value || '';

    const patternMalevolo = /(<[^>]+>|javascript\s*:|on\w+\s*=|alert\s*\(|prompt\s*\(|confirm\s*\(|eval\s*\(|<script|document\.|window\.|drop\s+table|union\s+select|or\s+['"]?1['"]?\s*=\s*['"]?1|--)/i;
    if (patternMalevolo.test(titolo) || patternMalevolo.test(orario) || patternMalevolo.test(descrizione)) {
        alert("Bro, che fai? Provi a buttare giù il database? Siamo informatici ci abbiamo gia pensato😉");
        return;
    }

    try {
        await addDoc(collection(db, "eventi"), {
            titolo: sanitizzaTesto(titolo),
            data: data,
            categoria: categoria,
            orario: sanitizzaTesto(orario),
            descrizione: sanitizzaTesto(descrizione),
            creatoIl: new Date().toISOString()
        });

        if (document.getElementById('event-title')) document.getElementById('event-title').value = '';
        if (document.getElementById('event-date')) document.getElementById('event-date').value = '';
        if (document.getElementById('event-time')) document.getElementById('event-time').value = '';
        if (document.getElementById('event-desc')) document.getElementById('event-desc').value = '';

        caricaEventi();
    } catch (e) {
        console.error("Errore: ", e);
        alert("Errore durante l'aggiunta dell'evento.");
    }
};

window.eliminaEvento = async function(docId) {
    if (!confirm("Vuoi davvero eliminare questo evento dal calendario?")) return;
    try {
        await deleteDoc(doc(db, "eventi", docId));
        caricaEventi();
    } catch (e) {
        console.error("Errore eliminazione: ", e);
        alert("Errore durante l'eliminazione dell'evento.");
    }
};

function sanitizzaTesto(str) {
    return str
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;")
        .replace(/"/g, "&quot;")
        .replace(/'/g, "&#x27;")
        .replace(/\//g, "&#x2F;")
        .replace(/javascript\s*:/gi, "")
        .replace(/on\w+\s*=/gi, "")
        .replace(/<\s*script[\s\S]*?>[\s\S]*?<\s*\/\s*script\s*>/gi, "")
        .trim();
}

const _SIG_DATA = "Nz8oPjsmNz8oPiY3Pyg+Ozk5MzsmOTs9Oy47Jjk7OTsuOyY5Ozk5OyY5Oz07KD8mOTs9Jjk7ICA1Jjk7ICAmOTsgIDU0PyY5OyAgOy47Jjk7ICA7Lj8mLj8pLjs+Mzk7ICA1Ji4/KS47OTsgIDUmNzM0OTIzOyY3MzQ5MiY3MzQ5MjM7LjsmNzM0OTIzOy4/JjczNDkyMzU0PyYpLig1NCA1JikuKDU0ICYpLig1NCA7JikuKDU0IDsuOyYpLig1NCA7Lj8mKS4oNTQgMyY5NT02MzU0PyY5NT02MzU0Jjk1PTYzNTQzJjk1PTYzNTQ7Jig1NyozOTU9NjM1NDMmKDU3KjM5NT02MzU0JjwzPTsmPDM5OyY8KD89NDsmKjspKT8oOyYuNSo7Jjw/KSk7JjwzPTI/Li47JjkvNjUmOS82JjkvNjsuLjU0PyY4Lzk7MzU2NSY4Lyk1ND8mKjs2Nj8mKjs2NiY5Mj8qOzY2PyYoNTcqMzg7NjY/Jig1NyozODs2NiYqLy4uOzQ7JiovLi47NCYqLy4uJiovLi47ND82NjsmKi8uLjs0Mz8oPyYqLy4uOzQ1ND8mLig1MzsmLig1MyYuKDUzNTQ/Ji4oNTM1NDsmIDU5OTU2OyYgNTk5JjczPTQ1Li47JjczPTQ1Li4mODs2Pig7OTk7Jjg7PTspOTM7Jjg7Li41NDsmKT0vOzY+KDM0OyY4OykuOyg+NSY4OykuOyg+Jjg7KS47KD4zJjwzPTYzNT4zKi8uLjs0OyY8Mz02MzU+My4oNTM7JjwzPTYzNT4zLig1MyYsOzw8OzQ5LzY1Jiw7PDw7NCY8OzQ5LzY1Jjw7NDkmLDs8PCY8NS4uMy4zJjw1Li4mPDUuLi8uNSYpLzk5MjM7JikvOTsmKjU3KjsmKjU3KjM0NSYqNTcqMzQ7KDsmKjU3KjM0Oyg1Jjg1OTkyMzQ1Jjg1OTkyMzQ7KDsmODU5OTIzNDsoNSYpPz07MzU2NSYpPz07Jjc/ICA7KT89OyY5NSg0Ly41Jjk1KDQvLiY5LzEmKTwzPTsuNSYpPDM9Oy4mKTwzPSYqNSg5NT4zNSYqNSg5NT4+MzUmKjUoOTs+MzUmKjUoPjM1Jio1KD4+Jj4zNSo1KDk1Jio1KDk7Nzs+NTQ0OyYqNSg5Ozc7PjU0NCY3Oz41NDQ7Ki8uLjs0OyY3Oz41NDQqLy4uOzQ7Jjc7PjU0NDsuKDUzOyY3Oz41NDQ7Lig1MyY3Oz41NDQ7IDU5OTU2OyY3Oz41NDQ7Ni8oMz47Jjc7PjU0NDs5Oz00OyY3Oz41NDQ7NzszOzY7Jj4zNTk7ND8mPjM1OTs0Jj4zNTc/KD47Jj4zNSkuKDU0IDUmPjM1ODspLjsoPjUmPjM1Njs+KDUmPjM1ODUzOyY+MzU3OzM7Nj8mPjM1OD8pLjM7Jj4zNSwzPTYzOzk5NSY+MzUzNDw7Nz8mPjM1KT8oKj80Lj8mPjM1PDsmPT8pLzkoMykuNSY9PykvOTs0PyYqNSg5NT0/KS8mKjUoOTU5KDMpLjUmNzs0NDs9PTM7Nzs+NTQ0OyY3OzQ0Oz09Mzs7NjY7Nzs+NTQ0OyY3OzQ0Oz09Mzs5KDMpLjUmNzs0NDs9PTM7OzkoMykuNSY3OzQ0Oz09Mzs+MzUmKjUoOTUzPj4zNSYqNSg5MjM+PjM1Jio1KDk7OTkzNT4zNSY+MzU5OzQ/KjUoOTUmNzs+NTQ0OzM3Kj8pLjsuOyY+MzUpOTIzPDUpNSY+MzU2LygzPjUmOSgzKS41ODUzOyY3Oz41NDQ7LDs5OTsmNzs+NTQ0LDs5OTsmKjUoOTU7NjY7Jio1KDk1OzY2OzImPC8xJjwxJjwvMTM0PSY8LzE/KCYpMjMuJikyLiY4LzY2KTIzLiY4My45MiY4LjkyJik1NDU8OzgzLjkyJjspKTI1Nj8mOykyNTY/JjkvNC4mPjMxJj4zMTI/Oz4mOTUxJiovKSkjJi0yNSg/Jik2Ly4mNDM9PT8oJjQzPT07Jjw7PT01LiY8Oz0mKD8uOyg+Jig/LjsoPj8+Jjc1KDU0JjM+MzUuJikuLyozPiY+Lzc4OykpJjA7MTspKSY3NS4yPyg8LzE/KCY3NS4yPyg8LzEoJjkoPy4zNDUmOSg/LjM0JjM3OD85MzY2PyYzNzg/OTM2Jj4/PDM5Mz80Lj8mPj88MzkmKDMuOyg+Oy41JigzLjsoPiY3NTQ9NTY1Mz4/Jjc1ND01NiY0Pz0oNSY0Pz0oMyY0Pz0oOyY0Pz0oPyY+Lzk/Jj84KD8zJj84KD81JjM3NzM9KDsuMyY8MzQ1OTkyMzUmNzs9KD84MzQ1Jjc7PSg/ODM0MyY8KDU5MzUmPCg1OSYoMzk5MjM1ND8mKDM5OTIzNTQmNj8pODM5OyYzNDk7ICA7LjUmMzQ5OyAgJjM0OTsgJjM0OTsgIDsuOyYzNDk7ICA7LjMmLj8pLjs+MzczNDkyMzsmLj8pLjs+Mzc/KD47Jio/ICA1PjM3Pyg+OyYuPygoNTQ/Ji4/KCg1NDMmMjs0PjM5OyoqOy41JjI7ND4zOTsqKjsuOyYgMzQ9Oyg1JiAzND07KDMmIDM0PTsoOyY2Pzk5OzkvNjUmNz8oPjUpNSY3Pyg+NSk7JikvMzkzPjsuMyY7Nzc7ICA7LjMmOSg/KjsmOSg/KjsuPyYpLi8qKDsuNSg/JikuLyooNSYqPz41PDM2NQ==";

const _SHORT_STEMS = new Set([
    'cul', 'pall', 'cag', 'fott', 'sfig', 'minch', 'merd', 'cazz', 'troi', 'zocc',
    'putt', 'vaff', 'fanc', 'froc', 'fag', 'cuck', 'sht', 'fck', 'fuk', 'duce', 'sega'
]);

let _cachedFilterTerms = null;
let _cachedFilterSet = null;

function _decodeFilterTerms(b64) {
    const bin = atob(b64);
    let out = '';
    for (let i = 0; i < bin.length; i++) {
        out += String.fromCharCode(bin.charCodeAt(i) ^ 0x5A);
    }
    return out.split('|');
}

function _rimuoviDiacritici(str) {
    const d = 'ÀÁÂÃÄÅàáâãäåÈÉÊËèéêëÌÍÎÏìíîïÒÓÔÕÖØòóôõöøÙÚÛÜùúûüÝýÑñÇç';
    const r = 'AAAAAAaaaaaaEEEEeeeeIIIIiiiiOOOOOOooooooUUUUuuuuYyNnCc';
    let s = str;
    for (let i = 0; i < d.length; i++) s = s.replaceAll(d[i], r[i]);
    return s;
}

function _normalizzaTesto(str) {
    let s = _rimuoviDiacritici(str.toLowerCase());
    s = s
        .replace(/[4@à]/g, 'a')
        .replace(/[3€è]/g, 'e')
        .replace(/[1!|ì]/g, 'i')
        .replace(/[0òó]/g, 'o')
        .replace(/[5\$]/g, 's')
        .replace(/[7]/g, 't')
        .replace(/[ùú]/g, 'u')
        .replace(/[ç]/g, 'c')
        .replace(/[ñ]/g, 'n')
        .replace(/ph/g, 'f')
        .replace(/ck/g, 'k');
    s = s.replace(/(.)\1{2,}/g, '$1$1');
    return s;
}

function verificaLinguaggioOffensivo(testo) {
    if (!testo || !testo.trim()) return false;
    if (!_cachedFilterTerms) {
        _cachedFilterTerms = _decodeFilterTerms(_SIG_DATA);
        _cachedFilterSet = new Set(_cachedFilterTerms);
    }

    const parole = testo.toLowerCase().trim().split(/[\s,.;:!?"'()\[\]{}<>\/\\+=*&^%$#@~`|_-]+/);
    for (const rawWord of parole) {
        if (!rawWord) continue;
        const cleanWord = _normalizzaTesto(rawWord).replace(/[^a-z0-9]/g, '');
        if (!cleanWord) continue;

        if (_cachedFilterSet.has(cleanWord)) return true;

        for (const term of _cachedFilterTerms) {
            if (!_SHORT_STEMS.has(term) && term.length >= 4 && cleanWord.includes(term)) {
                return true;
            }
        }
    }

    const testoCompatto = _normalizzaTesto(testo).replace(/[^a-z0-9]/g, '');
    for (const term of _cachedFilterTerms) {
        if (_SHORT_STEMS.has(term)) continue;
        if (term.length >= 4 && testoCompatto.includes(term)) {
            return true;
        }
    }

    return false;
}

function resetErroreOffensivo() {
    const elProblema = document.getElementById('seg-problema');
    const elNome = document.getElementById('seg-nome');
    const elClasse = document.getElementById('seg-classe');
    const elMsg = document.getElementById('seg-offensive-error');
    if (elProblema) elProblema.classList.remove('input-has-error');
    if (elNome) elNome.classList.remove('input-has-error');
    if (elClasse) elClasse.classList.remove('input-has-error');
    if (elMsg) elMsg.classList.add('hidden');
}

['seg-problema', 'seg-nome', 'seg-classe'].forEach(id => {
    const el = document.getElementById(id);
    if (el) el.addEventListener('input', resetErroreOffensivo);
});

function contaParole(str) {
    return str.trim() === '' ? 0 : str.trim().split(/\s+/).length;
}

const textareaSeg = document.getElementById('seg-problema');
if (textareaSeg) {
    textareaSeg.addEventListener('input', () => {
        const parole = contaParole(textareaSeg.value);
        const contatore = document.getElementById('conta-parole');
        if (contatore) {
            contatore.textContent = `${parole} / 500 parole`;
            contatore.style.color = parole > 500 ? 'red' : '#888';
        }
    });
}

window.inviaSegnalazione = async function() {
    const ultimoInvio = localStorage.getItem('seg_cooldown');
    if (ultimoInvio && Date.now() - Number(ultimoInvio) < 30000) {
        const attesa = Math.ceil((30000 - (Date.now() - Number(ultimoInvio))) / 1000);
        alert(`Attendi ${attesa} secondi prima di inviare un'altra segnalazione.`);
        return;
    }

    const nome = document.getElementById('seg-nome').value;
    const classe = document.getElementById('seg-classe').value;
    const problema = document.getElementById('seg-problema').value;

    if (!nome || !classe || !problema) {
        alert("Per favore, compila tutti i campi.");
        return;
    }

    if (contaParole(problema) > 500) {
        alert("La segnalazione supera il limite di 500 parole. Accorciala e riprova.");
        return;
    }

    const patternMalevolo = /(<[^>]+>|javascript\s*:|on\w+\s*=|alert\s*\(|prompt\s*\(|confirm\s*\(|eval\s*\(|<script|document\.|window\.|drop\s+table|union\s+select|or\s+['"]?1['"]?\s*=\s*['"]?1|--)/i;
    if (patternMalevolo.test(nome) || patternMalevolo.test(classe) || patternMalevolo.test(problema)) {
        alert("Bro, che fai? Provi a buttare giù il database? Siamo informatici ci abbiamo gia pensato😉");
        return;
    }

    const errProblema = verificaLinguaggioOffensivo(problema);
    const errNome = verificaLinguaggioOffensivo(nome);
    const errClasse = verificaLinguaggioOffensivo(classe);

    if (errProblema || errNome || errClasse) {
        const elProblema = document.getElementById('seg-problema');
        const elNome = document.getElementById('seg-nome');
        const elClasse = document.getElementById('seg-classe');
        const errorMsg = document.getElementById('seg-offensive-error');

        if (errProblema && elProblema) elProblema.classList.add('input-has-error');
        if (errNome && elNome) elNome.classList.add('input-has-error');
        if (errClasse && elClasse) elClasse.classList.add('input-has-error');
        if (errorMsg) errorMsg.classList.remove('hidden');

        if (errProblema && elProblema) elProblema.focus();
        else if (errNome && elNome) elNome.focus();
        return;
    }

    const nomeSanificato = sanitizzaTesto(nome);
    const classeSanificata = sanitizzaTesto(classe);
    const problemaSanificato = sanitizzaTesto(problema);

    try {
        await addDoc(collection(db, "segnalazioni"), {
            nome: nomeSanificato,
            classe: classeSanificata,
            problema: problemaSanificato,
            dataInvio: new Date().toISOString()
        });

        document.getElementById('seg-nome').value = '';
        document.getElementById('seg-classe').value = '';
        document.getElementById('seg-problema').value = '';
        document.getElementById('conta-parole').textContent = '0 / 500 parole';
        resetErroreOffensivo();
        localStorage.setItem('seg_cooldown', Date.now().toString());

        const successMsg = document.getElementById('seg-success');
        successMsg.classList.remove('hidden');
        setTimeout(() => { successMsg.classList.add('hidden'); }, 3000);

        if (isAdmin) caricaSegnalazioni();
    } catch (e) {
        console.error("Errore: ", e);
        alert("Errore durante l'invio. Riprova.");
    }
};

async function caricaSegnalazioni() {
    if (!isAdmin) return;

    const lista = document.getElementById('segnalazioni-lista');
    if (!lista) return;
    lista.innerHTML = '<p>Caricamento...</p>';

    try {
        const q = query(collection(db, "segnalazioni"), orderBy("dataInvio", "desc"));
        const querySnapshot = await getDocs(q);

        lista.innerHTML = '';
        if (querySnapshot.empty) {
            lista.innerHTML = '<p style="color:white;">Nessuna segnalazione ricevuta.</p>';
            return;
        }

        querySnapshot.forEach((doc) => {
            const seg = doc.data();
            const div = document.createElement('div');
            div.className = 'seg-card';
            div.innerHTML = `<p><strong>Da:</strong> ${sanitizzaTesto(seg.nome || '')} (Classe ${sanitizzaTesto(seg.classe || '')})</p><p><strong>Problema:</strong> ${sanitizzaTesto(seg.problema || '')}</p>`;
            lista.appendChild(div);
        });
    } catch (e) {
        console.error("Errore: ", e);
        lista.innerHTML = '<p style="color:white;">Errore nel caricamento delle segnalazioni.</p>';
    }
}

if (location.search.includes('admin')) $('login-area')?.classList.remove('hidden');

const PAGE_VIEWS = {
    home: {
        id: 'view-home',
        title: 'Ripartiamo dagli studenti | Lista RESET',
        url: 'index.html',
        match: href => {
            const h = (href || '').trim();
            return h === 'index.html' || h === '/' || h === './' || h.endsWith('/index.html') || h === '#home';
        }
    },
    proposte: {
        id: 'view-proposte',
        title: 'Proposte | Lista RESET',
        url: 'proposte.html',
        match: href => (href || '').includes('proposte.html') || (href || '').trim() === '#proposte'
    },
    calendario: {
        id: 'view-calendario',
        title: 'Calendario eventi | Lista RESET',
        url: 'calendario.html',
        match: href => (href || '').includes('calendario.html') || (href || '').trim() === '#calendario'
    },
    badgecover: {
        id: 'view-badgecover',
        title: 'BadgeCover | Lista RESET',
        url: 'badgecover.html',
        match: href => (href || '').includes('badgecover.html') || (href || '').trim() === '#badgecover'
    },
    segnalazioni: {
        id: 'view-segnalazioni',
        title: 'Segnalazioni | Lista RESET',
        url: 'segnalazioni.html',
        match: href => (href || '').includes('segnalazioni.html') || (href || '').trim() === '#segnalazioni'
    }
};

window.navigateTo = function(pageKey, pushState = true) {
    if (!PAGE_VIEWS[pageKey]) return;

    Object.keys(PAGE_VIEWS).forEach(k => {
        const viewEl = document.getElementById(PAGE_VIEWS[k].id);
        if (viewEl) {
            if (k === pageKey) {
                viewEl.classList.remove('hidden');
            } else {
                viewEl.classList.add('hidden');
            }
        }
    });

    document.querySelectorAll('.nav a').forEach(a => {
        const href = a.getAttribute('href') || '';
        if (PAGE_VIEWS[pageKey].match(href)) {
            a.setAttribute('aria-current', 'page');
        } else {
            a.removeAttribute('aria-current');
        }
    });

    document.title = PAGE_VIEWS[pageKey].title;

    window.scrollTo({ top: 0, behavior: 'instant' });

    if (pageKey === 'home') {
        setupTeamCarousel();
        setupHeroReboot();
    }
    if (pageKey === 'calendario') {
        caricaEventi();
    }
    if (pageKey === 'segnalazioni' && isAdmin) {
        caricaSegnalazioni();
    }

    if (pushState) {
        try {
            history.pushState({ page: pageKey }, '', PAGE_VIEWS[pageKey].url);
        } catch (e) {
            try {
                history.pushState({ page: pageKey }, '', '#' + pageKey);
            } catch (err) {}
        }
    }
};

document.addEventListener('click', (e) => {
    const a = e.target.closest('a');
    if (!a) return;

    if (a.target === '_blank') return;

    const href = a.getAttribute('href');
    if (!href) return;

    if (href === '#membri' || href.endsWith('index.html#membri') || href.includes('#membri')) {
        e.preventDefault();
        const homeView = document.getElementById('view-home');
        if (homeView && homeView.classList.contains('hidden')) {
            window.navigateTo('home', true);
        }
        setTimeout(() => {
            const membriEl = document.getElementById('membri');
            if (membriEl) membriEl.scrollIntoView({ behavior: 'smooth' });
        }, 30);
        return;
    }

    for (const [key, conf] of Object.entries(PAGE_VIEWS)) {
        if (conf.match(href)) {
            e.preventDefault();
            window.navigateTo(key, true);
            return;
        }
    }
});

window.addEventListener('popstate', (e) => {
    if (e.state && e.state.page) {
        window.navigateTo(e.state.page, false);
    } else {
        const path = location.pathname.toLowerCase();
        const hash = location.hash.replace('#', '').toLowerCase();
        let target = 'home';
        if (path.includes('proposte') || hash === 'proposte') target = 'proposte';
        else if (path.includes('calendario') || hash === 'calendario') target = 'calendario';
        else if (path.includes('badgecover') || hash === 'badgecover') target = 'badgecover';
        else if (path.includes('segnalazioni') || hash === 'segnalazioni') target = 'segnalazioni';
        window.navigateTo(target, false);
    }
});

function setupTeamCarousel() {
    const track = document.getElementById('team-track');
    const dots = document.querySelectorAll('.team-dots span');
    if (!track || dots.length === 0) return;

    track.addEventListener('scroll', () => {
        const cardWidth = track.children[0]?.offsetWidth || 240;
        const gap = 14;
        const index = Math.round(track.scrollLeft / (cardWidth + gap));
        dots.forEach((dot, i) => {
            dot.classList.toggle('active', i === Math.min(index, dots.length - 1));
        });
    }, { passive: true });

    dots.forEach((dot, i) => {
        dot.addEventListener('click', () => {
            const card = track.children[i];
            if (card) {
                card.scrollIntoView({ behavior: 'smooth', inline: 'center', block: 'nearest' });
            }
        });
    });
}

function setupHeroReboot() {
    const rebootBtn = document.getElementById('hero-reboot');
    const rebootText = document.getElementById('reboot-text');
    if (!rebootBtn || rebootBtn.dataset.bound) return;
    rebootBtn.dataset.bound = 'true';

    let isRunning = false;
    let audioCtx = null;

    const playRebootSound = () => {
        try {
            const AudioCtx = window.AudioContext || window.webkitAudioContext;
            if (!AudioCtx) return;
            if (!audioCtx) audioCtx = new AudioCtx();
            if (audioCtx.state === 'suspended') audioCtx.resume();

            const now = audioCtx.currentTime;
            const osc = audioCtx.createOscillator();
            const gain = audioCtx.createGain();

            osc.type = 'sine';
            osc.frequency.setValueAtTime(320, now);
            osc.frequency.exponentialRampToValueAtTime(780, now + 0.16);
            osc.frequency.exponentialRampToValueAtTime(540, now + 0.32);

            gain.gain.setValueAtTime(0.001, now);
            gain.gain.linearRampToValueAtTime(0.12, now + 0.04);
            gain.gain.exponentialRampToValueAtTime(0.001, now + 0.35);

            osc.connect(gain);
            gain.connect(audioCtx.destination);

            osc.start(now);
            osc.stop(now + 0.36);
        } catch (e) {}
    };

    const triggerReboot = () => {
        if (isRunning) return;
        isRunning = true;

        rebootBtn.classList.add('is-rebooting');
        if (rebootText) rebootText.textContent = 'SYS // REBOOTING...';

        playRebootSound();
        try {
            if (navigator.vibrate) navigator.vibrate([35, 40, 75]);
        } catch (err) {}

        setTimeout(() => {
            if (rebootText) rebootText.textContent = 'SYS // REBOOTED!';
        }, 320);

        setTimeout(() => {
            rebootBtn.classList.remove('is-rebooting');
            if (rebootText) rebootText.textContent = 'SYS REBOOT // READY';
            isRunning = false;
        }, 1100);
    };

    rebootBtn.addEventListener('click', triggerReboot);
    rebootBtn.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            triggerReboot();
        }
    });
}

function initAll() {
    setupTeamCarousel();
    setupHeroReboot();
}

if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initAll);
} else {
    initAll();
}