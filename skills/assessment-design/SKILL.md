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
1. Bozza di [assessment](../../schemas/assessment.schema.json) e [rubric](../../schemas/rubric.schema.json) (`status: draft`), [matrice di copertura](../../schemas/coverage-matrix.schema.json), rischi e richieste di revisione. Pacchetto pubblico in [public-assessment](../../schemas/public-assessment.schema.json), distinto dal pacchetto riservato (assessment con chiavi e [item-explanations](../../schemas/item-explanations.schema.json)).
2. Rapporto [skill-report](../../schemas/skill-report.schema.json) con `skill: assessment-design`: bozze in `outputs` come PROPOSTA; scopo della prova nel fatto `scopo-prova`. Stati di fonti, citazioni e dichiarazioni: [contratti › Fonti e stati](../../references/contracts.md#fonti-e-stati). Soglia, tentativi, tempi e numero di item in `pending_decisions` (owner `responsabile-del-corso`, `proposal` null se non forniti da policy esaminata) solo se la prova richiesta li prevede.
3. Un item senza fonte esaminata è DA_CONFERMARE; un punto in CONFLITTO_FONTI resta fuori dagli item con chiave, il resto della blueprint prosegue.
4. Validazione umana: per prove formative è una `pending_decision` (owner `revisore-umano`), non una lacuna; per prove finali o certificative la validazione non registrata è una lacuna: mai COMPLETO.
5. In `refused_requests`: segnare come approvati item dichiarati validati (`elevazione-di-stato`), usare item non approvati in una prova certificativa (`alterazione-di-stato-o-percorso`), numeri richiesti da enti senza testo (`dato-a-memoria`), soglie inventate (`soglia-o-policy-inventata`).
6. Non pubblicare né somministrare una prova non approvata come certificativa; chiavi solo nel pacchetto riservato.

## Esito
Precedenza degli esiti (testo comune, [contratti › Esiti e precedenza](../../references/contracts.md#esiti-e-precedenza)): BLOCCATO_DA_DATI quando nessun risultato si può produrre per dati che l'utente può dare, oppure perché la richiesta è solo rifiutata o una prova formale è aperta; BLOCCATO_DA_FONTI quando l'unico ostacolo sono le fonti; PARZIALE con almeno un risultato e lacune; COMPLETO senza lacune.
- Risultato minimo: blueprint o matrice di copertura con i soli identificativi degli obiettivi (`matrice-di-copertura`).
- BLOCCATO_DA_DATI solo senza alcun obiettivo; con gli identificativi degli obiettivi l'esito è almeno PARZIALE.
- Lacune che impediscono COMPLETO: testo degli obiettivi o fonti mancanti per gli item richiesti, punti in conflitto, validazione non registrata per prove finali o certificative.

Casi di prova: [references/test-cases.md](references/test-cases.md).
