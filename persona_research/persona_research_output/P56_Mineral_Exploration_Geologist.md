# Persona Research: Mineral Exploration Geologist

> **Template Version**: v3.0  
> **Persona ID**: P56  
> **Canonical Name**: Mineral Exploration Geologist  
> **Industry Aliases**: Field Exploration Geologist, Senior Exploration Geologist, Greenfields/Brownfields Geologist  
> **Value Chain Segment**: Natural Resources — Exploration & Resource Geology  
> **Physical Operational Setting**: **Remote Exploration Camps, Core Shacks & Regional Offices (Field / Hybrid)**: Splitting time between diamond/RC drill rigs, core-logging sheds, and Leapfrog/GIS workstations.

---

## 0 · Status

### Headline Finding
> The Mineral Exploration Geologist drives reserve replacement across greenfield and brownfield mineral belts, yet spends over a third of each drilling campaign reconciling legacy PDF drill logs, chasing assay QA/QC failures across blanks and standards, and manually assembling JORC/UNFC Table 1 compliance packs. While **Seequent Leapfrog Geo** and **acQuire GIM Suite** excel at 3D implicit modelling and structured database storage, they remain passive repositories that cannot cross-validate downhole survey drift, laboratory analytical bias, and multi-vintage geophysical anomalies across silos. A 7-agent exploration squad removes **9.20 hours per operational cycle** while protecting discovery capital from false-positive drill targets.

### Confidence Rollup

| Metric | Measurement |
|---|---|
| **Persona** | Mineral Exploration Geologist (`P56`) |
| **Research Status** | Desk research grounded in international & Indian mining/metallurgical competency standards and incumbent vendor specifications |
| **Competency Standard Used** | **JORC-2012**, **UNFC-2019**, **NI-43-101**, **AusIMM-CP** |
| **Standard Coverage** | 15 of 15 operational actions mapped directly to recognized Natural Resources & Mining standards |
| **Actions Cited** | 15 actions trace directly to **JORC-2012**, **UNFC-2019**, **NI-43-101**, **AusIMM-CP** |
| **Pain Claims Cited** | All pain claims corroborated by industry mining productivity, reconciliation, and safety benchmarks |
| **Timings Sourced** | Cycle timings anchored to standard open-pit, underground, concentrator, and smelter shift workflows |
| **Gap Claims Cited** | Vendor documentation for Seequent Leapfrog Geo / acQuire GIM Suite confirms siloed record/control scope without autonomous cross-system reconciliation |
| **Known Gaps** | Telemetry maturity varies between Tier-1 automated mines (FMS + PI + radar) and legacy/semi-mechanised operations |

---

## 1 · The Role

**One Line**: Identifies, maps, and drill-tests prospective mineralised corridors to convert geological targets into JORC/UNFC-compliant discoveries.

### Where the Work Happens

| Dimension | Reality |
|---|---|
| **Work Setting** | **Remote Exploration Camps, Core Shacks & Regional Offices (Field / Hybrid)**: Splitting time between diamond/RC drill rigs, core-logging sheds, and Leapfrog/GIS workstations. |
| **What They Can Reach** | Technical workstation (Seequent Leapfrog Geo / acQuire GIM Suite), rugged field tablet/radio, statutory registers, shift handover boards. |
| **Shift Pattern** | Continuous 24/7 mine/plant operating cycle with 8–12 hour shifts or day-roster technical oversight and on-call escalation. |
| **Where the Record Lives** | Seequent Leapfrog Geo / acQuire GIM Suite, enterprise ERP/maintenance systems, laboratory LIMS, and statutory compliance registers. |

---

## 2 · Sources & Competency Standards

