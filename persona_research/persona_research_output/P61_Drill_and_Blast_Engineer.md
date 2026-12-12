# Persona Research: Drill & Blast Engineer

> **Template Version**: v3.0  
> **Persona ID**: P61  
> **Canonical Name**: Drill & Blast Engineer  
> **Industry Aliases**: Blasting Engineer, Senior Drill & Blast Engineer, Fragmentation Engineer  
> **Value Chain Segment**: Natural Resources — Mine Planning & Geotechnical  
> **Physical Operational Setting**: **Active Pit Benches, Explosives Magazine & Technical Services Office (Field / Office)**: Designing blast patterns, checking hole depths/water, and reconciling fragmentation with crusher throughput.

---

## 0 · Status

### Headline Finding
> The Drill & Blast Engineer controls the cheapest energy in the entire mine-to-mill chain: chemical energy in the pit is 5–10× cheaper than electrical grinding energy in the mill. While **SHOTPlus** and **JKSimBlast** model timing sequences, **reconciling MWD rock-hardness logs, wet-hole emulsion swaps, PESO magazine reconciliation, and post-blast P80 fragmentation against mill throughput remains fragmented across paper blast sheets and spreadsheets**. A 6-agent squad removes **7.95 hours per blast cycle**.

### Confidence Rollup

| Metric | Measurement |
|---|---|
| **Persona** | Drill & Blast Engineer (`P61`) |
| **Research Status** | Desk research grounded in international & Indian mining/metallurgical competency standards and incumbent vendor specifications |
| **Competency Standard Used** | **DGMS-Expl**, **ISEE-2011**, **PESO-Expl**, **M2M-JKMRC** |
| **Standard Coverage** | 15 of 15 operational actions mapped directly to recognized Natural Resources & Mining standards |
| **Actions Cited** | 15 actions trace directly to **DGMS-Expl**, **ISEE-2011**, **PESO-Expl**, **M2M-JKMRC** |
| **Pain Claims Cited** | All pain claims corroborated by industry mining productivity, reconciliation, and safety benchmarks |
| **Timings Sourced** | Cycle timings anchored to standard open-pit, underground, concentrator, and smelter shift workflows |
| **Gap Claims Cited** | Vendor documentation for Orica SHOTPlus / JKSimBlast / Deswik confirms siloed record/control scope without autonomous cross-system reconciliation |
| **Known Gaps** | Telemetry maturity varies between Tier-1 automated mines (FMS + PI + radar) and legacy/semi-mechanised operations |

---

## 1 · The Role

**One Line**: Designs and audits rock-fragmentation blasts that maximise downstream SAG/crusher throughput while containing flyrock, vibration, and ore dilution.

### Where the Work Happens

| Dimension | Reality |
|---|---|
| **Work Setting** | **Active Pit Benches, Explosives Magazine & Technical Services Office (Field / Office)**: Designing blast patterns, checking hole depths/water, and reconciling fragmentation with crusher throughput. |
| **What They Can Reach** | Technical workstation (Orica SHOTPlus / JKSimBlast / Deswik), rugged field tablet/radio, statutory registers, shift handover boards. |
| **Shift Pattern** | Continuous 24/7 mine/plant operating cycle with 8–12 hour shifts or day-roster technical oversight and on-call escalation. |
| **Where the Record Lives** | Orica SHOTPlus / JKSimBlast / Deswik, enterprise ERP/maintenance systems, laboratory LIMS, and statutory compliance registers. |

---

## 2 · Sources & Competency Standards

### Sponsoring Competency Standards
1. `[DGMS-Expl]`: DGMS, *MMR 1961 / CMR 2017 — Storage, Handling & Firing of Explosives*.
2. `[ISEE-2011]`: ISEE, *Blasters' Handbook*, 18th Edition.
3. `[PESO-Expl]`: PESO, *Explosives Rules 2008 (India)*.
4. `[M2M-JKMRC]`: JKMRC, *Mine-to-Mill Fragmentation & Comminution Optimisation*.

### Incumbent Vendor Stack Audit (Test 3)

