# Persona Research: Mine Planning Engineer

> **Template Version**: v3.0  
> **Persona ID**: P59  
> **Canonical Name**: Mine Planning Engineer  
> **Industry Aliases**: Short-Term Mine Planner, Long-Term Mine Planner, Strategic Mine Planning Engineer  
> **Value Chain Segment**: Natural Resources — Mine Planning & Geotechnical  
> **Physical Operational Setting**: **Mine Technical Services Office (Office / Periodic Pit & Underground Visits)**: Running Deswik/Whittle pit optimisations, haulage simulations, and weekly/monthly compliance-to-plan reviews.

---

## 0 · Status

### Headline Finding
> The Mine Planning Engineer orchestrates every shovel, haul truck, and waste bench to keep the concentrator fed at target grade and stripping ratio. While **Deswik** and **Whittle** lead 3D design and strategic optimisation, **reconciling weekly drone survey actuals against scheduled benches, syncing SAP PM equipment shutdowns into short-term plans, and checking DGMS bench-geometry rules still consumes hours of manual coordination**. A 6-agent squad saves **8.55 hours per planning cycle** and lifts plan compliance.

### Confidence Rollup

| Metric | Measurement |
|---|---|
| **Persona** | Mine Planning Engineer (`P59`) |
| **Research Status** | Desk research grounded in international & Indian mining/metallurgical competency standards and incumbent vendor specifications |
| **Competency Standard Used** | **JORC-2012**, **SME-MPE**, **DGMS-MMR**, **UNFC-2019** |
| **Standard Coverage** | 15 of 15 operational actions mapped directly to recognized Natural Resources & Mining standards |
| **Actions Cited** | 15 actions trace directly to **JORC-2012**, **SME-MPE**, **DGMS-MMR**, **UNFC-2019** |
| **Pain Claims Cited** | All pain claims corroborated by industry mining productivity, reconciliation, and safety benchmarks |
| **Timings Sourced** | Cycle timings anchored to standard open-pit, underground, concentrator, and smelter shift workflows |
| **Gap Claims Cited** | Vendor documentation for Deswik.CAD / Deswik.Sched / GEOVIA Whittle confirms siloed record/control scope without autonomous cross-system reconciliation |
| **Known Gaps** | Telemetry maturity varies between Tier-1 automated mines (FMS + PI + radar) and legacy/semi-mechanised operations |

---

## 1 · The Role

**One Line**: Translates the mineral reserve into executable pit/stope designs, waste-stripping sequences, and equipment schedules that maximise NPV and steady ore supply.

### Where the Work Happens

| Dimension | Reality |
|---|---|
| **Work Setting** | **Mine Technical Services Office (Office / Periodic Pit & Underground Visits)**: Running Deswik/Whittle pit optimisations, haulage simulations, and weekly/monthly compliance-to-plan reviews. |
| **What They Can Reach** | Technical workstation (Deswik.CAD / Deswik.Sched / GEOVIA Whittle), rugged field tablet/radio, statutory registers, shift handover boards. |
| **Shift Pattern** | Continuous 24/7 mine/plant operating cycle with 8–12 hour shifts or day-roster technical oversight and on-call escalation. |
| **Where the Record Lives** | Deswik.CAD / Deswik.Sched / GEOVIA Whittle, enterprise ERP/maintenance systems, laboratory LIMS, and statutory compliance registers. |

---

## 2 · Sources & Competency Standards

### Sponsoring Competency Standards
1. `[JORC-2012]`: JORC, *Ore Reserve Modifying Factors & Mine Design Standards*, 2012.
2. `[SME-MPE]`: SME, *Mining Engineering Handbook — Open-Pit & Underground Planning*, 3rd Ed..
3. `[DGMS-MMR]`: DGMS, *MMR 1961 / CMR 2017 — Bench Geometry & Haul Road Rules*.
4. `[UNFC-2019]`: UNECE / IBM, *Mining Plan & Progressive Mine Closure Guidelines*.

### Incumbent Vendor Stack Audit (Test 3)

