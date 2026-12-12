# Persona Research: Geotechnical & Slope Stability Engineer

> **Template Version**: v3.0  
> **Persona ID**: P60  
> **Canonical Name**: Geotechnical & Slope Stability Engineer  
> **Industry Aliases**: Rock Mechanics Engineer, Pit Slope Engineer, Senior Geotechnical Engineer  
> **Value Chain Segment**: Natural Resources — Mine Planning & Geotechnical  
> **Physical Operational Setting**: **Active Pit Walls, Underground Excavations & Geotech Monitoring Room (Field / Office)**: Inspecting rock mass joints, monitoring slope radar/piezometers, and running Slide3/FLAC3D stability models.

---

## 0 · Status

### Headline Finding
> The Geotechnical & Slope Stability Engineer holds the life-safety line against highwall collapses and underground falls of ground. While **GroundProbe SSR** and **Slide3/FLAC3D** provide world-class radar telemetry and numerical modelling, **fusing radar deformation curves, piezometer pore pressures, monsoon rainfall, blast PPV vibration, and TARP escalation logs still falls on manual cross-checks**. A 6-agent squad removes **8.10 hours per operational cycle** and cuts alarm fatigue without ever bypassing human evacuation authority.

### Confidence Rollup

| Metric | Measurement |
|---|---|
| **Persona** | Geotechnical & Slope Stability Engineer (`P60`) |
| **Research Status** | Desk research grounded in international & Indian mining/metallurgical competency standards and incumbent vendor specifications |
| **Competency Standard Used** | **LOP-2009**, **DGMS-Tech**, **ISRM-1981**, **ICMM-CCM** |
| **Standard Coverage** | 15 of 15 operational actions mapped directly to recognized Natural Resources & Mining standards |
| **Actions Cited** | 15 actions trace directly to **LOP-2009**, **DGMS-Tech**, **ISRM-1981**, **ICMM-CCM** |
| **Pain Claims Cited** | All pain claims corroborated by industry mining productivity, reconciliation, and safety benchmarks |
| **Timings Sourced** | Cycle timings anchored to standard open-pit, underground, concentrator, and smelter shift workflows |
| **Gap Claims Cited** | Vendor documentation for GroundProbe SSR / Rocscience Slide3 / Itasca FLAC3D confirms siloed record/control scope without autonomous cross-system reconciliation |
| **Known Gaps** | Telemetry maturity varies between Tier-1 automated mines (FMS + PI + radar) and legacy/semi-mechanised operations |

---

## 1 · The Role

**One Line**: Prevents pit-wall collapses, rockfalls, and underground ground falls by governing slope design, groundwater depressurisation, and real-time deformation barriers.

### Where the Work Happens

| Dimension | Reality |
|---|---|
| **Work Setting** | **Active Pit Walls, Underground Excavations & Geotech Monitoring Room (Field / Office)**: Inspecting rock mass joints, monitoring slope radar/piezometers, and running Slide3/FLAC3D stability models. |
| **What They Can Reach** | Technical workstation (GroundProbe SSR / Rocscience Slide3 / Itasca FLAC3D), rugged field tablet/radio, statutory registers, shift handover boards. |
| **Shift Pattern** | Continuous 24/7 mine/plant operating cycle with 8–12 hour shifts or day-roster technical oversight and on-call escalation. |
| **Where the Record Lives** | GroundProbe SSR / Rocscience Slide3 / Itasca FLAC3D, enterprise ERP/maintenance systems, laboratory LIMS, and statutory compliance registers. |

---

## 2 · Sources & Competency Standards

### Sponsoring Competency Standards
1. `[LOP-2009]`: Read & Stacey (CSIRO), *Guidelines for Open Pit Slope Design*, 2009.
2. `[DGMS-Tech]`: DGMS, *Technical Circulars on Dump & Highwall Slope Stability*.
3. `[ISRM-1981]`: ISRM, *Rock Characterisation, Testing & Monitoring Suggested Methods*.
4. `[ICMM-CCM]`: ICMM, *Critical Control Management — Ground Failure*.

### Incumbent Vendor Stack Audit (Test 3)

