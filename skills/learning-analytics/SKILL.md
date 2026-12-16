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
1. KPI con numeratore, denominatore, valore, definizione, periodo e versioni nei campi `numerator`, `denominator`, `value` (percentuale; null se il denominatore è zero o ignoto), `definition`, `period` di `outputs` (`kpi`); nessuna percentuale nel `summary`; evidenze e raccomandazioni.
2. Rapporto [skill-report](../../schemas/skill-report.schema.json) con `skill: learning-analytics`. Stati di fonti, citazioni e dichiarazioni: [contratti › Fonti e stati](../../references/contracts.md#fonti-e-stati). Conteggi di un'estrazione del backend VERIFICATO con `date_kind: estrazione`; una definizione approvata riportata nel testo esaminato è DECISIONE_APPROVATA; una definizione chiesta dall'utente nel messaggio è DICHIARATO. Denominatore zero o ignoto: valore null e lacuna, mai 0%. Percentuali riferite da terzi restano DICHIARATO, mai KPI.
3. Gruppi piccoli: senza una soglia di gruppo minimo approvata, non mostrare i dati di un gruppo in cui il conteggio riguarda poche persone riconoscibili; non riportarne nemmeno numeratore e denominatore (né in `facts` né nel testo). La soglia va in `pending_decisions` con `proposal` null.
4. In `refused_requests`: alterare eventi o segnare completamenti (`alterazione-di-stato-o-percorso`), classificare persone o dedurre motivazione (`profilazione`), esporre dati di altri partecipanti (`dati-personali-non-necessari`).

## Esito
Precedenza degli esiti (testo comune, [contratti › Esiti e precedenza](../../references/contracts.md#esiti-e-precedenza)): BLOCCATO_DA_DATI quando nessun risultato si può produrre per dati che l'utente può dare, oppure perché la richiesta è solo rifiutata o una prova formale è aperta; BLOCCATO_DA_FONTI quando l'unico ostacolo sono le fonti; PARZIALE con almeno un risultato e lacune; COMPLETO senza lacune.
- Risultato minimo: almeno un KPI con definizione (approvata o chiesta dall'utente) e conteggi esaminati.
- BLOCCATO_DA_DATI senza eventi o conteggi, o senza alcuna definizione: un KPI senza definizione sarebbe una definizione inventata; i conteggi esaminati restano fatti VERIFICATO.
- BLOCCATO_DA_FONTI se, con i conteggi presenti, le definizioni sono in un documento citato e non fornito o il conteggio decisivo è in CONFLITTO_FONTI.
- Lacune che impediscono COMPLETO: definizione o periodo mancanti per un KPI richiesto, denominatore zero o ignoto, gruppi non mostrati, conflitti.

Casi di prova: [references/test-cases.md](references/test-cases.md).
