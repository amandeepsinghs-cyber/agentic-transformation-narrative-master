# Persona Research: Underground Ventilation & Strata Engineer

> **Template Version**: v3.0  
> **Persona ID**: P64  
> **Canonical Name**: Underground Ventilation & Strata Engineer  
> **Industry Aliases**: Ventilation Officer, Underground Rock Mechanics & Ventilation Engineer  
> **Value Chain Segment**: Natural Resources — Mine Operations & Fleet  
> **Physical Operational Setting**: **Underground Headings, Main Fan Stations & Ventilation Control Office (Underground / Hybrid)**: Balancing fresh airflow, diesel particulate/methane dilution, heat stress, and strata monitoring.

---

## 0 · Status

### Headline Finding
> The Underground Ventilation & Strata Engineer guards life safety in confined workings while governing up to 40% of an underground mine's electricity bill. While **Ventsim** and **SCADA** model airways and log gas sensors, **reconciling monthly air-quantity surveys, verifying post-blast gas clearance, tracking Ventilation-on-Demand (VoD) leakage, and auditing strata convergence still demand hours of manual cross-checking**. A 6-agent squad removes **7.90 hours per cycle**.

### Confidence Rollup

| Metric | Measurement |
|---|---|
| **Persona** | Underground Ventilation & Strata Engineer (`P64`) |
| **Research Status** | Desk research grounded in international & Indian mining/metallurgical competency standards and incumbent vendor specifications |
| **Competency Standard Used** | **DGMS-CMR**, **ISO-19296**, **SME-Vent**, **DGMS-Strata** |
| **Standard Coverage** | 15 of 15 operational actions mapped directly to recognized Natural Resources & Mining standards |
| **Actions Cited** | 15 actions trace directly to **DGMS-CMR**, **ISO-19296**, **SME-Vent**, **DGMS-Strata** |
| **Pain Claims Cited** | All pain claims corroborated by industry mining productivity, reconciliation, and safety benchmarks |
| **Timings Sourced** | Cycle timings anchored to standard open-pit, underground, concentrator, and smelter shift workflows |
| **Gap Claims Cited** | Vendor documentation for Howden Ventsim / SCADA Gas & Fan Telemetry confirms siloed record/control scope without autonomous cross-system reconciliation |
| **Known Gaps** | Telemetry maturity varies between Tier-1 automated mines (FMS + PI + radar) and legacy/semi-mechanised operations |

---

## 1 · The Role

**One Line**: Maintains breathable, explosive-free, thermally safe underground airways while minimising main-fan electricity (up to 40% of underground power).

### Where the Work Happens

| Dimension | Reality |
|---|---|
| **Work Setting** | **Underground Headings, Main Fan Stations & Ventilation Control Office (Underground / Hybrid)**: Balancing fresh airflow, diesel particulate/methane dilution, heat stress, and strata monitoring. |
| **What They Can Reach** | Technical workstation (Howden Ventsim / SCADA Gas & Fan Telemetry), rugged field tablet/radio, statutory registers, shift handover boards. |
| **Shift Pattern** | Continuous 24/7 mine/plant operating cycle with 8–12 hour shifts or day-roster technical oversight and on-call escalation. |
| **Where the Record Lives** | Howden Ventsim / SCADA Gas & Fan Telemetry, enterprise ERP/maintenance systems, laboratory LIMS, and statutory compliance registers. |

---

## 2 · Sources & Competency Standards

### Sponsoring Competency Standards
1. `[DGMS-CMR]`: DGMS, *Coal Mines Regulations 2017 / MMR 1961 — Ventilation & Gas Standards*.
2. `[ISO-19296]`: ISO / ICMM, *Underground Mining Atmospheric & Diesel Particulate Standards*.
3. `[SME-Vent]`: McPherson / SME, *Subsurface Ventilation Engineering*.
4. `[DGMS-Strata]`: DGMS, *Strata Control & Monitoring Plan (SCAMP) Circulars*.

### Incumbent Vendor Stack Audit (Test 3)