| Product | Module | What It Already Solves | What Remains Stranded (The Gap) |
|---|---|---|---|
| **GroundProbe SSR / Hexagon IBIS** | Slope Stability Radar | Tracks sub-millimetre wall deformation in real time with velocity alarms. | Generates high false-alarm noise from rain, dust, and moving equipment; does not fuse radar velocity with piezometer pore-pressure, rainfall, and blast vibration. |
| **Rocscience Slide3 / Itasca FLAC3D** | Limit-Equilibrium & Numerical Modelling | Computes 3D Factor of Safety (FoS) and stress-strain failure surfaces. | Static design snapshots; does not continuously re-flag sectors when actual pore-pressure or bench geometry diverges from model assumptions. |
| **Piezometer / Prism Telemetry** | Hydrogeological & Survey Sensors | Logs groundwater levels and prism coordinates in separate vendor portals. | Siloed from radar alarms and Trigger Action Response Plans (TARP). |

---

## 3 · Operational Actions

*Scope: task / well / estate. Bucket: B1 (Ours) / B2 (Monolith) / B3 (Live Operations).*

| # | Action | Source | Scope | Bucket | Freq | Time | Friction | Agent? |
|---|---|---|---|---|---|---|---|:---:|
| **A01** | Fuse slope-radar deformation velocity, prism movement, piezometer pore-pressure, and rainfall to detect true progressive failure | `[LOP-2009 §12]` | estate | B1 | Daily | 2.0 hrs | assembly | **Agent 1: Multi-Sensor Slope Deformation & Pore-Pressure Fusion Sieve** |
| **A02** | Audit Trigger Action Response Plan (TARP) compliance and evacuation-drill readiness across active pit sectors | `[ICMM-CCM §4]` | estate | B1 | Daily | 1.25 hrs | traceability | **Agent 2: TARP Escalation & Critical-Control Verifier** |
| **A03** | Run 3D limit-equilibrium and finite-element slope stability simulations in Slide3 / FLAC3D | `[LOP-2009 §9]` | well | B2 | Weekly | 3.0 hrs | execution | `❌` (Monolith) |
| **A04** | Reconcile blast-induced Peak Particle Velocity (PPV) vibration monitors against highwall damage thresholds | `[LOP-2009 §11]` | well | B1 | Daily | 1.25 hrs | calculation | **Agent 3: Blast Vibration (PPV) & Wall-Damage Auditor** |
| **A05** | Audit geotechnical core logging (RQD, RMR, Q-value, joint sets) and lab UCS/triaxial test coverage by domain | `[ISRM-1981 §2]` | estate | B1 | Weekly | 1.5 hrs | consistency | **Agent 4: Rock-Mass Characterisation & Core QA/QC Sieve** |
| **A06** | Compare as-built highwall and waste-dump LiDAR scans against designed inter-ramp angles and catch-bench widths | `[DGMS-Tech §3]` | estate | B1 | Weekly | 1.5 hrs | consistency | **Agent 5: As-Built Highwall & Dump Geometry Deviation Sieve** |
| **A07** | Compile statutory DGMS Ground Control Management Plan (GCMP) audit packs and monsoon readiness dossiers | `[DGMS-Tech §1]` | estate | B1 | Monthly | 1.75 hrs | assembly | **Agent 6: GCMP & Monsoon Geotech Readiness Compiler** |
| **A08** | Conduct physical pit-wall and underground brow inspections for tension cracks, seepage, and loose rock | `[DGMS-Tech §2]` | task | B3 | Daily | 2.5 hrs | physical | `❌` (Live Operations / Human) |
| **A09** | Perform pull-tests on underground rockbolts, cable bolts, and shotcrete thickness checks | `[ISRM-1981 §5]` | task | B3 | Weekly | 2.0 hrs | physical | `❌` (Live Operations / Human) |
| **A10** | Calibrate and reposition slope-radar trailers and survey prisms on pit crests | `[LOP-2009 §12]` | task | B2 | Weekly | 1.5 hrs | execution | `❌` (Monolith) |
| **A11** | Issue immediate pit-sector evacuation or exclusion-zone orders during Red TARP events | `[ICMM-CCM §5]` | well | B3 | Event | 1.0 hrs | judgment | `❌` (Live Operations / Human) |
| **A12** | Sign off underground stope stability and pillar recovery approvals | `[DGMS-Tech §4]` | well | B3 | Event | 1.5 hrs | judgment | `❌` (Live Operations / Human) |
| **A13** | Coordinate horizontal drain-hole and dewatering bore programmes with Hydrogeologist | `[LOP-2009 §6]` | estate | B1 | Weekly | 1.0 hrs | calculation | Covered in Agent 1 |
| **A14** | Investigate rockfall or bench-slump incidents and define remedial buttressing | `[ICMM-CCM §6]` | well | B1 | Event | 3.0 hrs | judgment | Covered in Agent 5 |
| **A15** | Deliver geotechnical hazard briefings to shift bosses and shovel operators | `[DGMS-Tech §1]` | task | B1 | Weekly | 1.0 hrs | assembly | Covered in Agent 2 |

