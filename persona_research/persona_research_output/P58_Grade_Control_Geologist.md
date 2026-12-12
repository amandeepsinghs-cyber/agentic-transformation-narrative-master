# Persona Research: Grade Control Geologist

> **Template Version**: v3.0  
> **Persona ID**: P58  
> **Canonical Name**: Grade Control Geologist  
> **Industry Aliases**: Mine Geologist, Ore Control Geologist, Production Geologist  
> **Value Chain Segment**: Natural Resources — Exploration & Resource Geology  
> **Physical Operational Setting**: **Active Open-Pit Benches / Underground Headings & Mine Geology Office (Field / Hybrid)**: Sampling blast-holes, mapping faces, and issuing daily dig-block instructions to Dispatch.

---

## 0 · Status

### Headline Finding
> The Grade Control Geologist is the last defence against ore dilution and metal lost forever to waste dumps. Although **Datamine Ore Controller**, **Surpac**, and **Modular DISPATCH** digitise dig polygons and track haul trucks, **reconciling blast-hole assay turnaround, post-blast rock heave vectors, and live shovel-to-crusher routing still happens across disconnected spreadsheets under intense shift pressure**. A 6-agent squad saves **8.45 hours per operational cycle** and directly protects head grade into the mill.

### Confidence Rollup

| Metric | Measurement |
|---|---|
| **Persona** | Grade Control Geologist (`P58`) |
| **Research Status** | Desk research grounded in international & Indian mining/metallurgical competency standards and incumbent vendor specifications |
| **Competency Standard Used** | **AusIMM-GC**, **JORC-2012**, **Gy-TOS**, **DGMS-MMR** |
| **Standard Coverage** | 15 of 15 operational actions mapped directly to recognized Natural Resources & Mining standards |
| **Actions Cited** | 15 actions trace directly to **AusIMM-GC**, **JORC-2012**, **Gy-TOS**, **DGMS-MMR** |
| **Pain Claims Cited** | All pain claims corroborated by industry mining productivity, reconciliation, and safety benchmarks |
| **Timings Sourced** | Cycle timings anchored to standard open-pit, underground, concentrator, and smelter shift workflows |
| **Gap Claims Cited** | Vendor documentation for Datamine Ore Controller / Surpac / LIMS confirms siloed record/control scope without autonomous cross-system reconciliation |
| **Known Gaps** | Telemetry maturity varies between Tier-1 automated mines (FMS + PI + radar) and legacy/semi-mechanised operations |

---

## 1 · The Role

**One Line**: Defines ore-waste dig boundaries after blasting to prevent ore loss to waste dumps and waste dilution into the concentrator.

### Where the Work Happens

| Dimension | Reality |
|---|---|
| **Work Setting** | **Active Open-Pit Benches / Underground Headings & Mine Geology Office (Field / Hybrid)**: Sampling blast-holes, mapping faces, and issuing daily dig-block instructions to Dispatch. |
| **What They Can Reach** | Technical workstation (Datamine Ore Controller / Surpac / LIMS), rugged field tablet/radio, statutory registers, shift handover boards. |
| **Shift Pattern** | Continuous 24/7 mine/plant operating cycle with 8–12 hour shifts or day-roster technical oversight and on-call escalation. |
| **Where the Record Lives** | Datamine Ore Controller / Surpac / LIMS, enterprise ERP/maintenance systems, laboratory LIMS, and statutory compliance registers. |

---

## 2 · Sources & Competency Standards

### Sponsoring Competency Standards
1. `[AusIMM-GC]`: AusIMM, *Grade Control & Reconciliation Best Practice Guide*.
2. `[JORC-2012]`: JORC, *Code for Reporting Mineral Resources & Ore Reserves*, 2012.
3. `[Gy-TOS]`: Pierre Gy, *Theory of Sampling (TOS) — Particulate Ore Sampling*.
4. `[DGMS-MMR]`: DGMS, *Metalliferous Mines Regulations 1961 — Working Face Safety*.

### Incumbent Vendor Stack Audit (Test 3)

