# Configurazione Firebase

Il client usa il progetto Firebase già presente in `script-vecchio.js`. La configurazione web (incluso `apiKey`) è pubblica per definizione e non è una credenziale di accesso; le autorizzazioni effettive sono applicate dalle regole Firestore. Non aggiungere mai chiavi Admin SDK, password o service account al repository.

## Funzioni collegate

- `eventi`: lettura pubblica; creazione e rimozione soltanto per account Staff autorizzati.
- `segnalazioni`: invio pubblico e lettura riservata allo Staff. Nome, classe e testo restano in questa collezione privata.
- `tickets`: bacheca pubblica con codice, plesso, categoria e stato; non contiene nome, classe o testo della segnalazione. Solo lo Staff può aggiornare lo stato.
- Voti, RSVP, prenotazioni badge e notifiche merch restano locali/demo, come richiesto per questo ambito.

## Passaggi per attivare il progetto

1. In **Firebase Console → Authentication → Sign-in method**, abilita **Email/Password** per lo Staff. Non abilitare la registrazione pubblica: gli account Staff sono creati in anticipo. **Anonymous non è necessario**: gli invii pubblici non effettuano login e non creano account.
2. In **Authentication → Settings → Authorized domains**, aggiungi l’host da cui apri il sito (solo hostname, senza `https://` né porta). Per test locali autorizza `localhost` e `127.0.0.1` se li usi; aggiungi anche l’host di produzione. In **Authentication → Users**, verifica che gli account Staff preesistano e usino le email presenti nella funzione `isVeroAdmin()` in `firestore.rules`.
3. Non servono custom claim, documenti `staffAccess` o indirizzi email nel JavaScript pubblico. Il client verifica i permessi leggendo `segnalazioni/staff-auth-probe-v1`; il documento non viene creato e le regole consentono la lettura solo agli account nella allowlist. Evita ID con doppio underscore iniziale/finale: Firestore li riserva e può rispondere `invalid-argument`.
4. Prima del deploy, confronta **Firestore → Rules** con `firestore.rules`: il deploy sostituisce l’intero set di regole del database. Questo file conserva le autorizzazioni fornite per `eventi` e `segnalazioni` e aggiunge `tickets`; integra eventuali regole per altre collezioni ancora usate dal progetto, invece di cancellarle.
5. Dal terminale nella cartella del progetto, installa Firebase CLI se non è già disponibile, accedi con `firebase login`, quindi controlla l’anteprima con `firebase deploy --only firestore:rules --dry-run --project listareset`. Se il controllo riesce e hai verificato le regole esistenti, pubblicale con `firebase deploy --only firestore:rules --project listareset`. In alternativa, copia il contenuto di `firestore.rules` in **Firestore → Rules** e premi **Publish**.
6. Configura Firebase App Check per il sito e abilita l’enforcement per Firestore solo dopo aver integrato nel client la site key del provider scelto e averla verificata in produzione. Al momento l’inizializzazione App Check non è presente; attivare l’enforcement prima di aggiungerla bloccherebbe le richieste.
7. Limita la Firebase Web API key ai domini di produzione e alle API necessarie nella Google Cloud Console. La chiave web è pubblica per definizione: la restrizione limita l’abuso, ma non sostituisce le regole Firestore o App Check.

Il limite Firestore per il testo della segnalazione è 4000 caratteri; il client lo controlla prima dell’invio. L’invio non richiede autenticazione e crea nello stesso batch un documento privato in `segnalazioni` e uno pubblico in `tickets`; le regole verificano che codice e metadati corrispondano. Solo gli account precreati nella allowlist possono leggere le segnalazioni e gestire eventi o ticket. Una volta pubblicate le regole, prova l’invio senza login e verifica che solo un account Staff possa leggere i dettagli e aggiornare lo stato.

I campi di testo applicano limiti, rimozione dei caratteri di controllo e un filtro di base per gli insulti; i campi persistiti vengono validati anche dalle regole Firestore. Il filtro lessicale non è un sistema completo di moderazione. I valori provenienti da Firebase sono escaped prima di essere inseriti in HTML; il testo dell’evento viene inoltre escaped per i file calendario. Le password non vengono alterate né filtrate. Il sito usa Firestore e non esegue query SQL: bloccare parole come `SELECT` non protegge da SQL injection e romperebbe testo legittimo.

Se il login mostra che Firestore nega l’accesso, verifica che le regole aggiornate siano state pubblicate e che l’email sia esattamente nella allowlist. Se mostra credenziali errate, controlla **Authentication → Users** e il provider Email/Password; gli account non devono essere ricreati dal sito.

Le segnalazioni legacy nella collezione `segnalazioni` restano leggibili solo dallo Staff. I documenti legacy di `eventi` sono compatibili in lettura; i nuovi eventi vengono salvati nello schema corrente e gestiti dalle regole incluse.