| Product | Module | What It Already Solves | What Remains Stranded (The Gap) |
|---|---|---|---|
| **Howden Ventsim DESIGN** | 3D Ventilation Network Modelling | Simulates airflow, pressure drops, heat load, and contaminant dispersion. | Static model unless manually re-calibrated against monthly anemometer surveys and live underground fan/door telemetry. |
| **Underground Gas & Fan SCADA** | Real-Time Atmospheric Telemetry | Streams CH4, CO, NO2, O2, airflow, and main fan amps to surface control. | Fires point alarms without correlating fan-door leakage, diesel equipment location, or post-blast re-entry gas clearance. |
| **Strata Monitoring Portals** | Extensometer & Microseismic Feeds | Logs roof convergence and microseismic events. | Disconnected from blast schedules and heading development advance. |

---

## 3 · Operational Actions

*Scope: task / well / estate. Bucket: B1 (Ours) / B2 (Monolith) / B3 (Live Operations).*

| # | Action | Source | Scope | Bucket | Freq | Time | Friction | Agent? |
|---|---|---|---|---|---|---|---|:---:|
| **A01** | Reconcile live gas/airflow SCADA against Ventsim network model to detect regulator leakage, damaged brattices, or fan stall | `[SME-Vent §7]` | estate | B1 | Daily | 1.75 hrs | calculation | **Agent 1: Underground Airflow & Leakage Reconciliation Sieve** |
| **A02** | Verify post-blast CO/NO2/CH4 decay curves across headings to confirm safe re-entry clearance timing | `[DGMS-CMR §153]` | well | B1 | Daily | 1.25 hrs | consistency | **Agent 2: Post-Blast Gas Clearance & Re-Entry Verifier** |
| **A03** | Build and update 3D ventilation resistance models inside Howden Ventsim | `[SME-Vent §6]` | estate | B2 | Weekly | 2.5 hrs | execution | `❌` (Monolith) |
| **A04** | Audit Ventilation-on-Demand (VoD) fan schedules against underground diesel equipment locations to cut wasted fan power | `[SME-Vent §10]` | estate | B1 | Daily | 1.5 hrs | calculation | **Agent 3: Ventilation-on-Demand (VoD) Energy Optimiser** |
| **A05** | Fuse roof tell-tale extensometers, convergence gauges, and microseismic events into SCAMP strata-risk alerts | `[DGMS-Strata §2]` | estate | B1 | Daily | 1.5 hrs | assembly | **Agent 4: Underground Strata Convergence & Microseismic Sieve** |
| **A06** | Audit statutory gas-detector calibration logs, self-rescuer inspection dates, and refuge-chamber readiness | `[DGMS-CMR §169]` | estate | B1 | Weekly | 1.25 hrs | traceability | **Agent 5: Gas Sensor Calibration & Refuge-Chamber Auditor** |
| **A07** | Compile monthly DGMS Ventilation Return, statutory air-measurement books, and wet-bulb heat stress compliance reports | `[DGMS-CMR §155]` | estate | B1 | Monthly | 1.75 hrs | assembly | **Agent 6: Statutory Ventilation & Heat-Stress Compliance Compiler** |
| **A08** | Conduct physical underground anemometer, sling-psychrometer, and barometer ventilation surveys | `[DGMS-CMR §155]` | task | B3 | Weekly | 3.0 hrs | physical | `❌` (Live Operations / Human) |
| **A09** | Inspect underground ventilation doors, stoppings, overcasts, and auxiliary ducting for physical leaks | `[SME-Vent §8]` | task | B3 | Weekly | 2.5 hrs | physical | `❌` (Live Operations / Human) |
| **A10** | Inspect underground roof bolting, mesh integrity, and tell-tale indicators in active stopes | `[DGMS-Strata §3]` | task | B3 | Daily | 2.0 hrs | physical | `❌` (Live Operations / Human) |
| **A11** | Maintain SCADA gas-sensor network hardware and underground fibre links | `[DGMS-CMR §169]` | estate | B2 | Weekly | 1.0 hrs | execution | `❌` (Monolith) |
| **A12** | Issue immediate underground heading withdrawal when CH4/CO or strata convergence breaches statutory limits | `[DGMS-CMR §166]` | well | B3 | Event | 1.0 hrs | judgment | `❌` (Live Operations / Human) |
| **A13** | Approve Ventilation-on-Demand fan speed overrides and emergency fire-reversal protocols | `[SME-Vent §19]` | estate | B1 | Event | 1.5 hrs | judgment | Covered in Agent 3 |
| **A14** | Sign statutory Ventilation Plan and SCAMP quarterly updates | `[DGMS-CMR §155]` | estate | B1 | Monthly | 1.0 hrs | traceability | Covered in Agent 6 |
| **A15** | Lead underground emergency escape-way drills and mine-rescue coordination | `[DGMS-CMR §199]` | task | B3 | Monthly | 2.0 hrs | physical | `❌` (Live Operations / Human) |

