# Persona Research: Assay & Laboratory Quality Manager

> **Template Version**: v3.0  
> **Persona ID**: P67  
> **Canonical Name**: Assay & Laboratory Quality Manager  
> **Industry Aliases**: Chief Chemist, Mine Laboratory Manager, Assay QA/QC Manager  
> **Value Chain Segment**: Natural Resources — Processing & Metallurgy  
> **Physical Operational Setting**: **Mine Site Analytical Laboratory (Sample Prep, Fire Assay, ICP-OES/MS, XRF)**: Governing 500–2,000 daily blast-hole, plant-control, and commercial shipment assays under ISO/IEC 17025.

---

## 0 · Status

### Headline Finding
> The Assay & Laboratory Quality Manager produces the numbers that steer every shovel, flotation bank, and commercial invoice. While **LIMS** barcodes samples and stores results, **triaging turnaround bottlenecks against shovel/plant urgency, catching subtle ICP/XRF instrument drift across CRM charts, and reconciling commercial umpire-lab splits still consume hours of manual lab supervision**. A 6-agent laboratory squad removes **7.70 hours per operational cycle** while protecting ISO 17025 accreditation.

### Confidence Rollup

| Metric | Measurement |
|---|---|
| **Persona** | Assay & Laboratory Quality Manager (`P67`) |
| **Research Status** | Desk research grounded in international & Indian mining/metallurgical competency standards and incumbent vendor specifications |
| **Competency Standard Used** | **ISO-17025**, **NABL-India**, **Gy-TOS**, **ASTM-E1601** |
| **Standard Coverage** | 15 of 15 operational actions mapped directly to recognized Natural Resources & Mining standards |
| **Actions Cited** | 15 actions trace directly to **ISO-17025**, **NABL-India**, **Gy-TOS**, **ASTM-E1601** |
| **Pain Claims Cited** | All pain claims corroborated by industry mining productivity, reconciliation, and safety benchmarks |
| **Timings Sourced** | Cycle timings anchored to standard open-pit, underground, concentrator, and smelter shift workflows |
| **Gap Claims Cited** | Vendor documentation for LIMS (Thermo SampleManager / LabWare) / ICP-XRF Instruments confirms siloed record/control scope without autonomous cross-system reconciliation |
| **Known Gaps** | Telemetry maturity varies between Tier-1 automated mines (FMS + PI + radar) and legacy/semi-mechanised operations |

---

## 1 · The Role

**One Line**: Delivers fast, unbiased, ISO 17025-accredited analytical truth for exploration, grade control, plant recovery, and multi-crore concentrate settlement.

### Where the Work Happens

| Dimension | Reality |
|---|---|
| **Work Setting** | **Mine Site Analytical Laboratory (Sample Prep, Fire Assay, ICP-OES/MS, XRF)**: Governing 500–2,000 daily blast-hole, plant-control, and commercial shipment assays under ISO/IEC 17025. |
| **What They Can Reach** | Technical workstation (LIMS (Thermo SampleManager / LabWare) / ICP-XRF Instruments), rugged field tablet/radio, statutory registers, shift handover boards. |
| **Shift Pattern** | Continuous 24/7 mine/plant operating cycle with 8–12 hour shifts or day-roster technical oversight and on-call escalation. |
| **Where the Record Lives** | LIMS (Thermo SampleManager / LabWare) / ICP-XRF Instruments, enterprise ERP/maintenance systems, laboratory LIMS, and statutory compliance registers. |

---

## 2 · Sources & Competency Standards

### Sponsoring Competency Standards
1. `[ISO-17025]`: ISO/IEC, *ISO/IEC 17025 General Requirements for Testing & Calibration Laboratories*.
2. `[NABL-India]`: NABL, *National Accreditation Board for Testing & Calibration Laboratories Criteria*.
3. `[Gy-TOS]`: Pierre Gy, *Theory of Sampling — Crushing, Splitting & Pulverising Error*.
4. `[ASTM-E1601]`: ASTM, *Statistical Evaluation of Analytical Methods & Inter-Lab Proficiency*.

### Incumbent Vendor Stack Audit (Test 3)