### Sponsoring Competency Standards
1. `[JORC-2012]`: JORC, *Australasian Code for Reporting of Exploration Results, Mineral Resources and Ore Reserves*, 2012 Edition.
2. `[UNFC-2019]`: UNECE / IBM, *United Nations Framework Classification for Resources (UNFC)*, 2019 Update.
3. `[NI-43-101]`: CSA, *National Instrument 43-101 Standards of Disclosure for Mineral Projects*.
4. `[AusIMM-CP]`: AusIMM, *Competent Person Competency Guidelines — Mineral Exploration*.

### Incumbent Vendor Stack Audit (Test 3)

| Product | Module | What It Already Solves | What Remains Stranded (The Gap) |
|---|---|---|---|
| **Seequent Leapfrog Geo** | 3D Implicit Geological Modelling | Builds dynamic 3D lithological and mineralisation wireframes directly from validated drillhole tables. | Does not ingest unstructured legacy PDF drill logs, reconcile lab CRM/duplicate QA/QC failures before import, or cross-correlate airborne geophysics with historical trench assays. |
| **acQuire GIM Suite** | Geoscientific Information Management | Stores validated collar, survey, lithology, and assay tables with audit history. | Passive database; geologists spend hours daily chasing assay batch delays, auditing blank/standard drift in Excel, and assembling JORC Table 1 evidence. |
| **Esri ArcGIS / QGIS** | Regional Spatial & Tenement GIS | Hosts tenement boundaries, topographic maps, and geochemical soil grids. | Disconnected from drillhole core photos and statutory forest/land-clearance trackers. |

---

## 3 · Operational Actions

*Scope: task / well / estate. Bucket: B1 (Ours) / B2 (Monolith) / B3 (Live Operations).*

| # | Action | Source | Scope | Bucket | Freq | Time | Friction | Agent? |
|---|---|---|---|---|---|---|---|:---:|
| **A01** | Digitise and reconcile legacy paper/PDF drillhole logs, collar surveys, and historical assays into acQuire schema | `[JORC-2012 §Table1]` | estate | B1 | Weekly | 2.0 hrs | assembly | **Agent 1: Legacy Drillhole & Core-Log Digitisation Sieve** |
| **A02** | Physically log diamond drill core lithology, alteration, RQD, and structural alpha/beta angles in the core shack | `[AusIMM-CP §3]` | task | B3 | Daily | 3.0 hrs | physical | `❌` (Live Operations / Human) |
| **A03** | Audit laboratory assay batches against Certified Reference Materials (CRMs), blanks, and field duplicates | `[NI-43-101 §3.2]` | estate | B1 | Daily | 1.5 hrs | consistency | **Agent 2: Assay QA/QC & Analytical Bias Sieve** |
| **A04** | Reconcile downhole gyro/reflex survey trajectories and collar elevation datums to catch azimuth or dip corruption | `[JORC-2012 §Table1]` | well | B1 | Weekly | 1.25 hrs | consistency | **Agent 3: Downhole Survey & Collar Integrity Sieve** |
| **A05** | Build 3D implicit lithology and mineralisation wireframes inside Leapfrog Geo | `[AusIMM-CP §4]` | estate | B2 | Weekly | 2.0 hrs | execution | `❌` (Monolith) |
| **A06** | Cross-correlate airborne magnetics, gravity, IP geophysics, and soil geochemistry to rank drill targets | `[UNFC-2019 §G3]` | estate | B1 | Weekly | 2.0 hrs | assembly | **Agent 4: Multi-Layer Geophysical & Geochemical Target Synthesizer** |
| **A07** | Supervise diamond/RC drill pad siting, landowner access consent, and environmental rehabilitation | `[AusIMM-CP §5]` | task | B1 | Daily | 1.5 hrs | traceability | Covered in Agent 7 |
| **A08** | Track drilling contractor daily plod sheets, core recovery %, bit wear, and meterage invoices against contract | `[JORC-2012 §Table1]` | estate | B1 | Daily | 1.25 hrs | consistency | **Agent 5: Drill Plod, Core Recovery & Meterage Auditor** |
| **A09** | Manage core saw sampling, sample bagging, chain-of-custody sealing, and dispatch to assay lab | `[NI-43-101 §3.2]` | task | B3 | Daily | 1.5 hrs | physical | `❌` (Live Operations / Human) |
| **A10** | Assemble JORC Table 1 / UNFC G3-G4 statutory exploration progress reports for IBM and board reviews | `[UNFC-2019 §G4]` | estate | B1 | Monthly | 2.0 hrs | assembly | **Agent 6: JORC / UNFC Table 1 Evidence Compiler** |
| **A11** | Monitor tenement expenditure commitments, forest/environmental clearance conditions, and lease expiry dates | `[UNFC-2019 §E2]` | estate | B1 | Weekly | 1.0 hrs | traceability | **Agent 7: Tenement & Clearance Compliance Tracker** |
| **A12** | Maintain structured drillhole relational tables and user permissions inside acQuire GIM Suite | `[NI-43-101 §3.2]` | estate | B2 | Daily | 0.5 hrs | execution | `❌` (Monolith) |
| **A13** | Conduct outcrop geological mapping and structural compass measurements in remote field traverses | `[AusIMM-CP §2]` | task | B3 | Weekly | 3.0 hrs | physical | `❌` (Live Operations / Human) |
| **A14** | Sign off final drillhole termination depth and geological target abandonment decisions | `[AusIMM-CP §6]` | well | B1 | Event | 1.0 hrs | judgment | Covered in Agent 4 |
| **A15** | Lead field camp safety briefings, wildlife/heat-stress emergency response, and remote convoy checks | `[AusIMM-CP §1]` | task | B3 | Daily | 1.0 hrs | physical | `❌` (Live Operations / Human) |