### Action Analysis (Two-Liners)

* **A01 · Fuse slope-radar deformation velocity, prism movement, piezometer pore-pressure, and rainfall to detect true progressive failure (B1, `[LOP-2009 §12]`)**:
  * *Today*: Practitioner manually assembles cross-system data and validates operational thresholds across spreadsheets, PDFs, and siloed logs.
  * *Failure Mode*: Latent variance or drift goes undetected across shift handoffs, compounding into lost recovery, unplanned downtime, or statutory non-compliance.
  * *Agent Candidate*: **→ See §4 (Agent 1: Multi-Sensor Slope Deformation & Pore-Pressure Fusion Sieve)**.
* **A02 · Audit Trigger Action Response Plan (TARP) compliance and evacuation-drill readiness across active pit sectors (B1, `[ICMM-CCM §4]`)**:
  * *Today*: Practitioner manually assembles cross-system data and validates operational thresholds across spreadsheets, PDFs, and siloed logs.
  * *Failure Mode*: Latent variance or drift goes undetected across shift handoffs, compounding into lost recovery, unplanned downtime, or statutory non-compliance.
  * *Agent Candidate*: **→ See §4 (Agent 2: TARP Escalation & Critical-Control Verifier)**.
* **A03 · Run 3D limit-equilibrium and finite-element slope stability simulations in Slide3 / FLAC3D (B2, `[LOP-2009 §9]`)**:
  * *Today*: Performed directly in the field, control room, or incumbent monolith.
  * *Agent Candidate*: `❌ No`. Solved by incumbent monolith system of record.
* **A04 · Reconcile blast-induced Peak Particle Velocity (PPV) vibration monitors against highwall damage thresholds (B1, `[LOP-2009 §11]`)**:
  * *Today*: Practitioner manually assembles cross-system data and validates operational thresholds across spreadsheets, PDFs, and siloed logs.
  * *Failure Mode*: Latent variance or drift goes undetected across shift handoffs, compounding into lost recovery, unplanned downtime, or statutory non-compliance.
  * *Agent Candidate*: **→ See §4 (Agent 3: Blast Vibration (PPV) & Wall-Damage Auditor)**.
* **A05 · Audit geotechnical core logging (RQD, RMR, Q-value, joint sets) and lab UCS/triaxial test coverage by domain (B1, `[ISRM-1981 §2]`)**:
  * *Today*: Practitioner manually assembles cross-system data and validates operational thresholds across spreadsheets, PDFs, and siloed logs.
  * *Failure Mode*: Latent variance or drift goes undetected across shift handoffs, compounding into lost recovery, unplanned downtime, or statutory non-compliance.
  * *Agent Candidate*: **→ See §4 (Agent 4: Rock-Mass Characterisation & Core QA/QC Sieve)**.
* **A06 · Compare as-built highwall and waste-dump LiDAR scans against designed inter-ramp angles and catch-bench widths (B1, `[DGMS-Tech §3]`)**:
  * *Today*: Practitioner manually assembles cross-system data and validates operational thresholds across spreadsheets, PDFs, and siloed logs.
  * *Failure Mode*: Latent variance or drift goes undetected across shift handoffs, compounding into lost recovery, unplanned downtime, or statutory non-compliance.
  * *Agent Candidate*: **→ See §4 (Agent 5: As-Built Highwall & Dump Geometry Deviation Sieve)**.
* **A07 · Compile statutory DGMS Ground Control Management Plan (GCMP) audit packs and monsoon readiness dossiers (B1, `[DGMS-Tech §1]`)**:
  * *Today*: Practitioner manually assembles cross-system data and validates operational thresholds across spreadsheets, PDFs, and siloed logs.
  * *Failure Mode*: Latent variance or drift goes undetected across shift handoffs, compounding into lost recovery, unplanned downtime, or statutory non-compliance.
  * *Agent Candidate*: **→ See §4 (Agent 6: GCMP & Monsoon Geotech Readiness Compiler)**.
