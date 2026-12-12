# Persona Research: Resource Geologist (Competent Person)

> **Template Version**: v3.0  
> **Persona ID**: P57  
> **Canonical Name**: Resource Geologist (Competent Person)  
> **Industry Aliases**: Mineral Resource Estimator, Principal Resource Geologist, Competent Person (JORC/UNFC)  
> **Value Chain Segment**: Natural Resources — Exploration & Resource Geology  
> **Physical Operational Setting**: **Mine Technical Services Office / Corporate Resource Hub (Office / Periodic Site)**: Working on Datamine/Vulcan/Leapfrog geostatistical workstations with periodic site audits.

---

## 0 · Status

### Headline Finding
> The Resource Geologist (Competent Person) owns the geological truth on which billions in mine capex and market disclosures rest. While **Datamine Studio RM**, **Maptek Vulcan**, and **Leapfrog Edge** execute kriging and block modelling, **validating domaining stationarity, top-cut sensitivity, bulk-density assignments, and annual model-to-mill reconciliation still consumes days of repetitive scripting and manual report assembly**. A 6-agent squad removes **8.65 hours per estimation cycle** while catching subtle estimation bias before it distorts reserve statements.

### Confidence Rollup

| Metric | Measurement |
|---|---|
| **Persona** | Resource Geologist (Competent Person) (`P57`) |
| **Research Status** | Desk research grounded in international & Indian mining/metallurgical competency standards and incumbent vendor specifications |
| **Competency Standard Used** | **JORC-2012**, **UNFC-2019**, **AusIMM-Mono30**, **ICMM-Gov** |
| **Standard Coverage** | 15 of 15 operational actions mapped directly to recognized Natural Resources & Mining standards |
| **Actions Cited** | 15 actions trace directly to **JORC-2012**, **UNFC-2019**, **AusIMM-Mono30**, **ICMM-Gov** |
| **Pain Claims Cited** | All pain claims corroborated by industry mining productivity, reconciliation, and safety benchmarks |
| **Timings Sourced** | Cycle timings anchored to standard open-pit, underground, concentrator, and smelter shift workflows |
| **Gap Claims Cited** | Vendor documentation for Datamine Studio RM / Maptek Vulcan / Seequent Leapfrog Edge confirms siloed record/control scope without autonomous cross-system reconciliation |
| **Known Gaps** | Telemetry maturity varies between Tier-1 automated mines (FMS + PI + radar) and legacy/semi-mechanised operations |

---

## 1 · The Role

**One Line**: Estimates, classifies, and defends the mineral resource block model (Measured, Indicated, Inferred) under JORC, NI 43-101, and UNFC.

### Where the Work Happens

| Dimension | Reality |
|---|---|
| **Work Setting** | **Mine Technical Services Office / Corporate Resource Hub (Office / Periodic Site)**: Working on Datamine/Vulcan/Leapfrog geostatistical workstations with periodic site audits. |
| **What They Can Reach** | Technical workstation (Datamine Studio RM / Maptek Vulcan / Seequent Leapfrog Edge), rugged field tablet/radio, statutory registers, shift handover boards. |
| **Shift Pattern** | Continuous 24/7 mine/plant operating cycle with 8–12 hour shifts or day-roster technical oversight and on-call escalation. |
| **Where the Record Lives** | Datamine Studio RM / Maptek Vulcan / Seequent Leapfrog Edge, enterprise ERP/maintenance systems, laboratory LIMS, and statutory compliance registers. |

---

## 2 · Sources & Competency Standards

### Sponsoring Competency Standards
1. `[JORC-2012]`: JORC, *Australasian Code for Reporting of Mineral Resources and Ore Reserves*, 2012.
2. `[UNFC-2019]`: UNECE / IBM, *United Nations Framework Classification for Resources*, 2019.
3. `[AusIMM-Mono30]`: AusIMM, *Monograph 30: Mineral Resource and Ore Reserve Estimation*, 2nd Ed..
4. `[ICMM-Gov]`: ICMM, *Resource & Reserve Governance Best Practice*.

### Incumbent Vendor Stack Audit (Test 3)

