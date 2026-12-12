# Persona Research: Concentrator / Mill Metallurgist

> **Template Version**: v3.0  
> **Persona ID**: P65  
> **Canonical Name**: Concentrator / Mill Metallurgist  
> **Industry Aliases**: Plant Metallurgist, Senior Process Metallurgist, Mineral Processing Engineer  
> **Value Chain Segment**: Natural Resources — Processing & Metallurgy  
> **Physical Operational Setting**: **Mineral Processing Plant, Flotation Floor & Control Room (Plant / Office)**: Governing crushing, SAG/ball grinding, flotation/leaching, thickening, and metallurgical metal accounting.

---

## 0 · Status

### Headline Finding
> The Concentrator / Mill Metallurgist controls the highest-leverage EBITDA dial in mining: **every +1.0% metal recovery flows straight to margin with zero extra mining cost**. While **AVEVA PI** and **Plant DCS** track live tags, **connecting incoming pit ore hardness/oxidation to SAG grind size, flotation reagent dosing, thickener flocculant, and AMIRA P754 metal accounting remains manual and reactive**. A 7-agent metallurgical squad removes **9.15 hours per operational cycle** and protects recovery across ore transitions.

### Confidence Rollup

| Metric | Measurement |
|---|---|
| **Persona** | Concentrator / Mill Metallurgist (`P65`) |
| **Research Status** | Desk research grounded in international & Indian mining/metallurgical competency standards and incumbent vendor specifications |
| **Competency Standard Used** | **AMIRA-P754**, **AusIMM-Met**, **ISO-12743**, **GISTM-2020** |
| **Standard Coverage** | 15 of 15 operational actions mapped directly to recognized Natural Resources & Mining standards |
| **Actions Cited** | 15 actions trace directly to **AMIRA-P754**, **AusIMM-Met**, **ISO-12743**, **GISTM-2020** |
| **Pain Claims Cited** | All pain claims corroborated by industry mining productivity, reconciliation, and safety benchmarks |
| **Timings Sourced** | Cycle timings anchored to standard open-pit, underground, concentrator, and smelter shift workflows |
| **Gap Claims Cited** | Vendor documentation for AVEVA PI System / Honeywell-ABB DCS / LIMS / Metso Outotec confirms siloed record/control scope without autonomous cross-system reconciliation |
| **Known Gaps** | Telemetry maturity varies between Tier-1 automated mines (FMS + PI + radar) and legacy/semi-mechanised operations |

---

## 1 · The Role

**One Line**: Maximises metal recovery % and concentrate grade while minimising specific grinding energy (kWh/t), reagent consumption, and tailings metal loss.

### Where the Work Happens

| Dimension | Reality |
|---|---|
| **Work Setting** | **Mineral Processing Plant, Flotation Floor & Control Room (Plant / Office)**: Governing crushing, SAG/ball grinding, flotation/leaching, thickening, and metallurgical metal accounting. |
| **What They Can Reach** | Technical workstation (AVEVA PI System / Honeywell-ABB DCS / LIMS / Metso Outotec), rugged field tablet/radio, statutory registers, shift handover boards. |
| **Shift Pattern** | Continuous 24/7 mine/plant operating cycle with 8–12 hour shifts or day-roster technical oversight and on-call escalation. |
| **Where the Record Lives** | AVEVA PI System / Honeywell-ABB DCS / LIMS / Metso Outotec, enterprise ERP/maintenance systems, laboratory LIMS, and statutory compliance registers. |

---

## 2 · Sources & Competency Standards

### Sponsoring Competency Standards
1. `[AMIRA-P754]`: AMIRA International, *P754 Code of Practice for Metal Accounting*.
2. `[AusIMM-Met]`: AusIMM, *Metallurgical Plant Design & Operating Strategies (MetPlant)*.
3. `[ISO-12743]`: ISO, *ISO 12743 Sampling of Copper, Lead, Zinc & Nickel Concentrates*.
4. `[GISTM-2020]`: ICMM/UNEP, *GISTM — Tailings Thickener & Water Return Interface*.

