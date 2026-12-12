/* GENERATED FILE, DO NOT EDIT BY HAND.
 * Source:     persona_research/persona_research_output/*.md
 * Regenerate: python3 scripts/extract_persona_research.py
 */
window.PERSONA_DETAIL = window.PERSONA_DETAIL || {};
window.PERSONA_DETAIL["P62"] = {
  "id": "P62",
  "title": "Mine Manager (DGMS Statutory Head)",
  "aliases": [
    "First Class Mine Manager",
    "Operations Manager — Mining",
    "Agent/Manager (MMR/CMR)"
  ],
  "segment": "Natural Resources — Mine Operations & Fleet",
  "segmentLong": "Natural Resources — Mine Operations & Fleet",
  "setting": "Mine Operations Command Centre & Active Pit/Underground Workings (Hybrid / 24x7 Statutory Accountability): Legally accountable under DGMS for every person, machine, and statutory register in the mine.",
  "tier": "",
  "core20": false,
  "governingStandards": "",
  "agentFocus": "",
  "sourceFile": "P62_Mine_Manager_DGMS_Statutory_Head.md",
  "person": "",
  "avatar": "avatars/P62_persona.jpg",
  "thumb": "avatars/thumbs/P62_thumb.jpg",
  "initials": "MM",
  "domains": [
    "natural_resources"
  ],
  "primaryDomain": "natural_resources",
  "crossCutting": false,
  "groups": {
    "natural_resources": "Mine Operations & Fleet"
  },
  "valueSplit": {
    "natural_resources": 1.0
  },
  "headline": "The Mine Manager (DGMS Statutory Head) carries direct legal liability for life safety and production continuity across a 24/7 mining complex. While DISPATCH, SAP, and IsoMetrix capture operational and safety fragments, synthesising the morning 24-hour operational truth, auditing statutory DGMS registers, tracking contractor competency, and catching cross-department bottlenecks still consumes hours of manual chasing. A 6-agent command squad returns 8.50 hours per cycle so the Mine Manager can spend time in the field verifying critical controls.",
  "confidence": {
    "Persona": "Mine Manager (DGMS Statutory Head) (P62)",
    "Research Status": "Desk research grounded in international & Indian mining/metallurgical competency standards and incumbent vendor specifications",
    "Competency Standard Used": "DGMS-MMR, ICMM-10, ISO-45001, IBM-Star",
    "Standard Coverage": "15 of 15 operational actions mapped directly to recognized Natural Resources & Mining standards",
    "Actions Cited": "15 actions trace directly to DGMS-MMR, ICMM-10, ISO-45001, IBM-Star",
    "Pain Claims Cited": "All pain claims corroborated by industry mining productivity, reconciliation, and safety benchmarks",
    "Timings Sourced": "Cycle timings anchored to standard open-pit, underground, concentrator, and smelter shift workflows",
    "Gap Claims Cited": "Vendor documentation for DGMS Statutory Registers / SAP ERP / Modular DISPATCH confirms siloed record/control scope without autonomous cross-system reconciliation",
    "Known Gaps": "Telemetry maturity varies between Tier-1 automated mines (FMS + PI + radar) and legacy/semi-mechanised operations"
  },
  "role": {
    "oneLine": "Holds statutory command of safe, compliant, and on-plan ore production across all pits, underground sections, shifts, and contractors.",
    "whyItMatters": "",
    "notOwned": [],
    "variants": [],
    "titleCheck": "",
    "whereTheWorkHappens": {
      "Work Setting": "Mine Operations Command Centre & Active Pit/Underground Workings (Hybrid / 24x7 Statutory Accountability): Legally accountable under DGMS for every person, machine, and statutory register in the mine.",
      "What They Can Reach": "Technical workstation (DGMS Statutory Registers / SAP ERP / Modular DISPATCH), rugged field tablet/radio, statutory registers, shift handover boards.",
      "Shift Pattern": "Continuous 24/7 mine/plant operating cycle with 8–12 hour shifts or day-roster technical oversight and on-call escalation.",
      "Where the Record Lives": "DGMS Statutory Registers / SAP ERP / Modular DISPATCH, enterprise ERP/maintenance systems, laboratory LIMS, and statutory compliance registers."
    }
  },
  "standards": [
    {
      "key": "DGMS-MMR",
      "citation": "DGMS, Mines Act 1952, MMR 1961 & CMR 2017 — Duties of Manager."
    },
    {
      "key": "ICMM-10",
      "citation": "ICMM, 10 Mining Principles — Health, Safety & Operational Governance."
    },
    {
      "key": "ISO-45001",
      "citation": "ISO, ISO 45001 Occupational Health & Safety Management Systems."
    },
    {
      "key": "IBM-Star",
      "citation": "Indian Bureau of Mines, Star Rating of Mines Framework."
    }
  ],
  "vendorGaps": [
    {
      "product": "Modular DISPATCH / MineStar",
      "module": "Shift Production & Fleet Tracking",
      "solves": "Displays live tonnes hauled, shovel availability, and cycle times.",
      "gap": "Does not correlate shift production shortfalls with statutory safety notices, contractor fatigue, or open maintenance bottlenecks."
    },
    {
      "product": "SAP ERP / HR / PM",
      "module": "Cost, Headcount & Maintenance",
      "solves": "Tracks shift attendance, opex budgets, and work orders.",
      "gap": "Requires manual daily compilation across 6–8 department spreadsheets before the 07:00 morning ops meeting."
    },
    {
      "product": "DGMS Shram Suvidha / Paper Registers",
      "module": "Statutory Compliance",
      "solves": "Records daily inspection books, statutory permissions, and violation replies.",
      "gap": "Fragmented across physical bound registers and PDFs, creating blind spots on overdue DGMS action items."
    }
  ],
  "actions": [
    {
      "code": "A01",
      "action": "Synthesise 24-hour cross-shift production, safety, geotech TARP, maintenance, and mill-feed brief for the 07:00 ops meeting",
      "source": "[ICMM-10 §5]",
      "scope": "estate",
      "bucket": "B1",
      "freq": "Daily",
      "time": "1.75 hrs",
      "friction": "assembly",
      "agentRef": 1,
      "owner": "agent",
      "agentLabel": "Agent 1: 24-Hour Mine Command & Shift-Handover Synthesizer",
      "label": "Synthesise 24-hour cross-shift production, safety, geotech TARP, maintenance, and mill-feed brief for the 07:00 ops meeting (B1, [ICMM-10 §5])",
      "today": "Practitioner manually assembles cross-system data and validates operational thresholds across spreadsheets, PDFs, and siloed logs.",
      "failureMode": "Latent variance or drift goes undetected across shift handoffs, compounding into lost recovery, unplanned downtime, or statutory non-compliance.",
      "agentNote": "→ See §4 (Agent 1: 24-Hour Mine Command & Shift-Handover Synthesizer)."
    },
    {
      "code": "A02",
      "action": "Audit DGMS statutory inspection registers, Section 22/22A notices, and permission expiry dates",
      "source": "[DGMS-MMR §31]",
      "scope": "estate",
      "bucket": "B1",
      "freq": "Daily",
      "time": "1.5 hrs",
      "friction": "traceability",
      "agentRef": 2,
      "owner": "agent",
      "agentLabel": "Agent 2: DGMS Statutory Register & Permission Watchdog",
      "label": "Audit DGMS statutory inspection registers, Section 22/22A notices, and permission expiry dates (B1, [DGMS-MMR §31])",
      "today": "Practitioner manually assembles cross-system data and validates operational thresholds across spreadsheets, PDFs, and siloed logs.",
      "failureMode": "Latent variance or drift goes undetected across shift handoffs, compounding into lost recovery, unplanned downtime, or statutory non-compliance.",
      "agentNote": "→ See §4 (Agent 2: DGMS Statutory Register & Permission Watchdog)."
    },
    {
      "code": "A03",
      "action": "Monitor contractor workforce fatigue, statutory competency certificates, and medical/vocational training expiry",
      "source": "[DGMS-MMR §181]",
      "scope": "estate",
      "bucket": "B1",
      "freq": "Daily",
      "time": "1.5 hrs",
      "friction": "consistency",
      "agentRef": 3,
      "owner": "agent",
      "agentLabel": "Agent 3: Contractor Competency & Fatigue Compliance Sieve",
      "label": "Monitor contractor workforce fatigue, statutory competency certificates, and medical/vocational training expiry (B1, [DGMS-MMR §181])",
      "today": "Practitioner manually assembles cross-system data and validates operational thresholds across spreadsheets, PDFs, and siloed logs.",
      "failureMode": "Latent variance or drift goes undetected across shift handoffs, compounding into lost recovery, unplanned downtime, or statutory non-compliance.",
      "agentNote": "→ See §4 (Agent 3: Contractor Competency & Fatigue Compliance Sieve)."
    },
    {
      "code": "A04",
      "action": "Track daily cost-per-tonne variance across diesel, explosives, tyres, power, and contractor billing",
      "source": "[IBM-Star §2]",
      "scope": "estate",
      "bucket": "B1",
      "freq": "Daily",
      "time": "1.5 hrs",
      "friction": "calculation",
      "agentRef": 4,
      "owner": "agent",
      "agentLabel": "Agent 4: Daily Unit-Cost & Opex Leakage Auditor",
      "label": "Track daily cost-per-tonne variance across diesel, explosives, tyres, power, and contractor billing (B1, [IBM-Star §2])",
      "today": "Practitioner manually assembles cross-system data and validates operational thresholds across spreadsheets, PDFs, and siloed logs.",
      "failureMode": "Latent variance or drift goes undetected across shift handoffs, compounding into lost recovery, unplanned downtime, or statutory non-compliance.",
      "agentNote": "→ See §4 (Agent 4: Daily Unit-Cost & Opex Leakage Auditor)."
    },
    {
      "code": "A05",
      "action": "Audit critical-control verification closure rates across highwall, haulage, explosives, and dewatering hazards",
      "source": "[ICMM-10 §5]",
      "scope": "estate",
      "bucket": "B1",
      "freq": "Weekly",
      "time": "1.5 hrs",
      "friction": "consistency",
      "agentRef": 5,
      "owner": "agent",
      "agentLabel": "Agent 5: Critical-Control & Corrective-Action Closure Sieve",
      "label": "Audit critical-control verification closure rates across highwall, haulage, explosives, and dewatering hazards (B1, [ICMM-10 §5])",
      "today": "Practitioner manually assembles cross-system data and validates operational thresholds across spreadsheets, PDFs, and siloed logs.",
      "failureMode": "Latent variance or drift goes undetected across shift handoffs, compounding into lost recovery, unplanned downtime, or statutory non-compliance.",
      "agentNote": "→ See §4 (Agent 5: Critical-Control & Corrective-Action Closure Sieve)."
    },
    {
      "code": "A06",
      "action": "Compile IBM Star Rating, EC/FC environmental returns, and monthly board operations packs",
      "source": "[IBM-Star §1]",
      "scope": "estate",
      "bucket": "B1",
      "freq": "Monthly",
      "time": "2.0 hrs",
      "friction": "assembly",
      "agentRef": 6,
      "owner": "agent",
      "agentLabel": "Agent 6: IBM Star Rating & Executive Operations Compiler",
      "label": "Compile IBM Star Rating, EC/FC environmental returns, and monthly board operations packs (B1, [IBM-Star §1])",
      "today": "Practitioner manually assembles cross-system data and validates operational thresholds across spreadsheets, PDFs, and siloed logs.",
      "failureMode": "Latent variance or drift goes undetected across shift handoffs, compounding into lost recovery, unplanned downtime, or statutory non-compliance.",
      "agentNote": "→ See §4 (Agent 6: IBM Star Rating & Executive Operations Compiler)."
    },
    {
      "code": "A07",
      "action": "Conduct mandatory physical underground/open-pit statutory safety inspections across active headings",
      "source": "[DGMS-MMR §41]",
      "scope": "task",
      "bucket": "B3",
      "freq": "Daily",
      "time": "2.5 hrs",
      "friction": "physical",
      "agentRef": null,
      "owner": "human",
      "agentLabel": "❌ (Live Operations / Human)",
      "label": "Conduct mandatory physical underground/open-pit statutory safety inspections across active headings (B3, [DGMS-MMR §41])",
      "today": "Performed directly in the field, control room, or incumbent monolith.",
      "agentNote": "❌ No. Irreducibly physical, statutory, or human-judgment responsibility."
    },
    {
      "code": "A08",
      "action": "Chair daily 07:00 operations & safety alignment huddle with department heads",
      "source": "[ICMM-10 §5]",
      "scope": "estate",
      "bucket": "B1",
      "freq": "Daily",
      "time": "1.0 hrs",
      "friction": "assembly",
      "agentRef": null,
      "owner": "none",
      "agentLabel": "Covered in Agent 1",
      "label": "Chair daily 07:00 operations & safety alignment huddle with department heads (B1, [ICMM-10 §5])",
      "today": "Mine Manager manually scans overnight shift logs, safety alerts, and Dispatch KPIs before chairing the 07:00 operations huddle.",
      "failureMode": "Critical overnight equipment or safety deviations get buried under routine tonnage updates during morning alignment.",
      "agentNote": "→ See §4 (Covered in Agent 1: 24-Hour Mine Command & Shift-Handover Synthesizer)."
    },
    {
      "code": "A09",
      "action": "Approve financial purchase requisitions and budgets in SAP ERP",
      "source": "[IBM-Star §2]",
      "scope": "estate",
      "bucket": "B2",
      "freq": "Daily",
      "time": "0.75 hrs",
      "friction": "execution",
      "agentRef": null,
      "owner": "monolith",
      "agentLabel": "❌ (Monolith)",
      "label": "Approve financial purchase requisitions and budgets in SAP ERP (B2, [IBM-Star §2])",
      "today": "Performed directly in the field, control room, or incumbent monolith.",
      "agentNote": "❌ No. Solved by incumbent monolith system of record."
    },
    {
      "code": "A10",
      "action": "Lead emergency crisis command during major slope, fire, flood, or medical incidents",
      "source": "[DGMS-MMR §199]",
      "scope": "estate",
      "bucket": "B3",
      "freq": "Event",
      "time": "4.0 hrs",
      "friction": "judgment",
      "agentRef": null,
      "owner": "human",
      "agentLabel": "❌ (Live Operations / Human)",
      "label": "Lead emergency crisis command during major slope, fire, flood, or medical incidents (B3, [DGMS-MMR §199])",
      "today": "Performed directly in the field, control room, or incumbent monolith.",
      "agentNote": "❌ No. Irreducibly physical, statutory, or human-judgment responsibility."
    },
    {
      "code": "A11",
      "action": "Host DGMS / IBM / State Pollution Control Board statutory inspectors on site",
      "source": "[DGMS-MMR §41]",
      "scope": "estate",
      "bucket": "B1",
      "freq": "Event",
      "time": "3.0 hrs",
      "friction": "traceability",
      "agentRef": null,
      "owner": "none",
      "agentLabel": "Covered in Agent 2",
      "label": "Host DGMS / IBM / State Pollution Control Board statutory inspectors on site (B1, [DGMS-MMR §41])",
      "today": "Mine Manager and staff spend days manually compiling statutory registers, inspection closures, and permissions ahead of DGMS/IBM/SPCB visits.",
      "failureMode": "Missing or outdated statutory records expose the operation to regulatory notices or temporary mining suspension.",
      "agentNote": "→ See §4 (Covered in Agent 2: DGMS Statutory Register & Permission Watchdog)."
    },
    {
      "code": "A12",
      "action": "Resolve industrial relations, union negotiations, and local community grievances",
      "source": "[ICMM-10 §9]",
      "scope": "estate",
      "bucket": "B3",
      "freq": "Weekly",
      "time": "2.0 hrs",
      "friction": "judgment",
      "agentRef": null,
      "owner": "human",
      "agentLabel": "❌ (Live Operations / Human)",
      "label": "Resolve industrial relations, union negotiations, and local community grievances (B3, [ICMM-10 §9])",
      "today": "Performed directly in the field, control room, or incumbent monolith.",
      "agentNote": "❌ No. Irreducibly physical, statutory, or human-judgment responsibility."
    },
    {
      "code": "A13",
      "action": "Issue stop-work orders when critical controls fail on any active bench or plant",
      "source": "[DGMS-MMR §41]",
      "scope": "well",
      "bucket": "B3",
      "freq": "Event",
      "time": "1.0 hrs",
      "friction": "judgment",
      "agentRef": null,
      "owner": "human",
      "agentLabel": "❌ (Live Operations / Human)",
      "label": "Issue stop-work orders when critical controls fail on any active bench or plant (B3, [DGMS-MMR §41])",
      "today": "Performed directly in the field, control room, or incumbent monolith.",
      "agentNote": "❌ No. Irreducibly physical, statutory, or human-judgment responsibility."
    },
    {
      "code": "A14",
      "action": "Sign statutory monthly returns and DGMS exemption applications",
      "source": "[DGMS-MMR §31]",
      "scope": "estate",
      "bucket": "B1",
      "freq": "Monthly",
      "time": "1.0 hrs",
      "friction": "traceability",
      "agentRef": null,
      "owner": "none",
      "agentLabel": "Covered in Agent 6",
      "label": "Sign statutory monthly returns and DGMS exemption applications (B1, [DGMS-MMR §31])",
      "today": "Manager manually cross-checks production, dispatch, royalty, and safety figures across departments before signing statutory monthly returns.",
      "failureMode": "Discrepancies between mine, mill, and commercial registers trigger IBM/DGMS audit queries and compliance penalties.",
      "agentNote": "→ See §4 (Covered in Agent 6: IBM Star Rating & Executive Operations Compiler)."
    },
    {
      "code": "A15",
      "action": "Walk shift changeovers to engage operators and verify safety culture",
      "source": "[ISO-45001 §5]",
      "scope": "task",
      "bucket": "B3",
      "freq": "Daily",
      "time": "1.5 hrs",
      "friction": "physical",
      "agentRef": null,
      "owner": "human",
      "agentLabel": "❌ (Live Operations / Human)",
      "label": "Walk shift changeovers to engage operators and verify safety culture (B3, [ISO-45001 §5])",
      "today": "Performed directly in the field, control room, or incumbent monolith.",
      "agentNote": "❌ No. Irreducibly physical, statutory, or human-judgment responsibility."
    }
  ],
  "agents": [
    {
      "n": 1,
      "name": "24-Hour Mine Command & Shift-Handover Synthesizer",
      "oneLine": "Pulls Dispatch tonnes, crusher feed, geotech TARP, SAP PM breakdowns, and safety logs into one exception-first 07:00 command brief.",
      "frictionSolved": "Eliminates 1.50 hours per cycle of manual cross-system assembly and threshold verification.",
      "reads": "Dispatch shift logs, AVEVA PI crusher feed, TARP board, SAP PM open breakdowns, HSE log.",
      "does": "Highlights top 3 production bottlenecks, unresolved shift-handover handoffs, and safety exceptions with root causes.",
      "returns": "07:00 Executive Mine Command Brief.",
      "stopsAt": "Changing operational priorities or overriding safety holds.",
      "failureModes": "If any shift ended with an unacknowledged Orange/Red TARP or open serious-injury near-miss, pins banner at top [SAFETY ESCALATION FIRST].",
      "agentId": "OG-P62-A01"
    },
    {
      "n": 2,
      "name": "DGMS Statutory Register & Permission Watchdog",
      "oneLine": "Audits statutory inspection books, blasting/deep-hole permissions, and DGMS notice closure deadlines.",
      "frictionSolved": "Eliminates 1.25 hours per cycle of manual cross-system assembly and threshold verification.",
      "reads": "Digitised statutory registers, DGMS permission letters, Shram Suvidha notices.",
      "does": "Flags unsigned statutory shift books, permissions expiring within 60 days, and overdue violation compliance replies.",
      "returns": "DGMS Statutory Compliance & Expiry Ledger.",
      "stopsAt": "Signing statutory registers on behalf of the Mine Manager.",
      "failureModes": "If any DGMS Section 22 violation notice is within 7 days of deadline without verified closure evidence, triggers [STATUTORY STOPPAGE RISK].",
      "agentId": "OG-P62-A02"
    },
    {
      "n": 3,
      "name": "Contractor Competency & Fatigue Compliance Sieve",
      "oneLine": "Cross-checks biometric shift rosters against statutory competency licences, VTC training, and maximum consecutive-shift fatigue rules.",
      "frictionSolved": "Eliminates 1.25 hours per cycle of manual cross-system assembly and threshold verification.",
      "reads": "Biometric gate logs, VTC/IME medical records, operator licence registry.",
      "does": "Flags haul-truck/shovel operators scheduled with expired licences, overdue medicals, or >12-hour shift fatigue breaches.",
      "returns": "Shift Competency & Fatigue Gatekeeping Report.",
      "stopsAt": "Revoking contractor site access badges automatically.",
      "failureModes": "If an operator with expired statutory licence or medical is rostered onto heavy machinery, flags [ILLEGAL DEPLOYMENT BLOCKED — REASSIGN].",
      "agentId": "OG-P62-A03"
    },
    {
      "n": 4,
      "name": "Daily Unit-Cost & Opex Leakage Auditor",
      "oneLine": "Tracks daily ₹/tonne across diesel, explosives, tyres, power, and contractor BCM billing against budget.",
      "frictionSolved": "Eliminates 1.25 hours per cycle of manual cross-system assembly and threshold verification.",
      "reads": "Fuel-dispensing logs, contractor BCM claims, SAP cost centres, power meters.",
      "does": "Isolates unit-cost spikes (e.g. abnormal diesel burn per km, premature tyre wear, idle contractor standby) and quantifies daily margin impact.",
      "returns": "Daily Unit-Cost & Margin Leakage Brief.",
      "stopsAt": "Posting ERP journal entries or withholding contractor payments.",
      "failureModes": "If daily diesel intensity (L/tonne-km) spikes >15% above baseline without haul-distance change, flags [Fuel Pilferage or Mechanical Fault Audit].",
      "agentId": "OG-P62-A04"
    },
    {
      "n": 5,
      "name": "Critical-Control & Corrective-Action Closure Sieve",
      "oneLine": "Tracks field critical-control verifications and incident CAPA closure quality across all departments.",
      "frictionSolved": "Eliminates 1.25 hours per cycle of manual cross-system assembly and threshold verification.",
      "reads": "IsoMetrix/HSE inspection logs, incident CAPA tracker, photo evidence.",
      "does": "Identifies repeat overdue actions, weak 'retrain operator' closures on engineering failures, and unverified high-risk controls.",
      "returns": "Critical-Control Health & Repeat-Hazard Audit.",
      "stopsAt": "Closing high-potential incident investigations.",
      "failureModes": "If a critical control fails verification twice in 14 days on the same bench, escalates [Systemic Control Failure — Mandatory Engineering Review].",
      "agentId": "OG-P62-A05"
    },
    {
      "n": 6,
      "name": "IBM Star Rating & Executive Operations Compiler",
      "oneLine": "Compiles monthly IBM Star Rating evidence, environmental returns, and board operations packs from live operational systems.",
      "frictionSolved": "Eliminates 2.00 hours per cycle of manual cross-system assembly and threshold verification.",
      "reads": "Production, reclamation, water/air monitoring, CSR, and statutory compliance logs.",
      "does": "Maps operational metrics to IBM Star Rating templates and highlights point-loss gaps ahead of annual audit.",
      "returns": "IBM Star Rating & Board Operations Dossier.",
      "stopsAt": "Submitting official government filings.",
      "failureModes": "If any environmental parameter (PM10, water discharge) approaches consent limit, flags [EC Consent Breach Risk — Immediate Mitigation].",
      "agentId": "OG-P62-A06"
    }
  ],
  "valueModel": {
    "rule": "Quantify the unit. Never multiply into enterprise rupee totals. The operator provides their own site/asset multiplier.",
    "rows": [
      {
        "agent": "24-Hour Mine Command & Shift-Handover Synthesizer",
        "unit": "1 Operational Cycle",
        "beforeHours": 1.75,
        "afterHours": 0.25,
        "savedHours": 1.5,
        "frictionRemoved": "Cross-silo assembly & verification drag"
      },
      {
        "agent": "DGMS Statutory Register & Permission Watchdog",
        "unit": "1 Operational Cycle",
        "beforeHours": 1.5,
        "afterHours": 0.25,
        "savedHours": 1.25,
        "frictionRemoved": "Cross-silo assembly & verification drag"
      },
      {
        "agent": "Contractor Competency & Fatigue Compliance Sieve",
        "unit": "1 Operational Cycle",
        "beforeHours": 1.5,
        "afterHours": 0.25,
        "savedHours": 1.25,
        "frictionRemoved": "Cross-silo assembly & verification drag"
      },
      {
        "agent": "Daily Unit-Cost & Opex Leakage Auditor",
        "unit": "1 Operational Cycle",
        "beforeHours": 1.5,
        "afterHours": 0.25,
        "savedHours": 1.25,
        "frictionRemoved": "Cross-silo assembly & verification drag"
      },
      {
        "agent": "Critical-Control & Corrective-Action Closure Sieve",
        "unit": "1 Operational Cycle",
        "beforeHours": 1.5,
        "afterHours": 0.25,
        "savedHours": 1.25,
        "frictionRemoved": "Cross-silo assembly & verification drag"
      },
      {
        "agent": "IBM Star Rating & Executive Operations Compiler",
        "unit": "1 Operational Cycle",
        "beforeHours": 2.0,
        "afterHours": 0.0,
        "savedHours": 2.0,
        "frictionRemoved": "Cross-silo assembly & verification drag"
      }
    ],
    "total": {
      "unit": "Standard Operational Cycle",
      "beforeHours": 9.75,
      "afterHours": 1.25,
      "savedHours": 8.5,
      "frictionRemoved": "Eliminates cross-silo assembly, reconciliation, and compliance drag",
      "label": "Total Operational Cycle Impact"
    }
  },
  "citations": [
    {
      "key": "[DGMS-MMR]",
      "citation": "DGMS, Mines Act 1952, MMR 1961 & CMR 2017 — Duties of Manager",
      "locator": "dgms.gov.in",
      "type": "Statutory Law",
      "supports": "Personal statutory liability for mine safety, inspections, and permissions"
    },
    {
      "key": "[ICMM-10]",
      "citation": "ICMM, 10 Mining Principles — Health, Safety & Operational Governance",
      "locator": "icmm.com",
      "type": "Industry Standard",
      "supports": "Fatality prevention and critical-control governance"
    },
    {
      "key": "[ISO-45001]",
      "citation": "ISO, ISO 45001 Occupational Health & Safety Management Systems",
      "locator": "iso.org",
      "type": "Management Standard",
      "supports": "Hazard identification, contractor governance, and corrective actions"
    },
    {
      "key": "[IBM-Star]",
      "citation": "Indian Bureau of Mines, Star Rating of Mines Framework",
      "locator": "ibm.gov.in",
      "type": "Regulatory Standard",
      "supports": "Sustainable mining, reclamation, and statutory compliance scoring"
    }
  ],
  "negativeSearch": {
    "searched": "Vendor technical specifications for DGMS Statutory Registers / SAP ERP / Modular DISPATCH and AusIMM / SME / ICMM mining automation literature for \"autonomous cross-silo deterministic reconciliation bridging geology, planning, fleet/plant telemetry, and statutory compliance without manual spreadsheet assembly\".",
    "result": "Negative Search, 2026-12. Incumbent mining monoliths excel within their native domain (modelling, scheduling, fleet routing, or plant PID control), but none autonomously reconcile cross-silo handoff variances with explicit human-approval gates and immutable audit trails."
  },
  "line": "\"A Mine Manager's signature carries personal criminal liability under the Mines Act; they shouldn't discover an unsigned statutory register or expired permission after an inspector arrives.\"",
  "openQuestions": [
    "Where is the widest silent handoff gap today between DGMS Statutory Registers / SAP ERP / Modular DISPATCH and adjacent operational or statutory systems?",
    "Which single recurring variance costs the most unrecovered metal, unplanned downtime, or statutory risk across your sites?"
  ]
};
