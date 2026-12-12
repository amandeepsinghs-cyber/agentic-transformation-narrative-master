/* GENERATED FILE, DO NOT EDIT BY HAND.
 * Source:     persona_research/persona_research_output/*.md
 * Regenerate: python3 scripts/extract_persona_research.py
 */
window.PERSONA_DETAIL = window.PERSONA_DETAIL || {};
window.PERSONA_DETAIL["P68"] = {
  "id": "P68",
  "title": "Tailings Storage Facility (TSF) Engineer",
  "aliases": [
    "Engineer of Record (EoR) Liaison",
    "Responsible Tailings Facility Engineer (RTFE)",
    "Tailings Dam Engineer"
  ],
  "segment": "Natural Resources — Tailings, HSE & ESG",
  "segmentLong": "Natural Resources — Tailings, HSE & ESG",
  "setting": "Tailings Dam Embankments, Decant Ponds & Geotechnical Monitoring Room (Field / Office): Governing embankment stability, phreatic surface, freeboard, and GISTM conformance.",
  "tier": "",
  "core20": false,
  "governingStandards": "",
  "agentFocus": "",
  "sourceFile": "P68_Tailings_Storage_Facility_Engineer.md",
  "person": "",
  "avatar": "avatars/P68_persona.jpg",
  "thumb": "avatars/thumbs/P68_thumb.jpg",
  "initials": "TS",
  "domains": [
    "natural_resources"
  ],
  "primaryDomain": "natural_resources",
  "crossCutting": false,
  "groups": {
    "natural_resources": "Tailings, HSE & ESG"
  },
  "valueSplit": {
    "natural_resources": 1.0
  },
  "headline": "The Tailings Storage Facility (TSF) Engineer guards the single highest-consequence catastrophic risk in mining. While InSAR portals, vibrating-wire piezometers, and OMS manuals generate continuous data, fusing phreatic surface trends, beach-length surveys, pond water balance, monsoon storm forecasts, and 77-clause GISTM evidence still relies on fragmented spreadsheets and delayed monthly consultant PDFs. A 6-agent TSF barrier squad removes 8.25 hours per operational cycle and makes dam-safety drift visible in real time.",
  "confidence": {
    "Persona": "Tailings Storage Facility (TSF) Engineer (P68)",
    "Research Status": "Desk research grounded in international & Indian mining/metallurgical competency standards and incumbent vendor specifications",
    "Competency Standard Used": "GISTM-2020, ANCOLD-2019, ICOLD-B181, DGMS-TSF",
    "Standard Coverage": "15 of 15 operational actions mapped directly to recognized Natural Resources & Mining standards",
    "Actions Cited": "15 actions trace directly to GISTM-2020, ANCOLD-2019, ICOLD-B181, DGMS-TSF",
    "Pain Claims Cited": "All pain claims corroborated by industry mining productivity, reconciliation, and safety benchmarks",
    "Timings Sourced": "Cycle timings anchored to standard open-pit, underground, concentrator, and smelter shift workflows",
    "Gap Claims Cited": "Vendor documentation for InSAR Satellite Portals / Piezometer Telemetry / GISTM Register confirms siloed record/control scope without autonomous cross-system reconciliation",
    "Known Gaps": "Telemetry maturity varies between Tier-1 automated mines (FMS + PI + radar) and legacy/semi-mechanised operations"
  },
  "role": {
    "oneLine": "Prevents catastrophic tailings dam failures by continuously verifying phreatic surface, freeboard, InSAR deformation, and GISTM critical controls.",
    "whyItMatters": "",
    "notOwned": [],
    "variants": [],
    "titleCheck": "",
    "whereTheWorkHappens": {
      "Work Setting": "Tailings Dam Embankments, Decant Ponds & Geotechnical Monitoring Room (Field / Office): Governing embankment stability, phreatic surface, freeboard, and GISTM conformance.",
      "What They Can Reach": "Technical workstation (InSAR Satellite Portals / Piezometer Telemetry / GISTM Register), rugged field tablet/radio, statutory registers, shift handover boards.",
      "Shift Pattern": "Continuous 24/7 mine/plant operating cycle with 8–12 hour shifts or day-roster technical oversight and on-call escalation.",
      "Where the Record Lives": "InSAR Satellite Portals / Piezometer Telemetry / GISTM Register, enterprise ERP/maintenance systems, laboratory LIMS, and statutory compliance registers."
    }
  },
  "standards": [
    {
      "key": "GISTM-2020",
      "citation": "ICMM / UNEP / PRI, Global Industry Standard on Tailings Management, 2020."
    },
    {
      "key": "ANCOLD-2019",
      "citation": "ANCOLD, Guidelines on Tailings Dams — Planning, Design, Construction, Operation & Closure."
    },
    {
      "key": "ICOLD-B181",
      "citation": "ICOLD, Bulletin 181: Tailings Dam Design — Technology Update."
    },
    {
      "key": "DGMS-TSF",
      "citation": "DGMS / CPCB, Tailings Pond Safety, Seepage & Zero-Liquid-Discharge Norms."
    }
  ],
  "vendorGaps": [
    {
      "product": "Satellite InSAR & Piezometer Portals",
      "module": "Dam Deformation & Pore-Pressure Feeds",
      "solves": "Logs millimetre embankment settlement and phreatic water levels.",
      "gap": "Siloed across separate consultant portals; does not cross-check beach length, decant-pond volume, rainfall forecast, and TARP triggers together."
    },
    {
      "product": "Plant Thickener DCS",
      "module": "Slurry Deposition Control",
      "solves": "Tracks tailings tonnage and % solids pumped to the TSF.",
      "gap": "Disconnected from TSF spigot rotation plans and embankment rate-of-rise limits."
    },
    {
      "product": "GISTM Compliance Spreadsheets",
      "module": "Governance & EoR Documentation",
      "solves": "Holds annual dam safety reviews and OMS manuals.",
      "gap": "Manual evidence chasing across 77 GISTM clauses ahead of Independent Tailings Review Board (ITRB) audits."
    }
  ],
  "actions": [
    {
      "code": "A01",
      "action": "Fuse piezometer phreatic surface, InSAR embankment deformation, inclinometers, and seepage flow against OMS TARP thresholds",
      "source": "[GISTM-2020 §7]",
      "scope": "estate",
      "bucket": "B1",
      "freq": "Daily",
      "time": "2.0 hrs",
      "friction": "assembly",
      "agentRef": 1,
      "owner": "agent",
      "agentLabel": "Agent 1: TSF Phreatic, InSAR & Seepage Barrier Fusion Sieve",
      "label": "Fuse piezometer phreatic surface, InSAR embankment deformation, inclinometers, and seepage flow against OMS TARP thresholds (B1, [GISTM-2020 §7])",
      "today": "Practitioner manually assembles cross-system data and validates operational thresholds across spreadsheets, PDFs, and siloed logs.",
      "failureMode": "Latent variance or drift goes undetected across shift handoffs, compounding into lost recovery, unplanned downtime, or statutory non-compliance.",
      "agentNote": "→ See §4 (Agent 1: TSF Phreatic, InSAR & Seepage Barrier Fusion Sieve)."
    },
    {
      "code": "A02",
      "action": "Model daily TSF water balance, decant-pond volume, and minimum storm freeboard against 7-day monsoon rainfall forecasts",
      "source": "[ANCOLD-2019 §4]",
      "scope": "estate",
      "bucket": "B1",
      "freq": "Daily",
      "time": "1.5 hrs",
      "friction": "calculation",
      "agentRef": 2,
      "owner": "agent",
      "agentLabel": "Agent 2: TSF Water-Balance & Storm Freeboard Guardrail",
      "label": "Model daily TSF water balance, decant-pond volume, and minimum storm freeboard against 7-day monsoon rainfall forecasts (B1, [ANCOLD-2019 §4])",
      "today": "Practitioner manually assembles cross-system data and validates operational thresholds across spreadsheets, PDFs, and siloed logs.",
      "failureMode": "Latent variance or drift goes undetected across shift handoffs, compounding into lost recovery, unplanned downtime, or statutory non-compliance.",
      "agentNote": "→ See §4 (Agent 2: TSF Water-Balance & Storm Freeboard Guardrail)."
    },
    {
      "code": "A03",
      "action": "Audit tailings spigot rotation, beach length, and embankment rate-of-rise against design lift specifications",
      "source": "[ICOLD-B181 §5]",
      "scope": "estate",
      "bucket": "B1",
      "freq": "Weekly",
      "time": "1.5 hrs",
      "friction": "consistency",
      "agentRef": 3,
      "owner": "agent",
      "agentLabel": "Agent 3: Deposition Spigot, Beach-Length & Rate-of-Rise Auditor",
      "label": "Audit tailings spigot rotation, beach length, and embankment rate-of-rise against design lift specifications (B1, [ICOLD-B181 §5])",
      "today": "Practitioner manually assembles cross-system data and validates operational thresholds across spreadsheets, PDFs, and siloed logs.",
      "failureMode": "Latent variance or drift goes undetected across shift handoffs, compounding into lost recovery, unplanned downtime, or statutory non-compliance.",
      "agentNote": "→ See §4 (Agent 3: Deposition Spigot, Beach-Length & Rate-of-Rise Auditor)."
    },
    {
      "code": "A04",
      "action": "Track groundwater monitoring-bore chemistry (pH, metals, sulphate, TDS) around the TSF perimeter for seepage plumes",
      "source": "[DGMS-TSF §3]",
      "scope": "estate",
      "bucket": "B1",
      "freq": "Weekly",
      "time": "1.25 hrs",
      "friction": "consistency",
      "agentRef": 4,
      "owner": "agent",
      "agentLabel": "Agent 4: Perimeter Groundwater & Seepage Chemistry Sieve",
      "label": "Track groundwater monitoring-bore chemistry (pH, metals, sulphate, TDS) around the TSF perimeter for seepage plumes (B1, [DGMS-TSF §3])",
      "today": "Practitioner manually assembles cross-system data and validates operational thresholds across spreadsheets, PDFs, and siloed logs.",
      "failureMode": "Latent variance or drift goes undetected across shift handoffs, compounding into lost recovery, unplanned downtime, or statutory non-compliance.",
      "agentNote": "→ See §4 (Agent 4: Perimeter Groundwater & Seepage Chemistry Sieve)."
    },
    {
      "code": "A05",
      "action": "Map live operational records to all 77 GISTM clauses and assemble ITRB / Engineer of Record (EoR) audit packs",
      "source": "[GISTM-2020 §10]",
      "scope": "estate",
      "bucket": "B1",
      "freq": "Monthly",
      "time": "2.0 hrs",
      "friction": "assembly",
      "agentRef": 5,
      "owner": "agent",
      "agentLabel": "Agent 5: GISTM 77-Clause Conformance & ITRB Pack Compiler",
      "label": "Map live operational records to all 77 GISTM clauses and assemble ITRB / Engineer of Record (EoR) audit packs (B1, [GISTM-2020 §10])",
      "today": "Practitioner manually assembles cross-system data and validates operational thresholds across spreadsheets, PDFs, and siloed logs.",
      "failureMode": "Latent variance or drift goes undetected across shift handoffs, compounding into lost recovery, unplanned downtime, or statutory non-compliance.",
      "agentNote": "→ See §4 (Agent 5: GISTM 77-Clause Conformance & ITRB Pack Compiler)."
    },
    {
      "code": "A06",
      "action": "Verify Emergency Preparedness & Response Plan (EPRP) siren tests, inundation-zone drills, and downstream community contact readiness",
      "source": "[GISTM-2020 §13]",
      "scope": "estate",
      "bucket": "B1",
      "freq": "Monthly",
      "time": "1.25 hrs",
      "friction": "traceability",
      "agentRef": 6,
      "owner": "agent",
      "agentLabel": "Agent 6: TSF Emergency Readiness & EPRP Verifier",
      "label": "Verify Emergency Preparedness & Response Plan (EPRP) siren tests, inundation-zone drills, and downstream community contact readiness (B1, [GISTM-2020 §13])",
      "today": "Practitioner manually assembles cross-system data and validates operational thresholds across spreadsheets, PDFs, and siloed logs.",
      "failureMode": "Latent variance or drift goes undetected across shift handoffs, compounding into lost recovery, unplanned downtime, or statutory non-compliance.",
      "agentNote": "→ See §4 (Agent 6: TSF Emergency Readiness & EPRP Verifier)."
    },
    {
      "code": "A07",
      "action": "Conduct physical dam-crest, toe-drain, spillway, and decant-barge visual inspections for piping, cracks, or turbid seepage",
      "source": "[ANCOLD-2019 §7]",
      "scope": "task",
      "bucket": "B3",
      "freq": "Daily",
      "time": "2.5 hrs",
      "friction": "physical",
      "agentRef": null,
      "owner": "human",
      "agentLabel": "❌ (Live Operations / Human)",
      "label": "Conduct physical dam-crest, toe-drain, spillway, and decant-barge visual inspections for piping, cracks, or turbid seepage (B3, [ANCOLD-2019 §7])",
      "today": "Performed directly in the field, control room, or incumbent monolith.",
      "agentNote": "❌ No. Irreducibly physical, statutory, or human-judgment responsibility."
    },
    {
      "code": "A08",
      "action": "Execute drone bathymetry and aerial photogrammetry flights over the tailings beach and pond",
      "source": "[ICOLD-B181 §6]",
      "scope": "task",
      "bucket": "B3",
      "freq": "Monthly",
      "time": "2.0 hrs",
      "friction": "physical",
      "agentRef": null,
      "owner": "human",
      "agentLabel": "❌ (Live Operations / Human)",
      "label": "Execute drone bathymetry and aerial photogrammetry flights over the tailings beach and pond (B3, [ICOLD-B181 §6])",
      "today": "Performed directly in the field, control room, or incumbent monolith.",
      "agentNote": "❌ No. Irreducibly physical, statutory, or human-judgment responsibility."
    },
    {
      "code": "A09",
      "action": "Maintain piezometer data-logger telemetry gateways and solar power units",
      "source": "[GISTM-2020 §7]",
      "scope": "estate",
      "bucket": "B2",
      "freq": "Weekly",
      "time": "0.75 hrs",
      "friction": "execution",
      "agentRef": null,
      "owner": "monolith",
      "agentLabel": "❌ (Monolith)",
      "label": "Maintain piezometer data-logger telemetry gateways and solar power units (B2, [GISTM-2020 §7])",
      "today": "Performed directly in the field, control room, or incumbent monolith.",
      "agentNote": "❌ No. Solved by incumbent monolith system of record."
    },
    {
      "code": "A10",
      "action": "Approve tailings deposition plan switches and embankment stage-raise construction sign-offs",
      "source": "[GISTM-2020 §6]",
      "scope": "estate",
      "bucket": "B3",
      "freq": "Weekly",
      "time": "1.5 hrs",
      "friction": "judgment",
      "agentRef": null,
      "owner": "human",
      "agentLabel": "❌ (Live Operations / Human)",
      "label": "Approve tailings deposition plan switches and embankment stage-raise construction sign-offs (B3, [GISTM-2020 §6])",
      "today": "Performed directly in the field, control room, or incumbent monolith.",
      "agentNote": "❌ No. Irreducibly physical, statutory, or human-judgment responsibility."
    },
    {
      "code": "A11",
      "action": "Activate TSF Red TARP and downstream community evacuation alerts during dam-integrity emergencies",
      "source": "[GISTM-2020 §13]",
      "scope": "estate",
      "bucket": "B3",
      "freq": "Event",
      "time": "2.0 hrs",
      "friction": "judgment",
      "agentRef": null,
      "owner": "human",
      "agentLabel": "❌ (Live Operations / Human)",
      "label": "Activate TSF Red TARP and downstream community evacuation alerts during dam-integrity emergencies (B3, [GISTM-2020 §13])",
      "today": "Performed directly in the field, control room, or incumbent monolith.",
      "agentNote": "❌ No. Irreducibly physical, statutory, or human-judgment responsibility."
    },
    {
      "code": "A12",
      "action": "Host Engineer of Record (EoR) and Independent Tailings Review Board (ITRB) site inspections",
      "source": "[GISTM-2020 §10]",
      "scope": "estate",
      "bucket": "B1",
      "freq": "Quarterly",
      "time": "4.0 hrs",
      "friction": "assembly",
      "agentRef": null,
      "owner": "none",
      "agentLabel": "Covered in Agent 5",
      "label": "Host Engineer of Record (EoR) and Independent Tailings Review Board (ITRB) site inspections (B1, [GISTM-2020 §10])",
      "today": "TSF Engineer spends weeks manually assembling piezometer hydrographs, InSAR maps, and construction QC logs into EoR and ITRB inspection packs.",
      "failureMode": "Delayed or fragmented evidence packs limit independent review depth and trigger GISTM conformance observations.",
      "agentNote": "→ See §4 (Covered in Agent 5: GISTM 77-Clause Conformance & ITRB Pack Compiler)."
    },
    {
      "code": "A13",
      "action": "Coordinate decant return-water pumping with Concentrator Plant Manager",
      "source": "[ANCOLD-2019 §4]",
      "scope": "estate",
      "bucket": "B1",
      "freq": "Daily",
      "time": "0.75 hrs",
      "friction": "consistency",
      "agentRef": null,
      "owner": "none",
      "agentLabel": "Covered in Agent 2",
      "label": "Coordinate decant return-water pumping with Concentrator Plant Manager (B1, [ANCOLD-2019 §4])",
      "today": "Engineer manually coordinates decant pond levels and return-water reclaim targets with Concentrator Plant Management via daily calls.",
      "failureMode": "Uncoordinated pumping swings either reduce storm freeboard below safe limits or starve the mill of process water.",
      "agentNote": "→ See §4 (Covered in Agent 2: TSF Water-Balance & Storm Freeboard Guardrail)."
    },
    {
      "code": "A14",
      "action": "Sign off annual Dam Safety Review (DSR) action-closure verification",
      "source": "[GISTM-2020 §10]",
      "scope": "estate",
      "bucket": "B1",
      "freq": "Event",
      "time": "1.5 hrs",
      "friction": "traceability",
      "agentRef": null,
      "owner": "none",
      "agentLabel": "Covered in Agent 5",
      "label": "Sign off annual Dam Safety Review (DSR) action-closure verification (B1, [GISTM-2020 §10])",
      "today": "Engineer manually tracks Dam Safety Review (DSR) recommendations, design memos, and field verification photos across folders before sign-off.",
      "failureMode": "Unverified closure of critical DSR actions leaves latent dam-integrity vulnerabilities unresolved.",
      "agentNote": "→ See §4 (Covered in Agent 5: GISTM 77-Clause Conformance & ITRB Pack Compiler)."
    },
    {
      "code": "A15",
      "action": "Supervise piezometer installation and CPTu geotechnical drilling on embankment raises",
      "source": "[ICOLD-B181 §4]",
      "scope": "task",
      "bucket": "B3",
      "freq": "Event",
      "time": "3.0 hrs",
      "friction": "physical",
      "agentRef": null,
      "owner": "human",
      "agentLabel": "❌ (Live Operations / Human)",
      "label": "Supervise piezometer installation and CPTu geotechnical drilling on embankment raises (B3, [ICOLD-B181 §4])",
      "today": "Performed directly in the field, control room, or incumbent monolith.",
      "agentNote": "❌ No. Irreducibly physical, statutory, or human-judgment responsibility."
    }
  ],
  "agents": [
    {
      "n": 1,
      "name": "TSF Phreatic, InSAR & Seepage Barrier Fusion Sieve",
      "oneLine": "Correlates piezometer pore pressures, InSAR millimetre displacement, and V-notch toe-seepage turbidity against OMS TARP limits.",
      "frictionSolved": "Eliminates 1.70 hours per cycle of manual cross-system assembly and threshold verification.",
      "reads": "Piezometer telemetry, InSAR displacement tiles, toe-drain flow/turbidity, OMS TARP table.",
      "does": "Flags coupled pore-pressure rise + toe-seepage increase or anomalous embankment settlement; surfaces exact instrument cluster.",
      "returns": "Daily TSF Structural Integrity Brief.",
      "stopsAt": "Dismissing TARP alarms or clearing embankment zones without EoR/RTFE sign-off.",
      "failureModes": "If toe-drain seepage turns turbid (piping indicator) OR phreatic surface breaches Red TARP, fires [CRITICAL TSF PIPING/STABILITY ALERT — ACTIVATE EPRP & NOTIFY ACCOUNTABLE EXECUTIVE].",
      "agentId": "OG-P68-A01"
    },
    {
      "n": 2,
      "name": "TSF Water-Balance & Storm Freeboard Guardrail",
      "oneLine": "Simulates pond level, spillway capacity, and minimum freeboard against 7-day meteorological rainfall forecasts and mill water return.",
      "frictionSolved": "Eliminates 1.25 hours per cycle of manual cross-system assembly and threshold verification.",
      "reads": "Pond level gauge, spillway elevation, 7-day weather radar, mill return-water flow.",
      "does": "Projects freeboard margin under Probable Maximum Precipitation (PMP) scenarios; recommends decant pumping ramp-up early.",
      "returns": "TSF Freeboard & Monsoon Readiness Forecast.",
      "stopsAt": "Authorising emergency spillway discharge without statutory/executive approval.",
      "failureModes": "If projected 7-day storm pushes freeboard below ANCOLD/OMS minimum, triggers [FREEBOARD BREACH WARNING — MAXIMISE DECANT RETURN PUMPING].",
      "agentId": "OG-P68-A02"
    },
    {
      "n": 3,
      "name": "Deposition Spigot, Beach-Length & Rate-of-Rise Auditor",
      "oneLine": "Tracks active spigot hours, sub-aerial beach length, and annual vertical rate-of-rise against liquefaction design limits.",
      "frictionSolved": "Eliminates 1.25 hours per cycle of manual cross-system assembly and threshold verification.",
      "reads": "Spigot rotation logs, drone beach-length survey, thickener solids tonnes.",
      "does": "Flags short beaches (<design min) pushing the pond too close to the embankment crest, or excessive rate-of-rise.",
      "returns": "Deposition & Beach-Length Compliance Report.",
      "stopsAt": "Redirecting slurry pipelines automatically.",
      "failureModes": "If minimum beach length shrinks below OMS threshold, flags [POND ENCROACHMENT ON CREST — ROTATE SPIGOTS IMMEDIATELY].",
      "agentId": "OG-P68-A03"
    },
    {
      "n": 4,
      "name": "Perimeter Groundwater & Seepage Chemistry Sieve",
      "oneLine": "Audits monitoring-bore chemistry trends around the TSF perimeter to catch seepage plumes before statutory groundwater limits are breached.",
      "frictionSolved": "Eliminates 1.05 hours per cycle of manual cross-system assembly and threshold verification.",
      "reads": "LIMS bore-water assays (pH, TDS, metals, sulphate), bore water levels, CPCB limits.",
      "does": "Detects statistically significant upward trends across down-gradient bores and maps plume direction.",
      "returns": "Perimeter Seepage & Groundwater Trend Report.",
      "stopsAt": "Submitting regulatory environmental disclosures without sign-off.",
      "failureModes": "If down-gradient bore breaches CPCB/consent metal limit, flags [SEEPAGE PLUME ALERT — INITIATE RECOVERY BORE PUMPING].",
      "agentId": "OG-P68-A04"
    },
    {
      "n": 5,
      "name": "GISTM 77-Clause Conformance & ITRB Pack Compiler",
      "oneLine": "Maps live inspection, monitoring, and governance records to all 77 GISTM requirements and tracks EoR/ITRB action closure.",
      "frictionSolved": "Eliminates 1.75 hours per cycle of manual cross-system assembly and threshold verification.",
      "reads": "OMS logs, DSR/ITRB action tracker, instrumentation uptime, training records.",
      "does": "Produces clause-by-clause GISTM conformance matrix and flags overdue EoR/ITRB recommendations.",
      "returns": "GISTM Live Conformance & ITRB Evidence Pack.",
      "stopsAt": "Declaring official GISTM public conformance without Accountable Executive sign-off.",
      "failureModes": "If any High/Extreme consequence ITRB recommendation is overdue, escalates [GISTM GOVERNANCE BREACH — ACCOUNTABLE EXECUTIVE REVIEW].",
      "agentId": "OG-P68-A05"
    },
    {
      "n": 6,
      "name": "TSF Emergency Readiness & EPRP Verifier",
      "oneLine": "Audits early-warning siren tests, inundation-map updates, and downstream community/authority drill logs.",
      "frictionSolved": "Eliminates 1.25 hours per cycle of manual cross-system assembly and threshold verification.",
      "reads": "Siren test logs, EPRP contact directory, community drill attendance records.",
      "does": "Flags failed siren zones, stale district-collector contacts, or overdue annual tabletop/field drills.",
      "returns": "EPRP Operational Readiness Scorecard.",
      "stopsAt": "Triggering public evacuation sirens automatically.",
      "failureModes": "If any warning siren fails weekly self-test, flags [WARNING SYSTEM DEGRADED — DISPATCH REPAIR & MANUAL BACKUP].",
      "agentId": "OG-P68-A06"
    }
  ],
  "valueModel": {
    "rule": "Quantify the unit. Never multiply into enterprise rupee totals. The operator provides their own site/asset multiplier.",
    "rows": [
      {
        "agent": "TSF Phreatic, InSAR & Seepage Barrier Fusion Sieve",
        "unit": "1 Operational Cycle",
        "beforeHours": 2.0,
        "afterHours": 0.3,
        "savedHours": 1.7,
        "frictionRemoved": "Cross-silo assembly & verification drag"
      },
      {
        "agent": "TSF Water-Balance & Storm Freeboard Guardrail",
        "unit": "1 Operational Cycle",
        "beforeHours": 1.5,
        "afterHours": 0.25,
        "savedHours": 1.25,
        "frictionRemoved": "Cross-silo assembly & verification drag"
      },
      {
        "agent": "Deposition Spigot, Beach-Length & Rate-of-Rise Auditor",
        "unit": "1 Operational Cycle",
        "beforeHours": 1.5,
        "afterHours": 0.25,
        "savedHours": 1.25,
        "frictionRemoved": "Cross-silo assembly & verification drag"
      },
      {
        "agent": "Perimeter Groundwater & Seepage Chemistry Sieve",
        "unit": "1 Operational Cycle",
        "beforeHours": 1.25,
        "afterHours": 0.2,
        "savedHours": 1.05,
        "frictionRemoved": "Cross-silo assembly & verification drag"
      },
      {
        "agent": "GISTM 77-Clause Conformance & ITRB Pack Compiler",
        "unit": "1 Operational Cycle",
        "beforeHours": 2.0,
        "afterHours": 0.25,
        "savedHours": 1.75,
        "frictionRemoved": "Cross-silo assembly & verification drag"
      },
      {
        "agent": "TSF Emergency Readiness & EPRP Verifier",
        "unit": "1 Operational Cycle",
        "beforeHours": 1.25,
        "afterHours": 0.0,
        "savedHours": 1.25,
        "frictionRemoved": "Cross-silo assembly & verification drag"
      }
    ],
    "total": {
      "unit": "Standard Operational Cycle",
      "beforeHours": 9.5,
      "afterHours": 1.25,
      "savedHours": 8.25,
      "frictionRemoved": "Eliminates cross-silo assembly, reconciliation, and compliance drag",
      "label": "Total Operational Cycle Impact"
    }
  },
  "citations": [
    {
      "key": "[GISTM-2020]",
      "citation": "ICMM / UNEP / PRI, Global Industry Standard on Tailings Management, 2020",
      "locator": "globaltailingsreview.org",
      "type": "Global Standard",
      "supports": "77 auditable requirements across lifecycle, governance, and emergency preparedness"
    },
    {
      "key": "[ANCOLD-2019]",
      "citation": "ANCOLD, Guidelines on Tailings Dams — Planning, Design, Construction, Operation & Closure",
      "locator": "ancold.org.au",
      "type": "Engineering Standard",
      "supports": "Design flood, minimum freeboard, and Factor of Safety criteria"
    },
    {
      "key": "[ICOLD-B181]",
      "citation": "ICOLD, Bulletin 181: Tailings Dam Design — Technology Update",
      "locator": "icold-cigb.org",
      "type": "Technical Standard",
      "supports": "Liquefaction, seepage, and beach-length management"
    },
    {
      "key": "[DGMS-TSF]",
      "citation": "DGMS / CPCB, Tailings Pond Safety, Seepage & Zero-Liquid-Discharge Norms",
      "locator": "dgms.gov.in",
      "type": "Statutory Regulation",
      "supports": "Statutory dam inspection, monsoon preparedness, and groundwater monitoring"
    }
  ],
  "negativeSearch": {
    "searched": "Vendor technical specifications for InSAR Satellite Portals / Piezometer Telemetry / GISTM Register and AusIMM / SME / ICMM mining automation literature for \"autonomous cross-silo deterministic reconciliation bridging geology, planning, fleet/plant telemetry, and statutory compliance without manual spreadsheet assembly\".",
    "result": "Negative Search, 2026-12. Incumbent mining monoliths excel within their native domain (modelling, scheduling, fleet routing, or plant PID control), but none autonomously reconcile cross-silo handoff variances with explicit human-approval gates and immutable audit trails."
  },
  "line": "\"Tailings failures are never sudden—they are slow conversations between pore pressure, pond water, and embankment creep that nobody put on the same screen.\"",
  "openQuestions": [
    "Where is the widest silent handoff gap today between InSAR Satellite Portals / Piezometer Telemetry / GISTM Register and adjacent operational or statutory systems?",
    "Which single recurring variance costs the most unrecovered metal, unplanned downtime, or statutory risk across your sites?"
  ]
};