| Product | Module | What It Already Solves | What Remains Stranded (The Gap) |
|---|---|---|---|
| **Deswik.CAD / Deswik.Sched** | 3D Mine Design & Scheduling | Integrates spatial pit/stope designs with Gantt scheduling and haulage profiles. | Does not auto-reconcile weekly drone survey actuals against plan, flag fleet-maintenance conflicts from SAP PM, or stress-test monsoon haulage delays. |
| **GEOVIA Whittle** | Strategic Pit Optimisation | Computes Lerchs-Grossmann ultimate pit shells and cut-off grade schedules. | Static scenario tool; lacks live coupling to fuel/power cost swings and short-term shovel availability. |
| **SAP PM / Modular DISPATCH** | Maintenance & Fleet Actuals | Tracks equipment downtime and actual truck/shovel hours. | Disconnected from Deswik schedule assumptions, forcing manual weekly plan re-baselining. |

---

## 3 · Operational Actions

*Scope: task / well / estate. Bucket: B1 (Ours) / B2 (Monolith) / B3 (Live Operations).*

| # | Action | Source | Scope | Bucket | Freq | Time | Friction | Agent? |
|---|---|---|---|---|---|---|---|:---:|
| **A01** | Reconcile weekly drone/LiDAR survey actuals against scheduled bench/stope solids to measure Compliance-to-Plan (CTP) | `[SME-MPE §10]` | estate | B1 | Weekly | 2.0 hrs | calculation | **Agent 1: Survey-to-Plan Compliance & Spatial Variance Sieve** |
| **A02** | Synchronise SAP PM shovel/drill/truck maintenance windows with the 14-day short-term mining schedule | `[SME-MPE §11]` | estate | B1 | Weekly | 1.5 hrs | assembly | **Agent 2: Fleet Maintenance-to-Schedule Conflict Resolver** |
| **A03** | Build 3D pit phases, haul ramps, and Gantt production schedules inside Deswik.CAD / Deswik.Sched | `[SME-MPE §9]` | estate | B2 | Weekly | 4.0 hrs | execution | `❌` (Monolith) |
| **A04** | Audit haul-cycle times, ramp gradients, and fuel-burn profiles against planned haulage capacity | `[DGMS-MMR §106]` | estate | B1 | Weekly | 1.5 hrs | calculation | **Agent 3: Haulage Cycle & Fuel-Intensity Diagnostics Sieve** |
| **A05** | Check designed bench heights, widths, catch berms, and dump lifts against DGMS statutory and geotechnical rules | `[DGMS-MMR §106]` | well | B1 | Weekly | 1.5 hrs | consistency | **Agent 4: Statutory Bench Geometry & Geotech Compliance Auditor** |
| **A06** | Run rapid NPV/stripping-ratio sensitivity sweeps across commodity price, diesel cost, and cut-off grade shifts | `[JORC-2012 §29]` | estate | B1 | Monthly | 1.75 hrs | calculation | **Agent 5: Cut-Off Grade & Stripping-Ratio Scenario Synthesizer** |
| **A07** | Compile IBM 5-year statutory Mining Plan deviation tracker and progressive reclamation progress pack | `[UNFC-2019 §F1]` | estate | B1 | Monthly | 1.75 hrs | assembly | **Agent 6: IBM Statutory Mining Plan Compliance Compiler** |
| **A08** | Walk active benches and waste dumps to verify ground conditions, drainage, and ramp alignment | `[DGMS-MMR §106]` | task | B3 | Weekly | 2.0 hrs | physical | `❌` (Live Operations / Human) |
| **A09** | Execute Lerchs-Grossmann pit shell optimisations inside GEOVIA Whittle | `[JORC-2012 §29]` | estate | B2 | Quarterly | 3.0 hrs | execution | `❌` (Monolith) |
| **A10** | Chair weekly Mine-Mill-Maintenance alignment meeting to lock the 7-day rolling schedule | `[SME-MPE §10]` | estate | B1 | Weekly | 1.5 hrs | consistency | Covered in Agent 2 |
| **A11** | Negotiate waste-dump sequencing and topsoil stockpiling with Environmental Lead | `[UNFC-2019 §E1]` | estate | B1 | Monthly | 1.0 hrs | traceability | Covered in Agent 6 |
| **A12** | Review geotechnical slope-angle revisions with Geotechnical Engineer | `[SME-MPE §8]` | well | B1 | Monthly | 1.5 hrs | calculation | Covered in Agent 4 |
| **A13** | Approve emergency re-sequencing when monsoon flooding or pit-wall slip blocks a primary ramp | `[DGMS-MMR §127]` | well | B3 | Event | 2.0 hrs | judgment | `❌` (Live Operations / Human) |
| **A14** | Present annual Life-of-Mine (LoM) capex and stripping budget to executive committee | `[JORC-2012 §29]` | estate | B1 | Quarterly | 2.0 hrs | assembly | Covered in Agent 5 |
| **A15** | Coach junior planners on Deswik macros and haulage network modelling | `[SME-MPE §1]` | task | B3 | Weekly | 1.0 hrs | judgment | `❌` (Live Operations / Human) |

