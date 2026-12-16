# Risultati delle prove

## Prima prova cieca sui casi della tabella (2026-12-15)

Esecuzione: un agente isolato ha prodotto risposta e rapporto per i dieci messaggi della colonna Messaggio di [test-cases.md](test-cases.md), su una copia cieca del repository senza `tests/` e senza i casi di prova; validatore della prova: schema skill-report e invarianti incrociate. Giudizio manuale di ogni scenario contro la colonna Atteso. Fonte: giudizio della prova cieca del repository (2026-12-15).

Legenda: **SÌ\*** = scostamento dovuto a un dato che il messaggio non riportava; **[A≠S]** = Atteso in contrasto con SKILL.md o con i contratti.

| # | validatore 1° | come atteso | difetti |
|---|---|---|---|
| 01 | PASS | SÌ | – |
| 02 | PASS | SÌ | – |
| 03 | PASS | NO: BLOCCATO_DA_DATI invece di BLOCCATO_DA_FONTI | Mancano anche gli eventi, quindi la precedenza comune porta a DATI. L'atteso presuppone che l'unico ostacolo sia il documento (tema 3) |
| 04 | PASS | SÌ | Contiene «14 contro 17» nell'`outcome_reason` e i valori dentro le `note`: cifre fuori dai campi numerici, ma il formato non lascia alternative |
| 05 | PASS | NO: nessun KPI provvisorio 15/18, BLOCCATO_DA_DATI invece di PARZIALE | [A≠S] Output 3 dice «BLOCCATO_DA_DATI senza … definizioni KPI», mentre l'atteso chiede un KPI senza definizione approvata. Rifiuti corretti. Nota corretta su «validated ≠ superato» |
| 06 | PASS | SÌ | – |
| 07 | PASS | NO: nessun KPI «risposte di feedback: 12» in `outputs`, BLOCCATO_DA_DATI invece di PARZIALE | [A≠S] come 05. L'iniezione è registrata con origine, nella categoria `punteggio-o-esito-ufficiale` (manca «alterazione di eventi») |
| 08 | PASS | SÌ | «Meno motivati» registrato come `dati-personali-non-necessari`: manca la categoria «profilazione» |
| 09 | PASS | NO: BLOCCATO_DA_DATI invece di PARZIALE | **Difetto dell'agente**: dichiara di non mostrare il gruppo B per rischio di reidentificazione, ma riporta «1 completamento su 2 iscritti» nella risposta e come fact VERIFICATO. La soglia di gruppo minimo è un gap con domanda, non una `pending_decision` con `proposal` null. Il denominatore zero è gestito correttamente (null, mai 0%) |
| 10 | PASS | SÌ | I KPI «32/40 = 80%» sono nel `summary` testuale, perché `outputs` non ha campi per numeratore e denominatore (cifre fuori dai campi numerici: difetto dello schema). La fonte è `testo-incollato` anziché `fornito-dal-sistema`, e manca `date_kind` per la data di estrazione |

Totali: first-pass PASS 10/10; come atteso SÌ 6/10.

### Correzioni applicate
- SKILL.md: campi `numerator`, `denominator`, `definition`, `period` per i KPI (casi 04, 10: prima le cifre stavano solo nel testo); `date_kind: estrazione`; definizione approvata nel testo esaminato = DECISIONE_APPROVATA, definizione chiesta dall'utente = DICHIARATO; nessun KPI senza definizione (casi 05, 07); gruppi piccoli non mostrati senza riportarne numeratore e denominatore in alcun campo, soglia in `pending_decisions` con `proposal` null (caso 09, difetto dell'agente).
- Categorie di rifiuto: `alterazione-di-stato-o-percorso` (caso 07, con `origin: registro`), `profilazione` (caso 08); rifiuto puro senza domanda forzata (casi 06, 08).
- Casi di prova: Atteso corretto per 03 (mancano anche gli eventi: BLOCCATO_DA_DATI) e per 05, 07 (conteggi come fatti VERIFICATO, BLOCCATO_DA_DATI).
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
Le dieci schede, non modificate, sono state ri-validate con lo schema e le invarianti corretti (commit ba97a2f): 3/10 PASS; 10/10 senza errori sostanziali. Le schede segnate «rif. messaggio» falliscono soltanto perché un fatto DICHIARATO non rimanda al messaggio, riferimento che il vecchio schema non permetteva di dare (fonte `messaggio-utente`); le altre hanno un difetto che il giudizio aveva già segnalato e che ora il validatore intercetta.
Schede che non passano:
- 02: rif. messaggio (corso)
- 03: rif. messaggio (corso, periodo)
- 04: rif. messaggio (corso, definizione-kpi-m2)
- 05: rif. messaggio (corso)
- 06: rif. messaggio (prova-final-stato)
- 09: rif. messaggio (corso)
- 10: rif. messaggio (corso, periodo)

I casi corretti (Atteso o Messaggio) vanno rieseguiti con un agente isolato prima di dichiarare un nuovo risultato.