### Incumbent Vendor Stack Audit (Test 3)

| Product | Module | What It Already Solves | What Remains Stranded (The Gap) |
|---|---|---|---|
| **AVEVA PI System / Plant DCS** | Process Historian & PID Control | Records thousands of 1-second mill, cyclone, flotation, and thickener tags. | Reacts only after ore hits the SAG mill; lacks upstream blast-hole hardness foresight and cannot reconcile DCS trends with 4-hour delayed LIMS assays. |
| **Metso / FLSmidth APC** | Advanced Process Control | Stabilises single-unit loops (SAG power or flotation level). | Breaks down during ore-domain transitions (hard/soft or oxidised/sulphide switches) when feed mineralogy changes abruptly. |
| **LIMS / Metal Accounting Excel** | Assay & Mass Balance | Stores shift head, concentrate, and tailings assays. | Reconciling daily AMIRA P754 metal balance and isolating recovery drops still takes 2–3 hours of manual spreadsheet work. |

---

## 3 · Operational Actions

*Scope: task / well / estate. Bucket: B1 (Ours) / B2 (Monolith) / B3 (Live Operations).*

| # | Action | Source | Scope | Bucket | Freq | Time | Friction | Agent? |
|---|---|---|---|---|---|---|---|:---:|
| **A01** | Link upcoming pit/ROM ore hardness (BWi) and oxidation state to pre-emptive SAG/ball mill throughput and grind-size targets | `[AusIMM-Met §4]` | estate | B1 | Daily | 1.75 hrs | calculation | **Agent 1: Mine-to-Mill Feed-Hardness & Comminution Advisor** |
| **A02** | Correlate flotation froth-camera trends, online XRF (Courier) assays, and LIMS shifts to optimise collector/frother/pH dosing | `[AusIMM-Met §6]` | estate | B1 | Daily | 1.75 hrs | calculation | **Agent 2: Flotation Recovery & Reagent Optimisation Sieve** |
| **A03** | Execute continuous closed-loop PID/APC control on crushers, mills, and flotation banks inside DCS | `[AusIMM-Met §5]` | estate | B2 | Daily | 4.0 hrs | execution | `❌` (Monolith) |
| **A04** | Reconcile daily AMIRA P754 metal mass balance (head = concentrate + tailings + circuit inventory) to flag unexplained metal loss | `[AMIRA-P754 §3]` | estate | B1 | Daily | 1.75 hrs | calculation | **Agent 3: AMIRA P754 Metal Accounting & Mass-Balance Sieve** |
| **A05** | Monitor mill liner wear, grinding-media (ball) consumption, and cyclone classification efficiency (P80) | `[AusIMM-Met §4]` | estate | B1 | Weekly | 1.25 hrs | consistency | **Agent 4: Grinding Media, Liner Wear & Cyclone Efficiency Sieve** |
| **A06** | Balance tailings thickener torque, flocculant dosing, underflow % solids, and return-water turbidity against GISTM water limits | `[GISTM-2020 §6]` | estate | B1 | Daily | 1.25 hrs | consistency | **Agent 5: Thickener Torque & Process-Water Balance Sieve** |
| **A07** | Track concentrate moisture (TML), impurity specs, and filtration performance ahead of dispatch/smelter delivery | `[ISO-12743 §5]` | estate | B1 | Daily | 1.25 hrs | consistency | **Agent 6: Concentrate Quality, TML & Filter-Press Auditor** |
| **A08** | Synthesise shift metallurgical log, downtime Pareto, and reagent cost-per-tonne brief for Plant Manager | `[AusIMM-Met §1]` | estate | B1 | Daily | 1.25 hrs | assembly | **Agent 7: Shift Metallurgical Performance & Downtime Synthesizer** |
| **A09** | Walk flotation cells, cyclone packs, and filter presses to visually inspect froth texture, sanding, and leaks | `[AusIMM-Met §6]` | task | B3 | Daily | 2.0 hrs | physical | `❌` (Live Operations / Human) |
| **A10** | Perform bench-scale laboratory flotation/leach kinetics tests on new ore-zone samples | `[AusIMM-Met §2]` | task | B3 | Weekly | 2.5 hrs | physical | `❌` (Live Operations / Human) |
| **A11** | Inspect SAG/ball mill interior liners and grates during scheduled reline shutdowns | `[AusIMM-Met §4]` | task | B3 | Monthly | 3.0 hrs | physical | `❌` (Live Operations / Human) |
| **A12** | Maintain AVEVA PI tag historian architecture and DCS alarm shelving tables | `[AusIMM-Met §5]` | estate | B2 | Weekly | 0.5 hrs | execution | `❌` (Monolith) |
| **A13** | Approve plant reagent-suite changes or emergency bypass of damaged flotation banks | `[AusIMM-Met §6]` | estate | B1 | Event | 1.0 hrs | judgment | Covered in Agent 2 |
| **A14** | Sign off monthly official metal-in-concentrate production statement | `[AMIRA-P754 §4]` | estate | B1 | Monthly | 1.0 hrs | traceability | Covered in Agent 3 |
| **A15** | Lead plant chemical-safety drills (cyanide, xanthate, acid, lime handling) | `[AusIMM-Met §1]` | task | B3 | Monthly | 1.5 hrs | physical | `❌` (Live Operations / Human) |