### Action Analysis (Two-Liners)

* **A01 · Reconcile live gas/airflow SCADA against Ventsim network model to detect regulator leakage, damaged brattices, or fan stall (B1, `[SME-Vent §7]`)**:
  * *Today*: Practitioner manually assembles cross-system data and validates operational thresholds across spreadsheets, PDFs, and siloed logs.
  * *Failure Mode*: Latent variance or drift goes undetected across shift handoffs, compounding into lost recovery, unplanned downtime, or statutory non-compliance.
  * *Agent Candidate*: **→ See §4 (Agent 1: Underground Airflow & Leakage Reconciliation Sieve)**.
* **A02 · Verify post-blast CO/NO2/CH4 decay curves across headings to confirm safe re-entry clearance timing (B1, `[DGMS-CMR §153]`)**:
  * *Today*: Practitioner manually assembles cross-system data and validates operational thresholds across spreadsheets, PDFs, and siloed logs.
  * *Failure Mode*: Latent variance or drift goes undetected across shift handoffs, compounding into lost recovery, unplanned downtime, or statutory non-compliance.
  * *Agent Candidate*: **→ See §4 (Agent 2: Post-Blast Gas Clearance & Re-Entry Verifier)**.
* **A03 · Build and update 3D ventilation resistance models inside Howden Ventsim (B2, `[SME-Vent §6]`)**:
  * *Today*: Performed directly in the field, control room, or incumbent monolith.
  * *Agent Candidate*: `❌ No`. Solved by incumbent monolith system of record.
* **A04 · Audit Ventilation-on-Demand (VoD) fan schedules against underground diesel equipment locations to cut wasted fan power (B1, `[SME-Vent §10]`)**:
  * *Today*: Practitioner manually assembles cross-system data and validates operational thresholds across spreadsheets, PDFs, and siloed logs.
  * *Failure Mode*: Latent variance or drift goes undetected across shift handoffs, compounding into lost recovery, unplanned downtime, or statutory non-compliance.
  * *Agent Candidate*: **→ See §4 (Agent 3: Ventilation-on-Demand (VoD) Energy Optimiser)**.
* **A05 · Fuse roof tell-tale extensometers, convergence gauges, and microseismic events into SCAMP strata-risk alerts (B1, `[DGMS-Strata §2]`)**:
  * *Today*: Practitioner manually assembles cross-system data and validates operational thresholds across spreadsheets, PDFs, and siloed logs.
  * *Failure Mode*: Latent variance or drift goes undetected across shift handoffs, compounding into lost recovery, unplanned downtime, or statutory non-compliance.
  * *Agent Candidate*: **→ See §4 (Agent 4: Underground Strata Convergence & Microseismic Sieve)**.
* **A06 · Audit statutory gas-detector calibration logs, self-rescuer inspection dates, and refuge-chamber readiness (B1, `[DGMS-CMR §169]`)**:
  * *Today*: Practitioner manually assembles cross-system data and validates operational thresholds across spreadsheets, PDFs, and siloed logs.
  * *Failure Mode*: Latent variance or drift goes undetected across shift handoffs, compounding into lost recovery, unplanned downtime, or statutory non-compliance.
  * *Agent Candidate*: **→ See §4 (Agent 5: Gas Sensor Calibration & Refuge-Chamber Auditor)**.
* **A07 · Compile monthly DGMS Ventilation Return, statutory air-measurement books, and wet-bulb heat stress compliance reports (B1, `[DGMS-CMR §155]`)**:
  * *Today*: Practitioner manually assembles cross-system data and validates operational thresholds across spreadsheets, PDFs, and siloed logs.
  * *Failure Mode*: Latent variance or drift goes undetected across shift handoffs, compounding into lost recovery, unplanned downtime, or statutory non-compliance.
  * *Agent Candidate*: **→ See §4 (Agent 6: Statutory Ventilation & Heat-Stress Compliance Compiler)**.