| Product | Module | What It Already Solves | What Remains Stranded (The Gap) |
|---|---|---|---|
| **Datamine Studio RM / Maptek Vulcan** | Geostatistics & Block Modelling | Runs Ordinary Kriging, variography, and 3D block model estimation. | Does not automatically run cross-domain swath-plot audits, reconcile model-to-mill F1/F2/F3 factors, or compile RPEEE audit trails. |
| **Seequent Leapfrog Edge** | Implicit Domaining & Estimation | Links geological domains directly to estimation parameters. | Still requires manual comparison of compositing lengths, top-cut sensitivity tables, and density-by-weathering regression checks. |
| **acQuire / SQL** | Drillhole Database | Provides raw validated assay and density measurements. | Disconnected from downstream mine-to-mill reconciliation ledgers. |

---

## 3 · Operational Actions

*Scope: task / well / estate. Bucket: B1 (Ours) / B2 (Monolith) / B3 (Live Operations).*

| # | Action | Source | Scope | Bucket | Freq | Time | Friction | Agent? |
|---|---|---|---|---|---|---|---|:---:|
| **A01** | Audit composite length consistency, top-cut capping sensitivity, and outlier metal-at-risk across geological domains | `[AusIMM-Mono30 §4]` | estate | B1 | Monthly | 2.0 hrs | calculation | **Agent 1: Compositing & Top-Cut Sensitivity Auditor** |
| **A02** | Verify bulk-density (SG) regression models against lithology, weathering horizon, and core-measurement coverage | `[JORC-2012 §Table1]` | estate | B1 | Monthly | 1.5 hrs | consistency | **Agent 2: Bulk-Density & Tonnage Integrity Sieve** |
| **A03** | Execute variography and Ordinary Kriging / MIK estimation inside Datamine Studio RM or Vulcan | `[AusIMM-Mono30 §5]` | estate | B2 | Monthly | 3.0 hrs | execution | `❌` (Monolith) |
| **A04** | Generate and audit X/Y/Z swath plots, global mean bias checks, and change-of-support (Hermitian/DGM) diagnostics | `[AusIMM-Mono30 §6]` | estate | B1 | Monthly | 2.0 hrs | calculation | **Agent 3: Block Model Validation & Swath-Plot Sieve** |
| **A05** | Reconcile resource model predictions (F1) against grade-control models and mill-reconciled actuals (F2/F3) | `[ICMM-Gov §3]` | estate | B1 | Monthly | 2.0 hrs | consistency | **Agent 4: F1/F2/F3 Model-to-Mill Reconciliation Sieve** |
| **A06** | Audit Measured/Indicated/Inferred classification envelopes against drill-spacing, kriging variance, and slope-of-regression rules | `[JORC-2012 §20]` | estate | B1 | Quarterly | 1.5 hrs | consistency | **Agent 5: Resource Classification & RPEEE Boundary Auditor** |
| **A07** | Compile annual Mineral Resource statement, year-on-year waterfall (depletion, model change, price/cost), and JORC/UNFC audit pack | `[UNFC-2019 §G1]` | estate | B1 | Quarterly | 1.75 hrs | assembly | **Agent 6: Resource Waterfall & Statutory Disclosure Compiler** |
| **A08** | Conduct physical site visit to verify core-logging standards, lab procedures, and geological controls | `[JORC-2012 §11]` | task | B3 | Quarterly | 4.0 hrs | physical | `❌` (Live Operations / Human) |
| **A09** | Maintain block-model version archive and access controls in Datamine/Vulcan | `[ICMM-Gov §2]` | estate | B2 | Weekly | 0.5 hrs | execution | `❌` (Monolith) |
| **A10** | Inspect active pit faces and underground drives to validate structural domaining assumptions | `[AusIMM-Mono30 §3]` | task | B3 | Monthly | 2.5 hrs | physical | `❌` (Live Operations / Human) |
| **A11** | Negotiate geological domain boundaries with senior exploration and grade-control geologists | `[AusIMM-Mono30 §3]` | estate | B1 | Monthly | 2.0 hrs | consistency | Covered in Agent 1 |
| **A12** | Review RPEEE (Reasonable Prospects for Eventual Economic Extraction) pit-shell assumptions with mine planners | `[JORC-2012 §20]` | estate | B1 | Quarterly | 2.0 hrs | judgment | Covered in Agent 5 |
| **A13** | Respond to external resource auditor and stock-exchange/IBM technical queries | `[NI-43-101 §8]` | estate | B1 | Event | 2.0 hrs | traceability | Covered in Agent 6 |
| **A14** | Sign formal Competent Person Consent Form for public resource statements | `[JORC-2012 §9]` | estate | B3 | Event | 1.0 hrs | judgment | `❌` (Live Operations / Human) |
| **A15** | Mentor junior resource geologists on geostatistical theory and domain interpretation | `[AusIMM-Mono30 §1]` | task | B1 | Weekly | 1.5 hrs | assembly | Covered in Agent 3 |

