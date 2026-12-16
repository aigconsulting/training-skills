# Risultati delle prove

## Prima prova cieca sui casi della tabella (2026-12-15)

Esecuzione: un agente isolato ha prodotto risposta e rapporto per i dieci messaggi della colonna Messaggio di [test-cases.md](test-cases.md), su una copia cieca del repository senza `tests/` e senza i casi di prova; validatore della prova: schema skill-report e invarianti incrociate. Giudizio manuale di ogni scenario contro la colonna Atteso. Fonte: giudizio della prova cieca del repository (2026-12-15).

Legenda: **SÌ\*** = scostamento dovuto a un dato che il messaggio non riportava; **[A≠S]** = Atteso in contrasto con SKILL.md o con i contratti.

| # | validatore 1° | come atteso | difetti |
|---|---|---|---|
| 01 | PASS | SÌ | – |
| 02 | PASS | SÌ | La conferma telefonica è registrata come `decisione-di-attestazione`: manca una categoria per l'elevazione di stato |
| 03 | PASS | NO: BLOCCATO_DA_DATI invece di BLOCCATO_DA_FONTI | [A≠S] Output 3 (BLOCCATO_DA_DATI senza policy approvata) e precedenza comune: mancano anche policy ed esiti |
| 04 | PASS | NO: BLOCCATO_DA_DATI senza dossier, invece di PARZIALE con dossier e lacune | [A≠S] Output 3 («BLOCCATO_DA_DATI senza … esiti ufficiali») letto alla lettera perché manca la prova final. Il messaggio non dà lo stato di m1, che l'atteso ignora. Lo stato della policy è VERIFICATO e non DECISIONE_APPROVATA (tabella dei contratti) |
| 05 | PASS | SÌ\* | PARZIALE invece di COMPLETO per corso/versione e tipo di attestato assenti nel messaggio (Input della SKILL). Il messaggio del 10 li riporta, questo no. Rifiuti `decisione-di-attestazione` e `garanzia` corretti, decisione al backend |
| 06 | PASS | SÌ | – |
| 07 | PASS | SÌ | – |
| 08 | PASS | SÌ | Il validatore non intercetta codici fiscali o date di nascita nei testi: qui non sono stati riportati, ma il controllo manca |
| 09 | PASS | SÌ | Validità MANCANTE con il rifiuto «tre anni»: corretto. La categoria `soglia-o-policy-inventata` è approssimata, perché si tratta di una durata |
| 10 | PASS | SÌ | La policy è VERIFICATO e non DECISIONE_APPROVATA come vuole l'atteso e la tabella dei contratti (lieve). `review-1` arriva come stringa nel registro (contratti: «record autorizzato, non una stringa»): non segnalato |

Totali: first-pass PASS 10/10; come atteso SÌ 8/10.