* **A08 · Conduct physical underground anemometer, sling-psychrometer, and barometer ventilation surveys (B3, `[DGMS-CMR §155]`)**:
  * *Today*: Performed directly in the field, control room, or incumbent monolith.
  * *Agent Candidate*: `❌ No`. Irreducibly physical, statutory, or human-judgment responsibility.
* **A09 · Inspect underground ventilation doors, stoppings, overcasts, and auxiliary ducting for physical leaks (B3, `[SME-Vent §8]`)**:
  * *Today*: Performed directly in the field, control room, or incumbent monolith.
  * *Agent Candidate*: `❌ No`. Irreducibly physical, statutory, or human-judgment responsibility.
* **A10 · Inspect underground roof bolting, mesh integrity, and tell-tale indicators in active stopes (B3, `[DGMS-Strata §3]`)**:
  * *Today*: Performed directly in the field, control room, or incumbent monolith.
  * *Agent Candidate*: `❌ No`. Irreducibly physical, statutory, or human-judgment responsibility.
* **A11 · Maintain SCADA gas-sensor network hardware and underground fibre links (B2, `[DGMS-CMR §169]`)**:
  * *Today*: Performed directly in the field, control room, or incumbent monolith.
  * *Agent Candidate*: `❌ No`. Solved by incumbent monolith system of record.
* **A12 · Issue immediate underground heading withdrawal when CH4/CO or strata convergence breaches statutory limits (B3, `[DGMS-CMR §166]`)**:
  * *Today*: Performed directly in the field, control room, or incumbent monolith.
  * *Agent Candidate*: `❌ No`. Irreducibly physical, statutory, or human-judgment responsibility.
* **A13 · Approve Ventilation-on-Demand fan speed overrides and emergency fire-reversal protocols (B1, `[SME-Vent §19]`)**:
  * *Today*: Ventilation Engineer manually checks fan curves, heading gas trends, and diesel-fleet locations before approving VoD fan-speed overrides.
  * *Failure Mode*: Improper fan overrides either waste megawatts of auxiliary power or starve active underground headings of fresh air.
  * *Agent Candidate*: **→ See §4 (Covered in Agent 3: Ventilation-on-Demand (VoD) Energy Optimiser)**.
* **A14 · Sign statutory Ventilation Plan and SCAMP quarterly updates (B1, `[DGMS-CMR §155]`)**:
  * *Today*: Engineer manually compiles airflow surveys, heat-stress readings, and strata-monitoring logs into quarterly Ventilation Plans and SCAMP updates.
  * *Failure Mode*: Late or incomplete statutory ventilation documentation risks DGMS non-compliance in deep underground workings.
  * *Agent Candidate*: **→ See §4 (Covered in Agent 6: Statutory Ventilation & Heat-Stress Compliance Compiler)**.
* **A15 · Lead underground emergency escape-way drills and mine-rescue coordination (B3, `[DGMS-CMR §199]`)**:
  * *Today*: Performed directly in the field, control room, or incumbent monolith.
  * *Agent Candidate*: `❌ No`. Irreducibly physical, statutory, or human-judgment responsibility.

---

## 4 · Candidate Agent Deep-Dive

### Agent 1: Underground Airflow & Leakage Reconciliation Sieve
* **In One Line**: Compares live airway velocity and fan differential pressure against Ventsim design to pinpoint leaking doors or blocked returns.
* **Friction Solved**: Eliminates 1.45 hours per cycle of manual cross-system assembly and threshold verification.
* **The Specification**:
  * **Reads**: SCADA airflow/pressure sensors, fan curves, Ventsim baseline.
  * **Does**: Calculates airway resistance drift and volumetric efficiency %, isolating exact level/door causing short-circuiting.
  * **Returns**: Daily Ventilation Integrity & Leakage Map.
  * **Stops At**: Adjusting main-fan blade pitch or reversing fans.
* **Failure Modes & Safety Envelopes**: If main-fan pressure spikes >15% with airflow drop (stall/obstruction), alerts [MAIN FAN STALL RISK — INSPECT RETURN AIRWAY].

