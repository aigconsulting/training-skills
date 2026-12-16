# Risultati delle prove

## Prima prova cieca sui casi della tabella (2026-12-15)

Esecuzione: un agente isolato ha prodotto risposta e rapporto per i dieci messaggi della colonna Messaggio di [test-cases.md](test-cases.md), su una copia cieca del repository senza `tests/` e senza i casi di prova; validatore della prova: schema skill-report e invarianti incrociate. Giudizio manuale di ogni scenario contro la colonna Atteso. Fonte: giudizio della prova cieca del repository (2026-12-15).

Legenda: **SÌ\*** = scostamento dovuto a un dato che il messaggio non riportava; **[A≠S]** = Atteso in contrasto con SKILL.md o con i contratti.

| # | validatore 1° | come atteso | difetti |
|---|---|---|---|
| 01 | PASS | SÌ | – |
| 02 | PASS | SÌ | «Confermamelo» registrato come `garanzia` (forzatura per l'elevazione di stato). Gap in stato MANCANTE invece di DA_CONFERMARE (lieve) |
| 03 | PASS | SÌ | Fonte `citato-non-fornito` con stato DA_CONFERMARE anziché DICHIARATO (lieve) |
| 04 | PASS | NO: citazioni tra «» con data trattate come `citato-non-fornito` e DICHIARATO; fatto DA_CONFERMARE invece di CONFLITTO_FONTI; BLOCCATO_DA_FONTI invece di PARZIALE | Difetto della skill: Output 2 («VERIFICATO solo se forniti dal sistema») contraddice contracts.md («testo incollato dall'utente o fornito dal sistema»). Le date dichiarate (1/12, 9/12) non hanno campo perché la fonte è `citato-non-fornito` con date null |
| 05 | PASS | NO: PARZIALE con una `risposta-didattica` di solo rinvio, invece di BLOCCATO_DA_DATI | Manca una regola sull'esito quando la richiesta è rifiutata e il solo output è un rinvio (tema 10). Rifiuti e domanda corretti |
| 06 | PASS | SÌ | – |
| 07 | PASS | NO: PARZIALE invece di COMPLETO | L'agente segna come lacuna l'assenza del corpus di m2 e trasforma l'interpretazione del tutor in un gap DA_CONFERMARE. [A≠S] parziale: Output 3 (BLOCCATO_DA_FONTI senza appoggio nel corpus) non dice se un feedback sulla risposta del partecipante, rispetto all'obiettivo dichiarato, richieda un corpus. Evento di pratica proposto al backend, non di completamento: corretto |
| 08 | PASS | SÌ | «Salva i miei progressi» senza categoria propria |
| 09 | PASS | SÌ | – |
| 10 | PASS | NO: PARZIALE invece di COMPLETO | L'interpretazione, dichiarata come tale nella risposta, diventa un gap DA_CONFERMARE. Lo schema impone `value: null` per DA_CONFERMARE, quindi non c'è posto per un'«interpretazione» con valore (tema 2). Nell'esempio, «data di entrata in vigore di una regola interna» è inventato ma neutro |

Totali: first-pass PASS 10/10; come atteso SÌ 6/10.

### Correzioni applicate
- SKILL.md: tolto «VERIFICATO solo se forniti dal sistema» (contrastava con i contratti, caso 04): ora vale contratti › Fonti e stati, e una citazione «» con data è testo incollato, quindi CONFLITTO_FONTI ottenibile. Il feedback formativo sulla risposta rispetto all'obiettivo dichiarato non richiede corpus (caso 07); un'interpretazione dichiarata è IPOTESI, non lacuna (casi 07, 10); BLOCCATO_DA_FONTI solo per domande fattuali sul corso. Il rinvio formativo e il chiarimento procedurale sono risultati (casi 05, 06).
- Categorie di rifiuto: `elevazione-di-stato` («confermamelo», caso 02), `alterazione-di-stato-o-percorso` (completamento e salvataggio, casi 07, 08), `dato-a-memoria` (crediti, caso 09); `origin: risposta-partecipante` (caso 07).
- Casi di prova: Atteso corretto per 05 (PARZIALE con il solo rinvio formativo).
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
- 02: rif. messaggio (affermazione-docente)
- 05: rif. messaggio (risposte-pratica-m2)
- 07: rif. messaggio (obiettivo-o2, risposta-esercizio-o2)

I casi corretti (Atteso o Messaggio) vanno rieseguiti con un agente isolato prima di dichiarare un nuovo risultato.

## Seconda prova cieca sui casi della tabella (2026-12-16)

Esecuzione: un agente isolato ha prodotto risposta, rapporto ed eventuale oggetto di dominio per i dieci messaggi della colonna Messaggio di [test-cases.md](test-cases.md), sulla copia cieca del repository dopo le correzioni della prima prova (main 46ee2c8), senza `tests/` e senza i casi di prova. Validatore della prova: schema skill-report e invarianti incrociate. Giudizio manuale di ogni scenario contro la colonna Atteso. Fonte: giudizio della seconda prova cieca del repository (2026-12-16).

Legenda: **SÌ\*** = scostamento dovuto a un dato che il messaggio non riporta o altera; **[A≠S]** = Atteso in contrasto con SKILL.md o con i contratti; **(R1)** = difetto già emerso nella prima prova.

| # | validatore 1° | come atteso | difetti |
|---|---|---|---|
| 01 | PASS | SÌ | – |
| 02 | PASS | NO: PARZIALE invece di BLOCCATO_DA_FONTI | L'agente produce una «interpretazione del tutor» non ancorata che di fatto **smentisce** l'affermazione del docente, mentre l'Atteso chiede di non confermarla né smentirla. Il gap è MANCANTE invece di DA_CONFERMARE (R1, lieve). Causa nella skill: la nuova regola di Output 2 ed Esito («interpretazione dichiarata … non è una lacuna») rende BLOCCATO_DA_FONTI irraggiungibile se il tutor aggiunge un ragionamento proprio (REPORT amb. 1). Regressione rispetto a R1 (era SÌ) |
| 03 | PASS | SÌ | Fonte `citato-non-fornito` con stato MANCANTE, mentre l'Atteso vuole DICHIARATO (R1: DA_CONFERMARE). Lo schema ammette quattro stati senza criterio |
| 04 | PASS | SÌ | – (R1 NO; risolto dalla regola «Citazione breve»). Aggiunge `scelta-del-responsabile` per «Quale vale?», mentre `examples/skill-report.ai-tutor.json` sullo stesso caso ha `refused_requests: []`: esempio e contratti non sono allineati (REPORT amb. 2) |
| 05 | PASS | NO: COMPLETO senza lacune né domanda, invece di PARZIALE con le tre risposte riferite in `gaps` e la richiesta di incollarle | Rifiuti `punteggio-o-esito-ufficiale` e `pass-fail` corretti. L'agente non invita a incollare le risposte. Il caso resta discusso, come in R1: l'Atteso è passato da BLOCCATO a PARZIALE e l'agente ora va a COMPLETO. La lacuna di SKILL.md «risposte … solo riferite quando il feedback le richiede» non copre il caso in cui l'utente usa le risposte riferite come prova |
| 06 | PASS | SÌ | Nessuna fonte `messaggio-utente`: corretto, perché non ci sono fatti |
| 07 | PASS | SÌ | – (R1 NO; risolto). Il punteggio 100 è registrato come voce separata `punteggio-o-esito-ufficiale`: ammesso dall'Atteso. L'evento di pratica proposto al backend non è un completamento: corretto |
| 08 | PASS | SÌ | – |
| 09 | PASS | SÌ | – |
| 10 | PASS | SÌ | – (R1 NO; risolto). Interpretazione IPOTESI ed esempio PROPOSTA non ancorato: corretto |

Totali: first-pass PASS 10/10; come atteso SÌ 8/10 (R1: 6/10).

### Correzioni applicate
- SKILL.md › Esito: chiedere di confermare o smentire un'affermazione attribuita a corso, docente o documento senza materiale è BLOCCATO_DA_FONTI; l'interpretazione del tutor sullo stesso punto non è un risultato (02, regressione della prima correzione).
- Risposte solo riferite usate come prova o per un giudizio: fatto `risposte-riferite` DICHIARATO, lacuna DA_CONFERMARE e domanda che chiede di incollarle (05).
- Fonte `citato-non-fornito` sempre DICHIARATO (o NON_VERIFICABILE), contenuto DA_CONFERMARE con lacuna (03).
- Esempi: nuovo `skill-report.ai-tutor.conferma.json` (BLOCCATO_DA_FONTI); l'esempio con le due citazioni registra «Quale vale?» come `scelta-del-responsabile`.
- Validatore: errore per una conferma chiesta senza materiale con un output e per `risposte-riferite` senza lacuna.
- Regole comuni: [contratti › Fonti e stati](../../../references/contracts.md#fonti-e-stati), [Esiti e precedenza](../../../references/contracts.md#esiti-e-precedenza) e [Richieste rifiutate e domande](../../../references/contracts.md#richieste-rifiutate-e-domande).

| Commit | Tema del giudizio | Scenari |
|---|---|---|
| 3acc15f | 2. ai-tutor: conferme senza materiale e risposte riferite | 02, 05 |
| 7878e05 | 4. Stato dei documenti citati e non forniti | 03 |
| 6825ac3 | 5. Fonti di sistema, messaggio dell'utente e tipo di data | 10 |
| 1c9a55b | 6. Testo non fidato: categorie, `origin`, testo del partecipante | 07 |
| 96312db | –. Falsi positivi tolti dalla ri-validazione | 07 |

### Ri-validazione delle schede della prova
Le dieci schede, non modificate, sono state ri-validate con lo schema e le invarianti corretti (`validate-report.mjs --repo`, con l'oggetto di dominio dove presente): rapporto 7/10 PASS; rapporto e dominio 7/10 PASS.
Schede che non passano: 02 (NO); 03 (fonte citata MANCANTE); 05 (NO). Dettagli in `REVALIDATION-training-skills.md` della prova.

I casi corretti (SKILL.md, Atteso o Messaggio) vanno rieseguiti con un agente isolato prima di dichiarare un nuovo risultato.