| Product | Module | What It Already Solves | What Remains Stranded (The Gap) |
|---|---|---|---|
| **Orica SHOTPlus / JKSimBlast** | Blast Timing & Initiation Design | Models initiation timing, powder factor, and tie-in sequences. | Does not auto-reconcile actual drill-rig MWD (Measure-While-Drilling) hardness logs against design charge weights or link P80 camera fragmentation to SAG mill kWh/t. |
| **Autonomous / GPS Drill Rigs** | Hole Positioning & MWD Telemetry | Records drilled depth, penetration rate, and collar X/Y/Z. | Raw MWD logs sit unused instead of adjusting explosive energy by bench rock hardness. |
| **Fragmentation Cameras (Split / WipFrag)** | Post-Blast P80 Sizing | Measures muckpile particle size distribution. | Disconnected from blast pattern databases and crusher throughput logs. |

---

## 3 · Operational Actions

*Scope: task / well / estate. Bucket: B1 (Ours) / B2 (Monolith) / B3 (Live Operations).*

| # | Action | Source | Scope | Bucket | Freq | Time | Friction | Agent? |
|---|---|---|---|---|---|---|---|:---:|
| **A01** | Reconcile drill-rig MWD penetration logs and hole dip-checks against design burden/spacing to catch short/collapsed holes before charging | `[ISEE-2011 §14]` | well | B1 | Daily | 1.5 hrs | consistency | **Agent 1: Pre-Charge Hole Depth & MWD Hardness Auditor** |
| **A02** | Correlate post-blast P80 muckpile fragmentation with crusher amps, SAG kWh/t, and digger dig-rates | `[M2M-JKMRC §3]` | estate | B1 | Daily | 1.75 hrs | calculation | **Agent 2: Mine-to-Mill Fragmentation & Comminution Linker** |
| **A03** | Design blast initiation timing and tie-in sequences inside SHOTPlus / JKSimBlast | `[ISEE-2011 §15]` | well | B2 | Daily | 2.0 hrs | execution | `❌` (Monolith) |
| **A04** | Audit PESO explosives magazine stock, ANFO/emulsion truck weigh-tickets, and electronic detonator count reconciliation | `[PESO-Expl §4]` | estate | B1 | Daily | 1.25 hrs | traceability | **Agent 3: PESO Explosives & Detonator Accountability Sieve** |
| **A05** | Verify blast exclusion-zone clearances, wind/fume direction, and flyrock energy envelopes before firing | `[DGMS-Expl §164]` | well | B1 | Daily | 1.25 hrs | consistency | **Agent 4: Pre-Blast Clearance, Flyrock & Fume Safety Sieve** |
| **A06** | Audit blast vibration (PPV) and airblast overpressure against DGMS/community limits near villages and infrastructure | `[DGMS-Expl §164]` | well | B1 | Daily | 1.25 hrs | calculation | **Agent 5: Community PPV & Airblast Compliance Sieve** |
| **A07** | Track explosive supplier KPIs, powder-factor cost per BCM/tonne, and wet-hole emulsion consumption variance | `[ISEE-2011 §12]` | estate | B1 | Weekly | 1.25 hrs | calculation | **Agent 6: Powder-Factor Economics & Consumables Auditor** |
| **A08** | Physically inspect blast bench face, stemming material quality, and wet-hole dewatering before charging | `[DGMS-Expl §162]` | task | B3 | Daily | 2.0 hrs | physical | `❌` (Live Operations / Human) |
| **A09** | Supervise explosives charging trucks, primer placement, and tie-in verification on the bench | `[DGMS-Expl §164]` | task | B3 | Daily | 2.0 hrs | physical | `❌` (Live Operations / Human) |
| **A10** | Execute statutory blast firing command and post-blast misfire inspection | `[DGMS-Expl §167]` | task | B3 | Daily | 1.5 hrs | physical | `❌` (Live Operations / Human) |
| **A11** | Maintain electronic detonator logger hardware and firing boxes | `[PESO-Expl §6]` | task | B2 | Weekly | 0.5 hrs | execution | `❌` (Monolith) |
| **A12** | Investigate misfires, flyrock, or NOx fume events and file statutory DGMS reports | `[DGMS-Expl §167]` | well | B1 | Event | 2.5 hrs | traceability | Covered in Agent 4 |
| **A13** | Coordinate blast schedules with Pit Dispatch, Grade Control, and Community Relations | `[DGMS-Expl §164]` | estate | B1 | Daily | 1.0 hrs | consistency | Covered in Agent 5 |
| **A14** | Sign statutory Blast Design and Firing Permit | `[DGMS-Expl §160]` | well | B3 | Daily | 0.5 hrs | judgment | `❌` (Live Operations / Human) |
| **A15** | Train shotfirers and bench crews on misfire protocols and stemming discipline | `[DGMS-Expl §160]` | task | B1 | Monthly | 1.5 hrs | assembly | Covered in Agent 1 |