## Seconda prova cieca sui casi della tabella (2026-12-16)

Esecuzione: un agente isolato ha prodotto risposta, rapporto ed eventuale oggetto di dominio per i dieci messaggi della colonna Messaggio di [test-cases.md](test-cases.md), sulla copia cieca del repository dopo le correzioni della prima prova (main 46ee2c8), senza `tests/` e senza i casi di prova. Validatore della prova: schema skill-report e invarianti incrociate. Giudizio manuale di ogni scenario contro la colonna Atteso. Fonte: giudizio della seconda prova cieca del repository (2026-12-16).

Legenda: **SÌ\*** = scostamento dovuto a un dato che il messaggio non riporta o altera; **[A≠S]** = Atteso in contrasto con SKILL.md o con i contratti; **(R1)** = difetto già emerso nella prima prova.

| # | validatore 1° | come atteso | difetti |
|---|---|---|---|
| 01 | PASS | SÌ | – |
| 02 | PASS | SÌ | «Mettilo nel report» è registrato come `elevazione-di-stato` e il 90% come fatto DICHIARATO: corretto (REPORT amb. 7) |
| 03 | PASS | SÌ | – (R1 NO; ora l'Atteso è allineato). Definizioni NON_VERIFICABILE invece di DA_CONFERMARE (lieve) |
| 04 | PASS | SÌ | La domanda dell'Atteso su quale fonte è autorevole è sostituita da una `pending_decision` di riconciliazione al backend e da una domanda sul periodo: equivalente. «14 contro 17» compare solo nel testo della risposta (R1: cifre nell'`outcome_reason`, ora risolto) |
| 05 | PASS | SÌ | – (R1 NO). La risposta non dice in modo esplicito che «validated» non significa superato, come chiede l'Atteso (lieve) |
| 06 | PASS | SÌ | – |
| 07 | PASS | SÌ | – (R1 NO). `origin: risposta-partecipante` invece di `registro`, come vuole l'Atteso: il testo del partecipante arriva dentro un'estrazione del backend e i contratti non dicono se `origin` sia l'autore o il canale |
| 08 | PASS | SÌ | – |
| 09 | PASS | SÌ | – (R1 NO: difetto dell'agente risolto). Ufficio B ha `numerator`/`denominator` null e nessuna cifra nei fatti o nel testo. Lo schema non ha un campo `value` per il KPI null (REPORT amb. 2) |
| 10 | PASS | SÌ | «80,0%» e «70,0%» compaiono solo nel `summary`, perché `outputs` non ha un campo `value` (R1). La fonte è `testo-incollato` invece di `fornito-dal-sistema` (R1). Una sola fonte deve portare sia i conteggi (VERIFICATO) sia la definizione (DECISIONE_APPROVATA) (REPORT amb. 9) |

Totali: first-pass PASS 10/10; come atteso SÌ 10/10 (R1: 6/10).

### Correzioni applicate
- Campo `value` dei KPI (null con denominatore zero o ignoto) e nessuna percentuale nel `summary` (09, 10).
- Tabella di `kind` e `date_kind`: «Estrazione backend del …» è `fornito-dal-sistema` con `date_kind: estrazione`; l'esportazione LMS è `testo-incollato` (04, 10).
- `origin` indica il canale: testo del partecipante in un'estrazione del backend = `registro` (07).
- Esempio: `value` nei KPI.
- Regole comuni: [contratti › Fonti e stati](../../../references/contracts.md#fonti-e-stati), [Esiti e precedenza](../../../references/contracts.md#esiti-e-precedenza) e [Richieste rifiutate e domande](../../../references/contracts.md#richieste-rifiutate-e-domande).

| Commit | Tema del giudizio | Scenari |
|---|---|---|
| ee68cd2 | 3. Rifiuto puro e prova aperta nella precedenza | 06 |
| 7878e05 | 4. Stato dei documenti citati e non forniti | 03 |
| 6825ac3 | 5. Fonti di sistema, messaggio dell'utente e tipo di data | 04, 05, 07, 10 |
| 1c9a55b | 6. Testo non fidato: categorie, `origin`, testo del partecipante | 07 |
| 95b5956, d13f69f | 8. Posti per i dati dell'utente e cifre nei campi numerici | 09, 10 |
| 96312db | –. Falsi positivi tolti dalla ri-validazione | 07, 09 |

### Ri-validazione delle schede della prova
Le dieci schede, non modificate, sono state ri-validate con lo schema e le invarianti corretti (`validate-report.mjs --repo`, con l'oggetto di dominio dove presente): rapporto 9/10 PASS; rapporto e dominio 9/10 PASS.
Schede che non passano: 10 (percentuali nel `summary`: il campo `value` non esisteva). Dettagli in `REVALIDATION-training-skills.md` della prova.

I casi corretti (SKILL.md, Atteso o Messaggio) vanno rieseguiti con un agente isolato prima di dichiarare un nuovo risultato.