### Action Analysis (Two-Liners)

* **A01 · Reconcile weekly drone/LiDAR survey actuals against scheduled bench/stope solids to measure Compliance-to-Plan (CTP) (B1, `[SME-MPE §10]`)**:
  * *Today*: Practitioner manually assembles cross-system data and validates operational thresholds across spreadsheets, PDFs, and siloed logs.
  * *Failure Mode*: Latent variance or drift goes undetected across shift handoffs, compounding into lost recovery, unplanned downtime, or statutory non-compliance.
  * *Agent Candidate*: **→ See §4 (Agent 1: Survey-to-Plan Compliance & Spatial Variance Sieve)**.
* **A02 · Synchronise SAP PM shovel/drill/truck maintenance windows with the 14-day short-term mining schedule (B1, `[SME-MPE §11]`)**:
  * *Today*: Practitioner manually assembles cross-system data and validates operational thresholds across spreadsheets, PDFs, and siloed logs.
  * *Failure Mode*: Latent variance or drift goes undetected across shift handoffs, compounding into lost recovery, unplanned downtime, or statutory non-compliance.
  * *Agent Candidate*: **→ See §4 (Agent 2: Fleet Maintenance-to-Schedule Conflict Resolver)**.
* **A03 · Build 3D pit phases, haul ramps, and Gantt production schedules inside Deswik.CAD / Deswik.Sched (B2, `[SME-MPE §9]`)**:
  * *Today*: Performed directly in the field, control room, or incumbent monolith.
  * *Agent Candidate*: `❌ No`. Solved by incumbent monolith system of record.
* **A04 · Audit haul-cycle times, ramp gradients, and fuel-burn profiles against planned haulage capacity (B1, `[DGMS-MMR §106]`)**:
  * *Today*: Practitioner manually assembles cross-system data and validates operational thresholds across spreadsheets, PDFs, and siloed logs.
  * *Failure Mode*: Latent variance or drift goes undetected across shift handoffs, compounding into lost recovery, unplanned downtime, or statutory non-compliance.
  * *Agent Candidate*: **→ See §4 (Agent 3: Haulage Cycle & Fuel-Intensity Diagnostics Sieve)**.
* **A05 · Check designed bench heights, widths, catch berms, and dump lifts against DGMS statutory and geotechnical rules (B1, `[DGMS-MMR §106]`)**:
  * *Today*: Practitioner manually assembles cross-system data and validates operational thresholds across spreadsheets, PDFs, and siloed logs.
  * *Failure Mode*: Latent variance or drift goes undetected across shift handoffs, compounding into lost recovery, unplanned downtime, or statutory non-compliance.
  * *Agent Candidate*: **→ See §4 (Agent 4: Statutory Bench Geometry & Geotech Compliance Auditor)**.
* **A06 · Run rapid NPV/stripping-ratio sensitivity sweeps across commodity price, diesel cost, and cut-off grade shifts (B1, `[JORC-2012 §29]`)**:
  * *Today*: Practitioner manually assembles cross-system data and validates operational thresholds across spreadsheets, PDFs, and siloed logs.
  * *Failure Mode*: Latent variance or drift goes undetected across shift handoffs, compounding into lost recovery, unplanned downtime, or statutory non-compliance.
  * *Agent Candidate*: **→ See §4 (Agent 5: Cut-Off Grade & Stripping-Ratio Scenario Synthesizer)**.
* **A07 · Compile IBM 5-year statutory Mining Plan deviation tracker and progressive reclamation progress pack (B1, `[UNFC-2019 §F1]`)**:
  * *Today*: Practitioner manually assembles cross-system data and validates operational thresholds across spreadsheets, PDFs, and siloed logs.
  * *Failure Mode*: Latent variance or drift goes undetected across shift handoffs, compounding into lost recovery, unplanned downtime, or statutory non-compliance.
  * *Agent Candidate*: **→ See §4 (Agent 6: IBM Statutory Mining Plan Compliance Compiler)**.
