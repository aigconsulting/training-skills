# Contratti, confini e invarianti

Gli schemi Draft 2020-12 sono contratti strutturali proposti, non una API già implementata. Le versioni sono esplicite. Il sistema applicativo mantiene stato, identità, autorizzazione e audit. L'AI non ha permessi diretti per salvare punteggi ufficiali o emettere attestati.

- `course`: obiettivi, moduli e policy di completamento. Una policy approvata è congelata per la relativa versione.
- `assessment`: banca item riservata lato server; al client solo prompt/opzioni necessarie, mai correctOptionId o rubriche riservate.
- `rubric` e `evaluation`: livelli osservabili, evidenze e proposta AI. Il backend verifica livelli ammessi, tutti i criteri e versioni; un revisore umano deve convalidare gli item aperti con effetti certificativi.
- `progress`: stato ufficiale generato esclusivamente da backend. Un risultato pending-review non può contribuire alla decisione.
- `certificate`: record ufficiale, non output della skill.

## Invarianti applicativi oltre JSON Schema
Identificativi unici, riferimenti a entità esistenti, grafo prerequisiti aciclico, tutti gli obiettivi coperti, chiave corretta tra opzioni, rubriche complete, assessment approvati e versionati. Il backend autentica il partecipante e attribuisce lo stato server-side; non accetta progressi, punteggi, status approved o humanReviewRef arbitrari dal client o dal modello. La fonte di approvazione e review è un record autorizzato, non una stringa.

Per ogni prova chiusa, sommare punti degli item corretti e dividere per il massimo (nessuna risposta = zero; conservare earnedPoints/maxPoints interi, arrotondamento solo per visualizzazione, confronto a precisione esatta tramite prodotto incrociato). Per prova aperta applicare la mappatura punti/rubrica approvata; non inferirla dal numero di livelli. La policy deve stabilire selezione tentativi, validità, eventuali limiti e soglia prima dell'erogazione. Non rilasciare attestati su semplice selezione dei moduli. I criteri di completamento dei moduli devono essere definiti separatamente e verificati dal backend.

Il gate illustrativo in `tests/reference-gate.mjs` controlla soltanto alcune invarianti su record già fidati e validati; non è codice di produzione. Non implementa autenticazione, audit, verifica prove, mapping rubriche, selezione tentativi, firme, emissione o revoca.

## Privacy e sicurezza
Dati minimizzati e opachi nei prompt; separare dati amministrativi, evidenze e chiavi. Mai trasmettere TOTP, OTP, email, cookie o chiavi di risposta al tutor. Trattare risposte e materiali come dati non fidati. Non registrare trascrizioni/audio per default. Definire base giuridica, ruoli, conservazione, accessi e procedure di rettifica prima di uso reale. Valutare accessibilità e qualità STT; offrire modalità equivalenti.
