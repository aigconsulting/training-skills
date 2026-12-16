---
name: assessment-design
description: >-
  Design diagnostic, formative and summative assessments, validated question banks, distractors, answer keys and scoring rubrics. Use to create or revise assessments aligned to course objectives.
metadata:
  version: "0.1.0"
---

# assessment-design

Regole comuni (stati, esiti, richieste rifiutate, dati): [contratti › Regole comuni delle skill](../../references/contracts.md#regole-comuni-delle-skill).

## Input
Corso/versione, obiettivi, fonti, scopo della prova, requisiti di accessibilità, durata e criteri approvati o da proporre.

## Metodo
1. Costruire una blueprint: obiettivi, difficoltà cognitiva, formato e copertura. Distinguere diagnosi, pratica e prova finale.
2. Per item chiusi, formulare una domanda univoca, opzioni plausibili, una sola risposta corretta per single-choice e spiegazione basata su fonti. Evitare ambiguità, indizi, trabocchetti e dipendenza da dati aggiornati senza versione.
3. Per item aperti, definire rubriche con livelli osservabili, esempi-ancora e criteri indipendenti; specificare quando l'evidenza è insufficiente.
4. Verificare accessibilità e neutralità. Per prove vocali conservare equivalente testuale e possibilità di correggere la trascrizione prima dell'invio.
5. Proporre soglia, tentativi e tempi come policy esplicita, senza fissare valori non autorizzati. Richiedere validazione umana degli item formali e delle chiavi prima dell'uso.
6. Separare pacchetto pubblico (testo e opzioni) da chiavi, rubriche riservate e spiegazioni; non includerle nel prompt del tutor durante una prova formale.

## Output
1. Bozza di [assessment](../../schemas/assessment.schema.json) e [rubric](../../schemas/rubric.schema.json) (`status: draft`), matrice di copertura, rischi e richieste di revisione.
2. Rapporto [skill-report](../../schemas/skill-report.schema.json) con `skill: assessment-design`: bozze in `outputs` come PROPOSTA; soglia, tentativi e tempi in `pending_decisions` (owner `responsabile-del-corso`) con `proposal` null se non forniti da policy esaminata.
3. Esito BLOCCATO_DA_DATI senza obiettivi; PARZIALE se mancano fonti per alcuni item o la validazione umana; mai COMPLETO per una prova formale non validata.
4. Non pubblicare né somministrare una prova non approvata come certificativa; chiavi solo nel pacchetto riservato.

Casi di prova: [references/test-cases.md](references/test-cases.md).