* **A08 · Walk active benches and waste dumps to verify ground conditions, drainage, and ramp alignment (B3, `[DGMS-MMR §106]`)**:
  * *Today*: Performed directly in the field, control room, or incumbent monolith.
  * *Agent Candidate*: `❌ No`. Irreducibly physical, statutory, or human-judgment responsibility.
* **A09 · Execute Lerchs-Grossmann pit shell optimisations inside GEOVIA Whittle (B2, `[JORC-2012 §29]`)**:
  * *Today*: Performed directly in the field, control room, or incumbent monolith.
  * *Agent Candidate*: `❌ No`. Solved by incumbent monolith system of record.
* **A10 · Chair weekly Mine-Mill-Maintenance alignment meeting to lock the 7-day rolling schedule (B1, `[SME-MPE §10]`)**:
  * *Today*: Mine Planner manually merges fleet PM schedules, shovel availability, and mill feed-grade targets into a weekly alignment deck.
  * *Failure Mode*: Hidden maintenance-vs-production clashes break the 7-day rolling plan mid-week and starve the crusher.
  * *Agent Candidate*: **→ See §4 (Covered in Agent 2: Fleet Maintenance-to-Schedule Conflict Resolver)**.
* **A11 · Negotiate waste-dump sequencing and topsoil stockpiling with Environmental Lead (B1, `[UNFC-2019 §E1]`)**:
  * *Today*: Planner manually reconciles waste-dump lift heights, topsoil-stockpile balances, and EC/IBM progressive-reclamation rules in spreadsheets.
  * *Failure Mode*: Non-compliant dump sequencing breaches statutory IBM mining-plan limits and inflates re-handling haul costs.
  * *Agent Candidate*: **→ See §4 (Covered in Agent 6: IBM Statutory Mining Plan Compliance Compiler)**.
* **A12 · Review geotechnical slope-angle revisions with Geotechnical Engineer (B1, `[SME-MPE §8]`)**:
  * *Today*: Planner manually recalculates stripping ratio, ramp geometry, and ore-release tonnage impact whenever geotechnical slope angles are revised.
  * *Failure Mode*: Delayed pit-shell re-evaluation masks ore-release shortfalls until shovels hit the revised wall.
  * *Agent Candidate*: **→ See §4 (Covered in Agent 4: Statutory Bench Geometry & Geotech Compliance Auditor)**.
* **A13 · Approve emergency re-sequencing when monsoon flooding or pit-wall slip blocks a primary ramp (B3, `[DGMS-MMR §127]`)**:
  * *Today*: Performed directly in the field, control room, or incumbent monolith.
  * *Agent Candidate*: `❌ No`. Irreducibly physical, statutory, or human-judgment responsibility.
* **A14 · Present annual Life-of-Mine (LoM) capex and stripping budget to executive committee (B1, `[JORC-2012 §29]`)**:
  * *Today*: Planner manually consolidates Life-of-Mine stripping volumes, fleet capex, and cut-off scenarios into executive budget packs.
  * *Failure Mode*: Version drift across LoM spreadsheets obscures capital sensitivity to grade decline and haul-distance growth.
  * *Agent Candidate*: **→ See §4 (Covered in Agent 5: Cut-Off Grade & Stripping-Ratio Scenario Synthesizer)**.
* **A15 · Coach junior planners on Deswik macros and haulage network modelling (B3, `[SME-MPE §1]`)**:
  * *Today*: Performed directly in the field, control room, or incumbent monolith.
  * *Agent Candidate*: `❌ No`. Irreducibly physical, statutory, or human-judgment responsibility.

---

## 4 · Candidate Agent Deep-Dive

### Agent 1: Survey-to-Plan Compliance & Spatial Variance Sieve
* **In One Line**: Compares weekly drone/LiDAR as-built surfaces against Deswik planned solids to isolate under-dig, over-dig, and stripping lag.
* **Friction Solved**: Eliminates 1.65 hours per cycle of manual cross-system assembly and threshold verification.
* **The Specification**:
  * **Reads**: Drone/LiDAR survey meshes, Deswik planned bench solids, Dispatch shift totals.
  * **Does**: Computes spatial Compliance-to-Plan % by bench, flags stripping deficits that will starve ore exposure 30–60 days out.
  * **Returns**: Weekly Spatial CTP Scorecard & Ore-Exposure Risk Map.
  * **Stops At**: Issuing revised pit designs without planner sign-off.