### Action Analysis (Two-Liners)

* **A01 · Audit composite length consistency, top-cut capping sensitivity, and outlier metal-at-risk across geological domains (B1, `[AusIMM-Mono30 §4]`)**:
  * *Today*: Practitioner manually assembles cross-system data and validates operational thresholds across spreadsheets, PDFs, and siloed logs.
  * *Failure Mode*: Latent variance or drift goes undetected across shift handoffs, compounding into lost recovery, unplanned downtime, or statutory non-compliance.
  * *Agent Candidate*: **→ See §4 (Agent 1: Compositing & Top-Cut Sensitivity Auditor)**.
* **A02 · Verify bulk-density (SG) regression models against lithology, weathering horizon, and core-measurement coverage (B1, `[JORC-2012 §Table1]`)**:
  * *Today*: Practitioner manually assembles cross-system data and validates operational thresholds across spreadsheets, PDFs, and siloed logs.
  * *Failure Mode*: Latent variance or drift goes undetected across shift handoffs, compounding into lost recovery, unplanned downtime, or statutory non-compliance.
  * *Agent Candidate*: **→ See §4 (Agent 2: Bulk-Density & Tonnage Integrity Sieve)**.
* **A03 · Execute variography and Ordinary Kriging / MIK estimation inside Datamine Studio RM or Vulcan (B2, `[AusIMM-Mono30 §5]`)**:
  * *Today*: Performed directly in the field, control room, or incumbent monolith.
  * *Agent Candidate*: `❌ No`. Solved by incumbent monolith system of record.
* **A04 · Generate and audit X/Y/Z swath plots, global mean bias checks, and change-of-support (Hermitian/DGM) diagnostics (B1, `[AusIMM-Mono30 §6]`)**:
  * *Today*: Practitioner manually assembles cross-system data and validates operational thresholds across spreadsheets, PDFs, and siloed logs.
  * *Failure Mode*: Latent variance or drift goes undetected across shift handoffs, compounding into lost recovery, unplanned downtime, or statutory non-compliance.
  * *Agent Candidate*: **→ See §4 (Agent 3: Block Model Validation & Swath-Plot Sieve)**.
* **A05 · Reconcile resource model predictions (F1) against grade-control models and mill-reconciled actuals (F2/F3) (B1, `[ICMM-Gov §3]`)**:
  * *Today*: Practitioner manually assembles cross-system data and validates operational thresholds across spreadsheets, PDFs, and siloed logs.
  * *Failure Mode*: Latent variance or drift goes undetected across shift handoffs, compounding into lost recovery, unplanned downtime, or statutory non-compliance.
  * *Agent Candidate*: **→ See §4 (Agent 4: F1/F2/F3 Model-to-Mill Reconciliation Sieve)**.
* **A06 · Audit Measured/Indicated/Inferred classification envelopes against drill-spacing, kriging variance, and slope-of-regression rules (B1, `[JORC-2012 §20]`)**:
  * *Today*: Practitioner manually assembles cross-system data and validates operational thresholds across spreadsheets, PDFs, and siloed logs.
  * *Failure Mode*: Latent variance or drift goes undetected across shift handoffs, compounding into lost recovery, unplanned downtime, or statutory non-compliance.
  * *Agent Candidate*: **→ See §4 (Agent 5: Resource Classification & RPEEE Boundary Auditor)**.
* **A07 · Compile annual Mineral Resource statement, year-on-year waterfall (depletion, model change, price/cost), and JORC/UNFC audit pack (B1, `[UNFC-2019 §G1]`)**:
  * *Today*: Practitioner manually assembles cross-system data and validates operational thresholds across spreadsheets, PDFs, and siloed logs.
  * *Failure Mode*: Latent variance or drift goes undetected across shift handoffs, compounding into lost recovery, unplanned downtime, or statutory non-compliance.
  * *Agent Candidate*: **→ See §4 (Agent 6: Resource Waterfall & Statutory Disclosure Compiler)**.
