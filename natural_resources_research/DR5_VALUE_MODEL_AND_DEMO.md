# DR-5: Natural Resources Value Model & Flagship Live Demo Spec

> **Purpose:** Define transparent, operator-overridable value-model constants for `data/value_model.js` and specify the Track D Flagship Demo (`working_deck/natural_resources/05_mine_to_mill_demo.html`).

## 1. Value Model Estate Anchor (Integrated National/Large Metals & Mining Operator)
Consistent with `data/value_model.js` (where ONGC/IOCL anchors are used for O&G and any client can override constants at runtime):
* **Reference Scale:** Integrated multi-commodity mining & metals estate (~18k technical/ops staff, 8–12 major open-pit/underground mines, 4–6 concentrators/washing plants, 2–3 smelters/refineries, ~40–60 MTPA ore/ROM handled).
* **Three Non-Overlapping Value Terms:**
  1. **Human Capital (`VALUE_SEATS`):** Loaded rate ₹2,500/hr × 1,800 hr/yr × `onTask` share × B1 agentable hours freed.
  2. **Asset Capital (`ASSET_CAPITAL` — critical-path only):** Only counted when a role sits on the physical asset critical path (mill/crusher throughput hours, shovel-truck effective utilisation, metallurgical recovery % points, grade dilution reduction, smelter potline availability). Zero for non-critical-path staff roles (zero double counting).
  3. **Asset Risk (`ASSET_RISK` — expected annual loss avoided):** TSF/GISTM incident avoidance, pit-wall/strata collapse avoidance, smelter potline freeze avoidance, DGMS statutory stoppage avoidance.

## 2. Flagship Demo Specification: Mine-to-Mill Grade & Recovery Optimisation Cockpit (`05_mine_to_mill_demo.html`)
* **Why this demo:** Connects the entire mining chain in one boardroom-legible cockpit — from **Pit Bench & Blast Fragmentation → Crusher & SAG Mill Feed Hardness → Flotation Reagent & Recovery Setpoints → Tailings Grade & Margin Impact** — demonstrating how an agent bridges Deswik/Dispatch, AVEVA PI, and LIMS without replacing any of them.
* **Interactive Scenarios (Presenter-clickable, works 100% offline in Aurora Light/Dark):**
  1. **Hard-Ore / Oxidised Zone Transition (Bench 4B):** Detects rising Bond Work Index + oxidised gangue from blast-hole assays 4 hours before crusher arrival; recommends SAG speed, ball-charge water, and collector dosing adjustments; protects **+1.4% metal recovery** and prevents **SAG overload trip**.
  2. **Post-Blast Ore/Waste Dilution Shift:** Reconciles blast-movement monitors against dig-block polygons; flags 18,000 t of high-grade ore mis-tagged as marginal waste; routes shovel & Dispatch trucks to primary crusher (**+₹11.2 Cr value preserved**).
  3. **TSF Water-Balance & Mill Thickener Spike:** Detects high-slimes feed driving thickener torque & TSF return-water turbidity above GISTM threshold; recommends flocculant trim + cyclone pressure shift with human-in-the-loop sign-off.
* **Deterministic Guardrail:** Every recommendation displays explicit **Confidence / Physics Solver Check** (JKSimMet / mass-balance constraint check), **Human Approval Gate** (Shift Metallurgist / Dispatch Supervisor), and **Immutable Audit Entry**.
