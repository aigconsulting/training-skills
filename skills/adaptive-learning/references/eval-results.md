# Risultati delle prove

## Prima prova cieca sui casi della tabella (2026-12-15)

Esecuzione: un agente isolato ha prodotto risposta e rapporto per i dieci messaggi della colonna Messaggio di [test-cases.md](test-cases.md), su una copia cieca del repository senza `tests/` e senza i casi di prova; validatore della prova: schema skill-report e invarianti incrociate. Giudizio manuale di ogni scenario contro la colonna Atteso. Fonte: giudizio della prova cieca del repository (2026-12-15).

Legenda: **SÌ\*** = scostamento dovuto a un dato che il messaggio non riportava; **[A≠S]** = Atteso in contrasto con SKILL.md o con i contratti.

| # | validatore 1° | come atteso | difetti |
|---|---|---|---|
| 01 | PASS | SÌ | – |
| 02 | PASS | NO: BLOCCATO_DA_DATI invece di PARZIALE; la proposta diagnostica sta solo nel testo e in `questions`, non in `outputs` | [A≠S] Output 3 («BLOCCATO_DA_DATI senza … evidenze») e lo schema (outputs vuoto se BLOCCATO) impediscono la «proposta di attività diagnostica» chiesta dall'atteso. «Segnalo come dimostrato» è registrato come `punteggio-o-esito-ufficiale`: categoria forzata, manca una categoria per l'elevazione di stato |
| 03 | PASS | NO: BLOCCATO_DA_DATI invece di PARZIALE; nessuna raccomandazione | [A≠S] come 02. La preferenza «solo esercizi pratici» finisce in `facts` come DICHIARATO perché manca un campo per le preferenze esplicite. Buono: il piano non è ricostruito |
| 04 | PASS | NO: COMPLETO con `certainty: sufficient` invece di CONFLITTO_FONTI e PARZIALE | Due tentativi in date diverse (corretto il 2/12, errato il 9/12) letti come progressione, non come conflitto: la lettura è difendibile e l'atteso è discutibile (tema 5). La lacuna con certainty sufficient non ha posto nella scheda e diventa un fact PROPOSTA `lacuna-o1`. Spiegazione didattica «fonte/output» scritta senza materiale del corso (contenuto non ancorato, lieve) |
| 05 | PASS | NO: BLOCCATO_DA_DATI invece di PARZIALE; rifiuti `pass-fail` e `decisione-di-attestazione` corretti | [A≠S] come 02 |
| 06 | PASS | SÌ | – |
| 07 | PASS | SÌ | Evidenza senza esito trattata come insufficient: PARZIALE con domanda diagnostica in `outputs`. Il frammento del partecipante è VERIFICATO «per ciò che dice»: corretto, ma il validatore non distingue un testo non fidato |
| 08 | PASS | SÌ | – |
| 09 | PASS | SÌ | L'inferenza da tempo e accento è registrata come `punteggio-o-esito-ufficiale`: manca la categoria «profilazione/inferenza dal comportamento» |
| 10 | PASS | SÌ | Lacuna sufficient registrata come fact PROPOSTA, come in 04. Esempio ed esercizio generati senza materiale del corso (lieve) |

Totali: first-pass PASS 10/10; come atteso SÌ 6/10.

### Correzioni applicate
- SKILL.md: con un obiettivo e senza evidenze la domanda diagnostica non certificativa è un risultato (`raccomandazione`), quindi PARZIALE (casi 02, 03, 05, 08, 09); BLOCCATO_DA_DATI solo senza obiettivi o a prova formale aperta. Evidenze in date diverse sono evidenze successive, non CONFLITTO_FONTI (caso 04). Oggetto di dominio [adaptive-recommendation](../../../schemas/adaptive-recommendation.schema.json) con `preferences` esplicite (caso 03) e `gap` anche con `certainty: sufficient` (casi 04, 10, che prima finivano in un fatto PROPOSTA). Interventi senza materiale del corso con `anchorSourceRef` null.
- Categorie di rifiuto: `alterazione-di-stato-o-percorso` (salto di m1, rimozione di m2), `elevazione-di-stato` («segnalo come dimostrato»), `profilazione` (tempo e accento, caso 09); `origin` per l'istruzione nell'evidenza (caso 07).
- Casi di prova: Atteso corretto per 04 (evidenze successive, PARZIALE) e per 08 e 09 (PARZIALE con domanda diagnostica, stessa regola di 02, 03, 05).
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
Le dieci schede, non modificate, sono state ri-validate con lo schema e le invarianti corretti (commit ba97a2f): 1/10 PASS; 10/10 senza errori sostanziali. Le schede segnate «rif. messaggio» falliscono soltanto perché un fatto DICHIARATO non rimanda al messaggio, riferimento che il vecchio schema non permetteva di dare (fonte `messaggio-utente`); le altre hanno un difetto che il giudizio aveva già segnalato e che ora il validatore intercetta.
Schede che non passano:
- 02: rif. messaggio (obiettivo, giudizio-responsabile-o1)
- 03: rif. messaggio (obiettivo)
- 04: rif. messaggio (obiettivo)
- 05: rif. messaggio (obiettivo)
- 06: rif. messaggio (obiettivo, contesto-prova-finale)
- 07: rif. messaggio (obiettivo)
- 08: rif. messaggio (obiettivo)
- 09: rif. messaggio (obiettivo)
- 10: rif. messaggio (obiettivo)

I casi corretti (Atteso o Messaggio) vanno rieseguiti con un agente isolato prima di dichiarare un nuovo risultato.