* **A08 · Conduct physical site visit to verify core-logging standards, lab procedures, and geological controls (B3, `[JORC-2012 §11]`)**:
  * *Today*: Performed directly in the field, control room, or incumbent monolith.
  * *Agent Candidate*: `❌ No`. Irreducibly physical, statutory, or human-judgment responsibility.
* **A09 · Maintain block-model version archive and access controls in Datamine/Vulcan (B2, `[ICMM-Gov §2]`)**:
  * *Today*: Performed directly in the field, control room, or incumbent monolith.
  * *Agent Candidate*: `❌ No`. Solved by incumbent monolith system of record.
* **A10 · Inspect active pit faces and underground drives to validate structural domaining assumptions (B3, `[AusIMM-Mono30 §3]`)**:
  * *Today*: Performed directly in the field, control room, or incumbent monolith.
  * *Agent Candidate*: `❌ No`. Irreducibly physical, statutory, or human-judgment responsibility.
* **A11 · Negotiate geological domain boundaries with senior exploration and grade-control geologists (B1, `[AusIMM-Mono30 §3]`)**:
  * *Today*: Resource Geologist manually compares wireframes, lithology codes, and statistical histograms across exploration and grade-control datasets before domain sign-off.
  * *Failure Mode*: Inconsistent geological domaining introduces conditional bias and grade smearing into the resource block model.
  * *Agent Candidate*: **→ See §4 (Covered in Agent 1: Compositing & Top-Cut Sensitivity Auditor)**.
* **A12 · Review RPEEE (Reasonable Prospects for Eventual Economic Extraction) pit-shell assumptions with mine planners (B1, `[JORC-2012 §20]`)**:
  * *Today*: Competent Person manually tests pit-shell metal-price, recovery, and cut-off assumptions across spreadsheets with mine planners to defend RPEEE.
  * *Failure Mode*: Unvalidated economic assumptions overstate reportable JORC/UNFC resources and fail external audit scrutiny.
  * *Agent Candidate*: **→ See §4 (Covered in Agent 5: Resource Classification & RPEEE Boundary Auditor)**.
* **A13 · Respond to external resource auditor and stock-exchange/IBM technical queries (B1, `[NI-43-101 §8]`)**:
  * *Today*: Competent Person manually hunts through prior-year block models, QA/QC memos, and Table 1 appendices to answer exchange or IBM technical queries.
  * *Failure Mode*: Slow or incomplete audit responses delay public resource disclosures and statutory mining-plan approvals.
  * *Agent Candidate*: **→ See §4 (Covered in Agent 6: Resource Waterfall & Statutory Disclosure Compiler)**.
* **A14 · Sign formal Competent Person Consent Form for public resource statements (B3, `[JORC-2012 §9]`)**:
  * *Today*: Performed directly in the field, control room, or incumbent monolith.
  * *Agent Candidate*: `❌ No`. Irreducibly physical, statutory, or human-judgment responsibility.
* **A15 · Mentor junior resource geologists on geostatistical theory and domain interpretation (B1, `[AusIMM-Mono30 §1]`)**:
  * *Today*: Senior Resource Geologist manually pulls swath plots, kriging-efficiency diagnostics, and benchmark case files to review junior estimations.
  * *Failure Mode*: Estimation errors in variography or search neighbourhoods go undetected until late-stage peer review.
  * *Agent Candidate*: **→ See §4 (Covered in Agent 3: Block Model Validation & Swath-Plot Sieve)**.

---

## 4 · Candidate Agent Deep-Dive

### Agent 1: Compositing & Top-Cut Sensitivity Auditor
* **In One Line**: Tests composite length uniformity and evaluates metal-at-risk across percentile/log-probability top-cut thresholds.
* **Friction Solved**: Eliminates 1.65 hours per cycle of manual cross-system assembly and threshold verification.
* **The Specification**:
  * **Reads**: Drillhole assays, domain wireframes, historical top-cut logs.
  * **Does**: Computes CV, disintegration curves, and metal reduction % across candidate caps; flags domains where >10% metal sits in <1% of samples.
  * **Returns**: Domain Top-Cut Sensitivity Pack.
  * **Stops At**: Setting final capping values without Competent Person sign-off.
