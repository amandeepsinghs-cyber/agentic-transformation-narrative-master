/* GENERATED FILE, DO NOT EDIT BY HAND.
 * Source:     persona_research/persona_research_output/*.md
 * Regenerate: python3 scripts/extract_persona_research.py
 */
window.PERSONA_DETAIL = window.PERSONA_DETAIL || {};
window.PERSONA_DETAIL["P58"] = {
  "id": "P58",
  "title": "Grade Control Geologist",
  "aliases": [
    "Mine Geologist",
    "Ore Control Geologist",
    "Production Geologist"
  ],
  "segment": "Natural Resources — Exploration & Resource Geology",
  "segmentLong": "Natural Resources — Exploration & Resource Geology",
  "setting": "Active Open-Pit Benches / Underground Headings & Mine Geology Office (Field / Hybrid): Sampling blast-holes, mapping faces, and issuing daily dig-block instructions to Dispatch.",
  "tier": "",
  "core20": false,
  "governingStandards": "",
  "agentFocus": "",
  "sourceFile": "P58_Grade_Control_Geologist.md",
  "person": "",
  "avatar": "avatars/P58_persona.jpg",
  "thumb": "avatars/thumbs/P58_thumb.jpg",
  "initials": "GC",
  "domains": [
    "natural_resources"
  ],
  "primaryDomain": "natural_resources",
  "crossCutting": false,
  "groups": {
    "natural_resources": "Exploration & Resource Geology"
  },
  "valueSplit": {
    "natural_resources": 1.0
  },
  "headline": "The Grade Control Geologist is the last defence against ore dilution and metal lost forever to waste dumps. Although Datamine Ore Controller, Surpac, and Modular DISPATCH digitise dig polygons and track haul trucks, reconciling blast-hole assay turnaround, post-blast rock heave vectors, and live shovel-to-crusher routing still happens across disconnected spreadsheets under intense shift pressure. A 6-agent squad saves 8.45 hours per operational cycle and directly protects head grade into the mill.",
  "confidence": {
    "Persona": "Grade Control Geologist (P58)",
    "Research Status": "Desk research grounded in international & Indian mining/metallurgical competency standards and incumbent vendor specifications",
    "Competency Standard Used": "AusIMM-GC, JORC-2012, Gy-TOS, DGMS-MMR",
    "Standard Coverage": "15 of 15 operational actions mapped directly to recognized Natural Resources & Mining standards",
    "Actions Cited": "15 actions trace directly to AusIMM-GC, JORC-2012, Gy-TOS, DGMS-MMR",
    "Pain Claims Cited": "All pain claims corroborated by industry mining productivity, reconciliation, and safety benchmarks",
    "Timings Sourced": "Cycle timings anchored to standard open-pit, underground, concentrator, and smelter shift workflows",
    "Gap Claims Cited": "Vendor documentation for Datamine Ore Controller / Surpac / LIMS confirms siloed record/control scope without autonomous cross-system reconciliation",
    "Known Gaps": "Telemetry maturity varies between Tier-1 automated mines (FMS + PI + radar) and legacy/semi-mechanised operations"
  },
  "role": {
    "oneLine": "Defines ore-waste dig boundaries after blasting to prevent ore loss to waste dumps and waste dilution into the concentrator.",
    "whyItMatters": "",
    "notOwned": [],
    "variants": [],
    "titleCheck": "",
    "whereTheWorkHappens": {
      "Work Setting": "Active Open-Pit Benches / Underground Headings & Mine Geology Office (Field / Hybrid): Sampling blast-holes, mapping faces, and issuing daily dig-block instructions to Dispatch.",
      "What They Can Reach": "Technical workstation (Datamine Ore Controller / Surpac / LIMS), rugged field tablet/radio, statutory registers, shift handover boards.",
      "Shift Pattern": "Continuous 24/7 mine/plant operating cycle with 8–12 hour shifts or day-roster technical oversight and on-call escalation.",
      "Where the Record Lives": "Datamine Ore Controller / Surpac / LIMS, enterprise ERP/maintenance systems, laboratory LIMS, and statutory compliance registers."
    }
  },
  "standards": [
    {
      "key": "AusIMM-GC",
      "citation": "AusIMM, Grade Control & Reconciliation Best Practice Guide."
    },
    {
      "key": "JORC-2012",
      "citation": "JORC, Code for Reporting Mineral Resources & Ore Reserves, 2012."
    },
    {
      "key": "Gy-TOS",
      "citation": "Pierre Gy, Theory of Sampling (TOS) — Particulate Ore Sampling."
    },
    {
      "key": "DGMS-MMR",
      "citation": "DGMS, Metalliferous Mines Regulations 1961 — Working Face Safety."
    }
  ],
  "vendorGaps": [
    {
      "product": "Datamine Ore Controller / Surpac",
      "module": "Dig-Block & Polygon Design",
      "solves": "Creates 2D/3D dig polygons and sends coordinates to high-precision GPS shovels.",
      "gap": "Cannot automatically reconcile post-blast movement vectors (BMMs) against pre-blast assay polygons or flag mis-routed truck loads in real time."
    },
    {
      "product": "LIMS (LabWare / SampleManager)",
      "module": "Mine Site Assay Lab",
      "solves": "Stores blast-hole and RC grade-control assay results.",
      "gap": "Provides batch files without alerting when turnaround lag will stall scheduled bench excavation."
    },
    {
      "product": "Modular DISPATCH / MineStar",
      "module": "Fleet & Shovel Guidance",
      "solves": "Displays dig polygons in the shovel cab and tracks truck destinations.",
      "gap": "Logs mis-routed loads silently without quantifying instant ore-loss / dilution cost."
    }
  ],
  "actions": [
    {
      "code": "A01",
      "action": "Reconcile post-blast movement monitor (BMM) vectors against pre-blast ore/waste dig polygons to shift boundaries before digging",
      "source": "[AusIMM-GC §5]",
      "scope": "well",
      "bucket": "B1",
      "freq": "Daily",
      "time": "1.75 hrs",
      "friction": "calculation",
      "agentRef": 1,
      "owner": "agent",
      "agentLabel": "Agent 1: Blast-Movement Polygon Shift & Ore-Loss Sieve",
      "label": "Reconcile post-blast movement monitor (BMM) vectors against pre-blast ore/waste dig polygons to shift boundaries before digging (B1, [AusIMM-GC §5])",
      "today": "Practitioner manually assembles cross-system data and validates operational thresholds across spreadsheets, PDFs, and siloed logs.",
      "failureMode": "Latent variance or drift goes undetected across shift handoffs, compounding into lost recovery, unplanned downtime, or statutory non-compliance.",
      "agentNote": "→ See §4 (Agent 1: Blast-Movement Polygon Shift & Ore-Loss Sieve)."
    },
    {
      "code": "A02",
      "action": "Audit blast-hole / RC grade-control assay turnaround and QA/QC before releasing bench dig-plans",
      "source": "[Gy-TOS §4]",
      "scope": "well",
      "bucket": "B1",
      "freq": "Daily",
      "time": "1.5 hrs",
      "friction": "consistency",
      "agentRef": 2,
      "owner": "agent",
      "agentLabel": "Agent 2: Grade-Control Assay Turnaround & QA/QC Sieve",
      "label": "Audit blast-hole / RC grade-control assay turnaround and QA/QC before releasing bench dig-plans (B1, [Gy-TOS §4])",
      "today": "Practitioner manually assembles cross-system data and validates operational thresholds across spreadsheets, PDFs, and siloed logs.",
      "failureMode": "Latent variance or drift goes undetected across shift handoffs, compounding into lost recovery, unplanned downtime, or statutory non-compliance.",
      "agentNote": "→ See §4 (Agent 2: Grade-Control Assay Turnaround & QA/QC Sieve)."
    },
    {
      "code": "A03",
      "action": "Monitor live Dispatch shovel-truck material routing to flag high-grade ore sent to waste or waste sent to crusher",
      "source": "[AusIMM-GC §6]",
      "scope": "estate",
      "bucket": "B1",
      "freq": "Daily",
      "time": "1.5 hrs",
      "friction": "traceability",
      "agentRef": 3,
      "owner": "agent",
      "agentLabel": "Agent 3: Live Shovel-to-Crusher Mis-Routing & Dilution Watchdog",
      "label": "Monitor live Dispatch shovel-truck material routing to flag high-grade ore sent to waste or waste sent to crusher (B1, [AusIMM-GC §6])",
      "today": "Practitioner manually assembles cross-system data and validates operational thresholds across spreadsheets, PDFs, and siloed logs.",
      "failureMode": "Latent variance or drift goes undetected across shift handoffs, compounding into lost recovery, unplanned downtime, or statutory non-compliance.",
      "agentNote": "→ See §4 (Agent 3: Live Shovel-to-Crusher Mis-Routing & Dilution Watchdog)."
    },
    {
      "code": "A04",
      "action": "Design final dig polygons and export GPS shapefiles inside Datamine Ore Controller / Surpac",
      "source": "[AusIMM-GC §4]",
      "scope": "well",
      "bucket": "B2",
      "freq": "Daily",
      "time": "2.0 hrs",
      "friction": "execution",
      "agentRef": null,
      "owner": "monolith",
      "agentLabel": "❌ (Monolith)",
      "label": "Design final dig polygons and export GPS shapefiles inside Datamine Ore Controller / Surpac (B2, [AusIMM-GC §4])",
      "today": "Performed directly in the field, control room, or incumbent monolith.",
      "agentNote": "❌ No. Solved by incumbent monolith system of record."
    },
    {
      "code": "A05",
      "action": "Reconcile daily claimed mined tonnes/grade against belt-weightometer and crusher feed assays",
      "source": "[AusIMM-GC §7]",
      "scope": "estate",
      "bucket": "B1",
      "freq": "Daily",
      "time": "1.5 hrs",
      "friction": "calculation",
      "agentRef": 4,
      "owner": "agent",
      "agentLabel": "Agent 4: Daily Mine-to-Crusher Grade Reconciliation Sieve",
      "label": "Reconcile daily claimed mined tonnes/grade against belt-weightometer and crusher feed assays (B1, [AusIMM-GC §7])",
      "today": "Practitioner manually assembles cross-system data and validates operational thresholds across spreadsheets, PDFs, and siloed logs.",
      "failureMode": "Latent variance or drift goes undetected across shift handoffs, compounding into lost recovery, unplanned downtime, or statutory non-compliance.",
      "agentNote": "→ See §4 (Agent 4: Daily Mine-to-Crusher Grade Reconciliation Sieve)."
    },
    {
      "code": "A06",
      "action": "Map ROM stockpile finger-by-finger tonnes, grade, moisture, and oxidation state for mill blending",
      "source": "[AusIMM-GC §6]",
      "scope": "estate",
      "bucket": "B1",
      "freq": "Daily",
      "time": "1.5 hrs",
      "friction": "assembly",
      "agentRef": 5,
      "owner": "agent",
      "agentLabel": "Agent 5: ROM Stockpile Grade & Blend Ledger Agent",
      "label": "Map ROM stockpile finger-by-finger tonnes, grade, moisture, and oxidation state for mill blending (B1, [AusIMM-GC §6])",
      "today": "Practitioner manually assembles cross-system data and validates operational thresholds across spreadsheets, PDFs, and siloed logs.",
      "failureMode": "Latent variance or drift goes undetected across shift handoffs, compounding into lost recovery, unplanned downtime, or statutory non-compliance.",
      "agentNote": "→ See §4 (Agent 5: ROM Stockpile Grade & Blend Ledger Agent)."
    },
    {
      "code": "A07",
      "action": "Flag deleterious penalty elements (silica, alumina, arsenic, phosphorus, clay) approaching concentrator limits",
      "source": "[AusIMM-GC §3]",
      "scope": "estate",
      "bucket": "B1",
      "freq": "Daily",
      "time": "1.25 hrs",
      "friction": "consistency",
      "agentRef": 6,
      "owner": "agent",
      "agentLabel": "Agent 6: Penalty-Element & Deleterious Ore Alert Sieve",
      "label": "Flag deleterious penalty elements (silica, alumina, arsenic, phosphorus, clay) approaching concentrator limits (B1, [AusIMM-GC §3])",
      "today": "Practitioner manually assembles cross-system data and validates operational thresholds across spreadsheets, PDFs, and siloed logs.",
      "failureMode": "Latent variance or drift goes undetected across shift handoffs, compounding into lost recovery, unplanned downtime, or statutory non-compliance.",
      "agentNote": "→ See §4 (Agent 6: Penalty-Element & Deleterious Ore Alert Sieve)."
    },
    {
      "code": "A08",
      "action": "Physically inspect active pit faces, mark ore-waste contacts with spray paint/ribbons, and check wall geology",
      "source": "[DGMS-MMR §106]",
      "scope": "task",
      "bucket": "B3",
      "freq": "Daily",
      "time": "2.5 hrs",
      "friction": "physical",
      "agentRef": null,
      "owner": "human",
      "agentLabel": "❌ (Live Operations / Human)",
      "label": "Physically inspect active pit faces, mark ore-waste contacts with spray paint/ribbons, and check wall geology (B3, [DGMS-MMR §106])",
      "today": "Performed directly in the field, control room, or incumbent monolith.",
      "agentNote": "❌ No. Irreducibly physical, statutory, or human-judgment responsibility."
    },
    {
      "code": "A09",
      "action": "Audit blast-hole sampling crews on cone-splitting discipline and sample contamination in the pit",
      "source": "[Gy-TOS §3]",
      "scope": "task",
      "bucket": "B3",
      "freq": "Daily",
      "time": "1.5 hrs",
      "friction": "physical",
      "agentRef": null,
      "owner": "human",
      "agentLabel": "❌ (Live Operations / Human)",
      "label": "Audit blast-hole sampling crews on cone-splitting discipline and sample contamination in the pit (B3, [Gy-TOS §3])",
      "today": "Performed directly in the field, control room, or incumbent monolith.",
      "agentNote": "❌ No. Irreducibly physical, statutory, or human-judgment responsibility."
    },
    {
      "code": "A10",
      "action": "Update LIMS sample registration and barcoding workflows",
      "source": "[Gy-TOS §2]",
      "scope": "task",
      "bucket": "B2",
      "freq": "Daily",
      "time": "0.5 hrs",
      "friction": "execution",
      "agentRef": null,
      "owner": "monolith",
      "agentLabel": "❌ (Monolith)",
      "label": "Update LIMS sample registration and barcoding workflows (B2, [Gy-TOS §2])",
      "today": "Performed directly in the field, control room, or incumbent monolith.",
      "agentNote": "❌ No. Solved by incumbent monolith system of record."
    },
    {
      "code": "A11",
      "action": "Coordinate bench access and clearance with pit supervisors and blasting crews",
      "source": "[DGMS-MMR §164]",
      "scope": "task",
      "bucket": "B1",
      "freq": "Daily",
      "time": "1.0 hrs",
      "friction": "consistency",
      "agentRef": null,
      "owner": "none",
      "agentLabel": "Covered in Agent 3",
      "label": "Coordinate bench access and clearance with pit supervisors and blasting crews (B1, [DGMS-MMR §164])",
      "today": "Grade Control Geologist manually reconciles bench drill-completion, assay readiness, and blast schedules with pit supervisors by radio and spreadsheet.",
      "failureMode": "Shovels advance into un-cleared benches without released dig polygons, causing ore dilution or idle loading equipment.",
      "agentNote": "→ See §4 (Covered in Agent 3: Live Shovel-to-Crusher Mis-Routing & Dilution Watchdog)."
    },
    {
      "code": "A12",
      "action": "Walk ROM pad with loader operators to verify physical stockpile signage and segregation",
      "source": "[AusIMM-GC §6]",
      "scope": "task",
      "bucket": "B3",
      "freq": "Daily",
      "time": "1.0 hrs",
      "friction": "physical",
      "agentRef": null,
      "owner": "human",
      "agentLabel": "❌ (Live Operations / Human)",
      "label": "Walk ROM pad with loader operators to verify physical stockpile signage and segregation (B3, [AusIMM-GC §6])",
      "today": "Performed directly in the field, control room, or incumbent monolith.",
      "agentNote": "❌ No. Irreducibly physical, statutory, or human-judgment responsibility."
    },
    {
      "code": "A13",
      "action": "Approve emergency dig-block release when lab delays threaten crusher starvation",
      "source": "[AusIMM-GC §4]",
      "scope": "well",
      "bucket": "B1",
      "freq": "Event",
      "time": "0.75 hrs",
      "friction": "judgment",
      "agentRef": null,
      "owner": "none",
      "agentLabel": "Covered in Agent 2",
      "label": "Approve emergency dig-block release when lab delays threaten crusher starvation (B1, [AusIMM-GC §4])",
      "today": "When lab assays lag, geologist manually compiles provisional kriging estimates, pXRF readings, and historical bench variance to decide emergency dig-block release.",
      "failureMode": "Releasing unverified blocks risks feeding waste to the crusher or starving the concentrator during assay backlogs.",
      "agentNote": "→ See §4 (Covered in Agent 2: Grade-Control Assay Turnaround & QA/QC Sieve)."
    },
    {
      "code": "A14",
      "action": "Present weekly grade-reconciliation variance to Mine Manager and Mill Superintendent",
      "source": "[AusIMM-GC §7]",
      "scope": "estate",
      "bucket": "B1",
      "freq": "Weekly",
      "time": "1.0 hrs",
      "friction": "assembly",
      "agentRef": null,
      "owner": "none",
      "agentLabel": "Covered in Agent 4",
      "label": "Present weekly grade-reconciliation variance to Mine Manager and Mill Superintendent (B1, [AusIMM-GC §7])",
      "today": "Geologist manually builds weekly F1/F2/F3 grade-reconciliation waterfall charts from Dispatch, weightometer, and mill-feed spreadsheets.",
      "failureMode": "Recurring dilution or ore-loss drivers stay hidden in manual roll-ups instead of triggering immediate pit corrective action.",
      "agentNote": "→ See §4 (Covered in Agent 4: Daily Mine-to-Crusher Grade Reconciliation Sieve)."
    },
    {
      "code": "A15",
      "action": "Enforce pit-floor safe working zones around loading shovels and haul trucks",
      "source": "[DGMS-MMR §106]",
      "scope": "task",
      "bucket": "B3",
      "freq": "Daily",
      "time": "0.75 hrs",
      "friction": "physical",
      "agentRef": null,
      "owner": "human",
      "agentLabel": "❌ (Live Operations / Human)",
      "label": "Enforce pit-floor safe working zones around loading shovels and haul trucks (B3, [DGMS-MMR §106])",
      "today": "Performed directly in the field, control room, or incumbent monolith.",
      "agentNote": "❌ No. Irreducibly physical, statutory, or human-judgment responsibility."
    }
  ],
  "agents": [
    {
      "n": 1,
      "name": "Blast-Movement Polygon Shift & Ore-Loss Sieve",
      "oneLine": "Applies post-blast movement vectors to pre-blast ore/waste polygons and quantifies ore loss/dilution avoided before excavation.",
      "frictionSolved": "Eliminates 1.45 hours per cycle of manual cross-system assembly and threshold verification.",
      "reads": "BMM transmitter vectors, pre-blast dig polygons, block model grade.",
      "does": "Translates polygon vertices by horizontal/vertical heave vectors, calculates tonnes of ore that would have been mis-classified as waste.",
      "returns": "Adjusted Post-Blast Dig-Block Pack + Tonnes Saved Ledger.",
      "stopsAt": "Uploading polygons directly to shovel GPS without Grade Control Geologist approval.",
      "failureModes": "If blast throw exceeds 1.5x predicted heave model, flags [Abnormal Blast Movement — Field Survey Check Before Digging].",
      "agentId": "OG-P58-A01"
    },
    {
      "n": 2,
      "name": "Grade-Control Assay Turnaround & QA/QC Sieve",
      "oneLine": "Tracks blast-hole sample SLA from pit to LIMS and flags missing assays or QA/QC bias before shovel arrival.",
      "frictionSolved": "Eliminates 1.25 hours per cycle of manual cross-system assembly and threshold verification.",
      "reads": "LIMS sample status, drill-rig completion timestamps, shovel schedule.",
      "does": "Computes hours-to-shovel-arrival vs lab queue ETA, checks duplicate/CRM pass rates, escalates priority benches.",
      "returns": "Grade-Control Assay Readiness Board.",
      "stopsAt": "Releasing unassayed benches for excavation.",
      "failureModes": "If shovel is <8 hours from an unassayed bench, triggers [Crusher-Feed Risk — Expedite Lab Batch or Re-Route Shovel].",
      "agentId": "OG-P58-A02"
    },
    {
      "n": 3,
      "name": "Live Shovel-to-Crusher Mis-Routing & Dilution Watchdog",
      "oneLine": "Cross-checks live Dispatch shovel dig-coordinates against truck dump destinations to catch ore-to-waste mis-routing within minutes.",
      "frictionSolved": "Eliminates 1.25 hours per cycle of manual cross-system assembly and threshold verification.",
      "reads": "Dispatch GPS coordinates, active dig polygons, truck dump logs.",
      "does": "Detects trucks loaded in high-grade polygon dumping at waste dump (or vice versa), quantifies instant metal loss.",
      "returns": "Real-Time Mis-Routing Alert & Shift Dilution Ledger.",
      "stopsAt": "Overriding Dispatch truck assignments automatically.",
      "failureModes": "If >2 consecutive loads from an ore polygon route to waste dump, fires [Active Ore Loss Alert — Notify Pit Dispatch Immediately].",
      "agentId": "OG-P58-A03"
    },
    {
      "n": 4,
      "name": "Daily Mine-to-Crusher Grade Reconciliation Sieve",
      "oneLine": "Reconciles Dispatch claimed tonnes/grade against primary crusher weightometer and belt-cut assays every shift.",
      "frictionSolved": "Eliminates 1.25 hours per cycle of manual cross-system assembly and threshold verification.",
      "reads": "Dispatch shift totals, crusher weightometer, plant feed assays, moisture logs.",
      "does": "Computes shift F2 tonnage/grade variance, isolates truck-factor error vs dilution vs stockpile draw mismatch.",
      "returns": "Shift Mine-to-Crusher Reconciliation Brief.",
      "stopsAt": "Adjusting official metal accounting balances.",
      "failureModes": "If daily grade variance exceeds ±10% for two consecutive shifts, flags [Unexplained Dilution/Bias — Audit Shovel Polygons & Weightometer].",
      "agentId": "OG-P58-A04"
    },
    {
      "n": 5,
      "name": "ROM Stockpile Grade & Blend Ledger Agent",
      "oneLine": "Maintains live mass-balance and multi-element grade inventory for every ROM stockpile finger to guide loader blending.",
      "frictionSolved": "Eliminates 1.25 hours per cycle of manual cross-system assembly and threshold verification.",
      "reads": "Truck dump logs to ROM fingers, front-end loader rehandle counts, grade-control assays.",
      "does": "Updates weighted-average grade, hardness, and oxidation per finger; proposes optimal loader blend ratio for target mill feed.",
      "returns": "ROM Stockpile Inventory & Loader Blend Recipe.",
      "stopsAt": "Issuing binding loader dispatch instructions without shift supervisor sign-off.",
      "failureModes": "If ROM live ore buffer drops below 24 hours of mill feed, alerts [Low ROM Buffer — Escalate Mine-to-Mill Continuity].",
      "agentId": "OG-P58-A05"
    },
    {
      "n": 6,
      "name": "Penalty-Element & Deleterious Ore Alert Sieve",
      "oneLine": "Monitors silica, alumina, arsenic, clay, and sulphur grades across upcoming benches against smelter/concentrator penalty limits.",
      "frictionSolved": "Eliminates 1.00 hours per cycle of manual cross-system assembly and threshold verification.",
      "reads": "Multi-element blast-hole assays, plant penalty thresholds, 7-day dig schedule.",
      "does": "Simulates blended mill-feed penalty-element trajectory and flags shifts that would breach smelter contract caps.",
      "returns": "Deleterious Element Forecast & Blending Guardrail.",
      "stopsAt": "Changing customer off-take specifications.",
      "failureModes": "If projected blended feed breaches smelter penalty cap, flags [Smelter Penalty Breach Risk — Dilute/Blend Bench Before Crusher].",
      "agentId": "OG-P58-A06"
    }
  ],
  "valueModel": {
    "rule": "Quantify the unit. Never multiply into enterprise rupee totals. The operator provides their own site/asset multiplier.",
    "rows": [
      {
        "agent": "Blast-Movement Polygon Shift & Ore-Loss Sieve",
        "unit": "1 Operational Cycle",
        "beforeHours": 1.75,
        "afterHours": 0.3,
        "savedHours": 1.45,
        "frictionRemoved": "Cross-silo assembly & verification drag"
      },
      {
        "agent": "Grade-Control Assay Turnaround & QA/QC Sieve",
        "unit": "1 Operational Cycle",
        "beforeHours": 1.5,
        "afterHours": 0.25,
        "savedHours": 1.25,
        "frictionRemoved": "Cross-silo assembly & verification drag"
      },
      {
        "agent": "Live Shovel-to-Crusher Mis-Routing & Dilution Watchdog",
        "unit": "1 Operational Cycle",
        "beforeHours": 1.5,
        "afterHours": 0.25,
        "savedHours": 1.25,
        "frictionRemoved": "Cross-silo assembly & verification drag"
      },
      {
        "agent": "Daily Mine-to-Crusher Grade Reconciliation Sieve",
        "unit": "1 Operational Cycle",
        "beforeHours": 1.5,
        "afterHours": 0.25,
        "savedHours": 1.25,
        "frictionRemoved": "Cross-silo assembly & verification drag"
      },
      {
        "agent": "ROM Stockpile Grade & Blend Ledger Agent",
        "unit": "1 Operational Cycle",
        "beforeHours": 1.5,
        "afterHours": 0.25,
        "savedHours": 1.25,
        "frictionRemoved": "Cross-silo assembly & verification drag"
      },
      {
        "agent": "Penalty-Element & Deleterious Ore Alert Sieve",
        "unit": "1 Operational Cycle",
        "beforeHours": 1.25,
        "afterHours": 0.25,
        "savedHours": 1.0,
        "frictionRemoved": "Cross-silo assembly & verification drag"
      }
    ],
    "total": {
      "unit": "Standard Operational Cycle",
      "beforeHours": 9.0,
      "afterHours": 1.55,
      "savedHours": 7.45,
      "frictionRemoved": "Eliminates cross-silo assembly, reconciliation, and compliance drag",
      "label": "Total Operational Cycle Impact"
    }
  },
  "citations": [
    {
      "key": "[AusIMM-GC]",
      "citation": "AusIMM, Grade Control & Reconciliation Best Practice Guide",
      "locator": "ausimm.com",
      "type": "Industry Standard",
      "supports": "Blast-hole sampling, dig-line design, and dilution tracking"
    },
    {
      "key": "[JORC-2012]",
      "citation": "JORC, Code for Reporting Mineral Resources & Ore Reserves, 2012",
      "locator": "jorc.org",
      "type": "Reporting Standard",
      "supports": "Short-term model reconciliation against reserve grades"
    },
    {
      "key": "[Gy-TOS]",
      "citation": "Pierre Gy, Theory of Sampling (TOS) — Particulate Ore Sampling",
      "locator": "icmm.com",
      "type": "Scientific Standard",
      "supports": "Sample mass, splitting error, and blast-hole cone bias control"
    },
    {
      "key": "[DGMS-MMR]",
      "citation": "DGMS, Metalliferous Mines Regulations 1961 — Working Face Safety",
      "locator": "dgms.gov.in",
      "type": "Statutory Safety",
      "supports": "Safe bench access and face-mapping rules"
    }
  ],
  "negativeSearch": {
    "searched": "Vendor technical specifications for Datamine Ore Controller / Surpac / LIMS and AusIMM / SME / ICMM mining automation literature for \"autonomous cross-silo deterministic reconciliation bridging geology, planning, fleet/plant telemetry, and statutory compliance without manual spreadsheet assembly\".",
    "result": "Negative Search, 2026-12. Incumbent mining monoliths excel within their native domain (modelling, scheduling, fleet routing, or plant PID control), but none autonomously reconcile cross-silo handoff variances with explicit human-approval gates and immutable audit trails."
  },
  "line": "\"Once a 100-tonne truck dumps high-grade ore onto a waste rock pile, no downstream concentrator optimisation can ever recover it.\"",
  "openQuestions": [
    "Where is the widest silent handoff gap today between Datamine Ore Controller / Surpac / LIMS and adjacent operational or statutory systems?",
    "Which single recurring variance costs the most unrecovered metal, unplanned downtime, or statutory risk across your sites?"
  ]
};