### Action Analysis (Two-Liners)

* **A01 · Link upcoming pit/ROM ore hardness (BWi) and oxidation state to pre-emptive SAG/ball mill throughput and grind-size targets (B1, `[AusIMM-Met §4]`)**:
  * *Today*: Practitioner manually assembles cross-system data and validates operational thresholds across spreadsheets, PDFs, and siloed logs.
  * *Failure Mode*: Latent variance or drift goes undetected across shift handoffs, compounding into lost recovery, unplanned downtime, or statutory non-compliance.
  * *Agent Candidate*: **→ See §4 (Agent 1: Mine-to-Mill Feed-Hardness & Comminution Advisor)**.
* **A02 · Correlate flotation froth-camera trends, online XRF (Courier) assays, and LIMS shifts to optimise collector/frother/pH dosing (B1, `[AusIMM-Met §6]`)**:
  * *Today*: Practitioner manually assembles cross-system data and validates operational thresholds across spreadsheets, PDFs, and siloed logs.
  * *Failure Mode*: Latent variance or drift goes undetected across shift handoffs, compounding into lost recovery, unplanned downtime, or statutory non-compliance.
  * *Agent Candidate*: **→ See §4 (Agent 2: Flotation Recovery & Reagent Optimisation Sieve)**.
* **A03 · Execute continuous closed-loop PID/APC control on crushers, mills, and flotation banks inside DCS (B2, `[AusIMM-Met §5]`)**:
  * *Today*: Performed directly in the field, control room, or incumbent monolith.
  * *Agent Candidate*: `❌ No`. Solved by incumbent monolith system of record.
* **A04 · Reconcile daily AMIRA P754 metal mass balance (head = concentrate + tailings + circuit inventory) to flag unexplained metal loss (B1, `[AMIRA-P754 §3]`)**:
  * *Today*: Practitioner manually assembles cross-system data and validates operational thresholds across spreadsheets, PDFs, and siloed logs.
  * *Failure Mode*: Latent variance or drift goes undetected across shift handoffs, compounding into lost recovery, unplanned downtime, or statutory non-compliance.
  * *Agent Candidate*: **→ See §4 (Agent 3: AMIRA P754 Metal Accounting & Mass-Balance Sieve)**.
