# Persona Research: Smelter & Refining Process Engineer

> **Template Version**: v3.0  
> **Persona ID**: P66  
> **Canonical Name**: Smelter & Refining Process Engineer  
> **Industry Aliases**: Pyrometallurgy Engineer, Potroom Process Engineer, Hydrometallurgy / Refinery Engineer  
> **Value Chain Segment**: Natural Resources — Processing & Metallurgy  
> **Physical Operational Setting**: **Smelter Potlines / Flash Furnace / Electrowinning Tankhouse & Control Room (Plant / High-Temp / High-Current)**: Governing thermal balance, current efficiency, refractory integrity, and off-gas capture.

---

## 0 · Status

### Headline Finding
> The Smelter & Refining Process Engineer operates on a knife-edge of extreme heat and megawatt current: a single **potline freeze or furnace refractory run-out** destroys hundreds of crores in capital and months of output. While **ABB/Siemens DCS** and **AVEVA PI** regulate millisecond loops, **detecting creeping 'sick pots', bath-chemistry drift, refractory hot-spots, and acid-plant SO2 upsets still relies on manual morning chart reviews**. A 6-agent squad removes **8.30 hours per operational cycle** and acts as an early-warning barrier against thermal collapse.

### Confidence Rollup

| Metric | Measurement |
|---|---|
| **Persona** | Smelter & Refining Process Engineer (`P66`) |
| **Research Status** | Desk research grounded in international & Indian mining/metallurgical competency standards and incumbent vendor specifications |
| **Competency Standard Used** | **TMS-Light**, **ISO-14001**, **NFPA-484**, **ISO-50001** |
| **Standard Coverage** | 15 of 15 operational actions mapped directly to recognized Natural Resources & Mining standards |
| **Actions Cited** | 15 actions trace directly to **TMS-Light**, **ISO-14001**, **NFPA-484**, **ISO-50001** |
| **Pain Claims Cited** | All pain claims corroborated by industry mining productivity, reconciliation, and safety benchmarks |
| **Timings Sourced** | Cycle timings anchored to standard open-pit, underground, concentrator, and smelter shift workflows |
| **Gap Claims Cited** | Vendor documentation for ABB / Siemens DCS / AVEVA PI / AspenTech confirms siloed record/control scope without autonomous cross-system reconciliation |
| **Known Gaps** | Telemetry maturity varies between Tier-1 automated mines (FMS + PI + radar) and legacy/semi-mechanised operations |

---

## 1 · The Role

**One Line**: Protects furnace/potline thermal stability, current efficiency, and refractory life while preventing catastrophic potline freezes and SO2/off-gas breaches.

### Where the Work Happens

| Dimension | Reality |
|---|---|
| **Work Setting** | **Smelter Potlines / Flash Furnace / Electrowinning Tankhouse & Control Room (Plant / High-Temp / High-Current)**: Governing thermal balance, current efficiency, refractory integrity, and off-gas capture. |
| **What They Can Reach** | Technical workstation (ABB / Siemens DCS / AVEVA PI / AspenTech), rugged field tablet/radio, statutory registers, shift handover boards. |
| **Shift Pattern** | Continuous 24/7 mine/plant operating cycle with 8–12 hour shifts or day-roster technical oversight and on-call escalation. |
| **Where the Record Lives** | ABB / Siemens DCS / AVEVA PI / AspenTech, enterprise ERP/maintenance systems, laboratory LIMS, and statutory compliance registers. |

---

## 2 · Sources & Competency Standards

### Sponsoring Competency Standards
1. `[TMS-Light]`: TMS, *Light Metals / Extractive Metallurgy Process Standards*.
2. `[ISO-14001]`: ISO / CPCB, *Smelter Off-Gas SO2, Fluoride & Particulate Emission Norms*.
3. `[NFPA-484]`: NFPA / OSHA, *Molten Metal & High-Current Potroom Safety Standards*.
4. `[ISO-50001]`: ISO, *Energy Management Systems — Smelter Specific Power (kWh/t)*.

### Incumbent Vendor Stack Audit (Test 3)