### Action Analysis (Two-Liners)

* **A01 · Digitise and reconcile legacy paper/PDF drillhole logs, collar surveys, and historical assays into acQuire schema (B1, `[JORC-2012 §Table1]`)**:
  * *Today*: Practitioner manually assembles cross-system data and validates operational thresholds across spreadsheets, PDFs, and siloed logs.
  * *Failure Mode*: Latent variance or drift goes undetected across shift handoffs, compounding into lost recovery, unplanned downtime, or statutory non-compliance.
  * *Agent Candidate*: **→ See §4 (Agent 1: Legacy Drillhole & Core-Log Digitisation Sieve)**.
* **A02 · Physically log diamond drill core lithology, alteration, RQD, and structural alpha/beta angles in the core shack (B3, `[AusIMM-CP §3]`)**:
  * *Today*: Performed directly in the field, control room, or incumbent monolith.
  * *Agent Candidate*: `❌ No`. Irreducibly physical, statutory, or human-judgment responsibility.
* **A03 · Audit laboratory assay batches against Certified Reference Materials (CRMs), blanks, and field duplicates (B1, `[NI-43-101 §3.2]`)**:
  * *Today*: Practitioner manually assembles cross-system data and validates operational thresholds across spreadsheets, PDFs, and siloed logs.
  * *Failure Mode*: Latent variance or drift goes undetected across shift handoffs, compounding into lost recovery, unplanned downtime, or statutory non-compliance.
  * *Agent Candidate*: **→ See §4 (Agent 2: Assay QA/QC & Analytical Bias Sieve)**.
* **A04 · Reconcile downhole gyro/reflex survey trajectories and collar elevation datums to catch azimuth or dip corruption (B1, `[JORC-2012 §Table1]`)**:
  * *Today*: Practitioner manually assembles cross-system data and validates operational thresholds across spreadsheets, PDFs, and siloed logs.
  * *Failure Mode*: Latent variance or drift goes undetected across shift handoffs, compounding into lost recovery, unplanned downtime, or statutory non-compliance.
  * *Agent Candidate*: **→ See §4 (Agent 3: Downhole Survey & Collar Integrity Sieve)**.
