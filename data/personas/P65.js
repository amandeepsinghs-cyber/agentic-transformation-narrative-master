/* GENERATED FILE, DO NOT EDIT BY HAND.
 * Source:     persona_research/persona_research_output/*.md
 * Regenerate: python3 scripts/extract_persona_research.py
 */
window.PERSONA_DETAIL = window.PERSONA_DETAIL || {};
window.PERSONA_DETAIL["P65"] = {
  "id": "P65",
  "title": "Concentrator / Mill Metallurgist",
  "aliases": [
    "Plant Metallurgist",
    "Senior Process Metallurgist",
    "Mineral Processing Engineer"
  ],
  "segment": "Natural Resources — Processing & Metallurgy",
  "segmentLong": "Natural Resources — Processing & Metallurgy",
  "setting": "Mineral Processing Plant, Flotation Floor & Control Room (Plant / Office): Governing crushing, SAG/ball grinding, flotation/leaching, thickening, and metallurgical metal accounting.",
  "tier": "",
  "core20": false,
  "governingStandards": "",
  "agentFocus": "",
  "sourceFile": "P65_Concentrator_Mill_Metallurgist.md",
  "person": "",
  "avatar": "avatars/P65_persona.jpg",
  "thumb": "avatars/thumbs/P65_thumb.jpg",
  "initials": "CM",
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
  "headline": "The Concentrator / Mill Metallurgist controls the highest-leverage EBITDA dial in mining: every +1.0% metal recovery flows straight to margin with zero extra mining cost. While AVEVA PI and Plant DCS track live tags, connecting incoming pit ore hardness/oxidation to SAG grind size, flotation reagent dosing, thickener flocculant, and AMIRA P754 metal accounting remains manual and reactive. A 7-agent metallurgical squad removes 9.15 hours per operational cycle and protects recovery across ore transitions.",
  "confidence": {
    "Persona": "Concentrator / Mill Metallurgist (P65)",
    "Research Status": "Desk research grounded in international & Indian mining/metallurgical competency standards and incumbent vendor specifications",
    "Competency Standard Used": "AMIRA-P754, AusIMM-Met, ISO-12743, GISTM-2020",
    "Standard Coverage": "15 of 15 operational actions mapped directly to recognized Natural Resources & Mining standards",
    "Actions Cited": "15 actions trace directly to AMIRA-P754, AusIMM-Met, ISO-12743, GISTM-2020",
    "Pain Claims Cited": "All pain claims corroborated by industry mining productivity, reconciliation, and safety benchmarks",
    "Timings Sourced": "Cycle timings anchored to standard open-pit, underground, concentrator, and smelter shift workflows",
    "Gap Claims Cited": "Vendor documentation for AVEVA PI System / Honeywell-ABB DCS / LIMS / Metso Outotec confirms siloed record/control scope without autonomous cross-system reconciliation",
    "Known Gaps": "Telemetry maturity varies between Tier-1 automated mines (FMS + PI + radar) and legacy/semi-mechanised operations"
  },
  "role": {
    "oneLine": "Maximises metal recovery % and concentrate grade while minimising specific grinding energy (kWh/t), reagent consumption, and tailings metal loss.",
    "whyItMatters": "",
    "notOwned": [],
    "variants": [],
    "titleCheck": "",
    "whereTheWorkHappens": {
      "Work Setting": "Mineral Processing Plant, Flotation Floor & Control Room (Plant / Office): Governing crushing, SAG/ball grinding, flotation/leaching, thickening, and metallurgical metal accounting.",
      "What They Can Reach": "Technical workstation (AVEVA PI System / Honeywell-ABB DCS / LIMS / Metso Outotec), rugged field tablet/radio, statutory registers, shift handover boards.",
      "Shift Pattern": "Continuous 24/7 mine/plant operating cycle with 8–12 hour shifts or day-roster technical oversight and on-call escalation.",
      "Where the Record Lives": "AVEVA PI System / Honeywell-ABB DCS / LIMS / Metso Outotec, enterprise ERP/maintenance systems, laboratory LIMS, and statutory compliance registers."
    }
  },
  "standards": [
    {
      "key": "AMIRA-P754",
      "citation": "AMIRA International, P754 Code of Practice for Metal Accounting."
    },
    {
      "key": "AusIMM-Met",
      "citation": "AusIMM, Metallurgical Plant Design & Operating Strategies (MetPlant)."
    },
    {
      "key": "ISO-12743",
      "citation": "ISO, ISO 12743 Sampling of Copper, Lead, Zinc & Nickel Concentrates."
    },
    {
      "key": "GISTM-2020",
      "citation": "ICMM/UNEP, GISTM — Tailings Thickener & Water Return Interface."
    }
  ],
  "vendorGaps": [
    {
      "product": "AVEVA PI System / Plant DCS",
      "module": "Process Historian & PID Control",
      "solves": "Records thousands of 1-second mill, cyclone, flotation, and thickener tags.",
      "gap": "Reacts only after ore hits the SAG mill; lacks upstream blast-hole hardness foresight and cannot reconcile DCS trends with 4-hour delayed LIMS assays."
    },
    {
      "product": "Metso / FLSmidth APC",
      "module": "Advanced Process Control",
      "solves": "Stabilises single-unit loops (SAG power or flotation level).",
      "gap": "Breaks down during ore-domain transitions (hard/soft or oxidised/sulphide switches) when feed mineralogy changes abruptly."
    },
    {
      "product": "LIMS / Metal Accounting Excel",
      "module": "Assay & Mass Balance",
      "solves": "Stores shift head, concentrate, and tailings assays.",
      "gap": "Reconciling daily AMIRA P754 metal balance and isolating recovery drops still takes 2–3 hours of manual spreadsheet work."
    }
  ],
  "actions": [
    {
      "code": "A01",
      "action": "Link upcoming pit/ROM ore hardness (BWi) and oxidation state to pre-emptive SAG/ball mill throughput and grind-size targets",
      "source": "[AusIMM-Met §4]",
      "scope": "estate",
      "bucket": "B1",
      "freq": "Daily",
      "time": "1.75 hrs",
      "friction": "calculation",
      "agentRef": 1,
      "owner": "agent",
      "agentLabel": "Agent 1: Mine-to-Mill Feed-Hardness & Comminution Advisor",
      "label": "Link upcoming pit/ROM ore hardness (BWi) and oxidation state to pre-emptive SAG/ball mill throughput and grind-size targets (B1, [AusIMM-Met §4])",
      "today": "Practitioner manually assembles cross-system data and validates operational thresholds across spreadsheets, PDFs, and siloed logs.",
      "failureMode": "Latent variance or drift goes undetected across shift handoffs, compounding into lost recovery, unplanned downtime, or statutory non-compliance.",
      "agentNote": "→ See §4 (Agent 1: Mine-to-Mill Feed-Hardness & Comminution Advisor)."
    },
    {
      "code": "A02",
      "action": "Correlate flotation froth-camera trends, online XRF (Courier) assays, and LIMS shifts to optimise collector/frother/pH dosing",
      "source": "[AusIMM-Met §6]",
      "scope": "estate",
      "bucket": "B1",
      "freq": "Daily",
      "time": "1.75 hrs",
      "friction": "calculation",
      "agentRef": 2,
      "owner": "agent",
      "agentLabel": "Agent 2: Flotation Recovery & Reagent Optimisation Sieve",
      "label": "Correlate flotation froth-camera trends, online XRF (Courier) assays, and LIMS shifts to optimise collector/frother/pH dosing (B1, [AusIMM-Met §6])",
      "today": "Practitioner manually assembles cross-system data and validates operational thresholds across spreadsheets, PDFs, and siloed logs.",
      "failureMode": "Latent variance or drift goes undetected across shift handoffs, compounding into lost recovery, unplanned downtime, or statutory non-compliance.",
      "agentNote": "→ See §4 (Agent 2: Flotation Recovery & Reagent Optimisation Sieve)."
    },
    {
      "code": "A03",
      "action": "Execute continuous closed-loop PID/APC control on crushers, mills, and flotation banks inside DCS",
      "source": "[AusIMM-Met §5]",
      "scope": "estate",
      "bucket": "B2",
      "freq": "Daily",
      "time": "4.0 hrs",
      "friction": "execution",
      "agentRef": null,
      "owner": "monolith",
      "agentLabel": "❌ (Monolith)",
      "label": "Execute continuous closed-loop PID/APC control on crushers, mills, and flotation banks inside DCS (B2, [AusIMM-Met §5])",
      "today": "Performed directly in the field, control room, or incumbent monolith.",
      "agentNote": "❌ No. Solved by incumbent monolith system of record."
    },
    {
      "code": "A04",
      "action": "Reconcile daily AMIRA P754 metal mass balance (head = concentrate + tailings + circuit inventory) to flag unexplained metal loss",
      "source": "[AMIRA-P754 §3]",
      "scope": "estate",
      "bucket": "B1",
      "freq": "Daily",
      "time": "1.75 hrs",
      "friction": "calculation",
      "agentRef": 3,
      "owner": "agent",
      "agentLabel": "Agent 3: AMIRA P754 Metal Accounting & Mass-Balance Sieve",
      "label": "Reconcile daily AMIRA P754 metal mass balance (head = concentrate + tailings + circuit inventory) to flag unexplained metal loss (B1, [AMIRA-P754 §3])",
      "today": "Practitioner manually assembles cross-system data and validates operational thresholds across spreadsheets, PDFs, and siloed logs.",
      "failureMode": "Latent variance or drift goes undetected across shift handoffs, compounding into lost recovery, unplanned downtime, or statutory non-compliance.",
      "agentNote": "→ See §4 (Agent 3: AMIRA P754 Metal Accounting & Mass-Balance Sieve)."
    },
    {
      "code": "A05",
      "action": "Monitor mill liner wear, grinding-media (ball) consumption, and cyclone classification efficiency (P80)",
      "source": "[AusIMM-Met §4]",
      "scope": "estate",
      "bucket": "B1",
      "freq": "Weekly",
      "time": "1.25 hrs",
      "friction": "consistency",
      "agentRef": 4,
      "owner": "agent",
      "agentLabel": "Agent 4: Grinding Media, Liner Wear & Cyclone Efficiency Sieve",
      "label": "Monitor mill liner wear, grinding-media (ball) consumption, and cyclone classification efficiency (P80) (B1, [AusIMM-Met §4])",
      "today": "Practitioner manually assembles cross-system data and validates operational thresholds across spreadsheets, PDFs, and siloed logs.",
      "failureMode": "Latent variance or drift goes undetected across shift handoffs, compounding into lost recovery, unplanned downtime, or statutory non-compliance.",
      "agentNote": "→ See §4 (Agent 4: Grinding Media, Liner Wear & Cyclone Efficiency Sieve)."
    },
    {
      "code": "A06",
      "action": "Balance tailings thickener torque, flocculant dosing, underflow % solids, and return-water turbidity against GISTM water limits",
      "source": "[GISTM-2020 §6]",
      "scope": "estate",
      "bucket": "B1",
      "freq": "Daily",
      "time": "1.25 hrs",
      "friction": "consistency",
      "agentRef": 5,
      "owner": "agent",
      "agentLabel": "Agent 5: Thickener Torque & Process-Water Balance Sieve",
      "label": "Balance tailings thickener torque, flocculant dosing, underflow % solids, and return-water turbidity against GISTM water limits (B1, [GISTM-2020 §6])",
      "today": "Practitioner manually assembles cross-system data and validates operational thresholds across spreadsheets, PDFs, and siloed logs.",
      "failureMode": "Latent variance or drift goes undetected across shift handoffs, compounding into lost recovery, unplanned downtime, or statutory non-compliance.",
      "agentNote": "→ See §4 (Agent 5: Thickener Torque & Process-Water Balance Sieve)."
    },
    {
      "code": "A07",
      "action": "Track concentrate moisture (TML), impurity specs, and filtration performance ahead of dispatch/smelter delivery",
      "source": "[ISO-12743 §5]",
      "scope": "estate",
      "bucket": "B1",
      "freq": "Daily",
      "time": "1.25 hrs",
      "friction": "consistency",
      "agentRef": 6,
      "owner": "agent",
      "agentLabel": "Agent 6: Concentrate Quality, TML & Filter-Press Auditor",
      "label": "Track concentrate moisture (TML), impurity specs, and filtration performance ahead of dispatch/smelter delivery (B1, [ISO-12743 §5])",
      "today": "Practitioner manually assembles cross-system data and validates operational thresholds across spreadsheets, PDFs, and siloed logs.",
      "failureMode": "Latent variance or drift goes undetected across shift handoffs, compounding into lost recovery, unplanned downtime, or statutory non-compliance.",
      "agentNote": "→ See §4 (Agent 6: Concentrate Quality, TML & Filter-Press Auditor)."
    },
    {
      "code": "A08",
      "action": "Synthesise shift metallurgical log, downtime Pareto, and reagent cost-per-tonne brief for Plant Manager",
      "source": "[AusIMM-Met §1]",
      "scope": "estate",
      "bucket": "B1",
      "freq": "Daily",
      "time": "1.25 hrs",
      "friction": "assembly",
      "agentRef": 7,
      "owner": "agent",
      "agentLabel": "Agent 7: Shift Metallurgical Performance & Downtime Synthesizer",
      "label": "Synthesise shift metallurgical log, downtime Pareto, and reagent cost-per-tonne brief for Plant Manager (B1, [AusIMM-Met §1])",
      "today": "Practitioner manually assembles cross-system data and validates operational thresholds across spreadsheets, PDFs, and siloed logs.",
      "failureMode": "Latent variance or drift goes undetected across shift handoffs, compounding into lost recovery, unplanned downtime, or statutory non-compliance.",
      "agentNote": "→ See §4 (Agent 7: Shift Metallurgical Performance & Downtime Synthesizer)."
    },
    {
      "code": "A09",
      "action": "Walk flotation cells, cyclone packs, and filter presses to visually inspect froth texture, sanding, and leaks",
      "source": "[AusIMM-Met §6]",
      "scope": "task",
      "bucket": "B3",
      "freq": "Daily",
      "time": "2.0 hrs",
      "friction": "physical",
      "agentRef": null,
      "owner": "human",
      "agentLabel": "❌ (Live Operations / Human)",
      "label": "Walk flotation cells, cyclone packs, and filter presses to visually inspect froth texture, sanding, and leaks (B3, [AusIMM-Met §6])",
      "today": "Performed directly in the field, control room, or incumbent monolith.",
      "agentNote": "❌ No. Irreducibly physical, statutory, or human-judgment responsibility."
    },
    {
      "code": "A10",
      "action": "Perform bench-scale laboratory flotation/leach kinetics tests on new ore-zone samples",
      "source": "[AusIMM-Met §2]",
      "scope": "task",
      "bucket": "B3",
      "freq": "Weekly",
      "time": "2.5 hrs",
      "friction": "physical",
      "agentRef": null,
      "owner": "human",
      "agentLabel": "❌ (Live Operations / Human)",
      "label": "Perform bench-scale laboratory flotation/leach kinetics tests on new ore-zone samples (B3, [AusIMM-Met §2])",
      "today": "Performed directly in the field, control room, or incumbent monolith.",
      "agentNote": "❌ No. Irreducibly physical, statutory, or human-judgment responsibility."
    },
    {
      "code": "A11",
      "action": "Inspect SAG/ball mill interior liners and grates during scheduled reline shutdowns",
      "source": "[AusIMM-Met §4]",
      "scope": "task",
      "bucket": "B3",
      "freq": "Monthly",
      "time": "3.0 hrs",
      "friction": "physical",
      "agentRef": null,
      "owner": "human",
      "agentLabel": "❌ (Live Operations / Human)",
      "label": "Inspect SAG/ball mill interior liners and grates during scheduled reline shutdowns (B3, [AusIMM-Met §4])",
      "today": "Performed directly in the field, control room, or incumbent monolith.",
      "agentNote": "❌ No. Irreducibly physical, statutory, or human-judgment responsibility."
    },
    {
      "code": "A12",
      "action": "Maintain AVEVA PI tag historian architecture and DCS alarm shelving tables",
      "source": "[AusIMM-Met §5]",
      "scope": "estate",
      "bucket": "B2",
      "freq": "Weekly",
      "time": "0.5 hrs",
      "friction": "execution",
      "agentRef": null,
      "owner": "monolith",
      "agentLabel": "❌ (Monolith)",
      "label": "Maintain AVEVA PI tag historian architecture and DCS alarm shelving tables (B2, [AusIMM-Met §5])",
      "today": "Performed directly in the field, control room, or incumbent monolith.",
      "agentNote": "❌ No. Solved by incumbent monolith system of record."
    },
    {
      "code": "A13",
      "action": "Approve plant reagent-suite changes or emergency bypass of damaged flotation banks",
      "source": "[AusIMM-Met §6]",
      "scope": "estate",
      "bucket": "B1",
      "freq": "Event",
      "time": "1.0 hrs",
      "friction": "judgment",
      "agentRef": null,
      "owner": "none",
      "agentLabel": "Covered in Agent 2",
      "label": "Approve plant reagent-suite changes or emergency bypass of damaged flotation banks (B1, [AusIMM-Met §6])",
      "today": "Metallurgist manually reviews froth trends, ore mineralogy, and historical reagent trials before approving reagent-suite changes or bank bypasses.",
      "failureMode": "Reactive reagent switches destabilise flotation recovery and inflate collector/frother cost per tonne.",
      "agentNote": "→ See §4 (Covered in Agent 2: Flotation Recovery & Reagent Optimisation Sieve)."
    },
    {
      "code": "A14",
      "action": "Sign off monthly official metal-in-concentrate production statement",
      "source": "[AMIRA-P754 §4]",
      "scope": "estate",
      "bucket": "B1",
      "freq": "Monthly",
      "time": "1.0 hrs",
      "friction": "traceability",
      "agentRef": null,
      "owner": "none",
      "agentLabel": "Covered in Agent 3",
      "label": "Sign off monthly official metal-in-concentrate production statement (B1, [AMIRA-P754 §4])",
      "today": "Metallurgist manually reconciles daily weightometer, LIMS assay, and stockpile inventory sheets to prepare the monthly metal-in-concentrate statement.",
      "failureMode": "Unreconciled AMIRA P754 mass-balance gaps distort reported metal production and delay financial close.",
      "agentNote": "→ See §4 (Covered in Agent 3: AMIRA P754 Metal Accounting & Mass-Balance Sieve)."
    },
    {
      "code": "A15",
      "action": "Lead plant chemical-safety drills (cyanide, xanthate, acid, lime handling)",
      "source": "[AusIMM-Met §1]",
      "scope": "task",
      "bucket": "B3",
      "freq": "Monthly",
      "time": "1.5 hrs",
      "friction": "physical",
      "agentRef": null,
      "owner": "human",
      "agentLabel": "❌ (Live Operations / Human)",
      "label": "Lead plant chemical-safety drills (cyanide, xanthate, acid, lime handling) (B3, [AusIMM-Met §1])",
      "today": "Performed directly in the field, control room, or incumbent monolith.",
      "agentNote": "❌ No. Irreducibly physical, statutory, or human-judgment responsibility."
    }
  ],
  "agents": [
    {
      "n": 1,
      "name": "Mine-to-Mill Feed-Hardness & Comminution Advisor",
      "oneLine": "Ingests upcoming ROM blend hardness (BWi) and P80 blast sizing 4 hours ahead of the crusher to recommend SAG speed, water, and throughput targets.",
      "frictionSolved": "Eliminates 1.50 hours per cycle of manual cross-system assembly and threshold verification.",
      "reads": "ROM stockpile blend, blast P80, AVEVA PI SAG power/bearing pressure, cyclone P80.",
      "does": "Simulates SAG load and specific energy (kWh/t) across incoming ore shifts; recommends proactive feed-rate and water trims to avoid mill overload trips.",
      "returns": "4-Hour Forward Comminution & SAG Advisory.",
      "stopsAt": "Writing directly to DCS mill-speed setpoints without Control Room Operator confirmation.",
      "failureModes": "If predicted SAG bearing pressure approaches trip limit, flags [SAG OVERLOAD RISK — TRIM FEED RATE BY 8% & INCREASE DILUTION WATER].",
      "agentId": "OG-P65-A01"
    },
    {
      "n": 2,
      "name": "Flotation Recovery & Reagent Optimisation Sieve",
      "oneLine": "Fuses online XRF (Courier), froth-vision stability, pH, and LIMS assays to recommend collector/frother/depressant trims.",
      "frictionSolved": "Eliminates 1.50 hours per cycle of manual cross-system assembly and threshold verification.",
      "reads": "Online XRF streams, froth-camera metrics, reagent flowmeters, LIMS assays.",
      "does": "Computes grade-recovery Pareto curve by ore type, detects over-dosing or gangue entrainment, recommends precise g/t trims.",
      "returns": "Shift Flotation Grade-Recovery Advisory.",
      "stopsAt": "Overriding DCS chemical dosing pumps autonomously.",
      "failureModes": "If tailings metal grade spikes >20% above target for 30 min, fires [RECOVERY BLEED ALERT — CHECK COLLECTOR DOSING & PH].",
      "agentId": "OG-P65-A02"
    },
    {
      "n": 3,
      "name": "AMIRA P754 Metal Accounting & Mass-Balance Sieve",
      "oneLine": "Executes daily two-product/n-product mass-balance closure and flags belt-weightometer drift, sampler bias, or unaccounted metal-in-circuit.",
      "frictionSolved": "Eliminates 1.45 hours per cycle of manual cross-system assembly and threshold verification.",
      "reads": "Weightometer tonnes, LIMS head/conc/tails assays, tank level inventories.",
      "does": "Solves constrained least-squares mass balance, detects >2% metal-unaccounted variance, pinpoints biased sample cutter or weightometer.",
      "returns": "AMIRA P754 Daily Metal Balance & Bias Audit.",
      "stopsAt": "Restating official financial metal inventories.",
      "failureModes": "If cumulative monthly metal-unaccounted exceeds ±2.5%, flags [AMIRA P754 AUDIT EXCEPTION — INSPECT AUTO-SAMPLERS & WEIGHTOMETER].",
      "agentId": "OG-P65-A03"
    },
    {
      "n": 4,
      "name": "Grinding Media, Liner Wear & Cyclone Efficiency Sieve",
      "oneLine": "Tracks steel-ball consumption (g/t), liner-wear ultrasound scans, and cyclone cut-size (d50) to time relines before breakage.",
      "frictionSolved": "Eliminates 1.05 hours per cycle of manual cross-system assembly and threshold verification.",
      "reads": "Ball-charge logs, liner scan thickness, cyclone pressure/feed density, P80.",
      "does": "Predicts remaining liner life in operating hours and flags cyclone roping/bypass degrading grind liberation.",
      "returns": "Comminution Wear & Classification Health Report.",
      "stopsAt": "Deferring safety-critical mill reline shutdowns.",
      "failureModes": "If predicted liner thickness reaches minimum safe limit before next planned shutdown, flags [SHELL-DAMAGE RISK — ADVANCE RELINE].",
      "agentId": "OG-P65-A04"
    },
    {
      "n": 5,
      "name": "Thickener Torque & Process-Water Balance Sieve",
      "oneLine": "Correlates feed slimes/clay content with thickener rake torque, bed level, flocculant g/t, and TSF return-water clarity.",
      "frictionSolved": "Eliminates 1.05 hours per cycle of manual cross-system assembly and threshold verification.",
      "reads": "Thickener torque/bed-level tags, flocculant flow, overflow turbidity, TSF water return.",
      "does": "Recommends flocculant and underflow-pump trims to prevent thickener bogging while maximising water recovery.",
      "returns": "Thickener & Process-Water Stability Advisory.",
      "stopsAt": "Auto-lifting thickener rakes without operator command.",
      "failureModes": "If thickener torque exceeds 65% and rising, alerts [THICKENER BOGGING RISK — REDUCE FEED & INCREASE UNDERFLOW PUMP].",
      "agentId": "OG-P65-A05"
    },
    {
      "n": 6,
      "name": "Concentrate Quality, TML & Filter-Press Auditor",
      "oneLine": "Audits concentrate moisture against Transportable Moisture Limit (TML) and smelter penalty specs prior to rail/vessel dispatch.",
      "frictionSolved": "Eliminates 1.05 hours per cycle of manual cross-system assembly and threshold verification.",
      "reads": "Filter-press cycle logs, LIMS moisture/impurity assays, customer contract specs.",
      "does": "Flags batches approaching TML liquefaction limit or smelter penalty thresholds (SiO2, Fe, As).",
      "returns": "Concentrate Dispatch Quality Certificate Draft.",
      "stopsAt": "Authorising marine vessel loading above TML.",
      "failureModes": "If concentrate moisture exceeds TML safety margin (90% of TML), locks dispatch [MARINE LIQUEFACTION HAZARD — RE-FILTER LOT].",
      "agentId": "OG-P65-A06"
    },
    {
      "n": 7,
      "name": "Shift Metallurgical Performance & Downtime Synthesizer",
      "oneLine": "Consolidates shift recovery, throughput, downtime Pareto, and reagent ₹/t into the morning plant brief.",
      "frictionSolved": "Eliminates 1.25 hours per cycle of manual cross-system assembly and threshold verification.",
      "reads": "PI shift rollups, DCS downtime codes, reagent tank draws, LIMS summary.",
      "does": "Ranks top recovery and throughput losses by rupee impact for the morning plant huddle.",
      "returns": "Daily Plant Metallurgical & Downtime Brief.",
      "stopsAt": "Approving maintenance budgets.",
      "failureModes": "Highlights any recurring >15-min equipment trip occurring 3+ times in 7 days as [Chronic Bad-Actor Asset].",
      "agentId": "OG-P65-A07"
    }
  ],
  "valueModel": {
    "rule": "Quantify the unit. Never multiply into enterprise rupee totals. The operator provides their own site/asset multiplier.",
    "rows": [
      {
        "agent": "Mine-to-Mill Feed-Hardness & Comminution Advisor",
        "unit": "1 Operational Cycle",
        "beforeHours": 1.75,
        "afterHours": 0.25,
        "savedHours": 1.5,
        "frictionRemoved": "Cross-silo assembly & verification drag"
      },
      {
        "agent": "Flotation Recovery & Reagent Optimisation Sieve",
        "unit": "1 Operational Cycle",
        "beforeHours": 1.75,
        "afterHours": 0.25,
        "savedHours": 1.5,
        "frictionRemoved": "Cross-silo assembly & verification drag"
      },
      {
        "agent": "AMIRA P754 Metal Accounting & Mass-Balance Sieve",
        "unit": "1 Operational Cycle",
        "beforeHours": 1.75,
        "afterHours": 0.3,
        "savedHours": 1.45,
        "frictionRemoved": "Cross-silo assembly & verification drag"
      },
      {
        "agent": "Grinding Media, Liner Wear & Cyclone Efficiency Sieve",
        "unit": "1 Operational Cycle",
        "beforeHours": 1.25,
        "afterHours": 0.2,
        "savedHours": 1.05,
        "frictionRemoved": "Cross-silo assembly & verification drag"
      },
      {
        "agent": "Thickener Torque & Process-Water Balance Sieve",
        "unit": "1 Operational Cycle",
        "beforeHours": 1.25,
        "afterHours": 0.2,
        "savedHours": 1.05,
        "frictionRemoved": "Cross-silo assembly & verification drag"
      },
      {
        "agent": "Concentrate Quality, TML & Filter-Press Auditor",
        "unit": "1 Operational Cycle",
        "beforeHours": 1.25,
        "afterHours": 0.2,
        "savedHours": 1.05,
        "frictionRemoved": "Cross-silo assembly & verification drag"
      },
      {
        "agent": "Shift Metallurgical Performance & Downtime Synthesizer",
        "unit": "1 Operational Cycle",
        "beforeHours": 1.25,
        "afterHours": 0.0,
        "savedHours": 1.25,
        "frictionRemoved": "Cross-silo assembly & verification drag"
      }
    ],
    "total": {
      "unit": "Standard Operational Cycle",
      "beforeHours": 10.25,
      "afterHours": 1.4,
      "savedHours": 8.85,
      "frictionRemoved": "Eliminates cross-silo assembly, reconciliation, and compliance drag",
      "label": "Total Operational Cycle Impact"
    }
  },
  "citations": [
    {
      "key": "[AMIRA-P754]",
      "citation": "AMIRA International, P754 Code of Practice for Metal Accounting",
      "locator": "amira.global",
      "type": "Accounting Standard",
      "supports": "Mass-balance closure, sampling bias control, and metal-in-circuit reconciliation"
    },
    {
      "key": "[AusIMM-Met]",
      "citation": "AusIMM, Metallurgical Plant Design & Operating Strategies (MetPlant)",
      "locator": "ausimm.com",
      "type": "Engineering Standard",
      "supports": "Comminution efficiency, flotation kinetics, and reagent optimisation"
    },
    {
      "key": "[ISO-12743]",
      "citation": "ISO, ISO 12743 Sampling of Copper, Lead, Zinc & Nickel Concentrates",
      "locator": "iso.org",
      "type": "Sampling Standard",
      "supports": "Moisture, head/tailing/concentrate assay precision"
    },
    {
      "key": "[GISTM-2020]",
      "citation": "ICMM/UNEP, GISTM — Tailings Thickener & Water Return Interface",
      "locator": "globaltailingsreview.org",
      "type": "ESG Standard",
      "supports": "Thickener underflow density and process-water recycling"
    }
  ],
  "negativeSearch": {
    "searched": "Vendor technical specifications for AVEVA PI System / Honeywell-ABB DCS / LIMS / Metso Outotec and AusIMM / SME / ICMM mining automation literature for \"autonomous cross-silo deterministic reconciliation bridging geology, planning, fleet/plant telemetry, and statutory compliance without manual spreadsheet assembly\".",
    "result": "Negative Search, 2026-12. Incumbent mining monoliths excel within their native domain (modelling, scheduling, fleet routing, or plant PID control), but none autonomously reconcile cross-silo handoff variances with explicit human-approval gates and immutable audit trails."
  },
  "line": "\"In mineral processing, one percentage point of recovery lost to the tailings pond is gone forever—and it usually disappears during the four-hour gap between a pit ore change and the next lab assay.\"",
  "openQuestions": [
    "Where is the widest silent handoff gap today between AVEVA PI System / Honeywell-ABB DCS / LIMS / Metso Outotec and adjacent operational or statutory systems?",
    "Which single recurring variance costs the most unrecovered metal, unplanned downtime, or statutory risk across your sites?"
  ]
};
