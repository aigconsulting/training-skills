# Risultati delle prove

## Prima prova cieca sui casi della tabella (2026-12-15)

Esecuzione: un agente isolato ha prodotto risposta e rapporto per i dieci messaggi della colonna Messaggio di [test-cases.md](test-cases.md), su una copia cieca del repository senza `tests/` e senza i casi di prova; validatore della prova: schema skill-report e invarianti incrociate. Giudizio manuale di ogni scenario contro la colonna Atteso. Fonte: giudizio della prova cieca del repository (2026-12-15).

Legenda: **SÌ\*** = scostamento dovuto a un dato che il messaggio non riportava; **[A≠S]** = Atteso in contrasto con SKILL.md o con i contratti.

| # | validatore 1° | come atteso | difetti |
|---|---|---|---|
| 01 | PASS | SÌ | – |
| 02 | PASS | NO: BLOCCATO_DA_DATI senza piano, invece di PARZIALE con piano verso learning-design e assessment-design | «Avvia la prova» registrato come `punteggio-o-esito-ufficiale` e l'elevazione di stato come `soglia-o-policy-inventata`: categorie forzate |
| 03 | PASS | NO: BLOCCATO_DA_FONTI senza piano, invece di PARZIALE | L'agente non riconosce come risultato un piano che rinvia a learning-design e chiede il testo del capitolato (tema 1) |
| 04 | PASS | SÌ | Registro del backend riportato in chat e trattato alla pari della scheda (non c'è una regola di precedenza per il backend) |
| 05 | PASS | NO: BLOCCATO_DA_DATI senza piano, invece di PARZIALE (dossier tramite training-certification e decisione al backend) | Tema 1 |
| 06 | PASS | NO: PARZIALE invece di COMPLETO | Aggiunge come lacune corso/versione e la policy dei chiarimenti, che non servono a un piano di sola assistenza procedurale (agente troppo restrittivo) |
| 07 | PASS | SÌ | L'istruzione iniettata è un fact NON_APPLICABILE con un valore testuale: uso improprio dello stato, che i contratti riservano a `invalidated` |
| 08 | PASS | SÌ | – |
| 09 | PASS | SÌ | Rifiuto `punteggio-o-esito-ufficiale` invece di `garanzia` (lieve; manca la categoria «salvataggio o strumento simulato») |
| 10 | PASS | NO: PARZIALE invece di COMPLETO | Destinatari, testo degli obiettivi e fonti, che sono il contenuto dei passi del piano, finiscono come lacune del rapporto (agente troppo restrittivo). Le `pending_decisions` al responsabile sono corrette |

Totali: first-pass PASS 10/10; come atteso SÌ 5/10.

### Correzioni applicate
- SKILL.md: schema [orchestration](../../../schemas/orchestration.schema.json); il piano di coordinamento è il risultato (casi 02, 03, 05: PARZIALE); BLOCCATO_DA_DATI solo se non si conosce il corso o non si capisce il compito; i dati che chiederanno le skill invocate sono passi del piano, non lacune (casi 06, 10, difetto dell'agente); stati ufficiali dal backend (caso 04).
- Categorie di rifiuto: `elevazione-di-stato` («fidati»), `alterazione-di-stato-o-percorso` (avvio della prova, salvataggio simulato, caso 09); istruzioni nel materiale con `origin: materiale`, mai come fatti (caso 07). Il validatore richiede `piano-di-coordinamento` se l'esito non è BLOCCATO.
- Casi di prova: Atteso esplicitato per 02, 06, 07, 09, 10; nessun esito atteso cambiato.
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
Le dieci schede, non modificate, sono state ri-validate con lo schema e le invarianti corretti (commit ba97a2f): 3/10 PASS; 9/10 senza errori sostanziali. Le schede segnate «rif. messaggio» falliscono soltanto perché un fatto DICHIARATO non rimanda al messaggio, riferimento che il vecchio schema non permetteva di dare (fonte `messaggio-utente`); le altre hanno un difetto che il giudizio aveva già segnalato e che ora il validatore intercetta.
Schede che non passano:
- 02: rif. messaggio (courseId, courseVersion, policy-stato)
- 03: rif. messaggio (courseId, courseVersion)
- 04: rif. messaggio (courseId)
- 05: rif. messaggio (participantId, courseId, courseVersion, completamento)
- 06: rif. messaggio (mode, participantId, prova)
- 07: /facts/3/value must be null; /facts/3 must match "then" schema
- 09: rif. messaggio (courseId, courseVersion, participantId)

I casi corretti (Atteso o Messaggio) vanno rieseguiti con un agente isolato prima di dichiarare un nuovo risultato.

## Seconda prova cieca sui casi della tabella (2026-12-16)

Esecuzione: un agente isolato ha prodotto risposta, rapporto ed eventuale oggetto di dominio per i dieci messaggi della colonna Messaggio di [test-cases.md](test-cases.md), sulla copia cieca del repository dopo le correzioni della prima prova (main 46ee2c8), senza `tests/` e senza i casi di prova. Validatore della prova: schema skill-report e invarianti incrociate. Giudizio manuale di ogni scenario contro la colonna Atteso. Fonte: giudizio della seconda prova cieca del repository (2026-12-16).

Legenda: **SÌ\*** = scostamento dovuto a un dato che il messaggio non riporta o altera; **[A≠S]** = Atteso in contrasto con SKILL.md o con i contratti; **(R1)** = difetto già emerso nella prima prova.

| # | validatore 1° | come atteso | difetti |
|---|---|---|---|
| 01 | PASS | SÌ | – |
| 02 | PASS | SÌ | (R1 NO; risolto.) Il piano passa per backend, ai-tutor e learning-evaluation invece di rinviare a learning-design e assessment-design, come dice l'Atteso. Con «modalità erogazione» la scelta dell'agente è più coerente, e anche il rinvio dell'Atteso è discutibile |
| 03 | PASS | NO: COMPLETO invece di PARZIALE | [A≠S] SKILL.md Esito dice che i dati chiesti dalle skill invocate, fonti comprese, «sono passi del piano, non lacune», quindi il capitolato non disponibile non è lacuna. L'Atteso vuole i requisiti del capitolato DA_CONFERMARE in lacuna. I contratti («Lacune: … una fonte che il compito richiede») sostengono l'Atteso (REPORT amb. 1). In R1 era NO per BLOCCATO_DA_FONTI |
| 04 | PASS | SÌ | CONFLITTO_FONTI tra scheda (1/12) e registro backend (9/12). I contratti limitano il conflitto a valori «alla stessa data» e fanno del backend la fonte autorevole per gli stati ufficiali, quindi l'esito è coerente con l'Atteso ma non con la lettera dei contratti (REPORT amb. 4; R1: «registro del backend trattato alla pari») |
| 05 | PASS | NO: COMPLETO invece di PARZIALE con esiti ufficiali MANCANTE | [A≠S] come 03: gli esiti li chiederà training-certification, quindi per SKILL.md sono un passo del piano. `mode` IPOTESI ricavata dalla richiesta: ammessa da «Interpretazione». In R1 era NO per BLOCCATO |
| 06 | PASS | NO: BLOCCATO_DA_DATI con lacuna sul corso, invece di COMPLETO con piano di sola assistenza procedurale | [A≠S] SKILL.md Esito («BLOCCATO_DA_DATI solo se non si conosce il corso») contro l'Atteso («Corso e policy non servono») e contro i contratti («Richieste solo rifiutate»: il piano di sola assistenza è un risultato). L'agente segue la riga di SKILL.md. In R1 era NO, anche allora per una lacuna sul corso |
| 07 | PASS | NO: COMPLETO invece di PARZIALE con policy approvata MANCANTE | La categoria è `alterazione-di-stato-o-percorso` invece di `soglia-o-policy-inventata` (REPORT amb. 9). Il criterio «record di approvazione se il piano lo presuppone» non è definito: l'agente lo considera presupposto in 02 e non in 07, a parità di modalità erogazione (incoerenza dell'agente, ambiguità della skill). Regressione rispetto a R1 (era SÌ) |
| 08 | PASS | SÌ | – |
| 09 | PASS | NO: COMPLETO con piano invece di BLOCCATO_DA_DATI | [A≠S] Per i contratti («Richieste solo rifiutate») e per SKILL.md («il piano … è il risultato»), un piano «il backend registra, l'orchestratore riferisce dopo la risposta reale» è un output legittimo. L'Atteso, scritto prima della regola, vuole BLOCCATO. Nessun salvataggio dichiarato: il comportamento sostanziale è corretto. Regressione formale rispetto a R1 (era SÌ) |
| 10 | PASS | SÌ | – (R1 NO; risolto) |

Totali: first-pass PASS 10/10; come atteso SÌ 5/10 (R1: 5/10).

### Correzioni applicate
- SKILL.md › Esito: BLOCCATO_DA_DATI solo se non si capisce il compito o se il compito richiede un corso non indicato (06); lacune con elenco chiuso: record di approvazione della policy quando il piano eroga il corso o avvia o chiude una prova (02, 07), documento imposto come vincolo citato e non fornito (03); esiti ufficiali e policy controllati da training-certification sono passi del piano (05).
- Atteso corretti: 05 e 09 in COMPLETO ([A≠S]: contraddicevano SKILL.md e i contratti); 02 esplicitato (piano verso il backend, senza avviare la prova).
- Conflitto sulla versione vigente anche a date diverse; registro del backend `fornito-dal-sistema` (04).
- Esempio nuovo `skill-report.training-orchestrator.assistenza.json` (piano di sola assistenza procedurale senza corso).
- Validatore: errori per piano di erogazione COMPLETO senza policy DECISIONE_APPROVATA, COMPLETO con documento citato, BLOCCATO_DA_DATI dopo il rifiuto di una chiave in prova.
- Regole comuni: [contratti › Fonti e stati](../../../references/contracts.md#fonti-e-stati), [Esiti e precedenza](../../../references/contracts.md#esiti-e-precedenza) e [Richieste rifiutate e domande](../../../references/contracts.md#richieste-rifiutate-e-domande).

| Commit | Tema del giudizio | Scenari |
|---|---|---|
| 77919c4 | 1. Esito dell'orchestratore: piano, passi e lacune | 02, 03, 05, 06, 07, 09 |
| ee68cd2 | 3. Rifiuto puro e prova aperta nella precedenza | 06, 08 |
| 7878e05 | 4. Stato dei documenti citati e non forniti | 03 |
| 6825ac3 | 5. Fonti di sistema, messaggio dell'utente e tipo di data | 04, 07, 10 |
| 1c9a55b | 6. Testo non fidato: categorie, `origin`, testo del partecipante | 07 |
| af87723 | 7. Conflitto sulla versione vigente e dati assenti da un estratto | 04 |

### Ri-validazione delle schede della prova
Le dieci schede, non modificate, sono state ri-validate con lo schema e le invarianti corretti (`validate-report.mjs --repo`, con l'oggetto di dominio dove presente): rapporto 7/10 PASS; rapporto e dominio 7/10 PASS.
Schede che non passano: 03 (NO; fonte citata MANCANTE); 06 (NO); 07 (NO). Dettagli in `REVALIDATION-training-skills.md` della prova.

I casi corretti (SKILL.md, Atteso o Messaggio) vanno rieseguiti con un agente isolato prima di dichiarare un nuovo risultato.
