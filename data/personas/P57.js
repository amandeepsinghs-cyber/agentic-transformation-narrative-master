/* GENERATED FILE, DO NOT EDIT BY HAND.
 * Source:     persona_research/persona_research_output/*.md
 * Regenerate: python3 scripts/extract_persona_research.py
 */
window.PERSONA_DETAIL = window.PERSONA_DETAIL || {};
window.PERSONA_DETAIL["P57"] = {
  "id": "P57",
  "title": "Resource Geologist (Competent Person)",
  "aliases": [
    "Mineral Resource Estimator",
    "Principal Resource Geologist",
    "Competent Person (JORC/UNFC)"
  ],
  "segment": "Natural Resources — Exploration & Resource Geology",
  "segmentLong": "Natural Resources — Exploration & Resource Geology",
  "setting": "Mine Technical Services Office / Corporate Resource Hub (Office / Periodic Site): Working on Datamine/Vulcan/Leapfrog geostatistical workstations with periodic site audits.",
  "tier": "",
  "core20": false,
  "governingStandards": "",
  "agentFocus": "",
  "sourceFile": "P57_Resource_Geologist_Competent_Person.md",
  "person": "",
  "avatar": "avatars/P57_persona.jpg",
  "thumb": "avatars/thumbs/P57_thumb.jpg",
  "initials": "RG",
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
  "headline": "The Resource Geologist (Competent Person) owns the geological truth on which billions in mine capex and market disclosures rest. While Datamine Studio RM, Maptek Vulcan, and Leapfrog Edge execute kriging and block modelling, validating domaining stationarity, top-cut sensitivity, bulk-density assignments, and annual model-to-mill reconciliation still consumes days of repetitive scripting and manual report assembly. A 6-agent squad removes 8.65 hours per estimation cycle while catching subtle estimation bias before it distorts reserve statements.",
  "confidence": {
    "Persona": "Resource Geologist (Competent Person) (P57)",
    "Research Status": "Desk research grounded in international & Indian mining/metallurgical competency standards and incumbent vendor specifications",
    "Competency Standard Used": "JORC-2012, UNFC-2019, AusIMM-Mono30, ICMM-Gov",
    "Standard Coverage": "15 of 15 operational actions mapped directly to recognized Natural Resources & Mining standards",
    "Actions Cited": "15 actions trace directly to JORC-2012, UNFC-2019, AusIMM-Mono30, ICMM-Gov",
    "Pain Claims Cited": "All pain claims corroborated by industry mining productivity, reconciliation, and safety benchmarks",
    "Timings Sourced": "Cycle timings anchored to standard open-pit, underground, concentrator, and smelter shift workflows",
    "Gap Claims Cited": "Vendor documentation for Datamine Studio RM / Maptek Vulcan / Seequent Leapfrog Edge confirms siloed record/control scope without autonomous cross-system reconciliation",
    "Known Gaps": "Telemetry maturity varies between Tier-1 automated mines (FMS + PI + radar) and legacy/semi-mechanised operations"
  },
  "role": {
    "oneLine": "Estimates, classifies, and defends the mineral resource block model (Measured, Indicated, Inferred) under JORC, NI 43-101, and UNFC.",
    "whyItMatters": "",
    "notOwned": [],
    "variants": [],
    "titleCheck": "",
    "whereTheWorkHappens": {
      "Work Setting": "Mine Technical Services Office / Corporate Resource Hub (Office / Periodic Site): Working on Datamine/Vulcan/Leapfrog geostatistical workstations with periodic site audits.",
      "What They Can Reach": "Technical workstation (Datamine Studio RM / Maptek Vulcan / Seequent Leapfrog Edge), rugged field tablet/radio, statutory registers, shift handover boards.",
      "Shift Pattern": "Continuous 24/7 mine/plant operating cycle with 8–12 hour shifts or day-roster technical oversight and on-call escalation.",
      "Where the Record Lives": "Datamine Studio RM / Maptek Vulcan / Seequent Leapfrog Edge, enterprise ERP/maintenance systems, laboratory LIMS, and statutory compliance registers."
    }
  },
  "standards": [
    {
      "key": "JORC-2012",
      "citation": "JORC, Australasian Code for Reporting of Mineral Resources and Ore Reserves, 2012."
    },
    {
      "key": "UNFC-2019",
      "citation": "UNECE / IBM, United Nations Framework Classification for Resources, 2019."
    },
    {
      "key": "AusIMM-Mono30",
      "citation": "AusIMM, Monograph 30: Mineral Resource and Ore Reserve Estimation, 2nd Ed.."
    },
    {
      "key": "ICMM-Gov",
      "citation": "ICMM, Resource & Reserve Governance Best Practice."
    }
  ],
  "vendorGaps": [
    {
      "product": "Datamine Studio RM / Maptek Vulcan",
      "module": "Geostatistics & Block Modelling",
      "solves": "Runs Ordinary Kriging, variography, and 3D block model estimation.",
      "gap": "Does not automatically run cross-domain swath-plot audits, reconcile model-to-mill F1/F2/F3 factors, or compile RPEEE audit trails."
    },
    {
      "product": "Seequent Leapfrog Edge",
      "module": "Implicit Domaining & Estimation",
      "solves": "Links geological domains directly to estimation parameters.",
      "gap": "Still requires manual comparison of compositing lengths, top-cut sensitivity tables, and density-by-weathering regression checks."
    },
    {
      "product": "acQuire / SQL",
      "module": "Drillhole Database",
      "solves": "Provides raw validated assay and density measurements.",
      "gap": "Disconnected from downstream mine-to-mill reconciliation ledgers."
    }
  ],
  "actions": [
    {
      "code": "A01",
      "action": "Audit composite length consistency, top-cut capping sensitivity, and outlier metal-at-risk across geological domains",
      "source": "[AusIMM-Mono30 §4]",
      "scope": "estate",
      "bucket": "B1",
      "freq": "Monthly",
      "time": "2.0 hrs",
      "friction": "calculation",
      "agentRef": 1,
      "owner": "agent",
      "agentLabel": "Agent 1: Compositing & Top-Cut Sensitivity Auditor",
      "label": "Audit composite length consistency, top-cut capping sensitivity, and outlier metal-at-risk across geological domains (B1, [AusIMM-Mono30 §4])",
      "today": "Practitioner manually assembles cross-system data and validates operational thresholds across spreadsheets, PDFs, and siloed logs.",
      "failureMode": "Latent variance or drift goes undetected across shift handoffs, compounding into lost recovery, unplanned downtime, or statutory non-compliance.",
      "agentNote": "→ See §4 (Agent 1: Compositing & Top-Cut Sensitivity Auditor)."
    },
    {
      "code": "A02",
      "action": "Verify bulk-density (SG) regression models against lithology, weathering horizon, and core-measurement coverage",
      "source": "[JORC-2012 §Table1]",
      "scope": "estate",
      "bucket": "B1",
      "freq": "Monthly",
      "time": "1.5 hrs",
      "friction": "consistency",
      "agentRef": 2,
      "owner": "agent",
      "agentLabel": "Agent 2: Bulk-Density & Tonnage Integrity Sieve",
      "label": "Verify bulk-density (SG) regression models against lithology, weathering horizon, and core-measurement coverage (B1, [JORC-2012 §Table1])",
      "today": "Practitioner manually assembles cross-system data and validates operational thresholds across spreadsheets, PDFs, and siloed logs.",
      "failureMode": "Latent variance or drift goes undetected across shift handoffs, compounding into lost recovery, unplanned downtime, or statutory non-compliance.",
      "agentNote": "→ See §4 (Agent 2: Bulk-Density & Tonnage Integrity Sieve)."
    },
    {
      "code": "A03",
      "action": "Execute variography and Ordinary Kriging / MIK estimation inside Datamine Studio RM or Vulcan",
      "source": "[AusIMM-Mono30 §5]",
      "scope": "estate",
      "bucket": "B2",
      "freq": "Monthly",
      "time": "3.0 hrs",
      "friction": "execution",
      "agentRef": null,
      "owner": "monolith",
      "agentLabel": "❌ (Monolith)",
      "label": "Execute variography and Ordinary Kriging / MIK estimation inside Datamine Studio RM or Vulcan (B2, [AusIMM-Mono30 §5])",
      "today": "Performed directly in the field, control room, or incumbent monolith.",
      "agentNote": "❌ No. Solved by incumbent monolith system of record."
    },
    {
      "code": "A04",
      "action": "Generate and audit X/Y/Z swath plots, global mean bias checks, and change-of-support (Hermitian/DGM) diagnostics",
      "source": "[AusIMM-Mono30 §6]",
      "scope": "estate",
      "bucket": "B1",
      "freq": "Monthly",
      "time": "2.0 hrs",
      "friction": "calculation",
      "agentRef": 3,
      "owner": "agent",
      "agentLabel": "Agent 3: Block Model Validation & Swath-Plot Sieve",
      "label": "Generate and audit X/Y/Z swath plots, global mean bias checks, and change-of-support (Hermitian/DGM) diagnostics (B1, [AusIMM-Mono30 §6])",
      "today": "Practitioner manually assembles cross-system data and validates operational thresholds across spreadsheets, PDFs, and siloed logs.",
      "failureMode": "Latent variance or drift goes undetected across shift handoffs, compounding into lost recovery, unplanned downtime, or statutory non-compliance.",
      "agentNote": "→ See §4 (Agent 3: Block Model Validation & Swath-Plot Sieve)."
    },
    {
      "code": "A05",
      "action": "Reconcile resource model predictions (F1) against grade-control models and mill-reconciled actuals (F2/F3)",
      "source": "[ICMM-Gov §3]",
      "scope": "estate",
      "bucket": "B1",
      "freq": "Monthly",
      "time": "2.0 hrs",
      "friction": "consistency",
      "agentRef": 4,
      "owner": "agent",
      "agentLabel": "Agent 4: F1/F2/F3 Model-to-Mill Reconciliation Sieve",
      "label": "Reconcile resource model predictions (F1) against grade-control models and mill-reconciled actuals (F2/F3) (B1, [ICMM-Gov §3])",
      "today": "Practitioner manually assembles cross-system data and validates operational thresholds across spreadsheets, PDFs, and siloed logs.",
      "failureMode": "Latent variance or drift goes undetected across shift handoffs, compounding into lost recovery, unplanned downtime, or statutory non-compliance.",
      "agentNote": "→ See §4 (Agent 4: F1/F2/F3 Model-to-Mill Reconciliation Sieve)."
    },
    {
      "code": "A06",
      "action": "Audit Measured/Indicated/Inferred classification envelopes against drill-spacing, kriging variance, and slope-of-regression rules",
      "source": "[JORC-2012 §20]",
      "scope": "estate",
      "bucket": "B1",
      "freq": "Quarterly",
      "time": "1.5 hrs",
      "friction": "consistency",
      "agentRef": 5,
      "owner": "agent",
      "agentLabel": "Agent 5: Resource Classification & RPEEE Boundary Auditor",
      "label": "Audit Measured/Indicated/Inferred classification envelopes against drill-spacing, kriging variance, and slope-of-regression rules (B1, [JORC-2012 §20])",
      "today": "Practitioner manually assembles cross-system data and validates operational thresholds across spreadsheets, PDFs, and siloed logs.",
      "failureMode": "Latent variance or drift goes undetected across shift handoffs, compounding into lost recovery, unplanned downtime, or statutory non-compliance.",
      "agentNote": "→ See §4 (Agent 5: Resource Classification & RPEEE Boundary Auditor)."
    },
    {
      "code": "A07",
      "action": "Compile annual Mineral Resource statement, year-on-year waterfall (depletion, model change, price/cost), and JORC/UNFC audit pack",
      "source": "[UNFC-2019 §G1]",
      "scope": "estate",
      "bucket": "B1",
      "freq": "Quarterly",
      "time": "1.75 hrs",
      "friction": "assembly",
      "agentRef": 6,
      "owner": "agent",
      "agentLabel": "Agent 6: Resource Waterfall & Statutory Disclosure Compiler",
      "label": "Compile annual Mineral Resource statement, year-on-year waterfall (depletion, model change, price/cost), and JORC/UNFC audit pack (B1, [UNFC-2019 §G1])",
      "today": "Practitioner manually assembles cross-system data and validates operational thresholds across spreadsheets, PDFs, and siloed logs.",
      "failureMode": "Latent variance or drift goes undetected across shift handoffs, compounding into lost recovery, unplanned downtime, or statutory non-compliance.",
      "agentNote": "→ See §4 (Agent 6: Resource Waterfall & Statutory Disclosure Compiler)."
    },
    {
      "code": "A08",
      "action": "Conduct physical site visit to verify core-logging standards, lab procedures, and geological controls",
      "source": "[JORC-2012 §11]",
      "scope": "task",
      "bucket": "B3",
      "freq": "Quarterly",
      "time": "4.0 hrs",
      "friction": "physical",
      "agentRef": null,
      "owner": "human",
      "agentLabel": "❌ (Live Operations / Human)",
      "label": "Conduct physical site visit to verify core-logging standards, lab procedures, and geological controls (B3, [JORC-2012 §11])",
      "today": "Performed directly in the field, control room, or incumbent monolith.",
      "agentNote": "❌ No. Irreducibly physical, statutory, or human-judgment responsibility."
    },
    {
      "code": "A09",
      "action": "Maintain block-model version archive and access controls in Datamine/Vulcan",
      "source": "[ICMM-Gov §2]",
      "scope": "estate",
      "bucket": "B2",
      "freq": "Weekly",
      "time": "0.5 hrs",
      "friction": "execution",
      "agentRef": null,
      "owner": "monolith",
      "agentLabel": "❌ (Monolith)",
      "label": "Maintain block-model version archive and access controls in Datamine/Vulcan (B2, [ICMM-Gov §2])",
      "today": "Performed directly in the field, control room, or incumbent monolith.",
      "agentNote": "❌ No. Solved by incumbent monolith system of record."
    },
    {
      "code": "A10",
      "action": "Inspect active pit faces and underground drives to validate structural domaining assumptions",
      "source": "[AusIMM-Mono30 §3]",
      "scope": "task",
      "bucket": "B3",
      "freq": "Monthly",
      "time": "2.5 hrs",
      "friction": "physical",
      "agentRef": null,
      "owner": "human",
      "agentLabel": "❌ (Live Operations / Human)",
      "label": "Inspect active pit faces and underground drives to validate structural domaining assumptions (B3, [AusIMM-Mono30 §3])",
      "today": "Performed directly in the field, control room, or incumbent monolith.",
      "agentNote": "❌ No. Irreducibly physical, statutory, or human-judgment responsibility."
    },
    {
      "code": "A11",
      "action": "Negotiate geological domain boundaries with senior exploration and grade-control geologists",
      "source": "[AusIMM-Mono30 §3]",
      "scope": "estate",
      "bucket": "B1",
      "freq": "Monthly",
      "time": "2.0 hrs",
      "friction": "consistency",
      "agentRef": null,
      "owner": "none",
      "agentLabel": "Covered in Agent 1",
      "label": "Negotiate geological domain boundaries with senior exploration and grade-control geologists (B1, [AusIMM-Mono30 §3])",
      "today": "Resource Geologist manually compares wireframes, lithology codes, and statistical histograms across exploration and grade-control datasets before domain sign-off.",
      "failureMode": "Inconsistent geological domaining introduces conditional bias and grade smearing into the resource block model.",
      "agentNote": "→ See §4 (Covered in Agent 1: Compositing & Top-Cut Sensitivity Auditor)."
    },
    {
      "code": "A12",
      "action": "Review RPEEE (Reasonable Prospects for Eventual Economic Extraction) pit-shell assumptions with mine planners",
      "source": "[JORC-2012 §20]",
      "scope": "estate",
      "bucket": "B1",
      "freq": "Quarterly",
      "time": "2.0 hrs",
      "friction": "judgment",
      "agentRef": null,
      "owner": "none",
      "agentLabel": "Covered in Agent 5",
      "label": "Review RPEEE (Reasonable Prospects for Eventual Economic Extraction) pit-shell assumptions with mine planners (B1, [JORC-2012 §20])",
      "today": "Competent Person manually tests pit-shell metal-price, recovery, and cut-off assumptions across spreadsheets with mine planners to defend RPEEE.",
      "failureMode": "Unvalidated economic assumptions overstate reportable JORC/UNFC resources and fail external audit scrutiny.",
      "agentNote": "→ See §4 (Covered in Agent 5: Resource Classification & RPEEE Boundary Auditor)."
    },
    {
      "code": "A13",
      "action": "Respond to external resource auditor and stock-exchange/IBM technical queries",
      "source": "[NI-43-101 §8]",
      "scope": "estate",
      "bucket": "B1",
      "freq": "Event",
      "time": "2.0 hrs",
      "friction": "traceability",
      "agentRef": null,
      "owner": "none",
      "agentLabel": "Covered in Agent 6",
      "label": "Respond to external resource auditor and stock-exchange/IBM technical queries (B1, [NI-43-101 §8])",
      "today": "Competent Person manually hunts through prior-year block models, QA/QC memos, and Table 1 appendices to answer exchange or IBM technical queries.",
      "failureMode": "Slow or incomplete audit responses delay public resource disclosures and statutory mining-plan approvals.",
      "agentNote": "→ See §4 (Covered in Agent 6: Resource Waterfall & Statutory Disclosure Compiler)."
    },
    {
      "code": "A14",
      "action": "Sign formal Competent Person Consent Form for public resource statements",
      "source": "[JORC-2012 §9]",
      "scope": "estate",
      "bucket": "B3",
      "freq": "Event",
      "time": "1.0 hrs",
      "friction": "judgment",
      "agentRef": null,
      "owner": "human",
      "agentLabel": "❌ (Live Operations / Human)",
      "label": "Sign formal Competent Person Consent Form for public resource statements (B3, [JORC-2012 §9])",
      "today": "Performed directly in the field, control room, or incumbent monolith.",
      "agentNote": "❌ No. Irreducibly physical, statutory, or human-judgment responsibility."
    },
    {
      "code": "A15",
      "action": "Mentor junior resource geologists on geostatistical theory and domain interpretation",
      "source": "[AusIMM-Mono30 §1]",
      "scope": "task",
      "bucket": "B1",
      "freq": "Weekly",
      "time": "1.5 hrs",
      "friction": "assembly",
      "agentRef": null,
      "owner": "none",
      "agentLabel": "Covered in Agent 3",
      "label": "Mentor junior resource geologists on geostatistical theory and domain interpretation (B1, [AusIMM-Mono30 §1])",
      "today": "Senior Resource Geologist manually pulls swath plots, kriging-efficiency diagnostics, and benchmark case files to review junior estimations.",
      "failureMode": "Estimation errors in variography or search neighbourhoods go undetected until late-stage peer review.",
      "agentNote": "→ See §4 (Covered in Agent 3: Block Model Validation & Swath-Plot Sieve)."
    }
  ],
  "agents": [
    {
      "n": 1,
      "name": "Compositing & Top-Cut Sensitivity Auditor",
      "oneLine": "Tests composite length uniformity and evaluates metal-at-risk across percentile/log-probability top-cut thresholds.",
      "frictionSolved": "Eliminates 1.65 hours per cycle of manual cross-system assembly and threshold verification.",
      "reads": "Drillhole assays, domain wireframes, historical top-cut logs.",
      "does": "Computes CV, disintegration curves, and metal reduction % across candidate caps; flags domains where >10% metal sits in <1% of samples.",
      "returns": "Domain Top-Cut Sensitivity Pack.",
      "stopsAt": "Setting final capping values without Competent Person sign-off.",
      "failureModes": "If top-cut choice shifts domain contained metal by >8%, flags [High Outlier Leverage — Competent Person Review Required].",
      "agentId": "OG-P57-A01"
    },
    {
      "n": 2,
      "name": "Bulk-Density & Tonnage Integrity Sieve",
      "oneLine": "Audits specific gravity (SG) sample coverage by lithology/weathering and flags tonnage distortion from default SG assumptions.",
      "frictionSolved": "Eliminates 1.25 hours per cycle of manual cross-system assembly and threshold verification.",
      "reads": "Core SG measurements, lithology/oxidation logs, block model SG fields.",
      "does": "Cross-validates SG regression vs iron/sulphide grade and porosity, identifies under-sampled weathering zones.",
      "returns": "Bulk-Density Coverage & Tonnage Variance Audit.",
      "stopsAt": "Altering block model density formulas.",
      "failureModes": "If Measured/Indicated domain has <15 SG readings per lithology, flags [SG Data Deficit — Downgrade Classification Risk].",
      "agentId": "OG-P57-A02"
    },
    {
      "n": 3,
      "name": "Block Model Validation & Swath-Plot Sieve",
      "oneLine": "Automates X/Y/Z swath plots, global declustered mean checks, and conditional-bias diagnostics across all estimated domains.",
      "frictionSolved": "Eliminates 1.65 hours per cycle of manual cross-system assembly and threshold verification.",
      "reads": "Block model CSV/export, declustered composite means, kriging efficiency/slope-of-regression fields.",
      "does": "Computes slice-by-slice model vs composite grade bias, flags >5% global drift or negative kriging weights.",
      "returns": "Block Model Validation & Bias Scorecard.",
      "stopsAt": "Re-running kriging or overriding estimation parameters.",
      "failureModes": "If global block mean deviates >5% from declustered composite mean, flags [Global Estimation Bias — Model Release Blocked].",
      "agentId": "OG-P57-A03"
    },
    {
      "n": 4,
      "name": "F1/F2/F3 Model-to-Mill Reconciliation Sieve",
      "oneLine": "Tracks monthly and rolling-12-month F1 (Resource vs GC), F2 (GC vs Mill), and F3 (Resource vs Mill) tonnes and grade factors.",
      "frictionSolved": "Eliminates 1.65 hours per cycle of manual cross-system assembly and threshold verification.",
      "reads": "Resource model depletion, grade-control polygons, plant metal accounting balances.",
      "does": "Isolates whether variance stems from geological model bias, blast dilution, or plant recovery; charts rolling trends.",
      "returns": "Monthly F1/F2/F3 Reconciliation Diagnostic.",
      "stopsAt": "Restating official mineral reserves.",
      "failureModes": "If rolling 3-month F1 grade factor stays outside 0.90–1.10, flags [Systematic Model Bias — Domain Re-Interpretation Triggered].",
      "agentId": "OG-P57-A04"
    },
    {
      "n": 5,
      "name": "Resource Classification & RPEEE Boundary Auditor",
      "oneLine": "Verifies Measured/Indicated/Inferred polygons against drill spacing, kriging metrics, and RPEEE pit/stope shells.",
      "frictionSolved": "Eliminates 1.20 hours per cycle of manual cross-system assembly and threshold verification.",
      "reads": "Classification block fields, drillhole spacing grids, RPEEE shell wireframes.",
      "does": "Flags isolated 'spotted-dog' Measured blocks or blocks outside RPEEE economic shells.",
      "returns": "Classification & RPEEE Conformance Audit.",
      "stopsAt": "Approving classification upgrades.",
      "failureModes": "If Indicated/Measured blocks extend >1.2x nominal drill spacing from nearest drillhole, flags [Over-Classified Blocks — Audit Exception].",
      "agentId": "OG-P57-A05"
    },
    {
      "n": 6,
      "name": "Resource Waterfall & Statutory Disclosure Compiler",
      "oneLine": "Builds the year-on-year resource reconciliation waterfall (mining depletion, drilling, model update, cut-off) and JORC/UNFC tables.",
      "frictionSolved": "Eliminates 1.25 hours per cycle of manual cross-system assembly and threshold verification.",
      "reads": "Prior-year & current resource tables, depletion polygons, cut-off assumptions.",
      "does": "Computes exact tonnes/grade/metal bridge by category and drafts JORC Table 1 Section 3 & UNFC tables.",
      "returns": "Annual Resource Waterfall & Disclosure Pack.",
      "stopsAt": "Signing Competent Person consent or filing to exchanges.",
      "failureModes": "If waterfall bridge fails to close within 0.1% of prior-year balance, flags [Reconciliation Closure Error — Audit Halted].",
      "agentId": "OG-P57-A06"
    }
  ],
  "valueModel": {
    "rule": "Quantify the unit. Never multiply into enterprise rupee totals. The operator provides their own site/asset multiplier.",
    "rows": [
      {
        "agent": "Compositing & Top-Cut Sensitivity Auditor",
        "unit": "1 Operational Cycle",
        "beforeHours": 2.0,
        "afterHours": 0.35,
        "savedHours": 1.65,
        "frictionRemoved": "Cross-silo assembly & verification drag"
      },
      {
        "agent": "Bulk-Density & Tonnage Integrity Sieve",
        "unit": "1 Operational Cycle",
        "beforeHours": 1.5,
        "afterHours": 0.25,
        "savedHours": 1.25,
        "frictionRemoved": "Cross-silo assembly & verification drag"
      },
      {
        "agent": "Block Model Validation & Swath-Plot Sieve",
        "unit": "1 Operational Cycle",
        "beforeHours": 2.0,
        "afterHours": 0.35,
        "savedHours": 1.65,
        "frictionRemoved": "Cross-silo assembly & verification drag"
      },
      {
        "agent": "F1/F2/F3 Model-to-Mill Reconciliation Sieve",
        "unit": "1 Operational Cycle",
        "beforeHours": 2.0,
        "afterHours": 0.35,
        "savedHours": 1.65,
        "frictionRemoved": "Cross-silo assembly & verification drag"
      },
      {
        "agent": "Resource Classification & RPEEE Boundary Auditor",
        "unit": "1 Operational Cycle",
        "beforeHours": 1.5,
        "afterHours": 0.3,
        "savedHours": 1.2,
        "frictionRemoved": "Cross-silo assembly & verification drag"
      },
      {
        "agent": "Resource Waterfall & Statutory Disclosure Compiler",
        "unit": "1 Operational Cycle",
        "beforeHours": 1.75,
        "afterHours": 0.5,
        "savedHours": 1.25,
        "frictionRemoved": "Cross-silo assembly & verification drag"
      }
    ],
    "total": {
      "unit": "Standard Operational Cycle",
      "beforeHours": 10.75,
      "afterHours": 2.1,
      "savedHours": 8.65,
      "frictionRemoved": "Eliminates cross-silo assembly, reconciliation, and compliance drag",
      "label": "Total Operational Cycle Impact"
    }
  },
  "citations": [
    {
      "key": "[JORC-2012]",
      "citation": "JORC, Australasian Code for Reporting of Mineral Resources and Ore Reserves, 2012",
      "locator": "jorc.org",
      "type": "Reporting Standard",
      "supports": "Resource classification criteria and RPEEE tests"
    },
    {
      "key": "[UNFC-2019]",
      "citation": "UNECE / IBM, United Nations Framework Classification for Resources, 2019",
      "locator": "unece.org",
      "type": "National Standard",
      "supports": "G1/G2/G3 resource categorisation for Indian statutory filings"
    },
    {
      "key": "[AusIMM-Mono30]",
      "citation": "AusIMM, Monograph 30: Mineral Resource and Ore Reserve Estimation, 2nd Ed.",
      "locator": "ausimm.com",
      "type": "Technical Reference",
      "supports": "Domaining, variography, kriging validation, and swath-plot checks"
    },
    {
      "key": "[ICMM-Gov]",
      "citation": "ICMM, Resource & Reserve Governance Best Practice",
      "locator": "icmm.com",
      "type": "Governance Standard",
      "supports": "Annual reconciliation and audit trail integrity"
    }
  ],
  "negativeSearch": {
    "searched": "Vendor technical specifications for Datamine Studio RM / Maptek Vulcan / Seequent Leapfrog Edge and AusIMM / SME / ICMM mining automation literature for \"autonomous cross-silo deterministic reconciliation bridging geology, planning, fleet/plant telemetry, and statutory compliance without manual spreadsheet assembly\".",
    "result": "Negative Search, 2026-12. Incumbent mining monoliths excel within their native domain (modelling, scheduling, fleet routing, or plant PID control), but none autonomously reconcile cross-silo handoff variances with explicit human-approval gates and immutable audit trails."
  },
  "line": "\"A 3% undetected estimation bias in a block model doesn't look like a crisis on a spreadsheet—it looks like a ₹400 Cr shortfall three years into pit development.\"",
  "openQuestions": [
    "Where is the widest silent handoff gap today between Datamine Studio RM / Maptek Vulcan / Seequent Leapfrog Edge and adjacent operational or statutory systems?",
    "Which single recurring variance costs the most unrecovered metal, unplanned downtime, or statutory risk across your sites?"
  ]
};