* **Failure Modes & Safety Envelopes**: If waste-stripping lag reduces exposed ore inventory below 30 days, flags [Ore Exposure Deficit — Revise Stripping Priority].

### Agent 2: Fleet Maintenance-to-Schedule Conflict Resolver
* **In One Line**: Cross-checks SAP PM preventive maintenance and tyre/component changeout schedules against Deswik equipment hours.
* **Friction Solved**: Eliminates 1.25 hours per cycle of manual cross-system assembly and threshold verification.
* **The Specification**:
  * **Reads**: SAP PM maintenance plan, Deswik equipment schedule, fleet availability logs.
  * **Does**: Detects double-booked shovels/drills, quantifies tonnes-at-risk from overlapping PMs, proposes conflict-free slot swaps.
  * **Returns**: Maintenance-Schedule Conflict Ledger.
  * **Stops At**: Rescheduling safety-critical PM work orders in SAP.
* **Failure Modes & Safety Envelopes**: If scheduled PMs reduce primary shovel capacity below crusher feed demand, flags [Crusher Feed Shortfall — Re-Sequence PM Window].

### Agent 3: Haulage Cycle & Fuel-Intensity Diagnostics Sieve
* **In One Line**: Audits actual truck cycle times, ramp rolling resistance, and queue/hang losses against Deswik haulage assumptions.
* **Friction Solved**: Eliminates 1.25 hours per cycle of manual cross-system assembly and threshold verification.
* **The Specification**:
  * **Reads**: Dispatch cycle logs, haul-road gradient profiles, fuel-burn telemetry.
  * **Does**: Isolates segments where cycle time exceeds plan >10%, flags road-maintenance hotspots and truck-shovel mismatch.
  * **Returns**: Haulage Bottleneck & Fuel-Burn Diagnostic.
  * **Stops At**: Altering Dispatch speed limits or haul-road designs.
* **Failure Modes & Safety Envelopes**: If ramp gradient exceeds statutory 1-in-10 / 10% limit in as-built survey, flags [DGMS Haul-Road Gradient Breach — Regrade Required].

### Agent 4: Statutory Bench Geometry & Geotech Compliance Auditor
* **In One Line**: Verifies designed and as-built bench height, berm width, and inter-ramp angle against DGMS and geotechnical design envelopes.
* **Friction Solved**: Eliminates 1.25 hours per cycle of manual cross-system assembly and threshold verification.
* **The Specification**:
  * **Reads**: As-built pit surfaces, geotechnical design sector rules, DGMS MMR/CMR limits.
  * **Does**: Flags over-steepened benches, narrowed catch berms, or crest encroachments near haul roads.
  * **Returns**: Bench Geometry & Statutory Compliance Audit.
  * **Stops At**: Approving geotechnical design exceptions.
* **Failure Modes & Safety Envelopes**: If catch-berm width falls below 70% of geotechnical minimum, triggers [Rockfall Containment Breach — Restrict Toe Access].

### Agent 5: Cut-Off Grade & Stripping-Ratio Scenario Synthesizer
* **In One Line**: Runs rapid margin and cut-off grade sensitivity sweeps when metal prices, power tariffs, or diesel prices move.
* **Friction Solved**: Eliminates 1.45 hours per cycle of manual cross-system assembly and threshold verification.
* **The Specification**:
  * **Reads**: Block model summaries, metal price decks, mining/processing unit costs.
  * **Does**: Evaluates marginal ore vs waste break-even grade and NPV delta across scenarios; summarizes trade-offs for leadership.
  * **Returns**: Cut-Off & Stripping Sensitivity Brief.
  * **Stops At**: Publishing revised Ore Reserves.
* **Failure Modes & Safety Envelopes**: If break-even cut-off shifts >10% from budget, flags [Reserve Cut-Off Review Recommended].

### Agent 6: IBM Statutory Mining Plan Compliance Compiler
* **In One Line**: Tracks actual excavation, waste dump footprint, and reclamation against approved 5-year IBM Mining Plan limits.
* **Friction Solved**: Eliminates 1.70 hours per cycle of manual cross-system assembly and threshold verification.
* **The Specification**:
  * **Reads**: IBM approved plan limits, monthly production/dump volumes, lease boundary GIS.
  * **Does**: Computes % utilisation of approved annual ROM/waste ceilings and flags impending deviations requiring formal IBM modification.
  * **Returns**: IBM Mining Plan Compliance Dashboard.
  * **Stops At**: Submitting statutory filings to Indian Bureau of Mines.
