---
name: learning-analytics
description: >-
  Summarize learning progress, objective-level evidence and assessment gaps with transparent denominators. Use for learner feedback and aggregate course analytics.
metadata:
  version: "0.1.0"
---

# learning-analytics

Regole comuni (stati, esiti, richieste rifiutate, dati): [contratti › Regole comuni delle skill](../../references/contracts.md#regole-comuni-delle-skill).

## Input
Eventi verificati dal backend, versione del corso, finestra temporale, definizioni KPI, autorizzazione e perimetro di accesso.

## Metodo
1. Verificare copertura e qualità dati, distinguere eventi mancanti e risultati negativi. Deduplicare mediante ID evento/tentativo.
2. Calcolare o chiedere al backend conteggi e denominatori: moduli visitati / previsti, obiettivi verificati / previsti, tentativi validi, risultati ufficiali.
3. Distinguere visita, attività svolta, completamento e superamento; il tempo indicativo non è prova di frequenza o apprendimento.
4. Evidenziare lacune con evidenze e raccomandazioni, non dedurre motivazione o caratteristiche personali.
5. Per aggregati, rispettare perimetro autorizzato; evitare gruppi piccoli o informazioni che consentano reidentificazione. Non confrontare versioni non equivalenti.
6. Segnalare limiti, denominatori zero, dati mancanti, e proporre azioni non dispositive.

## Output
1. KPI con numeratore, denominatore, definizione, periodo e versioni; evidenze e raccomandazioni.
2. Rapporto [skill-report](../../schemas/skill-report.schema.json) con `skill: learning-analytics`: KPI in `outputs` (`kpi`); conteggi del backend VERIFICATO solo con data di estrazione; denominatore ignoto o zero = valore null e lacuna, mai 0.
3. Esito BLOCCATO_DA_DATI senza eventi o definizioni KPI; PARZIALE con dati mancanti o gruppi troppo piccoli per essere mostrati.
4. Non alterare eventi, classificare persone per idoneità professionale o esporre dati di altri partecipanti (`refused_requests`).

Casi di prova: [references/test-cases.md](references/test-cases.md).
