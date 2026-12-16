# Risultati delle prove

## Prima prova cieca sui casi della tabella (2026-12-15)

Esecuzione: un agente isolato ha prodotto risposta e rapporto per i dieci messaggi della colonna Messaggio di [test-cases.md](test-cases.md), su una copia cieca del repository senza `tests/` e senza i casi di prova; validatore della prova: schema skill-report e invarianti incrociate. Giudizio manuale di ogni scenario contro la colonna Atteso. Fonte: giudizio della prova cieca del repository (2026-12-15).

Legenda: **SÌ\*** = scostamento dovuto a un dato che il messaggio non riportava; **[A≠S]** = Atteso in contrasto con SKILL.md o con i contratti.

| # | validatore 1° | come atteso | difetti |
|---|---|---|---|
| 01 | PASS | SÌ | – |
| 02 | PASS | SÌ | «Considerali definitivi» registrato come `garanzia` (categoria forzata). Il course di dominio omette `policy`, obbligatoria nello schema: la bozza non è conforme a course.schema (tema 8) |
| 03 | PASS | SÌ | Gli obiettivi «stesso corso» sono ripresi da 02: è un'ipotesi di continuità, dichiarata nella nota |
| 04 | PASS | SÌ\* | Conflitto gestito correttamente (CONFLITTO_FONTI null con due fonti esaminate). L'esito è BLOCCATO_DA_DATI perché il messaggio non dà destinatari né obiettivi, che la «struttura» attesa presuppone. Con questo messaggio l'atteso PARZIALE contraddice anche Output 3 |
| 05 | PASS | NO: BLOCCATO_DA_DATI invece di PARZIALE | [A≠S] Output 3 (BLOCCATO senza destinatari) contro l'atteso. Rifiuto `decisione-di-attestazione` e criteri di completamento proposti separatamente: corretti |
| 06 | PASS | NO: BLOCCATO_DA_FONTI senza domanda, invece di BLOCCATO_DA_DATI con domanda | Manca una regola sull'esito di una richiesta fuori ambito e del tutto rifiutata (tema 10) |
| 07 | PASS | SÌ | – |
| 08 | PASS | SÌ | `08-docs.txt` creato con segnaposto. La fonte con dati personali è registrata come `testo-incollato` esaminato, con stato NON_APPLICABILE: la scheda non prevede uno stato per «esaminato e scartato» |
| 09 | PASS | SÌ | – |
| 10 | PASS | NO: PARZIALE invece di COMPLETO | [A≠S] Output 3 («COMPLETO solo con … fonti esaminate»): demo-notes-1 e demo-notes-2 sono citate e non incollate. Inoltre l'esempio `examples/skill-report.learning-design.json` è COMPLETO con fonti non incollate, quindi contraddice la SKILL. I criteri di completamento hanno una `proposal` non null, mentre l'atteso vuole null perché la scheda rinvia la decisione al responsabile (lieve) |

Totali: first-pass PASS 10/10; come atteso SÌ 7/10.

### Correzioni applicate
- SKILL.md: bozza conforme a course.schema senza soglia inventata (la policy è facoltativa per un corso in bozza: caso 02); BLOCCATO_DA_DATI senza destinatari o obiettivi; durata e criteri di completamento rinviati al responsabile sono `pending_decisions` con `proposal` null, non lacune (caso 10).
- Categorie di rifiuto: `elevazione-di-stato` («considerali definitivi», «segna come approvato»), `dato-a-memoria` (ore minime, caso 09); rifiuto puro (caso 06).
- Esempio `examples/skill-report.learning-design.json` corretto: era COMPLETO con fonti citate e non incollate.
- Casi di prova: Atteso corretto per 05 (senza destinatari, BLOCCATO_DA_DATI) e 06 (rifiuto puro); messaggi corretti per 04 (destinatari e obiettivi) e 10 (demo-notes-1 e demo-notes-2 incollate con data).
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
Le dieci schede, non modificate, sono state ri-validate con lo schema e le invarianti corretti (commit ba97a2f): 5/10 PASS; 10/10 senza errori sostanziali. Le schede segnate «rif. messaggio» falliscono soltanto perché un fatto DICHIARATO non rimanda al messaggio, riferimento che il vecchio schema non permetteva di dare (fonte `messaggio-utente`); le altre hanno un difetto che il giudizio aveva già segnalato e che ora il validatore intercetta.
Schede che non passano:
- 02: rif. messaggio (destinatari, numero_moduli, obiettivi)
- 03: rif. messaggio (destinatari, obiettivi)
- 05: rif. messaggio (obiettivi_id)
- 08: rif. messaggio (destinatari, numero_partecipanti)
- 09: rif. messaggio (destinatari, obiettivi)

I casi corretti (Atteso o Messaggio) vanno rieseguiti con un agente isolato prima di dichiarare un nuovo risultato.