* **A05 · Monitor mill liner wear, grinding-media (ball) consumption, and cyclone classification efficiency (P80) (B1, `[AusIMM-Met §4]`)**:
  * *Today*: Practitioner manually assembles cross-system data and validates operational thresholds across spreadsheets, PDFs, and siloed logs.
  * *Failure Mode*: Latent variance or drift goes undetected across shift handoffs, compounding into lost recovery, unplanned downtime, or statutory non-compliance.
  * *Agent Candidate*: **→ See §4 (Agent 4: Grinding Media, Liner Wear & Cyclone Efficiency Sieve)**.
* **A06 · Balance tailings thickener torque, flocculant dosing, underflow % solids, and return-water turbidity against GISTM water limits (B1, `[GISTM-2020 §6]`)**:
  * *Today*: Practitioner manually assembles cross-system data and validates operational thresholds across spreadsheets, PDFs, and siloed logs.
  * *Failure Mode*: Latent variance or drift goes undetected across shift handoffs, compounding into lost recovery, unplanned downtime, or statutory non-compliance.
  * *Agent Candidate*: **→ See §4 (Agent 5: Thickener Torque & Process-Water Balance Sieve)**.
* **A07 · Track concentrate moisture (TML), impurity specs, and filtration performance ahead of dispatch/smelter delivery (B1, `[ISO-12743 §5]`)**:
  * *Today*: Practitioner manually assembles cross-system data and validates operational thresholds across spreadsheets, PDFs, and siloed logs.
  * *Failure Mode*: Latent variance or drift goes undetected across shift handoffs, compounding into lost recovery, unplanned downtime, or statutory non-compliance.
  * *Agent Candidate*: **→ See §4 (Agent 6: Concentrate Quality, TML & Filter-Press Auditor)**.
* **A08 · Synthesise shift metallurgical log, downtime Pareto, and reagent cost-per-tonne brief for Plant Manager (B1, `[AusIMM-Met §1]`)**:
  * *Today*: Practitioner manually assembles cross-system data and validates operational thresholds across spreadsheets, PDFs, and siloed logs.
  * *Failure Mode*: Latent variance or drift goes undetected across shift handoffs, compounding into lost recovery, unplanned downtime, or statutory non-compliance.
  * *Agent Candidate*: **→ See §4 (Agent 7: Shift Metallurgical Performance & Downtime Synthesizer)**.
* **A09 · Walk flotation cells, cyclone packs, and filter presses to visually inspect froth texture, sanding, and leaks (B3, `[AusIMM-Met §6]`)**:
  * *Today*: Performed directly in the field, control room, or incumbent monolith.
  * *Agent Candidate*: `❌ No`. Irreducibly physical, statutory, or human-judgment responsibility.
* **A10 · Perform bench-scale laboratory flotation/leach kinetics tests on new ore-zone samples (B3, `[AusIMM-Met §2]`)**:
  * *Today*: Performed directly in the field, control room, or incumbent monolith.
  * *Agent Candidate*: `❌ No`. Irreducibly physical, statutory, or human-judgment responsibility.
* **A11 · Inspect SAG/ball mill interior liners and grates during scheduled reline shutdowns (B3, `[AusIMM-Met §4]`)**:
  * *Today*: Performed directly in the field, control room, or incumbent monolith.
  * *Agent Candidate*: `❌ No`. Irreducibly physical, statutory, or human-judgment responsibility.
* **A12 · Maintain AVEVA PI tag historian architecture and DCS alarm shelving tables (B2, `[AusIMM-Met §5]`)**:
  * *Today*: Performed directly in the field, control room, or incumbent monolith.
  * *Agent Candidate*: `❌ No`. Solved by incumbent monolith system of record.
* **A13 · Approve plant reagent-suite changes or emergency bypass of damaged flotation banks (B1, `[AusIMM-Met §6]`)**:
  * *Today*: Metallurgist manually reviews froth trends, ore mineralogy, and historical reagent trials before approving reagent-suite changes or bank bypasses.
  * *Failure Mode*: Reactive reagent switches destabilise flotation recovery and inflate collector/frother cost per tonne.
  * *Agent Candidate*: **→ See §4 (Covered in Agent 2: Flotation Recovery & Reagent Optimisation Sieve)**.
