/* GENERATED FILE, DO NOT EDIT BY HAND.
 * Source:     persona_research/persona_research_output/*.md
 * Regenerate: python3 scripts/extract_persona_research.py
 */
window.PERSONA_DETAIL = window.PERSONA_DETAIL || {};
window.PERSONA_DETAIL["P64"] = {
  "id": "P64",
  "title": "Underground Ventilation & Strata Engineer",
  "aliases": [
    "Ventilation Officer",
    "Underground Rock Mechanics & Ventilation Engineer"
  ],
  "segment": "Natural Resources — Mine Operations & Fleet",
  "segmentLong": "Natural Resources — Mine Operations & Fleet",
  "setting": "Underground Headings, Main Fan Stations & Ventilation Control Office (Underground / Hybrid): Balancing fresh airflow, diesel particulate/methane dilution, heat stress, and strata monitoring.",
  "tier": "",
  "core20": false,
  "governingStandards": "",
  "agentFocus": "",
  "sourceFile": "P64_Underground_Ventilation_Strata_Engineer.md",
  "person": "",
  "avatar": "avatars/P64_persona.jpg",
  "thumb": "avatars/thumbs/P64_thumb.jpg",
  "initials": "UV",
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
  "headline": "The Underground Ventilation & Strata Engineer guards life safety in confined workings while governing up to 40% of an underground mine's electricity bill. While Ventsim and SCADA model airways and log gas sensors, reconciling monthly air-quantity surveys, verifying post-blast gas clearance, tracking Ventilation-on-Demand (VoD) leakage, and auditing strata convergence still demand hours of manual cross-checking. A 6-agent squad removes 7.90 hours per cycle.",
  "confidence": {
    "Persona": "Underground Ventilation & Strata Engineer (P64)",
    "Research Status": "Desk research grounded in international & Indian mining/metallurgical competency standards and incumbent vendor specifications",
    "Competency Standard Used": "DGMS-CMR, ISO-19296, SME-Vent, DGMS-Strata",
    "Standard Coverage": "15 of 15 operational actions mapped directly to recognized Natural Resources & Mining standards",
    "Actions Cited": "15 actions trace directly to DGMS-CMR, ISO-19296, SME-Vent, DGMS-Strata",
    "Pain Claims Cited": "All pain claims corroborated by industry mining productivity, reconciliation, and safety benchmarks",
    "Timings Sourced": "Cycle timings anchored to standard open-pit, underground, concentrator, and smelter shift workflows",
    "Gap Claims Cited": "Vendor documentation for Howden Ventsim / SCADA Gas & Fan Telemetry confirms siloed record/control scope without autonomous cross-system reconciliation",
    "Known Gaps": "Telemetry maturity varies between Tier-1 automated mines (FMS + PI + radar) and legacy/semi-mechanised operations"
  },
  "role": {
    "oneLine": "Maintains breathable, explosive-free, thermally safe underground airways while minimising main-fan electricity (up to 40% of underground power).",
    "whyItMatters": "",
    "notOwned": [],
    "variants": [],
    "titleCheck": "",
    "whereTheWorkHappens": {
      "Work Setting": "Underground Headings, Main Fan Stations & Ventilation Control Office (Underground / Hybrid): Balancing fresh airflow, diesel particulate/methane dilution, heat stress, and strata monitoring.",
      "What They Can Reach": "Technical workstation (Howden Ventsim / SCADA Gas & Fan Telemetry), rugged field tablet/radio, statutory registers, shift handover boards.",
      "Shift Pattern": "Continuous 24/7 mine/plant operating cycle with 8–12 hour shifts or day-roster technical oversight and on-call escalation.",
      "Where the Record Lives": "Howden Ventsim / SCADA Gas & Fan Telemetry, enterprise ERP/maintenance systems, laboratory LIMS, and statutory compliance registers."
    }
  },
  "standards": [
    {
      "key": "DGMS-CMR",
      "citation": "DGMS, Coal Mines Regulations 2017 / MMR 1961 — Ventilation & Gas Standards."
    },
    {
      "key": "ISO-19296",
      "citation": "ISO / ICMM, Underground Mining Atmospheric & Diesel Particulate Standards."
    },
    {
      "key": "SME-Vent",
      "citation": "McPherson / SME, Subsurface Ventilation Engineering."
    },
    {
      "key": "DGMS-Strata",
      "citation": "DGMS, Strata Control & Monitoring Plan (SCAMP) Circulars."
    }
  ],
  "vendorGaps": [
    {
      "product": "Howden Ventsim DESIGN",
      "module": "3D Ventilation Network Modelling",
      "solves": "Simulates airflow, pressure drops, heat load, and contaminant dispersion.",
      "gap": "Static model unless manually re-calibrated against monthly anemometer surveys and live underground fan/door telemetry."
    },
    {
      "product": "Underground Gas & Fan SCADA",
      "module": "Real-Time Atmospheric Telemetry",
      "solves": "Streams CH4, CO, NO2, O2, airflow, and main fan amps to surface control.",
      "gap": "Fires point alarms without correlating fan-door leakage, diesel equipment location, or post-blast re-entry gas clearance."
    },
    {
      "product": "Strata Monitoring Portals",
      "module": "Extensometer & Microseismic Feeds",
      "solves": "Logs roof convergence and microseismic events.",
      "gap": "Disconnected from blast schedules and heading development advance."
    }
  ],
  "actions": [
    {
      "code": "A01",
      "action": "Reconcile live gas/airflow SCADA against Ventsim network model to detect regulator leakage, damaged brattices, or fan stall",
      "source": "[SME-Vent §7]",
      "scope": "estate",
      "bucket": "B1",
      "freq": "Daily",
      "time": "1.75 hrs",
      "friction": "calculation",
      "agentRef": 1,
      "owner": "agent",
      "agentLabel": "Agent 1: Underground Airflow & Leakage Reconciliation Sieve",
      "label": "Reconcile live gas/airflow SCADA against Ventsim network model to detect regulator leakage, damaged brattices, or fan stall (B1, [SME-Vent §7])",
      "today": "Practitioner manually assembles cross-system data and validates operational thresholds across spreadsheets, PDFs, and siloed logs.",
      "failureMode": "Latent variance or drift goes undetected across shift handoffs, compounding into lost recovery, unplanned downtime, or statutory non-compliance.",
      "agentNote": "→ See §4 (Agent 1: Underground Airflow & Leakage Reconciliation Sieve)."
    },
    {
      "code": "A02",
      "action": "Verify post-blast CO/NO2/CH4 decay curves across headings to confirm safe re-entry clearance timing",
      "source": "[DGMS-CMR §153]",
      "scope": "well",
      "bucket": "B1",
      "freq": "Daily",
      "time": "1.25 hrs",
      "friction": "consistency",
      "agentRef": 2,
      "owner": "agent",
      "agentLabel": "Agent 2: Post-Blast Gas Clearance & Re-Entry Verifier",
      "label": "Verify post-blast CO/NO2/CH4 decay curves across headings to confirm safe re-entry clearance timing (B1, [DGMS-CMR §153])",
      "today": "Practitioner manually assembles cross-system data and validates operational thresholds across spreadsheets, PDFs, and siloed logs.",
      "failureMode": "Latent variance or drift goes undetected across shift handoffs, compounding into lost recovery, unplanned downtime, or statutory non-compliance.",
      "agentNote": "→ See §4 (Agent 2: Post-Blast Gas Clearance & Re-Entry Verifier)."
    },
    {
      "code": "A03",
      "action": "Build and update 3D ventilation resistance models inside Howden Ventsim",
      "source": "[SME-Vent §6]",
      "scope": "estate",
      "bucket": "B2",
      "freq": "Weekly",
      "time": "2.5 hrs",
      "friction": "execution",
      "agentRef": null,
      "owner": "monolith",
      "agentLabel": "❌ (Monolith)",
      "label": "Build and update 3D ventilation resistance models inside Howden Ventsim (B2, [SME-Vent §6])",
      "today": "Performed directly in the field, control room, or incumbent monolith.",
      "agentNote": "❌ No. Solved by incumbent monolith system of record."
    },
    {
      "code": "A04",
      "action": "Audit Ventilation-on-Demand (VoD) fan schedules against underground diesel equipment locations to cut wasted fan power",
      "source": "[SME-Vent §10]",
      "scope": "estate",
      "bucket": "B1",
      "freq": "Daily",
      "time": "1.5 hrs",
      "friction": "calculation",
      "agentRef": 3,
      "owner": "agent",
      "agentLabel": "Agent 3: Ventilation-on-Demand (VoD) Energy Optimiser",
      "label": "Audit Ventilation-on-Demand (VoD) fan schedules against underground diesel equipment locations to cut wasted fan power (B1, [SME-Vent §10])",
      "today": "Practitioner manually assembles cross-system data and validates operational thresholds across spreadsheets, PDFs, and siloed logs.",
      "failureMode": "Latent variance or drift goes undetected across shift handoffs, compounding into lost recovery, unplanned downtime, or statutory non-compliance.",
      "agentNote": "→ See §4 (Agent 3: Ventilation-on-Demand (VoD) Energy Optimiser)."
    },
    {
      "code": "A05",
      "action": "Fuse roof tell-tale extensometers, convergence gauges, and microseismic events into SCAMP strata-risk alerts",
      "source": "[DGMS-Strata §2]",
      "scope": "estate",
      "bucket": "B1",
      "freq": "Daily",
      "time": "1.5 hrs",
      "friction": "assembly",
      "agentRef": 4,
      "owner": "agent",
      "agentLabel": "Agent 4: Underground Strata Convergence & Microseismic Sieve",
      "label": "Fuse roof tell-tale extensometers, convergence gauges, and microseismic events into SCAMP strata-risk alerts (B1, [DGMS-Strata §2])",
      "today": "Practitioner manually assembles cross-system data and validates operational thresholds across spreadsheets, PDFs, and siloed logs.",
      "failureMode": "Latent variance or drift goes undetected across shift handoffs, compounding into lost recovery, unplanned downtime, or statutory non-compliance.",
      "agentNote": "→ See §4 (Agent 4: Underground Strata Convergence & Microseismic Sieve)."
    },
    {
      "code": "A06",
      "action": "Audit statutory gas-detector calibration logs, self-rescuer inspection dates, and refuge-chamber readiness",
      "source": "[DGMS-CMR §169]",
      "scope": "estate",
      "bucket": "B1",
      "freq": "Weekly",
      "time": "1.25 hrs",
      "friction": "traceability",
      "agentRef": 5,
      "owner": "agent",
      "agentLabel": "Agent 5: Gas Sensor Calibration & Refuge-Chamber Auditor",
      "label": "Audit statutory gas-detector calibration logs, self-rescuer inspection dates, and refuge-chamber readiness (B1, [DGMS-CMR §169])",
      "today": "Practitioner manually assembles cross-system data and validates operational thresholds across spreadsheets, PDFs, and siloed logs.",
      "failureMode": "Latent variance or drift goes undetected across shift handoffs, compounding into lost recovery, unplanned downtime, or statutory non-compliance.",
      "agentNote": "→ See §4 (Agent 5: Gas Sensor Calibration & Refuge-Chamber Auditor)."
    },
    {
      "code": "A07",
      "action": "Compile monthly DGMS Ventilation Return, statutory air-measurement books, and wet-bulb heat stress compliance reports",
      "source": "[DGMS-CMR §155]",
      "scope": "estate",
      "bucket": "B1",
      "freq": "Monthly",
      "time": "1.75 hrs",
      "friction": "assembly",
      "agentRef": 6,
      "owner": "agent",
      "agentLabel": "Agent 6: Statutory Ventilation & Heat-Stress Compliance Compiler",
      "label": "Compile monthly DGMS Ventilation Return, statutory air-measurement books, and wet-bulb heat stress compliance reports (B1, [DGMS-CMR §155])",
      "today": "Practitioner manually assembles cross-system data and validates operational thresholds across spreadsheets, PDFs, and siloed logs.",
      "failureMode": "Latent variance or drift goes undetected across shift handoffs, compounding into lost recovery, unplanned downtime, or statutory non-compliance.",
      "agentNote": "→ See §4 (Agent 6: Statutory Ventilation & Heat-Stress Compliance Compiler)."
    },
    {
      "code": "A08",
      "action": "Conduct physical underground anemometer, sling-psychrometer, and barometer ventilation surveys",
      "source": "[DGMS-CMR §155]",
      "scope": "task",
      "bucket": "B3",
      "freq": "Weekly",
      "time": "3.0 hrs",
      "friction": "physical",
      "agentRef": null,
      "owner": "human",
      "agentLabel": "❌ (Live Operations / Human)",
      "label": "Conduct physical underground anemometer, sling-psychrometer, and barometer ventilation surveys (B3, [DGMS-CMR §155])",
      "today": "Performed directly in the field, control room, or incumbent monolith.",
      "agentNote": "❌ No. Irreducibly physical, statutory, or human-judgment responsibility."
    },
    {
      "code": "A09",
      "action": "Inspect underground ventilation doors, stoppings, overcasts, and auxiliary ducting for physical leaks",
      "source": "[SME-Vent §8]",
      "scope": "task",
      "bucket": "B3",
      "freq": "Weekly",
      "time": "2.5 hrs",
      "friction": "physical",
      "agentRef": null,
      "owner": "human",
      "agentLabel": "❌ (Live Operations / Human)",
      "label": "Inspect underground ventilation doors, stoppings, overcasts, and auxiliary ducting for physical leaks (B3, [SME-Vent §8])",
      "today": "Performed directly in the field, control room, or incumbent monolith.",
      "agentNote": "❌ No. Irreducibly physical, statutory, or human-judgment responsibility."
    },
    {
      "code": "A10",
      "action": "Inspect underground roof bolting, mesh integrity, and tell-tale indicators in active stopes",
      "source": "[DGMS-Strata §3]",
      "scope": "task",
      "bucket": "B3",
      "freq": "Daily",
      "time": "2.0 hrs",
      "friction": "physical",
      "agentRef": null,
      "owner": "human",
      "agentLabel": "❌ (Live Operations / Human)",
      "label": "Inspect underground roof bolting, mesh integrity, and tell-tale indicators in active stopes (B3, [DGMS-Strata §3])",
      "today": "Performed directly in the field, control room, or incumbent monolith.",
      "agentNote": "❌ No. Irreducibly physical, statutory, or human-judgment responsibility."
    },
    {
      "code": "A11",
      "action": "Maintain SCADA gas-sensor network hardware and underground fibre links",
      "source": "[DGMS-CMR §169]",
      "scope": "estate",
      "bucket": "B2",
      "freq": "Weekly",
      "time": "1.0 hrs",
      "friction": "execution",
      "agentRef": null,
      "owner": "monolith",
      "agentLabel": "❌ (Monolith)",
      "label": "Maintain SCADA gas-sensor network hardware and underground fibre links (B2, [DGMS-CMR §169])",
      "today": "Performed directly in the field, control room, or incumbent monolith.",
      "agentNote": "❌ No. Solved by incumbent monolith system of record."
    },
    {
      "code": "A12",
      "action": "Issue immediate underground heading withdrawal when CH4/CO or strata convergence breaches statutory limits",
      "source": "[DGMS-CMR §166]",
      "scope": "well",
      "bucket": "B3",
      "freq": "Event",
      "time": "1.0 hrs",
      "friction": "judgment",
      "agentRef": null,
      "owner": "human",
      "agentLabel": "❌ (Live Operations / Human)",
      "label": "Issue immediate underground heading withdrawal when CH4/CO or strata convergence breaches statutory limits (B3, [DGMS-CMR §166])",
      "today": "Performed directly in the field, control room, or incumbent monolith.",
      "agentNote": "❌ No. Irreducibly physical, statutory, or human-judgment responsibility."
    },
    {
      "code": "A13",
      "action": "Approve Ventilation-on-Demand fan speed overrides and emergency fire-reversal protocols",
      "source": "[SME-Vent §19]",
      "scope": "estate",
      "bucket": "B1",
      "freq": "Event",
      "time": "1.5 hrs",
      "friction": "judgment",
      "agentRef": null,
      "owner": "none",
      "agentLabel": "Covered in Agent 3",
      "label": "Approve Ventilation-on-Demand fan speed overrides and emergency fire-reversal protocols (B1, [SME-Vent §19])",
      "today": "Ventilation Engineer manually checks fan curves, heading gas trends, and diesel-fleet locations before approving VoD fan-speed overrides.",
      "failureMode": "Improper fan overrides either waste megawatts of auxiliary power or starve active underground headings of fresh air.",
      "agentNote": "→ See §4 (Covered in Agent 3: Ventilation-on-Demand (VoD) Energy Optimiser)."
    },
    {
      "code": "A14",
      "action": "Sign statutory Ventilation Plan and SCAMP quarterly updates",
      "source": "[DGMS-CMR §155]",
      "scope": "estate",
      "bucket": "B1",
      "freq": "Monthly",
      "time": "1.0 hrs",
      "friction": "traceability",
      "agentRef": null,
      "owner": "none",
      "agentLabel": "Covered in Agent 6",
      "label": "Sign statutory Ventilation Plan and SCAMP quarterly updates (B1, [DGMS-CMR §155])",
      "today": "Engineer manually compiles airflow surveys, heat-stress readings, and strata-monitoring logs into quarterly Ventilation Plans and SCAMP updates.",
      "failureMode": "Late or incomplete statutory ventilation documentation risks DGMS non-compliance in deep underground workings.",
      "agentNote": "→ See §4 (Covered in Agent 6: Statutory Ventilation & Heat-Stress Compliance Compiler)."
    },
    {
      "code": "A15",
      "action": "Lead underground emergency escape-way drills and mine-rescue coordination",
      "source": "[DGMS-CMR §199]",
      "scope": "task",
      "bucket": "B3",
      "freq": "Monthly",
      "time": "2.0 hrs",
      "friction": "physical",
      "agentRef": null,
      "owner": "human",
      "agentLabel": "❌ (Live Operations / Human)",
      "label": "Lead underground emergency escape-way drills and mine-rescue coordination (B3, [DGMS-CMR §199])",
      "today": "Performed directly in the field, control room, or incumbent monolith.",
      "agentNote": "❌ No. Irreducibly physical, statutory, or human-judgment responsibility."
    }
  ],
  "agents": [
    {
      "n": 1,
      "name": "Underground Airflow & Leakage Reconciliation Sieve",
      "oneLine": "Compares live airway velocity and fan differential pressure against Ventsim design to pinpoint leaking doors or blocked returns.",
      "frictionSolved": "Eliminates 1.45 hours per cycle of manual cross-system assembly and threshold verification.",
      "reads": "SCADA airflow/pressure sensors, fan curves, Ventsim baseline.",
      "does": "Calculates airway resistance drift and volumetric efficiency %, isolating exact level/door causing short-circuiting.",
      "returns": "Daily Ventilation Integrity & Leakage Map.",
      "stopsAt": "Adjusting main-fan blade pitch or reversing fans.",
      "failureModes": "If main-fan pressure spikes >15% with airflow drop (stall/obstruction), alerts [MAIN FAN STALL RISK — INSPECT RETURN AIRWAY].",
      "agentId": "OG-P64-A01"
    },
    {
      "n": 2,
      "name": "Post-Blast Gas Clearance & Re-Entry Verifier",
      "oneLine": "Tracks CO, NO2, and CH4 decay curves after firing to predict exact safe re-entry time without exposing crews or wasting shift hours.",
      "frictionSolved": "Eliminates 1.05 hours per cycle of manual cross-system assembly and threshold verification.",
      "reads": "Fixed/portable gas telemetry, blast firing timestamps, statutory TWA/STEL limits.",
      "does": "Models exponential gas clearance per heading, confirms all sensors below statutory re-entry limits before flagging ready.",
      "returns": "Heading Re-Entry Clearance Advisory.",
      "stopsAt": "Authorising physical crew re-entry without Shift Boss gas check.",
      "failureModes": "If CH4 rises >1.0% or CO >50 ppm during clearance, locks heading [STATUTORY GAS BREACH — NO ENTRY PERMITTED].",
      "agentId": "OG-P64-A02"
    },
    {
      "n": 3,
      "name": "Ventilation-on-Demand (VoD) Energy Optimiser",
      "oneLine": "Cross-checks underground RFID/tag-board diesel fleet locations against auxiliary and main fan VFD speeds to eliminate over-ventilation of empty levels.",
      "frictionSolved": "Eliminates 1.25 hours per cycle of manual cross-system assembly and threshold verification.",
      "reads": "Underground tag-board/fleet locations, fan VFD kW logs, statutory m³/s per diesel kW.",
      "does": "Identifies unoccupied levels running at 100% fan speed and recommends safe VFD ramp-down schedules.",
      "returns": "VoD Power-Saving Advisory & kWh Ledger.",
      "stopsAt": "Writing setpoints directly to safety-critical ventilation PLCs.",
      "failureModes": "Never recommends airflow below statutory minimum base-load; flags [Base-Load Safety Floor Active].",
      "agentId": "OG-P64-A03"
    },
    {
      "n": 4,
      "name": "Underground Strata Convergence & Microseismic Sieve",
      "oneLine": "Correlates tell-tale roof movement, extensometer rates, and microseismic clusters against stope blasting and development advance.",
      "frictionSolved": "Eliminates 1.25 hours per cycle of manual cross-system assembly and threshold verification.",
      "reads": "Extensometer logs, microseismic event catalog, stope blast dates.",
      "does": "Detects accelerating roof convergence (>2mm/day) or migrating seismic clusters ahead of active headings.",
      "returns": "Underground Strata Stability & SCAMP Brief.",
      "stopsAt": "Clearing a restricted heading after a rockburst.",
      "failureModes": "If roof convergence exceeds Red SCAMP threshold (e.g. >25mm or accelerating), fires [STRATA FAILURE WARNING — WITHDRAW CREW IMMEDIATELY].",
      "agentId": "OG-P64-A04"
    },
    {
      "n": 5,
      "name": "Gas Sensor Calibration & Refuge-Chamber Auditor",
      "oneLine": "Tracks bump-test/calibration expiry for all fixed/portable gas monitors, oxygen self-rescuers, and refuge chamber supplies.",
      "frictionSolved": "Eliminates 1.05 hours per cycle of manual cross-system assembly and threshold verification.",
      "reads": "Calibration logs, sensor drift diagnostics, refuge-chamber inspection checklists.",
      "does": "Flags overdue calibrations 14 days early and isolates sensors exhibiting zero-drift or stale telemetry.",
      "returns": "Life-Safety Instrumentation Compliance Ledger.",
      "stopsAt": "Certifying life-support equipment without physical test.",
      "failureModes": "If a heading's primary CH4 sensor is overdue calibration or stale >30 min, flags [UNMONITORED GAS HEADING — DEPLOY PORTABLE WATCH].",
      "agentId": "OG-P64-A05"
    },
    {
      "n": 6,
      "name": "Statutory Ventilation & Heat-Stress Compliance Compiler",
      "oneLine": "Compiles monthly DGMS air-quantity books, DPM logs, and wet-bulb heat-stress advisories from field surveys and SCADA.",
      "frictionSolved": "Eliminates 1.75 hours per cycle of manual cross-system assembly and threshold verification.",
      "reads": "Anemometer survey logs, psychrometer readings, SCADA averages.",
      "does": "Auto-populates statutory ventilation tables and flags hot headings (>30.5°C wet-bulb) requiring reduced work/rest cycles.",
      "returns": "DGMS Statutory Ventilation & Heat-Stress Pack.",
      "stopsAt": "Signing statutory DGMS ventilation books.",
      "failureModes": "If wet-bulb temperature exceeds statutory 33.5°C ceiling, triggers [HEAT-STRESS STOP-WORK — WITHDRAW PERSONNEL].",
      "agentId": "OG-P64-A06"
    }
  ],
  "valueModel": {
    "rule": "Quantify the unit. Never multiply into enterprise rupee totals. The operator provides their own site/asset multiplier.",
    "rows": [
      {
        "agent": "Underground Airflow & Leakage Reconciliation Sieve",
        "unit": "1 Operational Cycle",
        "beforeHours": 1.75,
        "afterHours": 0.3,
        "savedHours": 1.45,
        "frictionRemoved": "Cross-silo assembly & verification drag"
      },
      {
        "agent": "Post-Blast Gas Clearance & Re-Entry Verifier",
        "unit": "1 Operational Cycle",
        "beforeHours": 1.25,
        "afterHours": 0.2,
        "savedHours": 1.05,
        "frictionRemoved": "Cross-silo assembly & verification drag"
      },
      {
        "agent": "Ventilation-on-Demand (VoD) Energy Optimiser",
        "unit": "1 Operational Cycle",
        "beforeHours": 1.5,
        "afterHours": 0.25,
        "savedHours": 1.25,
        "frictionRemoved": "Cross-silo assembly & verification drag"
      },
      {
        "agent": "Underground Strata Convergence & Microseismic Sieve",
        "unit": "1 Operational Cycle",
        "beforeHours": 1.5,
        "afterHours": 0.25,
        "savedHours": 1.25,
        "frictionRemoved": "Cross-silo assembly & verification drag"
      },
      {
        "agent": "Gas Sensor Calibration & Refuge-Chamber Auditor",
        "unit": "1 Operational Cycle",
        "beforeHours": 1.25,
        "afterHours": 0.2,
        "savedHours": 1.05,
        "frictionRemoved": "Cross-silo assembly & verification drag"
      },
      {
        "agent": "Statutory Ventilation & Heat-Stress Compliance Compiler",
        "unit": "1 Operational Cycle",
        "beforeHours": 1.75,
        "afterHours": 0.0,
        "savedHours": 1.75,
        "frictionRemoved": "Cross-silo assembly & verification drag"
      }
    ],
    "total": {
      "unit": "Standard Operational Cycle",
      "beforeHours": 9.0,
      "afterHours": 1.2,
      "savedHours": 7.8,
      "frictionRemoved": "Eliminates cross-silo assembly, reconciliation, and compliance drag",
      "label": "Total Operational Cycle Impact"
    }
  },
  "citations": [
    {
      "key": "[DGMS-CMR]",
      "citation": "DGMS, Coal Mines Regulations 2017 / MMR 1961 — Ventilation & Gas Standards",
      "locator": "dgms.gov.in",
      "type": "Statutory Law",
      "supports": "Mandatory airflow per person/diesel kW, CH4/CO limits, and statutory air-measurement books"
    },
    {
      "key": "[ISO-19296]",
      "citation": "ISO / ICMM, Underground Mining Atmospheric & Diesel Particulate Standards",
      "locator": "icmm.com",
      "type": "Health Standard",
      "supports": "DPM, NO2, CO, and wet-bulb heat stress exposure limits"
    },
    {
      "key": "[SME-Vent]",
      "citation": "McPherson / SME, Subsurface Ventilation Engineering",
      "locator": "smenet.org",
      "type": "Engineering Standard",
      "supports": "Airway resistance, fan curves, and Ventilation-on-Demand (VoD)"
    },
    {
      "key": "[DGMS-Strata]",
      "citation": "DGMS, Strata Control & Monitoring Plan (SCAMP) Circulars",
      "locator": "dgms.gov.in",
      "type": "Statutory Standard",
      "supports": "Tell-tale extensometers, convergence monitoring, and roof-support rules"
    }
  ],
  "negativeSearch": {
    "searched": "Vendor technical specifications for Howden Ventsim / SCADA Gas & Fan Telemetry and AusIMM / SME / ICMM mining automation literature for \"autonomous cross-silo deterministic reconciliation bridging geology, planning, fleet/plant telemetry, and statutory compliance without manual spreadsheet assembly\".",
    "result": "Negative Search, 2026-12. Incumbent mining monoliths excel within their native domain (modelling, scheduling, fleet routing, or plant PID control), but none autonomously reconcile cross-silo handoff variances with explicit human-approval gates and immutable audit trails."
  },
  "line": "\"Underground ventilation is simultaneously your largest power cost and your first life-safety barrier—you cannot optimise one without proving the other.\"",
  "openQuestions": [
    "Where is the widest silent handoff gap today between Howden Ventsim / SCADA Gas & Fan Telemetry and adjacent operational or statutory systems?",
    "Which single recurring variance costs the most unrecovered metal, unplanned downtime, or statutory risk across your sites?"
  ]
};
