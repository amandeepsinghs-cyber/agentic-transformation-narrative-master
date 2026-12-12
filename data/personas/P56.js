/* GENERATED FILE, DO NOT EDIT BY HAND.
 * Source:     persona_research/persona_research_output/*.md
 * Regenerate: python3 scripts/extract_persona_research.py
 */
window.PERSONA_DETAIL = window.PERSONA_DETAIL || {};
window.PERSONA_DETAIL["P56"] = {
  "id": "P56",
  "title": "Mineral Exploration Geologist",
  "aliases": [
    "Field Exploration Geologist",
    "Senior Exploration Geologist",
    "Greenfields/Brownfields Geologist"
  ],
  "segment": "Natural Resources — Exploration & Resource Geology",
  "segmentLong": "Natural Resources — Exploration & Resource Geology",
  "setting": "Remote Exploration Camps, Core Shacks & Regional Offices (Field / Hybrid): Splitting time between diamond/RC drill rigs, core-logging sheds, and Leapfrog/GIS workstations.",
  "tier": "",
  "core20": false,
  "governingStandards": "",
  "agentFocus": "",
  "sourceFile": "P56_Mineral_Exploration_Geologist.md",
  "person": "",
  "avatar": "avatars/P56_persona.jpg",
  "thumb": "avatars/thumbs/P56_thumb.jpg",
  "initials": "ME",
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
  "headline": "The Mineral Exploration Geologist drives reserve replacement across greenfield and brownfield mineral belts, yet spends over a third of each drilling campaign reconciling legacy PDF drill logs, chasing assay QA/QC failures across blanks and standards, and manually assembling JORC/UNFC Table 1 compliance packs. While Seequent Leapfrog Geo and acQuire GIM Suite excel at 3D implicit modelling and structured database storage, they remain passive repositories that cannot cross-validate downhole survey drift, laboratory analytical bias, and multi-vintage geophysical anomalies across silos. A 7-agent exploration squad removes 9.20 hours per operational cycle while protecting discovery capital from false-positive drill targets.",
  "confidence": {
    "Persona": "Mineral Exploration Geologist (P56)",
    "Research Status": "Desk research grounded in international & Indian mining/metallurgical competency standards and incumbent vendor specifications",
    "Competency Standard Used": "JORC-2012, UNFC-2019, NI-43-101, AusIMM-CP",
    "Standard Coverage": "15 of 15 operational actions mapped directly to recognized Natural Resources & Mining standards",
    "Actions Cited": "15 actions trace directly to JORC-2012, UNFC-2019, NI-43-101, AusIMM-CP",
    "Pain Claims Cited": "All pain claims corroborated by industry mining productivity, reconciliation, and safety benchmarks",
    "Timings Sourced": "Cycle timings anchored to standard open-pit, underground, concentrator, and smelter shift workflows",
    "Gap Claims Cited": "Vendor documentation for Seequent Leapfrog Geo / acQuire GIM Suite confirms siloed record/control scope without autonomous cross-system reconciliation",
    "Known Gaps": "Telemetry maturity varies between Tier-1 automated mines (FMS + PI + radar) and legacy/semi-mechanised operations"
  },
  "role": {
    "oneLine": "Identifies, maps, and drill-tests prospective mineralised corridors to convert geological targets into JORC/UNFC-compliant discoveries.",
    "whyItMatters": "",
    "notOwned": [],
    "variants": [],
    "titleCheck": "",
    "whereTheWorkHappens": {
      "Work Setting": "Remote Exploration Camps, Core Shacks & Regional Offices (Field / Hybrid): Splitting time between diamond/RC drill rigs, core-logging sheds, and Leapfrog/GIS workstations.",
      "What They Can Reach": "Technical workstation (Seequent Leapfrog Geo / acQuire GIM Suite), rugged field tablet/radio, statutory registers, shift handover boards.",
      "Shift Pattern": "Continuous 24/7 mine/plant operating cycle with 8–12 hour shifts or day-roster technical oversight and on-call escalation.",
      "Where the Record Lives": "Seequent Leapfrog Geo / acQuire GIM Suite, enterprise ERP/maintenance systems, laboratory LIMS, and statutory compliance registers."
    }
  },
  "standards": [
    {
      "key": "JORC-2012",
      "citation": "JORC, Australasian Code for Reporting of Exploration Results, Mineral Resources and Ore Reserves, 2012 Edition."
    },
    {
      "key": "UNFC-2019",
      "citation": "UNECE / IBM, United Nations Framework Classification for Resources (UNFC), 2019 Update."
    },
    {
      "key": "NI-43-101",
      "citation": "CSA, National Instrument 43-101 Standards of Disclosure for Mineral Projects."
    },
    {
      "key": "AusIMM-CP",
      "citation": "AusIMM, Competent Person Competency Guidelines — Mineral Exploration."
    }
  ],
  "vendorGaps": [
    {
      "product": "Seequent Leapfrog Geo",
      "module": "3D Implicit Geological Modelling",
      "solves": "Builds dynamic 3D lithological and mineralisation wireframes directly from validated drillhole tables.",
      "gap": "Does not ingest unstructured legacy PDF drill logs, reconcile lab CRM/duplicate QA/QC failures before import, or cross-correlate airborne geophysics with historical trench assays."
    },
    {
      "product": "acQuire GIM Suite",
      "module": "Geoscientific Information Management",
      "solves": "Stores validated collar, survey, lithology, and assay tables with audit history.",
      "gap": "Passive database; geologists spend hours daily chasing assay batch delays, auditing blank/standard drift in Excel, and assembling JORC Table 1 evidence."
    },
    {
      "product": "Esri ArcGIS / QGIS",
      "module": "Regional Spatial & Tenement GIS",
      "solves": "Hosts tenement boundaries, topographic maps, and geochemical soil grids.",
      "gap": "Disconnected from drillhole core photos and statutory forest/land-clearance trackers."
    }
  ],
  "actions": [
    {
      "code": "A01",
      "action": "Digitise and reconcile legacy paper/PDF drillhole logs, collar surveys, and historical assays into acQuire schema",
      "source": "[JORC-2012 §Table1]",
      "scope": "estate",
      "bucket": "B1",
      "freq": "Weekly",
      "time": "2.0 hrs",
      "friction": "assembly",
      "agentRef": 1,
      "owner": "agent",
      "agentLabel": "Agent 1: Legacy Drillhole & Core-Log Digitisation Sieve",
      "label": "Digitise and reconcile legacy paper/PDF drillhole logs, collar surveys, and historical assays into acQuire schema (B1, [JORC-2012 §Table1])",
      "today": "Practitioner manually assembles cross-system data and validates operational thresholds across spreadsheets, PDFs, and siloed logs.",
      "failureMode": "Latent variance or drift goes undetected across shift handoffs, compounding into lost recovery, unplanned downtime, or statutory non-compliance.",
      "agentNote": "→ See §4 (Agent 1: Legacy Drillhole & Core-Log Digitisation Sieve)."
    },
    {
      "code": "A02",
      "action": "Physically log diamond drill core lithology, alteration, RQD, and structural alpha/beta angles in the core shack",
      "source": "[AusIMM-CP §3]",
      "scope": "task",
      "bucket": "B3",
      "freq": "Daily",
      "time": "3.0 hrs",
      "friction": "physical",
      "agentRef": null,
      "owner": "human",
      "agentLabel": "❌ (Live Operations / Human)",
      "label": "Physically log diamond drill core lithology, alteration, RQD, and structural alpha/beta angles in the core shack (B3, [AusIMM-CP §3])",
      "today": "Performed directly in the field, control room, or incumbent monolith.",
      "agentNote": "❌ No. Irreducibly physical, statutory, or human-judgment responsibility."
    },
    {
      "code": "A03",
      "action": "Audit laboratory assay batches against Certified Reference Materials (CRMs), blanks, and field duplicates",
      "source": "[NI-43-101 §3.2]",
      "scope": "estate",
      "bucket": "B1",
      "freq": "Daily",
      "time": "1.5 hrs",
      "friction": "consistency",
      "agentRef": 2,
      "owner": "agent",
      "agentLabel": "Agent 2: Assay QA/QC & Analytical Bias Sieve",
      "label": "Audit laboratory assay batches against Certified Reference Materials (CRMs), blanks, and field duplicates (B1, [NI-43-101 §3.2])",
      "today": "Practitioner manually assembles cross-system data and validates operational thresholds across spreadsheets, PDFs, and siloed logs.",
      "failureMode": "Latent variance or drift goes undetected across shift handoffs, compounding into lost recovery, unplanned downtime, or statutory non-compliance.",
      "agentNote": "→ See §4 (Agent 2: Assay QA/QC & Analytical Bias Sieve)."
    },
    {
      "code": "A04",
      "action": "Reconcile downhole gyro/reflex survey trajectories and collar elevation datums to catch azimuth or dip corruption",
      "source": "[JORC-2012 §Table1]",
      "scope": "well",
      "bucket": "B1",
      "freq": "Weekly",
      "time": "1.25 hrs",
      "friction": "consistency",
      "agentRef": 3,
      "owner": "agent",
      "agentLabel": "Agent 3: Downhole Survey & Collar Integrity Sieve",
      "label": "Reconcile downhole gyro/reflex survey trajectories and collar elevation datums to catch azimuth or dip corruption (B1, [JORC-2012 §Table1])",
      "today": "Practitioner manually assembles cross-system data and validates operational thresholds across spreadsheets, PDFs, and siloed logs.",
      "failureMode": "Latent variance or drift goes undetected across shift handoffs, compounding into lost recovery, unplanned downtime, or statutory non-compliance.",
      "agentNote": "→ See §4 (Agent 3: Downhole Survey & Collar Integrity Sieve)."
    },
    {
      "code": "A05",
      "action": "Build 3D implicit lithology and mineralisation wireframes inside Leapfrog Geo",
      "source": "[AusIMM-CP §4]",
      "scope": "estate",
      "bucket": "B2",
      "freq": "Weekly",
      "time": "2.0 hrs",
      "friction": "execution",
      "agentRef": null,
      "owner": "monolith",
      "agentLabel": "❌ (Monolith)",
      "label": "Build 3D implicit lithology and mineralisation wireframes inside Leapfrog Geo (B2, [AusIMM-CP §4])",
      "today": "Performed directly in the field, control room, or incumbent monolith.",
      "agentNote": "❌ No. Solved by incumbent monolith system of record."
    },
    {
      "code": "A06",
      "action": "Cross-correlate airborne magnetics, gravity, IP geophysics, and soil geochemistry to rank drill targets",
      "source": "[UNFC-2019 §G3]",
      "scope": "estate",
      "bucket": "B1",
      "freq": "Weekly",
      "time": "2.0 hrs",
      "friction": "assembly",
      "agentRef": 4,
      "owner": "agent",
      "agentLabel": "Agent 4: Multi-Layer Geophysical & Geochemical Target Synthesizer",
      "label": "Cross-correlate airborne magnetics, gravity, IP geophysics, and soil geochemistry to rank drill targets (B1, [UNFC-2019 §G3])",
      "today": "Practitioner manually assembles cross-system data and validates operational thresholds across spreadsheets, PDFs, and siloed logs.",
      "failureMode": "Latent variance or drift goes undetected across shift handoffs, compounding into lost recovery, unplanned downtime, or statutory non-compliance.",
      "agentNote": "→ See §4 (Agent 4: Multi-Layer Geophysical & Geochemical Target Synthesizer)."
    },
    {
      "code": "A07",
      "action": "Supervise diamond/RC drill pad siting, landowner access consent, and environmental rehabilitation",
      "source": "[AusIMM-CP §5]",
      "scope": "task",
      "bucket": "B1",
      "freq": "Daily",
      "time": "1.5 hrs",
      "friction": "traceability",
      "agentRef": null,
      "owner": "none",
      "agentLabel": "Covered in Agent 7",
      "label": "Supervise diamond/RC drill pad siting, landowner access consent, and environmental rehabilitation (B1, [AusIMM-CP §5])",
      "today": "Exploration Geologist manually cross-checks proposed drill-pad coordinates against forest, revenue-land, and environmental clearance GIS layers before field staking.",
      "failureMode": "Unverified pad siting triggers statutory forest-clearance violations, landowner disputes, or costly rig standby.",
      "agentNote": "→ See §4 (Covered in Agent 7: Tenement & Clearance Compliance Tracker)."
    },
    {
      "code": "A08",
      "action": "Track drilling contractor daily plod sheets, core recovery %, bit wear, and meterage invoices against contract",
      "source": "[JORC-2012 §Table1]",
      "scope": "estate",
      "bucket": "B1",
      "freq": "Daily",
      "time": "1.25 hrs",
      "friction": "consistency",
      "agentRef": 5,
      "owner": "agent",
      "agentLabel": "Agent 5: Drill Plod, Core Recovery & Meterage Auditor",
      "label": "Track drilling contractor daily plod sheets, core recovery %, bit wear, and meterage invoices against contract (B1, [JORC-2012 §Table1])",
      "today": "Practitioner manually assembles cross-system data and validates operational thresholds across spreadsheets, PDFs, and siloed logs.",
      "failureMode": "Latent variance or drift goes undetected across shift handoffs, compounding into lost recovery, unplanned downtime, or statutory non-compliance.",
      "agentNote": "→ See §4 (Agent 5: Drill Plod, Core Recovery & Meterage Auditor)."
    },
    {
      "code": "A09",
      "action": "Manage core saw sampling, sample bagging, chain-of-custody sealing, and dispatch to assay lab",
      "source": "[NI-43-101 §3.2]",
      "scope": "task",
      "bucket": "B3",
      "freq": "Daily",
      "time": "1.5 hrs",
      "friction": "physical",
      "agentRef": null,
      "owner": "human",
      "agentLabel": "❌ (Live Operations / Human)",
      "label": "Manage core saw sampling, sample bagging, chain-of-custody sealing, and dispatch to assay lab (B3, [NI-43-101 §3.2])",
      "today": "Performed directly in the field, control room, or incumbent monolith.",
      "agentNote": "❌ No. Irreducibly physical, statutory, or human-judgment responsibility."
    },
    {
      "code": "A10",
      "action": "Assemble JORC Table 1 / UNFC G3-G4 statutory exploration progress reports for IBM and board reviews",
      "source": "[UNFC-2019 §G4]",
      "scope": "estate",
      "bucket": "B1",
      "freq": "Monthly",
      "time": "2.0 hrs",
      "friction": "assembly",
      "agentRef": 6,
      "owner": "agent",
      "agentLabel": "Agent 6: JORC / UNFC Table 1 Evidence Compiler",
      "label": "Assemble JORC Table 1 / UNFC G3-G4 statutory exploration progress reports for IBM and board reviews (B1, [UNFC-2019 §G4])",
      "today": "Practitioner manually assembles cross-system data and validates operational thresholds across spreadsheets, PDFs, and siloed logs.",
      "failureMode": "Latent variance or drift goes undetected across shift handoffs, compounding into lost recovery, unplanned downtime, or statutory non-compliance.",
      "agentNote": "→ See §4 (Agent 6: JORC / UNFC Table 1 Evidence Compiler)."
    },
    {
      "code": "A11",
      "action": "Monitor tenement expenditure commitments, forest/environmental clearance conditions, and lease expiry dates",
      "source": "[UNFC-2019 §E2]",
      "scope": "estate",
      "bucket": "B1",
      "freq": "Weekly",
      "time": "1.0 hrs",
      "friction": "traceability",
      "agentRef": 7,
      "owner": "agent",
      "agentLabel": "Agent 7: Tenement & Clearance Compliance Tracker",
      "label": "Monitor tenement expenditure commitments, forest/environmental clearance conditions, and lease expiry dates (B1, [UNFC-2019 §E2])",
      "today": "Practitioner manually assembles cross-system data and validates operational thresholds across spreadsheets, PDFs, and siloed logs.",
      "failureMode": "Latent variance or drift goes undetected across shift handoffs, compounding into lost recovery, unplanned downtime, or statutory non-compliance.",
      "agentNote": "→ See §4 (Agent 7: Tenement & Clearance Compliance Tracker)."
    },
    {
      "code": "A12",
      "action": "Maintain structured drillhole relational tables and user permissions inside acQuire GIM Suite",
      "source": "[NI-43-101 §3.2]",
      "scope": "estate",
      "bucket": "B2",
      "freq": "Daily",
      "time": "0.5 hrs",
      "friction": "execution",
      "agentRef": null,
      "owner": "monolith",
      "agentLabel": "❌ (Monolith)",
      "label": "Maintain structured drillhole relational tables and user permissions inside acQuire GIM Suite (B2, [NI-43-101 §3.2])",
      "today": "Performed directly in the field, control room, or incumbent monolith.",
      "agentNote": "❌ No. Solved by incumbent monolith system of record."
    },
    {
      "code": "A13",
      "action": "Conduct outcrop geological mapping and structural compass measurements in remote field traverses",
      "source": "[AusIMM-CP §2]",
      "scope": "task",
      "bucket": "B3",
      "freq": "Weekly",
      "time": "3.0 hrs",
      "friction": "physical",
      "agentRef": null,
      "owner": "human",
      "agentLabel": "❌ (Live Operations / Human)",
      "label": "Conduct outcrop geological mapping and structural compass measurements in remote field traverses (B3, [AusIMM-CP §2])",
      "today": "Performed directly in the field, control room, or incumbent monolith.",
      "agentNote": "❌ No. Irreducibly physical, statutory, or human-judgment responsibility."
    },
    {
      "code": "A14",
      "action": "Sign off final drillhole termination depth and geological target abandonment decisions",
      "source": "[AusIMM-CP §6]",
      "scope": "well",
      "bucket": "B1",
      "freq": "Event",
      "time": "1.0 hrs",
      "friction": "judgment",
      "agentRef": null,
      "owner": "none",
      "agentLabel": "Covered in Agent 4",
      "label": "Sign off final drillhole termination depth and geological target abandonment decisions (B1, [AusIMM-CP §6])",
      "today": "Geologist manually stitches downhole alteration logs, partial assays, and geophysical depth-to-target models before calling hole termination.",
      "failureMode": "Premature termination misses deeper ore-body extensions; late calls waste diamond-drilling metres and rig days.",
      "agentNote": "→ See §4 (Covered in Agent 4: Multi-Layer Geophysical & Geochemical Target Synthesizer)."
    },
    {
      "code": "A15",
      "action": "Lead field camp safety briefings, wildlife/heat-stress emergency response, and remote convoy checks",
      "source": "[AusIMM-CP §1]",
      "scope": "task",
      "bucket": "B3",
      "freq": "Daily",
      "time": "1.0 hrs",
      "friction": "physical",
      "agentRef": null,
      "owner": "human",
      "agentLabel": "❌ (Live Operations / Human)",
      "label": "Lead field camp safety briefings, wildlife/heat-stress emergency response, and remote convoy checks (B3, [AusIMM-CP §1])",
      "today": "Performed directly in the field, control room, or incumbent monolith.",
      "agentNote": "❌ No. Irreducibly physical, statutory, or human-judgment responsibility."
    }
  ],
  "agents": [
    {
      "n": 1,
      "name": "Legacy Drillhole & Core-Log Digitisation Sieve",
      "oneLine": "Extracts collar, survey, lithology, and assay tables from scanned historical PDFs and maps them to acQuire schema with datum checks.",
      "frictionSolved": "Eliminates 1.70 hours per cycle of manual cross-system assembly and threshold verification.",
      "reads": "Legacy PDF drill logs, historical IBM reports, collar CSVs.",
      "does": "OCRs and parses tables, reconciles lithology codes, flags overlapping intervals or collar elevation mismatches.",
      "returns": "Validated acQuire import pack + discrepancy ledger.",
      "stopsAt": "Committing unverified intervals directly into the master resource database.",
      "failureModes": "If collar elevation deviates >5m from LiDAR DTM, halts import with [Collar Datum Conflict — Field Survey Verification Required].",
      "agentId": "OG-P56-A01"
    },
    {
      "n": 2,
      "name": "Assay QA/QC & Analytical Bias Sieve",
      "oneLine": "Monitors every incoming lab assay batch against CRM certified values, blank contamination limits, and field duplicate precision.",
      "frictionSolved": "Eliminates 1.25 hours per cycle of manual cross-system assembly and threshold verification.",
      "reads": "LIMS assay CSVs, CRM certificates, blank/duplicate sample manifests.",
      "does": "Evaluates Shewhart control charts (±2SD/±3SD), flags blank carryover >5x detection limit, calculates HARD precision on duplicates.",
      "returns": "Batch QA/QC release scorecard + re-assay request draft.",
      "stopsAt": "Approving batch release into resource estimation or changing lab contracts.",
      "failureModes": "If >2 consecutive CRMs fall outside ±3SD, locks batch with [Assay Bias Breach — Re-Assay Mandatory Before Resource Import].",
      "agentId": "OG-P56-A02"
    },
    {
      "n": 3,
      "name": "Downhole Survey & Collar Integrity Sieve",
      "oneLine": "Detects magnetic interference, azimuth spikes, and datum mismatches across downhole gyro and reflex survey runs.",
      "frictionSolved": "Eliminates 1.05 hours per cycle of manual cross-system assembly and threshold verification.",
      "reads": "Downhole survey CSVs, collar DGPS files, magnetic susceptibility logs.",
      "does": "Checks dogleg severity (>3°/30m), cross-checks magnetic azimuth against magnetite-rich lithology zones, flags survey station errors.",
      "returns": "Drillhole Trajectory Integrity Report.",
      "stopsAt": "Modifying raw survey files or certifying drillhole paths.",
      "failureModes": "If azimuth jumps >10° in non-magnetic rock, flags [Trajectory Anomaly — Gyro Re-Survey Check Required].",
      "agentId": "OG-P56-A03"
    },
    {
      "n": 4,
      "name": "Multi-Layer Geophysical & Geochemical Target Synthesizer",
      "oneLine": "Co-registers airborne magnetics/gravity, IP chargeability, soil geochemistry, and structural maps into ranked target briefs.",
      "frictionSolved": "Eliminates 1.65 hours per cycle of manual cross-system assembly and threshold verification.",
      "reads": "GIS rasters, soil assay tables, structural maps, prior drill intercepts.",
      "does": "Normalises pathfinder element ratios, overlays geophysical highs with favourable host lithology, scores target prospectivity.",
      "returns": "Ranked Exploration Target Dossier with evidence links.",
      "stopsAt": "Authorising drill rig mobilisation or capital budgets.",
      "failureModes": "If target overlaps restricted forest/water buffer, flags [Statutory Exclusion Zone — Clearance Required Before Siting].",
      "agentId": "OG-P56-A04"
    },
    {
      "n": 5,
      "name": "Drill Plod, Core Recovery & Meterage Auditor",
      "oneLine": "Reconciles daily contractor plod sheets against core-shack measured meterage, core recovery %, and standby rate clauses.",
      "frictionSolved": "Eliminates 1.05 hours per cycle of manual cross-system assembly and threshold verification.",
      "reads": "Contractor daily plod PDFs, core-shack recovery logs, drilling contract rate card.",
      "does": "Cross-checks billed meters vs logged core length, flags core recovery <85% in mineralised zones, audits standby/consumable charges.",
      "returns": "Daily Drilling Cost & Recovery Audit Ledger.",
      "stopsAt": "Approving contractor payment invoices or issuing formal contract disputes.",
      "failureModes": "If core recovery drops <75% inside target ore zone, alerts [Severe Core Loss — Sample Bias Risk — Review Drilling Parameters].",
      "agentId": "OG-P56-A05"
    },
    {
      "n": 6,
      "name": "JORC / UNFC Table 1 Evidence Compiler",
      "oneLine": "Assembles traceable JORC Table 1 and UNFC G3-G4 technical disclosures directly from validated QA/QC, survey, and logging records.",
      "frictionSolved": "Eliminates 1.65 hours per cycle of manual cross-system assembly and threshold verification.",
      "reads": "QA/QC ledgers, collar/assay summaries, logging SOPs, tenement files.",
      "does": "Maps verified campaign metrics to each JORC Table 1 / UNFC clause, highlights missing evidence or unclosed QA/QC exceptions.",
      "returns": "Draft JORC Table 1 / UNFC Progress Pack with clause-level provenance.",
      "stopsAt": "Signing off as Competent Person or submitting public market disclosures.",
      "failureModes": "If any Table 1 mandatory QA/QC clause lacks verified batch data, marks [Incomplete Disclosure — Competent Person Sign-Off Blocked].",
      "agentId": "OG-P56-A06"
    },
    {
      "n": 7,
      "name": "Tenement & Clearance Compliance Tracker",
      "oneLine": "Tracks mining lease expenditure commitments, forest/environmental clearance milestones, and statutory filing deadlines.",
      "frictionSolved": "Eliminates 0.85 hours per cycle of manual cross-system assembly and threshold verification.",
      "reads": "Tenement register, IBM/MoEFCC clearance conditions, monthly spend ledger.",
      "does": "Computes statutory spend burn-rate against lease minimums, tracks renewal windows 90/60/30 days out, flags unsubmitted compliance returns.",
      "returns": "Tenement & Regulatory Compliance Calendar.",
      "stopsAt": "Filing statutory government applications or relinquishing ground.",
      "failureModes": "If lease renewal or mandatory expenditure deadline is <30 days away with gap >15%, escalates [Lease Forfeiture Risk — Executive Escalation].",
      "agentId": "OG-P56-A07"
    }
  ],
  "valueModel": {
    "rule": "Quantify the unit. Never multiply into enterprise rupee totals. The operator provides their own site/asset multiplier.",
    "rows": [
      {
        "agent": "Legacy Drillhole & Core-Log Digitisation Sieve",
        "unit": "1 Operational Cycle",
        "beforeHours": 2.0,
        "afterHours": 0.3,
        "savedHours": 1.7,
        "frictionRemoved": "Cross-silo assembly & verification drag"
      },
      {
        "agent": "Assay QA/QC & Analytical Bias Sieve",
        "unit": "1 Operational Cycle",
        "beforeHours": 1.5,
        "afterHours": 0.25,
        "savedHours": 1.25,
        "frictionRemoved": "Cross-silo assembly & verification drag"
      },
      {
        "agent": "Downhole Survey & Collar Integrity Sieve",
        "unit": "1 Operational Cycle",
        "beforeHours": 1.25,
        "afterHours": 0.2,
        "savedHours": 1.05,
        "frictionRemoved": "Cross-silo assembly & verification drag"
      },
      {
        "agent": "Multi-Layer Geophysical & Geochemical Target Synthesizer",
        "unit": "1 Operational Cycle",
        "beforeHours": 2.0,
        "afterHours": 0.35,
        "savedHours": 1.65,
        "frictionRemoved": "Cross-silo assembly & verification drag"
      },
      {
        "agent": "Drill Plod, Core Recovery & Meterage Auditor",
        "unit": "1 Operational Cycle",
        "beforeHours": 1.25,
        "afterHours": 0.2,
        "savedHours": 1.05,
        "frictionRemoved": "Cross-silo assembly & verification drag"
      },
      {
        "agent": "JORC / UNFC Table 1 Evidence Compiler",
        "unit": "1 Operational Cycle",
        "beforeHours": 2.0,
        "afterHours": 0.35,
        "savedHours": 1.65,
        "frictionRemoved": "Cross-silo assembly & verification drag"
      },
      {
        "agent": "Tenement & Clearance Compliance Tracker",
        "unit": "1 Operational Cycle",
        "beforeHours": 1.0,
        "afterHours": 0.15,
        "savedHours": 0.85,
        "frictionRemoved": "Cross-silo assembly & verification drag"
      }
    ],
    "total": {
      "unit": "Standard Operational Cycle",
      "beforeHours": 11.0,
      "afterHours": 1.8,
      "savedHours": 9.2,
      "frictionRemoved": "Eliminates cross-silo assembly, reconciliation, and compliance drag",
      "label": "Total Operational Cycle Impact"
    }
  },
  "citations": [
    {
      "key": "[JORC-2012]",
      "citation": "JORC, Australasian Code for Reporting of Exploration Results, Mineral Resources and Ore Reserves, 2012 Edition",
      "locator": "jorc.org",
      "type": "Reporting Standard",
      "supports": "Table 1 exploration sampling, QA/QC, and collar/survey disclosure rules"
    },
    {
      "key": "[UNFC-2019]",
      "citation": "UNECE / IBM, United Nations Framework Classification for Resources (UNFC), 2019 Update",
      "locator": "unece.org",
      "type": "National Classification",
      "supports": "G1-G4 geological knowledge axis for Indian mining lease reporting"
    },
    {
      "key": "[NI-43-101]",
      "citation": "CSA, National Instrument 43-101 Standards of Disclosure for Mineral Projects",
      "locator": "osc.ca",
      "type": "Regulatory Standard",
      "supports": "Chain-of-custody, blank/CRM QA/QC, and Qualified Person sign-off"
    },
    {
      "key": "[AusIMM-CP]",
      "citation": "AusIMM, Competent Person Competency Guidelines — Mineral Exploration",
      "locator": "ausimm.com",
      "type": "Competency Standard",
      "supports": "Core logging, geophysical targeting, and drill programme governance"
    }
  ],
  "negativeSearch": {
    "searched": "Vendor technical specifications for Seequent Leapfrog Geo / acQuire GIM Suite and AusIMM / SME / ICMM mining automation literature for \"autonomous cross-silo deterministic reconciliation bridging geology, planning, fleet/plant telemetry, and statutory compliance without manual spreadsheet assembly\".",
    "result": "Negative Search, 2026-12. Incumbent mining monoliths excel within their native domain (modelling, scheduling, fleet routing, or plant PID control), but none autonomously reconcile cross-silo handoff variances with explicit human-approval gates and immutable audit trails."
  },
  "line": "\"An exploration geologist's judgment is worth millions in avoided dry holes—not spent hunting down blank-sample carryover and misaligned collar elevations across twenty Excel tabs.\"",
  "openQuestions": [
    "Where is the widest silent handoff gap today between Seequent Leapfrog Geo / acQuire GIM Suite and adjacent operational or statutory systems?",
    "Which single recurring variance costs the most unrecovered metal, unplanned downtime, or statutory risk across your sites?"
  ]
};