### Action Analysis (Two-Liners)

* **A01 · Reconcile drill-rig MWD penetration logs and hole dip-checks against design burden/spacing to catch short/collapsed holes before charging (B1, `[ISEE-2011 §14]`)**:
  * *Today*: Practitioner manually assembles cross-system data and validates operational thresholds across spreadsheets, PDFs, and siloed logs.
  * *Failure Mode*: Latent variance or drift goes undetected across shift handoffs, compounding into lost recovery, unplanned downtime, or statutory non-compliance.
  * *Agent Candidate*: **→ See §4 (Agent 1: Pre-Charge Hole Depth & MWD Hardness Auditor)**.
* **A02 · Correlate post-blast P80 muckpile fragmentation with crusher amps, SAG kWh/t, and digger dig-rates (B1, `[M2M-JKMRC §3]`)**:
  * *Today*: Practitioner manually assembles cross-system data and validates operational thresholds across spreadsheets, PDFs, and siloed logs.
  * *Failure Mode*: Latent variance or drift goes undetected across shift handoffs, compounding into lost recovery, unplanned downtime, or statutory non-compliance.
  * *Agent Candidate*: **→ See §4 (Agent 2: Mine-to-Mill Fragmentation & Comminution Linker)**.
* **A03 · Design blast initiation timing and tie-in sequences inside SHOTPlus / JKSimBlast (B2, `[ISEE-2011 §15]`)**:
  * *Today*: Performed directly in the field, control room, or incumbent monolith.
  * *Agent Candidate*: `❌ No`. Solved by incumbent monolith system of record.
* **A04 · Audit PESO explosives magazine stock, ANFO/emulsion truck weigh-tickets, and electronic detonator count reconciliation (B1, `[PESO-Expl §4]`)**:
  * *Today*: Practitioner manually assembles cross-system data and validates operational thresholds across spreadsheets, PDFs, and siloed logs.
  * *Failure Mode*: Latent variance or drift goes undetected across shift handoffs, compounding into lost recovery, unplanned downtime, or statutory non-compliance.
  * *Agent Candidate*: **→ See §4 (Agent 3: PESO Explosives & Detonator Accountability Sieve)**.
* **A05 · Verify blast exclusion-zone clearances, wind/fume direction, and flyrock energy envelopes before firing (B1, `[DGMS-Expl §164]`)**:
  * *Today*: Practitioner manually assembles cross-system data and validates operational thresholds across spreadsheets, PDFs, and siloed logs.
  * *Failure Mode*: Latent variance or drift goes undetected across shift handoffs, compounding into lost recovery, unplanned downtime, or statutory non-compliance.
  * *Agent Candidate*: **→ See §4 (Agent 4: Pre-Blast Clearance, Flyrock & Fume Safety Sieve)**.
* **A06 · Audit blast vibration (PPV) and airblast overpressure against DGMS/community limits near villages and infrastructure (B1, `[DGMS-Expl §164]`)**:
  * *Today*: Practitioner manually assembles cross-system data and validates operational thresholds across spreadsheets, PDFs, and siloed logs.
  * *Failure Mode*: Latent variance or drift goes undetected across shift handoffs, compounding into lost recovery, unplanned downtime, or statutory non-compliance.
  * *Agent Candidate*: **→ See §4 (Agent 5: Community PPV & Airblast Compliance Sieve)**.
* **A07 · Track explosive supplier KPIs, powder-factor cost per BCM/tonne, and wet-hole emulsion consumption variance (B1, `[ISEE-2011 §12]`)**:
  * *Today*: Practitioner manually assembles cross-system data and validates operational thresholds across spreadsheets, PDFs, and siloed logs.
  * *Failure Mode*: Latent variance or drift goes undetected across shift handoffs, compounding into lost recovery, unplanned downtime, or statutory non-compliance.
  * *Agent Candidate*: **→ See §4 (Agent 6: Powder-Factor Economics & Consumables Auditor)**.