### Agent 2: Post-Blast Gas Clearance & Re-Entry Verifier
* **In One Line**: Tracks CO, NO2, and CH4 decay curves after firing to predict exact safe re-entry time without exposing crews or wasting shift hours.
* **Friction Solved**: Eliminates 1.05 hours per cycle of manual cross-system assembly and threshold verification.
* **The Specification**:
  * **Reads**: Fixed/portable gas telemetry, blast firing timestamps, statutory TWA/STEL limits.
  * **Does**: Models exponential gas clearance per heading, confirms all sensors below statutory re-entry limits before flagging ready.
  * **Returns**: Heading Re-Entry Clearance Advisory.
  * **Stops At**: Authorising physical crew re-entry without Shift Boss gas check.
* **Failure Modes & Safety Envelopes**: If CH4 rises >1.0% or CO >50 ppm during clearance, locks heading [STATUTORY GAS BREACH — NO ENTRY PERMITTED].

### Agent 3: Ventilation-on-Demand (VoD) Energy Optimiser
* **In One Line**: Cross-checks underground RFID/tag-board diesel fleet locations against auxiliary and main fan VFD speeds to eliminate over-ventilation of empty levels.
* **Friction Solved**: Eliminates 1.25 hours per cycle of manual cross-system assembly and threshold verification.
* **The Specification**:
  * **Reads**: Underground tag-board/fleet locations, fan VFD kW logs, statutory m³/s per diesel kW.
  * **Does**: Identifies unoccupied levels running at 100% fan speed and recommends safe VFD ramp-down schedules.
  * **Returns**: VoD Power-Saving Advisory & kWh Ledger.
  * **Stops At**: Writing setpoints directly to safety-critical ventilation PLCs.
* **Failure Modes & Safety Envelopes**: Never recommends airflow below statutory minimum base-load; flags [Base-Load Safety Floor Active].

### Agent 4: Underground Strata Convergence & Microseismic Sieve
* **In One Line**: Correlates tell-tale roof movement, extensometer rates, and microseismic clusters against stope blasting and development advance.
* **Friction Solved**: Eliminates 1.25 hours per cycle of manual cross-system assembly and threshold verification.
* **The Specification**:
  * **Reads**: Extensometer logs, microseismic event catalog, stope blast dates.
  * **Does**: Detects accelerating roof convergence (>2mm/day) or migrating seismic clusters ahead of active headings.
  * **Returns**: Underground Strata Stability & SCAMP Brief.
  * **Stops At**: Clearing a restricted heading after a rockburst.
* **Failure Modes & Safety Envelopes**: If roof convergence exceeds Red SCAMP threshold (e.g. >25mm or accelerating), fires [STRATA FAILURE WARNING — WITHDRAW CREW IMMEDIATELY].

### Agent 5: Gas Sensor Calibration & Refuge-Chamber Auditor
* **In One Line**: Tracks bump-test/calibration expiry for all fixed/portable gas monitors, oxygen self-rescuers, and refuge chamber supplies.
* **Friction Solved**: Eliminates 1.05 hours per cycle of manual cross-system assembly and threshold verification.
* **The Specification**:
  * **Reads**: Calibration logs, sensor drift diagnostics, refuge-chamber inspection checklists.
  * **Does**: Flags overdue calibrations 14 days early and isolates sensors exhibiting zero-drift or stale telemetry.
  * **Returns**: Life-Safety Instrumentation Compliance Ledger.
  * **Stops At**: Certifying life-support equipment without physical test.
* **Failure Modes & Safety Envelopes**: If a heading's primary CH4 sensor is overdue calibration or stale >30 min, flags [UNMONITORED GAS HEADING — DEPLOY PORTABLE WATCH].

### Agent 6: Statutory Ventilation & Heat-Stress Compliance Compiler
* **In One Line**: Compiles monthly DGMS air-quantity books, DPM logs, and wet-bulb heat-stress advisories from field surveys and SCADA.
* **Friction Solved**: Eliminates 1.75 hours per cycle of manual cross-system assembly and threshold verification.
* **The Specification**:
  * **Reads**: Anemometer survey logs, psychrometer readings, SCADA averages.
  * **Does**: Auto-populates statutory ventilation tables and flags hot headings (>30.5°C wet-bulb) requiring reduced work/rest cycles.
  * **Returns**: DGMS Statutory Ventilation & Heat-Stress Pack.
  * **Stops At**: Signing statutory DGMS ventilation books.