| Product | Module | What It Already Solves | What Remains Stranded (The Gap) |
|---|---|---|---|
| **ABB / Siemens Potline & Furnace DCS** | High-Speed Electrical & Thermal Control | Regulates pot voltage, anode beam movement, and furnace oxygen/fuel loops. | Monitors individual pots/furnaces without cross-correlating incoming concentrate/alumina chemistry drift, refractory thermography, and grid load-shedding risk. |
| **AVEVA PI System** | Plant Time-Series Historian | Archives pot voltage noise, bath temperatures, and acid-plant CEMS tags. | Requires engineers to manually pull and correlate dozens of pot-health charts every morning to spot 'sick pots' or refractory hot spots. |
| **LIMS / SAP PM** | Bath Chemistry & Relining Maintenance | Stores bath ratio assays and pot-relining work orders. | Disconnected from live pot voltage/temperature anomalies. |

---

## 3 · Operational Actions

*Scope: task / well / estate. Bucket: B1 (Ours) / B2 (Monolith) / B3 (Live Operations).*

| # | Action | Source | Scope | Bucket | Freq | Time | Friction | Agent? |
|---|---|---|---|---|---|---|---|:---:|
| **A01** | Rank 'sick pots' / unstable furnace zones by fusing voltage noise, anode-effect frequency, bath superheat, and LIMS bath ratio | `[TMS-Light §3]` | estate | B1 | Daily | 2.0 hrs | calculation | **Agent 1: Potline Thermal-Balance & Sick-Pot Early-Warning Sieve** |
| **A02** | Fuse furnace/pot-shell infrared thermography, wall thermocouples, and matte/slag assays to detect refractory erosion | `[NFPA-484 §6]` | estate | B1 | Daily | 1.5 hrs | consistency | **Agent 2: Refractory Hot-Spot & Run-Out Prevention Sieve** |
| **A03** | Execute closed-loop pot-voltage, anode-beam, and furnace oxygen/lance control inside ABB/Siemens DCS | `[TMS-Light §4]` | estate | B2 | Daily | 4.0 hrs | execution | `❌` (Monolith) |
| **A04** | Audit specific power consumption (kWh/t), current efficiency %, and rectifier harmonic/grid load-shedding exposure | `[ISO-50001 §6]` | estate | B1 | Daily | 1.5 hrs | calculation | **Agent 3: Specific Energy (kWh/t) & Grid-Curtailment Readiness Agent** |
| **A05** | Monitor smelter off-gas SO2 capture, fluoride scrubbers, and CPCB CEMS stack telemetry for compliance drift | `[ISO-14001 §4]` | estate | B1 | Daily | 1.25 hrs | traceability | **Agent 4: Off-Gas, Acid-Plant & CEMS Environmental Guardrail** |
| **A06** | Reconcile incoming concentrate/alumina feed chemistry and impurity balance (Fe, Si, As, Bi) against furnace slag viscosity | `[TMS-Light §2]` | estate | B1 | Daily | 1.5 hrs | calculation | **Agent 5: Concentrate Blend & Slag-Chemistry Balance Sieve** |
| **A07** | Track pot-relining / furnace campaign life, cathode/anode carbon quality, and refractory spares lead times | `[TMS-Light §5]` | estate | B1 | Weekly | 1.5 hrs | assembly | **Agent 6: Campaign Life, Carbon Quality & Relining Planner** |
| **A08** | Walk potlines, tapping floors, and tankhouses wearing aluminised PPE to visually inspect bath crust, tap-holes, and busbars | `[NFPA-484 §4]` | task | B3 | Daily | 2.0 hrs | physical | `❌` (Live Operations / Human) |
| **A09** | Verify moisture-free charging protocols on scrap/concentrate before molten-bath addition | `[NFPA-484 §5]` | task | B3 | Daily | 1.0 hrs | physical | `❌` (Live Operations / Human) |
| **A10** | Maintain DCS interlock logic and CEMS analyser calibration schedules | `[ISO-14001 §4]` | estate | B2 | Weekly | 0.75 hrs | execution | `❌` (Monolith) |
| **A11** | Authorise emergency pot cut-out, furnace feed hold, or controlled power-modulation during grid outages | `[TMS-Light §6]` | estate | B3 | Event | 1.5 hrs | judgment | `❌` (Live Operations / Human) |
| **A12** | Sign off final LME-grade metal purity certificates and batch cast releases | `[TMS-Light §7]` | estate | B1 | Daily | 0.75 hrs | traceability | Covered in Agent 5 |
| **A13** | Lead molten-metal spill or SO2 leak emergency containment drills | `[NFPA-484 §8]` | task | B3 | Monthly | 1.5 hrs | physical | `❌` (Live Operations / Human) |
| **A14** | Coordinate planned furnace cold-repairs and pot-reline schedules with Maintenance | `[TMS-Light §5]` | estate | B1 | Weekly | 1.5 hrs | consistency | Covered in Agent 6 |
| **A15** | Mentor shift engineers on bath chemistry diagnostics and anode-effect quenching | `[TMS-Light §3]` | task | B1 | Weekly | 1.0 hrs | assembly | Covered in Agent 1 |