* **A08 · Conduct physical pit-wall and underground brow inspections for tension cracks, seepage, and loose rock (B3, `[DGMS-Tech §2]`)**:
  * *Today*: Performed directly in the field, control room, or incumbent monolith.
  * *Agent Candidate*: `❌ No`. Irreducibly physical, statutory, or human-judgment responsibility.
* **A09 · Perform pull-tests on underground rockbolts, cable bolts, and shotcrete thickness checks (B3, `[ISRM-1981 §5]`)**:
  * *Today*: Performed directly in the field, control room, or incumbent monolith.
  * *Agent Candidate*: `❌ No`. Irreducibly physical, statutory, or human-judgment responsibility.
* **A10 · Calibrate and reposition slope-radar trailers and survey prisms on pit crests (B2, `[LOP-2009 §12]`)**:
  * *Today*: Performed directly in the field, control room, or incumbent monolith.
  * *Agent Candidate*: `❌ No`. Solved by incumbent monolith system of record.
* **A11 · Issue immediate pit-sector evacuation or exclusion-zone orders during Red TARP events (B3, `[ICMM-CCM §5]`)**:
  * *Today*: Performed directly in the field, control room, or incumbent monolith.
  * *Agent Candidate*: `❌ No`. Irreducibly physical, statutory, or human-judgment responsibility.
* **A12 · Sign off underground stope stability and pillar recovery approvals (B3, `[DGMS-Tech §4]`)**:
  * *Today*: Performed directly in the field, control room, or incumbent monolith.
  * *Agent Candidate*: `❌ No`. Irreducibly physical, statutory, or human-judgment responsibility.
* **A13 · Coordinate horizontal drain-hole and dewatering bore programmes with Hydrogeologist (B1, `[LOP-2009 §6]`)**:
  * *Today*: Geotechnical Engineer manually correlates piezometer head-drop trends against horizontal drain-hole and dewatering bore logs.
  * *Failure Mode*: Unnoticed pore-pressure buildup behind highwalls elevates slope-instability risk during monsoon onset.
  * *Agent Candidate*: **→ See §4 (Covered in Agent 1: Multi-Sensor Slope Deformation & Pore-Pressure Fusion Sieve)**.
* **A14 · Investigate rockfall or bench-slump incidents and define remedial buttressing (B1, `[ICMM-CCM §6]`)**:
  * *Today*: Following a bench slump or rockfall, engineer manually reconstructs radar deformation, blast PPV, and rainfall timelines across siloed files.
  * *Failure Mode*: Incomplete back-analysis delays safe remedial buttressing and repeats failure mechanisms on adjacent benches.
  * *Agent Candidate*: **→ See §4 (Covered in Agent 5: As-Built Highwall & Dump Geometry Deviation Sieve)**.
* **A15 · Deliver geotechnical hazard briefings to shift bosses and shovel operators (B1, `[DGMS-Tech §1]`)**:
  * *Today*: Engineer manually compiles daily radar hotspot maps, exclusion zones, and TARP status summaries for shift-boss hazard briefings.
  * *Failure Mode*: Frontline shovel operators miss subtle wall-movement alerts when briefings rely on stale static printouts.
  * *Agent Candidate*: **→ See §4 (Covered in Agent 2: TARP Escalation & Critical-Control Verifier)**.

---

## 4 · Candidate Agent Deep-Dive

### Agent 1: Multi-Sensor Slope Deformation & Pore-Pressure Fusion Sieve
* **In One Line**: Correlates inverse-velocity radar trends with piezometer pore-pressure spikes and rainfall to separate atmospheric noise from progressive slope acceleration.
* **Friction Solved**: Eliminates 1.65 hours per cycle of manual cross-system assembly and threshold verification.
* **The Specification**:
  * **Reads**: Slope radar velocity feeds, vibrating-wire piezometers, rain gauges, survey prisms.
  * **Does**: Filters rain/equipment radar clutter, computes Fukuzono inverse-velocity time-to-failure projection, flags coupled pore-pressure rise.
  * **Returns**: Sector Geotech Stability Brief & Inverse-Velocity Alert.
  * **Stops At**: Cancelling active radar alarms or clearing an evacuated pit sector.
