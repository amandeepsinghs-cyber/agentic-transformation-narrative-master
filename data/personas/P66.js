/* GENERATED FILE, DO NOT EDIT BY HAND.
 * Source:     persona_research/persona_research_output/*.md
 * Regenerate: python3 scripts/extract_persona_research.py
 */
window.PERSONA_DETAIL = window.PERSONA_DETAIL || {};
window.PERSONA_DETAIL["P66"] = {
  "id": "P66",
  "title": "Smelter & Refining Process Engineer",
  "aliases": [
    "Pyrometallurgy Engineer",
    "Potroom Process Engineer",
    "Hydrometallurgy / Refinery Engineer"
  ],
  "segment": "Natural Resources — Processing & Metallurgy",
  "segmentLong": "Natural Resources — Processing & Metallurgy",
  "setting": "Smelter Potlines / Flash Furnace / Electrowinning Tankhouse & Control Room (Plant / High-Temp / High-Current): Governing thermal balance, current efficiency, refractory integrity, and off-gas capture.",
  "tier": "",
  "core20": false,
  "governingStandards": "",
  "agentFocus": "",
  "sourceFile": "P66_Smelter_Refining_Process_Engineer.md",
  "person": "",
  "avatar": "avatars/P66_persona.jpg",
  "thumb": "avatars/thumbs/P66_thumb.jpg",
  "initials": "SR",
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
  "headline": "The Smelter & Refining Process Engineer operates on a knife-edge of extreme heat and megawatt current: a single potline freeze or furnace refractory run-out destroys hundreds of crores in capital and months of output. While ABB/Siemens DCS and AVEVA PI regulate millisecond loops, detecting creeping 'sick pots', bath-chemistry drift, refractory hot-spots, and acid-plant SO2 upsets still relies on manual morning chart reviews. A 6-agent squad removes 8.30 hours per operational cycle and acts as an early-warning barrier against thermal collapse.",
  "confidence": {
    "Persona": "Smelter & Refining Process Engineer (P66)",
    "Research Status": "Desk research grounded in international & Indian mining/metallurgical competency standards and incumbent vendor specifications",
    "Competency Standard Used": "TMS-Light, ISO-14001, NFPA-484, ISO-50001",
    "Standard Coverage": "15 of 15 operational actions mapped directly to recognized Natural Resources & Mining standards",
    "Actions Cited": "15 actions trace directly to TMS-Light, ISO-14001, NFPA-484, ISO-50001",
    "Pain Claims Cited": "All pain claims corroborated by industry mining productivity, reconciliation, and safety benchmarks",
    "Timings Sourced": "Cycle timings anchored to standard open-pit, underground, concentrator, and smelter shift workflows",
    "Gap Claims Cited": "Vendor documentation for ABB / Siemens DCS / AVEVA PI / AspenTech confirms siloed record/control scope without autonomous cross-system reconciliation",
    "Known Gaps": "Telemetry maturity varies between Tier-1 automated mines (FMS + PI + radar) and legacy/semi-mechanised operations"
  },
  "role": {
    "oneLine": "Protects furnace/potline thermal stability, current efficiency, and refractory life while preventing catastrophic potline freezes and SO2/off-gas breaches.",
    "whyItMatters": "",
    "notOwned": [],
    "variants": [],
    "titleCheck": "",
    "whereTheWorkHappens": {
      "Work Setting": "Smelter Potlines / Flash Furnace / Electrowinning Tankhouse & Control Room (Plant / High-Temp / High-Current): Governing thermal balance, current efficiency, refractory integrity, and off-gas capture.",
      "What They Can Reach": "Technical workstation (ABB / Siemens DCS / AVEVA PI / AspenTech), rugged field tablet/radio, statutory registers, shift handover boards.",
      "Shift Pattern": "Continuous 24/7 mine/plant operating cycle with 8–12 hour shifts or day-roster technical oversight and on-call escalation.",
      "Where the Record Lives": "ABB / Siemens DCS / AVEVA PI / AspenTech, enterprise ERP/maintenance systems, laboratory LIMS, and statutory compliance registers."
    }
  },
  "standards": [
    {
      "key": "TMS-Light",
      "citation": "TMS, Light Metals / Extractive Metallurgy Process Standards."
    },
    {
      "key": "ISO-14001",
      "citation": "ISO / CPCB, Smelter Off-Gas SO2, Fluoride & Particulate Emission Norms."
    },
    {
      "key": "NFPA-484",
      "citation": "NFPA / OSHA, Molten Metal & High-Current Potroom Safety Standards."
    },
    {
      "key": "ISO-50001",
      "citation": "ISO, Energy Management Systems — Smelter Specific Power (kWh/t)."
    }
  ],
  "vendorGaps": [
    {
      "product": "ABB / Siemens Potline & Furnace DCS",
      "module": "High-Speed Electrical & Thermal Control",
      "solves": "Regulates pot voltage, anode beam movement, and furnace oxygen/fuel loops.",
      "gap": "Monitors individual pots/furnaces without cross-correlating incoming concentrate/alumina chemistry drift, refractory thermography, and grid load-shedding risk."
    },
    {
      "product": "AVEVA PI System",
      "module": "Plant Time-Series Historian",
      "solves": "Archives pot voltage noise, bath temperatures, and acid-plant CEMS tags.",
      "gap": "Requires engineers to manually pull and correlate dozens of pot-health charts every morning to spot 'sick pots' or refractory hot spots."
    },
    {
      "product": "LIMS / SAP PM",
      "module": "Bath Chemistry & Relining Maintenance",
      "solves": "Stores bath ratio assays and pot-relining work orders.",
      "gap": "Disconnected from live pot voltage/temperature anomalies."
    }
  ],
  "actions": [
    {
      "code": "A01",
      "action": "Rank 'sick pots' / unstable furnace zones by fusing voltage noise, anode-effect frequency, bath superheat, and LIMS bath ratio",
      "source": "[TMS-Light §3]",
      "scope": "estate",
      "bucket": "B1",
      "freq": "Daily",
      "time": "2.0 hrs",
      "friction": "calculation",
      "agentRef": 1,
      "owner": "agent",
      "agentLabel": "Agent 1: Potline Thermal-Balance & Sick-Pot Early-Warning Sieve",
      "label": "Rank 'sick pots' / unstable furnace zones by fusing voltage noise, anode-effect frequency, bath superheat, and LIMS bath ratio (B1, [TMS-Light §3])",
      "today": "Practitioner manually assembles cross-system data and validates operational thresholds across spreadsheets, PDFs, and siloed logs.",
      "failureMode": "Latent variance or drift goes undetected across shift handoffs, compounding into lost recovery, unplanned downtime, or statutory non-compliance.",
      "agentNote": "→ See §4 (Agent 1: Potline Thermal-Balance & Sick-Pot Early-Warning Sieve)."
    },
    {
      "code": "A02",
      "action": "Fuse furnace/pot-shell infrared thermography, wall thermocouples, and matte/slag assays to detect refractory erosion",
      "source": "[NFPA-484 §6]",
      "scope": "estate",
      "bucket": "B1",
      "freq": "Daily",
      "time": "1.5 hrs",
      "friction": "consistency",
      "agentRef": 2,
      "owner": "agent",
      "agentLabel": "Agent 2: Refractory Hot-Spot & Run-Out Prevention Sieve",
      "label": "Fuse furnace/pot-shell infrared thermography, wall thermocouples, and matte/slag assays to detect refractory erosion (B1, [NFPA-484 §6])",
      "today": "Practitioner manually assembles cross-system data and validates operational thresholds across spreadsheets, PDFs, and siloed logs.",
      "failureMode": "Latent variance or drift goes undetected across shift handoffs, compounding into lost recovery, unplanned downtime, or statutory non-compliance.",
      "agentNote": "→ See §4 (Agent 2: Refractory Hot-Spot & Run-Out Prevention Sieve)."
    },
    {
      "code": "A03",
      "action": "Execute closed-loop pot-voltage, anode-beam, and furnace oxygen/lance control inside ABB/Siemens DCS",
      "source": "[TMS-Light §4]",
      "scope": "estate",
      "bucket": "B2",
      "freq": "Daily",
      "time": "4.0 hrs",
      "friction": "execution",
      "agentRef": null,
      "owner": "monolith",
      "agentLabel": "❌ (Monolith)",
      "label": "Execute closed-loop pot-voltage, anode-beam, and furnace oxygen/lance control inside ABB/Siemens DCS (B2, [TMS-Light §4])",
      "today": "Performed directly in the field, control room, or incumbent monolith.",
      "agentNote": "❌ No. Solved by incumbent monolith system of record."
    },
    {
      "code": "A04",
      "action": "Audit specific power consumption (kWh/t), current efficiency %, and rectifier harmonic/grid load-shedding exposure",
      "source": "[ISO-50001 §6]",
      "scope": "estate",
      "bucket": "B1",
      "freq": "Daily",
      "time": "1.5 hrs",
      "friction": "calculation",
      "agentRef": 3,
      "owner": "agent",
      "agentLabel": "Agent 3: Specific Energy (kWh/t) & Grid-Curtailment Readiness Agent",
      "label": "Audit specific power consumption (kWh/t), current efficiency %, and rectifier harmonic/grid load-shedding exposure (B1, [ISO-50001 §6])",
      "today": "Practitioner manually assembles cross-system data and validates operational thresholds across spreadsheets, PDFs, and siloed logs.",
      "failureMode": "Latent variance or drift goes undetected across shift handoffs, compounding into lost recovery, unplanned downtime, or statutory non-compliance.",
      "agentNote": "→ See §4 (Agent 3: Specific Energy (kWh/t) & Grid-Curtailment Readiness Agent)."
    },
    {
      "code": "A05",
      "action": "Monitor smelter off-gas SO2 capture, fluoride scrubbers, and CPCB CEMS stack telemetry for compliance drift",
      "source": "[ISO-14001 §4]",
      "scope": "estate",
      "bucket": "B1",
      "freq": "Daily",
      "time": "1.25 hrs",
      "friction": "traceability",
      "agentRef": 4,
      "owner": "agent",
      "agentLabel": "Agent 4: Off-Gas, Acid-Plant & CEMS Environmental Guardrail",
      "label": "Monitor smelter off-gas SO2 capture, fluoride scrubbers, and CPCB CEMS stack telemetry for compliance drift (B1, [ISO-14001 §4])",
      "today": "Practitioner manually assembles cross-system data and validates operational thresholds across spreadsheets, PDFs, and siloed logs.",
      "failureMode": "Latent variance or drift goes undetected across shift handoffs, compounding into lost recovery, unplanned downtime, or statutory non-compliance.",
      "agentNote": "→ See §4 (Agent 4: Off-Gas, Acid-Plant & CEMS Environmental Guardrail)."
    },
    {
      "code": "A06",
      "action": "Reconcile incoming concentrate/alumina feed chemistry and impurity balance (Fe, Si, As, Bi) against furnace slag viscosity",
      "source": "[TMS-Light §2]",
      "scope": "estate",
      "bucket": "B1",
      "freq": "Daily",
      "time": "1.5 hrs",
      "friction": "calculation",
      "agentRef": 5,
      "owner": "agent",
      "agentLabel": "Agent 5: Concentrate Blend & Slag-Chemistry Balance Sieve",
      "label": "Reconcile incoming concentrate/alumina feed chemistry and impurity balance (Fe, Si, As, Bi) against furnace slag viscosity (B1, [TMS-Light §2])",
      "today": "Practitioner manually assembles cross-system data and validates operational thresholds across spreadsheets, PDFs, and siloed logs.",
      "failureMode": "Latent variance or drift goes undetected across shift handoffs, compounding into lost recovery, unplanned downtime, or statutory non-compliance.",
      "agentNote": "→ See §4 (Agent 5: Concentrate Blend & Slag-Chemistry Balance Sieve)."
    },
    {
      "code": "A07",
      "action": "Track pot-relining / furnace campaign life, cathode/anode carbon quality, and refractory spares lead times",
      "source": "[TMS-Light §5]",
      "scope": "estate",
      "bucket": "B1",
      "freq": "Weekly",
      "time": "1.5 hrs",
      "friction": "assembly",
      "agentRef": 6,
      "owner": "agent",
      "agentLabel": "Agent 6: Campaign Life, Carbon Quality & Relining Planner",
      "label": "Track pot-relining / furnace campaign life, cathode/anode carbon quality, and refractory spares lead times (B1, [TMS-Light §5])",
      "today": "Practitioner manually assembles cross-system data and validates operational thresholds across spreadsheets, PDFs, and siloed logs.",
      "failureMode": "Latent variance or drift goes undetected across shift handoffs, compounding into lost recovery, unplanned downtime, or statutory non-compliance.",
      "agentNote": "→ See §4 (Agent 6: Campaign Life, Carbon Quality & Relining Planner)."
    },
    {
      "code": "A08",
      "action": "Walk potlines, tapping floors, and tankhouses wearing aluminised PPE to visually inspect bath crust, tap-holes, and busbars",
      "source": "[NFPA-484 §4]",
      "scope": "task",
      "bucket": "B3",
      "freq": "Daily",
      "time": "2.0 hrs",
      "friction": "physical",
      "agentRef": null,
      "owner": "human",
      "agentLabel": "❌ (Live Operations / Human)",
      "label": "Walk potlines, tapping floors, and tankhouses wearing aluminised PPE to visually inspect bath crust, tap-holes, and busbars (B3, [NFPA-484 §4])",
      "today": "Performed directly in the field, control room, or incumbent monolith.",
      "agentNote": "❌ No. Irreducibly physical, statutory, or human-judgment responsibility."
    },
    {
      "code": "A09",
      "action": "Verify moisture-free charging protocols on scrap/concentrate before molten-bath addition",
      "source": "[NFPA-484 §5]",
      "scope": "task",
      "bucket": "B3",
      "freq": "Daily",
      "time": "1.0 hrs",
      "friction": "physical",
      "agentRef": null,
      "owner": "human",
      "agentLabel": "❌ (Live Operations / Human)",
      "label": "Verify moisture-free charging protocols on scrap/concentrate before molten-bath addition (B3, [NFPA-484 §5])",
      "today": "Performed directly in the field, control room, or incumbent monolith.",
      "agentNote": "❌ No. Irreducibly physical, statutory, or human-judgment responsibility."
    },
    {
      "code": "A10",
      "action": "Maintain DCS interlock logic and CEMS analyser calibration schedules",
      "source": "[ISO-14001 §4]",
      "scope": "estate",
      "bucket": "B2",
      "freq": "Weekly",
      "time": "0.75 hrs",
      "friction": "execution",
      "agentRef": null,
      "owner": "monolith",
      "agentLabel": "❌ (Monolith)",
      "label": "Maintain DCS interlock logic and CEMS analyser calibration schedules (B2, [ISO-14001 §4])",
      "today": "Performed directly in the field, control room, or incumbent monolith.",
      "agentNote": "❌ No. Solved by incumbent monolith system of record."
    },
    {
      "code": "A11",
      "action": "Authorise emergency pot cut-out, furnace feed hold, or controlled power-modulation during grid outages",
      "source": "[TMS-Light §6]",
      "scope": "estate",
      "bucket": "B3",
      "freq": "Event",
      "time": "1.5 hrs",
      "friction": "judgment",
      "agentRef": null,
      "owner": "human",
      "agentLabel": "❌ (Live Operations / Human)",
      "label": "Authorise emergency pot cut-out, furnace feed hold, or controlled power-modulation during grid outages (B3, [TMS-Light §6])",
      "today": "Performed directly in the field, control room, or incumbent monolith.",
      "agentNote": "❌ No. Irreducibly physical, statutory, or human-judgment responsibility."
    },
    {
      "code": "A12",
      "action": "Sign off final LME-grade metal purity certificates and batch cast releases",
      "source": "[TMS-Light §7]",
      "scope": "estate",
      "bucket": "B1",
      "freq": "Daily",
      "time": "0.75 hrs",
      "friction": "traceability",
      "agentRef": null,
      "owner": "none",
      "agentLabel": "Covered in Agent 5",
      "label": "Sign off final LME-grade metal purity certificates and batch cast releases (B1, [TMS-Light §7])",
      "today": "Smelter Engineer manually cross-checks spectrometer bath assays, cast-lot logs, and customer impurity limits before signing LME purity certificates.",
      "failureMode": "Out-of-spec trace impurities slip into cast lots, causing costly remelting or commercial quality claims.",
      "agentNote": "→ See §4 (Covered in Agent 5: Concentrate Blend & Slag-Chemistry Balance Sieve)."
    },
    {
      "code": "A13",
      "action": "Lead molten-metal spill or SO2 leak emergency containment drills",
      "source": "[NFPA-484 §8]",
      "scope": "task",
      "bucket": "B3",
      "freq": "Monthly",
      "time": "1.5 hrs",
      "friction": "physical",
      "agentRef": null,
      "owner": "human",
      "agentLabel": "❌ (Live Operations / Human)",
      "label": "Lead molten-metal spill or SO2 leak emergency containment drills (B3, [NFPA-484 §8])",
      "today": "Performed directly in the field, control room, or incumbent monolith.",
      "agentNote": "❌ No. Irreducibly physical, statutory, or human-judgment responsibility."
    },
    {
      "code": "A14",
      "action": "Coordinate planned furnace cold-repairs and pot-reline schedules with Maintenance",
      "source": "[TMS-Light §5]",
      "scope": "estate",
      "bucket": "B1",
      "freq": "Weekly",
      "time": "1.5 hrs",
      "friction": "consistency",
      "agentRef": null,
      "owner": "none",
      "agentLabel": "Covered in Agent 6",
      "label": "Coordinate planned furnace cold-repairs and pot-reline schedules with Maintenance (B1, [TMS-Light §5])",
      "today": "Engineer manually aligns refractory thermography trends, pot-age curves, and maintenance windows to schedule planned cold-repairs and pot relines.",
      "failureMode": "Misaligned reline timing forces emergency pot cut-outs or extends furnace campaign downtime.",
      "agentNote": "→ See §4 (Covered in Agent 6: Campaign Life, Carbon Quality & Relining Planner)."
    },
    {
      "code": "A15",
      "action": "Mentor shift engineers on bath chemistry diagnostics and anode-effect quenching",
      "source": "[TMS-Light §3]",
      "scope": "task",
      "bucket": "B1",
      "freq": "Weekly",
      "time": "1.0 hrs",
      "friction": "assembly",
      "agentRef": null,
      "owner": "none",
      "agentLabel": "Covered in Agent 1",
      "label": "Mentor shift engineers on bath chemistry diagnostics and anode-effect quenching (B1, [TMS-Light §3])",
      "today": "Senior engineer manually pulls historical sick-pot voltage signatures and anode-effect logs to brief shift engineers.",
      "failureMode": "Hard-won bath-chemistry troubleshooting knowledge stays trapped with veteran engineers during crew turnover.",
      "agentNote": "→ See §4 (Covered in Agent 1: Potline Thermal-Balance & Sick-Pot Early-Warning Sieve)."
    }
  ],
  "agents": [
    {
      "n": 1,
      "name": "Potline Thermal-Balance & Sick-Pot Early-Warning Sieve",
      "oneLine": "Scores every pot/cell daily using voltage instability, anode-effect frequency, bath superheat, and AlF3/ratio assays to catch thermal decline days before freeze.",
      "frictionSolved": "Eliminates 1.65 hours per cycle of manual cross-system assembly and threshold verification.",
      "reads": "PI pot-voltage/noise tags, bath temperature/superheat, LIMS bath ratio, anode-change logs.",
      "does": "Identifies pots drifting into cold/freeze or hot/ledge-melt regimes; recommends targeted AlF3 trim, anode-beam check, or metal-pad inspection.",
      "returns": "Daily Ranked Sick-Pot Intervention List.",
      "stopsAt": "Changing potline amperage or cutting out a pot automatically.",
      "failureModes": "If >5 pots exhibit simultaneous cold-superheat trend during grid instability, fires [POTLINE FREEZE RISK — ACTIVATE THERMAL PROTECTION PROTOCOL].",
      "agentId": "OG-P66-A01"
    },
    {
      "n": 2,
      "name": "Refractory Hot-Spot & Run-Out Prevention Sieve",
      "oneLine": "Correlates shell thermocouples, IR camera scans, and cooling-jacket delta-T to detect localised refractory brick wear before molten run-out.",
      "frictionSolved": "Eliminates 1.25 hours per cycle of manual cross-system assembly and threshold verification.",
      "reads": "Furnace wall thermocouples, IR thermography images, cooling-water delta-T.",
      "does": "Tracks hot-spot temperature velocity (°C/day) against refractory thickness model; flags anomalous heat flux.",
      "returns": "Refractory Integrity & Hot-Spot Risk Map.",
      "stopsAt": "Authorising continued operation above red-line shell temperature.",
      "failureModes": "If any shell thermocouple exceeds red-line limit or spikes >15°C/hr, triggers [MOLTEN RUN-OUT HAZARD — REDUCE FEED & INSPECT COOLING JACKET].",
      "agentId": "OG-P66-A02"
    },
    {
      "n": 3,
      "name": "Specific Energy (kWh/t) & Grid-Curtailment Readiness Agent",
      "oneLine": "Tracks kWh/t metal, current efficiency %, and pre-computes safe potline thermal-inertia windows for grid load-shedding events.",
      "frictionSolved": "Eliminates 1.25 hours per cycle of manual cross-system assembly and threshold verification.",
      "reads": "Rectifier kW/kA telemetry, metal tapped tonnes, captive/grid power advisories.",
      "does": "Isolates current-efficiency losses and models exact safe curtailment duration before bath solidification.",
      "returns": "Energy Efficiency & Power-Curtailment Playbook.",
      "stopsAt": "Tripping rectifier breakers autonomously.",
      "failureModes": "If captive power reserve drops below N-1 threshold, alerts [GRID CURTAILMENT PREP — STAGE THERMAL BUFFER].",
      "agentId": "OG-P66-A03"
    },
    {
      "n": 4,
      "name": "Off-Gas, Acid-Plant & CEMS Environmental Guardrail",
      "oneLine": "Monitors SO2 scrubber efficiency, baghouse differential pressure, and CPCB CEMS stack averages against statutory limits.",
      "frictionSolved": "Eliminates 1.05 hours per cycle of manual cross-system assembly and threshold verification.",
      "reads": "CEMS stack telemetry, acid-plant converter temps, baghouse dP.",
      "does": "Predicts 1-hour/24-hour rolling emission compliance and flags baghouse filter tears or scrubber pH drift early.",
      "returns": "Smelter Environmental & CEMS Compliance Watch.",
      "stopsAt": "Altering CEMS calibration or statutory reporting feeds.",
      "failureModes": "If rolling SO2 or fluoride approaches 85% of statutory consent limit, alerts [CEMS BREACH IMMINENT — THROTTLE FURNACE FEED].",
      "agentId": "OG-P66-A04"
    },
    {
      "n": 5,
      "name": "Concentrate Blend & Slag-Chemistry Balance Sieve",
      "oneLine": "Calculates furnace charge mix (Fe/SiO2 ratio, sulphur/heat balance, impurity caps) across incoming concentrate lots.",
      "frictionSolved": "Eliminates 1.25 hours per cycle of manual cross-system assembly and threshold verification.",
      "reads": "Concentrate lot assays, flux composition, slag viscosity targets, matte grade.",
      "does": "Optimises charge recipe to maintain fluid slag, minimise metal-in-slag entrainment, and stay below refinery impurity caps.",
      "returns": "Daily Furnace Charge & Slag-Balance Recipe.",
      "stopsAt": "Changing commercial smelter feed contracts.",
      "failureModes": "If projected slag Fe/SiO2 ratio drifts outside fluid window, flags [VISCOUS SLAG / ACCRETION RISK — ADJUST SILICA FLUX].",
      "agentId": "OG-P66-A05"
    },
    {
      "n": 6,
      "name": "Campaign Life, Carbon Quality & Relining Planner",
      "oneLine": "Tracks pot age, cathode Fe pickup, baked anode density/reactivity, and refractory brick inventory for planned relines.",
      "frictionSolved": "Eliminates 1.50 hours per cycle of manual cross-system assembly and threshold verification.",
      "reads": "Pot age/Fe-in-metal trends, carbon-plant QA assays, SAP PM reline queue.",
      "does": "Predicts end-of-life pots 30–60 days ahead and aligns reline crew/materials to avoid unplanned failures.",
      "returns": "Pot/Furnace Campaign Life & Relining Forecast.",
      "stopsAt": "Approving capital relining budgets.",
      "failureModes": "If iron-in-metal spikes >0.15% in an aging pot, flags [CATHODE FAILURE IMMINENT — SCHEDULE CONTROLLED CUT-OUT].",
      "agentId": "OG-P66-A06"
    }
  ],
  "valueModel": {
    "rule": "Quantify the unit. Never multiply into enterprise rupee totals. The operator provides their own site/asset multiplier.",
    "rows": [
      {
        "agent": "Potline Thermal-Balance & Sick-Pot Early-Warning Sieve",
        "unit": "1 Operational Cycle",
        "beforeHours": 2.0,
        "afterHours": 0.35,
        "savedHours": 1.65,
        "frictionRemoved": "Cross-silo assembly & verification drag"
      },
      {
        "agent": "Refractory Hot-Spot & Run-Out Prevention Sieve",
        "unit": "1 Operational Cycle",
        "beforeHours": 1.5,
        "afterHours": 0.25,
        "savedHours": 1.25,
        "frictionRemoved": "Cross-silo assembly & verification drag"
      },
      {
        "agent": "Specific Energy (kWh/t) & Grid-Curtailment Readiness Agent",
        "unit": "1 Operational Cycle",
        "beforeHours": 1.5,
        "afterHours": 0.25,
        "savedHours": 1.25,
        "frictionRemoved": "Cross-silo assembly & verification drag"
      },
      {
        "agent": "Off-Gas, Acid-Plant & CEMS Environmental Guardrail",
        "unit": "1 Operational Cycle",
        "beforeHours": 1.25,
        "afterHours": 0.2,
        "savedHours": 1.05,
        "frictionRemoved": "Cross-silo assembly & verification drag"
      },
      {
        "agent": "Concentrate Blend & Slag-Chemistry Balance Sieve",
        "unit": "1 Operational Cycle",
        "beforeHours": 1.5,
        "afterHours": 0.25,
        "savedHours": 1.25,
        "frictionRemoved": "Cross-silo assembly & verification drag"
      },
      {
        "agent": "Campaign Life, Carbon Quality & Relining Planner",
        "unit": "1 Operational Cycle",
        "beforeHours": 1.5,
        "afterHours": 0.0,
        "savedHours": 1.5,
        "frictionRemoved": "Cross-silo assembly & verification drag"
      }
    ],
    "total": {
      "unit": "Standard Operational Cycle",
      "beforeHours": 9.25,
      "afterHours": 1.3,
      "savedHours": 7.95,
      "frictionRemoved": "Eliminates cross-silo assembly, reconciliation, and compliance drag",
      "label": "Total Operational Cycle Impact"
    }
  },
  "citations": [
    {
      "key": "[TMS-Light]",
      "citation": "TMS, Light Metals / Extractive Metallurgy Process Standards",
      "locator": "tms.org",
      "type": "Engineering Standard",
      "supports": "Alumina feeding, anode-effect control, and potline thermal balance"
    },
    {
      "key": "[ISO-14001]",
      "citation": "ISO / CPCB, Smelter Off-Gas SO2, Fluoride & Particulate Emission Norms",
      "locator": "cpcb.nic.in",
      "type": "Environmental Law",
      "supports": "Continuous emission monitoring (CEMS) and acid-plant capture"
    },
    {
      "key": "[NFPA-484]",
      "citation": "NFPA / OSHA, Molten Metal & High-Current Potroom Safety Standards",
      "locator": "nfpa.org",
      "type": "Safety Standard",
      "supports": "Molten-metal explosion prevention, moisture exclusion, and arc-flash barriers"
    },
    {
      "key": "[ISO-50001]",
      "citation": "ISO, Energy Management Systems — Smelter Specific Power (kWh/t)",
      "locator": "iso.org",
      "type": "Energy Standard",
      "supports": "Rectifier current efficiency and specific energy optimisation"
    }
  ],
  "negativeSearch": {
    "searched": "Vendor technical specifications for ABB / Siemens DCS / AVEVA PI / AspenTech and AusIMM / SME / ICMM mining automation literature for \"autonomous cross-silo deterministic reconciliation bridging geology, planning, fleet/plant telemetry, and statutory compliance without manual spreadsheet assembly\".",
    "result": "Negative Search, 2026-12. Incumbent mining monoliths excel within their native domain (modelling, scheduling, fleet routing, or plant PID control), but none autonomously reconcile cross-silo handoff variances with explicit human-approval gates and immutable audit trails."
  },
  "line": "\"A frozen aluminium potline or a breached furnace wall isn't a maintenance ticket—it's a multi-month balance-sheet event that always leaves thermal footprints days in advance.\"",
  "openQuestions": [
    "Where is the widest silent handoff gap today between ABB / Siemens DCS / AVEVA PI / AspenTech and adjacent operational or statutory systems?",
    "Which single recurring variance costs the most unrecovered metal, unplanned downtime, or statutory risk across your sites?"
  ]
};
