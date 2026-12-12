# DR-2: Operational Risk, Swiss Cheese Barriers & Failure Chains

> **Purpose:** Extend `persona_research/NORTH_STAR.md` ("the chain") to Natural Resources & Mining for Track D Slide `02_swiss_cheese.html` and `04_plug_is_an_agent.html`.

## 1. The Mining Chain
```
LATENT DEFECT      →  HOLES ALIGN         →  CRITICAL FAILURE      →  BUSINESS RISK        →  GROWTH IMPEDED
in one layer          across layers          wrong belief / loss      capital / license       metal lost to tailings
```
> *"A 2% metallurgical recovery drop — or a pit-wall failure — is rarely a single operator mistake. It happens when the grade-control block model, the blast-movement survey, the crusher feed blend, and the flotation reagent loop quietly disagree, and nobody is positioned to reconcile them in real time."*

## 2. Five High-Consequence Failure Chains in Natural Resources
1. **Tailings Storage Facility (TSF) & GISTM Barrier Chain:**
   * *Latent defects:* Unreconciled piezometer pore-pressure drift, delayed pond-water balance updates, satellite InSAR deformation alerts sitting in separate consultant PDFs, unverified freeboard checks.
   * *Aligned failure:* Dam embankment instability or overtopping; catastrophic life-safety, environmental, and license-to-operate loss.
2. **Pit-Wall & Underground Strata Stability Chain:**
   * *Latent defects:* Unlogged joint sets in blast-hole cuttings, slope-radar alarm fatigue, ignored groundwater drawdown lag, over-steepened bench design changes not reconciled to as-built survey.
   * *Aligned failure:* Bench/highwall collapse or underground roof fall — equipment write-off, pit access blocked for months, DGMS stoppage order.
3. **Mine-to-Mill Grade Dilution & Recovery Loss Chain:**
   * *Latent defects:* Assay lab QA/QC bias, blast movement shifting ore/waste boundaries without updating dig-blocks, shovel operator mis-routing ore to waste dump (or waste to crusher), mill feed hardness spikes hitting fixed SAG/flotation setpoints.
   * *Aligned failure:* 3–8% unmeasured ore dilution + 1–3 percentage points of metal lost permanently to tailings.
4. **Smelter / Electrometallurgy Potline Freeze Chain:**
   * *Latent defects:* Alumina feed chemistry drift, anode-effect frequency spikes, busbar/pot-shell thermal anomalies in historian not correlated with power-rectifier load-shedding warnings.
   * *Aligned failure:* Thermal collapse / potline freeze requiring hazardous manual jackhammer dig-out and months of pot relining.
5. **Haulage & Underground Ventilation / Gas Chain:**
   * *Latent defects:* Proximity-detection alert overload, haul-road rolling-resistance degradation, auxiliary fan pressure drop or methane sensor calibration drift.
   * *Aligned failure:* Heavy-vehicle collision, tire/transmission catastrophic failure, or underground gas ignition / evacuation.

## 3. Why Existing Monoliths Don't Close These Holes
Incumbent monoliths (Leapfrog, Deswik, Modular Dispatch, AVEVA PI, SAP PM, LIMS) are strong **inside their own silo**. The Swiss Cheese holes live **in the handoffs between them**: Geology ↔ Mine Planning ↔ Drill & Blast ↔ Dispatch ↔ Mill DCS ↔ Lab LIMS ↔ Maintenance ERP. Agents act as continuous, deterministic cross-silo reconciliation barriers.
