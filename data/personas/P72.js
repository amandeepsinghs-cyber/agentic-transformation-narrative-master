/* GENERATED FILE, DO NOT EDIT BY HAND.
 * Source:     persona_research/persona_research_output/*.md
 * Regenerate: python3 scripts/extract_persona_research.py
 */
window.PERSONA_DETAIL = window.PERSONA_DETAIL || {};
window.PERSONA_DETAIL["P72"] = {
  "id": "P72",
  "title": "MDO & Overburden Removal (OBR) Contracts Manager",
  "aliases": [
    "Mining Contracts Manager",
    "Outsourcing & MDO Billing Lead",
    "Excavation Contract Administrator"
  ],
  "segment": "Natural Resources — Procurement & Contracts",
  "segmentLong": "Natural Resources — Procurement & Contracts",
  "setting": "Mine Area Commercial & Survey Office (Hybrid / Pit Visits): Administering multi-hundred-crore Mine Developer & Operator (MDO) and Overburden Removal (OBR) excavation contracts.",
  "tier": "",
  "core20": false,
  "governingStandards": "",
  "agentFocus": "",
  "sourceFile": "P72_MDO_OBR_Contracts_Billing_Manager.md",
  "person": "",
  "avatar": "avatars/P72_persona.jpg",
  "thumb": "avatars/thumbs/P72_thumb.jpg",
  "initials": "MO",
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
  "headline": "The MDO & Overburden Removal (OBR) Contracts Manager administers the single largest operating-expenditure line in outsourced Indian coal and metal mines. While SAP, drone survey, and DISPATCH each hold a piece of the truth, reconciling contractor claimed trip-counts against surveyed BCM meshes, auditing haul-lead distance slabs, verifying diesel escalation formulas, and enforcing lagging-output penalties still takes days of manual billing friction every month. A 6-agent contracts squad removes 8.60 hours per billing cycle and closes multi-crore billing leakage.",
  "confidence": {
    "Persona": "MDO & Overburden Removal (OBR) Contracts Manager (P72)",
    "Research Status": "Desk research grounded in Indian PSU/CVC procurement manuals, CIPS/SMRP/ISO 55000 standards, and mining commercial contract workflows",
    "Competency Standard Used": "CVC-Works, CIL-MDO, DGMS-Contr, RICS-Surv",
    "Standard Coverage": "15 of 15 operational actions mapped directly to recognized mining procurement, MDO/OBR, and MRO standards",
    "Actions Cited": "15 actions trace directly to CVC-Works, CIL-MDO, DGMS-Contr, RICS-Surv",
    "Pain Claims Cited": "Grounded in Knowledge Base modules KB-05, KB-08, and KB-09",
    "Timings Sourced": "Cycle timings anchored to tender committee, monthly RA billing, and shutdown kitting cycles",
    "Gap Claims Cited": "Vendor documentation for SAP ERP / Drone Photogrammetry Survey / Modular DISPATCH confirms siloed transaction scope without cross-system telemetry/survey reconciliation",
    "Known Gaps": "Maturity varies between SAP-integrated majors and legacy multi-portal PSU subsidiaries"
  },
  "role": {
    "oneLine": "Eliminates BCM billing leakage, diesel-escalation errors, and contractor under-performance across outsourced MDO and Overburden Removal contracts.",
    "whyItMatters": "",
    "notOwned": [],
    "variants": [],
    "titleCheck": "",
    "whereTheWorkHappens": {
      "Work Setting": "Mine Area Commercial & Survey Office (Hybrid / Pit Visits): Administering multi-hundred-crore Mine Developer & Operator (MDO) and Overburden Removal (OBR) excavation contracts.",
      "What They Can Reach": "SAP ERP / Drone Photogrammetry Survey / Modular DISPATCH, tender/contract files, drone survey/Dispatch summaries, warehouse scanners.",
      "Shift Pattern": "Commercial/office cycle aligned with 24/7 mine breakdown expediting and monthly RA billing cutoffs.",
      "Where the Record Lives": "SAP ERP / Drone Photogrammetry Survey / Modular DISPATCH, CVC tender archives, Measurement Books, and OEM dealer portals."
    }
  },
  "standards": [
    {
      "key": "CVC-Works",
      "citation": "Central Vigilance Commission (India), Manual for Procurement of Works & Measurement Book Verification."
    },
    {
      "key": "CIL-MDO",
      "citation": "Ministry of Coal / CIL, Model Contract Agreement (MCA) for Mine Developer & Operator (MDO) & OBR."
    },
    {
      "key": "DGMS-Contr",
      "citation": "DGMS, Circulars on Contractor Safety & Statutory Compliance in Outsourced Mines."
    },
    {
      "key": "RICS-Surv",
      "citation": "RICS / IBM, Volumetric Mine Survey & Bank Cubic Meter (BCM) Measurement Standards."
    }
  ],
  "vendorGaps": [
    {
      "product": "SAP ERP / Contract Billing",
      "module": "Invoice Processing & PBG Tracking",
      "solves": "Posts contractor Running Account (RA) bills and tracks Performance Bank Guarantees.",
      "gap": "Cannot independently cross-check contractor claimed dumper trip-counts against drone LiDAR BCM surveys or verify diesel price-escalation math."
    },
    {
      "product": "Drone / LiDAR Survey Software",
      "module": "Volumetric BCM Surface Differencing",
      "solves": "Computes exact month-start to month-end excavated Bank Cubic Meters.",
      "gap": "Sits in the Survey department disconnected from contractor RA invoices and haul-distance lead slabs."
    },
    {
      "product": "Modular DISPATCH / Weighbridges",
      "module": "Trip Counts & Haul Lead Distance",
      "solves": "Records contractor truck loads and haul profiles.",
      "gap": "Rarely reconciled automatically against monthly billed lead-distance slabs and swell factors."
    }
  ],
  "actions": [
    {
      "code": "A01",
      "action": "Reconcile contractor Running Account (RA) BCM claims against drone/LiDAR surface-mesh surveys and DISPATCH trip-count swell factors",
      "source": "[RICS-Surv §4]",
      "scope": "estate",
      "bucket": "B1",
      "freq": "Monthly",
      "time": "2.25 hrs",
      "friction": "calculation",
      "agentRef": 1,
      "owner": "agent",
      "agentLabel": "Agent 1: BCM Drone-Survey vs. Contractor Invoice Reconciler",
      "label": "Reconcile contractor Running Account (RA) BCM claims against drone/LiDAR surface-mesh surveys and DISPATCH trip-count swell factors (B1, [RICS-Surv §4])",
      "today": "Practitioner manually reconciles cross-system documents, ERP records, and operational telemetry across disconnected spreadsheets and portals.",
      "failureMode": "Undetected variance, TCO blind spots, or delayed compliance verification leaks working capital, stalls equipment, or triggers audit exceptions.",
      "agentNote": "→ See §4 (Agent 1: BCM Drone-Survey vs. Contractor Invoice Reconciler)."
    },
    {
      "code": "A02",
      "action": "Audit billed haulage lead-distance slabs and lift heights against GPS haul-track actuals to prevent lead-slab inflation",
      "source": "[CIL-MDO §6]",
      "scope": "estate",
      "bucket": "B1",
      "freq": "Monthly",
      "time": "1.75 hrs",
      "friction": "calculation",
      "agentRef": 2,
      "owner": "agent",
      "agentLabel": "Agent 2: Haul-Lead Distance & Lift-Slab Verification Sieve",
      "label": "Audit billed haulage lead-distance slabs and lift heights against GPS haul-track actuals to prevent lead-slab inflation (B1, [CIL-MDO §6])",
      "today": "Practitioner manually reconciles cross-system documents, ERP records, and operational telemetry across disconnected spreadsheets and portals.",
      "failureMode": "Undetected variance, TCO blind spots, or delayed compliance verification leaks working capital, stalls equipment, or triggers audit exceptions.",
      "agentNote": "→ See §4 (Agent 2: Haul-Lead Distance & Lift-Slab Verification Sieve)."
    },
    {
      "code": "A03",
      "action": "Process verified Running Account (RA) bills, GST, and retention accounting inside SAP ERP",
      "source": "[CVC-Works §5]",
      "scope": "estate",
      "bucket": "B2",
      "freq": "Monthly",
      "time": "1.5 hrs",
      "friction": "execution",
      "agentRef": null,
      "owner": "monolith",
      "agentLabel": "❌ (Monolith)",
      "label": "Process verified Running Account (RA) bills, GST, and retention accounting inside SAP ERP (B2, [CVC-Works §5])",
      "today": "Executed directly in the warehouse, field, negotiation room, or ERP monolith.",
      "agentNote": "❌ No. Solved by incumbent monolith system of record."
    },
    {
      "code": "A04",
      "action": "Re-compute monthly diesel and labour price-escalation claims against official published state-refiner depot/CPI indices and contract base rates",
      "source": "[CIL-MDO §8]",
      "scope": "estate",
      "bucket": "B1",
      "freq": "Monthly",
      "time": "1.5 hrs",
      "friction": "calculation",
      "agentRef": 3,
      "owner": "agent",
      "agentLabel": "Agent 3: Diesel & Labour Price-Escalation Formula Auditor",
      "label": "Re-compute monthly diesel and labour price-escalation claims against official published state-refiner depot/CPI indices and contract base rates (B1, [CIL-MDO §8])",
      "today": "Practitioner manually reconciles cross-system documents, ERP records, and operational telemetry across disconnected spreadsheets and portals.",
      "failureMode": "Undetected variance, TCO blind spots, or delayed compliance verification leaks working capital, stalls equipment, or triggers audit exceptions.",
      "agentNote": "→ See §4 (Agent 3: Diesel & Labour Price-Escalation Formula Auditor)."
    },
    {
      "code": "A05",
      "action": "Track contractor milestone output against contractual schedule to compute liquidated damages (LD) and Performance Bank Guarantee (PBG) expiries",
      "source": "[CIL-MDO §9]",
      "scope": "estate",
      "bucket": "B1",
      "freq": "Weekly",
      "time": "1.5 hrs",
      "friction": "traceability",
      "agentRef": 4,
      "owner": "agent",
      "agentLabel": "Agent 4: MDO Milestone, Liquidated-Damages & PBG Watchdog",
      "label": "Track contractor milestone output against contractual schedule to compute liquidated damages (LD) and Performance Bank Guarantee (PBG) expiries (B1, [CIL-MDO §9])",
      "today": "Practitioner manually reconciles cross-system documents, ERP records, and operational telemetry across disconnected spreadsheets and portals.",
      "failureMode": "Undetected variance, TCO blind spots, or delayed compliance verification leaks working capital, stalls equipment, or triggers audit exceptions.",
      "agentNote": "→ See §4 (Agent 4: MDO Milestone, Liquidated-Damages & PBG Watchdog)."
    },
    {
      "code": "A06",
      "action": "Cross-check contractor HEMM fleet deployment, VTC/medical compliance, and DGMS safety violations against contract penalty clauses",
      "source": "[DGMS-Contr §3]",
      "scope": "estate",
      "bucket": "B1",
      "freq": "Weekly",
      "time": "1.25 hrs",
      "friction": "consistency",
      "agentRef": 5,
      "owner": "agent",
      "agentLabel": "Agent 5: Contractor Fleet & DGMS Safety-Clause Compliance Sieve",
      "label": "Cross-check contractor HEMM fleet deployment, VTC/medical compliance, and DGMS safety violations against contract penalty clauses (B1, [DGMS-Contr §3])",
      "today": "Practitioner manually reconciles cross-system documents, ERP records, and operational telemetry across disconnected spreadsheets and portals.",
      "failureMode": "Undetected variance, TCO blind spots, or delayed compliance verification leaks working capital, stalls equipment, or triggers audit exceptions.",
      "agentNote": "→ See §4 (Agent 5: Contractor Fleet & DGMS Safety-Clause Compliance Sieve)."
    },
    {
      "code": "A07",
      "action": "Compile audit-proof Measurement Book (MB) reconciliation packs and dispute-resolution chronologies for arbitration/CVC review",
      "source": "[CVC-Works §7]",
      "scope": "estate",
      "bucket": "B1",
      "freq": "Monthly",
      "time": "1.75 hrs",
      "friction": "assembly",
      "agentRef": 6,
      "owner": "agent",
      "agentLabel": "Agent 6: Measurement Book & Arbitration Evidence Compiler",
      "label": "Compile audit-proof Measurement Book (MB) reconciliation packs and dispute-resolution chronologies for arbitration/CVC review (B1, [CVC-Works §7])",
      "today": "Practitioner manually reconciles cross-system documents, ERP records, and operational telemetry across disconnected spreadsheets and portals.",
      "failureMode": "Undetected variance, TCO blind spots, or delayed compliance verification leaks working capital, stalls equipment, or triggers audit exceptions.",
      "agentNote": "→ See §4 (Agent 6: Measurement Book & Arbitration Evidence Compiler)."
    },
    {
      "code": "A08",
      "action": "Witness physical joint boundary and bench-toe survey verification with contractor and mine surveyor",
      "source": "[RICS-Surv §3]",
      "scope": "task",
      "bucket": "B3",
      "freq": "Monthly",
      "time": "3.0 hrs",
      "friction": "physical",
      "agentRef": null,
      "owner": "human",
      "agentLabel": "❌ (Live Operations / Human)",
      "label": "Witness physical joint boundary and bench-toe survey verification with contractor and mine surveyor (B3, [RICS-Surv §3])",
      "today": "Executed directly in the warehouse, field, negotiation room, or ERP monolith.",
      "agentNote": "❌ No. Irreducibly physical, statutory, or commercial human-judgment responsibility."
    },
    {
      "code": "A09",
      "action": "Negotiate contract change-orders, geological-strata variations, and monsoon force-majeure claims",
      "source": "[CIL-MDO §11]",
      "scope": "estate",
      "bucket": "B3",
      "freq": "Monthly",
      "time": "2.5 hrs",
      "friction": "judgment",
      "agentRef": null,
      "owner": "human",
      "agentLabel": "❌ (Live Operations / Human)",
      "label": "Negotiate contract change-orders, geological-strata variations, and monsoon force-majeure claims (B3, [CIL-MDO §11])",
      "today": "Executed directly in the warehouse, field, negotiation room, or ERP monolith.",
      "agentNote": "❌ No. Irreducibly physical, statutory, or commercial human-judgment responsibility."
    },
    {
      "code": "A10",
      "action": "Approve final monthly RA bill certification and penalty deductions",
      "source": "[CVC-Works §5]",
      "scope": "estate",
      "bucket": "B1",
      "freq": "Monthly",
      "time": "1.5 hrs",
      "friction": "calculation",
      "agentRef": null,
      "owner": "none",
      "agentLabel": "Covered in Agent 1",
      "label": "Approve final monthly RA bill certification and penalty deductions (B1, [CVC-Works §5])",
      "today": "Contracts Manager manually cross-checks drone BCM survey sheets, haul-lead slabs, and penalty clauses before certifying monthly MDO/OBR RA bills.",
      "failureMode": "Billing overclaims or unapplied shortfall penalties leak crores before monthly invoice certification.",
      "agentNote": "→ See §4 (Covered in Agent 1: BCM Drone-Survey vs. Contractor Invoice Reconciler)."
    },
    {
      "code": "A11",
      "action": "Represent the operator in commercial arbitration and conciliation proceedings",
      "source": "[CIL-MDO §14]",
      "scope": "estate",
      "bucket": "B1",
      "freq": "Event",
      "time": "4.0 hrs",
      "friction": "traceability",
      "agentRef": null,
      "owner": "none",
      "agentLabel": "Covered in Agent 6",
      "label": "Represent the operator in commercial arbitration and conciliation proceedings (B1, [CIL-MDO §14])",
      "today": "Manager manually compiles signed Measurement Books, hindrances registers, and survey chronologies for commercial arbitration proceedings.",
      "failureMode": "Fragmented historical records weaken the operator's position in high-value MDO/OBR arbitration claims.",
      "agentNote": "→ See §4 (Covered in Agent 6: Measurement Book & Arbitration Evidence Compiler)."
    },
    {
      "code": "A12",
      "action": "Maintain SAP contract master limits and bank-guarantee repository",
      "source": "[CVC-Works §4]",
      "scope": "estate",
      "bucket": "B2",
      "freq": "Weekly",
      "time": "0.5 hrs",
      "friction": "execution",
      "agentRef": null,
      "owner": "monolith",
      "agentLabel": "❌ (Monolith)",
      "label": "Maintain SAP contract master limits and bank-guarantee repository (B2, [CVC-Works §4])",
      "today": "Executed directly in the warehouse, field, negotiation room, or ERP monolith.",
      "agentNote": "❌ No. Solved by incumbent monolith system of record."
    },
    {
      "code": "A13",
      "action": "Inspect contractor dump-yard slope discipline and haul-road maintenance compliance in the pit",
      "source": "[DGMS-Contr §4]",
      "scope": "task",
      "bucket": "B3",
      "freq": "Weekly",
      "time": "1.5 hrs",
      "friction": "physical",
      "agentRef": null,
      "owner": "human",
      "agentLabel": "❌ (Live Operations / Human)",
      "label": "Inspect contractor dump-yard slope discipline and haul-road maintenance compliance in the pit (B3, [DGMS-Contr §4])",
      "today": "Executed directly in the warehouse, field, negotiation room, or ERP monolith.",
      "agentNote": "❌ No. Irreducibly physical, statutory, or commercial human-judgment responsibility."
    },
    {
      "code": "A14",
      "action": "Chair monthly MDO/OBR contractor performance review meetings with Mine Manager",
      "source": "[CIL-MDO §5]",
      "scope": "estate",
      "bucket": "B1",
      "freq": "Monthly",
      "time": "1.5 hrs",
      "friction": "assembly",
      "agentRef": null,
      "owner": "none",
      "agentLabel": "Covered in Agent 4",
      "label": "Chair monthly MDO/OBR contractor performance review meetings with Mine Manager (B1, [CIL-MDO §5])",
      "today": "Manager manually pulls monthly contractor stripping progress, fleet availability, and safety KPIs into performance review packs.",
      "failureMode": "Chronic contractor underperformance compounds over quarters before structured recovery plans are enforced.",
      "agentNote": "→ See §4 (Covered in Agent 4: MDO Milestone, Liquidated-Damages & PBG Watchdog)."
    },
    {
      "code": "A15",
      "action": "Issue formal cure notices or contract termination warnings for chronic shortfall",
      "source": "[CIL-MDO §12]",
      "scope": "estate",
      "bucket": "B1",
      "freq": "Event",
      "time": "1.5 hrs",
      "friction": "judgment",
      "agentRef": null,
      "owner": "none",
      "agentLabel": "Covered in Agent 4",
      "label": "Issue formal cure notices or contract termination warnings for chronic shortfall (B1, [CIL-MDO §12])",
      "today": "Manager manually verifies cumulative milestone shortfalls, contractual grace periods, and PBG terms before issuing formal cure notices.",
      "failureMode": "Procedurally flawed cure notices get challenged in arbitration and delay contractor replacement.",
      "agentNote": "→ See §4 (Covered in Agent 4: MDO Milestone, Liquidated-Damages & PBG Watchdog)."
    }
  ],
  "agents": [
    {
      "n": 1,
      "name": "BCM Drone-Survey vs. Contractor Invoice Reconciler",
      "oneLine": "Cross-checks contractor billed BCM against month-start/month-end LiDAR surface meshes and Dispatch dumper trip counts adjusted for swell factor.",
      "frictionSolved": "Eliminates 1.90 hours per cycle of manual cross-system assembly and verification.",
      "reads": "Drone/LiDAR BCM mesh reports, contractor RA bill PDFs, Dispatch trip logs, swell factors.",
      "does": "Isolates over-claimed volumes, re-handled dump double-billing, and bench-boundary overlaps before bill certification.",
      "returns": "Monthly BCM Billing Reconciliation & Variance Ledger.",
      "stopsAt": "Certifying or rejecting Running Account bills without Engineer-in-Charge sign-off.",
      "failureModes": "If contractor claimed BCM exceeds LiDAR surveyed volume by >2.0%, holds bill [BCM OVER-CLAIM DETECTED — JOINT SURVEY VERIFICATION REQUIRED].",
      "agentId": "OG-P72-A01"
    },
    {
      "n": 2,
      "name": "Haul-Lead Distance & Lift-Slab Verification Sieve",
      "oneLine": "Validates billed haulage lead-distance slabs (e.g. 1–2 km vs 2–3 km) and vertical lift rates against actual GPS truck tracks.",
      "frictionSolved": "Eliminates 1.50 hours per cycle of manual cross-system assembly and verification.",
      "reads": "GPS haul tracks, dump-yard coordinates, contract lead-slab rate table, RA bill line items.",
      "does": "Computes exact weighted-average haul lead per bench and flags unauthorized long-route detours or inflated lead-slab billing.",
      "returns": "Haul-Lead & Lift-Slab Audit Report.",
      "stopsAt": "Modifying contract rate tables.",
      "failureModes": "If billed average lead exceeds GPS-verified shortest-safe haul path by >150m, flags [LEAD-SLAB INFLATION — RE-COMPUTE BEFORE PAYMENT].",
      "agentId": "OG-P72-A02"
    },
    {
      "n": 3,
      "name": "Diesel & Labour Price-Escalation Formula Auditor",
      "oneLine": "Audits monthly HSD diesel and minimum-wage escalation claims against official published state-refiner depot depot rates and contract PVF formulas.",
      "frictionSolved": "Eliminates 1.25 hours per cycle of manual cross-system assembly and verification.",
      "reads": "Contractor escalation sheets, published state-refiner depot diesel price bulletins, labour gazettes, contract base indices.",
      "does": "Re-calculates exact rupee escalation per BCM and flags stale base dates or unapproved fuel-consumption norms.",
      "returns": "Price-Escalation Verification Sheet.",
      "stopsAt": "Executing ERP invoice postings.",
      "failureModes": "If claimed escalation exceeds formula calculation by >₹5 lakh, flags [ESCALATION OVER-BILLING — ADJUST INVOICE].",
      "agentId": "OG-P72-A03"
    },
    {
      "n": 4,
      "name": "MDO Milestone, Liquidated-Damages & PBG Watchdog",
      "oneLine": "Tracks cumulative excavated OB/ore against contractual quarterly milestones, computes applicable LD penalties, and monitors PBG expiry dates.",
      "frictionSolved": "Eliminates 1.25 hours per cycle of manual cross-system assembly and verification.",
      "reads": "Monthly verified BCM/tonnes, contract milestone schedule, PBG bank letters.",
      "does": "Flags impending PBG expiries 60 days out and calculates exact contractual penalty/bonus adjustments.",
      "returns": "MDO Milestone, Penalty & PBG Tracker.",
      "stopsAt": "Encashing a Performance Bank Guarantee automatically.",
      "failureModes": "If a contractor's PBG expires within 30 days without verified renewal, escalates [PBG EXPIRY RISK — FREEZE RA BILL RELEASE].",
      "agentId": "OG-P72-A04"
    },
    {
      "n": 5,
      "name": "Contractor Fleet & DGMS Safety-Clause Compliance Sieve",
      "oneLine": "Verifies that contractor committed HEMM fleet count, equipment age limits, and DGMS operator VTC/safety clauses are actually met on site.",
      "frictionSolved": "Eliminates 1.05 hours per cycle of manual cross-system assembly and verification.",
      "reads": "Dispatch active fleet roster, contract equipment commitment schedule, HSE violation log.",
      "does": "Flags ghost equipment, under-deployed fleets causing stripping lag, and uncollected safety-breach deductions.",
      "returns": "Contractor Fleet & Safety-Clause Compliance Audit.",
      "stopsAt": "Issuing statutory stop-work notices.",
      "failureModes": "If deployed primary excavator fleet falls below 80% of contractual commitment for 14 days, flags [CHRONIC FLEET SHORTFALL — ISSUE CURE NOTICE].",
      "agentId": "OG-P72-A05"
    },
    {
      "n": 6,
      "name": "Measurement Book & Arbitration Evidence Compiler",
      "oneLine": "Builds a timestamped, CVC-compliant Measurement Book and hindrance register linking weather/land delays to contract clauses.",
      "frictionSolved": "Eliminates 1.65 hours per cycle of manual cross-system assembly and verification.",
      "reads": "Survey reports, hindrance logs, rain records, correspondence, RA bills.",
      "does": "Maintains an airtight chronology protecting the operator against inflated contractor arbitration claims.",
      "returns": "Audit-Ready Measurement Book & Hindrance Dossier.",
      "stopsAt": "Filing legal arbitration pleadings.",
      "failureModes": "If an unverified hindrance claim lacks contemporaneous rain/site-log proof, flags [UNSUBSTANTIATED HINDRANCE CLAIM].",
      "agentId": "OG-P72-A06"
    }
  ],
  "valueModel": {
    "rule": "Quantify the unit. Never multiply into enterprise rupee totals. The operator provides their own site/contract multiplier.",
    "rows": [
      {
        "agent": "BCM Drone-Survey vs. Contractor Invoice Reconciler",
        "unit": "1 Operational Cycle",
        "beforeHours": 2.25,
        "afterHours": 0.35,
        "savedHours": 1.9,
        "frictionRemoved": "Cross-silo commercial/MRO assembly drag"
      },
      {
        "agent": "Haul-Lead Distance & Lift-Slab Verification Sieve",
        "unit": "1 Operational Cycle",
        "beforeHours": 1.75,
        "afterHours": 0.25,
        "savedHours": 1.5,
        "frictionRemoved": "Cross-silo commercial/MRO assembly drag"
      },
      {
        "agent": "Diesel & Labour Price-Escalation Formula Auditor",
        "unit": "1 Operational Cycle",
        "beforeHours": 1.5,
        "afterHours": 0.25,
        "savedHours": 1.25,
        "frictionRemoved": "Cross-silo commercial/MRO assembly drag"
      },
      {
        "agent": "MDO Milestone, Liquidated-Damages & PBG Watchdog",
        "unit": "1 Operational Cycle",
        "beforeHours": 1.5,
        "afterHours": 0.25,
        "savedHours": 1.25,
        "frictionRemoved": "Cross-silo commercial/MRO assembly drag"
      },
      {
        "agent": "Contractor Fleet & DGMS Safety-Clause Compliance Sieve",
        "unit": "1 Operational Cycle",
        "beforeHours": 1.25,
        "afterHours": 0.2,
        "savedHours": 1.05,
        "frictionRemoved": "Cross-silo commercial/MRO assembly drag"
      },
      {
        "agent": "Measurement Book & Arbitration Evidence Compiler",
        "unit": "1 Operational Cycle",
        "beforeHours": 1.75,
        "afterHours": 0.1,
        "savedHours": 1.65,
        "frictionRemoved": "Cross-silo commercial/MRO assembly drag"
      }
    ],
    "total": {
      "unit": "Standard Operational Cycle",
      "beforeHours": 10.0,
      "afterHours": 1.4,
      "savedHours": 8.6,
      "frictionRemoved": "Eliminates cross-silo TBE, BCM billing, and MRO assembly drag",
      "label": "Total Operational Cycle Impact"
    }
  },
  "citations": [
    {
      "key": "[CVC-Works]",
      "citation": "Central Vigilance Commission (India), Manual for Procurement of Works & Measurement Book Verification",
      "locator": "cvc.gov.in",
      "type": "Statutory Governance",
      "supports": "Independent survey verification, measurement book integrity, and PBG enforcement"
    },
    {
      "key": "[CIL-MDO]",
      "citation": "Ministry of Coal / CIL, Model Contract Agreement (MCA) for Mine Developer & Operator (MDO) & OBR",
      "locator": "coal.gov.in",
      "type": "Industry Contract Standard",
      "supports": "BCM volume measurement, stripping ratio, diesel escalation, and lagging-output penalties"
    },
    {
      "key": "[DGMS-Contr]",
      "citation": "DGMS, Circulars on Contractor Safety & Statutory Compliance in Outsourced Mines",
      "locator": "dgms.gov.in",
      "type": "Statutory Safety",
      "supports": "Contractor equipment certification, operator VTC, and safety penalty clauses"
    },
    {
      "key": "[RICS-Surv]",
      "citation": "RICS / IBM, Volumetric Mine Survey & Bank Cubic Meter (BCM) Measurement Standards",
      "locator": "ibm.gov.in",
      "type": "Measurement Standard",
      "supports": "LiDAR/drone surface mesh differencing and swell-factor reconciliation"
    }
  ],
  "negativeSearch": {
    "searched": "ERP/procurement specifications for SAP ERP / Drone Photogrammetry Survey / Modular DISPATCH and mining supply-chain literature for \"autonomous cross-silo TBE/PVF/BCM/MRO reconciliation joining ERP, drone LiDAR meshes, and live PI/Dispatch operating hours with CVC audit trails\".",
    "result": "Negative Search, 2026-12. Commercial ERPs and e-procurement portals manage transactional POs and bids well, but none autonomously reconcile live operational telemetry, drone volumetric meshes, and statutory CVC/TCO constraints across silos."
  },
  "line": "\"On a 50-million-BCM overburden contract, a 2% unverified swell-factor or lead-slab discrepancy quietly leaks tens of crores straight out of operating cash flow.\"",
  "openQuestions": [
    "How many crores in annual MDO/OBR or explosives PVF leakage sit hidden between survey/Dispatch actuals and monthly ERP invoices?",
    "How often does a lowest-price L1 spare-part award trigger premature equipment failure costing 10x the upfront saving?"
  ]
};