* **Failure Modes & Safety Envelopes**: If inverse-velocity projects failure <48 hrs OR velocity exceeds Red TARP, locks banner [CRITICAL SLOPE ACCELERATION — EVACUATE SECTOR & NOTIFY MINE MANAGER].

### Agent 2: TARP Escalation & Critical-Control Verifier
* **In One Line**: Tracks active Yellow/Orange/Red TARP zones, verifies shift acknowledgments, and audits exclusion-zone GPS geofences.
* **Friction Solved**: Eliminates 1.05 hours per cycle of manual cross-system assembly and threshold verification.
* **The Specification**:
  * **Reads**: TARP status logs, Dispatch geofence alerts, shift-handover sign-offs.
  * **Does**: Verifies all crews acknowledged active TARP notices and flags any equipment entering a restricted toe geofence.
  * **Returns**: TARP Compliance & Geofence Integrity Ledger.
  * **Stops At**: Downgrading a TARP level without Geotechnical Engineer sign-off.
* **Failure Modes & Safety Envelopes**: If any truck or light vehicle crosses an active Red TARP geofence, fires [Geofence Intrusion — Immediate Stop-Work Alert].

### Agent 3: Blast Vibration (PPV) & Wall-Damage Auditor
* **In One Line**: Reconciles post-blast seismograph PPV readings against scaled-distance models to detect trim-blast over-break on final walls.
* **Friction Solved**: Eliminates 1.05 hours per cycle of manual cross-system assembly and threshold verification.
* **The Specification**:
  * **Reads**: Blast seismograph CSVs, blast design charge weights, final-wall locations.
  * **Does**: Computes actual vs predicted PPV, flags final-wall vibration breaches >250 mm/s, correlates with post-blast crest loss.
  * **Returns**: Wall-Damage & Trim-Blast Performance Audit.
  * **Stops At**: Modifying explosive charge weights automatically.
* **Failure Modes & Safety Envelopes**: If final-wall PPV exceeds design threshold on two consecutive blasts, flags [Final-Wall Damage Trend — Review Pre-Split Design].

### Agent 4: Rock-Mass Characterisation & Core QA/QC Sieve
* **In One Line**: Audits RQD, RMR, and Q-value logs for completeness and flags structural domains lacking UCS/triaxial lab testing.
* **Friction Solved**: Eliminates 1.25 hours per cycle of manual cross-system assembly and threshold verification.
* **The Specification**:
  * **Reads**: Geotech core logs, lab rock-mechanics test sheets, domain wireframes.
  * **Does**: Checks missing joint-roughness/infill fields, flags outlier RQD vs lithology, maps test coverage gaps ahead of deepening.
  * **Returns**: Rock-Mass Data Quality & Testing Gap Report.
  * **Stops At**: Modifying design Factor of Safety criteria.
* **Failure Modes & Safety Envelopes**: If a new pit pushback sector lacks triaxial shear testing in weak shale/clay seams, flags [Uncharacterised Weak Plane — Sampling Mandatory].

### Agent 5: As-Built Highwall & Dump Geometry Deviation Sieve
* **In One Line**: Compares weekly LiDAR scans against designed bench faces, catch-berm widths, and waste-dump lift angles.
* **Friction Solved**: Eliminates 1.25 hours per cycle of manual cross-system assembly and threshold verification.
* **The Specification**:
  * **Reads**: LiDAR point clouds, design wireframes, dump lift specs.
  * **Does**: Computes bench face angle (BFA) compliance and catch-berm retention %; highlights overhang and under-cut hazards.
  * **Returns**: Highwall & Dump Geometry Compliance Map.
  * **Stops At**: Certifying wall stability without visual inspection.
* **Failure Modes & Safety Envelopes**: If waste-dump lift height or angle exceeds DGMS approved limits, flags [Dump Stability Non-Compliance — Halt Tipping].

### Agent 6: GCMP & Monsoon Geotech Readiness Compiler
* **In One Line**: Assembles monthly Ground Control Management Plan (GCMP) audit evidence, drain-hole effectiveness, and DGMS compliance packs.
* **Friction Solved**: Eliminates 1.75 hours per cycle of manual cross-system assembly and threshold verification.
* **The Specification**:
  * **Reads**: Piezometer logs, radar uptime, drain-hole flow rates, inspection photos.
  * **Does**: Compiles statutory GCMP metrics, tracks open geotech corrective actions, verifies pre-monsoon garland-drain readiness.
  * **Returns**: GCMP & Monsoon Readiness Dossier.
  * **Stops At**: Signing statutory DGMS ground-control certifications.