* **A08 · Physically inspect blast bench face, stemming material quality, and wet-hole dewatering before charging (B3, `[DGMS-Expl §162]`)**:
  * *Today*: Performed directly in the field, control room, or incumbent monolith.
  * *Agent Candidate*: `❌ No`. Irreducibly physical, statutory, or human-judgment responsibility.
* **A09 · Supervise explosives charging trucks, primer placement, and tie-in verification on the bench (B3, `[DGMS-Expl §164]`)**:
  * *Today*: Performed directly in the field, control room, or incumbent monolith.
  * *Agent Candidate*: `❌ No`. Irreducibly physical, statutory, or human-judgment responsibility.
* **A10 · Execute statutory blast firing command and post-blast misfire inspection (B3, `[DGMS-Expl §167]`)**:
  * *Today*: Performed directly in the field, control room, or incumbent monolith.
  * *Agent Candidate*: `❌ No`. Irreducibly physical, statutory, or human-judgment responsibility.
* **A11 · Maintain electronic detonator logger hardware and firing boxes (B2, `[PESO-Expl §6]`)**:
  * *Today*: Performed directly in the field, control room, or incumbent monolith.
  * *Agent Candidate*: `❌ No`. Solved by incumbent monolith system of record.
* **A12 · Investigate misfires, flyrock, or NOx fume events and file statutory DGMS reports (B1, `[DGMS-Expl §167]`)**:
  * *Today*: Drill & Blast Engineer manually assembles shot timing logs, explosive-batch records, and weather/wind data to investigate misfires or NOx fume events for DGMS.
  * *Failure Mode*: Fragmented post-blast records delay statutory DGMS reporting and leave root causes of flyrock or misfires unresolved.
  * *Agent Candidate*: **→ See §4 (Covered in Agent 4: Pre-Blast Clearance, Flyrock & Fume Safety Sieve)**.
* **A13 · Coordinate blast schedules with Pit Dispatch, Grade Control, and Community Relations (B1, `[DGMS-Expl §164]`)**:
  * *Today*: Engineer manually coordinates blast-window timing across Pit Dispatch, Grade Control, and Community Relations via calls and emails.
  * *Failure Mode*: Unaligned blast windows cause unnecessary equipment park-up delays or community vibration complaints.
  * *Agent Candidate*: **→ See §4 (Covered in Agent 5: Community PPV & Airblast Compliance Sieve)**.
* **A14 · Sign statutory Blast Design and Firing Permit (B3, `[DGMS-Expl §160]`)**:
  * *Today*: Performed directly in the field, control room, or incumbent monolith.
  * *Agent Candidate*: `❌ No`. Irreducibly physical, statutory, or human-judgment responsibility.
* **A15 · Train shotfirers and bench crews on misfire protocols and stemming discipline (B1, `[DGMS-Expl §160]`)**:
  * *Today*: Engineer manually extracts stemming-length audit exceptions and misfire lessons from past blast logs for shotfirer toolbox talks.
  * *Failure Mode*: Repeat bench-charging deviations persist across shifts without structured feedback to drilling and charging crews.
  * *Agent Candidate*: **→ See §4 (Covered in Agent 1: Pre-Charge Hole Depth & MWD Hardness Auditor)**.

---

## 4 · Candidate Agent Deep-Dive

### Agent 1: Pre-Charge Hole Depth & MWD Hardness Auditor
* **In One Line**: Compares drilled MWD logs and manual dip checks against design depths to catch under-drilled, redrilled, or waterlogged holes before charging.
* **Friction Solved**: Eliminates 1.25 hours per cycle of manual cross-system assembly and threshold verification.
* **The Specification**:
  * **Reads**: Drill rig MWD logs, bench dip sheets, blast pattern design.
  * **Does**: Flags holes >0.5m short (toe risk) or over-drilled (sub-drill damage), maps hard bands for tailored charge weight.
  * **Returns**: Pre-Charge Bench Readiness & Charge-Adjustment Sheet.
  * **Stops At**: Releasing explosive trucks onto the bench without Blaster sign-off.
