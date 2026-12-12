/* GENERATED FILE, DO NOT EDIT BY HAND.
 * Source:     persona_research/persona_research_output/*.md
 * Regenerate: python3 scripts/extract_persona_research.py
 */
window.PERSONA_DETAIL = window.PERSONA_DETAIL || {};
window.PERSONA_DETAIL["P67"] = {
  "id": "P67",
  "title": "Assay & Laboratory Quality Manager",
  "aliases": [
    "Chief Chemist",
    "Mine Laboratory Manager",
    "Assay QA/QC Manager"
  ],
  "segment": "Natural Resources — Processing & Metallurgy",
  "segmentLong": "Natural Resources — Processing & Metallurgy",
  "setting": "Mine Site Analytical Laboratory (Sample Prep, Fire Assay, ICP-OES/MS, XRF): Governing 500–2,000 daily blast-hole, plant-control, and commercial shipment assays under ISO/IEC 17025.",
  "tier": "",
  "core20": false,
  "governingStandards": "",
  "agentFocus": "",
  "sourceFile": "P67_Assay_Laboratory_Quality_Manager.md",
  "person": "",
  "avatar": "avatars/P67_persona.jpg",
  "thumb": "avatars/thumbs/P67_thumb.jpg",
  "initials": "AL",
  "domains": [
    "natural_resources"
  ],
  "primaryDomain": "natural_resources",
  "crossCutting": false,
  "groups": {
    "natural_resources": "Processing & Metallurgy"
  },
  "valueSplit": {
    "natural_resources": 1.0
  },
  "headline": "The Assay & Laboratory Quality Manager produces the numbers that steer every shovel, flotation bank, and commercial invoice. While LIMS barcodes samples and stores results, triaging turnaround bottlenecks against shovel/plant urgency, catching subtle ICP/XRF instrument drift across CRM charts, and reconciling commercial umpire-lab splits still consume hours of manual lab supervision. A 6-agent laboratory squad removes 7.70 hours per operational cycle while protecting ISO 17025 accreditation.",
  "confidence": {
    "Persona": "Assay & Laboratory Quality Manager (P67)",
    "Research Status": "Desk research grounded in international & Indian mining/metallurgical competency standards and incumbent vendor specifications",
    "Competency Standard Used": "ISO-17025, NABL-India, Gy-TOS, ASTM-E1601",
    "Standard Coverage": "15 of 15 operational actions mapped directly to recognized Natural Resources & Mining standards",
    "Actions Cited": "15 actions trace directly to ISO-17025, NABL-India, Gy-TOS, ASTM-E1601",
    "Pain Claims Cited": "All pain claims corroborated by industry mining productivity, reconciliation, and safety benchmarks",
    "Timings Sourced": "Cycle timings anchored to standard open-pit, underground, concentrator, and smelter shift workflows",
    "Gap Claims Cited": "Vendor documentation for LIMS (Thermo SampleManager / LabWare) / ICP-XRF Instruments confirms siloed record/control scope without autonomous cross-system reconciliation",
    "Known Gaps": "Telemetry maturity varies between Tier-1 automated mines (FMS + PI + radar) and legacy/semi-mechanised operations"
  },
  "role": {
    "oneLine": "Delivers fast, unbiased, ISO 17025-accredited analytical truth for exploration, grade control, plant recovery, and multi-crore concentrate settlement.",
    "whyItMatters": "",
    "notOwned": [],
    "variants": [],
    "titleCheck": "",
    "whereTheWorkHappens": {
      "Work Setting": "Mine Site Analytical Laboratory (Sample Prep, Fire Assay, ICP-OES/MS, XRF): Governing 500–2,000 daily blast-hole, plant-control, and commercial shipment assays under ISO/IEC 17025.",
      "What They Can Reach": "Technical workstation (LIMS (Thermo SampleManager / LabWare) / ICP-XRF Instruments), rugged field tablet/radio, statutory registers, shift handover boards.",
      "Shift Pattern": "Continuous 24/7 mine/plant operating cycle with 8–12 hour shifts or day-roster technical oversight and on-call escalation.",
      "Where the Record Lives": "LIMS (Thermo SampleManager / LabWare) / ICP-XRF Instruments, enterprise ERP/maintenance systems, laboratory LIMS, and statutory compliance registers."
    }
  },
  "standards": [
    {
      "key": "ISO-17025",
      "citation": "ISO/IEC, ISO/IEC 17025 General Requirements for Testing & Calibration Laboratories."
    },
    {
      "key": "NABL-India",
      "citation": "NABL, National Accreditation Board for Testing & Calibration Laboratories Criteria."
    },
    {
      "key": "Gy-TOS",
      "citation": "Pierre Gy, Theory of Sampling — Crushing, Splitting & Pulverising Error."
    },
    {
      "key": "ASTM-E1601",
      "citation": "ASTM, Statistical Evaluation of Analytical Methods & Inter-Lab Proficiency."
    }
  ],
  "vendorGaps": [
    {
      "product": "LIMS (SampleManager / LabWare)",
      "module": "Sample Tracking & Result Storage",
      "solves": "Barcodes samples, ingests instrument CSVs, and publishes CoAs.",
      "gap": "Does not dynamically prioritise lab bottlenecks against live shovel/mill urgency, detect subtle ICP/XRF calibration drift across shifts, or auto-reconcile umpire-lab splits."
    },
    {
      "product": "ICP-OES / XRF / Fire Assay Furnaces",
      "module": "Analytical Instruments",
      "solves": "Produces raw elemental intensity/concentration readings.",
      "gap": "Drift silently between calibrations if reagent purity or gas pressure fluctuates."
    },
    {
      "product": "SAP MM",
      "module": "Lab Consumables & Reagents",
      "solves": "Manages chemical and crucible procurement.",
      "gap": "Disconnected from sample surge forecasts from exploration/drilling."
    }
  ],
  "actions": [
    {
      "code": "A01",
      "action": "Monitor real-time CRM, blank, and duplicate Shewhart/CUSUM charts across ICP/XRF/Fire Assay to catch instrument drift early",
      "source": "[ISO-17025 §7.7]",
      "scope": "estate",
      "bucket": "B1",
      "freq": "Daily",
      "time": "1.75 hrs",
      "friction": "consistency",
      "agentRef": 1,
      "owner": "agent",
      "agentLabel": "Agent 1: Real-Time Instrument Drift & CRM Control Sieve",
      "label": "Monitor real-time CRM, blank, and duplicate Shewhart/CUSUM charts across ICP/XRF/Fire Assay to catch instrument drift early (B1, [ISO-17025 §7.7])",
      "today": "Practitioner manually assembles cross-system data and validates operational thresholds across spreadsheets, PDFs, and siloed logs.",
      "failureMode": "Latent variance or drift goes undetected across shift handoffs, compounding into lost recovery, unplanned downtime, or statutory non-compliance.",
      "agentNote": "→ See §4 (Agent 1: Real-Time Instrument Drift & CRM Control Sieve)."
    },
    {
      "code": "A02",
      "action": "Dynamically prioritise lab sample queues (blast-hole vs plant shift vs exploration) against shovel-arrival and ship-loading SLAs",
      "source": "[ISO-17025 §7.1]",
      "scope": "estate",
      "bucket": "B1",
      "freq": "Daily",
      "time": "1.5 hrs",
      "friction": "assembly",
      "agentRef": 2,
      "owner": "agent",
      "agentLabel": "Agent 2: Priority Sample-Queue & Turnaround SLA Optimiser",
      "label": "Dynamically prioritise lab sample queues (blast-hole vs plant shift vs exploration) against shovel-arrival and ship-loading SLAs (B1, [ISO-17025 §7.1])",
      "today": "Practitioner manually assembles cross-system data and validates operational thresholds across spreadsheets, PDFs, and siloed logs.",
      "failureMode": "Latent variance or drift goes undetected across shift handoffs, compounding into lost recovery, unplanned downtime, or statutory non-compliance.",
      "agentNote": "→ See §4 (Agent 2: Priority Sample-Queue & Turnaround SLA Optimiser)."
    },
    {
      "code": "A03",
      "action": "Execute sample barcode logging and raw instrument data ingestion inside LIMS",
      "source": "[ISO-17025 §7.4]",
      "scope": "estate",
      "bucket": "B2",
      "freq": "Daily",
      "time": "3.0 hrs",
      "friction": "execution",
      "agentRef": null,
      "owner": "monolith",
      "agentLabel": "❌ (Monolith)",
      "label": "Execute sample barcode logging and raw instrument data ingestion inside LIMS (B2, [ISO-17025 §7.4])",
      "today": "Performed directly in the field, control room, or incumbent monolith.",
      "agentNote": "❌ No. Solved by incumbent monolith system of record."
    },
    {
      "code": "A04",
      "action": "Audit sample-prep crushing/pulverising sieve checks (P80/P95) and barren-flush contamination between high-grade lots",
      "source": "[Gy-TOS §5]",
      "scope": "estate",
      "bucket": "B1",
      "freq": "Daily",
      "time": "1.25 hrs",
      "friction": "consistency",
      "agentRef": 3,
      "owner": "agent",
      "agentLabel": "Agent 3: Sample-Prep Sieve & Carryover Contamination Sieve",
      "label": "Audit sample-prep crushing/pulverising sieve checks (P80/P95) and barren-flush contamination between high-grade lots (B1, [Gy-TOS §5])",
      "today": "Practitioner manually assembles cross-system data and validates operational thresholds across spreadsheets, PDFs, and siloed logs.",
      "failureMode": "Latent variance or drift goes undetected across shift handoffs, compounding into lost recovery, unplanned downtime, or statutory non-compliance.",
      "agentNote": "→ See §4 (Agent 3: Sample-Prep Sieve & Carryover Contamination Sieve)."
    },
    {
      "code": "A05",
      "action": "Reconcile mine-site assays against external umpire/port laboratories for commercial concentrate settlement disputes",
      "source": "[ASTM-E1601 §4]",
      "scope": "estate",
      "bucket": "B1",
      "freq": "Weekly",
      "time": "1.5 hrs",
      "friction": "calculation",
      "agentRef": 4,
      "owner": "agent",
      "agentLabel": "Agent 4: Commercial Umpire-Lab Split & Bias Reconciler",
      "label": "Reconcile mine-site assays against external umpire/port laboratories for commercial concentrate settlement disputes (B1, [ASTM-E1601 §4])",
      "today": "Practitioner manually assembles cross-system data and validates operational thresholds across spreadsheets, PDFs, and siloed logs.",
      "failureMode": "Latent variance or drift goes undetected across shift handoffs, compounding into lost recovery, unplanned downtime, or statutory non-compliance.",
      "agentNote": "→ See §4 (Agent 4: Commercial Umpire-Lab Split & Bias Reconciler)."
    },
    {
      "code": "A06",
      "action": "Forecast flux, acid, argon gas, and CRM stock burn against upcoming drilling and production sample volumes",
      "source": "[ISO-17025 §6.6]",
      "scope": "estate",
      "bucket": "B1",
      "freq": "Weekly",
      "time": "1.25 hrs",
      "friction": "calculation",
      "agentRef": 5,
      "owner": "agent",
      "agentLabel": "Agent 5: Lab Consumables, Flux & CRM Stock Forecaster",
      "label": "Forecast flux, acid, argon gas, and CRM stock burn against upcoming drilling and production sample volumes (B1, [ISO-17025 §6.6])",
      "today": "Practitioner manually assembles cross-system data and validates operational thresholds across spreadsheets, PDFs, and siloed logs.",
      "failureMode": "Latent variance or drift goes undetected across shift handoffs, compounding into lost recovery, unplanned downtime, or statutory non-compliance.",
      "agentNote": "→ See §4 (Agent 5: Lab Consumables, Flux & CRM Stock Forecaster)."
    },
    {
      "code": "A07",
      "action": "Compile ISO 17025 / NABL internal audit packs, uncertainty budgets, and round-robin proficiency dossiers",
      "source": "[NABL-India §4]",
      "scope": "estate",
      "bucket": "B1",
      "freq": "Monthly",
      "time": "1.75 hrs",
      "friction": "assembly",
      "agentRef": 6,
      "owner": "agent",
      "agentLabel": "Agent 6: ISO 17025 / NABL Accreditation Evidence Compiler",
      "label": "Compile ISO 17025 / NABL internal audit packs, uncertainty budgets, and round-robin proficiency dossiers (B1, [NABL-India §4])",
      "today": "Practitioner manually assembles cross-system data and validates operational thresholds across spreadsheets, PDFs, and siloed logs.",
      "failureMode": "Latent variance or drift goes undetected across shift handoffs, compounding into lost recovery, unplanned downtime, or statutory non-compliance.",
      "agentNote": "→ See §4 (Agent 6: ISO 17025 / NABL Accreditation Evidence Compiler)."
    },
    {
      "code": "A08",
      "action": "Physically supervise fire-assay cupellation, HF/perchloric acid digestions, and fume-hood safety",
      "source": "[ISO-17025 §6.3]",
      "scope": "task",
      "bucket": "B3",
      "freq": "Daily",
      "time": "2.0 hrs",
      "friction": "physical",
      "agentRef": null,
      "owner": "human",
      "agentLabel": "❌ (Live Operations / Human)",
      "label": "Physically supervise fire-assay cupellation, HF/perchloric acid digestions, and fume-hood safety (B3, [ISO-17025 §6.3])",
      "today": "Performed directly in the field, control room, or incumbent monolith.",
      "agentNote": "❌ No. Irreducibly physical, statutory, or human-judgment responsibility."
    },
    {
      "code": "A09",
      "action": "Perform hands-on ICP torch maintenance, XRF tube checks, and balance calibrations",
      "source": "[ISO-17025 §6.4]",
      "scope": "task",
      "bucket": "B3",
      "freq": "Weekly",
      "time": "2.0 hrs",
      "friction": "physical",
      "agentRef": null,
      "owner": "human",
      "agentLabel": "❌ (Live Operations / Human)",
      "label": "Perform hands-on ICP torch maintenance, XRF tube checks, and balance calibrations (B3, [ISO-17025 §6.4])",
      "today": "Performed directly in the field, control room, or incumbent monolith.",
      "agentNote": "❌ No. Irreducibly physical, statutory, or human-judgment responsibility."
    },
    {
      "code": "A10",
      "action": "Approve final Certificate of Analysis (CoA) release for commercial shipments",
      "source": "[ISO-17025 §7.8]",
      "scope": "estate",
      "bucket": "B1",
      "freq": "Daily",
      "time": "0.75 hrs",
      "friction": "traceability",
      "agentRef": null,
      "owner": "none",
      "agentLabel": "Covered in Agent 1",
      "label": "Approve final Certificate of Analysis (CoA) release for commercial shipments (B1, [ISO-17025 §7.8])",
      "today": "Lab Quality Manager manually audits CRM control charts, duplicate RSDs, and blank runs across ICP/XRF batches before releasing commercial CoAs.",
      "failureMode": "Undetected analytical drift reaches commercial shipment certificates, triggering costly umpire-lab disputes.",
      "agentNote": "→ See §4 (Covered in Agent 1: Real-Time Instrument Drift & CRM Control Sieve)."
    },
    {
      "code": "A11",
      "action": "Maintain LIMS user roles, method templates, and database backups",
      "source": "[ISO-17025 §7.11]",
      "scope": "estate",
      "bucket": "B2",
      "freq": "Weekly",
      "time": "0.5 hrs",
      "friction": "execution",
      "agentRef": null,
      "owner": "monolith",
      "agentLabel": "❌ (Monolith)",
      "label": "Maintain LIMS user roles, method templates, and database backups (B2, [ISO-17025 §7.11])",
      "today": "Performed directly in the field, control room, or incumbent monolith.",
      "agentNote": "❌ No. Solved by incumbent monolith system of record."
    },
    {
      "code": "A12",
      "action": "Investigate failed proficiency-test Z-scores and approve root-cause corrective actions",
      "source": "[NABL-India §6]",
      "scope": "estate",
      "bucket": "B1",
      "freq": "Event",
      "time": "2.0 hrs",
      "friction": "judgment",
      "agentRef": null,
      "owner": "none",
      "agentLabel": "Covered in Agent 1",
      "label": "Investigate failed proficiency-test Z-scores and approve root-cause corrective actions (B1, [NABL-India §6])",
      "today": "Manager manually traces instrument calibration logs, reagent lot numbers, and analyst runs to investigate failed proficiency-test Z-scores.",
      "failureMode": "Slow root-cause isolation threatens NABL/ISO 17025 accreditation and undermines confidence in plant assays.",
      "agentNote": "→ See §4 (Covered in Agent 1: Real-Time Instrument Drift & CRM Control Sieve)."
    },
    {
      "code": "A13",
      "action": "Host NABL / ISO 17025 external assessors and client technical auditors",
      "source": "[NABL-India §3]",
      "scope": "estate",
      "bucket": "B1",
      "freq": "Event",
      "time": "3.0 hrs",
      "friction": "assembly",
      "agentRef": null,
      "owner": "none",
      "agentLabel": "Covered in Agent 6",
      "label": "Host NABL / ISO 17025 external assessors and client technical auditors (B1, [NABL-India §3])",
      "today": "Manager manually compiles method-validation files, calibration certificates, and CAPA logs ahead of NABL/ISO 17025 external assessments.",
      "failureMode": "Audit preparation pulls senior chemists off production assays for weeks and risks avoidable non-conformances.",
      "agentNote": "→ See §4 (Covered in Agent 6: ISO 17025 / NABL Accreditation Evidence Compiler)."
    },
    {
      "code": "A14",
      "action": "Lead chemical-spill and lead-exposure hygiene checks in fire-assay and wet-lab rooms",
      "source": "[ISO-17025 §6.3]",
      "scope": "task",
      "bucket": "B3",
      "freq": "Weekly",
      "time": "1.0 hrs",
      "friction": "physical",
      "agentRef": null,
      "owner": "human",
      "agentLabel": "❌ (Live Operations / Human)",
      "label": "Lead chemical-spill and lead-exposure hygiene checks in fire-assay and wet-lab rooms (B3, [ISO-17025 §6.3])",
      "today": "Performed directly in the field, control room, or incumbent monolith.",
      "agentNote": "❌ No. Irreducibly physical, statutory, or human-judgment responsibility."
    },
    {
      "code": "A15",
      "action": "Train and certify lab chemists on new analytical methods and SOPs",
      "source": "[ISO-17025 §6.2]",
      "scope": "task",
      "bucket": "B1",
      "freq": "Monthly",
      "time": "1.5 hrs",
      "friction": "consistency",
      "agentRef": null,
      "owner": "none",
      "agentLabel": "Covered in Agent 6",
      "label": "Train and certify lab chemists on new analytical methods and SOPs (B1, [ISO-17025 §6.2])",
      "today": "Manager manually tracks analyst SOP certifications, blind-sample pass rates, and method-training renewals in spreadsheets.",
      "failureMode": "Uncertified analysts running complex digestions introduce systematic bias into grade-control and smelter assays.",
      "agentNote": "→ See §4 (Covered in Agent 6: ISO 17025 / NABL Accreditation Evidence Compiler)."
    }
  ],
  "agents": [
    {
      "n": 1,
      "name": "Real-Time Instrument Drift & CRM Control Sieve",
      "oneLine": "Tracks CUSUM/Shewhart trends across every ICP/XRF/Fire Assay run to catch subtle calibration drift before bad assays reach the mine or mill.",
      "frictionSolved": "Eliminates 1.45 hours per cycle of manual cross-system assembly and threshold verification.",
      "reads": "Instrument raw runs, CRM target values, blank/duplicate readings.",
      "does": "Detects systematic bias trends (7 consecutive points on one side of mean) and flags exact instrument/element requiring recalibration.",
      "returns": "Live Analytical QA/QC & Instrument Health Board.",
      "stopsAt": "Auto-releasing failed analytical batches into LIMS.",
      "failureModes": "If CRM bias exceeds ±3SD or blank fails carryover limit, locks batch [QA/QC HOLD — RE-CALIBRATE & RE-RUN BATCH].",
      "agentId": "OG-P67-A01"
    },
    {
      "n": 2,
      "name": "Priority Sample-Queue & Turnaround SLA Optimiser",
      "oneLine": "Matches incoming sample queues against live shovel dig-schedules, mill shift windows, and vessel-loading deadlines.",
      "frictionSolved": "Eliminates 1.25 hours per cycle of manual cross-system assembly and threshold verification.",
      "reads": "LIMS queue status, pit shovel schedule, plant shift clock, furnace capacity.",
      "does": "Re-sequences crusher/pulveriser/instrument batching to prevent shovel standby or delayed shipment CoAs.",
      "returns": "Dynamic Lab Queue & SLA Dispatch Board.",
      "stopsAt": "Skipping mandatory QA/QC inserts to speed turnaround.",
      "failureModes": "If a high-priority blast-hole bench will miss shovel arrival by >2 hrs, flags [PIT SLA BREACH RISK — EXPEDITE PREP LINE].",
      "agentId": "OG-P67-A02"
    },
    {
      "n": 3,
      "name": "Sample-Prep Sieve & Carryover Contamination Sieve",
      "oneLine": "Audits routine wet-sieve grind checks (95% passing 75µm) and detects high-grade-to-low-grade pulveriser contamination.",
      "frictionSolved": "Eliminates 1.05 hours per cycle of manual cross-system assembly and threshold verification.",
      "reads": "Prep-room sieve logs, sample sequence order, barren-quartz flush assays.",
      "does": "Flags bowls/crushers failing grind spec or showing carryover after high-grade concentrate/ore runs.",
      "returns": "Sample-Prep Integrity Audit.",
      "stopsAt": "Certifying prep-room hygiene without physical checks.",
      "failureModes": "If barren quartz flush exceeds 3x detection limit, flags [SAMPLE CARRYOVER DETECTED — RE-CLEAN PULVERISER BOWLS].",
      "agentId": "OG-P67-A03"
    },
    {
      "n": 4,
      "name": "Commercial Umpire-Lab Split & Bias Reconciler",
      "oneLine": "Compares mine-site shipment assays against buyer and umpire-lab results to quantify systematic bias and settlement exposure.",
      "frictionSolved": "Eliminates 1.25 hours per cycle of manual cross-system assembly and threshold verification.",
      "reads": "Mine CoAs, buyer assays, umpire results, contract splitting limits.",
      "does": "Calculates paired t-tests and rupee exposure of persistent moisture/grade bias across shipments.",
      "returns": "Commercial Assay Bias & Umpire Reconciliation Brief.",
      "stopsAt": "Settling commercial invoices or waiving splitting limits.",
      "failureModes": "If site vs buyer assays diverge beyond contract splitting limit on 2+ consecutive lots, flags [SYSTEMATIC SETTLEMENT BIAS — AUDIT SAMPLER & METHOD].",
      "agentId": "OG-P67-A04"
    },
    {
      "n": 5,
      "name": "Lab Consumables, Flux & CRM Stock Forecaster",
      "oneLine": "Forecasts lead-free flux, acid, cupel, argon, and CRM consumption from 90-day exploration and production drilling plans.",
      "frictionSolved": "Eliminates 1.05 hours per cycle of manual cross-system assembly and threshold verification.",
      "reads": "SAP MM stock levels, drilling meterage forecast, historical consumption per 1,000 samples.",
      "does": "Triggers early reorder alerts accounting for hazardous-chemical import lead times.",
      "returns": "Lab Consumables & Reagent Stock Forecast.",
      "stopsAt": "Issuing binding purchase orders automatically.",
      "failureModes": "If critical CRM or high-purity argon drops below 21 days cover, flags [LAB STOPPAGE RISK — EXPEDITE REORDER].",
      "agentId": "OG-P67-A05"
    },
    {
      "n": 6,
      "name": "ISO 17025 / NABL Accreditation Evidence Compiler",
      "oneLine": "Assembles measurement uncertainty budgets, calibration traceability chains, and proficiency Z-score histories for NABL/ISO audits.",
      "frictionSolved": "Eliminates 1.65 hours per cycle of manual cross-system assembly and threshold verification.",
      "reads": "Calibration certificates, CRM stats, proficiency reports, training records.",
      "does": "Checks clause-by-clause ISO 17025 readiness and flags expiring balance/pipette certificates.",
      "returns": "ISO 17025 / NABL Audit Readiness Dossier.",
      "stopsAt": "Signing accreditation declarations.",
      "failureModes": "If any critical analytical balance or pipette calibration expires within 15 days, flags [ACCREDITATION NON-CONFORMANCE RISK].",
      "agentId": "OG-P67-A06"
    }
  ],
  "valueModel": {
    "rule": "Quantify the unit. Never multiply into enterprise rupee totals. The operator provides their own site/asset multiplier.",
    "rows": [
      {
        "agent": "Real-Time Instrument Drift & CRM Control Sieve",
        "unit": "1 Operational Cycle",
        "beforeHours": 1.75,
        "afterHours": 0.3,
        "savedHours": 1.45,
        "frictionRemoved": "Cross-silo assembly & verification drag"
      },
      {
        "agent": "Priority Sample-Queue & Turnaround SLA Optimiser",
        "unit": "1 Operational Cycle",
        "beforeHours": 1.5,
        "afterHours": 0.25,
        "savedHours": 1.25,
        "frictionRemoved": "Cross-silo assembly & verification drag"
      },
      {
        "agent": "Sample-Prep Sieve & Carryover Contamination Sieve",
        "unit": "1 Operational Cycle",
        "beforeHours": 1.25,
        "afterHours": 0.2,
        "savedHours": 1.05,
        "frictionRemoved": "Cross-silo assembly & verification drag"
      },
      {
        "agent": "Commercial Umpire-Lab Split & Bias Reconciler",
        "unit": "1 Operational Cycle",
        "beforeHours": 1.5,
        "afterHours": 0.25,
        "savedHours": 1.25,
        "frictionRemoved": "Cross-silo assembly & verification drag"
      },
      {
        "agent": "Lab Consumables, Flux & CRM Stock Forecaster",
        "unit": "1 Operational Cycle",
        "beforeHours": 1.25,
        "afterHours": 0.2,
        "savedHours": 1.05,
        "frictionRemoved": "Cross-silo assembly & verification drag"
      },
      {
        "agent": "ISO 17025 / NABL Accreditation Evidence Compiler",
        "unit": "1 Operational Cycle",
        "beforeHours": 1.75,
        "afterHours": 0.1,
        "savedHours": 1.65,
        "frictionRemoved": "Cross-silo assembly & verification drag"
      }
    ],
    "total": {
      "unit": "Standard Operational Cycle",
      "beforeHours": 9.0,
      "afterHours": 1.3,
      "savedHours": 7.7,
      "frictionRemoved": "Eliminates cross-silo assembly, reconciliation, and compliance drag",
      "label": "Total Operational Cycle Impact"
    }
  },
  "citations": [
    {
      "key": "[ISO-17025]",
      "citation": "ISO/IEC, ISO/IEC 17025 General Requirements for Testing & Calibration Laboratories",
      "locator": "iso.org",
      "type": "Accreditation Standard",
      "supports": "Method validation, measurement uncertainty, and audit traceability"
    },
    {
      "key": "[NABL-India]",
      "citation": "NABL, National Accreditation Board for Testing & Calibration Laboratories Criteria",
      "locator": "nabl-india.org",
      "type": "National Standard",
      "supports": "Indian laboratory accreditation and proficiency testing"
    },
    {
      "key": "[Gy-TOS]",
      "citation": "Pierre Gy, Theory of Sampling — Crushing, Splitting & Pulverising Error",
      "locator": "icmm.com",
      "type": "Scientific Standard",
      "supports": "Sample preparation variance and sieve-check discipline"
    },
    {
      "key": "[ASTM-E1601]",
      "citation": "ASTM, Statistical Evaluation of Analytical Methods & Inter-Lab Proficiency",
      "locator": "astm.org",
      "type": "Technical Standard",
      "supports": "CRM bias, repeatability, and umpire assay reconciliation"
    }
  ],
  "negativeSearch": {
    "searched": "Vendor technical specifications for LIMS (Thermo SampleManager / LabWare) / ICP-XRF Instruments and AusIMM / SME / ICMM mining automation literature for \"autonomous cross-silo deterministic reconciliation bridging geology, planning, fleet/plant telemetry, and statutory compliance without manual spreadsheet assembly\".",
    "result": "Negative Search, 2026-12. Incumbent mining monoliths excel within their native domain (modelling, scheduling, fleet routing, or plant PID control), but none autonomously reconcile cross-silo handoff variances with explicit human-approval gates and immutable audit trails."
  },
  "line": "\"A 0.3% undetected XRF bias in the assay lab doesn't stay in the lab—it quietly distorts every pit dig-line, mill recovery balance, and export invoice.\"",
  "openQuestions": [
    "Where is the widest silent handoff gap today between LIMS (Thermo SampleManager / LabWare) / ICP-XRF Instruments and adjacent operational or statutory systems?",
    "Which single recurring variance costs the most unrecovered metal, unplanned downtime, or statutory risk across your sites?"
  ]
};