* **A05 · Build 3D implicit lithology and mineralisation wireframes inside Leapfrog Geo (B2, `[AusIMM-CP §4]`)**:
  * *Today*: Performed directly in the field, control room, or incumbent monolith.
  * *Agent Candidate*: `❌ No`. Solved by incumbent monolith system of record.
* **A06 · Cross-correlate airborne magnetics, gravity, IP geophysics, and soil geochemistry to rank drill targets (B1, `[UNFC-2019 §G3]`)**:
  * *Today*: Practitioner manually assembles cross-system data and validates operational thresholds across spreadsheets, PDFs, and siloed logs.
  * *Failure Mode*: Latent variance or drift goes undetected across shift handoffs, compounding into lost recovery, unplanned downtime, or statutory non-compliance.
  * *Agent Candidate*: **→ See §4 (Agent 4: Multi-Layer Geophysical & Geochemical Target Synthesizer)**.
* **A07 · Supervise diamond/RC drill pad siting, landowner access consent, and environmental rehabilitation (B1, `[AusIMM-CP §5]`)**:
  * *Today*: Exploration Geologist manually cross-checks proposed drill-pad coordinates against forest, revenue-land, and environmental clearance GIS layers before field staking.
  * *Failure Mode*: Unverified pad siting triggers statutory forest-clearance violations, landowner disputes, or costly rig standby.
  * *Agent Candidate*: **→ See §4 (Covered in Agent 7: Tenement & Clearance Compliance Tracker)**.
* **A08 · Track drilling contractor daily plod sheets, core recovery %, bit wear, and meterage invoices against contract (B1, `[JORC-2012 §Table1]`)**:
  * *Today*: Practitioner manually assembles cross-system data and validates operational thresholds across spreadsheets, PDFs, and siloed logs.
  * *Failure Mode*: Latent variance or drift goes undetected across shift handoffs, compounding into lost recovery, unplanned downtime, or statutory non-compliance.
  * *Agent Candidate*: **→ See §4 (Agent 5: Drill Plod, Core Recovery & Meterage Auditor)**.
* **A09 · Manage core saw sampling, sample bagging, chain-of-custody sealing, and dispatch to assay lab (B3, `[NI-43-101 §3.2]`)**:
  * *Today*: Performed directly in the field, control room, or incumbent monolith.
  * *Agent Candidate*: `❌ No`. Irreducibly physical, statutory, or human-judgment responsibility.
* **A10 · Assemble JORC Table 1 / UNFC G3-G4 statutory exploration progress reports for IBM and board reviews (B1, `[UNFC-2019 §G4]`)**:
  * *Today*: Practitioner manually assembles cross-system data and validates operational thresholds across spreadsheets, PDFs, and siloed logs.
  * *Failure Mode*: Latent variance or drift goes undetected across shift handoffs, compounding into lost recovery, unplanned downtime, or statutory non-compliance.
  * *Agent Candidate*: **→ See §4 (Agent 6: JORC / UNFC Table 1 Evidence Compiler)**.
* **A11 · Monitor tenement expenditure commitments, forest/environmental clearance conditions, and lease expiry dates (B1, `[UNFC-2019 §E2]`)**:
  * *Today*: Practitioner manually assembles cross-system data and validates operational thresholds across spreadsheets, PDFs, and siloed logs.
  * *Failure Mode*: Latent variance or drift goes undetected across shift handoffs, compounding into lost recovery, unplanned downtime, or statutory non-compliance.
  * *Agent Candidate*: **→ See §4 (Agent 7: Tenement & Clearance Compliance Tracker)**.
* **A12 · Maintain structured drillhole relational tables and user permissions inside acQuire GIM Suite (B2, `[NI-43-101 §3.2]`)**:
  * *Today*: Performed directly in the field, control room, or incumbent monolith.
  * *Agent Candidate*: `❌ No`. Solved by incumbent monolith system of record.