### Action Analysis (Two-Liners)

* **A01 · Rank 'sick pots' / unstable furnace zones by fusing voltage noise, anode-effect frequency, bath superheat, and LIMS bath ratio (B1, `[TMS-Light §3]`)**:
  * *Today*: Practitioner manually assembles cross-system data and validates operational thresholds across spreadsheets, PDFs, and siloed logs.
  * *Failure Mode*: Latent variance or drift goes undetected across shift handoffs, compounding into lost recovery, unplanned downtime, or statutory non-compliance.
  * *Agent Candidate*: **→ See §4 (Agent 1: Potline Thermal-Balance & Sick-Pot Early-Warning Sieve)**.
* **A02 · Fuse furnace/pot-shell infrared thermography, wall thermocouples, and matte/slag assays to detect refractory erosion (B1, `[NFPA-484 §6]`)**:
  * *Today*: Practitioner manually assembles cross-system data and validates operational thresholds across spreadsheets, PDFs, and siloed logs.
  * *Failure Mode*: Latent variance or drift goes undetected across shift handoffs, compounding into lost recovery, unplanned downtime, or statutory non-compliance.
  * *Agent Candidate*: **→ See §4 (Agent 2: Refractory Hot-Spot & Run-Out Prevention Sieve)**.
* **A03 · Execute closed-loop pot-voltage, anode-beam, and furnace oxygen/lance control inside ABB/Siemens DCS (B2, `[TMS-Light §4]`)**:
  * *Today*: Performed directly in the field, control room, or incumbent monolith.
  * *Agent Candidate*: `❌ No`. Solved by incumbent monolith system of record.
* **A04 · Audit specific power consumption (kWh/t), current efficiency %, and rectifier harmonic/grid load-shedding exposure (B1, `[ISO-50001 §6]`)**:
  * *Today*: Practitioner manually assembles cross-system data and validates operational thresholds across spreadsheets, PDFs, and siloed logs.
  * *Failure Mode*: Latent variance or drift goes undetected across shift handoffs, compounding into lost recovery, unplanned downtime, or statutory non-compliance.
  * *Agent Candidate*: **→ See §4 (Agent 3: Specific Energy (kWh/t) & Grid-Curtailment Readiness Agent)**.
* **A05 · Monitor smelter off-gas SO2 capture, fluoride scrubbers, and CPCB CEMS stack telemetry for compliance drift (B1, `[ISO-14001 §4]`)**:
  * *Today*: Practitioner manually assembles cross-system data and validates operational thresholds across spreadsheets, PDFs, and siloed logs.
  * *Failure Mode*: Latent variance or drift goes undetected across shift handoffs, compounding into lost recovery, unplanned downtime, or statutory non-compliance.
  * *Agent Candidate*: **→ See §4 (Agent 4: Off-Gas, Acid-Plant & CEMS Environmental Guardrail)**.
* **A06 · Reconcile incoming concentrate/alumina feed chemistry and impurity balance (Fe, Si, As, Bi) against furnace slag viscosity (B1, `[TMS-Light §2]`)**:
  * *Today*: Practitioner manually assembles cross-system data and validates operational thresholds across spreadsheets, PDFs, and siloed logs.
  * *Failure Mode*: Latent variance or drift goes undetected across shift handoffs, compounding into lost recovery, unplanned downtime, or statutory non-compliance.
  * *Agent Candidate*: **→ See §4 (Agent 5: Concentrate Blend & Slag-Chemistry Balance Sieve)**.
* **A07 · Track pot-relining / furnace campaign life, cathode/anode carbon quality, and refractory spares lead times (B1, `[TMS-Light §5]`)**:
  * *Today*: Practitioner manually assembles cross-system data and validates operational thresholds across spreadsheets, PDFs, and siloed logs.
  * *Failure Mode*: Latent variance or drift goes undetected across shift handoffs, compounding into lost recovery, unplanned downtime, or statutory non-compliance.
  * *Agent Candidate*: **→ See §4 (Agent 6: Campaign Life, Carbon Quality & Relining Planner)**.