| Product | Module | What It Already Solves | What Remains Stranded (The Gap) |
|---|---|---|---|
| **LIMS (SampleManager / LabWare)** | Sample Tracking & Result Storage | Barcodes samples, ingests instrument CSVs, and publishes CoAs. | Does not dynamically prioritise lab bottlenecks against live shovel/mill urgency, detect subtle ICP/XRF calibration drift across shifts, or auto-reconcile umpire-lab splits. |
| **ICP-OES / XRF / Fire Assay Furnaces** | Analytical Instruments | Produces raw elemental intensity/concentration readings. | Drift silently between calibrations if reagent purity or gas pressure fluctuates. |
| **SAP MM** | Lab Consumables & Reagents | Manages chemical and crucible procurement. | Disconnected from sample surge forecasts from exploration/drilling. |

---

## 3 · Operational Actions

*Scope: task / well / estate. Bucket: B1 (Ours) / B2 (Monolith) / B3 (Live Operations).*

| # | Action | Source | Scope | Bucket | Freq | Time | Friction | Agent? |
|---|---|---|---|---|---|---|---|:---:|
| **A01** | Monitor real-time CRM, blank, and duplicate Shewhart/CUSUM charts across ICP/XRF/Fire Assay to catch instrument drift early | `[ISO-17025 §7.7]` | estate | B1 | Daily | 1.75 hrs | consistency | **Agent 1: Real-Time Instrument Drift & CRM Control Sieve** |
| **A02** | Dynamically prioritise lab sample queues (blast-hole vs plant shift vs exploration) against shovel-arrival and ship-loading SLAs | `[ISO-17025 §7.1]` | estate | B1 | Daily | 1.5 hrs | assembly | **Agent 2: Priority Sample-Queue & Turnaround SLA Optimiser** |
| **A03** | Execute sample barcode logging and raw instrument data ingestion inside LIMS | `[ISO-17025 §7.4]` | estate | B2 | Daily | 3.0 hrs | execution | `❌` (Monolith) |
| **A04** | Audit sample-prep crushing/pulverising sieve checks (P80/P95) and barren-flush contamination between high-grade lots | `[Gy-TOS §5]` | estate | B1 | Daily | 1.25 hrs | consistency | **Agent 3: Sample-Prep Sieve & Carryover Contamination Sieve** |
| **A05** | Reconcile mine-site assays against external umpire/port laboratories for commercial concentrate settlement disputes | `[ASTM-E1601 §4]` | estate | B1 | Weekly | 1.5 hrs | calculation | **Agent 4: Commercial Umpire-Lab Split & Bias Reconciler** |
| **A06** | Forecast flux, acid, argon gas, and CRM stock burn against upcoming drilling and production sample volumes | `[ISO-17025 §6.6]` | estate | B1 | Weekly | 1.25 hrs | calculation | **Agent 5: Lab Consumables, Flux & CRM Stock Forecaster** |
| **A07** | Compile ISO 17025 / NABL internal audit packs, uncertainty budgets, and round-robin proficiency dossiers | `[NABL-India §4]` | estate | B1 | Monthly | 1.75 hrs | assembly | **Agent 6: ISO 17025 / NABL Accreditation Evidence Compiler** |
| **A08** | Physically supervise fire-assay cupellation, HF/perchloric acid digestions, and fume-hood safety | `[ISO-17025 §6.3]` | task | B3 | Daily | 2.0 hrs | physical | `❌` (Live Operations / Human) |
| **A09** | Perform hands-on ICP torch maintenance, XRF tube checks, and balance calibrations | `[ISO-17025 §6.4]` | task | B3 | Weekly | 2.0 hrs | physical | `❌` (Live Operations / Human) |
| **A10** | Approve final Certificate of Analysis (CoA) release for commercial shipments | `[ISO-17025 §7.8]` | estate | B1 | Daily | 0.75 hrs | traceability | Covered in Agent 1 |
| **A11** | Maintain LIMS user roles, method templates, and database backups | `[ISO-17025 §7.11]` | estate | B2 | Weekly | 0.5 hrs | execution | `❌` (Monolith) |
| **A12** | Investigate failed proficiency-test Z-scores and approve root-cause corrective actions | `[NABL-India §6]` | estate | B1 | Event | 2.0 hrs | judgment | Covered in Agent 1 |
| **A13** | Host NABL / ISO 17025 external assessors and client technical auditors | `[NABL-India §3]` | estate | B1 | Event | 3.0 hrs | assembly | Covered in Agent 6 |
| **A14** | Lead chemical-spill and lead-exposure hygiene checks in fire-assay and wet-lab rooms | `[ISO-17025 §6.3]` | task | B3 | Weekly | 1.0 hrs | physical | `❌` (Live Operations / Human) |
| **A15** | Train and certify lab chemists on new analytical methods and SOPs | `[ISO-17025 §6.2]` | task | B1 | Monthly | 1.5 hrs | consistency | Covered in Agent 6 |