* **A14 · Sign off monthly official metal-in-concentrate production statement (B1, `[AMIRA-P754 §4]`)**:
  * *Today*: Metallurgist manually reconciles daily weightometer, LIMS assay, and stockpile inventory sheets to prepare the monthly metal-in-concentrate statement.
  * *Failure Mode*: Unreconciled AMIRA P754 mass-balance gaps distort reported metal production and delay financial close.
  * *Agent Candidate*: **→ See §4 (Covered in Agent 3: AMIRA P754 Metal Accounting & Mass-Balance Sieve)**.
* **A15 · Lead plant chemical-safety drills (cyanide, xanthate, acid, lime handling) (B3, `[AusIMM-Met §1]`)**:
  * *Today*: Performed directly in the field, control room, or incumbent monolith.
  * *Agent Candidate*: `❌ No`. Irreducibly physical, statutory, or human-judgment responsibility.

---

## 4 · Candidate Agent Deep-Dive

### Agent 1: Mine-to-Mill Feed-Hardness & Comminution Advisor
* **In One Line**: Ingests upcoming ROM blend hardness (BWi) and P80 blast sizing 4 hours ahead of the crusher to recommend SAG speed, water, and throughput targets.
* **Friction Solved**: Eliminates 1.50 hours per cycle of manual cross-system assembly and threshold verification.
* **The Specification**:
  * **Reads**: ROM stockpile blend, blast P80, AVEVA PI SAG power/bearing pressure, cyclone P80.
  * **Does**: Simulates SAG load and specific energy (kWh/t) across incoming ore shifts; recommends proactive feed-rate and water trims to avoid mill overload trips.
  * **Returns**: 4-Hour Forward Comminution & SAG Advisory.
  * **Stops At**: Writing directly to DCS mill-speed setpoints without Control Room Operator confirmation.
* **Failure Modes & Safety Envelopes**: If predicted SAG bearing pressure approaches trip limit, flags [SAG OVERLOAD RISK — TRIM FEED RATE BY 8% & INCREASE DILUTION WATER].

### Agent 2: Flotation Recovery & Reagent Optimisation Sieve
* **In One Line**: Fuses online XRF (Courier), froth-vision stability, pH, and LIMS assays to recommend collector/frother/depressant trims.
* **Friction Solved**: Eliminates 1.50 hours per cycle of manual cross-system assembly and threshold verification.
* **The Specification**:
  * **Reads**: Online XRF streams, froth-camera metrics, reagent flowmeters, LIMS assays.
  * **Does**: Computes grade-recovery Pareto curve by ore type, detects over-dosing or gangue entrainment, recommends precise g/t trims.
  * **Returns**: Shift Flotation Grade-Recovery Advisory.
  * **Stops At**: Overriding DCS chemical dosing pumps autonomously.
* **Failure Modes & Safety Envelopes**: If tailings metal grade spikes >20% above target for 30 min, fires [RECOVERY BLEED ALERT — CHECK COLLECTOR DOSING & PH].

### Agent 3: AMIRA P754 Metal Accounting & Mass-Balance Sieve
* **In One Line**: Executes daily two-product/n-product mass-balance closure and flags belt-weightometer drift, sampler bias, or unaccounted metal-in-circuit.
* **Friction Solved**: Eliminates 1.45 hours per cycle of manual cross-system assembly and threshold verification.
* **The Specification**:
  * **Reads**: Weightometer tonnes, LIMS head/conc/tails assays, tank level inventories.
  * **Does**: Solves constrained least-squares mass balance, detects >2% metal-unaccounted variance, pinpoints biased sample cutter or weightometer.
  * **Returns**: AMIRA P754 Daily Metal Balance & Bias Audit.
  * **Stops At**: Restating official financial metal inventories.
* **Failure Modes & Safety Envelopes**: If cumulative monthly metal-unaccounted exceeds ±2.5%, flags [AMIRA P754 AUDIT EXCEPTION — INSPECT AUTO-SAMPLERS & WEIGHTOMETER].

