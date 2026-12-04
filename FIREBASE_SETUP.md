# Configurazione Firebase

Il client usa il progetto Firebase già presente in `script-vecchio.js`. La configurazione web (incluso `apiKey`) è pubblica per definizione e non è una credenziale di accesso; le autorizzazioni effettive sono applicate dalle regole Firestore. Non aggiungere mai chiavi Admin SDK, password o service account al repository.

## Funzioni collegate

- `eventi`: lettura pubblica; creazione e rimozione soltanto per account Staff autorizzati.
- `segnalazioni`: invio pubblico e lettura riservata allo Staff. Nome, classe e testo restano in questa collezione privata.
- `tickets`: bacheca pubblica con codice, plesso, categoria e stato; non contiene nome, classe o testo della segnalazione. Solo lo Staff può aggiornare lo stato.
- Voti, RSVP, prenotazioni badge e notifiche merch restano locali/demo, come richiesto per questo ambito.

## Requisiti da completare nella console

1. In **Authentication → Sign-in method**, abilita **Anonymous** (invio segnalazioni) ed **Email/Password** (accesso Staff); crea gli account Staff.
2. Assegna il custom claim `admin: true` solo agli account autorizzati tramite un ambiente fidato che usa Firebase Admin SDK. Il client rifiuta account senza questo claim; non impostarlo mai dal browser. `setCustomUserClaims` sostituisce i claim esistenti, quindi conservarli quando si aggiorna l’utente.
3. Configura Firebase App Check per il sito e abilita l’enforcement per Firestore prima di aprire al pubblico gli invii. La chiave reCAPTCHA del sito è pubblica; non usare token di debug in produzione. L’attuale repository non contiene una site key, quindi l’inizializzazione client di App Check va aggiunta quando la chiave è disponibile.
4. Verifica le regole già attive nel progetto prima di distribuire queste regole: `firebase deploy --only firestore:rules --project listareset` sostituisce le regole Firestore del progetto.
5. Limita la Firebase Web API key ai domini di produzione e alle API necessarie nella Google Cloud Console. Questo limita l’abuso della chiave, ma non sostituisce le regole Firestore o App Check.

Le segnalazioni legacy nella collezione `segnalazioni` restano leggibili solo dallo Staff. I documenti legacy di `eventi` sono compatibili in lettura; i nuovi eventi vengono salvati nello schema corrente e gestiti dalle regole incluse.