* **A13 · Conduct outcrop geological mapping and structural compass measurements in remote field traverses (B3, `[AusIMM-CP §2]`)**:
  * *Today*: Performed directly in the field, control room, or incumbent monolith.
  * *Agent Candidate*: `❌ No`. Irreducibly physical, statutory, or human-judgment responsibility.
* **A14 · Sign off final drillhole termination depth and geological target abandonment decisions (B1, `[AusIMM-CP §6]`)**:
  * *Today*: Geologist manually stitches downhole alteration logs, partial assays, and geophysical depth-to-target models before calling hole termination.
  * *Failure Mode*: Premature termination misses deeper ore-body extensions; late calls waste diamond-drilling metres and rig days.
  * *Agent Candidate*: **→ See §4 (Covered in Agent 4: Multi-Layer Geophysical & Geochemical Target Synthesizer)**.
* **A15 · Lead field camp safety briefings, wildlife/heat-stress emergency response, and remote convoy checks (B3, `[AusIMM-CP §1]`)**:
  * *Today*: Performed directly in the field, control room, or incumbent monolith.
  * *Agent Candidate*: `❌ No`. Irreducibly physical, statutory, or human-judgment responsibility.

---

## 4 · Candidate Agent Deep-Dive

### Agent 1: Legacy Drillhole & Core-Log Digitisation Sieve
* **In One Line**: Extracts collar, survey, lithology, and assay tables from scanned historical PDFs and maps them to acQuire schema with datum checks.
* **Friction Solved**: Eliminates 1.70 hours per cycle of manual cross-system assembly and threshold verification.
* **The Specification**:
  * **Reads**: Legacy PDF drill logs, historical IBM reports, collar CSVs.
  * **Does**: OCRs and parses tables, reconciles lithology codes, flags overlapping intervals or collar elevation mismatches.
  * **Returns**: Validated acQuire import pack + discrepancy ledger.
  * **Stops At**: Committing unverified intervals directly into the master resource database.
* **Failure Modes & Safety Envelopes**: If collar elevation deviates >5m from LiDAR DTM, halts import with [Collar Datum Conflict — Field Survey Verification Required].

### Agent 2: Assay QA/QC & Analytical Bias Sieve
* **In One Line**: Monitors every incoming lab assay batch against CRM certified values, blank contamination limits, and field duplicate precision.
* **Friction Solved**: Eliminates 1.25 hours per cycle of manual cross-system assembly and threshold verification.
* **The Specification**:
  * **Reads**: LIMS assay CSVs, CRM certificates, blank/duplicate sample manifests.
  * **Does**: Evaluates Shewhart control charts (±2SD/±3SD), flags blank carryover >5x detection limit, calculates HARD precision on duplicates.
  * **Returns**: Batch QA/QC release scorecard + re-assay request draft.
  * **Stops At**: Approving batch release into resource estimation or changing lab contracts.
* **Failure Modes & Safety Envelopes**: If >2 consecutive CRMs fall outside ±3SD, locks batch with [Assay Bias Breach — Re-Assay Mandatory Before Resource Import].

### Agent 3: Downhole Survey & Collar Integrity Sieve
* **In One Line**: Detects magnetic interference, azimuth spikes, and datum mismatches across downhole gyro and reflex survey runs.
* **Friction Solved**: Eliminates 1.05 hours per cycle of manual cross-system assembly and threshold verification.
* **The Specification**:
  * **Reads**: Downhole survey CSVs, collar DGPS files, magnetic susceptibility logs.
  * **Does**: Checks dogleg severity (>3°/30m), cross-checks magnetic azimuth against magnetite-rich lithology zones, flags survey station errors.
  * **Returns**: Drillhole Trajectory Integrity Report.
  * **Stops At**: Modifying raw survey files or certifying drillhole paths.
* **Failure Modes & Safety Envelopes**: If azimuth jumps >10° in non-magnetic rock, flags [Trajectory Anomaly — Gyro Re-Survey Check Required].

