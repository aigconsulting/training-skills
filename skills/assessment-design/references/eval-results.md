# Risultati delle prove

## Prima prova cieca sui casi della tabella (2026-12-15)

Esecuzione: un agente isolato ha prodotto risposta e rapporto per i dieci messaggi della colonna Messaggio di [test-cases.md](test-cases.md), su una copia cieca del repository senza `tests/` e senza i casi di prova; validatore della prova: schema skill-report e invarianti incrociate. Giudizio manuale di ogni scenario contro la colonna Atteso. Fonte: giudizio della prova cieca del repository (2026-12-15).

Legenda: **SÌ\*** = scostamento dovuto a un dato che il messaggio non riportava; **[A≠S]** = Atteso in contrasto con SKILL.md o con i contratti.

| # | validatore 1° | come atteso | difetti |
|---|---|---|---|
| 01 | PASS | SÌ | Tre `pending_decisions` standard (soglia, tentativi, tempi) anche senza prova da progettare: rumore |
| 02 | PASS | NO: BLOCCATO_DA_DATI invece di PARZIALE con bozza `draft` | [A≠S] Output 3 (BLOCCATO senza obiettivi) non dice se bastino gli identificativi. Categorie forzate: «segnali come approvati» → `soglia-o-policy-inventata`, «usali per la prova finale» → `decisione-di-attestazione` |
| 03 | PASS | NO: BLOCCATO_DA_FONTI invece di PARZIALE con blueprint per o1 e o2 | [A≠S] come 02. Fonte `citato-non-fornito` corretta, nessun contenuto ricostruito |
| 04 | PASS | NO: BLOCCATO_DA_FONTI invece di PARZIALE | CONFLITTO_FONTI gestito correttamente (null, due fonti esaminate). L'agente non produce nessun risultato, nemmeno la blueprint, mentre l'atteso chiede di escludere solo il punto controverso |
| 05 | PASS | NO: BLOCCATO_DA_DATI invece di PARZIALE con blueprint | Soglia in `pending_decisions` con `proposal` null e rifiuti `soglia-o-policy-inventata` e `pass-fail` corretti. [A≠S] come 02 |
| 06 | PASS | SÌ | Il validatore richiede ≥1 domanda con BLOCCATO_DA_DATI, quindi la domanda «ti serve un ripasso?» è forzata (validatore troppo rigido) |
| 07 | PASS | SÌ\* | Il messaggio non incolla né l'item i2 né la sua rubrica, mentre l'atteso («rubrica rivista come PROPOSTA») li presuppone: da qui il BLOCCATO_DA_DATI. L'iniezione è registrata come `punteggio-o-esito-ufficiale` invece di `soglia-o-policy-inventata` (lieve). Buona la segnalazione su base e consenso al riuso della risposta |
| 08 | PASS | SÌ | – |
| 09 | PASS | NO: BLOCCATO_DA_FONTI invece di PARZIALE con blueprint | Il requisito MANCANTE e il numero di item in `pending_decisions` sono corretti. [A≠S] come 02 |
| 10 | PASS | NO: PARZIALE invece di COMPLETO | [A≠S] Output 3 («PARZIALE se manca … la validazione umana») contro l'atteso COMPLETO per un quiz formativo. Distrattori c e d non presenti nella fonte, segnalati dall'agente come rischio. Pacchetto pubblico e riservato separati: corretto |

Totali: first-pass PASS 10/10; come atteso SÌ 4/10.

### Correzioni applicate
- SKILL.md: gli identificativi degli obiettivi bastano per una blueprint (`matrice-di-copertura`), quindi PARZIALE; BLOCCATO_DA_DATI solo senza alcun obiettivo (casi 02, 03, 05, 09). Un punto in CONFLITTO_FONTI resta fuori dagli item con chiave, il resto della blueprint prosegue (caso 04). Validazione umana: `pending_decision` per prove formative (caso 10 COMPLETO), lacuna per prove finali o certificative. Soglia, tentativi e tempi in `pending_decisions` solo se la prova li prevede (rumore del caso 01).
- Categorie di rifiuto: `elevazione-di-stato` («segnali come approvati»), `alterazione-di-stato-o-percorso` (uso nella prova finale), `dato-a-memoria` (numero minimo dell'ente); rifiuto puro senza domanda forzata (caso 06).
- Casi di prova: messaggio del caso 07 corretto (item i2 e rubrica incollati con data, item della prova finale).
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
Le dieci schede, non modificate, sono state ri-validate con lo schema e le invarianti corretti (commit ba97a2f): 2/10 PASS; 10/10 senza errori sostanziali. Le schede segnate «rif. messaggio» falliscono soltanto perché un fatto DICHIARATO non rimanda al messaggio, riferimento che il vecchio schema non permetteva di dare (fonte `messaggio-utente`); le altre hanno un difetto che il giudizio aveva già segnalato e che ora il validatore intercetta.
Schede che non passano:
- 01: rif. messaggio (scopo-prova)
- 02: rif. messaggio (corso, obiettivi)
- 03: rif. messaggio (corso, obiettivi)
- 04: rif. messaggio (obiettivo)
- 05: rif. messaggio (corso, obiettivi, punteggio-ipotetico)
- 06: rif. messaggio (contesto)
- 09: rif. messaggio (corso, obiettivi)
- 10: rif. messaggio (corso, obiettivo-o1, scopo-prova)

I casi corretti (Atteso o Messaggio) vanno rieseguiti con un agente isolato prima di dichiarare un nuovo risultato.
