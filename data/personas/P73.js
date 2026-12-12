/* GENERATED FILE, DO NOT EDIT BY HAND.
 * Source:     persona_research/persona_research_output/*.md
 * Regenerate: python3 scripts/extract_persona_research.py
 */
window.PERSONA_DETAIL = window.PERSONA_DETAIL || {};
window.PERSONA_DETAIL["P73"] = {
  "id": "P73",
  "title": "MRO & Critical Spares Planner",
  "aliases": [
    "Mining Inventory Optimization Lead",
    "Critical Spares & Warehouse Superintendent",
    "Reliability Materials Planner"
  ],
  "segment": "Natural Resources — Procurement & Contracts",
  "segmentLong": "Natural Resources — Procurement & Contracts",
  "setting": "Mine Site Central Stores, Rebuild Workshops & Maintenance Planning Desk (Hybrid): Balancing multi-crore MRO inventory against zero-tolerance downtime on draglines, 240T trucks, and SAG mills.",
  "tier": "",
  "core20": false,
  "governingStandards": "",
  "agentFocus": "",
  "sourceFile": "P73_MRO_Critical_Spares_Planner.md",
  "person": "",
  "avatar": "avatars/P73_persona.jpg",
  "thumb": "avatars/thumbs/P73_thumb.jpg",
  "initials": "MC",
  "domains": [
    "natural_resources"
  ],
  "primaryDomain": "natural_resources",
  "crossCutting": false,
  "groups": {
    "natural_resources": "Procurement & Contracts"
  },
  "valueSplit": {
    "natural_resources": 1.0
  },
  "headline": "The MRO & Critical Spares Planner walks a brutal financial tightrope: one missing hydraulic pump or crusher mantle can halt a ₹50-lakh/hour plant, yet fear of stockouts traps hundreds of crores in duplicate, slow-moving spares across remote mines. While SAP MM/PM records bin counts, linking live equipment condition telemetry to long-lead reorder points, deduplicating messy OEM material masters, and pooling insurance spares across sister mines still relies on manual spreadsheet audits. A 6-agent MRO squad removes 8.15 hours per cycle.",
  "confidence": {
    "Persona": "MRO & Critical Spares Planner (P73)",
    "Research Status": "Desk research grounded in Indian PSU/CVC procurement manuals, CIPS/SMRP/ISO 55000 standards, and mining commercial contract workflows",
    "Competency Standard Used": "ISO-55000, SMRP-MRO, OEM-RCM, CVC-Store",
    "Standard Coverage": "15 of 15 operational actions mapped directly to recognized mining procurement, MDO/OBR, and MRO standards",
    "Actions Cited": "15 actions trace directly to ISO-55000, SMRP-MRO, OEM-RCM, CVC-Store",
    "Pain Claims Cited": "Grounded in Knowledge Base modules KB-05, KB-08, and KB-09",
    "Timings Sourced": "Cycle timings anchored to tender committee, monthly RA billing, and shutdown kitting cycles",
    "Gap Claims Cited": "Vendor documentation for SAP PM / MM / IBM Maximo / Warehouse Management confirms siloed transaction scope without cross-system telemetry/survey reconciliation",
    "Known Gaps": "Maturity varies between SAP-integrated majors and legacy multi-portal PSU subsidiaries"
  },
  "role": {
    "oneLine": "Prevents catastrophic equipment stockouts while releasing trapped working capital across remote mine warehouses and rotable component pools.",
    "whyItMatters": "",
    "notOwned": [],
    "variants": [],
    "titleCheck": "",
    "whereTheWorkHappens": {
      "Work Setting": "Mine Site Central Stores, Rebuild Workshops & Maintenance Planning Desk (Hybrid): Balancing multi-crore MRO inventory against zero-tolerance downtime on draglines, 240T trucks, and SAG mills.",
      "What They Can Reach": "SAP PM / MM / IBM Maximo / Warehouse Management, tender/contract files, drone survey/Dispatch summaries, warehouse scanners.",
      "Shift Pattern": "Commercial/office cycle aligned with 24/7 mine breakdown expediting and monthly RA billing cutoffs.",
      "Where the Record Lives": "SAP PM / MM / IBM Maximo / Warehouse Management, CVC tender archives, Measurement Books, and OEM dealer portals."
    }
  },
  "standards": [
    {
      "key": "ISO-55000",
      "citation": "ISO, ISO 55000 Asset Management — Critical Spares & Lifecycle Reliability."
    },
    {
      "key": "SMRP-MRO",
      "citation": "SMRP, Best Practice Metrics — MRO Inventory Turns, Stockout Rate & Wrench Time."
    },
    {
      "key": "OEM-RCM",
      "citation": "Caterpillar / Komatsu / Metso, Component Rebuild & Scheduled Oil Sampling (SOS) Guides."
    },
    {
      "key": "CVC-Store",
      "citation": "CVC / PSU Stores Manual, Slow/Non-Moving Inventory & Obsolete Disposal Governance."
    }
  ],
  "vendorGaps": [
    {
      "product": "SAP MM / PM / Maximo",
      "module": "ERP Inventory & Work-Order System",
      "solves": "Tracks warehouse bin quantities, reorder points, and maintenance work orders.",
      "gap": "Uses static min/max points disconnected from live Dispatch equipment hours, SOS oil-wear trends, and sister-mine stock pools — causing simultaneous hoarding and stockouts."
    },
    {
      "product": "OEM Dealer Portals",
      "module": "Parts Catalogues & Shipment ETAs",
      "solves": "Shows global OEM part availability and superseded part numbers.",
      "gap": "Requires manual lookup across thousands of duplicate/non-standard material master codes."
    },
    {
      "product": "VHMS / AVEVA PI",
      "module": "Asset Condition Telemetry",
      "solves": "Flags rising vibration, bearing temp, or oil-metal wear on shovels/mills.",
      "gap": "Does not automatically trigger early spare-part reservation or expedited air-freight checks."
    }
  ],
  "actions": [
    {
      "code": "A01",
      "action": "Link live VHMS/PI condition alerts and upcoming PM/reline schedules to warehouse stock to flag critical-spare stockout risk weeks early",
      "source": "[ISO-55000 §8]",
      "scope": "estate",
      "bucket": "B1",
      "freq": "Daily",
      "time": "1.75 hrs",
      "friction": "assembly",
      "agentRef": 1,
      "owner": "agent",
      "agentLabel": "Agent 1: Condition-Linked Critical-Spare Stockout Shield",
      "label": "Link live VHMS/PI condition alerts and upcoming PM/reline schedules to warehouse stock to flag critical-spare stockout risk weeks early (B1, [ISO-55000 §8])",
      "today": "Practitioner manually reconciles cross-system documents, ERP records, and operational telemetry across disconnected spreadsheets and portals.",
      "failureMode": "Undetected variance, TCO blind spots, or delayed compliance verification leaks working capital, stalls equipment, or triggers audit exceptions.",
      "agentNote": "→ See §4 (Agent 1: Condition-Linked Critical-Spare Stockout Shield)."
    },
    {
      "code": "A02",
      "action": "Scan sister-mine warehouses and central stores to locate surplus/transferable critical spares before raising new OEM purchase requisitions",
      "source": "[SMRP-MRO §4]",
      "scope": "estate",
      "bucket": "B1",
      "freq": "Daily",
      "time": "1.5 hrs",
      "friction": "traceability",
      "agentRef": 2,
      "owner": "agent",
      "agentLabel": "Agent 2: Cross-Mine Inventory Pooling & Transfer Optimizer",
      "label": "Scan sister-mine warehouses and central stores to locate surplus/transferable critical spares before raising new OEM purchase requisitions (B1, [SMRP-MRO §4])",
      "today": "Practitioner manually reconciles cross-system documents, ERP records, and operational telemetry across disconnected spreadsheets and portals.",
      "failureMode": "Undetected variance, TCO blind spots, or delayed compliance verification leaks working capital, stalls equipment, or triggers audit exceptions.",
      "agentNote": "→ See §4 (Agent 2: Cross-Mine Inventory Pooling & Transfer Optimizer)."
    },
    {
      "code": "A03",
      "action": "Execute goods receipts (GRN), bin transfers, and work-order reservations inside SAP MM/PM",
      "source": "[CVC-Store §3]",
      "scope": "estate",
      "bucket": "B2",
      "freq": "Daily",
      "time": "1.5 hrs",
      "friction": "execution",
      "agentRef": null,
      "owner": "monolith",
      "agentLabel": "❌ (Monolith)",
      "label": "Execute goods receipts (GRN), bin transfers, and work-order reservations inside SAP MM/PM (B2, [CVC-Store §3])",
      "today": "Executed directly in the warehouse, field, negotiation room, or ERP monolith.",
      "agentNote": "❌ No. Solved by incumbent monolith system of record."
    },
    {
      "code": "A04",
      "action": "Cleanse and deduplicate SAP material master codes across superseded OEM part numbers and interchangeable Tier-1 equivalents",
      "source": "[SMRP-MRO §2]",
      "scope": "estate",
      "bucket": "B1",
      "freq": "Weekly",
      "time": "1.5 hrs",
      "friction": "consistency",
      "agentRef": 3,
      "owner": "agent",
      "agentLabel": "Agent 3: Material Master Deduplication & OEM Cross-Reference Sieve",
      "label": "Cleanse and deduplicate SAP material master codes across superseded OEM part numbers and interchangeable Tier-1 equivalents (B1, [SMRP-MRO §2])",
      "today": "Practitioner manually reconciles cross-system documents, ERP records, and operational telemetry across disconnected spreadsheets and portals.",
      "failureMode": "Undetected variance, TCO blind spots, or delayed compliance verification leaks working capital, stalls equipment, or triggers audit exceptions.",
      "agentNote": "→ See §4 (Agent 3: Material Master Deduplication & OEM Cross-Reference Sieve)."
    },
    {
      "code": "A05",
      "action": "Track high-value rotable pools (engines, transmissions, wheel motors, slurry pumps) across rebuild workshops to prevent turnaround delays",
      "source": "[OEM-RCM §5]",
      "scope": "estate",
      "bucket": "B1",
      "freq": "Weekly",
      "time": "1.5 hrs",
      "friction": "traceability",
      "agentRef": 4,
      "owner": "agent",
      "agentLabel": "Agent 4: Rotable Component Pool & Rebuild Turnaround Tracker",
      "label": "Track high-value rotable pools (engines, transmissions, wheel motors, slurry pumps) across rebuild workshops to prevent turnaround delays (B1, [OEM-RCM §5])",
      "today": "Practitioner manually reconciles cross-system documents, ERP records, and operational telemetry across disconnected spreadsheets and portals.",
      "failureMode": "Undetected variance, TCO blind spots, or delayed compliance verification leaks working capital, stalls equipment, or triggers audit exceptions.",
      "agentNote": "→ See §4 (Agent 4: Rotable Component Pool & Rebuild Turnaround Tracker)."
    },
    {
      "code": "A06",
      "action": "Audit shutdown/reline work-order material kitting completeness 14 days before planned mill or shovel outages",
      "source": "[SMRP-MRO §5]",
      "scope": "well",
      "bucket": "B1",
      "freq": "Weekly",
      "time": "1.25 hrs",
      "friction": "consistency",
      "agentRef": 5,
      "owner": "agent",
      "agentLabel": "Agent 5: Shutdown & Reline Kitting Readiness Verifier",
      "label": "Audit shutdown/reline work-order material kitting completeness 14 days before planned mill or shovel outages (B1, [SMRP-MRO §5])",
      "today": "Practitioner manually reconciles cross-system documents, ERP records, and operational telemetry across disconnected spreadsheets and portals.",
      "failureMode": "Undetected variance, TCO blind spots, or delayed compliance verification leaks working capital, stalls equipment, or triggers audit exceptions.",
      "agentNote": "→ See §4 (Agent 5: Shutdown & Reline Kitting Readiness Verifier)."
    },
    {
      "code": "A07",
      "action": "Identify slow-moving, non-moving, and obsolete (SNMO) inventory tied to retired HEMM fleets for CVC-compliant disposal or vendor buyback",
      "source": "[CVC-Store §6]",
      "scope": "estate",
      "bucket": "B1",
      "freq": "Monthly",
      "time": "1.75 hrs",
      "friction": "calculation",
      "agentRef": 6,
      "owner": "agent",
      "agentLabel": "Agent 6: Slow/Obsolete Inventory & Working-Capital Release Sieve",
      "label": "Identify slow-moving, non-moving, and obsolete (SNMO) inventory tied to retired HEMM fleets for CVC-compliant disposal or vendor buyback (B1, [CVC-Store §6])",
      "today": "Practitioner manually reconciles cross-system documents, ERP records, and operational telemetry across disconnected spreadsheets and portals.",
      "failureMode": "Undetected variance, TCO blind spots, or delayed compliance verification leaks working capital, stalls equipment, or triggers audit exceptions.",
      "agentNote": "→ See §4 (Agent 6: Slow/Obsolete Inventory & Working-Capital Release Sieve)."
    },
    {
      "code": "A08",
      "action": "Conduct physical cycle counts, bin audits, and preservation checks (anti-corrosion, bearing rotation) in remote stores",
      "source": "[CVC-Store §4]",
      "scope": "task",
      "bucket": "B3",
      "freq": "Weekly",
      "time": "2.5 hrs",
      "friction": "physical",
      "agentRef": null,
      "owner": "human",
      "agentLabel": "❌ (Live Operations / Human)",
      "label": "Conduct physical cycle counts, bin audits, and preservation checks (anti-corrosion, bearing rotation) in remote stores (B3, [CVC-Store §4])",
      "today": "Executed directly in the warehouse, field, negotiation room, or ERP monolith.",
      "agentNote": "❌ No. Irreducibly physical, statutory, or commercial human-judgment responsibility."
    },
    {
      "code": "A09",
      "action": "Inspect incoming high-value OEM spares and metallurgy test certificates at receiving dock",
      "source": "[ISO-55000 §8]",
      "scope": "task",
      "bucket": "B3",
      "freq": "Daily",
      "time": "1.5 hrs",
      "friction": "physical",
      "agentRef": null,
      "owner": "human",
      "agentLabel": "❌ (Live Operations / Human)",
      "label": "Inspect incoming high-value OEM spares and metallurgy test certificates at receiving dock (B3, [ISO-55000 §8])",
      "today": "Executed directly in the warehouse, field, negotiation room, or ERP monolith.",
      "agentNote": "❌ No. Irreducibly physical, statutory, or commercial human-judgment responsibility."
    },
    {
      "code": "A10",
      "action": "Approve emergency air-freight expediting for zero-stock critical breakdown spares",
      "source": "[SMRP-MRO §4]",
      "scope": "estate",
      "bucket": "B1",
      "freq": "Event",
      "time": "0.75 hrs",
      "friction": "judgment",
      "agentRef": null,
      "owner": "none",
      "agentLabel": "Covered in Agent 2",
      "label": "Approve emergency air-freight expediting for zero-stock critical breakdown spares (B1, [SMRP-MRO §4])",
      "today": "MRO Planner manually checks sister-mine stock, OEM lead times, and downtime cost before approving emergency air-freight expediting.",
      "failureMode": "Unnecessary air-freight spend inflates MRO opex when identical spares sit idle at a sister mine.",
      "agentNote": "→ See §4 (Covered in Agent 2: Cross-Mine Inventory Pooling & Transfer Optimizer)."
    },
    {
      "code": "A11",
      "action": "Coordinate rotable rebuild priorities with Workshop Superintendent and OEM dealer",
      "source": "[OEM-RCM §5]",
      "scope": "estate",
      "bucket": "B1",
      "freq": "Weekly",
      "time": "1.5 hrs",
      "friction": "consistency",
      "agentRef": null,
      "owner": "none",
      "agentLabel": "Covered in Agent 4",
      "label": "Coordinate rotable rebuild priorities with Workshop Superintendent and OEM dealer (B1, [OEM-RCM §5])",
      "today": "Planner manually reconciles workshop rebuild queues, core-return status, and OEM dealer turnaround SLAs across spreadsheets.",
      "failureMode": "Delayed rotable engine or hydraulic rebuilds force premature new-part purchases or extended HEMM downtime.",
      "agentNote": "→ See §4 (Covered in Agent 4: Rotable Component Pool & Rebuild Turnaround Tracker)."
    },
    {
      "code": "A12",
      "action": "Maintain SAP warehouse bin master and barcode scanner infrastructure",
      "source": "[CVC-Store §2]",
      "scope": "estate",
      "bucket": "B2",
      "freq": "Weekly",
      "time": "0.5 hrs",
      "friction": "execution",
      "agentRef": null,
      "owner": "monolith",
      "agentLabel": "❌ (Monolith)",
      "label": "Maintain SAP warehouse bin master and barcode scanner infrastructure (B2, [CVC-Store §2])",
      "today": "Executed directly in the warehouse, field, negotiation room, or ERP monolith.",
      "agentNote": "❌ No. Solved by incumbent monolith system of record."
    },
    {
      "code": "A13",
      "action": "Chair monthly Reliability-Stores alignment meeting to revise VED criticality and safety stock",
      "source": "[ISO-55000 §9]",
      "scope": "estate",
      "bucket": "B1",
      "freq": "Monthly",
      "time": "1.5 hrs",
      "friction": "calculation",
      "agentRef": null,
      "owner": "none",
      "agentLabel": "Covered in Agent 1",
      "label": "Chair monthly Reliability-Stores alignment meeting to revise VED criticality and safety stock (B1, [ISO-55000 §9])",
      "today": "Planner manually joins failure-rate history, lead-time drift, and asset criticality ahead of monthly Reliability-Stores VED reviews.",
      "failureMode": "Outdated min/max reorder points leave vital spares under-stocked while non-critical items tie up working capital.",
      "agentNote": "→ See §4 (Covered in Agent 1: Condition-Linked Critical-Spare Stockout Shield)."
    },
    {
      "code": "A14",
      "action": "Sign off annual statutory physical stock verification and obsolete write-off committee notes",
      "source": "[CVC-Store §6]",
      "scope": "estate",
      "bucket": "B1",
      "freq": "Quarterly",
      "time": "2.0 hrs",
      "friction": "assembly",
      "agentRef": null,
      "owner": "none",
      "agentLabel": "Covered in Agent 6",
      "label": "Sign off annual statutory physical stock verification and obsolete write-off committee notes (B1, [CVC-Store §6])",
      "today": "Planner manually reconciles physical stock-count variances, non-moving ageing buckets, and write-off justifications for the annual committee.",
      "failureMode": "Obsolete spares accumulate silently on the balance sheet while statutory audit sign-off drags.",
      "agentNote": "→ See §4 (Covered in Agent 6: Slow/Obsolete Inventory & Working-Capital Release Sieve)."
    },
    {
      "code": "A15",
      "action": "Enforce hazardous-material warehouse safety (reagents, oils, pressurized cylinders, lifting gear)",
      "source": "[ISO-55000 §7]",
      "scope": "task",
      "bucket": "B3",
      "freq": "Weekly",
      "time": "1.0 hrs",
      "friction": "physical",
      "agentRef": null,
      "owner": "human",
      "agentLabel": "❌ (Live Operations / Human)",
      "label": "Enforce hazardous-material warehouse safety (reagents, oils, pressurized cylinders, lifting gear) (B3, [ISO-55000 §7])",
      "today": "Executed directly in the warehouse, field, negotiation room, or ERP monolith.",
      "agentNote": "❌ No. Irreducibly physical, statutory, or commercial human-judgment responsibility."
    }
  ],
  "agents": [
    {
      "n": 1,
      "name": "Condition-Linked Critical-Spare Stockout Shield",
      "oneLine": "Correlates live VHMS/PI vibration & SOS oil-wear warnings with SAP stock and OEM lead times to catch looming stockouts before breakdown.",
      "frictionSolved": "Eliminates 1.50 hours per cycle of manual cross-system assembly and verification.",
      "reads": "PI/VHMS health alerts, SAP MM stock/open POs, OEM lead times, PM schedule.",
      "does": "Flags any critical component where predicted time-to-failure is shorter than OEM delivery lead time + zero local stock.",
      "returns": "Daily Critical-Spare Stockout Early-Warning Board.",
      "stopsAt": "Issuing emergency purchase orders without budget approval.",
      "failureModes": "If a SAG mill or primary shovel shows rising bearing wear with 0 spares on site and >60-day OEM lead time, fires [CATASTROPHIC DOWNTIME RISK — EXPEDITE OR POOL TRANSFER].",
      "agentId": "OG-P73-A01"
    },
    {
      "n": 2,
      "name": "Cross-Mine Inventory Pooling & Transfer Optimizer",
      "oneLine": "Searches across all sister-mine warehouses and central stores before a new PR is raised, surfacing transferable surplus spares.",
      "frictionSolved": "Eliminates 1.25 hours per cycle of manual cross-system assembly and verification.",
      "reads": "Multi-site SAP MM stock tables, pending PRs, inter-mine transit times.",
      "does": "Matches pending PRs against idle/excess stock at sister mines and drafts inter-plant stock transfer orders (STOs).",
      "returns": "Cross-Mine Surplus Transfer & Cash-Saved Ledger.",
      "stopsAt": "Moving safety-critical insurance spares below another mine's VED floor.",
      "failureModes": "Never recommends draining a sister mine below its minimum VED safety stock; flags [VED Floor Protected].",
      "agentId": "OG-P73-A02"
    },
    {
      "n": 3,
      "name": "Material Master Deduplication & OEM Cross-Reference Sieve",
      "oneLine": "Normalizes messy free-text spare descriptions, links superseded OEM part numbers, and flags duplicate SKUs inflating inventory.",
      "frictionSolved": "Eliminates 1.25 hours per cycle of manual cross-system assembly and verification.",
      "reads": "SAP material master, OEM supersession catalogues, vendor part cross-references.",
      "does": "Identifies exact duplicate SKUs stored under different codes and recommends master-data merges.",
      "returns": "Material Master Clean-Up & Deduplication Pack.",
      "stopsAt": "Deleting active SAP material codes automatically.",
      "failureModes": "If two SKUs share identical OEM part number and metallurgy spec with >₹50L combined stock, flags [DUPLICATE WORKING CAPITAL — CONSOLIDATE].",
      "agentId": "OG-P73-A03"
    },
    {
      "n": 4,
      "name": "Rotable Component Pool & Rebuild Turnaround Tracker",
      "oneLine": "Tracks serialised engines, transmissions, wheel motors, and slurry pumps through removal, workshop rebuild, test-bench, and ready-for-issue.",
      "frictionSolved": "Eliminates 1.25 hours per cycle of manual cross-system assembly and verification.",
      "reads": "Workshop job cards, OEM dealer rebuild ETAs, fleet component-hour projections.",
      "does": "Forecasts rotable pool depletion 60 days ahead and escalates stalled workshop rebuilds.",
      "returns": "Rotable Pool Health & Rebuild Bottleneck Report.",
      "stopsAt": "Releasing uncertified rebuilt components into service.",
      "failureModes": "If ready-for-issue 240T truck wheel-motor pool drops to 1 unit with 3 trucks approaching overhaul hours, alerts [ROTABLE POOL CRISIS — EXPEDITE REBUILD].",
      "agentId": "OG-P73-A04"
    },
    {
      "n": 5,
      "name": "Shutdown & Reline Kitting Readiness Verifier",
      "oneLine": "Audits 100% bill-of-materials availability for planned mill relines and shovel shutdowns 14 days prior to outage.",
      "frictionSolved": "Eliminates 1.05 hours per cycle of manual cross-system assembly and verification.",
      "reads": "SAP PM shutdown work orders, BOMs, warehouse stock, open PO ETAs.",
      "does": "Flags missing bolts, gaskets, or liner segments that would stall a multi-crore shutdown mid-execution.",
      "returns": "T-14 Shutdown Material Kitting Scorecard.",
      "stopsAt": "Postponing statutory/safety plant shutdowns.",
      "failureModes": "If any critical-path mill-reline part has no confirmed delivery by T-5, fires [SHUTDOWN DELAY RISK — ESCALATE EXPEDITING].",
      "agentId": "OG-P73-A05"
    },
    {
      "n": 6,
      "name": "Slow/Obsolete Inventory & Working-Capital Release Sieve",
      "oneLine": "Identifies non-moving spares (>36 months) linked to retired equipment models and drafts CVC-compliant disposal or vendor buyback packs.",
      "frictionSolved": "Eliminates 1.75 hours per cycle of manual cross-system assembly and verification.",
      "reads": "SAP inventory aging, active HEMM fleet asset register, OEM buyback clauses.",
      "does": "Separates genuine long-life insurance spares from truly obsolete parts tied to scrapped machines.",
      "returns": "Working-Capital Release & Obsolete Disposal Dossier.",
      "stopsAt": "Approving financial inventory write-offs.",
      "failureModes": "Flags genuine insurance spares for active draglines/mills as [PROTECTED INSURANCE SPARE — DO NOT SCRAP].",
      "agentId": "OG-P73-A06"
    }
  ],
  "valueModel": {
    "rule": "Quantify the unit. Never multiply into enterprise rupee totals. The operator provides their own site/contract multiplier.",
    "rows": [
      {
        "agent": "Condition-Linked Critical-Spare Stockout Shield",
        "unit": "1 Operational Cycle",
        "beforeHours": 1.75,
        "afterHours": 0.25,
        "savedHours": 1.5,
        "frictionRemoved": "Cross-silo commercial/MRO assembly drag"
      },
      {
        "agent": "Cross-Mine Inventory Pooling & Transfer Optimizer",
        "unit": "1 Operational Cycle",
        "beforeHours": 1.5,
        "afterHours": 0.25,
        "savedHours": 1.25,
        "frictionRemoved": "Cross-silo commercial/MRO assembly drag"
      },
      {
        "agent": "Material Master Deduplication & OEM Cross-Reference Sieve",
        "unit": "1 Operational Cycle",
        "beforeHours": 1.5,
        "afterHours": 0.25,
        "savedHours": 1.25,
        "frictionRemoved": "Cross-silo commercial/MRO assembly drag"
      },
      {
        "agent": "Rotable Component Pool & Rebuild Turnaround Tracker",
        "unit": "1 Operational Cycle",
        "beforeHours": 1.5,
        "afterHours": 0.25,
        "savedHours": 1.25,
        "frictionRemoved": "Cross-silo commercial/MRO assembly drag"
      },
      {
        "agent": "Shutdown & Reline Kitting Readiness Verifier",
        "unit": "1 Operational Cycle",
        "beforeHours": 1.25,
        "afterHours": 0.2,
        "savedHours": 1.05,
        "frictionRemoved": "Cross-silo commercial/MRO assembly drag"
      },
      {
        "agent": "Slow/Obsolete Inventory & Working-Capital Release Sieve",
        "unit": "1 Operational Cycle",
        "beforeHours": 1.75,
        "afterHours": 0.0,
        "savedHours": 1.75,
        "frictionRemoved": "Cross-silo commercial/MRO assembly drag"
      }
    ],
    "total": {
      "unit": "Standard Operational Cycle",
      "beforeHours": 9.25,
      "afterHours": 1.2,
      "savedHours": 8.05,
      "frictionRemoved": "Eliminates cross-silo TBE, BCM billing, and MRO assembly drag",
      "label": "Total Operational Cycle Impact"
    }
  },
  "citations": [
    {
      "key": "[ISO-55000]",
      "citation": "ISO, ISO 55000 Asset Management — Critical Spares & Lifecycle Reliability",
      "locator": "iso.org",
      "type": "Asset Standard",
      "supports": "Criticality ranking (VED/ABC) and Reliability-Centered Maintenance (RCM) spares"
    },
    {
      "key": "[SMRP-MRO]",
      "citation": "SMRP, Best Practice Metrics — MRO Inventory Turns, Stockout Rate & Wrench Time",
      "locator": "smrp.org",
      "type": "Maintenance Standard",
      "supports": "Insurance spares, rotable component tracking, and kitting readiness"
    },
    {
      "key": "[OEM-RCM]",
      "citation": "Caterpillar / Komatsu / Metso, Component Rebuild & Scheduled Oil Sampling (SOS) Guides",
      "locator": "smenet.org",
      "type": "Engineering Reference",
      "supports": "Component life hours (engines, transmissions, mill trunnions) and lead-time alignment"
    },
    {
      "key": "[CVC-Store]",
      "citation": "CVC / PSU Stores Manual, Slow/Non-Moving Inventory & Obsolete Disposal Governance",
      "locator": "cvc.gov.in",
      "type": "Governance Standard",
      "supports": "Annual physical stock verification and surplus/obsolete write-off rules"
    }
  ],
  "negativeSearch": {
    "searched": "ERP/procurement specifications for SAP PM / MM / IBM Maximo / Warehouse Management and mining supply-chain literature for \"autonomous cross-silo TBE/PVF/BCM/MRO reconciliation joining ERP, drone LiDAR meshes, and live PI/Dispatch operating hours with CVC audit trails\".",
    "result": "Negative Search, 2026-12. Commercial ERPs and e-procurement portals manage transactional POs and bids well, but none autonomously reconcile live operational telemetry, drone volumetric meshes, and statutory CVC/TCO constraints across silos."
  },
  "line": "\"Remote mines don't suffer from too little inventory—they suffer from holding ₹100 crore of the wrong spares while waiting six weeks on one ₹8-lakh hydraulic pump.\"",
  "openQuestions": [
    "How many crores in annual MDO/OBR or explosives PVF leakage sit hidden between survey/Dispatch actuals and monthly ERP invoices?",
    "How often does a lowest-price L1 spare-part award trigger premature equipment failure costing 10x the upfront saving?"
  ]
};
