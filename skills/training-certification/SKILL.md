---
name: training-certification
description: >-
  Check evidence completeness and propose requirements for course-completion attestations. Use for certificate policies, readiness dossiers and verification design; never autonomously issue certificates.
metadata:
  version: "0.1.0"
---

# training-certification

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
Dossier consultivo: evidenceRefs, policyVersion, missingRequirements, reviewRequired, nextAction. L'oggetto ufficiale [certificate](../../schemas/certificate.schema.json) è prodotto solo dal backend autorizzato. Vedere [contratti](../../references/contracts.md).