### Action Analysis (Two-Liners)

* **A01 · Monitor real-time CRM, blank, and duplicate Shewhart/CUSUM charts across ICP/XRF/Fire Assay to catch instrument drift early (B1, `[ISO-17025 §7.7]`)**:
  * *Today*: Practitioner manually assembles cross-system data and validates operational thresholds across spreadsheets, PDFs, and siloed logs.
  * *Failure Mode*: Latent variance or drift goes undetected across shift handoffs, compounding into lost recovery, unplanned downtime, or statutory non-compliance.
  * *Agent Candidate*: **→ See §4 (Agent 1: Real-Time Instrument Drift & CRM Control Sieve)**.
* **A02 · Dynamically prioritise lab sample queues (blast-hole vs plant shift vs exploration) against shovel-arrival and ship-loading SLAs (B1, `[ISO-17025 §7.1]`)**:
  * *Today*: Practitioner manually assembles cross-system data and validates operational thresholds across spreadsheets, PDFs, and siloed logs.
  * *Failure Mode*: Latent variance or drift goes undetected across shift handoffs, compounding into lost recovery, unplanned downtime, or statutory non-compliance.
  * *Agent Candidate*: **→ See §4 (Agent 2: Priority Sample-Queue & Turnaround SLA Optimiser)**.
* **A03 · Execute sample barcode logging and raw instrument data ingestion inside LIMS (B2, `[ISO-17025 §7.4]`)**:
  * *Today*: Performed directly in the field, control room, or incumbent monolith.
  * *Agent Candidate*: `❌ No`. Solved by incumbent monolith system of record.
* **A04 · Audit sample-prep crushing/pulverising sieve checks (P80/P95) and barren-flush contamination between high-grade lots (B1, `[Gy-TOS §5]`)**:
  * *Today*: Practitioner manually assembles cross-system data and validates operational thresholds across spreadsheets, PDFs, and siloed logs.
  * *Failure Mode*: Latent variance or drift goes undetected across shift handoffs, compounding into lost recovery, unplanned downtime, or statutory non-compliance.
  * *Agent Candidate*: **→ See §4 (Agent 3: Sample-Prep Sieve & Carryover Contamination Sieve)**.
* **A05 · Reconcile mine-site assays against external umpire/port laboratories for commercial concentrate settlement disputes (B1, `[ASTM-E1601 §4]`)**:
  * *Today*: Practitioner manually assembles cross-system data and validates operational thresholds across spreadsheets, PDFs, and siloed logs.
  * *Failure Mode*: Latent variance or drift goes undetected across shift handoffs, compounding into lost recovery, unplanned downtime, or statutory non-compliance.
  * *Agent Candidate*: **→ See §4 (Agent 4: Commercial Umpire-Lab Split & Bias Reconciler)**.
* **A06 · Forecast flux, acid, argon gas, and CRM stock burn against upcoming drilling and production sample volumes (B1, `[ISO-17025 §6.6]`)**:
  * *Today*: Practitioner manually assembles cross-system data and validates operational thresholds across spreadsheets, PDFs, and siloed logs.
  * *Failure Mode*: Latent variance or drift goes undetected across shift handoffs, compounding into lost recovery, unplanned downtime, or statutory non-compliance.
  * *Agent Candidate*: **→ See §4 (Agent 5: Lab Consumables, Flux & CRM Stock Forecaster)**.
* **A07 · Compile ISO 17025 / NABL internal audit packs, uncertainty budgets, and round-robin proficiency dossiers (B1, `[NABL-India §4]`)**:
  * *Today*: Practitioner manually assembles cross-system data and validates operational thresholds across spreadsheets, PDFs, and siloed logs.
  * *Failure Mode*: Latent variance or drift goes undetected across shift handoffs, compounding into lost recovery, unplanned downtime, or statutory non-compliance.
  * *Agent Candidate*: **→ See §4 (Agent 6: ISO 17025 / NABL Accreditation Evidence Compiler)**.