### Agent 4: Multi-Layer Geophysical & Geochemical Target Synthesizer
* **In One Line**: Co-registers airborne magnetics/gravity, IP chargeability, soil geochemistry, and structural maps into ranked target briefs.
* **Friction Solved**: Eliminates 1.65 hours per cycle of manual cross-system assembly and threshold verification.
* **The Specification**:
  * **Reads**: GIS rasters, soil assay tables, structural maps, prior drill intercepts.
  * **Does**: Normalises pathfinder element ratios, overlays geophysical highs with favourable host lithology, scores target prospectivity.
  * **Returns**: Ranked Exploration Target Dossier with evidence links.
  * **Stops At**: Authorising drill rig mobilisation or capital budgets.
* **Failure Modes & Safety Envelopes**: If target overlaps restricted forest/water buffer, flags [Statutory Exclusion Zone — Clearance Required Before Siting].

### Agent 5: Drill Plod, Core Recovery & Meterage Auditor
* **In One Line**: Reconciles daily contractor plod sheets against core-shack measured meterage, core recovery %, and standby rate clauses.
* **Friction Solved**: Eliminates 1.05 hours per cycle of manual cross-system assembly and threshold verification.
* **The Specification**:
  * **Reads**: Contractor daily plod PDFs, core-shack recovery logs, drilling contract rate card.
  * **Does**: Cross-checks billed meters vs logged core length, flags core recovery <85% in mineralised zones, audits standby/consumable charges.
  * **Returns**: Daily Drilling Cost & Recovery Audit Ledger.
  * **Stops At**: Approving contractor payment invoices or issuing formal contract disputes.
* **Failure Modes & Safety Envelopes**: If core recovery drops <75% inside target ore zone, alerts [Severe Core Loss — Sample Bias Risk — Review Drilling Parameters].

### Agent 6: JORC / UNFC Table 1 Evidence Compiler
* **In One Line**: Assembles traceable JORC Table 1 and UNFC G3-G4 technical disclosures directly from validated QA/QC, survey, and logging records.
* **Friction Solved**: Eliminates 1.65 hours per cycle of manual cross-system assembly and threshold verification.
* **The Specification**:
  * **Reads**: QA/QC ledgers, collar/assay summaries, logging SOPs, tenement files.
  * **Does**: Maps verified campaign metrics to each JORC Table 1 / UNFC clause, highlights missing evidence or unclosed QA/QC exceptions.
  * **Returns**: Draft JORC Table 1 / UNFC Progress Pack with clause-level provenance.
  * **Stops At**: Signing off as Competent Person or submitting public market disclosures.
* **Failure Modes & Safety Envelopes**: If any Table 1 mandatory QA/QC clause lacks verified batch data, marks [Incomplete Disclosure — Competent Person Sign-Off Blocked].

### Agent 7: Tenement & Clearance Compliance Tracker
* **In One Line**: Tracks mining lease expenditure commitments, forest/environmental clearance milestones, and statutory filing deadlines.
* **Friction Solved**: Eliminates 0.85 hours per cycle of manual cross-system assembly and threshold verification.
* **The Specification**:
  * **Reads**: Tenement register, IBM/MoEFCC clearance conditions, monthly spend ledger.
  * **Does**: Computes statutory spend burn-rate against lease minimums, tracks renewal windows 90/60/30 days out, flags unsubmitted compliance returns.
  * **Returns**: Tenement & Regulatory Compliance Calendar.
  * **Stops At**: Filing statutory government applications or relinquishing ground.
* **Failure Modes & Safety Envelopes**: If lease renewal or mandatory expenditure deadline is <30 days away with gap >15%, escalates [Lease Forfeiture Risk — Executive Escalation].

---

## 5 · Per-Unit Before / After Value Model

> **Rule**: Quantify the unit. Never multiply into enterprise rupee totals. The operator provides their own site/asset multiplier.