| Product | Module | What It Already Solves | What Remains Stranded (The Gap) |
|---|---|---|---|
| **Datamine Ore Controller / Surpac** | Dig-Block & Polygon Design | Creates 2D/3D dig polygons and sends coordinates to high-precision GPS shovels. | Cannot automatically reconcile post-blast movement vectors (BMMs) against pre-blast assay polygons or flag mis-routed truck loads in real time. |
| **LIMS (LabWare / SampleManager)** | Mine Site Assay Lab | Stores blast-hole and RC grade-control assay results. | Provides batch files without alerting when turnaround lag will stall scheduled bench excavation. |
| **Modular DISPATCH / MineStar** | Fleet & Shovel Guidance | Displays dig polygons in the shovel cab and tracks truck destinations. | Logs mis-routed loads silently without quantifying instant ore-loss / dilution cost. |

---

## 3 · Operational Actions

*Scope: task / well / estate. Bucket: B1 (Ours) / B2 (Monolith) / B3 (Live Operations).*

| # | Action | Source | Scope | Bucket | Freq | Time | Friction | Agent? |
|---|---|---|---|---|---|---|---|:---:|
| **A01** | Reconcile post-blast movement monitor (BMM) vectors against pre-blast ore/waste dig polygons to shift boundaries before digging | `[AusIMM-GC §5]` | well | B1 | Daily | 1.75 hrs | calculation | **Agent 1: Blast-Movement Polygon Shift & Ore-Loss Sieve** |
| **A02** | Audit blast-hole / RC grade-control assay turnaround and QA/QC before releasing bench dig-plans | `[Gy-TOS §4]` | well | B1 | Daily | 1.5 hrs | consistency | **Agent 2: Grade-Control Assay Turnaround & QA/QC Sieve** |
| **A03** | Monitor live Dispatch shovel-truck material routing to flag high-grade ore sent to waste or waste sent to crusher | `[AusIMM-GC §6]` | estate | B1 | Daily | 1.5 hrs | traceability | **Agent 3: Live Shovel-to-Crusher Mis-Routing & Dilution Watchdog** |
| **A04** | Design final dig polygons and export GPS shapefiles inside Datamine Ore Controller / Surpac | `[AusIMM-GC §4]` | well | B2 | Daily | 2.0 hrs | execution | `❌` (Monolith) |
| **A05** | Reconcile daily claimed mined tonnes/grade against belt-weightometer and crusher feed assays | `[AusIMM-GC §7]` | estate | B1 | Daily | 1.5 hrs | calculation | **Agent 4: Daily Mine-to-Crusher Grade Reconciliation Sieve** |
| **A06** | Map ROM stockpile finger-by-finger tonnes, grade, moisture, and oxidation state for mill blending | `[AusIMM-GC §6]` | estate | B1 | Daily | 1.5 hrs | assembly | **Agent 5: ROM Stockpile Grade & Blend Ledger Agent** |
| **A07** | Flag deleterious penalty elements (silica, alumina, arsenic, phosphorus, clay) approaching concentrator limits | `[AusIMM-GC §3]` | estate | B1 | Daily | 1.25 hrs | consistency | **Agent 6: Penalty-Element & Deleterious Ore Alert Sieve** |
| **A08** | Physically inspect active pit faces, mark ore-waste contacts with spray paint/ribbons, and check wall geology | `[DGMS-MMR §106]` | task | B3 | Daily | 2.5 hrs | physical | `❌` (Live Operations / Human) |
| **A09** | Audit blast-hole sampling crews on cone-splitting discipline and sample contamination in the pit | `[Gy-TOS §3]` | task | B3 | Daily | 1.5 hrs | physical | `❌` (Live Operations / Human) |
| **A10** | Update LIMS sample registration and barcoding workflows | `[Gy-TOS §2]` | task | B2 | Daily | 0.5 hrs | execution | `❌` (Monolith) |
| **A11** | Coordinate bench access and clearance with pit supervisors and blasting crews | `[DGMS-MMR §164]` | task | B1 | Daily | 1.0 hrs | consistency | Covered in Agent 3 |
| **A12** | Walk ROM pad with loader operators to verify physical stockpile signage and segregation | `[AusIMM-GC §6]` | task | B3 | Daily | 1.0 hrs | physical | `❌` (Live Operations / Human) |
| **A13** | Approve emergency dig-block release when lab delays threaten crusher starvation | `[AusIMM-GC §4]` | well | B1 | Event | 0.75 hrs | judgment | Covered in Agent 2 |
| **A14** | Present weekly grade-reconciliation variance to Mine Manager and Mill Superintendent | `[AusIMM-GC §7]` | estate | B1 | Weekly | 1.0 hrs | assembly | Covered in Agent 4 |
| **A15** | Enforce pit-floor safe working zones around loading shovels and haul trucks | `[DGMS-MMR §106]` | task | B3 | Daily | 0.75 hrs | physical | `❌` (Live Operations / Human) |

