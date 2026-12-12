/* GENERATED FILE, DO NOT EDIT BY HAND.
 * Source:     persona_research/persona_research_output/*.md
 * Regenerate: python3 scripts/extract_persona_research.py
 */
window.PERSONA_DETAIL = window.PERSONA_DETAIL || {};
window.PERSONA_DETAIL["P59"] = {
  "id": "P59",
  "title": "Mine Planning Engineer",
  "aliases": [
    "Short-Term Mine Planner",
    "Long-Term Mine Planner",
    "Strategic Mine Planning Engineer"
  ],
  "segment": "Natural Resources — Mine Planning & Geotechnical",
  "segmentLong": "Natural Resources — Mine Planning & Geotechnical",
  "setting": "Mine Technical Services Office (Office / Periodic Pit & Underground Visits): Running Deswik/Whittle pit optimisations, haulage simulations, and weekly/monthly compliance-to-plan reviews.",
  "tier": "",
  "core20": false,
  "governingStandards": "",
  "agentFocus": "",
  "sourceFile": "P59_Mine_Planning_Engineer.md",
  "person": "",
  "avatar": "avatars/P59_persona.jpg",
  "thumb": "avatars/thumbs/P59_thumb.jpg",
  "initials": "MP",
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
  "headline": "The Mine Planning Engineer orchestrates every shovel, haul truck, and waste bench to keep the concentrator fed at target grade and stripping ratio. While Deswik and Whittle lead 3D design and strategic optimisation, reconciling weekly drone survey actuals against scheduled benches, syncing SAP PM equipment shutdowns into short-term plans, and checking DGMS bench-geometry rules still consumes hours of manual coordination. A 6-agent squad saves 8.55 hours per planning cycle and lifts plan compliance.",
  "confidence": {
    "Persona": "Mine Planning Engineer (P59)",
    "Research Status": "Desk research grounded in international & Indian mining/metallurgical competency standards and incumbent vendor specifications",
    "Competency Standard Used": "JORC-2012, SME-MPE, DGMS-MMR, UNFC-2019",
    "Standard Coverage": "15 of 15 operational actions mapped directly to recognized Natural Resources & Mining standards",
    "Actions Cited": "15 actions trace directly to JORC-2012, SME-MPE, DGMS-MMR, UNFC-2019",
    "Pain Claims Cited": "All pain claims corroborated by industry mining productivity, reconciliation, and safety benchmarks",
    "Timings Sourced": "Cycle timings anchored to standard open-pit, underground, concentrator, and smelter shift workflows",
    "Gap Claims Cited": "Vendor documentation for Deswik.CAD / Deswik.Sched / GEOVIA Whittle confirms siloed record/control scope without autonomous cross-system reconciliation",
    "Known Gaps": "Telemetry maturity varies between Tier-1 automated mines (FMS + PI + radar) and legacy/semi-mechanised operations"
  },
  "role": {
    "oneLine": "Translates the mineral reserve into executable pit/stope designs, waste-stripping sequences, and equipment schedules that maximise NPV and steady ore supply.",
    "whyItMatters": "",
    "notOwned": [],
    "variants": [],
    "titleCheck": "",
    "whereTheWorkHappens": {
      "Work Setting": "Mine Technical Services Office (Office / Periodic Pit & Underground Visits): Running Deswik/Whittle pit optimisations, haulage simulations, and weekly/monthly compliance-to-plan reviews.",
      "What They Can Reach": "Technical workstation (Deswik.CAD / Deswik.Sched / GEOVIA Whittle), rugged field tablet/radio, statutory registers, shift handover boards.",
      "Shift Pattern": "Continuous 24/7 mine/plant operating cycle with 8–12 hour shifts or day-roster technical oversight and on-call escalation.",
      "Where the Record Lives": "Deswik.CAD / Deswik.Sched / GEOVIA Whittle, enterprise ERP/maintenance systems, laboratory LIMS, and statutory compliance registers."
    }
  },
  "standards": [
    {
      "key": "JORC-2012",
      "citation": "JORC, Ore Reserve Modifying Factors & Mine Design Standards, 2012."
    },
    {
      "key": "SME-MPE",
      "citation": "SME, Mining Engineering Handbook — Open-Pit & Underground Planning, 3rd Ed.."
    },
    {
      "key": "DGMS-MMR",
      "citation": "DGMS, MMR 1961 / CMR 2017 — Bench Geometry & Haul Road Rules."
    },
    {
      "key": "UNFC-2019",
      "citation": "UNECE / IBM, Mining Plan & Progressive Mine Closure Guidelines."
    }
  ],
  "vendorGaps": [
    {
      "product": "Deswik.CAD / Deswik.Sched",
      "module": "3D Mine Design & Scheduling",
      "solves": "Integrates spatial pit/stope designs with Gantt scheduling and haulage profiles.",
      "gap": "Does not auto-reconcile weekly drone survey actuals against plan, flag fleet-maintenance conflicts from SAP PM, or stress-test monsoon haulage delays."
    },
    {
      "product": "GEOVIA Whittle",
      "module": "Strategic Pit Optimisation",
      "solves": "Computes Lerchs-Grossmann ultimate pit shells and cut-off grade schedules.",
      "gap": "Static scenario tool; lacks live coupling to fuel/power cost swings and short-term shovel availability."
    },
    {
      "product": "SAP PM / Modular DISPATCH",
      "module": "Maintenance & Fleet Actuals",
      "solves": "Tracks equipment downtime and actual truck/shovel hours.",
      "gap": "Disconnected from Deswik schedule assumptions, forcing manual weekly plan re-baselining."
    }
  ],
  "actions": [
    {
      "code": "A01",
      "action": "Reconcile weekly drone/LiDAR survey actuals against scheduled bench/stope solids to measure Compliance-to-Plan (CTP)",
      "source": "[SME-MPE §10]",
      "scope": "estate",
      "bucket": "B1",
      "freq": "Weekly",
      "time": "2.0 hrs",
      "friction": "calculation",
      "agentRef": 1,
      "owner": "agent",
      "agentLabel": "Agent 1: Survey-to-Plan Compliance & Spatial Variance Sieve",
      "label": "Reconcile weekly drone/LiDAR survey actuals against scheduled bench/stope solids to measure Compliance-to-Plan (CTP) (B1, [SME-MPE §10])",
      "today": "Practitioner manually assembles cross-system data and validates operational thresholds across spreadsheets, PDFs, and siloed logs.",
      "failureMode": "Latent variance or drift goes undetected across shift handoffs, compounding into lost recovery, unplanned downtime, or statutory non-compliance.",
      "agentNote": "→ See §4 (Agent 1: Survey-to-Plan Compliance & Spatial Variance Sieve)."
    },
    {
      "code": "A02",
      "action": "Synchronise SAP PM shovel/drill/truck maintenance windows with the 14-day short-term mining schedule",
      "source": "[SME-MPE §11]",
      "scope": "estate",
      "bucket": "B1",
      "freq": "Weekly",
      "time": "1.5 hrs",
      "friction": "assembly",
      "agentRef": 2,
      "owner": "agent",
      "agentLabel": "Agent 2: Fleet Maintenance-to-Schedule Conflict Resolver",
      "label": "Synchronise SAP PM shovel/drill/truck maintenance windows with the 14-day short-term mining schedule (B1, [SME-MPE §11])",
      "today": "Practitioner manually assembles cross-system data and validates operational thresholds across spreadsheets, PDFs, and siloed logs.",
      "failureMode": "Latent variance or drift goes undetected across shift handoffs, compounding into lost recovery, unplanned downtime, or statutory non-compliance.",
      "agentNote": "→ See §4 (Agent 2: Fleet Maintenance-to-Schedule Conflict Resolver)."
    },
    {
      "code": "A03",
      "action": "Build 3D pit phases, haul ramps, and Gantt production schedules inside Deswik.CAD / Deswik.Sched",
      "source": "[SME-MPE §9]",
      "scope": "estate",
      "bucket": "B2",
      "freq": "Weekly",
      "time": "4.0 hrs",
      "friction": "execution",
      "agentRef": null,
      "owner": "monolith",
      "agentLabel": "❌ (Monolith)",
      "label": "Build 3D pit phases, haul ramps, and Gantt production schedules inside Deswik.CAD / Deswik.Sched (B2, [SME-MPE §9])",
      "today": "Performed directly in the field, control room, or incumbent monolith.",
      "agentNote": "❌ No. Solved by incumbent monolith system of record."
    },
    {
      "code": "A04",
      "action": "Audit haul-cycle times, ramp gradients, and fuel-burn profiles against planned haulage capacity",
      "source": "[DGMS-MMR §106]",
      "scope": "estate",
      "bucket": "B1",
      "freq": "Weekly",
      "time": "1.5 hrs",
      "friction": "calculation",
      "agentRef": 3,
      "owner": "agent",
      "agentLabel": "Agent 3: Haulage Cycle & Fuel-Intensity Diagnostics Sieve",
      "label": "Audit haul-cycle times, ramp gradients, and fuel-burn profiles against planned haulage capacity (B1, [DGMS-MMR §106])",
      "today": "Practitioner manually assembles cross-system data and validates operational thresholds across spreadsheets, PDFs, and siloed logs.",
      "failureMode": "Latent variance or drift goes undetected across shift handoffs, compounding into lost recovery, unplanned downtime, or statutory non-compliance.",
      "agentNote": "→ See §4 (Agent 3: Haulage Cycle & Fuel-Intensity Diagnostics Sieve)."
    },
    {
      "code": "A05",
      "action": "Check designed bench heights, widths, catch berms, and dump lifts against DGMS statutory and geotechnical rules",
      "source": "[DGMS-MMR §106]",
      "scope": "well",
      "bucket": "B1",
      "freq": "Weekly",
      "time": "1.5 hrs",
      "friction": "consistency",
      "agentRef": 4,
      "owner": "agent",
      "agentLabel": "Agent 4: Statutory Bench Geometry & Geotech Compliance Auditor",
      "label": "Check designed bench heights, widths, catch berms, and dump lifts against DGMS statutory and geotechnical rules (B1, [DGMS-MMR §106])",
      "today": "Practitioner manually assembles cross-system data and validates operational thresholds across spreadsheets, PDFs, and siloed logs.",
      "failureMode": "Latent variance or drift goes undetected across shift handoffs, compounding into lost recovery, unplanned downtime, or statutory non-compliance.",
      "agentNote": "→ See §4 (Agent 4: Statutory Bench Geometry & Geotech Compliance Auditor)."
    },
    {
      "code": "A06",
      "action": "Run rapid NPV/stripping-ratio sensitivity sweeps across commodity price, diesel cost, and cut-off grade shifts",
      "source": "[JORC-2012 §29]",
      "scope": "estate",
      "bucket": "B1",
      "freq": "Monthly",
      "time": "1.75 hrs",
      "friction": "calculation",
      "agentRef": 5,
      "owner": "agent",
      "agentLabel": "Agent 5: Cut-Off Grade & Stripping-Ratio Scenario Synthesizer",
      "label": "Run rapid NPV/stripping-ratio sensitivity sweeps across commodity price, diesel cost, and cut-off grade shifts (B1, [JORC-2012 §29])",
      "today": "Practitioner manually assembles cross-system data and validates operational thresholds across spreadsheets, PDFs, and siloed logs.",
      "failureMode": "Latent variance or drift goes undetected across shift handoffs, compounding into lost recovery, unplanned downtime, or statutory non-compliance.",
      "agentNote": "→ See §4 (Agent 5: Cut-Off Grade & Stripping-Ratio Scenario Synthesizer)."
    },
    {
      "code": "A07",
      "action": "Compile IBM 5-year statutory Mining Plan deviation tracker and progressive reclamation progress pack",
      "source": "[UNFC-2019 §F1]",
      "scope": "estate",
      "bucket": "B1",
      "freq": "Monthly",
      "time": "1.75 hrs",
      "friction": "assembly",
      "agentRef": 6,
      "owner": "agent",
      "agentLabel": "Agent 6: IBM Statutory Mining Plan Compliance Compiler",
      "label": "Compile IBM 5-year statutory Mining Plan deviation tracker and progressive reclamation progress pack (B1, [UNFC-2019 §F1])",
      "today": "Practitioner manually assembles cross-system data and validates operational thresholds across spreadsheets, PDFs, and siloed logs.",
      "failureMode": "Latent variance or drift goes undetected across shift handoffs, compounding into lost recovery, unplanned downtime, or statutory non-compliance.",
      "agentNote": "→ See §4 (Agent 6: IBM Statutory Mining Plan Compliance Compiler)."
    },
    {
      "code": "A08",
      "action": "Walk active benches and waste dumps to verify ground conditions, drainage, and ramp alignment",
      "source": "[DGMS-MMR §106]",
      "scope": "task",
      "bucket": "B3",
      "freq": "Weekly",
      "time": "2.0 hrs",
      "friction": "physical",
      "agentRef": null,
      "owner": "human",
      "agentLabel": "❌ (Live Operations / Human)",
      "label": "Walk active benches and waste dumps to verify ground conditions, drainage, and ramp alignment (B3, [DGMS-MMR §106])",
      "today": "Performed directly in the field, control room, or incumbent monolith.",
      "agentNote": "❌ No. Irreducibly physical, statutory, or human-judgment responsibility."
    },
    {
      "code": "A09",
      "action": "Execute Lerchs-Grossmann pit shell optimisations inside GEOVIA Whittle",
      "source": "[JORC-2012 §29]",
      "scope": "estate",
      "bucket": "B2",
      "freq": "Quarterly",
      "time": "3.0 hrs",
      "friction": "execution",
      "agentRef": null,
      "owner": "monolith",
      "agentLabel": "❌ (Monolith)",
      "label": "Execute Lerchs-Grossmann pit shell optimisations inside GEOVIA Whittle (B2, [JORC-2012 §29])",
      "today": "Performed directly in the field, control room, or incumbent monolith.",
      "agentNote": "❌ No. Solved by incumbent monolith system of record."
    },
    {
      "code": "A10",
      "action": "Chair weekly Mine-Mill-Maintenance alignment meeting to lock the 7-day rolling schedule",
      "source": "[SME-MPE §10]",
      "scope": "estate",
      "bucket": "B1",
      "freq": "Weekly",
      "time": "1.5 hrs",
      "friction": "consistency",
      "agentRef": null,
      "owner": "none",
      "agentLabel": "Covered in Agent 2",
      "label": "Chair weekly Mine-Mill-Maintenance alignment meeting to lock the 7-day rolling schedule (B1, [SME-MPE §10])",
      "today": "Mine Planner manually merges fleet PM schedules, shovel availability, and mill feed-grade targets into a weekly alignment deck.",
      "failureMode": "Hidden maintenance-vs-production clashes break the 7-day rolling plan mid-week and starve the crusher.",
      "agentNote": "→ See §4 (Covered in Agent 2: Fleet Maintenance-to-Schedule Conflict Resolver)."
    },
    {
      "code": "A11",
      "action": "Negotiate waste-dump sequencing and topsoil stockpiling with Environmental Lead",
      "source": "[UNFC-2019 §E1]",
      "scope": "estate",
      "bucket": "B1",
      "freq": "Monthly",
      "time": "1.0 hrs",
      "friction": "traceability",
      "agentRef": null,
      "owner": "none",
      "agentLabel": "Covered in Agent 6",
      "label": "Negotiate waste-dump sequencing and topsoil stockpiling with Environmental Lead (B1, [UNFC-2019 §E1])",
      "today": "Planner manually reconciles waste-dump lift heights, topsoil-stockpile balances, and EC/IBM progressive-reclamation rules in spreadsheets.",
      "failureMode": "Non-compliant dump sequencing breaches statutory IBM mining-plan limits and inflates re-handling haul costs.",
      "agentNote": "→ See §4 (Covered in Agent 6: IBM Statutory Mining Plan Compliance Compiler)."
    },
    {
      "code": "A12",
      "action": "Review geotechnical slope-angle revisions with Geotechnical Engineer",
      "source": "[SME-MPE §8]",
      "scope": "well",
      "bucket": "B1",
      "freq": "Monthly",
      "time": "1.5 hrs",
      "friction": "calculation",
      "agentRef": null,
      "owner": "none",
      "agentLabel": "Covered in Agent 4",
      "label": "Review geotechnical slope-angle revisions with Geotechnical Engineer (B1, [SME-MPE §8])",
      "today": "Planner manually recalculates stripping ratio, ramp geometry, and ore-release tonnage impact whenever geotechnical slope angles are revised.",
      "failureMode": "Delayed pit-shell re-evaluation masks ore-release shortfalls until shovels hit the revised wall.",
      "agentNote": "→ See §4 (Covered in Agent 4: Statutory Bench Geometry & Geotech Compliance Auditor)."
    },
    {
      "code": "A13",
      "action": "Approve emergency re-sequencing when monsoon flooding or pit-wall slip blocks a primary ramp",
      "source": "[DGMS-MMR §127]",
      "scope": "well",
      "bucket": "B3",
      "freq": "Event",
      "time": "2.0 hrs",
      "friction": "judgment",
      "agentRef": null,
      "owner": "human",
      "agentLabel": "❌ (Live Operations / Human)",
      "label": "Approve emergency re-sequencing when monsoon flooding or pit-wall slip blocks a primary ramp (B3, [DGMS-MMR §127])",
      "today": "Performed directly in the field, control room, or incumbent monolith.",
      "agentNote": "❌ No. Irreducibly physical, statutory, or human-judgment responsibility."
    },
    {
      "code": "A14",
      "action": "Present annual Life-of-Mine (LoM) capex and stripping budget to executive committee",
      "source": "[JORC-2012 §29]",
      "scope": "estate",
      "bucket": "B1",
      "freq": "Quarterly",
      "time": "2.0 hrs",
      "friction": "assembly",
      "agentRef": null,
      "owner": "none",
      "agentLabel": "Covered in Agent 5",
      "label": "Present annual Life-of-Mine (LoM) capex and stripping budget to executive committee (B1, [JORC-2012 §29])",
      "today": "Planner manually consolidates Life-of-Mine stripping volumes, fleet capex, and cut-off scenarios into executive budget packs.",
      "failureMode": "Version drift across LoM spreadsheets obscures capital sensitivity to grade decline and haul-distance growth.",
      "agentNote": "→ See §4 (Covered in Agent 5: Cut-Off Grade & Stripping-Ratio Scenario Synthesizer)."
    },
    {
      "code": "A15",
      "action": "Coach junior planners on Deswik macros and haulage network modelling",
      "source": "[SME-MPE §1]",
      "scope": "task",
      "bucket": "B3",
      "freq": "Weekly",
      "time": "1.0 hrs",
      "friction": "judgment",
      "agentRef": null,
      "owner": "human",
      "agentLabel": "❌ (Live Operations / Human)",
      "label": "Coach junior planners on Deswik macros and haulage network modelling (B3, [SME-MPE §1])",
      "today": "Performed directly in the field, control room, or incumbent monolith.",
      "agentNote": "❌ No. Irreducibly physical, statutory, or human-judgment responsibility."
    }
  ],
  "agents": [
    {
      "n": 1,
      "name": "Survey-to-Plan Compliance & Spatial Variance Sieve",
      "oneLine": "Compares weekly drone/LiDAR as-built surfaces against Deswik planned solids to isolate under-dig, over-dig, and stripping lag.",
      "frictionSolved": "Eliminates 1.65 hours per cycle of manual cross-system assembly and threshold verification.",
      "reads": "Drone/LiDAR survey meshes, Deswik planned bench solids, Dispatch shift totals.",
      "does": "Computes spatial Compliance-to-Plan % by bench, flags stripping deficits that will starve ore exposure 30–60 days out.",
      "returns": "Weekly Spatial CTP Scorecard & Ore-Exposure Risk Map.",
      "stopsAt": "Issuing revised pit designs without planner sign-off.",
      "failureModes": "If waste-stripping lag reduces exposed ore inventory below 30 days, flags [Ore Exposure Deficit — Revise Stripping Priority].",
      "agentId": "OG-P59-A01"
    },
    {
      "n": 2,
      "name": "Fleet Maintenance-to-Schedule Conflict Resolver",
      "oneLine": "Cross-checks SAP PM preventive maintenance and tyre/component changeout schedules against Deswik equipment hours.",
      "frictionSolved": "Eliminates 1.25 hours per cycle of manual cross-system assembly and threshold verification.",
      "reads": "SAP PM maintenance plan, Deswik equipment schedule, fleet availability logs.",
      "does": "Detects double-booked shovels/drills, quantifies tonnes-at-risk from overlapping PMs, proposes conflict-free slot swaps.",
      "returns": "Maintenance-Schedule Conflict Ledger.",
      "stopsAt": "Rescheduling safety-critical PM work orders in SAP.",
      "failureModes": "If scheduled PMs reduce primary shovel capacity below crusher feed demand, flags [Crusher Feed Shortfall — Re-Sequence PM Window].",
      "agentId": "OG-P59-A02"
    },
    {
      "n": 3,
      "name": "Haulage Cycle & Fuel-Intensity Diagnostics Sieve",
      "oneLine": "Audits actual truck cycle times, ramp rolling resistance, and queue/hang losses against Deswik haulage assumptions.",
      "frictionSolved": "Eliminates 1.25 hours per cycle of manual cross-system assembly and threshold verification.",
      "reads": "Dispatch cycle logs, haul-road gradient profiles, fuel-burn telemetry.",
      "does": "Isolates segments where cycle time exceeds plan >10%, flags road-maintenance hotspots and truck-shovel mismatch.",
      "returns": "Haulage Bottleneck & Fuel-Burn Diagnostic.",
      "stopsAt": "Altering Dispatch speed limits or haul-road designs.",
      "failureModes": "If ramp gradient exceeds statutory 1-in-10 / 10% limit in as-built survey, flags [DGMS Haul-Road Gradient Breach — Regrade Required].",
      "agentId": "OG-P59-A03"
    },
    {
      "n": 4,
      "name": "Statutory Bench Geometry & Geotech Compliance Auditor",
      "oneLine": "Verifies designed and as-built bench height, berm width, and inter-ramp angle against DGMS and geotechnical design envelopes.",
      "frictionSolved": "Eliminates 1.25 hours per cycle of manual cross-system assembly and threshold verification.",
      "reads": "As-built pit surfaces, geotechnical design sector rules, DGMS MMR/CMR limits.",
      "does": "Flags over-steepened benches, narrowed catch berms, or crest encroachments near haul roads.",
      "returns": "Bench Geometry & Statutory Compliance Audit.",
      "stopsAt": "Approving geotechnical design exceptions.",
      "failureModes": "If catch-berm width falls below 70% of geotechnical minimum, triggers [Rockfall Containment Breach — Restrict Toe Access].",
      "agentId": "OG-P59-A04"
    },
    {
      "n": 5,
      "name": "Cut-Off Grade & Stripping-Ratio Scenario Synthesizer",
      "oneLine": "Runs rapid margin and cut-off grade sensitivity sweeps when metal prices, power tariffs, or diesel prices move.",
      "frictionSolved": "Eliminates 1.45 hours per cycle of manual cross-system assembly and threshold verification.",
      "reads": "Block model summaries, metal price decks, mining/processing unit costs.",
      "does": "Evaluates marginal ore vs waste break-even grade and NPV delta across scenarios; summarizes trade-offs for leadership.",
      "returns": "Cut-Off & Stripping Sensitivity Brief.",
      "stopsAt": "Publishing revised Ore Reserves.",
      "failureModes": "If break-even cut-off shifts >10% from budget, flags [Reserve Cut-Off Review Recommended].",
      "agentId": "OG-P59-A05"
    },
    {
      "n": 6,
      "name": "IBM Statutory Mining Plan Compliance Compiler",
      "oneLine": "Tracks actual excavation, waste dump footprint, and reclamation against approved 5-year IBM Mining Plan limits.",
      "frictionSolved": "Eliminates 1.70 hours per cycle of manual cross-system assembly and threshold verification.",
      "reads": "IBM approved plan limits, monthly production/dump volumes, lease boundary GIS.",
      "does": "Computes % utilisation of approved annual ROM/waste ceilings and flags impending deviations requiring formal IBM modification.",
      "returns": "IBM Mining Plan Compliance Dashboard.",
      "stopsAt": "Submitting statutory filings to Indian Bureau of Mines.",
      "failureModes": "If cumulative ROM extraction reaches 90% of annual EC/IBM ceiling with >2 months remaining, alerts [Statutory Production Cap Approaching].",
      "agentId": "OG-P59-A06"
    }
  ],
  "valueModel": {
    "rule": "Quantify the unit. Never multiply into enterprise rupee totals. The operator provides their own site/asset multiplier.",
    "rows": [
      {
        "agent": "Survey-to-Plan Compliance & Spatial Variance Sieve",
        "unit": "1 Operational Cycle",
        "beforeHours": 2.0,
        "afterHours": 0.35,
        "savedHours": 1.65,
        "frictionRemoved": "Cross-silo assembly & verification drag"
      },
      {
        "agent": "Fleet Maintenance-to-Schedule Conflict Resolver",
        "unit": "1 Operational Cycle",
        "beforeHours": 1.5,
        "afterHours": 0.25,
        "savedHours": 1.25,
        "frictionRemoved": "Cross-silo assembly & verification drag"
      },
      {
        "agent": "Haulage Cycle & Fuel-Intensity Diagnostics Sieve",
        "unit": "1 Operational Cycle",
        "beforeHours": 1.5,
        "afterHours": 0.25,
        "savedHours": 1.25,
        "frictionRemoved": "Cross-silo assembly & verification drag"
      },
      {
        "agent": "Statutory Bench Geometry & Geotech Compliance Auditor",
        "unit": "1 Operational Cycle",
        "beforeHours": 1.5,
        "afterHours": 0.25,
        "savedHours": 1.25,
        "frictionRemoved": "Cross-silo assembly & verification drag"
      },
      {
        "agent": "Cut-Off Grade & Stripping-Ratio Scenario Synthesizer",
        "unit": "1 Operational Cycle",
        "beforeHours": 1.75,
        "afterHours": 0.3,
        "savedHours": 1.45,
        "frictionRemoved": "Cross-silo assembly & verification drag"
      },
      {
        "agent": "IBM Statutory Mining Plan Compliance Compiler",
        "unit": "1 Operational Cycle",
        "beforeHours": 1.75,
        "afterHours": 0.05,
        "savedHours": 1.7,
        "frictionRemoved": "Cross-silo assembly & verification drag"
      }
    ],
    "total": {
      "unit": "Standard Operational Cycle",
      "beforeHours": 10.0,
      "afterHours": 1.45,
      "savedHours": 8.55,
      "frictionRemoved": "Eliminates cross-silo assembly, reconciliation, and compliance drag",
      "label": "Total Operational Cycle Impact"
    }
  },
  "citations": [
    {
      "key": "[JORC-2012]",
      "citation": "JORC, Ore Reserve Modifying Factors & Mine Design Standards, 2012",
      "locator": "jorc.org",
      "type": "Reporting Standard",
      "supports": "Modifying factors for Proved/Probable Ore Reserves"
    },
    {
      "key": "[SME-MPE]",
      "citation": "SME, Mining Engineering Handbook — Open-Pit & Underground Planning, 3rd Ed.",
      "locator": "smenet.org",
      "type": "Engineering Standard",
      "supports": "Pit slope, ramp gradient, stripping ratio, and equipment fleet sizing"
    },
    {
      "key": "[DGMS-MMR]",
      "citation": "DGMS, MMR 1961 / CMR 2017 — Bench Geometry & Haul Road Rules",
      "locator": "dgms.gov.in",
      "type": "Statutory Standard",
      "supports": "Maximum bench height, width, and haul-road gradient limits"
    },
    {
      "key": "[UNFC-2019]",
      "citation": "UNECE / IBM, Mining Plan & Progressive Mine Closure Guidelines",
      "locator": "ibm.gov.in",
      "type": "Regulatory Standard",
      "supports": "5-year IBM Mining Plan statutory compliance"
    }
  ],
  "negativeSearch": {
    "searched": "Vendor technical specifications for Deswik.CAD / Deswik.Sched / GEOVIA Whittle and AusIMM / SME / ICMM mining automation literature for \"autonomous cross-silo deterministic reconciliation bridging geology, planning, fleet/plant telemetry, and statutory compliance without manual spreadsheet assembly\".",
    "result": "Negative Search, 2026-12. Incumbent mining monoliths excel within their native domain (modelling, scheduling, fleet routing, or plant PID control), but none autonomously reconcile cross-silo handoff variances with explicit human-approval gates and immutable audit trails."
  },
  "line": "\"A mine plan that ignores next week's shovel shutdown and last week's stripping lag isn't a plan—it's a wish list.\"",
  "openQuestions": [
    "Where is the widest silent handoff gap today between Deswik.CAD / Deswik.Sched / GEOVIA Whittle and adjacent operational or statutory systems?",
    "Which single recurring variance costs the most unrecovered metal, unplanned downtime, or statutory risk across your sites?"
  ]
};