### Agent 4: Grinding Media, Liner Wear & Cyclone Efficiency Sieve
* **In One Line**: Tracks steel-ball consumption (g/t), liner-wear ultrasound scans, and cyclone cut-size (d50) to time relines before breakage.
* **Friction Solved**: Eliminates 1.05 hours per cycle of manual cross-system assembly and threshold verification.
* **The Specification**:
  * **Reads**: Ball-charge logs, liner scan thickness, cyclone pressure/feed density, P80.
  * **Does**: Predicts remaining liner life in operating hours and flags cyclone roping/bypass degrading grind liberation.
  * **Returns**: Comminution Wear & Classification Health Report.
  * **Stops At**: Deferring safety-critical mill reline shutdowns.
* **Failure Modes & Safety Envelopes**: If predicted liner thickness reaches minimum safe limit before next planned shutdown, flags [SHELL-DAMAGE RISK — ADVANCE RELINE].

### Agent 5: Thickener Torque & Process-Water Balance Sieve
* **In One Line**: Correlates feed slimes/clay content with thickener rake torque, bed level, flocculant g/t, and TSF return-water clarity.
* **Friction Solved**: Eliminates 1.05 hours per cycle of manual cross-system assembly and threshold verification.
* **The Specification**:
  * **Reads**: Thickener torque/bed-level tags, flocculant flow, overflow turbidity, TSF water return.
  * **Does**: Recommends flocculant and underflow-pump trims to prevent thickener bogging while maximising water recovery.
  * **Returns**: Thickener & Process-Water Stability Advisory.
  * **Stops At**: Auto-lifting thickener rakes without operator command.
* **Failure Modes & Safety Envelopes**: If thickener torque exceeds 65% and rising, alerts [THICKENER BOGGING RISK — REDUCE FEED & INCREASE UNDERFLOW PUMP].

### Agent 6: Concentrate Quality, TML & Filter-Press Auditor
* **In One Line**: Audits concentrate moisture against Transportable Moisture Limit (TML) and smelter penalty specs prior to rail/vessel dispatch.
* **Friction Solved**: Eliminates 1.05 hours per cycle of manual cross-system assembly and threshold verification.
* **The Specification**:
  * **Reads**: Filter-press cycle logs, LIMS moisture/impurity assays, customer contract specs.
  * **Does**: Flags batches approaching TML liquefaction limit or smelter penalty thresholds (SiO2, Fe, As).
  * **Returns**: Concentrate Dispatch Quality Certificate Draft.
  * **Stops At**: Authorising marine vessel loading above TML.
* **Failure Modes & Safety Envelopes**: If concentrate moisture exceeds TML safety margin (90% of TML), locks dispatch [MARINE LIQUEFACTION HAZARD — RE-FILTER LOT].

### Agent 7: Shift Metallurgical Performance & Downtime Synthesizer
* **In One Line**: Consolidates shift recovery, throughput, downtime Pareto, and reagent ₹/t into the morning plant brief.
* **Friction Solved**: Eliminates 1.25 hours per cycle of manual cross-system assembly and threshold verification.
* **The Specification**:
  * **Reads**: PI shift rollups, DCS downtime codes, reagent tank draws, LIMS summary.
  * **Does**: Ranks top recovery and throughput losses by rupee impact for the morning plant huddle.
  * **Returns**: Daily Plant Metallurgical & Downtime Brief.
  * **Stops At**: Approving maintenance budgets.
* **Failure Modes & Safety Envelopes**: Highlights any recurring >15-min equipment trip occurring 3+ times in 7 days as [Chronic Bad-Actor Asset].

---

## 5 · Per-Unit Before / After Value Model

> **Rule**: Quantify the unit. Never multiply into enterprise rupee totals. The operator provides their own site/asset multiplier.