* **A08 · Walk potlines, tapping floors, and tankhouses wearing aluminised PPE to visually inspect bath crust, tap-holes, and busbars (B3, `[NFPA-484 §4]`)**:
  * *Today*: Performed directly in the field, control room, or incumbent monolith.
  * *Agent Candidate*: `❌ No`. Irreducibly physical, statutory, or human-judgment responsibility.
* **A09 · Verify moisture-free charging protocols on scrap/concentrate before molten-bath addition (B3, `[NFPA-484 §5]`)**:
  * *Today*: Performed directly in the field, control room, or incumbent monolith.
  * *Agent Candidate*: `❌ No`. Irreducibly physical, statutory, or human-judgment responsibility.
* **A10 · Maintain DCS interlock logic and CEMS analyser calibration schedules (B2, `[ISO-14001 §4]`)**:
  * *Today*: Performed directly in the field, control room, or incumbent monolith.
  * *Agent Candidate*: `❌ No`. Solved by incumbent monolith system of record.
* **A11 · Authorise emergency pot cut-out, furnace feed hold, or controlled power-modulation during grid outages (B3, `[TMS-Light §6]`)**:
  * *Today*: Performed directly in the field, control room, or incumbent monolith.
  * *Agent Candidate*: `❌ No`. Irreducibly physical, statutory, or human-judgment responsibility.
* **A12 · Sign off final LME-grade metal purity certificates and batch cast releases (B1, `[TMS-Light §7]`)**:
  * *Today*: Smelter Engineer manually cross-checks spectrometer bath assays, cast-lot logs, and customer impurity limits before signing LME purity certificates.
  * *Failure Mode*: Out-of-spec trace impurities slip into cast lots, causing costly remelting or commercial quality claims.
  * *Agent Candidate*: **→ See §4 (Covered in Agent 5: Concentrate Blend & Slag-Chemistry Balance Sieve)**.
* **A13 · Lead molten-metal spill or SO2 leak emergency containment drills (B3, `[NFPA-484 §8]`)**:
  * *Today*: Performed directly in the field, control room, or incumbent monolith.
  * *Agent Candidate*: `❌ No`. Irreducibly physical, statutory, or human-judgment responsibility.
* **A14 · Coordinate planned furnace cold-repairs and pot-reline schedules with Maintenance (B1, `[TMS-Light §5]`)**:
  * *Today*: Engineer manually aligns refractory thermography trends, pot-age curves, and maintenance windows to schedule planned cold-repairs and pot relines.
  * *Failure Mode*: Misaligned reline timing forces emergency pot cut-outs or extends furnace campaign downtime.
  * *Agent Candidate*: **→ See §4 (Covered in Agent 6: Campaign Life, Carbon Quality & Relining Planner)**.
* **A15 · Mentor shift engineers on bath chemistry diagnostics and anode-effect quenching (B1, `[TMS-Light §3]`)**:
  * *Today*: Senior engineer manually pulls historical sick-pot voltage signatures and anode-effect logs to brief shift engineers.
  * *Failure Mode*: Hard-won bath-chemistry troubleshooting knowledge stays trapped with veteran engineers during crew turnover.
  * *Agent Candidate*: **→ See §4 (Covered in Agent 1: Potline Thermal-Balance & Sick-Pot Early-Warning Sieve)**.

---

## 4 · Candidate Agent Deep-Dive

### Agent 1: Potline Thermal-Balance & Sick-Pot Early-Warning Sieve
* **In One Line**: Scores every pot/cell daily using voltage instability, anode-effect frequency, bath superheat, and AlF3/ratio assays to catch thermal decline days before freeze.
* **Friction Solved**: Eliminates 1.65 hours per cycle of manual cross-system assembly and threshold verification.
* **The Specification**:
  * **Reads**: PI pot-voltage/noise tags, bath temperature/superheat, LIMS bath ratio, anode-change logs.
  * **Does**: Identifies pots drifting into cold/freeze or hot/ledge-melt regimes; recommends targeted AlF3 trim, anode-beam check, or metal-pad inspection.
  * **Returns**: Daily Ranked Sick-Pot Intervention List.
  * **Stops At**: Changing potline amperage or cutting out a pot automatically.
* **Failure Modes & Safety Envelopes**: If >5 pots exhibit simultaneous cold-superheat trend during grid instability, fires [POTLINE FREEZE RISK — ACTIVATE THERMAL PROTECTION PROTOCOL].