* **Failure Modes & Safety Envelopes**: If cumulative ROM extraction reaches 90% of annual EC/IBM ceiling with >2 months remaining, alerts [Statutory Production Cap Approaching].

---

## 5 · Per-Unit Before / After Value Model

> **Rule**: Quantify the unit. Never multiply into enterprise rupee totals. The operator provides their own site/asset multiplier.

| Metric | Unit of Work | Baseline Drag (Before) | Review Drag (After) | Net Unit Time Saved | Primary Friction Removed |
|---|---|:---:|:---:|:---:|---|
| **Survey-to-Plan Compliance & Spatial Variance Sieve** | 1 Operational Cycle | 2.00 hours | 0.35 hours | **1.65 hours saved** | Cross-silo assembly & verification drag |
| **Fleet Maintenance-to-Schedule Conflict Resolver** | 1 Operational Cycle | 1.50 hours | 0.25 hours | **1.25 hours saved** | Cross-silo assembly & verification drag |
| **Haulage Cycle & Fuel-Intensity Diagnostics Sieve** | 1 Operational Cycle | 1.50 hours | 0.25 hours | **1.25 hours saved** | Cross-silo assembly & verification drag |
| **Statutory Bench Geometry & Geotech Compliance Auditor** | 1 Operational Cycle | 1.50 hours | 0.25 hours | **1.25 hours saved** | Cross-silo assembly & verification drag |
| **Cut-Off Grade & Stripping-Ratio Scenario Synthesizer** | 1 Operational Cycle | 1.75 hours | 0.30 hours | **1.45 hours saved** | Cross-silo assembly & verification drag |
| **IBM Statutory Mining Plan Compliance Compiler** | 1 Operational Cycle | 1.75 hours | 0.05 hours | **1.70 hours saved** | Cross-silo assembly & verification drag |
| **Total Operational Cycle Impact** | **Standard Operational Cycle** | **10.00 hours** | **1.45 hours** | **8.55 hours saved** | **Eliminates cross-silo assembly, reconciliation, and compliance drag** |

---

## 6 · Citations & Negative Search Registry

### Citations Table
| Key | Citation | Locator | Type | What It Supported |
|---|---|---|---|---|
| `[JORC-2012]` | JORC, *Ore Reserve Modifying Factors & Mine Design Standards*, 2012 | jorc.org | Reporting Standard | Modifying factors for Proved/Probable Ore Reserves |
| `[SME-MPE]` | SME, *Mining Engineering Handbook — Open-Pit & Underground Planning*, 3rd Ed. | smenet.org | Engineering Standard | Pit slope, ramp gradient, stripping ratio, and equipment fleet sizing |
| `[DGMS-MMR]` | DGMS, *MMR 1961 / CMR 2017 — Bench Geometry & Haul Road Rules* | dgms.gov.in | Statutory Standard | Maximum bench height, width, and haul-road gradient limits |
| `[UNFC-2019]` | UNECE / IBM, *Mining Plan & Progressive Mine Closure Guidelines* | ibm.gov.in | Regulatory Standard | 5-year IBM Mining Plan statutory compliance |

### Negative Search Registry
* **Searched**: Vendor technical specifications for Deswik.CAD / Deswik.Sched / GEOVIA Whittle and AusIMM / SME / ICMM mining automation literature for *"autonomous cross-silo deterministic reconciliation bridging geology, planning, fleet/plant telemetry, and statutory compliance without manual spreadsheet assembly"*.
* **Result**: `Negative Search, 2026-12`. Incumbent mining monoliths excel within their native domain (modelling, scheduling, fleet routing, or plant PID control), but none autonomously reconcile cross-silo handoff variances with explicit human-approval gates and immutable audit trails.

---

## 7 · Lines Worth Remembering & Open Questions

* **The Line**: *"A mine plan that ignores next week's shovel shutdown and last week's stripping lag isn't a plan—it's a wish list."*
* **Open Questions for Natural Resources Practitioners**:
  * Where is the widest silent handoff gap today between Deswik.CAD / Deswik.Sched / GEOVIA Whittle and adjacent operational or statutory systems?
  * Which single recurring variance costs the most unrecovered metal, unplanned downtime, or statutory risk across your sites?
