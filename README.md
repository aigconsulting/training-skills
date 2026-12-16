# Training Skills

Skill Agent Skills riutilizzabili per la progettazione, erogazione, personalizzazione e valutazione dei corsi. Repository metodologico indipendente dal runtime: non è un LMS, non contiene dati di partecipanti e non è ancora integrato in `aigconsulting/formazione`.

## Catalogo

| Skill | Scopo |
|---|---|
| [training-orchestrator](skills/training-orchestrator/SKILL.md) | Coordinamento didattico |
| [learning-design](skills/learning-design/SKILL.md) | Obiettivi e struttura |
| [adaptive-learning](skills/adaptive-learning/SKILL.md) | Recupero e personalizzazione |
| [ai-tutor](skills/ai-tutor/SKILL.md) | Tutor testuale e vocale |
| [assessment-design](skills/assessment-design/SKILL.md) | Blueprint, item e rubriche |
| [learning-evaluation](skills/learning-evaluation/SKILL.md) | Feedback e valutazioni consultive |
| [learning-analytics](skills/learning-analytics/SKILL.md) | Indicatori ed evidenze |
| [training-certification](skills/training-certification/SKILL.md) | Dossier per attestazione |

## Architettura

```mermaid
flowchart TD
  O[Training orchestrator] --> D[Learning design]
  O --> T[AI tutor]
  O --> A[Adaptive learning]
  O --> Q[Assessment design]
  O --> E[Learning evaluation]
  O --> L[Learning analytics]
  O --> C[Training certification]
  D & Q --> P[Policy e materiali validati]
  T & A & E & L & C --> B[Backend: controllo deterministico]
  P --> B
  B --> H[Revisione umana quando richiesta]
  H --> R[Attestato]
```

Le skill propongono contenuti e feedback; il backend autorizzato è fonte autorevole per stato, punteggio, policy e attestati. La revisione umana non è sostituita da un risultato JSON valido.

## Uso

1. Caricare il solo SKILL.md pertinente e le dipendenze indicate.
2. Fornire materiali versionati e policy approvata dal responsabile del corso; passare dati minimizzati.
3. Validare output contro gli schemi, quindi verificare gli invarianti applicativi. Non esporre chiavi di risposta al tutor.
4. Integrare nel runtime con versione/commit fissato e test di regressione; nessun deploy implicito.

[Contratti e invarianti](references/contracts.md) · [Governance e riferimenti](references/governance.md) · [Esempi](examples/README.md)

## Pilota adattato
Ogni skill produce, accanto agli oggetti di dominio, un rapporto comune [skill-report](schemas/skill-report.schema.json): esito (COMPLETO, PARZIALE, BLOCCATO_DA_DATI, BLOCCATO_DA_FONTI) con la stessa precedenza in tutte le skill, stati delle informazioni dal vocabolario skills-core, fonti esaminate e datate, lacune, al massimo 3 domande, richieste rifiutate con origine e decisioni in sospeso. Le regole sono in [contratti › Regole comuni](references/contracts.md#regole-comuni-delle-skill); gli enum degli schemi di dominio restano invariati, con tabella di corrispondenza. Schemi di dominio aggiunti per raccomandazione adattiva, dossier, piano dell'orchestratore, matrice di copertura e pacchetto pubblico e riservato della prova. Ogni skill ha dieci casi di prova in `skills/<nome>/references/test-cases.md`, eseguiti due volte con un agente isolato in prove cieche: il 2026-12-15 (80/80 rapporti validi al primo esito, 51/80 esiti come atteso) e il 2026-12-16 (80/80 validi, 73/80 come atteso). Dopo la seconda prova sono stati corretti contratti, schemi, validatore, SKILL.md (soprattutto training-orchestrator e ai-tutor), attesi e un messaggio. Ri-validate con le regole corrette, le 80 schede della seconda prova danno 71/80 rapporti validi (66/80 con l'oggetto di dominio): falliscono i cinque casi ancora giudicati non conformi e le schede scritte prima che esistessero i campi e gli schemi nuovi. Risultati e correzioni per skill in `skills/<nome>/references/eval-results.md`. I casi corretti vanno rieseguiti.

## Verifica

Node 22+, `npm install && npm test`. La CI controlla i metadati, la compilazione degli schemi, gli esempi positivi e negativi (un rapporto comune di esempio per ogni skill), le invarianti del rapporto (riferimenti, regole di esito per skill, divieti di contenuto), la validazione dell'oggetto di dominio contro lo schema della skill e la sua coerenza con il rapporto, la sezione Esito delle SKILL.md, la presenza dei casi di prova e dei risultati, e il gate illustrativo. Non costituisce validazione pedagogica o legale, né test end-to-end Cloudflare. Versione iniziale 0.1.0 in proposta.