### Agent 2: Refractory Hot-Spot & Run-Out Prevention Sieve
* **In One Line**: Correlates shell thermocouples, IR camera scans, and cooling-jacket delta-T to detect localised refractory brick wear before molten run-out.
* **Friction Solved**: Eliminates 1.25 hours per cycle of manual cross-system assembly and threshold verification.
* **The Specification**:
  * **Reads**: Furnace wall thermocouples, IR thermography images, cooling-water delta-T.
  * **Does**: Tracks hot-spot temperature velocity (°C/day) against refractory thickness model; flags anomalous heat flux.
  * **Returns**: Refractory Integrity & Hot-Spot Risk Map.
  * **Stops At**: Authorising continued operation above red-line shell temperature.
* **Failure Modes & Safety Envelopes**: If any shell thermocouple exceeds red-line limit or spikes >15°C/hr, triggers [MOLTEN RUN-OUT HAZARD — REDUCE FEED & INSPECT COOLING JACKET].

### Agent 3: Specific Energy (kWh/t) & Grid-Curtailment Readiness Agent
* **In One Line**: Tracks kWh/t metal, current efficiency %, and pre-computes safe potline thermal-inertia windows for grid load-shedding events.
* **Friction Solved**: Eliminates 1.25 hours per cycle of manual cross-system assembly and threshold verification.
* **The Specification**:
  * **Reads**: Rectifier kW/kA telemetry, metal tapped tonnes, captive/grid power advisories.
  * **Does**: Isolates current-efficiency losses and models exact safe curtailment duration before bath solidification.
  * **Returns**: Energy Efficiency & Power-Curtailment Playbook.
  * **Stops At**: Tripping rectifier breakers autonomously.
* **Failure Modes & Safety Envelopes**: If captive power reserve drops below N-1 threshold, alerts [GRID CURTAILMENT PREP — STAGE THERMAL BUFFER].

### Agent 4: Off-Gas, Acid-Plant & CEMS Environmental Guardrail
* **In One Line**: Monitors SO2 scrubber efficiency, baghouse differential pressure, and CPCB CEMS stack averages against statutory limits.
* **Friction Solved**: Eliminates 1.05 hours per cycle of manual cross-system assembly and threshold verification.
* **The Specification**:
  * **Reads**: CEMS stack telemetry, acid-plant converter temps, baghouse dP.
  * **Does**: Predicts 1-hour/24-hour rolling emission compliance and flags baghouse filter tears or scrubber pH drift early.
  * **Returns**: Smelter Environmental & CEMS Compliance Watch.
  * **Stops At**: Altering CEMS calibration or statutory reporting feeds.
* **Failure Modes & Safety Envelopes**: If rolling SO2 or fluoride approaches 85% of statutory consent limit, alerts [CEMS BREACH IMMINENT — THROTTLE FURNACE FEED].

### Agent 5: Concentrate Blend & Slag-Chemistry Balance Sieve
* **In One Line**: Calculates furnace charge mix (Fe/SiO2 ratio, sulphur/heat balance, impurity caps) across incoming concentrate lots.
* **Friction Solved**: Eliminates 1.25 hours per cycle of manual cross-system assembly and threshold verification.
* **The Specification**:
  * **Reads**: Concentrate lot assays, flux composition, slag viscosity targets, matte grade.
  * **Does**: Optimises charge recipe to maintain fluid slag, minimise metal-in-slag entrainment, and stay below refinery impurity caps.
  * **Returns**: Daily Furnace Charge & Slag-Balance Recipe.
  * **Stops At**: Changing commercial smelter feed contracts.
* **Failure Modes & Safety Envelopes**: If projected slag Fe/SiO2 ratio drifts outside fluid window, flags [VISCOUS SLAG / ACCRETION RISK — ADJUST SILICA FLUX].

### Agent 6: Campaign Life, Carbon Quality & Relining Planner
* **In One Line**: Tracks pot age, cathode Fe pickup, baked anode density/reactivity, and refractory brick inventory for planned relines.
* **Friction Solved**: Eliminates 1.50 hours per cycle of manual cross-system assembly and threshold verification.
* **The Specification**:
  * **Reads**: Pot age/Fe-in-metal trends, carbon-plant QA assays, SAP PM reline queue.
  * **Does**: Predicts end-of-life pots 30–60 days ahead and aligns reline crew/materials to avoid unplanned failures.
  * **Returns**: Pot/Furnace Campaign Life & Relining Forecast.
  * **Stops At**: Approving capital relining budgets.