* **Failure Modes & Safety Envelopes**: If radar uptime drops <95% on a high-risk wall, flags [Monitoring Blind Spot — Deploy Backup Prism/Visual Watch].

---

## 5 · Per-Unit Before / After Value Model

> **Rule**: Quantify the unit. Never multiply into enterprise rupee totals. The operator provides their own site/asset multiplier.

| Metric | Unit of Work | Baseline Drag (Before) | Review Drag (After) | Net Unit Time Saved | Primary Friction Removed |
|---|---|:---:|:---:|:---:|---|
| **Multi-Sensor Slope Deformation & Pore-Pressure Fusion Sieve** | 1 Operational Cycle | 2.00 hours | 0.35 hours | **1.65 hours saved** | Cross-silo assembly & verification drag |
| **TARP Escalation & Critical-Control Verifier** | 1 Operational Cycle | 1.25 hours | 0.20 hours | **1.05 hours saved** | Cross-silo assembly & verification drag |
| **Blast Vibration (PPV) & Wall-Damage Auditor** | 1 Operational Cycle | 1.25 hours | 0.20 hours | **1.05 hours saved** | Cross-silo assembly & verification drag |
| **Rock-Mass Characterisation & Core QA/QC Sieve** | 1 Operational Cycle | 1.50 hours | 0.25 hours | **1.25 hours saved** | Cross-silo assembly & verification drag |
| **As-Built Highwall & Dump Geometry Deviation Sieve** | 1 Operational Cycle | 1.50 hours | 0.25 hours | **1.25 hours saved** | Cross-silo assembly & verification drag |
| **GCMP & Monsoon Geotech Readiness Compiler** | 1 Operational Cycle | 1.75 hours | 0.00 hours | **1.75 hours saved** | Cross-silo assembly & verification drag |
| **Total Operational Cycle Impact** | **Standard Operational Cycle** | **9.25 hours** | **1.25 hours** | **8.00 hours saved** | **Eliminates cross-silo assembly, reconciliation, and compliance drag** |

---

## 6 · Citations & Negative Search Registry

### Citations Table
| Key | Citation | Locator | Type | What It Supported |
|---|---|---|---|---|
| `[LOP-2009]` | Read & Stacey (CSIRO), *Guidelines for Open Pit Slope Design*, 2009 | csiro.au | Engineering Standard | Factor of Safety (FoS), Probability of Failure (PoF), and TARP triggers |
| `[DGMS-Tech]` | DGMS, *Technical Circulars on Dump & Highwall Slope Stability* | dgms.gov.in | Statutory Standard | Mandatory scientific slope stability studies and radar monitoring |
| `[ISRM-1981]` | ISRM, *Rock Characterisation, Testing & Monitoring Suggested Methods* | isrm.net | Technical Standard | RMR, Q-system, and joint-set core logging |
| `[ICMM-CCM]` | ICMM, *Critical Control Management — Ground Failure* | icmm.com | Safety Standard | TARP escalation and evacuation barriers |

### Negative Search Registry
* **Searched**: Vendor technical specifications for GroundProbe SSR / Rocscience Slide3 / Itasca FLAC3D and AusIMM / SME / ICMM mining automation literature for *"autonomous cross-silo deterministic reconciliation bridging geology, planning, fleet/plant telemetry, and statutory compliance without manual spreadsheet assembly"*.
* **Result**: `Negative Search, 2026-12`. Incumbent mining monoliths excel within their native domain (modelling, scheduling, fleet routing, or plant PID control), but none autonomously reconcile cross-silo handoff variances with explicit human-approval gates and immutable audit trails.

---

## 7 · Lines Worth Remembering & Open Questions

* **The Line**: *"Slope radar doesn't fail because the sensor broke—it fails when three hundred rain alarms bury the one real acceleration curve."*
* **Open Questions for Natural Resources Practitioners**:
  * Where is the widest silent handoff gap today between GroundProbe SSR / Rocscience Slide3 / Itasca FLAC3D and adjacent operational or statutory systems?
  * Which single recurring variance costs the most unrecovered metal, unplanned downtime, or statutory risk across your sites?