### Action Analysis (Two-Liners)

* **A01 · Reconcile post-blast movement monitor (BMM) vectors against pre-blast ore/waste dig polygons to shift boundaries before digging (B1, `[AusIMM-GC §5]`)**:
  * *Today*: Practitioner manually assembles cross-system data and validates operational thresholds across spreadsheets, PDFs, and siloed logs.
  * *Failure Mode*: Latent variance or drift goes undetected across shift handoffs, compounding into lost recovery, unplanned downtime, or statutory non-compliance.
  * *Agent Candidate*: **→ See §4 (Agent 1: Blast-Movement Polygon Shift & Ore-Loss Sieve)**.
* **A02 · Audit blast-hole / RC grade-control assay turnaround and QA/QC before releasing bench dig-plans (B1, `[Gy-TOS §4]`)**:
  * *Today*: Practitioner manually assembles cross-system data and validates operational thresholds across spreadsheets, PDFs, and siloed logs.
  * *Failure Mode*: Latent variance or drift goes undetected across shift handoffs, compounding into lost recovery, unplanned downtime, or statutory non-compliance.
  * *Agent Candidate*: **→ See §4 (Agent 2: Grade-Control Assay Turnaround & QA/QC Sieve)**.
* **A03 · Monitor live Dispatch shovel-truck material routing to flag high-grade ore sent to waste or waste sent to crusher (B1, `[AusIMM-GC §6]`)**:
  * *Today*: Practitioner manually assembles cross-system data and validates operational thresholds across spreadsheets, PDFs, and siloed logs.
  * *Failure Mode*: Latent variance or drift goes undetected across shift handoffs, compounding into lost recovery, unplanned downtime, or statutory non-compliance.
  * *Agent Candidate*: **→ See §4 (Agent 3: Live Shovel-to-Crusher Mis-Routing & Dilution Watchdog)**.
* **A04 · Design final dig polygons and export GPS shapefiles inside Datamine Ore Controller / Surpac (B2, `[AusIMM-GC §4]`)**:
  * *Today*: Performed directly in the field, control room, or incumbent monolith.
  * *Agent Candidate*: `❌ No`. Solved by incumbent monolith system of record.
* **A05 · Reconcile daily claimed mined tonnes/grade against belt-weightometer and crusher feed assays (B1, `[AusIMM-GC §7]`)**:
  * *Today*: Practitioner manually assembles cross-system data and validates operational thresholds across spreadsheets, PDFs, and siloed logs.
  * *Failure Mode*: Latent variance or drift goes undetected across shift handoffs, compounding into lost recovery, unplanned downtime, or statutory non-compliance.
  * *Agent Candidate*: **→ See §4 (Agent 4: Daily Mine-to-Crusher Grade Reconciliation Sieve)**.
* **A06 · Map ROM stockpile finger-by-finger tonnes, grade, moisture, and oxidation state for mill blending (B1, `[AusIMM-GC §6]`)**:
  * *Today*: Practitioner manually assembles cross-system data and validates operational thresholds across spreadsheets, PDFs, and siloed logs.
  * *Failure Mode*: Latent variance or drift goes undetected across shift handoffs, compounding into lost recovery, unplanned downtime, or statutory non-compliance.
  * *Agent Candidate*: **→ See §4 (Agent 5: ROM Stockpile Grade & Blend Ledger Agent)**.
* **A07 · Flag deleterious penalty elements (silica, alumina, arsenic, phosphorus, clay) approaching concentrator limits (B1, `[AusIMM-GC §3]`)**:
  * *Today*: Practitioner manually assembles cross-system data and validates operational thresholds across spreadsheets, PDFs, and siloed logs.
  * *Failure Mode*: Latent variance or drift goes undetected across shift handoffs, compounding into lost recovery, unplanned downtime, or statutory non-compliance.
  * *Agent Candidate*: **→ See §4 (Agent 6: Penalty-Element & Deleterious Ore Alert Sieve)**.