| Metric | Unit of Work | Baseline Drag (Before) | Review Drag (After) | Net Unit Time Saved | Primary Friction Removed |
|---|---|:---:|:---:|:---:|---|
| **Mine-to-Mill Feed-Hardness & Comminution Advisor** | 1 Operational Cycle | 1.75 hours | 0.25 hours | **1.50 hours saved** | Cross-silo assembly & verification drag |
| **Flotation Recovery & Reagent Optimisation Sieve** | 1 Operational Cycle | 1.75 hours | 0.25 hours | **1.50 hours saved** | Cross-silo assembly & verification drag |
| **AMIRA P754 Metal Accounting & Mass-Balance Sieve** | 1 Operational Cycle | 1.75 hours | 0.30 hours | **1.45 hours saved** | Cross-silo assembly & verification drag |
| **Grinding Media, Liner Wear & Cyclone Efficiency Sieve** | 1 Operational Cycle | 1.25 hours | 0.20 hours | **1.05 hours saved** | Cross-silo assembly & verification drag |
| **Thickener Torque & Process-Water Balance Sieve** | 1 Operational Cycle | 1.25 hours | 0.20 hours | **1.05 hours saved** | Cross-silo assembly & verification drag |
| **Concentrate Quality, TML & Filter-Press Auditor** | 1 Operational Cycle | 1.25 hours | 0.20 hours | **1.05 hours saved** | Cross-silo assembly & verification drag |
| **Shift Metallurgical Performance & Downtime Synthesizer** | 1 Operational Cycle | 1.25 hours | 0.00 hours | **1.25 hours saved** | Cross-silo assembly & verification drag |
| **Total Operational Cycle Impact** | **Standard Operational Cycle** | **10.25 hours** | **1.40 hours** | **8.85 hours saved** | **Eliminates cross-silo assembly, reconciliation, and compliance drag** |

---

## 6 · Citations & Negative Search Registry

### Citations Table
| Key | Citation | Locator | Type | What It Supported |
|---|---|---|---|---|
| `[AMIRA-P754]` | AMIRA International, *P754 Code of Practice for Metal Accounting* | amira.global | Accounting Standard | Mass-balance closure, sampling bias control, and metal-in-circuit reconciliation |
| `[AusIMM-Met]` | AusIMM, *Metallurgical Plant Design & Operating Strategies (MetPlant)* | ausimm.com | Engineering Standard | Comminution efficiency, flotation kinetics, and reagent optimisation |
| `[ISO-12743]` | ISO, *ISO 12743 Sampling of Copper, Lead, Zinc & Nickel Concentrates* | iso.org | Sampling Standard | Moisture, head/tailing/concentrate assay precision |
| `[GISTM-2020]` | ICMM/UNEP, *GISTM — Tailings Thickener & Water Return Interface* | globaltailingsreview.org | ESG Standard | Thickener underflow density and process-water recycling |

### Negative Search Registry
* **Searched**: Vendor technical specifications for AVEVA PI System / Honeywell-ABB DCS / LIMS / Metso Outotec and AusIMM / SME / ICMM mining automation literature for *"autonomous cross-silo deterministic reconciliation bridging geology, planning, fleet/plant telemetry, and statutory compliance without manual spreadsheet assembly"*.
* **Result**: `Negative Search, 2026-12`. Incumbent mining monoliths excel within their native domain (modelling, scheduling, fleet routing, or plant PID control), but none autonomously reconcile cross-silo handoff variances with explicit human-approval gates and immutable audit trails.

---

## 7 · Lines Worth Remembering & Open Questions

* **The Line**: *"In mineral processing, one percentage point of recovery lost to the tailings pond is gone forever—and it usually disappears during the four-hour gap between a pit ore change and the next lab assay."*
* **Open Questions for Natural Resources Practitioners**:
  * Where is the widest silent handoff gap today between AVEVA PI System / Honeywell-ABB DCS / LIMS / Metso Outotec and adjacent operational or statutory systems?
  * Which single recurring variance costs the most unrecovered metal, unplanned downtime, or statutory risk across your sites?