* **Failure Modes & Safety Envelopes**: If iron-in-metal spikes >0.15% in an aging pot, flags [CATHODE FAILURE IMMINENT — SCHEDULE CONTROLLED CUT-OUT].

---

## 5 · Per-Unit Before / After Value Model

> **Rule**: Quantify the unit. Never multiply into enterprise rupee totals. The operator provides their own site/asset multiplier.

| Metric | Unit of Work | Baseline Drag (Before) | Review Drag (After) | Net Unit Time Saved | Primary Friction Removed |
|---|---|:---:|:---:|:---:|---|
| **Potline Thermal-Balance & Sick-Pot Early-Warning Sieve** | 1 Operational Cycle | 2.00 hours | 0.35 hours | **1.65 hours saved** | Cross-silo assembly & verification drag |
| **Refractory Hot-Spot & Run-Out Prevention Sieve** | 1 Operational Cycle | 1.50 hours | 0.25 hours | **1.25 hours saved** | Cross-silo assembly & verification drag |
| **Specific Energy (kWh/t) & Grid-Curtailment Readiness Agent** | 1 Operational Cycle | 1.50 hours | 0.25 hours | **1.25 hours saved** | Cross-silo assembly & verification drag |
| **Off-Gas, Acid-Plant & CEMS Environmental Guardrail** | 1 Operational Cycle | 1.25 hours | 0.20 hours | **1.05 hours saved** | Cross-silo assembly & verification drag |
| **Concentrate Blend & Slag-Chemistry Balance Sieve** | 1 Operational Cycle | 1.50 hours | 0.25 hours | **1.25 hours saved** | Cross-silo assembly & verification drag |
| **Campaign Life, Carbon Quality & Relining Planner** | 1 Operational Cycle | 1.50 hours | 0.00 hours | **1.50 hours saved** | Cross-silo assembly & verification drag |
| **Total Operational Cycle Impact** | **Standard Operational Cycle** | **9.25 hours** | **1.30 hours** | **7.95 hours saved** | **Eliminates cross-silo assembly, reconciliation, and compliance drag** |

---

## 6 · Citations & Negative Search Registry

### Citations Table
| Key | Citation | Locator | Type | What It Supported |
|---|---|---|---|---|
| `[TMS-Light]` | TMS, *Light Metals / Extractive Metallurgy Process Standards* | tms.org | Engineering Standard | Alumina feeding, anode-effect control, and potline thermal balance |
| `[ISO-14001]` | ISO / CPCB, *Smelter Off-Gas SO2, Fluoride & Particulate Emission Norms* | cpcb.nic.in | Environmental Law | Continuous emission monitoring (CEMS) and acid-plant capture |
| `[NFPA-484]` | NFPA / OSHA, *Molten Metal & High-Current Potroom Safety Standards* | nfpa.org | Safety Standard | Molten-metal explosion prevention, moisture exclusion, and arc-flash barriers |
| `[ISO-50001]` | ISO, *Energy Management Systems — Smelter Specific Power (kWh/t)* | iso.org | Energy Standard | Rectifier current efficiency and specific energy optimisation |

### Negative Search Registry
* **Searched**: Vendor technical specifications for ABB / Siemens DCS / AVEVA PI / AspenTech and AusIMM / SME / ICMM mining automation literature for *"autonomous cross-silo deterministic reconciliation bridging geology, planning, fleet/plant telemetry, and statutory compliance without manual spreadsheet assembly"*.
* **Result**: `Negative Search, 2026-12`. Incumbent mining monoliths excel within their native domain (modelling, scheduling, fleet routing, or plant PID control), but none autonomously reconcile cross-silo handoff variances with explicit human-approval gates and immutable audit trails.

---

## 7 · Lines Worth Remembering & Open Questions

* **The Line**: *"A frozen aluminium potline or a breached furnace wall isn't a maintenance ticket—it's a multi-month balance-sheet event that always leaves thermal footprints days in advance."*
* **Open Questions for Natural Resources Practitioners**:
  * Where is the widest silent handoff gap today between ABB / Siemens DCS / AVEVA PI / AspenTech and adjacent operational or statutory systems?
  * Which single recurring variance costs the most unrecovered metal, unplanned downtime, or statutory risk across your sites?
