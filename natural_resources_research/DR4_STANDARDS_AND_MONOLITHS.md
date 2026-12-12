# DR-4: Competency Standards, Incumbent Monoliths & Persona Architecture

> **Purpose:** Establish the governing competency standards, incumbent monolith boundaries (*Monoliths + Agents — never duplicate the monolith*), and the 15-persona Natural Resources roster (`P54`–`P68`) required by `PERSONA_TEMPLATE v3.md`.

## 1. Governing Competency & Regulatory Standards
* **Resource & Reserve Reporting:** JORC Code (Australasia), NI 43-101 (Canada), PERC (Europe), **UNFC** (United Nations Framework Classification — mandatory for Indian mining lease reporting via IBM).
* **Mine Safety & Statutory Governance:** **DGMS** (Directorate General of Mines Safety, India — MMR 1961 / CMR 2017), MSHA (US), ICMM Critical Control Management.
* **Tailings & ESG:** **GISTM** (Global Industry Standard on Tailings Management — ICMM / UNEP / PRI), ISO 14001 / ISO 45001, Indian IBM Star Rating & EC/FC compliance.
* **Professional Bodies:** AusIMM, SME, MEAI (Mining Engineers' Association of India), IIM (Indian Institute of Metals).

## 2. Incumbent Monolith Inventory (What Agents Sit *Above*, Not Replace)
| Value Chain Stage | Incumbent Monoliths | Where the Friction / Gap Lives |
|---|---|---|
| **Geology & Resource** | Seequent Leapfrog, Datamine Studio RM, Maptek Vulcan, Dassault Surpac, acQuire GIM | Core-log/assay QA-QC reconciliation, legacy PDF drillhole digitization, multi-vintage domaining audit, JORC/UNFC Table 1 evidence assembly |
| **Mine Planning & Geotech** | Deswik (CAD/Sched), Whittle, MineSight, GroundProbe/IBIS Slope Radar, Slide3/FLAC3D | Reconciling short-term dig plans vs. actuals, blast-movement ore/waste polygon updates, cross-correlating radar + piezometer + rainfall + bench design |
| **Operations & Fleet** | Komatsu Modular DISPATCH, Caterpillar MineStar, Hexagon MineOperate, Wenco, Ventsim | Shift-handover exception triage, shovel-truck mismatch root-cause, haul-road rolling resistance & fuel-burn anomaly synthesis, underground gas/ventilation compliance |
| **Processing & Smelting** | AVEVA PI System, AspenTech, Honeywell/ABB/Siemens DCS, Metso Outotec, LIMS | Mine-to-mill feed-hardness vs. grind/flotation reagent coupling, assay-lag soft-sensing, smelter pot-balance & anode-effect early warning, metallurgical mass-balance reconciliation |
| **Tailings, HSE & ERP** | IsoMetrix, Intelex, SAP PM/MM, IBM Maximo, Enablon | GISTM conformance evidence packs, piezometer/InSAR/water-balance cross-checks, DGMS statutory notice & incident closure tracking, critical spares & shutdown coordination |

## 3. Natural Resources Persona Roster (`P54`–`P68`)
| ID | Persona | Group | Primary Monolith |
|---|---|---|---|
| `P54` | Mineral Exploration Geologist | Exploration & Resource Geology | Seequent Leapfrog / acQuire GIM |
| `P55` | Resource Geologist (Competent Person) | Exploration & Resource Geology | Datamine Studio RM / Vulcan / Leapfrog |
| `P56` | Grade Control Geologist | Exploration & Resource Geology | Datamine / Surpac / LIMS |
| `P57` | Mine Planning Engineer | Mine Planning & Geotechnical | Deswik.CAD / Deswik.Sched / Whittle |
| `P58` | Geotechnical & Slope Stability Engineer | Mine Planning & Geotechnical | GroundProbe SSR / Slide3 / FLAC3D |
| `P59` | Drill & Blast Engineer | Mine Planning & Geotechnical | ShotPlus / JKSimBlast / Deswik |
| `P60` | Mine Manager (DGMS Statutory Head) | Mine Operations & Fleet | DGMS Statutory Registers / SAP / Dispatch |
| `P61` | Pit Dispatch & Fleet Controller | Mine Operations & Fleet | Modular DISPATCH / Cat MineStar |
| `P62` | Underground Ventilation & Strata Engineer | Mine Operations & Fleet | Ventsim / SCADA Gas Telemetry |
| `P63` | Concentrator / Mill Metallurgist | Processing & Metallurgy | AVEVA PI / Honeywell DCS / LIMS |
| `P64` | Smelter & Refining Process Engineer | Processing & Metallurgy | ABB/Siemens DCS / AVEVA PI / AspenTech |
| `P65` | Assay & Laboratory Quality Manager | Processing & Metallurgy | LIMS (SampleManager / LabWare) |
| `P66` | Tailings Storage Facility (TSF) Engineer | Tailings, HSE & ESG | InSAR / Piezometer Telemetry / GISTM |
| `P67` | Mine Safety & DGMS Compliance Officer | Tailings, HSE & ESG | IsoMetrix / Intelex / DGMS Portal |
| `P68` | Ore Blending & Mine-to-Port Scheduler | Supply Chain & Commercial | SAP TM/MM / Stockpile & Rail/Port SCADA |