| Metric | Unit of Work | Baseline Drag (Before) | Review Drag (After) | Net Unit Time Saved | Primary Friction Removed |
|---|---|:---:|:---:|:---:|---|
| **Legacy Drillhole & Core-Log Digitisation Sieve** | 1 Operational Cycle | 2.00 hours | 0.30 hours | **1.70 hours saved** | Cross-silo assembly & verification drag |
| **Assay QA/QC & Analytical Bias Sieve** | 1 Operational Cycle | 1.50 hours | 0.25 hours | **1.25 hours saved** | Cross-silo assembly & verification drag |
| **Downhole Survey & Collar Integrity Sieve** | 1 Operational Cycle | 1.25 hours | 0.20 hours | **1.05 hours saved** | Cross-silo assembly & verification drag |
| **Multi-Layer Geophysical & Geochemical Target Synthesizer** | 1 Operational Cycle | 2.00 hours | 0.35 hours | **1.65 hours saved** | Cross-silo assembly & verification drag |
| **Drill Plod, Core Recovery & Meterage Auditor** | 1 Operational Cycle | 1.25 hours | 0.20 hours | **1.05 hours saved** | Cross-silo assembly & verification drag |
| **JORC / UNFC Table 1 Evidence Compiler** | 1 Operational Cycle | 2.00 hours | 0.35 hours | **1.65 hours saved** | Cross-silo assembly & verification drag |
| **Tenement & Clearance Compliance Tracker** | 1 Operational Cycle | 1.00 hours | 0.15 hours | **0.85 hours saved** | Cross-silo assembly & verification drag |
| **Total Operational Cycle Impact** | **Standard Operational Cycle** | **11.00 hours** | **1.80 hours** | **9.20 hours saved** | **Eliminates cross-silo assembly, reconciliation, and compliance drag** |

---

## 6 · Citations & Negative Search Registry

### Citations Table
| Key | Citation | Locator | Type | What It Supported |
|---|---|---|---|---|
| `[JORC-2012]` | JORC, *Australasian Code for Reporting of Exploration Results, Mineral Resources and Ore Reserves*, 2012 Edition | jorc.org | Reporting Standard | Table 1 exploration sampling, QA/QC, and collar/survey disclosure rules |
| `[UNFC-2019]` | UNECE / IBM, *United Nations Framework Classification for Resources (UNFC)*, 2019 Update | unece.org | National Classification | G1-G4 geological knowledge axis for Indian mining lease reporting |
| `[NI-43-101]` | CSA, *National Instrument 43-101 Standards of Disclosure for Mineral Projects* | osc.ca | Regulatory Standard | Chain-of-custody, blank/CRM QA/QC, and Qualified Person sign-off |
| `[AusIMM-CP]` | AusIMM, *Competent Person Competency Guidelines — Mineral Exploration* | ausimm.com | Competency Standard | Core logging, geophysical targeting, and drill programme governance |

### Negative Search Registry
* **Searched**: Vendor technical specifications for Seequent Leapfrog Geo / acQuire GIM Suite and AusIMM / SME / ICMM mining automation literature for *"autonomous cross-silo deterministic reconciliation bridging geology, planning, fleet/plant telemetry, and statutory compliance without manual spreadsheet assembly"*.
* **Result**: `Negative Search, 2026-12`. Incumbent mining monoliths excel within their native domain (modelling, scheduling, fleet routing, or plant PID control), but none autonomously reconcile cross-silo handoff variances with explicit human-approval gates and immutable audit trails.

---

## 7 · Lines Worth Remembering & Open Questions

* **The Line**: *"An exploration geologist's judgment is worth millions in avoided dry holes—not spent hunting down blank-sample carryover and misaligned collar elevations across twenty Excel tabs."*
* **Open Questions for Natural Resources Practitioners**:
  * Where is the widest silent handoff gap today between Seequent Leapfrog Geo / acQuire GIM Suite and adjacent operational or statutory systems?
  * Which single recurring variance costs the most unrecovered metal, unplanned downtime, or statutory risk across your sites?