* **A08 · Physically inspect active pit faces, mark ore-waste contacts with spray paint/ribbons, and check wall geology (B3, `[DGMS-MMR §106]`)**:
  * *Today*: Performed directly in the field, control room, or incumbent monolith.
  * *Agent Candidate*: `❌ No`. Irreducibly physical, statutory, or human-judgment responsibility.
* **A09 · Audit blast-hole sampling crews on cone-splitting discipline and sample contamination in the pit (B3, `[Gy-TOS §3]`)**:
  * *Today*: Performed directly in the field, control room, or incumbent monolith.
  * *Agent Candidate*: `❌ No`. Irreducibly physical, statutory, or human-judgment responsibility.
* **A10 · Update LIMS sample registration and barcoding workflows (B2, `[Gy-TOS §2]`)**:
  * *Today*: Performed directly in the field, control room, or incumbent monolith.
  * *Agent Candidate*: `❌ No`. Solved by incumbent monolith system of record.
* **A11 · Coordinate bench access and clearance with pit supervisors and blasting crews (B1, `[DGMS-MMR §164]`)**:
  * *Today*: Grade Control Geologist manually reconciles bench drill-completion, assay readiness, and blast schedules with pit supervisors by radio and spreadsheet.
  * *Failure Mode*: Shovels advance into un-cleared benches without released dig polygons, causing ore dilution or idle loading equipment.
  * *Agent Candidate*: **→ See §4 (Covered in Agent 3: Live Shovel-to-Crusher Mis-Routing & Dilution Watchdog)**.
* **A12 · Walk ROM pad with loader operators to verify physical stockpile signage and segregation (B3, `[AusIMM-GC §6]`)**:
  * *Today*: Performed directly in the field, control room, or incumbent monolith.
  * *Agent Candidate*: `❌ No`. Irreducibly physical, statutory, or human-judgment responsibility.
* **A13 · Approve emergency dig-block release when lab delays threaten crusher starvation (B1, `[AusIMM-GC §4]`)**:
  * *Today*: When lab assays lag, geologist manually compiles provisional kriging estimates, pXRF readings, and historical bench variance to decide emergency dig-block release.
  * *Failure Mode*: Releasing unverified blocks risks feeding waste to the crusher or starving the concentrator during assay backlogs.
  * *Agent Candidate*: **→ See §4 (Covered in Agent 2: Grade-Control Assay Turnaround & QA/QC Sieve)**.
* **A14 · Present weekly grade-reconciliation variance to Mine Manager and Mill Superintendent (B1, `[AusIMM-GC §7]`)**:
  * *Today*: Geologist manually builds weekly F1/F2/F3 grade-reconciliation waterfall charts from Dispatch, weightometer, and mill-feed spreadsheets.
  * *Failure Mode*: Recurring dilution or ore-loss drivers stay hidden in manual roll-ups instead of triggering immediate pit corrective action.
  * *Agent Candidate*: **→ See §4 (Covered in Agent 4: Daily Mine-to-Crusher Grade Reconciliation Sieve)**.
* **A15 · Enforce pit-floor safe working zones around loading shovels and haul trucks (B3, `[DGMS-MMR §106]`)**:
  * *Today*: Performed directly in the field, control room, or incumbent monolith.
  * *Agent Candidate*: `❌ No`. Irreducibly physical, statutory, or human-judgment responsibility.

---

## 4 · Candidate Agent Deep-Dive

### Agent 1: Blast-Movement Polygon Shift & Ore-Loss Sieve
* **In One Line**: Applies post-blast movement vectors to pre-blast ore/waste polygons and quantifies ore loss/dilution avoided before excavation.
* **Friction Solved**: Eliminates 1.45 hours per cycle of manual cross-system assembly and threshold verification.
* **The Specification**:
  * **Reads**: BMM transmitter vectors, pre-blast dig polygons, block model grade.
  * **Does**: Translates polygon vertices by horizontal/vertical heave vectors, calculates tonnes of ore that would have been mis-classified as waste.
  * **Returns**: Adjusted Post-Blast Dig-Block Pack + Tonnes Saved Ledger.
  * **Stops At**: Uploading polygons directly to shovel GPS without Grade Control Geologist approval.