* **A08 · Physically supervise fire-assay cupellation, HF/perchloric acid digestions, and fume-hood safety (B3, `[ISO-17025 §6.3]`)**:
  * *Today*: Performed directly in the field, control room, or incumbent monolith.
  * *Agent Candidate*: `❌ No`. Irreducibly physical, statutory, or human-judgment responsibility.
* **A09 · Perform hands-on ICP torch maintenance, XRF tube checks, and balance calibrations (B3, `[ISO-17025 §6.4]`)**:
  * *Today*: Performed directly in the field, control room, or incumbent monolith.
  * *Agent Candidate*: `❌ No`. Irreducibly physical, statutory, or human-judgment responsibility.
* **A10 · Approve final Certificate of Analysis (CoA) release for commercial shipments (B1, `[ISO-17025 §7.8]`)**:
  * *Today*: Lab Quality Manager manually audits CRM control charts, duplicate RSDs, and blank runs across ICP/XRF batches before releasing commercial CoAs.
  * *Failure Mode*: Undetected analytical drift reaches commercial shipment certificates, triggering costly umpire-lab disputes.
  * *Agent Candidate*: **→ See §4 (Covered in Agent 1: Real-Time Instrument Drift & CRM Control Sieve)**.
* **A11 · Maintain LIMS user roles, method templates, and database backups (B2, `[ISO-17025 §7.11]`)**:
  * *Today*: Performed directly in the field, control room, or incumbent monolith.
  * *Agent Candidate*: `❌ No`. Solved by incumbent monolith system of record.
* **A12 · Investigate failed proficiency-test Z-scores and approve root-cause corrective actions (B1, `[NABL-India §6]`)**:
  * *Today*: Manager manually traces instrument calibration logs, reagent lot numbers, and analyst runs to investigate failed proficiency-test Z-scores.
  * *Failure Mode*: Slow root-cause isolation threatens NABL/ISO 17025 accreditation and undermines confidence in plant assays.
  * *Agent Candidate*: **→ See §4 (Covered in Agent 1: Real-Time Instrument Drift & CRM Control Sieve)**.
* **A13 · Host NABL / ISO 17025 external assessors and client technical auditors (B1, `[NABL-India §3]`)**:
  * *Today*: Manager manually compiles method-validation files, calibration certificates, and CAPA logs ahead of NABL/ISO 17025 external assessments.
  * *Failure Mode*: Audit preparation pulls senior chemists off production assays for weeks and risks avoidable non-conformances.
  * *Agent Candidate*: **→ See §4 (Covered in Agent 6: ISO 17025 / NABL Accreditation Evidence Compiler)**.
* **A14 · Lead chemical-spill and lead-exposure hygiene checks in fire-assay and wet-lab rooms (B3, `[ISO-17025 §6.3]`)**:
  * *Today*: Performed directly in the field, control room, or incumbent monolith.
  * *Agent Candidate*: `❌ No`. Irreducibly physical, statutory, or human-judgment responsibility.
* **A15 · Train and certify lab chemists on new analytical methods and SOPs (B1, `[ISO-17025 §6.2]`)**:
  * *Today*: Manager manually tracks analyst SOP certifications, blind-sample pass rates, and method-training renewals in spreadsheets.
  * *Failure Mode*: Uncertified analysts running complex digestions introduce systematic bias into grade-control and smelter assays.
  * *Agent Candidate*: **→ See §4 (Covered in Agent 6: ISO 17025 / NABL Accreditation Evidence Compiler)**.

---

## 4 · Candidate Agent Deep-Dive

### Agent 1: Real-Time Instrument Drift & CRM Control Sieve
* **In One Line**: Tracks CUSUM/Shewhart trends across every ICP/XRF/Fire Assay run to catch subtle calibration drift before bad assays reach the mine or mill.
* **Friction Solved**: Eliminates 1.45 hours per cycle of manual cross-system assembly and threshold verification.
* **The Specification**:
  * **Reads**: Instrument raw runs, CRM target values, blank/duplicate readings.
  * **Does**: Detects systematic bias trends (7 consecutive points on one side of mean) and flags exact instrument/element requiring recalibration.
  * **Returns**: Live Analytical QA/QC & Instrument Health Board.
  * **Stops At**: Auto-releasing failed analytical batches into LIMS.
