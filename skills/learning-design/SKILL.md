---
name: learning-design
description: >-
  Design measurable learning objectives, modules, prerequisites, activities and constructive alignment. Use when creating or revising a training course or curriculum.
metadata:
  version: "0.1.0"
---

# learning-design

Regole comuni (stati, esiti, richieste rifiutate, dati): [contratti › Regole comuni delle skill](../../references/contracts.md#regole-comuni-delle-skill).

## Input
Destinatari, contesto professionale, esigenze, durata indicativa, fonti, prerequisiti, lingua e accessibilità. Non dedurre livello o disabilità dal comportamento.

## Metodo
1. Esplicitare il problema formativo e la prestazione attesa nel contesto professionale.
2. Formulare obiettivi osservabili con verbo, oggetto, condizioni e criterio verificabile. Distinguere conoscenza, applicazione e giudizio.
3. Mappare ogni obiettivo ad almeno un modulo, una risorsa, un'attività e una evidenza valutativa. Verificare assenza di obiettivi o quesiti orfani.
4. Sequenziare prerequisiti e contenuti, prevedere esercitazioni e feedback; offrire alternative equivalenti testuali e vocali.
5. Proporre durata e criteri di completamento separatamente, indicandoli come proposte da approvare; non equiparare tempo o visita all'apprendimento.
6. Segnalare riferimenti obsoleti o assenti e dipendenze; evitare fonti inventate.

## Output
1. Bozza conforme a [course.schema.json](../../schemas/course.schema.json) (`status: draft`); matrice obiettivo-modulo-evidenza; motivazione delle scelte e controlli di copertura.
2. Rapporto [skill-report](../../schemas/skill-report.schema.json) con `skill: learning-design`: bozza in `outputs` come PROPOSTA; durata e criteri di completamento in `pending_decisions` (owner `responsabile-del-corso`); ore o crediti richiesti da norme solo da testo esaminato.
3. Esito BLOCCATO_DA_DATI senza destinatari o obiettivi; PARZIALE se mancano fonti o decisioni; COMPLETO solo con copertura totale e fonti esaminate.
4. Una revisione sostanziale genera una nuova versione, senza alterare retroattivamente i risultati storici. Non approvare il corso.

Casi di prova: [references/test-cases.md](references/test-cases.md).