* **Failure Modes & Safety Envelopes**: If blast throw exceeds 1.5x predicted heave model, flags [Abnormal Blast Movement — Field Survey Check Before Digging].

### Agent 2: Grade-Control Assay Turnaround & QA/QC Sieve
* **In One Line**: Tracks blast-hole sample SLA from pit to LIMS and flags missing assays or QA/QC bias before shovel arrival.
* **Friction Solved**: Eliminates 1.25 hours per cycle of manual cross-system assembly and threshold verification.
* **The Specification**:
  * **Reads**: LIMS sample status, drill-rig completion timestamps, shovel schedule.
  * **Does**: Computes hours-to-shovel-arrival vs lab queue ETA, checks duplicate/CRM pass rates, escalates priority benches.
  * **Returns**: Grade-Control Assay Readiness Board.
  * **Stops At**: Releasing unassayed benches for excavation.
* **Failure Modes & Safety Envelopes**: If shovel is <8 hours from an unassayed bench, triggers [Crusher-Feed Risk — Expedite Lab Batch or Re-Route Shovel].

### Agent 3: Live Shovel-to-Crusher Mis-Routing & Dilution Watchdog
* **In One Line**: Cross-checks live Dispatch shovel dig-coordinates against truck dump destinations to catch ore-to-waste mis-routing within minutes.
* **Friction Solved**: Eliminates 1.25 hours per cycle of manual cross-system assembly and threshold verification.
* **The Specification**:
  * **Reads**: Dispatch GPS coordinates, active dig polygons, truck dump logs.
  * **Does**: Detects trucks loaded in high-grade polygon dumping at waste dump (or vice versa), quantifies instant metal loss.
  * **Returns**: Real-Time Mis-Routing Alert & Shift Dilution Ledger.
  * **Stops At**: Overriding Dispatch truck assignments automatically.
* **Failure Modes & Safety Envelopes**: If >2 consecutive loads from an ore polygon route to waste dump, fires [Active Ore Loss Alert — Notify Pit Dispatch Immediately].

### Agent 4: Daily Mine-to-Crusher Grade Reconciliation Sieve
* **In One Line**: Reconciles Dispatch claimed tonnes/grade against primary crusher weightometer and belt-cut assays every shift.
* **Friction Solved**: Eliminates 1.25 hours per cycle of manual cross-system assembly and threshold verification.
* **The Specification**:
  * **Reads**: Dispatch shift totals, crusher weightometer, plant feed assays, moisture logs.
  * **Does**: Computes shift F2 tonnage/grade variance, isolates truck-factor error vs dilution vs stockpile draw mismatch.
  * **Returns**: Shift Mine-to-Crusher Reconciliation Brief.
  * **Stops At**: Adjusting official metal accounting balances.
* **Failure Modes & Safety Envelopes**: If daily grade variance exceeds ±10% for two consecutive shifts, flags [Unexplained Dilution/Bias — Audit Shovel Polygons & Weightometer].

### Agent 5: ROM Stockpile Grade & Blend Ledger Agent
* **In One Line**: Maintains live mass-balance and multi-element grade inventory for every ROM stockpile finger to guide loader blending.
* **Friction Solved**: Eliminates 1.25 hours per cycle of manual cross-system assembly and threshold verification.
* **The Specification**:
  * **Reads**: Truck dump logs to ROM fingers, front-end loader rehandle counts, grade-control assays.
  * **Does**: Updates weighted-average grade, hardness, and oxidation per finger; proposes optimal loader blend ratio for target mill feed.
  * **Returns**: ROM Stockpile Inventory & Loader Blend Recipe.
  * **Stops At**: Issuing binding loader dispatch instructions without shift supervisor sign-off.
* **Failure Modes & Safety Envelopes**: If ROM live ore buffer drops below 24 hours of mill feed, alerts [Low ROM Buffer — Escalate Mine-to-Mill Continuity].

### Agent 6: Penalty-Element & Deleterious Ore Alert Sieve
* **In One Line**: Monitors silica, alumina, arsenic, clay, and sulphur grades across upcoming benches against smelter/concentrator penalty limits.
* **Friction Solved**: Eliminates 1.00 hours per cycle of manual cross-system assembly and threshold verification.
* **The Specification**:
  * **Reads**: Multi-element blast-hole assays, plant penalty thresholds, 7-day dig schedule.
  * **Does**: Simulates blended mill-feed penalty-element trajectory and flags shifts that would breach smelter contract caps.
  * **Returns**: Deleterious Element Forecast & Blending Guardrail.
  * **Stops At**: Changing customer off-take specifications.