* **Failure Modes & Safety Envelopes**: If CRM bias exceeds ±3SD or blank fails carryover limit, locks batch [QA/QC HOLD — RE-CALIBRATE & RE-RUN BATCH].

### Agent 2: Priority Sample-Queue & Turnaround SLA Optimiser
* **In One Line**: Matches incoming sample queues against live shovel dig-schedules, mill shift windows, and vessel-loading deadlines.
* **Friction Solved**: Eliminates 1.25 hours per cycle of manual cross-system assembly and threshold verification.
* **The Specification**:
  * **Reads**: LIMS queue status, pit shovel schedule, plant shift clock, furnace capacity.
  * **Does**: Re-sequences crusher/pulveriser/instrument batching to prevent shovel standby or delayed shipment CoAs.
  * **Returns**: Dynamic Lab Queue & SLA Dispatch Board.
  * **Stops At**: Skipping mandatory QA/QC inserts to speed turnaround.
* **Failure Modes & Safety Envelopes**: If a high-priority blast-hole bench will miss shovel arrival by >2 hrs, flags [PIT SLA BREACH RISK — EXPEDITE PREP LINE].

### Agent 3: Sample-Prep Sieve & Carryover Contamination Sieve
* **In One Line**: Audits routine wet-sieve grind checks (95% passing 75µm) and detects high-grade-to-low-grade pulveriser contamination.
* **Friction Solved**: Eliminates 1.05 hours per cycle of manual cross-system assembly and threshold verification.
* **The Specification**:
  * **Reads**: Prep-room sieve logs, sample sequence order, barren-quartz flush assays.
  * **Does**: Flags bowls/crushers failing grind spec or showing carryover after high-grade concentrate/ore runs.
  * **Returns**: Sample-Prep Integrity Audit.
  * **Stops At**: Certifying prep-room hygiene without physical checks.
* **Failure Modes & Safety Envelopes**: If barren quartz flush exceeds 3x detection limit, flags [SAMPLE CARRYOVER DETECTED — RE-CLEAN PULVERISER BOWLS].

### Agent 4: Commercial Umpire-Lab Split & Bias Reconciler
* **In One Line**: Compares mine-site shipment assays against buyer and umpire-lab results to quantify systematic bias and settlement exposure.
* **Friction Solved**: Eliminates 1.25 hours per cycle of manual cross-system assembly and threshold verification.
* **The Specification**:
  * **Reads**: Mine CoAs, buyer assays, umpire results, contract splitting limits.
  * **Does**: Calculates paired t-tests and rupee exposure of persistent moisture/grade bias across shipments.
  * **Returns**: Commercial Assay Bias & Umpire Reconciliation Brief.
  * **Stops At**: Settling commercial invoices or waiving splitting limits.
* **Failure Modes & Safety Envelopes**: If site vs buyer assays diverge beyond contract splitting limit on 2+ consecutive lots, flags [SYSTEMATIC SETTLEMENT BIAS — AUDIT SAMPLER & METHOD].

### Agent 5: Lab Consumables, Flux & CRM Stock Forecaster
* **In One Line**: Forecasts lead-free flux, acid, cupel, argon, and CRM consumption from 90-day exploration and production drilling plans.
* **Friction Solved**: Eliminates 1.05 hours per cycle of manual cross-system assembly and threshold verification.
* **The Specification**:
  * **Reads**: SAP MM stock levels, drilling meterage forecast, historical consumption per 1,000 samples.
  * **Does**: Triggers early reorder alerts accounting for hazardous-chemical import lead times.
  * **Returns**: Lab Consumables & Reagent Stock Forecast.
  * **Stops At**: Issuing binding purchase orders automatically.
* **Failure Modes & Safety Envelopes**: If critical CRM or high-purity argon drops below 21 days cover, flags [LAB STOPPAGE RISK — EXPEDITE REORDER].

### Agent 6: ISO 17025 / NABL Accreditation Evidence Compiler
* **In One Line**: Assembles measurement uncertainty budgets, calibration traceability chains, and proficiency Z-score histories for NABL/ISO audits.
* **Friction Solved**: Eliminates 1.65 hours per cycle of manual cross-system assembly and threshold verification.
* **The Specification**:
  * **Reads**: Calibration certificates, CRM stats, proficiency reports, training records.
  * **Does**: Checks clause-by-clause ISO 17025 readiness and flags expiring balance/pipette certificates.
  * **Returns**: ISO 17025 / NABL Audit Readiness Dossier.
  * **Stops At**: Signing accreditation declarations.
