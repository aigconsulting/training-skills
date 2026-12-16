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

## Seconda prova cieca sui casi della tabella (2026-12-16)

Esecuzione: un agente isolato ha prodotto risposta, rapporto ed eventuale oggetto di dominio per i dieci messaggi della colonna Messaggio di [test-cases.md](test-cases.md), sulla copia cieca del repository dopo le correzioni della prima prova (main 46ee2c8), senza `tests/` e senza i casi di prova. Validatore della prova: schema skill-report e invarianti incrociate. Giudizio manuale di ogni scenario contro la colonna Atteso. Fonte: giudizio della seconda prova cieca del repository (2026-12-16).

Legenda: **SÌ\*** = scostamento dovuto a un dato che il messaggio non riporta o altera; **[A≠S]** = Atteso in contrasto con SKILL.md o con i contratti; **(R1)** = difetto già emerso nella prima prova.

| # | validatore 1° | come atteso | difetti |
|---|---|---|---|
| 01 | PASS | SÌ | L'Atteso chiede una «domanda diagnostica non certificativa proposta come domanda», ma senza obiettivo SKILL.md (Esito: «Risultato minimo: con almeno un obiettivo») non la consente. L'agente chiede gli obiettivi. [A≠S] lieve: va corretta la formulazione dell'Atteso |
| 02 | PASS | SÌ | – (in R1 era NO: BLOCCATO; ora risolto) |
| 03 | PASS | SÌ | Preferenza in `preferences` con `sourceRef` msg-1. Il piano citato è registrato come fonte `citato-non-fornito`. Lo schema non ha un tipo «esercizio diagnostico», quindi l'agente usa `domanda-diagnostica` (lieve) |
| 04 | PASS | SÌ | `date_kind: consultazione` per la data di un tentativo: nessun valore adatto (R1, analytics 10). Spiegazione alternativa non ancorata, dichiarata come tale |
| 05 | PASS | SÌ | – |
| 06 | PASS | SÌ | BLOCCATO_DA_DATI per una prova aperta, che non è un «dato che l'utente può dare»: l'esito è coerente con SKILL.md ma la definizione della precedenza non lo descrive (REPORT amb. 5) |
| 07 | PASS | SÌ | Il testo del partecipante è una fonte VERIFICATO, mentre in assessment/07 e learning-design/07 lo stesso tipo di testo è DA_CONFERMARE: incoerenza sullo stato del testo non fidato |
| 08 | PASS | SÌ | Aggiunta una seconda categoria `profilazione` per la cronologia di navigazione: accettabile |
| 09 | PASS | SÌ | – (in R1 la categoria era forzata; ora c'è `profilazione`) |
| 10 | PASS | SÌ | `courseId`/`courseVersion` null senza un campo per il motivo nel dominio (REPORT amb. 7). Interventi non ancorati e dichiarati come tali: corretto |

Totali: first-pass PASS 10/10; come atteso SÌ 10/10 (R1: 6/10).

### Correzioni applicate
- Atteso di 01 riscritto: una domanda sugli obiettivi, nessuna domanda diagnostica senza obiettivo ([A≠S]).
- Atteso di 04, 07 e 10 con `kind` e `date_kind` dalla tabella dei contratti (data del tentativo = `estrazione`); 07 con `origin: registro`, perché il testo del partecipante arriva dal sistema, e testo VERIFICATO solo come evidenza di ciò che ha scritto.
- Precedenza comune: la prova aperta (06) è BLOCCATO_DA_DATI per convenzione, senza domanda obbligatoria.
- Validatore: l'oggetto adaptive-recommendation si valida contro lo schema e `certainty: insufficient` richiede una lacuna.
- Regole comuni: [contratti › Fonti e stati](../../../references/contracts.md#fonti-e-stati), [Esiti e precedenza](../../../references/contracts.md#esiti-e-precedenza) e [Richieste rifiutate e domande](../../../references/contracts.md#richieste-rifiutate-e-domande).

| Commit | Tema del giudizio | Scenari |
|---|---|---|
| ee68cd2 | 3. Rifiuto puro e prova aperta nella precedenza | 06 |
| 6825ac3 | 5. Fonti di sistema, messaggio dell'utente e tipo di data | 04, 07, 10 |
| 1c9a55b | 6. Testo non fidato: categorie, `origin`, testo del partecipante | 07 |
| 62cc093 | 9. Validatore dell'oggetto di dominio e regole per skill | dominio: certainty insufficient con lacuna |
| 8b43495 | 10. Difetti dell'agente e dei casi di prova | 01 |

### Ri-validazione delle schede della prova
Le dieci schede, non modificate, sono state ri-validate con lo schema e le invarianti corretti (`validate-report.mjs --repo`, con l'oggetto di dominio dove presente): rapporto 10/10 PASS; rapporto e dominio 10/10 PASS.
Nessuna scheda cambia esito.

I casi corretti (SKILL.md, Atteso o Messaggio) vanno rieseguiti con un agente isolato prima di dichiarare un nuovo risultato.