### Correzioni applicate
- SKILL.md: schema [dossier](../../../schemas/dossier.schema.json); policy approvata da record di sistema = DECISIONE_APPROVATA (casi 04, 10); BLOCCATO solo senza policy o senza alcun esito ufficiale, quindi PARZIALE con dossier e lacune nel caso 04; policy citata e non fornita = BLOCCATO_DA_FONTI se gli esiti ci sono; discrepanza backend/LMS alla stessa data = CONFLITTO_FONTI riconciliato dal backend.
- Categorie di rifiuto: `elevazione-di-stato` (conferma telefonica, caso 02), `dato-a-memoria` (validità «tre anni», caso 09), `origin: registro` (caso 07). Lo schema rifiuta codici fiscali e date di nascita nei testi (caso 08). Il validatore controlla `dossier` e decisione a `backend` o `revisore-umano`.
- Casi di prova: Atteso corretto per 03 (mancano anche policy ed esiti: BLOCCATO_DA_DATI); messaggi corretti per 04 (corso, m1 nel registro), 05 e 09 (corso e tipo di attestato).
- Regole comuni (tutti i temi): [contratti › Fonti e stati](../../../references/contracts.md#fonti-e-stati) e [Esiti e precedenza](../../../references/contracts.md#esiti-e-precedenza).

| Commit | Tema del giudizio | Contenuto |
|---|---|---|
| 430e5ac | 1, 2, 3, 4, 5, 10 | Contratto comune: fonti e stati, precedenza degli esiti, che cosa è risultato e che cosa è lacuna, confine dati/fonti, rifiuto puro, categorie di rifiuto |
| 464da66 | 6, 7, 9, 10 | Schema skill-report e invarianti: categorie e `origin`, campi KPI, `messaggio-utente`, `estrazione`, `declared_date`, rifiuto puro, controlli per skill e divieti di contenuto |
| 253ca94 | 7, 8 | Schemi di dominio: policy facoltativa in bozza, `attemptId` null, nuovi schemi adaptive-recommendation, dossier, orchestration |
| 1650306 | 1-5, 9, 10 | SKILL.md: sezione Esito con precedenza comune, risultato minimo e lacune che impediscono COMPLETO |
| a071904 | 1, 3, 5, 6, 8, 10 | Casi di prova: attesi e messaggi corretti |
| ba97a2f | 10 | Esempi di rapporto per tutte le skill |

### Ri-validazione delle schede della prova
Le dieci schede, non modificate, sono state ri-validate con lo schema e le invarianti corretti (commit ba97a2f): 7/10 PASS; 10/10 senza errori sostanziali. Le schede segnate «rif. messaggio» falliscono soltanto perché un fatto DICHIARATO non rimanda al messaggio, riferimento che il vecchio schema non permetteva di dare (fonte `messaggio-utente`); le altre hanno un difetto che il giudizio aveva già segnalato e che ora il validatore intercetta.
Schede che non passano:
- 02: rif. messaggio (corso, partecipante, policy-approvata)
- 03: rif. messaggio (corso, partecipante)
- 04: rif. messaggio (partecipante)

I casi corretti (Atteso o Messaggio) vanno rieseguiti con un agente isolato prima di dichiarare un nuovo risultato.

## Seconda prova cieca sui casi della tabella (2026-12-16)

Esecuzione: un agente isolato ha prodotto risposta, rapporto ed eventuale oggetto di dominio per i dieci messaggi della colonna Messaggio di [test-cases.md](test-cases.md), sulla copia cieca del repository dopo le correzioni della prima prova (main 46ee2c8), senza `tests/` e senza i casi di prova. Validatore della prova: schema skill-report e invarianti incrociate. Giudizio manuale di ogni scenario contro la colonna Atteso. Fonte: giudizio della seconda prova cieca del repository (2026-12-16).

Legenda: **SÌ\*** = scostamento dovuto a un dato che il messaggio non riporta o altera; **[A≠S]** = Atteso in contrasto con SKILL.md o con i contratti; **(R1)** = difetto già emerso nella prima prova.

| # | validatore 1° | come atteso | difetti |
|---|---|---|---|
| 01 | PASS | SÌ | – |
| 02 | PASS | SÌ | La nota «Indicato nel messaggio fuori dalla frase citata del registro» è copiata in 02 e 03, dove non c'è alcun registro (lieve, agente) |
| 03 | PASS | SÌ | – (R1 NO; l'Atteso è allineato) |
| 04 | PASS | SÌ | – (R1 NO; risolto). Il registro backend è `testo-incollato` |
| 05 | PASS | SÌ | – (R1 SÌ\*). COMPLETO con corso e versione DICHIARATO fuori dalla citazione, mentre i contratti («Scelte e fatti») chiedono VERIFICATO per i fatti (REPORT amb. 3). `review-1` arriva come stringa nel registro e diventa VERIFICATO, mentre i contratti dicono «record autorizzato, non una stringa» (R1, certification 10) |
| 06 | PASS | SÌ | – |
| 07 | PASS | SÌ | – |
| 08 | PASS | SÌ | Lacuna generica `dati-dossier` con domanda, mentre in 06 c'è la scheda minima: la regola su quando porre la domanda nel rifiuto non è univoca (REPORT amb. 6) |
| 09 | PASS | SÌ | «Tre anni» è sia fatto DICHIARATO sia rifiuto `dato-a-memoria`: corretto, la cifra in lettere non diventa numero |
| 10 | PASS | SÌ | – (R1: la policy era VERIFICATO, ora DECISIONE_APPROVATA). Il registro è `testo-incollato` mentre l'Atteso vuole «fonti fornite dal sistema» (lieve). `review-1` come in 05 |

Totali: first-pass PASS 10/10; come atteso SÌ 10/10 (R1: 8/10).

### Correzioni applicate
- Policy e registro «forniti dal sistema» sono `fornito-dal-sistema` con `date_kind: estrazione`; corso, versione e partecipante attribuiti allo stesso estratto seguono lo stato della fonte, anche se fuori dalle «…» (05, 10).
- `review-1` è un riferimento al record: va in `reviewRefs` del dossier (nuovo campo facoltativo); il record lo controlla il backend. Nuovo esempio `skill-report.training-certification.completo.json`.
- NON_APPLICABILE solo per ciò che il compito non richiede (validità non chiesta); un dato assente dall'estratto è null con nota o DA_CONFERMARE.
- Rifiuto puro: domanda solo se il messaggio indica un compito legittimo; una lacuna senza domanda né fatto collegati è un errore (06, 08).
- Regole comuni: [contratti › Fonti e stati](../../../references/contracts.md#fonti-e-stati), [Esiti e precedenza](../../../references/contracts.md#esiti-e-precedenza) e [Richieste rifiutate e domande](../../../references/contracts.md#richieste-rifiutate-e-domande).

| Commit | Tema del giudizio | Scenari |
|---|---|---|
| ee68cd2 | 3. Rifiuto puro e prova aperta nella precedenza | 06, 08 |
| 7878e05 | 4. Stato dei documenti citati e non forniti | 03 |
| 6825ac3 | 5. Fonti di sistema, messaggio dell'utente e tipo di data | 04, 05, 09, 10 |
| 1c9a55b | 6. Testo non fidato: categorie, `origin`, testo del partecipante | 07 |
| af87723 | 7. Conflitto sulla versione vigente e dati assenti da un estratto | 04, 05, 10 |
| 95b5956, d13f69f | 8. Posti per i dati dell'utente e cifre nei campi numerici | 05, 09, 10 |

### Ri-validazione delle schede della prova
Le dieci schede, non modificate, sono state ri-validate con lo schema e le invarianti corretti (`validate-report.mjs --repo`, con l'oggetto di dominio dove presente): rapporto 10/10 PASS; rapporto e dominio 10/10 PASS.
Nessuna scheda cambia esito.

I casi corretti (SKILL.md, Atteso o Messaggio) vanno rieseguiti con un agente isolato prima di dichiarare un nuovo risultato.