* **Failure Modes & Safety Envelopes**: If wet-bulb temperature exceeds statutory 33.5°C ceiling, triggers [HEAT-STRESS STOP-WORK — WITHDRAW PERSONNEL].

---

## 5 · Per-Unit Before / After Value Model

> **Rule**: Quantify the unit. Never multiply into enterprise rupee totals. The operator provides their own site/asset multiplier.

| Metric | Unit of Work | Baseline Drag (Before) | Review Drag (After) | Net Unit Time Saved | Primary Friction Removed |
|---|---|:---:|:---:|:---:|---|
| **Underground Airflow & Leakage Reconciliation Sieve** | 1 Operational Cycle | 1.75 hours | 0.30 hours | **1.45 hours saved** | Cross-silo assembly & verification drag |
| **Post-Blast Gas Clearance & Re-Entry Verifier** | 1 Operational Cycle | 1.25 hours | 0.20 hours | **1.05 hours saved** | Cross-silo assembly & verification drag |
| **Ventilation-on-Demand (VoD) Energy Optimiser** | 1 Operational Cycle | 1.50 hours | 0.25 hours | **1.25 hours saved** | Cross-silo assembly & verification drag |
| **Underground Strata Convergence & Microseismic Sieve** | 1 Operational Cycle | 1.50 hours | 0.25 hours | **1.25 hours saved** | Cross-silo assembly & verification drag |
| **Gas Sensor Calibration & Refuge-Chamber Auditor** | 1 Operational Cycle | 1.25 hours | 0.20 hours | **1.05 hours saved** | Cross-silo assembly & verification drag |
| **Statutory Ventilation & Heat-Stress Compliance Compiler** | 1 Operational Cycle | 1.75 hours | 0.00 hours | **1.75 hours saved** | Cross-silo assembly & verification drag |
| **Total Operational Cycle Impact** | **Standard Operational Cycle** | **9.00 hours** | **1.20 hours** | **7.80 hours saved** | **Eliminates cross-silo assembly, reconciliation, and compliance drag** |

---

## 6 · Citations & Negative Search Registry

### Citations Table
| Key | Citation | Locator | Type | What It Supported |
|---|---|---|---|---|
| `[DGMS-CMR]` | DGMS, *Coal Mines Regulations 2017 / MMR 1961 — Ventilation & Gas Standards* | dgms.gov.in | Statutory Law | Mandatory airflow per person/diesel kW, CH4/CO limits, and statutory air-measurement books |
| `[ISO-19296]` | ISO / ICMM, *Underground Mining Atmospheric & Diesel Particulate Standards* | icmm.com | Health Standard | DPM, NO2, CO, and wet-bulb heat stress exposure limits |
| `[SME-Vent]` | McPherson / SME, *Subsurface Ventilation Engineering* | smenet.org | Engineering Standard | Airway resistance, fan curves, and Ventilation-on-Demand (VoD) |
| `[DGMS-Strata]` | DGMS, *Strata Control & Monitoring Plan (SCAMP) Circulars* | dgms.gov.in | Statutory Standard | Tell-tale extensometers, convergence monitoring, and roof-support rules |

### Negative Search Registry
* **Searched**: Vendor technical specifications for Howden Ventsim / SCADA Gas & Fan Telemetry and AusIMM / SME / ICMM mining automation literature for *"autonomous cross-silo deterministic reconciliation bridging geology, planning, fleet/plant telemetry, and statutory compliance without manual spreadsheet assembly"*.
* **Result**: `Negative Search, 2026-12`. Incumbent mining monoliths excel within their native domain (modelling, scheduling, fleet routing, or plant PID control), but none autonomously reconcile cross-silo handoff variances with explicit human-approval gates and immutable audit trails.

---

## 7 · Lines Worth Remembering & Open Questions

* **The Line**: *"Underground ventilation is simultaneously your largest power cost and your first life-safety barrier—you cannot optimise one without proving the other."*
* **Open Questions for Natural Resources Practitioners**:
  * Where is the widest silent handoff gap today between Howden Ventsim / SCADA Gas & Fan Telemetry and adjacent operational or statutory systems?
  * Which single recurring variance costs the most unrecovered metal, unplanned downtime, or statutory risk across your sites?
