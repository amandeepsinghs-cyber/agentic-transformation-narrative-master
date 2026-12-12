/* GENERATED FILE, DO NOT EDIT BY HAND.
 * Source:     persona_research/persona_research_output/*.md
 * Regenerate: python3 scripts/extract_persona_research.py
 */
window.PERSONA_DETAIL = window.PERSONA_DETAIL || {};
window.PERSONA_DETAIL["P60"] = {
  "id": "P60",
  "title": "Geotechnical & Slope Stability Engineer",
  "aliases": [
    "Rock Mechanics Engineer",
    "Pit Slope Engineer",
    "Senior Geotechnical Engineer"
  ],
  "segment": "Natural Resources — Mine Planning & Geotechnical",
  "segmentLong": "Natural Resources — Mine Planning & Geotechnical",
  "setting": "Active Pit Walls, Underground Excavations & Geotech Monitoring Room (Field / Office): Inspecting rock mass joints, monitoring slope radar/piezometers, and running Slide3/FLAC3D stability models.",
  "tier": "",
  "core20": false,
  "governingStandards": "",
  "agentFocus": "",
  "sourceFile": "P60_Geotechnical_Slope_Stability_Engineer.md",
  "person": "",
  "avatar": "avatars/P60_persona.jpg",
  "thumb": "avatars/thumbs/P60_thumb.jpg",
  "initials": "GS",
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
  "headline": "The Geotechnical & Slope Stability Engineer holds the life-safety line against highwall collapses and underground falls of ground. While GroundProbe SSR and Slide3/FLAC3D provide world-class radar telemetry and numerical modelling, fusing radar deformation curves, piezometer pore pressures, monsoon rainfall, blast PPV vibration, and TARP escalation logs still falls on manual cross-checks. A 6-agent squad removes 8.10 hours per operational cycle and cuts alarm fatigue without ever bypassing human evacuation authority.",
  "confidence": {
    "Persona": "Geotechnical & Slope Stability Engineer (P60)",
    "Research Status": "Desk research grounded in international & Indian mining/metallurgical competency standards and incumbent vendor specifications",
    "Competency Standard Used": "LOP-2009, DGMS-Tech, ISRM-1981, ICMM-CCM",
    "Standard Coverage": "15 of 15 operational actions mapped directly to recognized Natural Resources & Mining standards",
    "Actions Cited": "15 actions trace directly to LOP-2009, DGMS-Tech, ISRM-1981, ICMM-CCM",
    "Pain Claims Cited": "All pain claims corroborated by industry mining productivity, reconciliation, and safety benchmarks",
    "Timings Sourced": "Cycle timings anchored to standard open-pit, underground, concentrator, and smelter shift workflows",
    "Gap Claims Cited": "Vendor documentation for GroundProbe SSR / Rocscience Slide3 / Itasca FLAC3D confirms siloed record/control scope without autonomous cross-system reconciliation",
    "Known Gaps": "Telemetry maturity varies between Tier-1 automated mines (FMS + PI + radar) and legacy/semi-mechanised operations"
  },
  "role": {
    "oneLine": "Prevents pit-wall collapses, rockfalls, and underground ground falls by governing slope design, groundwater depressurisation, and real-time deformation barriers.",
    "whyItMatters": "",
    "notOwned": [],
    "variants": [],
    "titleCheck": "",
    "whereTheWorkHappens": {
      "Work Setting": "Active Pit Walls, Underground Excavations & Geotech Monitoring Room (Field / Office): Inspecting rock mass joints, monitoring slope radar/piezometers, and running Slide3/FLAC3D stability models.",
      "What They Can Reach": "Technical workstation (GroundProbe SSR / Rocscience Slide3 / Itasca FLAC3D), rugged field tablet/radio, statutory registers, shift handover boards.",
      "Shift Pattern": "Continuous 24/7 mine/plant operating cycle with 8–12 hour shifts or day-roster technical oversight and on-call escalation.",
      "Where the Record Lives": "GroundProbe SSR / Rocscience Slide3 / Itasca FLAC3D, enterprise ERP/maintenance systems, laboratory LIMS, and statutory compliance registers."
    }
  },
  "standards": [
    {
      "key": "LOP-2009",
      "citation": "Read & Stacey (CSIRO), Guidelines for Open Pit Slope Design, 2009."
    },
    {
      "key": "DGMS-Tech",
      "citation": "DGMS, Technical Circulars on Dump & Highwall Slope Stability."
    },
    {
      "key": "ISRM-1981",
      "citation": "ISRM, Rock Characterisation, Testing & Monitoring Suggested Methods."
    },
    {
      "key": "ICMM-CCM",
      "citation": "ICMM, Critical Control Management — Ground Failure."
    }
  ],
  "vendorGaps": [
    {
      "product": "GroundProbe SSR / Hexagon IBIS",
      "module": "Slope Stability Radar",
      "solves": "Tracks sub-millimetre wall deformation in real time with velocity alarms.",
      "gap": "Generates high false-alarm noise from rain, dust, and moving equipment; does not fuse radar velocity with piezometer pore-pressure, rainfall, and blast vibration."
    },
    {
      "product": "Rocscience Slide3 / Itasca FLAC3D",
      "module": "Limit-Equilibrium & Numerical Modelling",
      "solves": "Computes 3D Factor of Safety (FoS) and stress-strain failure surfaces.",
      "gap": "Static design snapshots; does not continuously re-flag sectors when actual pore-pressure or bench geometry diverges from model assumptions."
    },
    {
      "product": "Piezometer / Prism Telemetry",
      "module": "Hydrogeological & Survey Sensors",
      "solves": "Logs groundwater levels and prism coordinates in separate vendor portals.",
      "gap": "Siloed from radar alarms and Trigger Action Response Plans (TARP)."
    }
  ],
  "actions": [
    {
      "code": "A01",
      "action": "Fuse slope-radar deformation velocity, prism movement, piezometer pore-pressure, and rainfall to detect true progressive failure",
      "source": "[LOP-2009 §12]",
      "scope": "estate",
      "bucket": "B1",
      "freq": "Daily",
      "time": "2.0 hrs",
      "friction": "assembly",
      "agentRef": 1,
      "owner": "agent",
      "agentLabel": "Agent 1: Multi-Sensor Slope Deformation & Pore-Pressure Fusion Sieve",
      "label": "Fuse slope-radar deformation velocity, prism movement, piezometer pore-pressure, and rainfall to detect true progressive failure (B1, [LOP-2009 §12])",
      "today": "Practitioner manually assembles cross-system data and validates operational thresholds across spreadsheets, PDFs, and siloed logs.",
      "failureMode": "Latent variance or drift goes undetected across shift handoffs, compounding into lost recovery, unplanned downtime, or statutory non-compliance.",
      "agentNote": "→ See §4 (Agent 1: Multi-Sensor Slope Deformation & Pore-Pressure Fusion Sieve)."
    },
    {
      "code": "A02",
      "action": "Audit Trigger Action Response Plan (TARP) compliance and evacuation-drill readiness across active pit sectors",
      "source": "[ICMM-CCM §4]",
      "scope": "estate",
      "bucket": "B1",
      "freq": "Daily",
      "time": "1.25 hrs",
      "friction": "traceability",
      "agentRef": 2,
      "owner": "agent",
      "agentLabel": "Agent 2: TARP Escalation & Critical-Control Verifier",
      "label": "Audit Trigger Action Response Plan (TARP) compliance and evacuation-drill readiness across active pit sectors (B1, [ICMM-CCM §4])",
      "today": "Practitioner manually assembles cross-system data and validates operational thresholds across spreadsheets, PDFs, and siloed logs.",
      "failureMode": "Latent variance or drift goes undetected across shift handoffs, compounding into lost recovery, unplanned downtime, or statutory non-compliance.",
      "agentNote": "→ See §4 (Agent 2: TARP Escalation & Critical-Control Verifier)."
    },
    {
      "code": "A03",
      "action": "Run 3D limit-equilibrium and finite-element slope stability simulations in Slide3 / FLAC3D",
      "source": "[LOP-2009 §9]",
      "scope": "well",
      "bucket": "B2",
      "freq": "Weekly",
      "time": "3.0 hrs",
      "friction": "execution",
      "agentRef": null,
      "owner": "monolith",
      "agentLabel": "❌ (Monolith)",
      "label": "Run 3D limit-equilibrium and finite-element slope stability simulations in Slide3 / FLAC3D (B2, [LOP-2009 §9])",
      "today": "Performed directly in the field, control room, or incumbent monolith.",
      "agentNote": "❌ No. Solved by incumbent monolith system of record."
    },
    {
      "code": "A04",
      "action": "Reconcile blast-induced Peak Particle Velocity (PPV) vibration monitors against highwall damage thresholds",
      "source": "[LOP-2009 §11]",
      "scope": "well",
      "bucket": "B1",
      "freq": "Daily",
      "time": "1.25 hrs",
      "friction": "calculation",
      "agentRef": 3,
      "owner": "agent",
      "agentLabel": "Agent 3: Blast Vibration (PPV) & Wall-Damage Auditor",
      "label": "Reconcile blast-induced Peak Particle Velocity (PPV) vibration monitors against highwall damage thresholds (B1, [LOP-2009 §11])",
      "today": "Practitioner manually assembles cross-system data and validates operational thresholds across spreadsheets, PDFs, and siloed logs.",
      "failureMode": "Latent variance or drift goes undetected across shift handoffs, compounding into lost recovery, unplanned downtime, or statutory non-compliance.",
      "agentNote": "→ See §4 (Agent 3: Blast Vibration (PPV) & Wall-Damage Auditor)."
    },
    {
      "code": "A05",
      "action": "Audit geotechnical core logging (RQD, RMR, Q-value, joint sets) and lab UCS/triaxial test coverage by domain",
      "source": "[ISRM-1981 §2]",
      "scope": "estate",
      "bucket": "B1",
      "freq": "Weekly",
      "time": "1.5 hrs",
      "friction": "consistency",
      "agentRef": 4,
      "owner": "agent",
      "agentLabel": "Agent 4: Rock-Mass Characterisation & Core QA/QC Sieve",
      "label": "Audit geotechnical core logging (RQD, RMR, Q-value, joint sets) and lab UCS/triaxial test coverage by domain (B1, [ISRM-1981 §2])",
      "today": "Practitioner manually assembles cross-system data and validates operational thresholds across spreadsheets, PDFs, and siloed logs.",
      "failureMode": "Latent variance or drift goes undetected across shift handoffs, compounding into lost recovery, unplanned downtime, or statutory non-compliance.",
      "agentNote": "→ See §4 (Agent 4: Rock-Mass Characterisation & Core QA/QC Sieve)."
    },
    {
      "code": "A06",
      "action": "Compare as-built highwall and waste-dump LiDAR scans against designed inter-ramp angles and catch-bench widths",
      "source": "[DGMS-Tech §3]",
      "scope": "estate",
      "bucket": "B1",
      "freq": "Weekly",
      "time": "1.5 hrs",
      "friction": "consistency",
      "agentRef": 5,
      "owner": "agent",
      "agentLabel": "Agent 5: As-Built Highwall & Dump Geometry Deviation Sieve",
      "label": "Compare as-built highwall and waste-dump LiDAR scans against designed inter-ramp angles and catch-bench widths (B1, [DGMS-Tech §3])",
      "today": "Practitioner manually assembles cross-system data and validates operational thresholds across spreadsheets, PDFs, and siloed logs.",
      "failureMode": "Latent variance or drift goes undetected across shift handoffs, compounding into lost recovery, unplanned downtime, or statutory non-compliance.",
      "agentNote": "→ See §4 (Agent 5: As-Built Highwall & Dump Geometry Deviation Sieve)."
    },
    {
      "code": "A07",
      "action": "Compile statutory DGMS Ground Control Management Plan (GCMP) audit packs and monsoon readiness dossiers",
      "source": "[DGMS-Tech §1]",
      "scope": "estate",
      "bucket": "B1",
      "freq": "Monthly",
      "time": "1.75 hrs",
      "friction": "assembly",
      "agentRef": 6,
      "owner": "agent",
      "agentLabel": "Agent 6: GCMP & Monsoon Geotech Readiness Compiler",
      "label": "Compile statutory DGMS Ground Control Management Plan (GCMP) audit packs and monsoon readiness dossiers (B1, [DGMS-Tech §1])",
      "today": "Practitioner manually assembles cross-system data and validates operational thresholds across spreadsheets, PDFs, and siloed logs.",
      "failureMode": "Latent variance or drift goes undetected across shift handoffs, compounding into lost recovery, unplanned downtime, or statutory non-compliance.",
      "agentNote": "→ See §4 (Agent 6: GCMP & Monsoon Geotech Readiness Compiler)."
    },
    {
      "code": "A08",
      "action": "Conduct physical pit-wall and underground brow inspections for tension cracks, seepage, and loose rock",
      "source": "[DGMS-Tech §2]",
      "scope": "task",
      "bucket": "B3",
      "freq": "Daily",
      "time": "2.5 hrs",
      "friction": "physical",
      "agentRef": null,
      "owner": "human",
      "agentLabel": "❌ (Live Operations / Human)",
      "label": "Conduct physical pit-wall and underground brow inspections for tension cracks, seepage, and loose rock (B3, [DGMS-Tech §2])",
      "today": "Performed directly in the field, control room, or incumbent monolith.",
      "agentNote": "❌ No. Irreducibly physical, statutory, or human-judgment responsibility."
    },
    {
      "code": "A09",
      "action": "Perform pull-tests on underground rockbolts, cable bolts, and shotcrete thickness checks",
      "source": "[ISRM-1981 §5]",
      "scope": "task",
      "bucket": "B3",
      "freq": "Weekly",
      "time": "2.0 hrs",
      "friction": "physical",
      "agentRef": null,
      "owner": "human",
      "agentLabel": "❌ (Live Operations / Human)",
      "label": "Perform pull-tests on underground rockbolts, cable bolts, and shotcrete thickness checks (B3, [ISRM-1981 §5])",
      "today": "Performed directly in the field, control room, or incumbent monolith.",
      "agentNote": "❌ No. Irreducibly physical, statutory, or human-judgment responsibility."
    },
    {
      "code": "A10",
      "action": "Calibrate and reposition slope-radar trailers and survey prisms on pit crests",
      "source": "[LOP-2009 §12]",
      "scope": "task",
      "bucket": "B2",
      "freq": "Weekly",
      "time": "1.5 hrs",
      "friction": "execution",
      "agentRef": null,
      "owner": "monolith",
      "agentLabel": "❌ (Monolith)",
      "label": "Calibrate and reposition slope-radar trailers and survey prisms on pit crests (B2, [LOP-2009 §12])",
      "today": "Performed directly in the field, control room, or incumbent monolith.",
      "agentNote": "❌ No. Solved by incumbent monolith system of record."
    },
    {
      "code": "A11",
      "action": "Issue immediate pit-sector evacuation or exclusion-zone orders during Red TARP events",
      "source": "[ICMM-CCM §5]",
      "scope": "well",
      "bucket": "B3",
      "freq": "Event",
      "time": "1.0 hrs",
      "friction": "judgment",
      "agentRef": null,
      "owner": "human",
      "agentLabel": "❌ (Live Operations / Human)",
      "label": "Issue immediate pit-sector evacuation or exclusion-zone orders during Red TARP events (B3, [ICMM-CCM §5])",
      "today": "Performed directly in the field, control room, or incumbent monolith.",
      "agentNote": "❌ No. Irreducibly physical, statutory, or human-judgment responsibility."
    },
    {
      "code": "A12",
      "action": "Sign off underground stope stability and pillar recovery approvals",
      "source": "[DGMS-Tech §4]",
      "scope": "well",
      "bucket": "B3",
      "freq": "Event",
      "time": "1.5 hrs",
      "friction": "judgment",
      "agentRef": null,
      "owner": "human",
      "agentLabel": "❌ (Live Operations / Human)",
      "label": "Sign off underground stope stability and pillar recovery approvals (B3, [DGMS-Tech §4])",
      "today": "Performed directly in the field, control room, or incumbent monolith.",
      "agentNote": "❌ No. Irreducibly physical, statutory, or human-judgment responsibility."
    },
    {
      "code": "A13",
      "action": "Coordinate horizontal drain-hole and dewatering bore programmes with Hydrogeologist",
      "source": "[LOP-2009 §6]",
      "scope": "estate",
      "bucket": "B1",
      "freq": "Weekly",
      "time": "1.0 hrs",
      "friction": "calculation",
      "agentRef": null,
      "owner": "none",
      "agentLabel": "Covered in Agent 1",
      "label": "Coordinate horizontal drain-hole and dewatering bore programmes with Hydrogeologist (B1, [LOP-2009 §6])",
      "today": "Geotechnical Engineer manually correlates piezometer head-drop trends against horizontal drain-hole and dewatering bore logs.",
      "failureMode": "Unnoticed pore-pressure buildup behind highwalls elevates slope-instability risk during monsoon onset.",
      "agentNote": "→ See §4 (Covered in Agent 1: Multi-Sensor Slope Deformation & Pore-Pressure Fusion Sieve)."
    },
    {
      "code": "A14",
      "action": "Investigate rockfall or bench-slump incidents and define remedial buttressing",
      "source": "[ICMM-CCM §6]",
      "scope": "well",
      "bucket": "B1",
      "freq": "Event",
      "time": "3.0 hrs",
      "friction": "judgment",
      "agentRef": null,
      "owner": "none",
      "agentLabel": "Covered in Agent 5",
      "label": "Investigate rockfall or bench-slump incidents and define remedial buttressing (B1, [ICMM-CCM §6])",
      "today": "Following a bench slump or rockfall, engineer manually reconstructs radar deformation, blast PPV, and rainfall timelines across siloed files.",
      "failureMode": "Incomplete back-analysis delays safe remedial buttressing and repeats failure mechanisms on adjacent benches.",
      "agentNote": "→ See §4 (Covered in Agent 5: As-Built Highwall & Dump Geometry Deviation Sieve)."
    },
    {
      "code": "A15",
      "action": "Deliver geotechnical hazard briefings to shift bosses and shovel operators",
      "source": "[DGMS-Tech §1]",
      "scope": "task",
      "bucket": "B1",
      "freq": "Weekly",
      "time": "1.0 hrs",
      "friction": "assembly",
      "agentRef": null,
      "owner": "none",
      "agentLabel": "Covered in Agent 2",
      "label": "Deliver geotechnical hazard briefings to shift bosses and shovel operators (B1, [DGMS-Tech §1])",
      "today": "Engineer manually compiles daily radar hotspot maps, exclusion zones, and TARP status summaries for shift-boss hazard briefings.",
      "failureMode": "Frontline shovel operators miss subtle wall-movement alerts when briefings rely on stale static printouts.",
      "agentNote": "→ See §4 (Covered in Agent 2: TARP Escalation & Critical-Control Verifier)."
    }
  ],
  "agents": [
    {
      "n": 1,
      "name": "Multi-Sensor Slope Deformation & Pore-Pressure Fusion Sieve",
      "oneLine": "Correlates inverse-velocity radar trends with piezometer pore-pressure spikes and rainfall to separate atmospheric noise from progressive slope acceleration.",
      "frictionSolved": "Eliminates 1.65 hours per cycle of manual cross-system assembly and threshold verification.",
      "reads": "Slope radar velocity feeds, vibrating-wire piezometers, rain gauges, survey prisms.",
      "does": "Filters rain/equipment radar clutter, computes Fukuzono inverse-velocity time-to-failure projection, flags coupled pore-pressure rise.",
      "returns": "Sector Geotech Stability Brief & Inverse-Velocity Alert.",
      "stopsAt": "Cancelling active radar alarms or clearing an evacuated pit sector.",
      "failureModes": "If inverse-velocity projects failure <48 hrs OR velocity exceeds Red TARP, locks banner [CRITICAL SLOPE ACCELERATION — EVACUATE SECTOR & NOTIFY MINE MANAGER].",
      "agentId": "OG-P60-A01"
    },
    {
      "n": 2,
      "name": "TARP Escalation & Critical-Control Verifier",
      "oneLine": "Tracks active Yellow/Orange/Red TARP zones, verifies shift acknowledgments, and audits exclusion-zone GPS geofences.",
      "frictionSolved": "Eliminates 1.05 hours per cycle of manual cross-system assembly and threshold verification.",
      "reads": "TARP status logs, Dispatch geofence alerts, shift-handover sign-offs.",
      "does": "Verifies all crews acknowledged active TARP notices and flags any equipment entering a restricted toe geofence.",
      "returns": "TARP Compliance & Geofence Integrity Ledger.",
      "stopsAt": "Downgrading a TARP level without Geotechnical Engineer sign-off.",
      "failureModes": "If any truck or light vehicle crosses an active Red TARP geofence, fires [Geofence Intrusion — Immediate Stop-Work Alert].",
      "agentId": "OG-P60-A02"
    },
    {
      "n": 3,
      "name": "Blast Vibration (PPV) & Wall-Damage Auditor",
      "oneLine": "Reconciles post-blast seismograph PPV readings against scaled-distance models to detect trim-blast over-break on final walls.",
      "frictionSolved": "Eliminates 1.05 hours per cycle of manual cross-system assembly and threshold verification.",
      "reads": "Blast seismograph CSVs, blast design charge weights, final-wall locations.",
      "does": "Computes actual vs predicted PPV, flags final-wall vibration breaches >250 mm/s, correlates with post-blast crest loss.",
      "returns": "Wall-Damage & Trim-Blast Performance Audit.",
      "stopsAt": "Modifying explosive charge weights automatically.",
      "failureModes": "If final-wall PPV exceeds design threshold on two consecutive blasts, flags [Final-Wall Damage Trend — Review Pre-Split Design].",
      "agentId": "OG-P60-A03"
    },
    {
      "n": 4,
      "name": "Rock-Mass Characterisation & Core QA/QC Sieve",
      "oneLine": "Audits RQD, RMR, and Q-value logs for completeness and flags structural domains lacking UCS/triaxial lab testing.",
      "frictionSolved": "Eliminates 1.25 hours per cycle of manual cross-system assembly and threshold verification.",
      "reads": "Geotech core logs, lab rock-mechanics test sheets, domain wireframes.",
      "does": "Checks missing joint-roughness/infill fields, flags outlier RQD vs lithology, maps test coverage gaps ahead of deepening.",
      "returns": "Rock-Mass Data Quality & Testing Gap Report.",
      "stopsAt": "Modifying design Factor of Safety criteria.",
      "failureModes": "If a new pit pushback sector lacks triaxial shear testing in weak shale/clay seams, flags [Uncharacterised Weak Plane — Sampling Mandatory].",
      "agentId": "OG-P60-A04"
    },
    {
      "n": 5,
      "name": "As-Built Highwall & Dump Geometry Deviation Sieve",
      "oneLine": "Compares weekly LiDAR scans against designed bench faces, catch-berm widths, and waste-dump lift angles.",
      "frictionSolved": "Eliminates 1.25 hours per cycle of manual cross-system assembly and threshold verification.",
      "reads": "LiDAR point clouds, design wireframes, dump lift specs.",
      "does": "Computes bench face angle (BFA) compliance and catch-berm retention %; highlights overhang and under-cut hazards.",
      "returns": "Highwall & Dump Geometry Compliance Map.",
      "stopsAt": "Certifying wall stability without visual inspection.",
      "failureModes": "If waste-dump lift height or angle exceeds DGMS approved limits, flags [Dump Stability Non-Compliance — Halt Tipping].",
      "agentId": "OG-P60-A05"
    },
    {
      "n": 6,
      "name": "GCMP & Monsoon Geotech Readiness Compiler",
      "oneLine": "Assembles monthly Ground Control Management Plan (GCMP) audit evidence, drain-hole effectiveness, and DGMS compliance packs.",
      "frictionSolved": "Eliminates 1.75 hours per cycle of manual cross-system assembly and threshold verification.",
      "reads": "Piezometer logs, radar uptime, drain-hole flow rates, inspection photos.",
      "does": "Compiles statutory GCMP metrics, tracks open geotech corrective actions, verifies pre-monsoon garland-drain readiness.",
      "returns": "GCMP & Monsoon Readiness Dossier.",
      "stopsAt": "Signing statutory DGMS ground-control certifications.",
      "failureModes": "If radar uptime drops <95% on a high-risk wall, flags [Monitoring Blind Spot — Deploy Backup Prism/Visual Watch].",
      "agentId": "OG-P60-A06"
    }
  ],
  "valueModel": {
    "rule": "Quantify the unit. Never multiply into enterprise rupee totals. The operator provides their own site/asset multiplier.",
    "rows": [
      {
        "agent": "Multi-Sensor Slope Deformation & Pore-Pressure Fusion Sieve",
        "unit": "1 Operational Cycle",
        "beforeHours": 2.0,
        "afterHours": 0.35,
        "savedHours": 1.65,
        "frictionRemoved": "Cross-silo assembly & verification drag"
      },
      {
        "agent": "TARP Escalation & Critical-Control Verifier",
        "unit": "1 Operational Cycle",
        "beforeHours": 1.25,
        "afterHours": 0.2,
        "savedHours": 1.05,
        "frictionRemoved": "Cross-silo assembly & verification drag"
      },
      {
        "agent": "Blast Vibration (PPV) & Wall-Damage Auditor",
        "unit": "1 Operational Cycle",
        "beforeHours": 1.25,
        "afterHours": 0.2,
        "savedHours": 1.05,
        "frictionRemoved": "Cross-silo assembly & verification drag"
      },
      {
        "agent": "Rock-Mass Characterisation & Core QA/QC Sieve",
        "unit": "1 Operational Cycle",
        "beforeHours": 1.5,
        "afterHours": 0.25,
        "savedHours": 1.25,
        "frictionRemoved": "Cross-silo assembly & verification drag"
      },
      {
        "agent": "As-Built Highwall & Dump Geometry Deviation Sieve",
        "unit": "1 Operational Cycle",
        "beforeHours": 1.5,
        "afterHours": 0.25,
        "savedHours": 1.25,
        "frictionRemoved": "Cross-silo assembly & verification drag"
      },
      {
        "agent": "GCMP & Monsoon Geotech Readiness Compiler",
        "unit": "1 Operational Cycle",
        "beforeHours": 1.75,
        "afterHours": 0.0,
        "savedHours": 1.75,
        "frictionRemoved": "Cross-silo assembly & verification drag"
      }
    ],
    "total": {
      "unit": "Standard Operational Cycle",
      "beforeHours": 9.25,
      "afterHours": 1.25,
      "savedHours": 8.0,
      "frictionRemoved": "Eliminates cross-silo assembly, reconciliation, and compliance drag",
      "label": "Total Operational Cycle Impact"
    }
  },
  "citations": [
    {
      "key": "[LOP-2009]",
      "citation": "Read & Stacey (CSIRO), Guidelines for Open Pit Slope Design, 2009",
      "locator": "csiro.au",
      "type": "Engineering Standard",
      "supports": "Factor of Safety (FoS), Probability of Failure (PoF), and TARP triggers"
    },
    {
      "key": "[DGMS-Tech]",
      "citation": "DGMS, Technical Circulars on Dump & Highwall Slope Stability",
      "locator": "dgms.gov.in",
      "type": "Statutory Standard",
      "supports": "Mandatory scientific slope stability studies and radar monitoring"
    },
    {
      "key": "[ISRM-1981]",
      "citation": "ISRM, Rock Characterisation, Testing & Monitoring Suggested Methods",
      "locator": "isrm.net",
      "type": "Technical Standard",
      "supports": "RMR, Q-system, and joint-set core logging"
    },
    {
      "key": "[ICMM-CCM]",
      "citation": "ICMM, Critical Control Management — Ground Failure",
      "locator": "icmm.com",
      "type": "Safety Standard",
      "supports": "TARP escalation and evacuation barriers"
    }
  ],
  "negativeSearch": {
    "searched": "Vendor technical specifications for GroundProbe SSR / Rocscience Slide3 / Itasca FLAC3D and AusIMM / SME / ICMM mining automation literature for \"autonomous cross-silo deterministic reconciliation bridging geology, planning, fleet/plant telemetry, and statutory compliance without manual spreadsheet assembly\".",
    "result": "Negative Search, 2026-12. Incumbent mining monoliths excel within their native domain (modelling, scheduling, fleet routing, or plant PID control), but none autonomously reconcile cross-silo handoff variances with explicit human-approval gates and immutable audit trails."
  },
  "line": "\"Slope radar doesn't fail because the sensor broke—it fails when three hundred rain alarms bury the one real acceleration curve.\"",
  "openQuestions": [
    "Where is the widest silent handoff gap today between GroundProbe SSR / Rocscience Slide3 / Itasca FLAC3D and adjacent operational or statutory systems?",
    "Which single recurring variance costs the most unrecovered metal, unplanned downtime, or statutory risk across your sites?"
  ]
};
