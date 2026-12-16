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