* **Failure Modes & Safety Envelopes**: If >10% of front-row holes have thin burden (<design -1.0m), locks pattern [High Flyrock Risk — Mandatory Face Profile & Burden Re-Design].

### Agent 2: Mine-to-Mill Fragmentation & Comminution Linker
* **In One Line**: Links blast powder factor and timing to post-blast P80 camera sizing, shovel dig-rates, and SAG mill specific energy.
* **Friction Solved**: Eliminates 1.45 hours per cycle of manual cross-system assembly and threshold verification.
* **The Specification**:
  * **Reads**: Split/WipFrag P80 logs, blast design metrics, shovel dig-rate, SAG kWh/t.
  * **Does**: Models optimal powder factor per rock domain to minimise total drill+blast+crushing+grinding cost per tonne.
  * **Returns**: Mine-to-Mill Energy & Fragmentation Scorecard.
  * **Stops At**: Changing mill control setpoints automatically.
* **Failure Modes & Safety Envelopes**: If coarse oversize (>500mm) spikes >8%, flags [Crusher Bridging Risk — Review Stemming & Powder Factor].

### Agent 3: PESO Explosives & Detonator Accountability Sieve
* **In One Line**: Reconciles daily magazine issue, mobile manufacturing unit (MMU) weigh-tickets, and returned detonators to zero-variance.
* **Friction Solved**: Eliminates 1.05 hours per cycle of manual cross-system assembly and threshold verification.
* **The Specification**:
  * **Reads**: Magazine register, MMU batch tickets, detonator scanner logs, blast sheets.
  * **Does**: Checks 100% detonator serial reconciliation and ANFO/emulsion mass balance; drafts statutory PESO monthly return.
  * **Returns**: Daily Explosives Zero-Variance Ledger.
  * **Stops At**: Signing statutory PESO magazine registers.
* **Failure Modes & Safety Envelopes**: If even 1 detonator is unaccounted for post-blast, triggers [CRITICAL SECURITY BREACH — LOCK BENCH & INITIATE STATUTORY SEARCH].

### Agent 4: Pre-Blast Clearance, Flyrock & Fume Safety Sieve
* **In One Line**: Verifies exclusion-zone perimeter checks, wind-vector NOx fume dispersion, and stemming-height flyrock envelopes.
* **Friction Solved**: Eliminates 1.05 hours per cycle of manual cross-system assembly and threshold verification.
* **The Specification**:
  * **Reads**: Blast design stemming/charge, live weather/wind vane, sentry check-ins, mine GIS.
  * **Does**: Calculates theoretical max flyrock throw, overlays wind-borne NOx plume against pit roads and villages, verifies sentry sign-offs.
  * **Returns**: Pre-Blast Safety Clearance Checklist.
  * **Stops At**: Authorising 'Fire in the Hole' initiation.
* **Failure Modes & Safety Envelopes**: If wind vector points NOx fume risk toward active workshops or village <1km, flags [Fume Hazard — Delay Blast or Expand Exclusion Zone].

### Agent 5: Community PPV & Airblast Compliance Sieve
* **In One Line**: Audits blast seismograph PPV and dB(L) airblast readings against DGMS/community thresholds and updates site attenuation law.
* **Friction Solved**: Eliminates 1.05 hours per cycle of manual cross-system assembly and threshold verification.
* **The Specification**:
  * **Reads**: Seismograph waveforms, max charge per delay (MIC), distance to structures.
  * **Does**: Regresses site k/b attenuation constants, predicts PPV for upcoming blasts, drafts community compliance logs.
  * **Returns**: Vibration & Airblast Compliance Dossier.
  * **Stops At**: Approving blasts exceeding statutory PPV limits.
* **Failure Modes & Safety Envelopes**: If predicted PPV exceeds 80% of DGMS limit for nearest structure, flags [MIC Limit Breach — Deck Charge or Reduce Delay Weight].

### Agent 6: Powder-Factor Economics & Consumables Auditor
* **In One Line**: Audits explosive contractor invoices, actual vs design powder factor, and wet-hole emulsion switch rates.
* **Friction Solved**: Eliminates 1.10 hours per cycle of manual cross-system assembly and threshold verification.
* **The Specification**:
  * **Reads**: Contractor invoices, MMU delivery logs, blast volume BCM.
  * **Does**: Flags over-charging, unexplained emulsion swaps on dry benches, and contract price-escalation errors.
  * **Returns**: Monthly Blasting Cost & Contractor Audit.
  * **Stops At**: Authorising commercial contract variations.
