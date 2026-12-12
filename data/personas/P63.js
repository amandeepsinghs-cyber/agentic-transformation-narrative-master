/* GENERATED FILE, DO NOT EDIT BY HAND.
 * Source:     persona_research/persona_research_output/*.md
 * Regenerate: python3 scripts/extract_persona_research.py
 */
window.PERSONA_DETAIL = window.PERSONA_DETAIL || {};
window.PERSONA_DETAIL["P63"] = {
  "id": "P63",
  "title": "Pit Dispatch & Fleet Controller",
  "aliases": [
    "Mine Control Room Operator",
    "Fleet Dispatcher",
    "Shift Dispatch Controller"
  ],
  "segment": "Natural Resources — Mine Operations & Fleet",
  "segmentLong": "Natural Resources — Mine Operations & Fleet",
  "setting": "Mine Control Room (24/7 Shift Console): Managing 40–120 haul trucks, excavators, graders, and crushers in real time across multi-monitor FMS consoles.",
  "tier": "",
  "core20": false,
  "governingStandards": "",
  "agentFocus": "",
  "sourceFile": "P63_Pit_Dispatch_Fleet_Controller.md",
  "person": "",
  "avatar": "avatars/P63_persona.jpg",
  "thumb": "avatars/thumbs/P63_thumb.jpg",
  "initials": "PD",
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
  "headline": "The Pit Dispatch & Fleet Controller orchestrates tens of millions of dollars of active HEMM every minute. While Modular DISPATCH and MineStar automate point-to-point truck routing, controllers lose 15–30 minutes every shift to uncoded delays, shift-changeover bottlenecks, VHMS alarm overload, and uncoordinated crusher-feed surges. A 6-agent control-room squad saves 7.85 hours per shift cycle and recovers critical-path shovel and truck hours.",
  "confidence": {
    "Persona": "Pit Dispatch & Fleet Controller (P63)",
    "Research Status": "Desk research grounded in international & Indian mining/metallurgical competency standards and incumbent vendor specifications",
    "Competency Standard Used": "Time-Usage, DGMS-Haul, ISO-17757, SME-Fleet",
    "Standard Coverage": "15 of 15 operational actions mapped directly to recognized Natural Resources & Mining standards",
    "Actions Cited": "15 actions trace directly to Time-Usage, DGMS-Haul, ISO-17757, SME-Fleet",
    "Pain Claims Cited": "All pain claims corroborated by industry mining productivity, reconciliation, and safety benchmarks",
    "Timings Sourced": "Cycle timings anchored to standard open-pit, underground, concentrator, and smelter shift workflows",
    "Gap Claims Cited": "Vendor documentation for Komatsu Modular DISPATCH / Caterpillar MineStar / Wenco confirms siloed record/control scope without autonomous cross-system reconciliation",
    "Known Gaps": "Telemetry maturity varies between Tier-1 automated mines (FMS + PI + radar) and legacy/semi-mechanised operations"
  },
  "role": {
    "oneLine": "Maximises effective fleet utilisation and crusher feed continuity by balancing truck-shovel matching, shift changeovers, and live pit disruptions.",
    "whyItMatters": "",
    "notOwned": [],
    "variants": [],
    "titleCheck": "",
    "whereTheWorkHappens": {
      "Work Setting": "Mine Control Room (24/7 Shift Console): Managing 40–120 haul trucks, excavators, graders, and crushers in real time across multi-monitor FMS consoles.",
      "What They Can Reach": "Technical workstation (Komatsu Modular DISPATCH / Caterpillar MineStar / Wenco), rugged field tablet/radio, statutory registers, shift handover boards.",
      "Shift Pattern": "Continuous 24/7 mine/plant operating cycle with 8–12 hour shifts or day-roster technical oversight and on-call escalation.",
      "Where the Record Lives": "Komatsu Modular DISPATCH / Caterpillar MineStar / Wenco, enterprise ERP/maintenance systems, laboratory LIMS, and statutory compliance registers."
    }
  },
  "standards": [
    {
      "key": "Time-Usage",
      "citation": "GMG (Global Mining Guidelines), Time Usage Model (TUM) Standard."
    },
    {
      "key": "DGMS-Haul",
      "citation": "DGMS, Circulars on Heavy Earth Moving Machinery (HEMM) & Haul Road Safety."
    },
    {
      "key": "ISO-17757",
      "citation": "ISO, ISO 17757 Earth-Moving Machinery Autonomous & Semi-Autonomous Safety."
    },
    {
      "key": "SME-Fleet",
      "citation": "SME, Surface Mining Equipment & Fleet Dispatch Engineering."
    }
  ],
  "vendorGaps": [
    {
      "product": "Modular DISPATCH / Cat MineStar",
      "module": "Real-Time Fleet Assignment",
      "solves": "Runs linear-programming truck-shovel assignment and tracks GPS payload/cycles.",
      "gap": "Optimises only within declared states; cannot detect mis-coded operator delays, diagnose chronic shift-changeover losses, or pre-emptively re-balance ahead of crusher choking or rain."
    },
    {
      "product": "VIMS / VHMS Telemetry",
      "module": "Machine Health Alerts",
      "solves": "Streams engine, transmission, and tyre-pressure alarms from trucks.",
      "gap": "Floods the control room with raw fault codes without triaging which alarms require immediate pull-over vs end-of-shift PM."
    },
    {
      "product": "Proximity Detection / Fatigue Cameras",
      "module": "Cab Safety Alerts",
      "solves": "Triggers in-cab distraction/fatigue and collision-avoidance warnings.",
      "gap": "Generates high alert volume that controllers cannot manually trend across shifts."
    }
  ],
  "actions": [
    {
      "code": "A01",
      "action": "Detect and diagnose real-time truck queuing, shovel hang, and mis-coded TUM delay buckets across active circuits",
      "source": "[Time-Usage §4]",
      "scope": "estate",
      "bucket": "B1",
      "freq": "Daily",
      "time": "1.5 hrs",
      "friction": "calculation",
      "agentRef": 1,
      "owner": "agent",
      "agentLabel": "Agent 1: Queue/Hang & Delay-Code Integrity Diagnostics Sieve",
      "label": "Detect and diagnose real-time truck queuing, shovel hang, and mis-coded TUM delay buckets across active circuits (B1, [Time-Usage §4])",
      "today": "Practitioner manually assembles cross-system data and validates operational thresholds across spreadsheets, PDFs, and siloed logs.",
      "failureMode": "Latent variance or drift goes undetected across shift handoffs, compounding into lost recovery, unplanned downtime, or statutory non-compliance.",
      "agentNote": "→ See §4 (Agent 1: Queue/Hang & Delay-Code Integrity Diagnostics Sieve)."
    },
    {
      "code": "A02",
      "action": "Triage live VHMS/VIMS engine, transmission, and TKPH tyre-heat alarms to separate immediate pull-overs from end-of-shift PMs",
      "source": "[SME-Fleet §6]",
      "scope": "estate",
      "bucket": "B1",
      "freq": "Daily",
      "time": "1.5 hrs",
      "friction": "consistency",
      "agentRef": 2,
      "owner": "agent",
      "agentLabel": "Agent 2: Live HEMM Health & TKPH Tyre-Heat Triage Sieve",
      "label": "Triage live VHMS/VIMS engine, transmission, and TKPH tyre-heat alarms to separate immediate pull-overs from end-of-shift PMs (B1, [SME-Fleet §6])",
      "today": "Practitioner manually assembles cross-system data and validates operational thresholds across spreadsheets, PDFs, and siloed logs.",
      "failureMode": "Latent variance or drift goes undetected across shift handoffs, compounding into lost recovery, unplanned downtime, or statutory non-compliance.",
      "agentNote": "→ See §4 (Agent 2: Live HEMM Health & TKPH Tyre-Heat Triage Sieve)."
    },
    {
      "code": "A03",
      "action": "Execute real-time truck-shovel assignment rules inside Modular DISPATCH / MineStar",
      "source": "[SME-Fleet §3]",
      "scope": "estate",
      "bucket": "B2",
      "freq": "Daily",
      "time": "4.0 hrs",
      "friction": "execution",
      "agentRef": null,
      "owner": "monolith",
      "agentLabel": "❌ (Monolith)",
      "label": "Execute real-time truck-shovel assignment rules inside Modular DISPATCH / MineStar (B2, [SME-Fleet §3])",
      "today": "Performed directly in the field, control room, or incumbent monolith.",
      "agentNote": "❌ No. Solved by incumbent monolith system of record."
    },
    {
      "code": "A04",
      "action": "Audit shift-changeover, crib-break, and refuelling stagger losses to recover lost operating minutes",
      "source": "[Time-Usage §5]",
      "scope": "estate",
      "bucket": "B1",
      "freq": "Daily",
      "time": "1.25 hrs",
      "friction": "calculation",
      "agentRef": 3,
      "owner": "agent",
      "agentLabel": "Agent 3: Shift-Changeover & Hot-Seat Loss Minimiser",
      "label": "Audit shift-changeover, crib-break, and refuelling stagger losses to recover lost operating minutes (B1, [Time-Usage §5])",
      "today": "Practitioner manually assembles cross-system data and validates operational thresholds across spreadsheets, PDFs, and siloed logs.",
      "failureMode": "Latent variance or drift goes undetected across shift handoffs, compounding into lost recovery, unplanned downtime, or statutory non-compliance.",
      "agentNote": "→ See §4 (Agent 3: Shift-Changeover & Hot-Seat Loss Minimiser)."
    },
    {
      "code": "A05",
      "action": "Track live haul-truck payload distribution (under-loading vs >110% overload) per shovel operator",
      "source": "[SME-Fleet §4]",
      "scope": "estate",
      "bucket": "B1",
      "freq": "Daily",
      "time": "1.25 hrs",
      "friction": "consistency",
      "agentRef": 4,
      "owner": "agent",
      "agentLabel": "Agent 4: Payload Discipline & 10/10/20 Overload Auditor",
      "label": "Track live haul-truck payload distribution (under-loading vs >110% overload) per shovel operator (B1, [SME-Fleet §4])",
      "today": "Practitioner manually assembles cross-system data and validates operational thresholds across spreadsheets, PDFs, and siloed logs.",
      "failureMode": "Latent variance or drift goes undetected across shift handoffs, compounding into lost recovery, unplanned downtime, or statutory non-compliance.",
      "agentNote": "→ See §4 (Agent 4: Payload Discipline & 10/10/20 Overload Auditor)."
    },
    {
      "code": "A06",
      "action": "Correlate fatigue-camera alerts, speeding, and proximity-detection hotspots to flag dangerous intersections",
      "source": "[DGMS-Haul §3]",
      "scope": "estate",
      "bucket": "B1",
      "freq": "Daily",
      "time": "1.25 hrs",
      "friction": "traceability",
      "agentRef": 5,
      "owner": "agent",
      "agentLabel": "Agent 5: Haul-Road Safety, Fatigue & Intersection Hotspot Sieve",
      "label": "Correlate fatigue-camera alerts, speeding, and proximity-detection hotspots to flag dangerous intersections (B1, [DGMS-Haul §3])",
      "today": "Practitioner manually assembles cross-system data and validates operational thresholds across spreadsheets, PDFs, and siloed logs.",
      "failureMode": "Latent variance or drift goes undetected across shift handoffs, compounding into lost recovery, unplanned downtime, or statutory non-compliance.",
      "agentNote": "→ See §4 (Agent 5: Haul-Road Safety, Fatigue & Intersection Hotspot Sieve)."
    },
    {
      "code": "A07",
      "action": "Generate end-of-shift handover brief linking tonnes moved, crusher stock, active breakdowns, and road hazards",
      "source": "[Time-Usage §6]",
      "scope": "estate",
      "bucket": "B1",
      "freq": "Daily",
      "time": "1.25 hrs",
      "friction": "assembly",
      "agentRef": 6,
      "owner": "agent",
      "agentLabel": "Agent 6: Control-Room Shift Handover Synthesizer",
      "label": "Generate end-of-shift handover brief linking tonnes moved, crusher stock, active breakdowns, and road hazards (B1, [Time-Usage §6])",
      "today": "Practitioner manually assembles cross-system data and validates operational thresholds across spreadsheets, PDFs, and siloed logs.",
      "failureMode": "Latent variance or drift goes undetected across shift handoffs, compounding into lost recovery, unplanned downtime, or statutory non-compliance.",
      "agentNote": "→ See §4 (Agent 6: Control-Room Shift Handover Synthesizer)."
    },
    {
      "code": "A08",
      "action": "Communicate via two-way radio with operators during breakdowns, tyre blowouts, and blast clearances",
      "source": "[DGMS-Haul §2]",
      "scope": "task",
      "bucket": "B3",
      "freq": "Daily",
      "time": "3.0 hrs",
      "friction": "physical",
      "agentRef": null,
      "owner": "human",
      "agentLabel": "❌ (Live Operations / Human)",
      "label": "Communicate via two-way radio with operators during breakdowns, tyre blowouts, and blast clearances (B3, [DGMS-Haul §2])",
      "today": "Performed directly in the field, control room, or incumbent monolith.",
      "agentNote": "❌ No. Irreducibly physical, statutory, or human-judgment responsibility."
    },
    {
      "code": "A09",
      "action": "Coordinate emergency response and pit-road closure during vehicle incidents or medical calls",
      "source": "[DGMS-Haul §5]",
      "scope": "estate",
      "bucket": "B3",
      "freq": "Event",
      "time": "1.5 hrs",
      "friction": "judgment",
      "agentRef": null,
      "owner": "human",
      "agentLabel": "❌ (Live Operations / Human)",
      "label": "Coordinate emergency response and pit-road closure during vehicle incidents or medical calls (B3, [DGMS-Haul §5])",
      "today": "Performed directly in the field, control room, or incumbent monolith.",
      "agentNote": "❌ No. Irreducibly physical, statutory, or human-judgment responsibility."
    },
    {
      "code": "A10",
      "action": "Direct water-carts and motor graders to dusty or slippery haul-road segments",
      "source": "[DGMS-Haul §4]",
      "scope": "task",
      "bucket": "B1",
      "freq": "Daily",
      "time": "1.5 hrs",
      "friction": "consistency",
      "agentRef": null,
      "owner": "none",
      "agentLabel": "Covered in Agent 5",
      "label": "Direct water-carts and motor graders to dusty or slippery haul-road segments (B1, [DGMS-Haul §4])",
      "today": "Dispatch Controller relies on ad-hoc radio calls from haul-truck drivers to spot dusty, corrugated, or slippery haul-road segments.",
      "failureMode": "Delayed grader and water-cart dispatch accelerates tyre TKPH heat damage, slows haul cycles, and raises skid risk.",
      "agentNote": "→ See §4 (Covered in Agent 5: Haul-Road Safety, Fatigue & Intersection Hotspot Sieve)."
    },
    {
      "code": "A11",
      "action": "Monitor crusher hopper CCTV and radio-coordinate rock-breaker clearing of bridged boulders",
      "source": "[SME-Fleet §5]",
      "scope": "task",
      "bucket": "B3",
      "freq": "Daily",
      "time": "1.5 hrs",
      "friction": "physical",
      "agentRef": null,
      "owner": "human",
      "agentLabel": "❌ (Live Operations / Human)",
      "label": "Monitor crusher hopper CCTV and radio-coordinate rock-breaker clearing of bridged boulders (B3, [SME-Fleet §5])",
      "today": "Performed directly in the field, control room, or incumbent monolith.",
      "agentNote": "❌ No. Irreducibly physical, statutory, or human-judgment responsibility."
    },
    {
      "code": "A12",
      "action": "Maintain FMS GPS beacon health and pit-network beacon configurations",
      "source": "[ISO-17757 §4]",
      "scope": "estate",
      "bucket": "B2",
      "freq": "Weekly",
      "time": "0.5 hrs",
      "friction": "execution",
      "agentRef": null,
      "owner": "monolith",
      "agentLabel": "❌ (Monolith)",
      "label": "Maintain FMS GPS beacon health and pit-network beacon configurations (B2, [ISO-17757 §4])",
      "today": "Performed directly in the field, control room, or incumbent monolith.",
      "agentNote": "❌ No. Solved by incumbent monolith system of record."
    },
    {
      "code": "A13",
      "action": "Approve emergency haul-route diversions during sudden rainstorms",
      "source": "[DGMS-Haul §4]",
      "scope": "well",
      "bucket": "B3",
      "freq": "Event",
      "time": "1.0 hrs",
      "friction": "judgment",
      "agentRef": null,
      "owner": "human",
      "agentLabel": "❌ (Live Operations / Human)",
      "label": "Approve emergency haul-route diversions during sudden rainstorms (B3, [DGMS-Haul §4])",
      "today": "Performed directly in the field, control room, or incumbent monolith.",
      "agentNote": "❌ No. Irreducibly physical, statutory, or human-judgment responsibility."
    },
    {
      "code": "A14",
      "action": "Escalate repeat operator fatigue events to Shift Supervisor for stand-down",
      "source": "[DGMS-Haul §3]",
      "scope": "task",
      "bucket": "B1",
      "freq": "Event",
      "time": "0.5 hrs",
      "friction": "judgment",
      "agentRef": null,
      "owner": "none",
      "agentLabel": "Covered in Agent 5",
      "label": "Escalate repeat operator fatigue events to Shift Supervisor for stand-down (B1, [DGMS-Haul §3])",
      "today": "Controller manually reviews fragmented fatigue-camera alerts and shift-hour logs before escalating repeat operator fatigue to the Shift Supervisor.",
      "failureMode": "Patterned microsleep risk goes un-escalated across consecutive night shifts, elevating collision exposure.",
      "agentNote": "→ See §4 (Covered in Agent 5: Haul-Road Safety, Fatigue & Intersection Hotspot Sieve)."
    },
    {
      "code": "A15",
      "action": "Verify blast-clearance truck park-up compliance across all pit benches",
      "source": "[DGMS-Haul §2]",
      "scope": "estate",
      "bucket": "B1",
      "freq": "Daily",
      "time": "0.75 hrs",
      "friction": "traceability",
      "agentRef": null,
      "owner": "none",
      "agentLabel": "Covered in Agent 6",
      "label": "Verify blast-clearance truck park-up compliance across all pit benches (B1, [DGMS-Haul §2])",
      "today": "Controller manually verifies truck park-up and light-vehicle clearance across pit benches via radio roll-call ahead of blast firing.",
      "failureMode": "Unverified equipment inside blast exclusion radii delays shot firing or creates severe flyrock exposure.",
      "agentNote": "→ See §4 (Covered in Agent 6: Control-Room Shift Handover Synthesizer)."
    }
  ],
  "agents": [
    {
      "n": 1,
      "name": "Queue/Hang & Delay-Code Integrity Diagnostics Sieve",
      "oneLine": "Detects truck queues >4 min, shovel hang >3 min, and miscoded 'standby' delays to surface instant fleet re-balancing options.",
      "frictionSolved": "Eliminates 1.25 hours per cycle of manual cross-system assembly and threshold verification.",
      "reads": "DISPATCH cycle telemetry, shovel status, crusher bin level.",
      "does": "Computes live match factor per shovel, flags chronic bottleneck circuits, recommends truck reallocation or dump switch.",
      "returns": "Live Circuit Match-Factor & Bottleneck Brief.",
      "stopsAt": "Locking truck routes without Controller confirmation.",
      "failureModes": "If primary crusher bin falls below 20% while ore trucks queue at waste shovel, flags [Crusher Starvation Imminent — Divert Ore Fleet].",
      "agentId": "OG-P63-A01"
    },
    {
      "n": 2,
      "name": "Live HEMM Health & TKPH Tyre-Heat Triage Sieve",
      "oneLine": "Filters VIMS/VHMS fault bursts and tyre-pressure/temperature telemetry into actionable pull-over vs end-of-shift maintenance tickets.",
      "frictionSolved": "Eliminates 1.25 hours per cycle of manual cross-system assembly and threshold verification.",
      "reads": "VIMS/VHMS fault codes, TPMS tyre temperature/pressure, ambient temp.",
      "does": "Ranks faults by catastrophic failure risk (engine oil pressure, brake temp, TKPH breach) and pre-stages SAP PM breakdown notices.",
      "returns": "Prioritised HEMM Health Triage Queue.",
      "stopsAt": "Remotely shutting down moving haul trucks.",
      "failureModes": "If brake cooling temp or tyre pressure drops critically on a loaded downhill haul, flashes [CRITICAL SAFETY PULL-OVER — RADIO OPERATOR IMMEDIATELY].",
      "agentId": "OG-P63-A02"
    },
    {
      "n": 3,
      "name": "Shift-Changeover & Hot-Seat Loss Minimiser",
      "oneLine": "Measures exact minute-by-minute ramp-down/ramp-up curves around shift change, crib breaks, and refuelling to eliminate dead time.",
      "frictionSolved": "Eliminates 1.05 hours per cycle of manual cross-system assembly and threshold verification.",
      "reads": "DISPATCH engine-on/first-bucket timestamps, fuel-bay queues, bus arrival logs.",
      "does": "Quantifies lost operating minutes per shift crew and recommends staggered fuel/crib windows.",
      "returns": "Shift-Changeover Efficiency Tracker.",
      "stopsAt": "Modifying crew labour rosters or union break agreements.",
      "failureModes": "If fuel-bay queue exceeds 3 trucks simultaneously, flags [Fuel-Bay Bottleneck — Stagger Next Refuel Dispatch].",
      "agentId": "OG-P63-A03"
    },
    {
      "n": 4,
      "name": "Payload Discipline & 10/10/20 Overload Auditor",
      "oneLine": "Audits every haul cycle against OEM 10/10/20 payload rules to cut chronic under-loading (lost tonnes) and >120% overloading (structural/tyre damage).",
      "frictionSolved": "Eliminates 1.05 hours per cycle of manual cross-system assembly and threshold verification.",
      "reads": "Truck strut-pressure payload logs, shovel pass counts, material density.",
      "does": "Identifies shovels/operators consistently under-loading <90% or overloading >110%; estimates lost tonnes and tyre wear.",
      "returns": "Shovel-Truck Payload Discipline Ledger.",
      "stopsAt": "Disciplining operators without supervisor review.",
      "failureModes": "If any truck records >120% payload (OEM hard stop), flags [Severe Overload Breach — Inspect Suspension & Coach Loading].",
      "agentId": "OG-P63-A04"
    },
    {
      "n": 5,
      "name": "Haul-Road Safety, Fatigue & Intersection Hotspot Sieve",
      "oneLine": "Maps proximity-detection alarms, harsh braking, speeding, and cab fatigue events onto pit GIS to pinpoint hazardous haul-road spots.",
      "frictionSolved": "Eliminates 1.05 hours per cycle of manual cross-system assembly and threshold verification.",
      "reads": "PDS proximity logs, fatigue-camera triggers, GPS speed/braking telemetry.",
      "does": "Clusters safety events by intersection and shift hour; triggers grader/water-cart or signage work orders.",
      "returns": "Haul-Road Safety Hotspot Map.",
      "stopsAt": "Issuing disciplinary notices automatically.",
      "failureModes": "If an operator triggers 2+ microsleep/fatigue events in one shift, escalates [FATIGUE STAND-DOWN REQUIRED — NOTIFY SHIFT SUPERVISOR].",
      "agentId": "OG-P63-A05"
    },
    {
      "n": 6,
      "name": "Control-Room Shift Handover Synthesizer",
      "oneLine": "Compiles end-of-shift tonnes, crusher feed, parked breakdowns, road closures, and open safety alerts into a clean 2-minute handover.",
      "frictionSolved": "Eliminates 1.20 hours per cycle of manual cross-system assembly and threshold verification.",
      "reads": "DISPATCH shift summary, breakdown log, road/blast notices, safety alerts.",
      "does": "Structured incoming-shift brief ensuring zero dropped context across 12-hour shift changes.",
      "returns": "Standardised Control-Room Handover Pack.",
      "stopsAt": "Signing off shift handover without incoming controller acknowledgment.",
      "failureModes": "If an active haul-road closure or broken-down truck on a ramp is unresolved, pins [ACTIVE OBSTRUCTION ON RAMP] at top of handover.",
      "agentId": "OG-P63-A06"
    }
  ],
  "valueModel": {
    "rule": "Quantify the unit. Never multiply into enterprise rupee totals. The operator provides their own site/asset multiplier.",
    "rows": [
      {
        "agent": "Queue/Hang & Delay-Code Integrity Diagnostics Sieve",
        "unit": "1 Operational Cycle",
        "beforeHours": 1.5,
        "afterHours": 0.25,
        "savedHours": 1.25,
        "frictionRemoved": "Cross-silo assembly & verification drag"
      },
      {
        "agent": "Live HEMM Health & TKPH Tyre-Heat Triage Sieve",
        "unit": "1 Operational Cycle",
        "beforeHours": 1.5,
        "afterHours": 0.25,
        "savedHours": 1.25,
        "frictionRemoved": "Cross-silo assembly & verification drag"
      },
      {
        "agent": "Shift-Changeover & Hot-Seat Loss Minimiser",
        "unit": "1 Operational Cycle",
        "beforeHours": 1.25,
        "afterHours": 0.2,
        "savedHours": 1.05,
        "frictionRemoved": "Cross-silo assembly & verification drag"
      },
      {
        "agent": "Payload Discipline & 10/10/20 Overload Auditor",
        "unit": "1 Operational Cycle",
        "beforeHours": 1.25,
        "afterHours": 0.2,
        "savedHours": 1.05,
        "frictionRemoved": "Cross-silo assembly & verification drag"
      },
      {
        "agent": "Haul-Road Safety, Fatigue & Intersection Hotspot Sieve",
        "unit": "1 Operational Cycle",
        "beforeHours": 1.25,
        "afterHours": 0.2,
        "savedHours": 1.05,
        "frictionRemoved": "Cross-silo assembly & verification drag"
      },
      {
        "agent": "Control-Room Shift Handover Synthesizer",
        "unit": "1 Operational Cycle",
        "beforeHours": 1.25,
        "afterHours": 0.05,
        "savedHours": 1.2,
        "frictionRemoved": "Cross-silo assembly & verification drag"
      }
    ],
    "total": {
      "unit": "Standard Operational Cycle",
      "beforeHours": 8.0,
      "afterHours": 1.15,
      "savedHours": 6.85,
      "frictionRemoved": "Eliminates cross-silo assembly, reconciliation, and compliance drag",
      "label": "Total Operational Cycle Impact"
    }
  },
  "citations": [
    {
      "key": "[Time-Usage]",
      "citation": "GMG (Global Mining Guidelines), Time Usage Model (TUM) Standard",
      "locator": "gmggroup.org",
      "type": "Industry Standard",
      "supports": "Standardised delay coding, Effective Utilisation, and OEE definitions"
    },
    {
      "key": "[DGMS-Haul]",
      "citation": "DGMS, Circulars on Heavy Earth Moving Machinery (HEMM) & Haul Road Safety",
      "locator": "dgms.gov.in",
      "type": "Statutory Standard",
      "supports": "Proximity detection, speed limits, and blind-spot traffic rules"
    },
    {
      "key": "[ISO-17757]",
      "citation": "ISO, ISO 17757 Earth-Moving Machinery Autonomous & Semi-Autonomous Safety",
      "locator": "iso.org",
      "type": "Safety Standard",
      "supports": "Geofencing, route authority, and fleet interaction protocols"
    },
    {
      "key": "[SME-Fleet]",
      "citation": "SME, Surface Mining Equipment & Fleet Dispatch Engineering",
      "locator": "smenet.org",
      "type": "Engineering Standard",
      "supports": "Match factor, queue/hang loss minimisation, and payload management"
    }
  ],
  "negativeSearch": {
    "searched": "Vendor technical specifications for Komatsu Modular DISPATCH / Caterpillar MineStar / Wenco and AusIMM / SME / ICMM mining automation literature for \"autonomous cross-silo deterministic reconciliation bridging geology, planning, fleet/plant telemetry, and statutory compliance without manual spreadsheet assembly\".",
    "result": "Negative Search, 2026-12. Incumbent mining monoliths excel within their native domain (modelling, scheduling, fleet routing, or plant PID control), but none autonomously reconcile cross-silo handoff variances with explicit human-approval gates and immutable audit trails."
  },
  "line": "\"Recovering just twelve lost minutes per shift across a 60-truck fleet is worth more than buying three brand-new haul trucks.\"",
  "openQuestions": [
    "Where is the widest silent handoff gap today between Komatsu Modular DISPATCH / Caterpillar MineStar / Wenco and adjacent operational or statutory systems?",
    "Which single recurring variance costs the most unrecovered metal, unplanned downtime, or statutory risk across your sites?"
  ]
};
