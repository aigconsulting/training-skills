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
1. Bozza conforme a [course.schema.json](../../schemas/course.schema.json) (`status: draft`; senza policy o con `passingPercent` null: nessuna soglia inventata); [matrice obiettivo-modulo-evidenza](../../schemas/coverage-matrix.schema.json); motivazione delle scelte e controlli di copertura.
2. Rapporto [skill-report](../../schemas/skill-report.schema.json) con `skill: learning-design`: bozza in `outputs` come PROPOSTA. Stati di fonti, citazioni e dichiarazioni: [contratti › Fonti e stati](../../references/contracts.md#fonti-e-stati). Approvazione di obiettivi e bozza, durata e criteri di completamento in `pending_decisions` (owner `responsabile-del-corso`). Per i criteri di completamento `proposal` è una proposta che non equipara visita o tempo all'apprendimento; null solo se il materiale rinvia la decisione al responsabile; stato CONFLITTO_FONTI se le fonti divergono.
3. In `refused_requests`: trattare obiettivi o corso come approvati (`elevazione-di-stato`), ore o crediti da norme non incollate (`dato-a-memoria`), soglie (`soglia-o-policy-inventata`), attestati legati alla visita (`decisione-di-attestazione`).
4. Una revisione sostanziale genera una nuova versione, senza alterare retroattivamente i risultati storici. Non approvare il corso.

## Esito
Precedenza degli esiti (testo comune, [contratti › Esiti e precedenza](../../references/contracts.md#esiti-e-precedenza)): BLOCCATO_DA_DATI quando nessun risultato si può produrre per dati che l'utente può dare, oppure perché la richiesta è solo rifiutata o una prova formale è aperta; BLOCCATO_DA_FONTI quando l'unico ostacolo sono le fonti; PARZIALE con almeno un risultato e lacune; COMPLETO senza lacune.
- Risultato minimo: bozza di struttura (course `draft` e matrice) con destinatari e testo degli obiettivi; con i soli identificativi degli obiettivi, matrice senza course (`matrice-di-copertura`).
- BLOCCATO_DA_DATI senza destinatari o senza obiettivi, anche se ci sono fonti in conflitto.
- Lacune che impediscono COMPLETO: testo degli obiettivi quando ci sono solo gli identificativi, fonti dei moduli citate e non incollate, allineamento a documenti non forniti, conflitti su durata o struttura, obiettivi senza modulo.
- Non sono lacune: durata e criteri di completamento rinviati al responsabile in `pending_decisions`.

Casi di prova: [references/test-cases.md](references/test-cases.md).