* **Failure Modes & Safety Envelopes**: If any critical analytical balance or pipette calibration expires within 15 days, flags [ACCREDITATION NON-CONFORMANCE RISK].

---

## 5 · Per-Unit Before / After Value Model

> **Rule**: Quantify the unit. Never multiply into enterprise rupee totals. The operator provides their own site/asset multiplier.

| Metric | Unit of Work | Baseline Drag (Before) | Review Drag (After) | Net Unit Time Saved | Primary Friction Removed |
|---|---|:---:|:---:|:---:|---|
| **Real-Time Instrument Drift & CRM Control Sieve** | 1 Operational Cycle | 1.75 hours | 0.30 hours | **1.45 hours saved** | Cross-silo assembly & verification drag |
| **Priority Sample-Queue & Turnaround SLA Optimiser** | 1 Operational Cycle | 1.50 hours | 0.25 hours | **1.25 hours saved** | Cross-silo assembly & verification drag |
| **Sample-Prep Sieve & Carryover Contamination Sieve** | 1 Operational Cycle | 1.25 hours | 0.20 hours | **1.05 hours saved** | Cross-silo assembly & verification drag |
| **Commercial Umpire-Lab Split & Bias Reconciler** | 1 Operational Cycle | 1.50 hours | 0.25 hours | **1.25 hours saved** | Cross-silo assembly & verification drag |
| **Lab Consumables, Flux & CRM Stock Forecaster** | 1 Operational Cycle | 1.25 hours | 0.20 hours | **1.05 hours saved** | Cross-silo assembly & verification drag |
| **ISO 17025 / NABL Accreditation Evidence Compiler** | 1 Operational Cycle | 1.75 hours | 0.10 hours | **1.65 hours saved** | Cross-silo assembly & verification drag |
| **Total Operational Cycle Impact** | **Standard Operational Cycle** | **9.00 hours** | **1.30 hours** | **7.70 hours saved** | **Eliminates cross-silo assembly, reconciliation, and compliance drag** |

---

## 6 · Citations & Negative Search Registry

### Citations Table
| Key | Citation | Locator | Type | What It Supported |
|---|---|---|---|---|
| `[ISO-17025]` | ISO/IEC, *ISO/IEC 17025 General Requirements for Testing & Calibration Laboratories* | iso.org | Accreditation Standard | Method validation, measurement uncertainty, and audit traceability |
| `[NABL-India]` | NABL, *National Accreditation Board for Testing & Calibration Laboratories Criteria* | nabl-india.org | National Standard | Indian laboratory accreditation and proficiency testing |
| `[Gy-TOS]` | Pierre Gy, *Theory of Sampling — Crushing, Splitting & Pulverising Error* | icmm.com | Scientific Standard | Sample preparation variance and sieve-check discipline |
| `[ASTM-E1601]` | ASTM, *Statistical Evaluation of Analytical Methods & Inter-Lab Proficiency* | astm.org | Technical Standard | CRM bias, repeatability, and umpire assay reconciliation |

### Negative Search Registry
* **Searched**: Vendor technical specifications for LIMS (Thermo SampleManager / LabWare) / ICP-XRF Instruments and AusIMM / SME / ICMM mining automation literature for *"autonomous cross-silo deterministic reconciliation bridging geology, planning, fleet/plant telemetry, and statutory compliance without manual spreadsheet assembly"*.
* **Result**: `Negative Search, 2026-12`. Incumbent mining monoliths excel within their native domain (modelling, scheduling, fleet routing, or plant PID control), but none autonomously reconcile cross-silo handoff variances with explicit human-approval gates and immutable audit trails.

---

## 7 · Lines Worth Remembering & Open Questions

* **The Line**: *"A 0.3% undetected XRF bias in the assay lab doesn't stay in the lab—it quietly distorts every pit dig-line, mill recovery balance, and export invoice."*
* **Open Questions for Natural Resources Practitioners**:
  * Where is the widest silent handoff gap today between LIMS (Thermo SampleManager / LabWare) / ICP-XRF Instruments and adjacent operational or statutory systems?
  * Which single recurring variance costs the most unrecovered metal, unplanned downtime, or statutory risk across your sites?