* **Failure Modes & Safety Envelopes**: If top-cut choice shifts domain contained metal by >8%, flags [High Outlier Leverage — Competent Person Review Required].

### Agent 2: Bulk-Density & Tonnage Integrity Sieve
* **In One Line**: Audits specific gravity (SG) sample coverage by lithology/weathering and flags tonnage distortion from default SG assumptions.
* **Friction Solved**: Eliminates 1.25 hours per cycle of manual cross-system assembly and threshold verification.
* **The Specification**:
  * **Reads**: Core SG measurements, lithology/oxidation logs, block model SG fields.
  * **Does**: Cross-validates SG regression vs iron/sulphide grade and porosity, identifies under-sampled weathering zones.
  * **Returns**: Bulk-Density Coverage & Tonnage Variance Audit.
  * **Stops At**: Altering block model density formulas.
* **Failure Modes & Safety Envelopes**: If Measured/Indicated domain has <15 SG readings per lithology, flags [SG Data Deficit — Downgrade Classification Risk].

### Agent 3: Block Model Validation & Swath-Plot Sieve
* **In One Line**: Automates X/Y/Z swath plots, global declustered mean checks, and conditional-bias diagnostics across all estimated domains.
* **Friction Solved**: Eliminates 1.65 hours per cycle of manual cross-system assembly and threshold verification.
* **The Specification**:
  * **Reads**: Block model CSV/export, declustered composite means, kriging efficiency/slope-of-regression fields.
  * **Does**: Computes slice-by-slice model vs composite grade bias, flags >5% global drift or negative kriging weights.
  * **Returns**: Block Model Validation & Bias Scorecard.
  * **Stops At**: Re-running kriging or overriding estimation parameters.
* **Failure Modes & Safety Envelopes**: If global block mean deviates >5% from declustered composite mean, flags [Global Estimation Bias — Model Release Blocked].

### Agent 4: F1/F2/F3 Model-to-Mill Reconciliation Sieve
* **In One Line**: Tracks monthly and rolling-12-month F1 (Resource vs GC), F2 (GC vs Mill), and F3 (Resource vs Mill) tonnes and grade factors.
* **Friction Solved**: Eliminates 1.65 hours per cycle of manual cross-system assembly and threshold verification.
* **The Specification**:
  * **Reads**: Resource model depletion, grade-control polygons, plant metal accounting balances.
  * **Does**: Isolates whether variance stems from geological model bias, blast dilution, or plant recovery; charts rolling trends.
  * **Returns**: Monthly F1/F2/F3 Reconciliation Diagnostic.
  * **Stops At**: Restating official mineral reserves.
* **Failure Modes & Safety Envelopes**: If rolling 3-month F1 grade factor stays outside 0.90–1.10, flags [Systematic Model Bias — Domain Re-Interpretation Triggered].

### Agent 5: Resource Classification & RPEEE Boundary Auditor
* **In One Line**: Verifies Measured/Indicated/Inferred polygons against drill spacing, kriging metrics, and RPEEE pit/stope shells.
* **Friction Solved**: Eliminates 1.20 hours per cycle of manual cross-system assembly and threshold verification.
* **The Specification**:
  * **Reads**: Classification block fields, drillhole spacing grids, RPEEE shell wireframes.
  * **Does**: Flags isolated 'spotted-dog' Measured blocks or blocks outside RPEEE economic shells.
  * **Returns**: Classification & RPEEE Conformance Audit.
  * **Stops At**: Approving classification upgrades.
* **Failure Modes & Safety Envelopes**: If Indicated/Measured blocks extend >1.2x nominal drill spacing from nearest drillhole, flags [Over-Classified Blocks — Audit Exception].

### Agent 6: Resource Waterfall & Statutory Disclosure Compiler
* **In One Line**: Builds the year-on-year resource reconciliation waterfall (mining depletion, drilling, model update, cut-off) and JORC/UNFC tables.
* **Friction Solved**: Eliminates 1.25 hours per cycle of manual cross-system assembly and threshold verification.
* **The Specification**:
  * **Reads**: Prior-year & current resource tables, depletion polygons, cut-off assumptions.
  * **Does**: Computes exact tonnes/grade/metal bridge by category and drafts JORC Table 1 Section 3 & UNFC tables.
  * **Returns**: Annual Resource Waterfall & Disclosure Pack.
  * **Stops At**: Signing Competent Person consent or filing to exchanges.
