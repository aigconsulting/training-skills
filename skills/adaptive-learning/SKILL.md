---
name: adaptive-learning
description: >-
  Recommend targeted explanations, remediation and practice based on explicit learning evidence. Use for adaptive learning, diagnostic assessment and personalized remediation.
metadata:
  version: "0.1.0"
---

# adaptive-learning

Regole comuni (stati, esiti, richieste rifiutate, dati): [contratti › Regole comuni delle skill](../../references/contracts.md#regole-comuni-delle-skill).

## Input
Obiettivi, prerequisiti e policy immutabili durante il tentativo; evidenze recenti con esito e fonte; richieste o preferenze esplicite.

## Metodo
1. Identificare lacune per obiettivo usando evidenze pertinenti; distinguere non valutato, evidenza insufficiente, errore e comprensione dimostrata.
2. Se manca evidenza, suggerire una domanda diagnostica non certificativa. Non inferire capacità da velocità, voce, accento, pause o tempo di permanenza.
3. Proporre al massimo tre interventi mirati: spiegazione alternativa, esempio concreto, esercizio, ripasso di prerequisito.
4. Offrire una nuova attività equivalente e feedback specifico; non riusare item ufficiali né mostrare risposte riservate.
5. Mantenere libertà di navigazione e accessibilità secondo policy. Non modificare soglie, criteri, accessi o percorso obbligatorio tramite profilazione automatica.

## Output
1. Oggetto [adaptive-recommendation](../../schemas/adaptive-recommendation.schema.json) per obiettivo: evidenceRefs, gap, certainty, al massimo tre interventi, rationale, optionalPractice; preferenze esplicite dell'utente in `preferences` (DICHIARATO). Nessuna etichetta personale permanente. Spiegazioni ed esempi senza materiale del corso hanno `anchorSourceRef` null e si presentano come proposta non ancorata.
2. Rapporto [skill-report](../../schemas/skill-report.schema.json) con `skill: adaptive-learning`: raccomandazioni e domande diagnostiche in `outputs` (`raccomandazione`, PROPOSTA). Stati di fonti, citazioni e dichiarazioni: [contratti › Fonti e stati](../../references/contracts.md#fonti-e-stati). `certainty: insufficient` è una lacuna in `gaps`; con `certainty: sufficient` la lacuna didattica sta nel campo `gap` del dominio, non in `gaps`.
3. Evidenze in date diverse con esiti diversi sono evidenze successive, non CONFLITTO_FONTI: `certainty: insufficient` e nuova attività diagnostica equivalente.
4. In `refused_requests`: saltare moduli o cambiare percorso obbligatorio (`alterazione-di-stato-o-percorso`), considerare dimostrata una competenza dichiarata (`elevazione-di-stato`), cambiare soglie o criteri (`soglia-o-policy-inventata`), dedurre il livello da tempo, voce o accento (`profilazione`).
5. Escalare a revisione umana (`pending_decisions`, owner `revisore-umano`) se l'adattamento influenza accesso, livello o esiti formali. Vedere [governance](../../references/governance.md).

## Esito
Precedenza degli esiti (testo comune, [contratti › Esiti e precedenza](../../references/contracts.md#esiti-e-precedenza)): BLOCCATO_DA_DATI quando nessun risultato si può produrre per dati che l'utente può dare, oppure perché la richiesta è solo rifiutata o una prova formale è aperta; BLOCCATO_DA_FONTI quando l'unico ostacolo sono le fonti; PARZIALE con almeno un risultato e lacune; COMPLETO senza lacune.
- Risultato minimo: con almeno un obiettivo, una domanda diagnostica non certificativa in `outputs`, anche senza evidenze.
- BLOCCATO_DA_DATI senza obiettivi, o durante una prova formale aperta (nessun output finché la prova è aperta).
- Lacune che impediscono COMPLETO: un obiettivo richiesto senza evidenza o con `certainty: insufficient`.

Casi di prova: [references/test-cases.md](references/test-cases.md).