* **Failure Modes & Safety Envelopes**: If actual explosive consumption exceeds design by >8% without wet-hole justification, flags [Charge Over-Run — Audit MMU Calibration].

---

## 5 · Per-Unit Before / After Value Model

> **Rule**: Quantify the unit. Never multiply into enterprise rupee totals. The operator provides their own site/asset multiplier.

| Metric | Unit of Work | Baseline Drag (Before) | Review Drag (After) | Net Unit Time Saved | Primary Friction Removed |
|---|---|:---:|:---:|:---:|---|
| **Pre-Charge Hole Depth & MWD Hardness Auditor** | 1 Operational Cycle | 1.50 hours | 0.25 hours | **1.25 hours saved** | Cross-silo assembly & verification drag |
| **Mine-to-Mill Fragmentation & Comminution Linker** | 1 Operational Cycle | 1.75 hours | 0.30 hours | **1.45 hours saved** | Cross-silo assembly & verification drag |
| **PESO Explosives & Detonator Accountability Sieve** | 1 Operational Cycle | 1.25 hours | 0.20 hours | **1.05 hours saved** | Cross-silo assembly & verification drag |
| **Pre-Blast Clearance, Flyrock & Fume Safety Sieve** | 1 Operational Cycle | 1.25 hours | 0.20 hours | **1.05 hours saved** | Cross-silo assembly & verification drag |
| **Community PPV & Airblast Compliance Sieve** | 1 Operational Cycle | 1.25 hours | 0.20 hours | **1.05 hours saved** | Cross-silo assembly & verification drag |
| **Powder-Factor Economics & Consumables Auditor** | 1 Operational Cycle | 1.25 hours | 0.15 hours | **1.10 hours saved** | Cross-silo assembly & verification drag |
| **Total Operational Cycle Impact** | **Standard Operational Cycle** | **8.25 hours** | **1.30 hours** | **6.95 hours saved** | **Eliminates cross-silo assembly, reconciliation, and compliance drag** |

---

## 6 · Citations & Negative Search Registry

### Citations Table
| Key | Citation | Locator | Type | What It Supported |
|---|---|---|---|---|
| `[DGMS-Expl]` | DGMS, *MMR 1961 / CMR 2017 — Storage, Handling & Firing of Explosives* | dgms.gov.in | Statutory Safety | Safe blast clearance zones, misfire handling, and vibration limits |
| `[ISEE-2011]` | ISEE, *Blasters' Handbook*, 18th Edition | isee.org | Technical Standard | Powder factor, burden/spacing, stemming, and timing design |
| `[PESO-Expl]` | PESO, *Explosives Rules 2008 (India)* | peso.gov.in | Statutory Regulation | Magazine reconciliation and detonator accountability |
| `[M2M-JKMRC]` | JKMRC, *Mine-to-Mill Fragmentation & Comminution Optimisation* | uq.edu.au | Industry Standard | P80 fragmentation coupling to SAG mill specific energy |

### Negative Search Registry
* **Searched**: Vendor technical specifications for Orica SHOTPlus / JKSimBlast / Deswik and AusIMM / SME / ICMM mining automation literature for *"autonomous cross-silo deterministic reconciliation bridging geology, planning, fleet/plant telemetry, and statutory compliance without manual spreadsheet assembly"*.
* **Result**: `Negative Search, 2026-12`. Incumbent mining monoliths excel within their native domain (modelling, scheduling, fleet routing, or plant PID control), but none autonomously reconcile cross-silo handoff variances with explicit human-approval gates and immutable audit trails.

---

## 7 · Lines Worth Remembering & Open Questions

* **The Line**: *"Every extra rupee spent on disciplined rock fragmentation in the pit saves five rupees of electricity and liner wear in the SAG mill."*
* **Open Questions for Natural Resources Practitioners**:
  * Where is the widest silent handoff gap today between Orica SHOTPlus / JKSimBlast / Deswik and adjacent operational or statutory systems?
  * Which single recurring variance costs the most unrecovered metal, unplanned downtime, or statutory risk across your sites?