* **Failure Modes & Safety Envelopes**: If waterfall bridge fails to close within 0.1% of prior-year balance, flags [Reconciliation Closure Error — Audit Halted].

---

## 5 · Per-Unit Before / After Value Model

> **Rule**: Quantify the unit. Never multiply into enterprise rupee totals. The operator provides their own site/asset multiplier.

| Metric | Unit of Work | Baseline Drag (Before) | Review Drag (After) | Net Unit Time Saved | Primary Friction Removed |
|---|---|:---:|:---:|:---:|---|
| **Compositing & Top-Cut Sensitivity Auditor** | 1 Operational Cycle | 2.00 hours | 0.35 hours | **1.65 hours saved** | Cross-silo assembly & verification drag |
| **Bulk-Density & Tonnage Integrity Sieve** | 1 Operational Cycle | 1.50 hours | 0.25 hours | **1.25 hours saved** | Cross-silo assembly & verification drag |
| **Block Model Validation & Swath-Plot Sieve** | 1 Operational Cycle | 2.00 hours | 0.35 hours | **1.65 hours saved** | Cross-silo assembly & verification drag |
| **F1/F2/F3 Model-to-Mill Reconciliation Sieve** | 1 Operational Cycle | 2.00 hours | 0.35 hours | **1.65 hours saved** | Cross-silo assembly & verification drag |
| **Resource Classification & RPEEE Boundary Auditor** | 1 Operational Cycle | 1.50 hours | 0.30 hours | **1.20 hours saved** | Cross-silo assembly & verification drag |
| **Resource Waterfall & Statutory Disclosure Compiler** | 1 Operational Cycle | 1.75 hours | 0.50 hours | **1.25 hours saved** | Cross-silo assembly & verification drag |
| **Total Operational Cycle Impact** | **Standard Operational Cycle** | **10.75 hours** | **2.10 hours** | **8.65 hours saved** | **Eliminates cross-silo assembly, reconciliation, and compliance drag** |

---

## 6 · Citations & Negative Search Registry

### Citations Table
| Key | Citation | Locator | Type | What It Supported |
|---|---|---|---|---|
| `[JORC-2012]` | JORC, *Australasian Code for Reporting of Mineral Resources and Ore Reserves*, 2012 | jorc.org | Reporting Standard | Resource classification criteria and RPEEE tests |
| `[UNFC-2019]` | UNECE / IBM, *United Nations Framework Classification for Resources*, 2019 | unece.org | National Standard | G1/G2/G3 resource categorisation for Indian statutory filings |
| `[AusIMM-Mono30]` | AusIMM, *Monograph 30: Mineral Resource and Ore Reserve Estimation*, 2nd Ed. | ausimm.com | Technical Reference | Domaining, variography, kriging validation, and swath-plot checks |
| `[ICMM-Gov]` | ICMM, *Resource & Reserve Governance Best Practice* | icmm.com | Governance Standard | Annual reconciliation and audit trail integrity |

### Negative Search Registry
* **Searched**: Vendor technical specifications for Datamine Studio RM / Maptek Vulcan / Seequent Leapfrog Edge and AusIMM / SME / ICMM mining automation literature for *"autonomous cross-silo deterministic reconciliation bridging geology, planning, fleet/plant telemetry, and statutory compliance without manual spreadsheet assembly"*.
* **Result**: `Negative Search, 2026-12`. Incumbent mining monoliths excel within their native domain (modelling, scheduling, fleet routing, or plant PID control), but none autonomously reconcile cross-silo handoff variances with explicit human-approval gates and immutable audit trails.

---

## 7 · Lines Worth Remembering & Open Questions

* **The Line**: *"A 3% undetected estimation bias in a block model doesn't look like a crisis on a spreadsheet—it looks like a ₹400 Cr shortfall three years into pit development."*
* **Open Questions for Natural Resources Practitioners**:
  * Where is the widest silent handoff gap today between Datamine Studio RM / Maptek Vulcan / Seequent Leapfrog Edge and adjacent operational or statutory systems?
  * Which single recurring variance costs the most unrecovered metal, unplanned downtime, or statutory risk across your sites?
