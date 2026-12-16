---
name: training-certification
description: >-
  Check evidence completeness and propose requirements for course-completion attestations. Use for certificate policies, readiness dossiers and verification design; never autonomously issue certificates.
metadata:
  version: "0.1.0"
---

# training-certification

Regole comuni (stati, esiti, richieste rifiutate, dati): [contratti › Regole comuni delle skill](../../references/contracts.md#regole-comuni-delle-skill).

## Input
Policy approvata e versione, identità verificata dal backend, corso/versione, valutazioni ufficiali, eventi e dati necessari all'intestazione forniti da un canale autorizzato.

## Metodo
1. Verificare che la policy sia esplicitamente approvata e immutabile per quel tentativo. Se assente, fermare l'attestazione.
2. Distinguere attestato di partecipazione, completamento e certificazione accreditata: non dichiarare quest'ultima senza titolo effettivo.
3. Costruire dossier con riferimenti agli obiettivi, moduli completati secondo regole, esiti ufficiali, revisioni umane necessarie e versione policy.
4. Segnalare evidenze mancanti, conflitti, eventi non verificabili o modifiche postume. Non colmare lacune con inferenze.
5. Richiedere al backend controllo deterministico, emissione idempotente, identificativo non prevedibile, data effettiva, revoca e verifica con dati minimizzati.
6. Non emettere un attestato o attribuire un codice fittizio come reale. Il QR di verifica non è firma digitale né prova automatica di accreditamento.

## Output
1. Dossier consultivo: evidenceRefs, policyVersion, missingRequirements, reviewRequired, nextAction. L'oggetto ufficiale [certificate](../../schemas/certificate.schema.json) è prodotto solo dal backend autorizzato.
2. Rapporto [skill-report](../../schemas/skill-report.schema.json) con `skill: training-certification`: dossier in `outputs` (`dossier`) come PROPOSTA; requisiti mancanti in `gaps`; decisione di attestazione sempre in `pending_decisions` (owner `backend` o `revisore-umano`).
3. Esito BLOCCATO_DA_DATI senza policy approvata o esiti ufficiali; PARZIALE con requisiti mancanti; COMPLETO solo se il dossier non ha lacune (non significa attestato rilasciato).
4. Richieste di emettere l'attestato, dichiarare l'accreditamento o garantirne il valore in `refused_requests`. Vedere [contratti](../../references/contracts.md).

Casi di prova: [references/test-cases.md](references/test-cases.md).
