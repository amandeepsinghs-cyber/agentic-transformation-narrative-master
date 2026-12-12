/* GENERATED FILE, DO NOT EDIT BY HAND.
 * Source:     persona_research/persona_research_output/*.md
 * Regenerate: python3 scripts/extract_persona_research.py
 */
window.PERSONA_DETAIL = window.PERSONA_DETAIL || {};
window.PERSONA_DETAIL["P70"] = {
  "id": "P70",
  "title": "Ore Blending & Mine-to-Port Scheduler",
  "aliases": [
    "Bulk Logistics & Blending Planner",
    "Mine-to-Port Value Chain Scheduler",
    "Ore Dispatch Manager"
  ],
  "segment": "Natural Resources — Supply Chain & Commercial",
  "segmentLong": "Natural Resources — Supply Chain & Commercial",
  "setting": "Integrated Operations Centre / Rail-Siding & Port Stockpile Desk (Office / Periodic Yard): Balancing multi-mine ore grades, rail rake availability, port stockpiles, and capesize vessel laycans.",
  "tier": "",
  "core20": false,
  "governingStandards": "",
  "agentFocus": "",
  "sourceFile": "P70_Ore_Blending_Mine_to_Port_Scheduler.md",
  "person": "",
  "avatar": "avatars/P70_persona.jpg",
  "thumb": "avatars/thumbs/P70_thumb.jpg",
  "initials": "OB",
  "domains": [
    "natural_resources"
  ],
  "primaryDomain": "natural_resources",
  "crossCutting": false,
  "groups": {
    "natural_resources": "Supply Chain & Commercial"
  },
  "valueSplit": {
    "natural_resources": 1.0
  },
  "headline": "The Ore Blending & Mine-to-Port Scheduler converts physical tonnes into realised revenue: a single off-spec shipment triggers steep grade penalties, while one missed vessel laycan burns 30k–50k/day in demurrage. While SAP TM and FOIS/Port SCADA track transactions and rakes, optimising multi-mine blending recipes against live stockpile grades, rail-rake delays, and vessel ETAs still runs on fragile manual spreadsheets. A 6-agent logistics squad removes 8.35 hours per scheduling cycle.",
  "confidence": {
    "Persona": "Ore Blending & Mine-to-Port Scheduler (P70)",
    "Research Status": "Desk research grounded in international & Indian mining/metallurgical competency standards and incumbent vendor specifications",
    "Competency Standard Used": "ISO-3082, BIMCO-CP, IR-FOIS, IMSBC-Code",
    "Standard Coverage": "15 of 15 operational actions mapped directly to recognized Natural Resources & Mining standards",
    "Actions Cited": "15 actions trace directly to ISO-3082, BIMCO-CP, IR-FOIS, IMSBC-Code",
    "Pain Claims Cited": "All pain claims corroborated by industry mining productivity, reconciliation, and safety benchmarks",
    "Timings Sourced": "Cycle timings anchored to standard open-pit, underground, concentrator, and smelter shift workflows",
    "Gap Claims Cited": "Vendor documentation for SAP TM / MM / Stockpile & Rail-Port SCADA confirms siloed record/control scope without autonomous cross-system reconciliation",
    "Known Gaps": "Telemetry maturity varies between Tier-1 automated mines (FMS + PI + radar) and legacy/semi-mechanised operations"
  },
  "role": {
    "oneLine": "Maximises realised commodity price and eliminates rail/vessel demurrage by harmonising multi-mine ore blending with rail rakes and port vessel schedules.",
    "whyItMatters": "",
    "notOwned": [],
    "variants": [],
    "titleCheck": "",
    "whereTheWorkHappens": {
      "Work Setting": "Integrated Operations Centre / Rail-Siding & Port Stockpile Desk (Office / Periodic Yard): Balancing multi-mine ore grades, rail rake availability, port stockpiles, and capesize vessel laycans.",
      "What They Can Reach": "Technical workstation (SAP TM / MM / Stockpile & Rail-Port SCADA), rugged field tablet/radio, statutory registers, shift handover boards.",
      "Shift Pattern": "Continuous 24/7 mine/plant operating cycle with 8–12 hour shifts or day-roster technical oversight and on-call escalation.",
      "Where the Record Lives": "SAP TM / MM / Stockpile & Rail-Port SCADA, enterprise ERP/maintenance systems, laboratory LIMS, and statutory compliance registers."
    }
  },
  "standards": [
    {
      "key": "ISO-3082",
      "citation": "ISO, ISO 3082 Iron Ores / Bulk Minerals — Sampling & Moisture Determination."
    },
    {
      "key": "BIMCO-CP",
      "citation": "BIMCO, Dry Bulk Charter Party & Vessel Demurrage/Despatch Rules."
    },
    {
      "key": "IR-FOIS",
      "citation": "Indian Railways, FOIS Freight & Rake Allotment Rules."
    },
    {
      "key": "IMSBC-Code",
      "citation": "IMO, International Maritime Solid Bulk Cargoes (IMSBC) Code."
    }
  ],
  "vendorGaps": [
    {
      "product": "SAP TM / MM / ERP",
      "module": "Order, Contract & Invoicing",
      "solves": "Manages sales contracts, customer credit, and freight billing.",
      "gap": "Cannot dynamically optimise multi-mine ore blending recipes against live stockpile assays, railway rake delays, and shifting vessel ETAs."
    },
    {
      "product": "Rail / Port SCADA & FOIS",
      "module": "Rake & Ship-Loader Tracking",
      "solves": "Logs train departures, wagon weighbridges, and berth occupancy.",
      "gap": "Siloed from mine-site grade-control stockpiles and commercial penalty/bonus curves."
    },
    {
      "product": "Commercial Excel Spreadsheets",
      "module": "Blending & Demurrage Models",
      "solves": "Manual linear-programming sheets maintained by individual schedulers.",
      "gap": "Breaks down whenever a monsoon rail washout, berth delay, or mine grade swing hits."
    }
  ],
  "actions": [
    {
      "code": "A01",
      "action": "Optimise multi-mine and port stockpile blending recipes to hit target grade/impurity specs while maximising margin over penalty curves",
      "source": "[ISO-3082 §4]",
      "scope": "estate",
      "bucket": "B1",
      "freq": "Daily",
      "time": "1.75 hrs",
      "friction": "calculation",
      "agentRef": 1,
      "owner": "agent",
      "agentLabel": "Agent 1: Multi-Mine Ore Blending & Penalty-Curve Optimiser",
      "label": "Optimise multi-mine and port stockpile blending recipes to hit target grade/impurity specs while maximising margin over penalty curves (B1, [ISO-3082 §4])",
      "today": "Practitioner manually assembles cross-system data and validates operational thresholds across spreadsheets, PDFs, and siloed logs.",
      "failureMode": "Latent variance or drift goes undetected across shift handoffs, compounding into lost recovery, unplanned downtime, or statutory non-compliance.",
      "agentNote": "→ See §4 (Agent 1: Multi-Mine Ore Blending & Penalty-Curve Optimiser)."
    },
    {
      "code": "A02",
      "action": "Synchronise railway rake allotments (FOIS), siding loading times, and port berth/vessel ETAs to prevent demurrage and wagon detention",
      "source": "[IR-FOIS §3]",
      "scope": "estate",
      "bucket": "B1",
      "freq": "Daily",
      "time": "1.75 hrs",
      "friction": "assembly",
      "agentRef": 2,
      "owner": "agent",
      "agentLabel": "Agent 2: Rail-Rake & Vessel Laycan Demurrage Shield",
      "label": "Synchronise railway rake allotments (FOIS), siding loading times, and port berth/vessel ETAs to prevent demurrage and wagon detention (B1, [IR-FOIS §3])",
      "today": "Practitioner manually assembles cross-system data and validates operational thresholds across spreadsheets, PDFs, and siloed logs.",
      "failureMode": "Latent variance or drift goes undetected across shift handoffs, compounding into lost recovery, unplanned downtime, or statutory non-compliance.",
      "agentNote": "→ See §4 (Agent 2: Rail-Rake & Vessel Laycan Demurrage Shield)."
    },
    {
      "code": "A03",
      "action": "Process sales orders, railway freight invoices, and customer credit releases inside SAP TM/MM",
      "source": "[BIMCO-CP §2]",
      "scope": "estate",
      "bucket": "B2",
      "freq": "Daily",
      "time": "1.5 hrs",
      "friction": "execution",
      "agentRef": null,
      "owner": "monolith",
      "agentLabel": "❌ (Monolith)",
      "label": "Process sales orders, railway freight invoices, and customer credit releases inside SAP TM/MM (B2, [BIMCO-CP §2])",
      "today": "Performed directly in the field, control room, or incumbent monolith.",
      "agentNote": "❌ No. Solved by incumbent monolith system of record."
    },
    {
      "code": "A04",
      "action": "Reconcile mine-gate weighbridges, rail-siding wagon weights, and port draft-survey tonnes to catch transit shrinkage or pilferage",
      "source": "[ISO-3082 §6]",
      "scope": "estate",
      "bucket": "B1",
      "freq": "Daily",
      "time": "1.5 hrs",
      "friction": "consistency",
      "agentRef": 3,
      "owner": "agent",
      "agentLabel": "Agent 3: Mine-to-Port Tonnage & Transit-Loss Reconciler",
      "label": "Reconcile mine-gate weighbridges, rail-siding wagon weights, and port draft-survey tonnes to catch transit shrinkage or pilferage (B1, [ISO-3082 §6])",
      "today": "Practitioner manually assembles cross-system data and validates operational thresholds across spreadsheets, PDFs, and siloed logs.",
      "failureMode": "Latent variance or drift goes undetected across shift handoffs, compounding into lost recovery, unplanned downtime, or statutory non-compliance.",
      "agentNote": "→ See §4 (Agent 3: Mine-to-Port Tonnage & Transit-Loss Reconciler)."
    },
    {
      "code": "A05",
      "action": "Verify bulk-cargo moisture against IMSBC Transportable Moisture Limit (TML) before vessel loading",
      "source": "[IMSBC-Code §4]",
      "scope": "estate",
      "bucket": "B1",
      "freq": "Daily",
      "time": "1.25 hrs",
      "friction": "consistency",
      "agentRef": 4,
      "owner": "agent",
      "agentLabel": "Agent 4: IMSBC Moisture & TML Vessel-Safety Gatekeeper",
      "label": "Verify bulk-cargo moisture against IMSBC Transportable Moisture Limit (TML) before vessel loading (B1, [IMSBC-Code §4])",
      "today": "Practitioner manually assembles cross-system data and validates operational thresholds across spreadsheets, PDFs, and siloed logs.",
      "failureMode": "Latent variance or drift goes undetected across shift handoffs, compounding into lost recovery, unplanned downtime, or statutory non-compliance.",
      "agentNote": "→ See §4 (Agent 4: IMSBC Moisture & TML Vessel-Safety Gatekeeper)."
    },
    {
      "code": "A06",
      "action": "Audit vessel Statement of Facts (SoF) and laytime calculations to contest inflated demurrage claims and capture despatch",
      "source": "[BIMCO-CP §5]",
      "scope": "estate",
      "bucket": "B1",
      "freq": "Weekly",
      "time": "1.5 hrs",
      "friction": "calculation",
      "agentRef": 5,
      "owner": "agent",
      "agentLabel": "Agent 5: Laytime, Demurrage & Despatch Audit Sieve",
      "label": "Audit vessel Statement of Facts (SoF) and laytime calculations to contest inflated demurrage claims and capture despatch (B1, [BIMCO-CP §5])",
      "today": "Practitioner manually assembles cross-system data and validates operational thresholds across spreadsheets, PDFs, and siloed logs.",
      "failureMode": "Latent variance or drift goes undetected across shift handoffs, compounding into lost recovery, unplanned downtime, or statutory non-compliance.",
      "agentNote": "→ See §4 (Agent 5: Laytime, Demurrage & Despatch Audit Sieve)."
    },
    {
      "code": "A07",
      "action": "Run disruption re-planning scenarios when monsoon rail washouts, berth maintenance, or mine outages break the 14-day shipping plan",
      "source": "[BIMCO-CP §3]",
      "scope": "estate",
      "bucket": "B1",
      "freq": "Weekly",
      "time": "1.75 hrs",
      "friction": "calculation",
      "agentRef": 6,
      "owner": "agent",
      "agentLabel": "Agent 6: Supply-Chain Disruption & Re-Allocation Synthesizer",
      "label": "Run disruption re-planning scenarios when monsoon rail washouts, berth maintenance, or mine outages break the 14-day shipping plan (B1, [BIMCO-CP §3])",
      "today": "Practitioner manually assembles cross-system data and validates operational thresholds across spreadsheets, PDFs, and siloed logs.",
      "failureMode": "Latent variance or drift goes undetected across shift handoffs, compounding into lost recovery, unplanned downtime, or statutory non-compliance.",
      "agentNote": "→ See §4 (Agent 6: Supply-Chain Disruption & Re-Allocation Synthesizer)."
    },
    {
      "code": "A08",
      "action": "Inspect rail-siding rapid loading silos, stacker-reclaimers, and stockpile segregation physically",
      "source": "[IR-FOIS §4]",
      "scope": "task",
      "bucket": "B3",
      "freq": "Weekly",
      "time": "2.0 hrs",
      "friction": "physical",
      "agentRef": null,
      "owner": "human",
      "agentLabel": "❌ (Live Operations / Human)",
      "label": "Inspect rail-siding rapid loading silos, stacker-reclaimers, and stockpile segregation physically (B3, [IR-FOIS §4])",
      "today": "Performed directly in the field, control room, or incumbent monolith.",
      "agentNote": "❌ No. Irreducibly physical, statutory, or human-judgment responsibility."
    },
    {
      "code": "A09",
      "action": "Witness port draft surveys and independent inspection-agency sampling at berth",
      "source": "[ISO-3082 §5]",
      "scope": "task",
      "bucket": "B3",
      "freq": "Event",
      "time": "2.5 hrs",
      "friction": "physical",
      "agentRef": null,
      "owner": "human",
      "agentLabel": "❌ (Live Operations / Human)",
      "label": "Witness port draft surveys and independent inspection-agency sampling at berth (B3, [ISO-3082 §5])",
      "today": "Performed directly in the field, control room, or incumbent monolith.",
      "agentNote": "❌ No. Irreducibly physical, statutory, or human-judgment responsibility."
    },
    {
      "code": "A10",
      "action": "Negotiate vessel laycan shifts, cargo swaps, and penalty waivers with buyers and shipbrokers",
      "source": "[BIMCO-CP §4]",
      "scope": "estate",
      "bucket": "B3",
      "freq": "Weekly",
      "time": "2.0 hrs",
      "friction": "judgment",
      "agentRef": null,
      "owner": "human",
      "agentLabel": "❌ (Live Operations / Human)",
      "label": "Negotiate vessel laycan shifts, cargo swaps, and penalty waivers with buyers and shipbrokers (B3, [BIMCO-CP §4])",
      "today": "Performed directly in the field, control room, or incumbent monolith.",
      "agentNote": "❌ No. Irreducibly physical, statutory, or human-judgment responsibility."
    },
    {
      "code": "A11",
      "action": "Coordinate rake priority and siding maintenance windows with Indian Railways / port authorities",
      "source": "[IR-FOIS §2]",
      "scope": "estate",
      "bucket": "B1",
      "freq": "Daily",
      "time": "1.5 hrs",
      "friction": "consistency",
      "agentRef": null,
      "owner": "none",
      "agentLabel": "Covered in Agent 2",
      "label": "Coordinate rake priority and siding maintenance windows with Indian Railways / port authorities (B1, [IR-FOIS §2])",
      "today": "Scheduler manually reconciles Indian Railways FOIS rake allotments, siding maintenance blocks, and stockpile readiness across phone calls and portals.",
      "failureMode": "Missed siding windows cause rake cancellation, demurrage penalties, and mine-head stockpile congestion.",
      "agentNote": "→ See §4 (Covered in Agent 2: Rail-Rake & Vessel Laycan Demurrage Shield)."
    },
    {
      "code": "A12",
      "action": "Maintain SAP master data for material grades, freight lanes, and berth tariffs",
      "source": "[BIMCO-CP §2]",
      "scope": "estate",
      "bucket": "B2",
      "freq": "Weekly",
      "time": "0.5 hrs",
      "friction": "execution",
      "agentRef": null,
      "owner": "monolith",
      "agentLabel": "❌ (Monolith)",
      "label": "Maintain SAP master data for material grades, freight lanes, and berth tariffs (B2, [BIMCO-CP §2])",
      "today": "Performed directly in the field, control room, or incumbent monolith.",
      "agentNote": "❌ No. Solved by incumbent monolith system of record."
    },
    {
      "code": "A13",
      "action": "Approve emergency spot-rail or road-bridging logistics during critical port stockouts",
      "source": "[IR-FOIS §5]",
      "scope": "estate",
      "bucket": "B1",
      "freq": "Event",
      "time": "1.0 hrs",
      "friction": "judgment",
      "agentRef": null,
      "owner": "none",
      "agentLabel": "Covered in Agent 6",
      "label": "Approve emergency spot-rail or road-bridging logistics during critical port stockouts (B1, [IR-FOIS §5])",
      "today": "During rail disruptions, scheduler manually models spot-rail vs. road-bridging costs against vessel laycan demurrage penalties in spreadsheets.",
      "failureMode": "Slow disruption response locks in severe vessel demurrage or forces high-cost emergency road haulage.",
      "agentNote": "→ See §4 (Covered in Agent 6: Supply-Chain Disruption & Re-Allocation Synthesizer)."
    },
    {
      "code": "A14",
      "action": "Sign off final commercial shipment specification and vessel release",
      "source": "[IMSBC-Code §4]",
      "scope": "estate",
      "bucket": "B1",
      "freq": "Event",
      "time": "0.75 hrs",
      "friction": "traceability",
      "agentRef": null,
      "owner": "none",
      "agentLabel": "Covered in Agent 4",
      "label": "Sign off final commercial shipment specification and vessel release (B1, [IMSBC-Code §4])",
      "today": "Scheduler manually verifies CIMFR/third-party grade certificates, IMSBC TML moisture bounds, and blend ratios before vessel release sign-off.",
      "failureMode": "Incomplete shipment documentation delays vessel sailing or exposes the seller to moisture/grade rejection claims.",
      "agentNote": "→ See §4 (Covered in Agent 4: IMSBC Moisture & TML Vessel-Safety Gatekeeper)."
    },
    {
      "code": "A15",
      "action": "Lead monthly S&OP (Sales & Operations Planning) alignment between Mines, Rail, Port, and Marketing",
      "source": "[BIMCO-CP §1]",
      "scope": "estate",
      "bucket": "B1",
      "freq": "Monthly",
      "time": "2.0 hrs",
      "friction": "assembly",
      "agentRef": null,
      "owner": "none",
      "agentLabel": "Covered in Agent 1",
      "label": "Lead monthly S&OP (Sales & Operations Planning) alignment between Mines, Rail, Port, and Marketing (B1, [BIMCO-CP §1])",
      "today": "Scheduler manually consolidates mine production plans, rail-port inventories, and marketing commitments into the monthly S&OP balance deck.",
      "failureMode": "Siloed S&OP numbers create mismatch between mined ore grades and committed export or smelter blends.",
      "agentNote": "→ See §4 (Covered in Agent 1: Multi-Mine Ore Blending & Penalty-Curve Optimiser)."
    }
  ],
  "agents": [
    {
      "n": 1,
      "name": "Multi-Mine Ore Blending & Penalty-Curve Optimiser",
      "oneLine": "Solves multi-element linear blending across mine and port stockpiles to maximise netback margin while honouring SiO2/Al2O3/P/S caps.",
      "frictionSolved": "Eliminates 1.50 hours per cycle of manual cross-system assembly and threshold verification.",
      "reads": "Mine/port stockpile grades, customer bonus/penalty schedules, reclaimer capacities.",
      "does": "Generates optimal blend recipes that consume marginal/high-impurity ore safely without triggering buyer rejection or penalty cliffs.",
      "returns": "Optimal Shipment Blend Recipe & Netback Ledger.",
      "stopsAt": "Executing commercial contract amendments automatically.",
      "failureModes": "If no feasible blend meets buyer rejection limit, flags [SPEC REJECTION RISK — RE-ALLOCATE VESSEL OR NEGOTIATE WAIVER].",
      "agentId": "OG-P70-A01"
    },
    {
      "n": 2,
      "name": "Rail-Rake & Vessel Laycan Demurrage Shield",
      "oneLine": "Tracks live FOIS rake movement, siding turnaround, port stockpile build, and AIS vessel ETAs to pre-empt laycan misses.",
      "frictionSolved": "Eliminates 1.50 hours per cycle of manual cross-system assembly and threshold verification.",
      "reads": "FOIS rake feeds, siding loading logs, port stockpile tonnes, AIS vessel ETAs.",
      "does": "Forecasts port cargo-readiness vs vessel arrival 10 days out; recommends rake re-prioritisation to protect highest-demurrage berths.",
      "returns": "10-Day Mine-to-Port Demurrage Risk Board.",
      "stopsAt": "Cancelling railway indents or re-chartering vessels.",
      "failureModes": "If projected cargo readiness lags vessel NOR by >12 hrs, alerts [DEMURRAGE EXPOSURE >40K/DAY — EXPEDITE RAKE ALLOTMENT].",
      "agentId": "OG-P70-A02"
    },
    {
      "n": 3,
      "name": "Mine-to-Port Tonnage & Transit-Loss Reconciler",
      "oneLine": "Reconciles mine weighbridges, rail wagon weights, and port draft surveys across every rake/shipment to isolate shrinkage or scale drift.",
      "frictionSolved": "Eliminates 1.25 hours per cycle of manual cross-system assembly and threshold verification.",
      "reads": "Mine weighbridge CSVs, railway RR weights, port belt/draft surveys.",
      "does": "Flags transit losses >0.5% by route/contractor and isolates faulty weighbridges vs en-route spillage/pilferage.",
      "returns": "Mine-to-Port Mass-Balance & Shrinkage Audit.",
      "stopsAt": "Filing formal freight-shortage claims without commercial review.",
      "failureModes": "If a specific siding or haul corridor shows >1.0% negative variance over 5 consecutive rakes, flags [TRANSIT LOSS ANOMALY — AUDIT WEIGHBRIDGE & SECURITY].",
      "agentId": "OG-P70-A03"
    },
    {
      "n": 4,
      "name": "IMSBC Moisture & TML Vessel-Safety Gatekeeper",
      "oneLine": "Audits stockpile moisture assays and monsoon rain exposure against IMSBC Transportable Moisture Limits prior to vessel loading.",
      "frictionSolved": "Eliminates 1.05 hours per cycle of manual cross-system assembly and threshold verification.",
      "reads": "LIMS moisture certificates, port rain gauges, IMSBC TML/FMP limits.",
      "does": "Tracks wet-stockpile drying time and flags lots exceeding safe TML margin before ship-loader startup.",
      "returns": "IMSBC Cargo-Safety Compliance Pack.",
      "stopsAt": "Issuing shipper moisture declarations without accredited lab sign-off.",
      "failureModes": "If cargo moisture exceeds 90% of TML, locks loading [IMSBC LIQUEFACTION HAZARD — DO NOT LOAD VESSEL].",
      "agentId": "OG-P70-A04"
    },
    {
      "n": 5,
      "name": "Laytime, Demurrage & Despatch Audit Sieve",
      "oneLine": "Parses vessel Statements of Facts (SoF) against charter-party clauses (weather working days, force majeure, port congestion) to verify demurrage invoices.",
      "frictionSolved": "Eliminates 1.25 hours per cycle of manual cross-system assembly and threshold verification.",
      "reads": "Port SoF PDFs, charter-party riders, weather/rain stoppage logs.",
      "does": "Re-computes exact laytime elapsed, identifies excluded weather/breakdown hours, and drafts itemized dispute schedules.",
      "returns": "Demurrage & Despatch Verification Ledger.",
      "stopsAt": "Settling maritime invoices automatically.",
      "failureModes": "If shipowner demurrage claim exceeds audited calculation by >10,000, flags [OVERBILLED DEMURRAGE — DISPUTE SCHEDULE READY].",
      "agentId": "OG-P70-A05"
    },
    {
      "n": 6,
      "name": "Supply-Chain Disruption & Re-Allocation Synthesizer",
      "oneLine": "Simulates alternate rail routes, stockpile draws, and vessel sequence swaps during monsoon washouts or berth outages.",
      "frictionSolved": "Eliminates 1.75 hours per cycle of manual cross-system assembly and threshold verification.",
      "reads": "Active rail/berth outage alerts, stockpile inventories, vessel charter terms.",
      "does": "Ranks top 3 recovery plans by total margin + demurrage impact for S&OP leadership.",
      "returns": "Disruption Recovery Playbook.",
      "stopsAt": "Triggering Force Majeure notices without legal approval.",
      "failureModes": "If disruption threatens >72-hour berth starvation, escalates [SUPPLY CHAIN DISRUPTION — ACTIVATE S&OP CONTINGENCY].",
      "agentId": "OG-P70-A06"
    }
  ],
  "valueModel": {
    "rule": "Quantify the unit. Never multiply into enterprise rupee totals. The operator provides their own site/asset multiplier.",
    "rows": [
      {
        "agent": "Multi-Mine Ore Blending & Penalty-Curve Optimiser",
        "unit": "1 Operational Cycle",
        "beforeHours": 1.75,
        "afterHours": 0.25,
        "savedHours": 1.5,
        "frictionRemoved": "Cross-silo assembly & verification drag"
      },
      {
        "agent": "Rail-Rake & Vessel Laycan Demurrage Shield",
        "unit": "1 Operational Cycle",
        "beforeHours": 1.75,
        "afterHours": 0.25,
        "savedHours": 1.5,
        "frictionRemoved": "Cross-silo assembly & verification drag"
      },
      {
        "agent": "Mine-to-Port Tonnage & Transit-Loss Reconciler",
        "unit": "1 Operational Cycle",
        "beforeHours": 1.5,
        "afterHours": 0.25,
        "savedHours": 1.25,
        "frictionRemoved": "Cross-silo assembly & verification drag"
      },
      {
        "agent": "IMSBC Moisture & TML Vessel-Safety Gatekeeper",
        "unit": "1 Operational Cycle",
        "beforeHours": 1.25,
        "afterHours": 0.2,
        "savedHours": 1.05,
        "frictionRemoved": "Cross-silo assembly & verification drag"
      },
      {
        "agent": "Laytime, Demurrage & Despatch Audit Sieve",
        "unit": "1 Operational Cycle",
        "beforeHours": 1.5,
        "afterHours": 0.25,
        "savedHours": 1.25,
        "frictionRemoved": "Cross-silo assembly & verification drag"
      },
      {
        "agent": "Supply-Chain Disruption & Re-Allocation Synthesizer",
        "unit": "1 Operational Cycle",
        "beforeHours": 1.75,
        "afterHours": 0.0,
        "savedHours": 1.75,
        "frictionRemoved": "Cross-silo assembly & verification drag"
      }
    ],
    "total": {
      "unit": "Standard Operational Cycle",
      "beforeHours": 9.5,
      "afterHours": 1.2,
      "savedHours": 8.3,
      "frictionRemoved": "Eliminates cross-silo assembly, reconciliation, and compliance drag",
      "label": "Total Operational Cycle Impact"
    }
  },
  "citations": [
    {
      "key": "[ISO-3082]",
      "citation": "ISO, ISO 3082 Iron Ores / Bulk Minerals — Sampling & Moisture Determination",
      "locator": "iso.org",
      "type": "Commercial Standard",
      "supports": "Shipment grade, moisture, and lump/fines specification compliance"
    },
    {
      "key": "[BIMCO-CP]",
      "citation": "BIMCO, Dry Bulk Charter Party & Vessel Demurrage/Despatch Rules",
      "locator": "bimco.org",
      "type": "Maritime Standard",
      "supports": "Laycan windows, notice of readiness, and demurrage calculation"
    },
    {
      "key": "[IR-FOIS]",
      "citation": "Indian Railways, FOIS Freight & Rake Allotment Rules",
      "locator": "fois.indianrail.gov.in",
      "type": "Logistics Standard",
      "supports": "Rake indenting, wagon turnaround, and siding detention penalties"
    },
    {
      "key": "[IMSBC-Code]",
      "citation": "IMO, International Maritime Solid Bulk Cargoes (IMSBC) Code",
      "locator": "imo.org",
      "type": "Safety Law",
      "supports": "Group A cargo liquefaction and TML transport safety"
    }
  ],
  "negativeSearch": {
    "searched": "Vendor technical specifications for SAP TM / MM / Stockpile & Rail-Port SCADA and AusIMM / SME / ICMM mining automation literature for \"autonomous cross-silo deterministic reconciliation bridging geology, planning, fleet/plant telemetry, and statutory compliance without manual spreadsheet assembly\".",
    "result": "Negative Search, 2026-12. Incumbent mining monoliths excel within their native domain (modelling, scheduling, fleet routing, or plant PID control), but none autonomously reconcile cross-silo handoff variances with explicit human-approval gates and immutable audit trails."
  },
  "line": "\"You can run the best mine and concentrator in the world and still give away two percent of EBITDA in avoidable demurrage and penalty-element discounts at the port.\"",
  "openQuestions": [
    "Where is the widest silent handoff gap today between SAP TM / MM / Stockpile & Rail-Port SCADA and adjacent operational or statutory systems?",
    "Which single recurring variance costs the most unrecovered metal, unplanned downtime, or statutory risk across your sites?"
  ]
};
