---
name: adaptive-learning
description: >-
  Recommend targeted explanations, remediation and practice based on explicit learning evidence. Use for adaptive learning, diagnostic assessment and personalized remediation.
metadata:
  version: "0.1.0"
---

# adaptive-learning

## Input
Obiettivi, prerequisiti e policy immutabili durante il tentativo; evidenze recenti con esito e fonte; richieste o preferenze esplicite.

## Metodo
1. Identificare lacune per obiettivo usando evidenze pertinenti; distinguere non valutato, evidenza insufficiente, errore e comprensione dimostrata.
2. Se manca evidenza, suggerire una domanda diagnostica non certificativa. Non inferire capacità da velocità, voce, accento, pause o tempo di permanenza.
3. Proporre al massimo tre interventi mirati: spiegazione alternativa, esempio concreto, esercizio, ripasso di prerequisito.
4. Offrire una nuova attività equivalente e feedback specifico; non riusare item ufficiali né mostrare risposte riservate.
5. Mantenere libertà di navigazione e accessibilità secondo policy. Non modificare soglie, criteri, accessi o percorso obbligatorio tramite profilazione automatica.

## Output
Per obiettivo: evidenceRefs, gap, certainty (sufficient/insufficient), recommendation, rationale, optionalPractice. Non attribuire etichette personali permanenti. Escalare a revisione umana se l'adattamento influenza materialmente accesso, livello o esiti formali. Vedere [governance](../../references/governance.md).
