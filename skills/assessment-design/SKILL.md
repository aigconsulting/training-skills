---
name: assessment-design
description: >-
  Design diagnostic, formative and summative assessments, validated question banks, distractors, answer keys and scoring rubrics. Use to create or revise assessments aligned to course objectives.
metadata:
  version: "0.1.0"
---

# assessment-design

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
Bozza di [assessment](../../schemas/assessment.schema.json) e [rubric](../../schemas/rubric.schema.json), matrice di copertura, rischi e richieste di revisione. Non pubblicare né somministrare una prova non approvata come certificativa.
