# R4 · Incumbent Monoliths, Governing Standards & End-to-End Workflows

> **Status:** Working Research Paper — Completes Workstream A (Topic-by-Topic Domain Research)  
> **Provenance:** Synthesized from web-search summaries of AusIMM, SAP Mining (IS-MIN), Wipro SIC studies, Indian Railways FOIS / CIMFR third-party sampling, CVC/GeM procurement workflows, and vendor ecosystem references. Primary technical docs to be verified during Workstream B persona deep dives.

---

## 1. The Digital Spine & System Handoffs
```
[Geology / Resource]     [Mine Planning]       [Fleet & Execution]       [Plant / Historian]       [Enterprise & Logistics]
  acQuire / Leapfrog  →   Deswik / Whittle  →   Modular DISPATCH /    →    AVEVA PI / DCS /     →   SAP PM/MM/TM · GeM ·
  Datamine / Vulcan       SHOTPlus / Slide3     Cat MineStar               LIMS / CEMS              FOIS · IsoMetrix
```
**The Core Insight:** Every incumbent monolith is strong *inside its own vertical*. Value leaks — and catastrophic barriers fail — in the **eight cross-system handoff workflows** below.

---

## 2. Eight End-to-End Cross-Functional Workflows (Where Handoffs Break)

### W1 · Exploration-to-Reserve & F1/F2/F3 Reconciliation
* **Chain:** Drillhole/Core Logs (`acQuire`) → Lab Assays (`LIMS`) → Implicit 3D Model (`Leapfrog`) → Resource/Reserve Estimation (`Datamine`/`Vulcan`, JORC/UNFC) → Grade Control (`F1`) → Mine Production (`F2`) → Mill Actuals (`F3`).
* **Where It Breaks:** Legacy PDF logs, CRM/blank analytical drift, un-reconciled collar/survey datums, and lagging monthly F1/F2/F3 reconciliations that hide systematic model bias or dilution until months later.

### W2 · Mine-to-Mill & Short Interval Control (SIC — 2–4 Hour Shift Loops)
* **Chain:** Rock-Mass Domain (`Leapfrog` + MWD) → Blast Design (`Deswik`/`SHOTPlus`) → Post-Blast Heave (BMM) & Dig Polygons → Live Truck/Shovel Routing (`DISPATCH`/`MineStar`) → Crusher/SAG/Flotation (`AVEVA PI` + DCS + `LIMS`).
* **Where It Breaks:** Reactive post-shift reporting instead of 2–4 hr SIC; unshifted post-blast polygons sending ore to waste; hard/oxidised ore hitting the SAG mill hours before lab assays adjust flotation reagents; truck bunching & changeover dead time.

### W3 · Tailings (TSF) & Geotechnical TARP / GISTM OMS
* **Chain:** Vibrating-Wire Piezometers + Satellite InSAR + Slope Radar (`GroundProbe`/`IBIS`) + Rainfall + Thickener Underflow (`AVEVA PI`) → OMS TARP Triggers → Engineer of Record (EoR) / ITRB / GISTM 77-Clause Conformance.
* **Where It Breaks:** Sensor telemetry scattered across consultant PDFs and siloed portals; radar alarm fatigue burying true inverse-velocity acceleration; disconnected water-balance and storm freeboard tracking.

### W4 · Smelter & Refinery Thermal / Environmental Integrity
* **Chain:** Concentrate/Alumina Assays (`LIMS`) + Pot Voltage/Superheat (`AVEVA PI`) + Shell IR Thermography + Captive/Grid Power + Acid-Plant `CEMS` → Potroom/Furnace DCS → LME Cast Dispatch.
* **Where It Breaks:** Creeping 'sick pots' and refractory hot-spots missed in manual morning chart reviews; grid curtailment thermal-inertia miscalculation risking potline freezes.

### W5 · Mining Procurement, Technical Bid Evaluation (TBE) & MRO Critical Spares
* **Chain:** RCM / Equipment Hour Trigger (`SAP PM`) → Purchase Requisition → RFQ/NIT (`GeM` / e-Procurement) → **Technical Bid Evaluation (TBE)** (OEM/Tier-1 specs, metallurgy, MTBF warranties) → Commercial Evaluation ($L_1$ vs. LCC/TCO) → CVC Audit File → PO & Remote Warehouse Stocking.
* **Where It Breaks:** 300-page TBE deviation comparison done manually; $L_1$ bias sacrificing wear-life TCO on mill liners/OTR tires; OEM lock-in; cross-mine duplicate spare hoarding alongside stockout-induced shovel/mill downtime.

### W6 · MDO & Overburden Removal (OBR) Measurement & Billing Reconciliation
* **Chain:** Drone/LiDAR Month-Start vs. Month-End Surface Survey (BCM) + `DISPATCH` Truck Trip Counts + Swell-Factor Adjustment + Diesel/AN Price Variation Formula (PVF) + DGMS Safety Compliance → Contractor Invoice Reconciliation → `SAP` Payment.
* **Where It Breaks:** Chronic billing disputes between contractor claimed trip-counts and surveyed BCM; manual PVF diesel/explosive escalation math; unverified PBG and lagging-output penalty deductions.

### W7 · Pit-to-Port Evacuation, FOIS Rake Allotment & Demurrage Settlement
* **Chain:** First Mile Connectivity (Surface Miner / Conveyor / RLS Silo) + Stockyard Blending → Rake Indent (Power vs. Non-Regulated Priority) → **FOIS** Placement & e-RR → 3–6 Hr Free-Time Loading → In-Motion Weighbridge / LVS → Third-Party Sampling (`CIMFR`/`MANTIS`, GCV/Ash or Fe/Al2O3) → Port Stockpile & Vessel Laycan → Demurrage/Wharfage Dispute & Commercial Settlement.
* **Where It Breaks:** Missed 3–6 hr railway free-time windows; $30k–$50k/day port vessel demurrage; G1–G17 coal GCV band slippage & iron-ore penalty breaches; weighbridge-to-draft-survey transit shrinkage; monsoon wet-stock & IMSBC liquefaction holds.

### W8 · Shift Command, Contractor Competency & DGMS Statutory Governance
* **Chain:** Biometric Gate & VTC/Medical Licences + Digital PTW/SIMOPS + `IsoMetrix` Near-Misses + Statutory Registers (MMR 1961 / CMR 2017) → 07:00 Mine Command Huddle → DGMS Form IV-A / IBM Star Rating / MoEFCC EC-FC Returns.
* **Where It Breaks:** Fragmented paper/PDF statutory registers; SIMOPS permit clashes during shutdowns; precursor near-miss clusters hidden in free text; overdue DGMS Section 22 violation closures.

---

## 3. Handoff to Workstream B (Dedicated Industry-Standard Persona & Agent Research)
With Workstream A (`R0`–`R4`) complete, **Workstream B** will map **industry-standard Natural Resources personas** directly onto these 8 workflows (grounded in AusIMM, SME, DGMS, JORC/UNFC, ICMM/GISTM, AMIRA P754, CIPS, and APICS/SCOR), explicitly including:
* Technical & Operations personas (Geology, Planning/Geotech, Drill & Blast, Dispatch/Mine Ops, Processing/Smelting, Lab, TSF/HSE)
* **Commercial, Procurement & Supply Chain personas** surfaced by `R3b`–`R4` (e.g., *Mining Procurement & TBE Lead*, *MRO & Critical Spares Planner*, *MDO / OBR Contracts & Billing Manager*, *Pit-to-Port Rail & Logistics Controller*).
