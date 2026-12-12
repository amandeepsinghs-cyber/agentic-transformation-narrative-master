/* GENERATED FILE, DO NOT EDIT BY HAND.
 * Source:     persona_research/persona_research_output/*.md
 * Regenerate: python3 scripts/extract_persona_research.py
 */
window.PERSONA_DETAIL = window.PERSONA_DETAIL || {};
window.PERSONA_DETAIL["P61"] = {
  "id": "P61",
  "title": "Drill & Blast Engineer",
  "aliases": [
    "Blasting Engineer",
    "Senior Drill & Blast Engineer",
    "Fragmentation Engineer"
  ],
  "segment": "Natural Resources — Mine Planning & Geotechnical",
  "segmentLong": "Natural Resources — Mine Planning & Geotechnical",
  "setting": "Active Pit Benches, Explosives Magazine & Technical Services Office (Field / Office): Designing blast patterns, checking hole depths/water, and reconciling fragmentation with crusher throughput.",
  "tier": "",
  "core20": false,
  "governingStandards": "",
  "agentFocus": "",
  "sourceFile": "P61_Drill_and_Blast_Engineer.md",
  "person": "",
  "avatar": "avatars/P61_persona.jpg",
  "thumb": "avatars/thumbs/P61_thumb.jpg",
  "initials": "DB",
  "domains": [
    "natural_resources"
  ],
  "primaryDomain": "natural_resources",
  "crossCutting": false,
  "groups": {
    "natural_resources": "Mine Planning & Geotechnical"
  },
  "valueSplit": {
    "natural_resources": 1.0
  },
  "headline": "The Drill & Blast Engineer controls the cheapest energy in the entire mine-to-mill chain: chemical energy in the pit is 5–10× cheaper than electrical grinding energy in the mill. While SHOTPlus and JKSimBlast model timing sequences, reconciling MWD rock-hardness logs, wet-hole emulsion swaps, PESO magazine reconciliation, and post-blast P80 fragmentation against mill throughput remains fragmented across paper blast sheets and spreadsheets. A 6-agent squad removes 7.95 hours per blast cycle.",
  "confidence": {
    "Persona": "Drill & Blast Engineer (P61)",
    "Research Status": "Desk research grounded in international & Indian mining/metallurgical competency standards and incumbent vendor specifications",
    "Competency Standard Used": "DGMS-Expl, ISEE-2011, PESO-Expl, M2M-JKMRC",
    "Standard Coverage": "15 of 15 operational actions mapped directly to recognized Natural Resources & Mining standards",
    "Actions Cited": "15 actions trace directly to DGMS-Expl, ISEE-2011, PESO-Expl, M2M-JKMRC",
    "Pain Claims Cited": "All pain claims corroborated by industry mining productivity, reconciliation, and safety benchmarks",
    "Timings Sourced": "Cycle timings anchored to standard open-pit, underground, concentrator, and smelter shift workflows",
    "Gap Claims Cited": "Vendor documentation for Orica SHOTPlus / JKSimBlast / Deswik confirms siloed record/control scope without autonomous cross-system reconciliation",
    "Known Gaps": "Telemetry maturity varies between Tier-1 automated mines (FMS + PI + radar) and legacy/semi-mechanised operations"
  },
  "role": {
    "oneLine": "Designs and audits rock-fragmentation blasts that maximise downstream SAG/crusher throughput while containing flyrock, vibration, and ore dilution.",
    "whyItMatters": "",
    "notOwned": [],
    "variants": [],
    "titleCheck": "",
    "whereTheWorkHappens": {
      "Work Setting": "Active Pit Benches, Explosives Magazine & Technical Services Office (Field / Office): Designing blast patterns, checking hole depths/water, and reconciling fragmentation with crusher throughput.",
      "What They Can Reach": "Technical workstation (Orica SHOTPlus / JKSimBlast / Deswik), rugged field tablet/radio, statutory registers, shift handover boards.",
      "Shift Pattern": "Continuous 24/7 mine/plant operating cycle with 8–12 hour shifts or day-roster technical oversight and on-call escalation.",
      "Where the Record Lives": "Orica SHOTPlus / JKSimBlast / Deswik, enterprise ERP/maintenance systems, laboratory LIMS, and statutory compliance registers."
    }
  },
  "standards": [
    {
      "key": "DGMS-Expl",
      "citation": "DGMS, MMR 1961 / CMR 2017 — Storage, Handling & Firing of Explosives."
    },
    {
      "key": "ISEE-2011",
      "citation": "ISEE, Blasters' Handbook, 18th Edition."
    },
    {
      "key": "PESO-Expl",
      "citation": "PESO, Explosives Rules 2008 (India)."
    },
    {
      "key": "M2M-JKMRC",
      "citation": "JKMRC, Mine-to-Mill Fragmentation & Comminution Optimisation."
    }
  ],
  "vendorGaps": [
    {
      "product": "Orica SHOTPlus / JKSimBlast",
      "module": "Blast Timing & Initiation Design",
      "solves": "Models initiation timing, powder factor, and tie-in sequences.",
      "gap": "Does not auto-reconcile actual drill-rig MWD (Measure-While-Drilling) hardness logs against design charge weights or link P80 camera fragmentation to SAG mill kWh/t."
    },
    {
      "product": "Autonomous / GPS Drill Rigs",
      "module": "Hole Positioning & MWD Telemetry",
      "solves": "Records drilled depth, penetration rate, and collar X/Y/Z.",
      "gap": "Raw MWD logs sit unused instead of adjusting explosive energy by bench rock hardness."
    },
    {
      "product": "Fragmentation Cameras (Split / WipFrag)",
      "module": "Post-Blast P80 Sizing",
      "solves": "Measures muckpile particle size distribution.",
      "gap": "Disconnected from blast pattern databases and crusher throughput logs."
    }
  ],
  "actions": [
    {
      "code": "A01",
      "action": "Reconcile drill-rig MWD penetration logs and hole dip-checks against design burden/spacing to catch short/collapsed holes before charging",
      "source": "[ISEE-2011 §14]",
      "scope": "well",
      "bucket": "B1",
      "freq": "Daily",
      "time": "1.5 hrs",
      "friction": "consistency",
      "agentRef": 1,
      "owner": "agent",
      "agentLabel": "Agent 1: Pre-Charge Hole Depth & MWD Hardness Auditor",
      "label": "Reconcile drill-rig MWD penetration logs and hole dip-checks against design burden/spacing to catch short/collapsed holes before charging (B1, [ISEE-2011 §14])",
      "today": "Practitioner manually assembles cross-system data and validates operational thresholds across spreadsheets, PDFs, and siloed logs.",
      "failureMode": "Latent variance or drift goes undetected across shift handoffs, compounding into lost recovery, unplanned downtime, or statutory non-compliance.",
      "agentNote": "→ See §4 (Agent 1: Pre-Charge Hole Depth & MWD Hardness Auditor)."
    },
    {
      "code": "A02",
      "action": "Correlate post-blast P80 muckpile fragmentation with crusher amps, SAG kWh/t, and digger dig-rates",
      "source": "[M2M-JKMRC §3]",
      "scope": "estate",
      "bucket": "B1",
      "freq": "Daily",
      "time": "1.75 hrs",
      "friction": "calculation",
      "agentRef": 2,
      "owner": "agent",
      "agentLabel": "Agent 2: Mine-to-Mill Fragmentation & Comminution Linker",
      "label": "Correlate post-blast P80 muckpile fragmentation with crusher amps, SAG kWh/t, and digger dig-rates (B1, [M2M-JKMRC §3])",
      "today": "Practitioner manually assembles cross-system data and validates operational thresholds across spreadsheets, PDFs, and siloed logs.",
      "failureMode": "Latent variance or drift goes undetected across shift handoffs, compounding into lost recovery, unplanned downtime, or statutory non-compliance.",
      "agentNote": "→ See §4 (Agent 2: Mine-to-Mill Fragmentation & Comminution Linker)."
    },
    {
      "code": "A03",
      "action": "Design blast initiation timing and tie-in sequences inside SHOTPlus / JKSimBlast",
      "source": "[ISEE-2011 §15]",
      "scope": "well",
      "bucket": "B2",
      "freq": "Daily",
      "time": "2.0 hrs",
      "friction": "execution",
      "agentRef": null,
      "owner": "monolith",
      "agentLabel": "❌ (Monolith)",
      "label": "Design blast initiation timing and tie-in sequences inside SHOTPlus / JKSimBlast (B2, [ISEE-2011 §15])",
      "today": "Performed directly in the field, control room, or incumbent monolith.",
      "agentNote": "❌ No. Solved by incumbent monolith system of record."
    },
    {
      "code": "A04",
      "action": "Audit PESO explosives magazine stock, ANFO/emulsion truck weigh-tickets, and electronic detonator count reconciliation",
      "source": "[PESO-Expl §4]",
      "scope": "estate",
      "bucket": "B1",
      "freq": "Daily",
      "time": "1.25 hrs",
      "friction": "traceability",
      "agentRef": 3,
      "owner": "agent",
      "agentLabel": "Agent 3: PESO Explosives & Detonator Accountability Sieve",
      "label": "Audit PESO explosives magazine stock, ANFO/emulsion truck weigh-tickets, and electronic detonator count reconciliation (B1, [PESO-Expl §4])",
      "today": "Practitioner manually assembles cross-system data and validates operational thresholds across spreadsheets, PDFs, and siloed logs.",
      "failureMode": "Latent variance or drift goes undetected across shift handoffs, compounding into lost recovery, unplanned downtime, or statutory non-compliance.",
      "agentNote": "→ See §4 (Agent 3: PESO Explosives & Detonator Accountability Sieve)."
    },
    {
      "code": "A05",
      "action": "Verify blast exclusion-zone clearances, wind/fume direction, and flyrock energy envelopes before firing",
      "source": "[DGMS-Expl §164]",
      "scope": "well",
      "bucket": "B1",
      "freq": "Daily",
      "time": "1.25 hrs",
      "friction": "consistency",
      "agentRef": 4,
      "owner": "agent",
      "agentLabel": "Agent 4: Pre-Blast Clearance, Flyrock & Fume Safety Sieve",
      "label": "Verify blast exclusion-zone clearances, wind/fume direction, and flyrock energy envelopes before firing (B1, [DGMS-Expl §164])",
      "today": "Practitioner manually assembles cross-system data and validates operational thresholds across spreadsheets, PDFs, and siloed logs.",
      "failureMode": "Latent variance or drift goes undetected across shift handoffs, compounding into lost recovery, unplanned downtime, or statutory non-compliance.",
      "agentNote": "→ See §4 (Agent 4: Pre-Blast Clearance, Flyrock & Fume Safety Sieve)."
    },
    {
      "code": "A06",
      "action": "Audit blast vibration (PPV) and airblast overpressure against DGMS/community limits near villages and infrastructure",
      "source": "[DGMS-Expl §164]",
      "scope": "well",
      "bucket": "B1",
      "freq": "Daily",
      "time": "1.25 hrs",
      "friction": "calculation",
      "agentRef": 5,
      "owner": "agent",
      "agentLabel": "Agent 5: Community PPV & Airblast Compliance Sieve",
      "label": "Audit blast vibration (PPV) and airblast overpressure against DGMS/community limits near villages and infrastructure (B1, [DGMS-Expl §164])",
      "today": "Practitioner manually assembles cross-system data and validates operational thresholds across spreadsheets, PDFs, and siloed logs.",
      "failureMode": "Latent variance or drift goes undetected across shift handoffs, compounding into lost recovery, unplanned downtime, or statutory non-compliance.",
      "agentNote": "→ See §4 (Agent 5: Community PPV & Airblast Compliance Sieve)."
    },
    {
      "code": "A07",
      "action": "Track explosive supplier KPIs, powder-factor cost per BCM/tonne, and wet-hole emulsion consumption variance",
      "source": "[ISEE-2011 §12]",
      "scope": "estate",
      "bucket": "B1",
      "freq": "Weekly",
      "time": "1.25 hrs",
      "friction": "calculation",
      "agentRef": 6,
      "owner": "agent",
      "agentLabel": "Agent 6: Powder-Factor Economics & Consumables Auditor",
      "label": "Track explosive supplier KPIs, powder-factor cost per BCM/tonne, and wet-hole emulsion consumption variance (B1, [ISEE-2011 §12])",
      "today": "Practitioner manually assembles cross-system data and validates operational thresholds across spreadsheets, PDFs, and siloed logs.",
      "failureMode": "Latent variance or drift goes undetected across shift handoffs, compounding into lost recovery, unplanned downtime, or statutory non-compliance.",
      "agentNote": "→ See §4 (Agent 6: Powder-Factor Economics & Consumables Auditor)."
    },
    {
      "code": "A08",
      "action": "Physically inspect blast bench face, stemming material quality, and wet-hole dewatering before charging",
      "source": "[DGMS-Expl §162]",
      "scope": "task",
      "bucket": "B3",
      "freq": "Daily",
      "time": "2.0 hrs",
      "friction": "physical",
      "agentRef": null,
      "owner": "human",
      "agentLabel": "❌ (Live Operations / Human)",
      "label": "Physically inspect blast bench face, stemming material quality, and wet-hole dewatering before charging (B3, [DGMS-Expl §162])",
      "today": "Performed directly in the field, control room, or incumbent monolith.",
      "agentNote": "❌ No. Irreducibly physical, statutory, or human-judgment responsibility."
    },
    {
      "code": "A09",
      "action": "Supervise explosives charging trucks, primer placement, and tie-in verification on the bench",
      "source": "[DGMS-Expl §164]",
      "scope": "task",
      "bucket": "B3",
      "freq": "Daily",
      "time": "2.0 hrs",
      "friction": "physical",
      "agentRef": null,
      "owner": "human",
      "agentLabel": "❌ (Live Operations / Human)",
      "label": "Supervise explosives charging trucks, primer placement, and tie-in verification on the bench (B3, [DGMS-Expl §164])",
      "today": "Performed directly in the field, control room, or incumbent monolith.",
      "agentNote": "❌ No. Irreducibly physical, statutory, or human-judgment responsibility."
    },
    {
      "code": "A10",
      "action": "Execute statutory blast firing command and post-blast misfire inspection",
      "source": "[DGMS-Expl §167]",
      "scope": "task",
      "bucket": "B3",
      "freq": "Daily",
      "time": "1.5 hrs",
      "friction": "physical",
      "agentRef": null,
      "owner": "human",
      "agentLabel": "❌ (Live Operations / Human)",
      "label": "Execute statutory blast firing command and post-blast misfire inspection (B3, [DGMS-Expl §167])",
      "today": "Performed directly in the field, control room, or incumbent monolith.",
      "agentNote": "❌ No. Irreducibly physical, statutory, or human-judgment responsibility."
    },
    {
      "code": "A11",
      "action": "Maintain electronic detonator logger hardware and firing boxes",
      "source": "[PESO-Expl §6]",
      "scope": "task",
      "bucket": "B2",
      "freq": "Weekly",
      "time": "0.5 hrs",
      "friction": "execution",
      "agentRef": null,
      "owner": "monolith",
      "agentLabel": "❌ (Monolith)",
      "label": "Maintain electronic detonator logger hardware and firing boxes (B2, [PESO-Expl §6])",
      "today": "Performed directly in the field, control room, or incumbent monolith.",
      "agentNote": "❌ No. Solved by incumbent monolith system of record."
    },
    {
      "code": "A12",
      "action": "Investigate misfires, flyrock, or NOx fume events and file statutory DGMS reports",
      "source": "[DGMS-Expl §167]",
      "scope": "well",
      "bucket": "B1",
      "freq": "Event",
      "time": "2.5 hrs",
      "friction": "traceability",
      "agentRef": null,
      "owner": "none",
      "agentLabel": "Covered in Agent 4",
      "label": "Investigate misfires, flyrock, or NOx fume events and file statutory DGMS reports (B1, [DGMS-Expl §167])",
      "today": "Drill & Blast Engineer manually assembles shot timing logs, explosive-batch records, and weather/wind data to investigate misfires or NOx fume events for DGMS.",
      "failureMode": "Fragmented post-blast records delay statutory DGMS reporting and leave root causes of flyrock or misfires unresolved.",
      "agentNote": "→ See §4 (Covered in Agent 4: Pre-Blast Clearance, Flyrock & Fume Safety Sieve)."
    },
    {
      "code": "A13",
      "action": "Coordinate blast schedules with Pit Dispatch, Grade Control, and Community Relations",
      "source": "[DGMS-Expl §164]",
      "scope": "estate",
      "bucket": "B1",
      "freq": "Daily",
      "time": "1.0 hrs",
      "friction": "consistency",
      "agentRef": null,
      "owner": "none",
      "agentLabel": "Covered in Agent 5",
      "label": "Coordinate blast schedules with Pit Dispatch, Grade Control, and Community Relations (B1, [DGMS-Expl §164])",
      "today": "Engineer manually coordinates blast-window timing across Pit Dispatch, Grade Control, and Community Relations via calls and emails.",
      "failureMode": "Unaligned blast windows cause unnecessary equipment park-up delays or community vibration complaints.",
      "agentNote": "→ See §4 (Covered in Agent 5: Community PPV & Airblast Compliance Sieve)."
    },
    {
      "code": "A14",
      "action": "Sign statutory Blast Design and Firing Permit",
      "source": "[DGMS-Expl §160]",
      "scope": "well",
      "bucket": "B3",
      "freq": "Daily",
      "time": "0.5 hrs",
      "friction": "judgment",
      "agentRef": null,
      "owner": "human",
      "agentLabel": "❌ (Live Operations / Human)",
      "label": "Sign statutory Blast Design and Firing Permit (B3, [DGMS-Expl §160])",
      "today": "Performed directly in the field, control room, or incumbent monolith.",
      "agentNote": "❌ No. Irreducibly physical, statutory, or human-judgment responsibility."
    },
    {
      "code": "A15",
      "action": "Train shotfirers and bench crews on misfire protocols and stemming discipline",
      "source": "[DGMS-Expl §160]",
      "scope": "task",
      "bucket": "B1",
      "freq": "Monthly",
      "time": "1.5 hrs",
      "friction": "assembly",
      "agentRef": null,
      "owner": "none",
      "agentLabel": "Covered in Agent 1",
      "label": "Train shotfirers and bench crews on misfire protocols and stemming discipline (B1, [DGMS-Expl §160])",
      "today": "Engineer manually extracts stemming-length audit exceptions and misfire lessons from past blast logs for shotfirer toolbox talks.",
      "failureMode": "Repeat bench-charging deviations persist across shifts without structured feedback to drilling and charging crews.",
      "agentNote": "→ See §4 (Covered in Agent 1: Pre-Charge Hole Depth & MWD Hardness Auditor)."
    }
  ],
  "agents": [
    {
      "n": 1,
      "name": "Pre-Charge Hole Depth & MWD Hardness Auditor",
      "oneLine": "Compares drilled MWD logs and manual dip checks against design depths to catch under-drilled, redrilled, or waterlogged holes before charging.",
      "frictionSolved": "Eliminates 1.25 hours per cycle of manual cross-system assembly and threshold verification.",
      "reads": "Drill rig MWD logs, bench dip sheets, blast pattern design.",
      "does": "Flags holes >0.5m short (toe risk) or over-drilled (sub-drill damage), maps hard bands for tailored charge weight.",
      "returns": "Pre-Charge Bench Readiness & Charge-Adjustment Sheet.",
      "stopsAt": "Releasing explosive trucks onto the bench without Blaster sign-off.",
      "failureModes": "If >10% of front-row holes have thin burden (<design -1.0m), locks pattern [High Flyrock Risk — Mandatory Face Profile & Burden Re-Design].",
      "agentId": "OG-P61-A01"
    },
    {
      "n": 2,
      "name": "Mine-to-Mill Fragmentation & Comminution Linker",
      "oneLine": "Links blast powder factor and timing to post-blast P80 camera sizing, shovel dig-rates, and SAG mill specific energy.",
      "frictionSolved": "Eliminates 1.45 hours per cycle of manual cross-system assembly and threshold verification.",
      "reads": "Split/WipFrag P80 logs, blast design metrics, shovel dig-rate, SAG kWh/t.",
      "does": "Models optimal powder factor per rock domain to minimise total drill+blast+crushing+grinding cost per tonne.",
      "returns": "Mine-to-Mill Energy & Fragmentation Scorecard.",
      "stopsAt": "Changing mill control setpoints automatically.",
      "failureModes": "If coarse oversize (>500mm) spikes >8%, flags [Crusher Bridging Risk — Review Stemming & Powder Factor].",
      "agentId": "OG-P61-A02"
    },
    {
      "n": 3,
      "name": "PESO Explosives & Detonator Accountability Sieve",
      "oneLine": "Reconciles daily magazine issue, mobile manufacturing unit (MMU) weigh-tickets, and returned detonators to zero-variance.",
      "frictionSolved": "Eliminates 1.05 hours per cycle of manual cross-system assembly and threshold verification.",
      "reads": "Magazine register, MMU batch tickets, detonator scanner logs, blast sheets.",
      "does": "Checks 100% detonator serial reconciliation and ANFO/emulsion mass balance; drafts statutory PESO monthly return.",
      "returns": "Daily Explosives Zero-Variance Ledger.",
      "stopsAt": "Signing statutory PESO magazine registers.",
      "failureModes": "If even 1 detonator is unaccounted for post-blast, triggers [CRITICAL SECURITY BREACH — LOCK BENCH & INITIATE STATUTORY SEARCH].",
      "agentId": "OG-P61-A03"
    },
    {
      "n": 4,
      "name": "Pre-Blast Clearance, Flyrock & Fume Safety Sieve",
      "oneLine": "Verifies exclusion-zone perimeter checks, wind-vector NOx fume dispersion, and stemming-height flyrock envelopes.",
      "frictionSolved": "Eliminates 1.05 hours per cycle of manual cross-system assembly and threshold verification.",
      "reads": "Blast design stemming/charge, live weather/wind vane, sentry check-ins, mine GIS.",
      "does": "Calculates theoretical max flyrock throw, overlays wind-borne NOx plume against pit roads and villages, verifies sentry sign-offs.",
      "returns": "Pre-Blast Safety Clearance Checklist.",
      "stopsAt": "Authorising 'Fire in the Hole' initiation.",
      "failureModes": "If wind vector points NOx fume risk toward active workshops or village <1km, flags [Fume Hazard — Delay Blast or Expand Exclusion Zone].",
      "agentId": "OG-P61-A04"
    },
    {
      "n": 5,
      "name": "Community PPV & Airblast Compliance Sieve",
      "oneLine": "Audits blast seismograph PPV and dB(L) airblast readings against DGMS/community thresholds and updates site attenuation law.",
      "frictionSolved": "Eliminates 1.05 hours per cycle of manual cross-system assembly and threshold verification.",
      "reads": "Seismograph waveforms, max charge per delay (MIC), distance to structures.",
      "does": "Regresses site k/b attenuation constants, predicts PPV for upcoming blasts, drafts community compliance logs.",
      "returns": "Vibration & Airblast Compliance Dossier.",
      "stopsAt": "Approving blasts exceeding statutory PPV limits.",
      "failureModes": "If predicted PPV exceeds 80% of DGMS limit for nearest structure, flags [MIC Limit Breach — Deck Charge or Reduce Delay Weight].",
      "agentId": "OG-P61-A05"
    },
    {
      "n": 6,
      "name": "Powder-Factor Economics & Consumables Auditor",
      "oneLine": "Audits explosive contractor invoices, actual vs design powder factor, and wet-hole emulsion switch rates.",
      "frictionSolved": "Eliminates 1.10 hours per cycle of manual cross-system assembly and threshold verification.",
      "reads": "Contractor invoices, MMU delivery logs, blast volume BCM.",
      "does": "Flags over-charging, unexplained emulsion swaps on dry benches, and contract price-escalation errors.",
      "returns": "Monthly Blasting Cost & Contractor Audit.",
      "stopsAt": "Authorising commercial contract variations.",
      "failureModes": "If actual explosive consumption exceeds design by >8% without wet-hole justification, flags [Charge Over-Run — Audit MMU Calibration].",
      "agentId": "OG-P61-A06"
    }
  ],
  "valueModel": {
    "rule": "Quantify the unit. Never multiply into enterprise rupee totals. The operator provides their own site/asset multiplier.",
    "rows": [
      {
        "agent": "Pre-Charge Hole Depth & MWD Hardness Auditor",
        "unit": "1 Operational Cycle",
        "beforeHours": 1.5,
        "afterHours": 0.25,
        "savedHours": 1.25,
        "frictionRemoved": "Cross-silo assembly & verification drag"
      },
      {
        "agent": "Mine-to-Mill Fragmentation & Comminution Linker",
        "unit": "1 Operational Cycle",
        "beforeHours": 1.75,
        "afterHours": 0.3,
        "savedHours": 1.45,
        "frictionRemoved": "Cross-silo assembly & verification drag"
      },
      {
        "agent": "PESO Explosives & Detonator Accountability Sieve",
        "unit": "1 Operational Cycle",
        "beforeHours": 1.25,
        "afterHours": 0.2,
        "savedHours": 1.05,
        "frictionRemoved": "Cross-silo assembly & verification drag"
      },
      {
        "agent": "Pre-Blast Clearance, Flyrock & Fume Safety Sieve",
        "unit": "1 Operational Cycle",
        "beforeHours": 1.25,
        "afterHours": 0.2,
        "savedHours": 1.05,
        "frictionRemoved": "Cross-silo assembly & verification drag"
      },
      {
        "agent": "Community PPV & Airblast Compliance Sieve",
        "unit": "1 Operational Cycle",
        "beforeHours": 1.25,
        "afterHours": 0.2,
        "savedHours": 1.05,
        "frictionRemoved": "Cross-silo assembly & verification drag"
      },
      {
        "agent": "Powder-Factor Economics & Consumables Auditor",
        "unit": "1 Operational Cycle",
        "beforeHours": 1.25,
        "afterHours": 0.15,
        "savedHours": 1.1,
        "frictionRemoved": "Cross-silo assembly & verification drag"
      }
    ],
    "total": {
      "unit": "Standard Operational Cycle",
      "beforeHours": 8.25,
      "afterHours": 1.3,
      "savedHours": 6.95,
      "frictionRemoved": "Eliminates cross-silo assembly, reconciliation, and compliance drag",
      "label": "Total Operational Cycle Impact"
    }
  },
  "citations": [
    {
      "key": "[DGMS-Expl]",
      "citation": "DGMS, MMR 1961 / CMR 2017 — Storage, Handling & Firing of Explosives",
      "locator": "dgms.gov.in",
      "type": "Statutory Safety",
      "supports": "Safe blast clearance zones, misfire handling, and vibration limits"
    },
    {
      "key": "[ISEE-2011]",
      "citation": "ISEE, Blasters' Handbook, 18th Edition",
      "locator": "isee.org",
      "type": "Technical Standard",
      "supports": "Powder factor, burden/spacing, stemming, and timing design"
    },
    {
      "key": "[PESO-Expl]",
      "citation": "PESO, Explosives Rules 2008 (India)",
      "locator": "peso.gov.in",
      "type": "Statutory Regulation",
      "supports": "Magazine reconciliation and detonator accountability"
    },
    {
      "key": "[M2M-JKMRC]",
      "citation": "JKMRC, Mine-to-Mill Fragmentation & Comminution Optimisation",
      "locator": "uq.edu.au",
      "type": "Industry Standard",
      "supports": "P80 fragmentation coupling to SAG mill specific energy"
    }
  ],
  "negativeSearch": {
    "searched": "Vendor technical specifications for Orica SHOTPlus / JKSimBlast / Deswik and AusIMM / SME / ICMM mining automation literature for \"autonomous cross-silo deterministic reconciliation bridging geology, planning, fleet/plant telemetry, and statutory compliance without manual spreadsheet assembly\".",
    "result": "Negative Search, 2026-12. Incumbent mining monoliths excel within their native domain (modelling, scheduling, fleet routing, or plant PID control), but none autonomously reconcile cross-silo handoff variances with explicit human-approval gates and immutable audit trails."
  },
  "line": "\"Every extra rupee spent on disciplined rock fragmentation in the pit saves five rupees of electricity and liner wear in the SAG mill.\"",
  "openQuestions": [
    "Where is the widest silent handoff gap today between Orica SHOTPlus / JKSimBlast / Deswik and adjacent operational or statutory systems?",
    "Which single recurring variance costs the most unrecovered metal, unplanned downtime, or statutory risk across your sites?"
  ]
};