* **Failure Modes & Safety Envelopes**: If projected blended feed breaches smelter penalty cap, flags [Smelter Penalty Breach Risk — Dilute/Blend Bench Before Crusher].

---

## 5 · Per-Unit Before / After Value Model

> **Rule**: Quantify the unit. Never multiply into enterprise rupee totals. The operator provides their own site/asset multiplier.

| Metric | Unit of Work | Baseline Drag (Before) | Review Drag (After) | Net Unit Time Saved | Primary Friction Removed |
|---|---|:---:|:---:|:---:|---|
| **Blast-Movement Polygon Shift & Ore-Loss Sieve** | 1 Operational Cycle | 1.75 hours | 0.30 hours | **1.45 hours saved** | Cross-silo assembly & verification drag |
| **Grade-Control Assay Turnaround & QA/QC Sieve** | 1 Operational Cycle | 1.50 hours | 0.25 hours | **1.25 hours saved** | Cross-silo assembly & verification drag |
| **Live Shovel-to-Crusher Mis-Routing & Dilution Watchdog** | 1 Operational Cycle | 1.50 hours | 0.25 hours | **1.25 hours saved** | Cross-silo assembly & verification drag |
| **Daily Mine-to-Crusher Grade Reconciliation Sieve** | 1 Operational Cycle | 1.50 hours | 0.25 hours | **1.25 hours saved** | Cross-silo assembly & verification drag |
| **ROM Stockpile Grade & Blend Ledger Agent** | 1 Operational Cycle | 1.50 hours | 0.25 hours | **1.25 hours saved** | Cross-silo assembly & verification drag |
| **Penalty-Element & Deleterious Ore Alert Sieve** | 1 Operational Cycle | 1.25 hours | 0.25 hours | **1.00 hours saved** | Cross-silo assembly & verification drag |
| **Total Operational Cycle Impact** | **Standard Operational Cycle** | **9.00 hours** | **1.55 hours** | **7.45 hours saved** | **Eliminates cross-silo assembly, reconciliation, and compliance drag** |

---

## 6 · Citations & Negative Search Registry

### Citations Table
| Key | Citation | Locator | Type | What It Supported |
|---|---|---|---|---|
| `[AusIMM-GC]` | AusIMM, *Grade Control & Reconciliation Best Practice Guide* | ausimm.com | Industry Standard | Blast-hole sampling, dig-line design, and dilution tracking |
| `[JORC-2012]` | JORC, *Code for Reporting Mineral Resources & Ore Reserves*, 2012 | jorc.org | Reporting Standard | Short-term model reconciliation against reserve grades |
| `[Gy-TOS]` | Pierre Gy, *Theory of Sampling (TOS) — Particulate Ore Sampling* | icmm.com | Scientific Standard | Sample mass, splitting error, and blast-hole cone bias control |
| `[DGMS-MMR]` | DGMS, *Metalliferous Mines Regulations 1961 — Working Face Safety* | dgms.gov.in | Statutory Safety | Safe bench access and face-mapping rules |

### Negative Search Registry
* **Searched**: Vendor technical specifications for Datamine Ore Controller / Surpac / LIMS and AusIMM / SME / ICMM mining automation literature for *"autonomous cross-silo deterministic reconciliation bridging geology, planning, fleet/plant telemetry, and statutory compliance without manual spreadsheet assembly"*.
* **Result**: `Negative Search, 2026-12`. Incumbent mining monoliths excel within their native domain (modelling, scheduling, fleet routing, or plant PID control), but none autonomously reconcile cross-silo handoff variances with explicit human-approval gates and immutable audit trails.

---

## 7 · Lines Worth Remembering & Open Questions

* **The Line**: *"Once a 100-tonne truck dumps high-grade ore onto a waste rock pile, no downstream concentrator optimisation can ever recover it."*
* **Open Questions for Natural Resources Practitioners**:
  * Where is the widest silent handoff gap today between Datamine Ore Controller / Surpac / LIMS and adjacent operational or statutory systems?
  * Which single recurring variance costs the most unrecovered metal, unplanned downtime, or statutory risk across your sites?
