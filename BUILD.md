# BUILD.md — Agentic Transformation Narrative Master (4-Track Edition)

> **Repository:** `agentic-transformation-narrative-master`  
> **Scope:** Energy & Natural Resources Executive Briefing (`00`–`16`) — **Upstream**, **Midstream**, **Downstream**, and **Track D: Natural Resources (Metals & Mining)**  
> **Design Standard:** Google Cloud **Aurora** (`assets/aurora.css`, `assets/build.css`, `GEMINI_ENTERPRISE_BRAND_GUIDELINES.md`)  
> **North Star Thesis:** *Agents that solve real problems in real operations.* (`persona_research/NORTH_STAR.md`) — Latent Defect → Holes Align → Critical Failure → Business Risk → Growth Impeded.

---

## 1. Master Journey Architecture (`00`–`16`)

```mermaid
flowchart TD
    S00["00 · Executive Overview (4-Domain Selector)"] --> S01["01 · Agentic Transformation Is a Business Multiplier (4 Pillars)"]
    S01 --> A["Track A: Upstream (02–06)<br/>Aurora Blue · Sagar Drishti Demo"]
    S01 --> B["Track B: Midstream (02–06)<br/>Aurora Purple · Gas Supply Decision Agent"]
    S01 --> C["Track C: Downstream (02–06)<br/>Aurora Green · FCC Agentic Optimisation"]
    S01 --> D["Track D: Natural Resources (02–06)<br/>Aurora Yellow · Mine-to-Mill Recovery Cockpit"]
    A & B & C & D --> S07["07 · From One Agent to an Agentic Organisation"]
    S07 --> S08["08 · Persona Map (Interactive Vulnerability Board · 4 Domains)"]
    S08 --> S09["09 · How Agents Are Built"]
    S09 --> S10["10 · Architecture"]
    S10 --> S11["11 · Model Choice"]
    S11 --> S12["12 · Governance"]
    S12 --> S13["13 · Where People Meet the Agent"]
    S13 --> S14["14 · Structural Resilience"]
    S14 --> S15["15 · Why Google (Full AI Stack + Gartner)"]
    S15 --> S16["16 · 100 Days to Proof of Value"]
```

---

## 2. The 5 Deep-Research Streams (Natural Resources & Mining)

Every claim, persona, monolith boundary, and value anchor in Track D must trace to these five research artifacts in `natural_resources_research/`:

| ID | Artifact | Objective | Feeds Into | Status |
|---|---|---|---|---|
| **DR-1** | `natural_resources_research/DR1_CAPITAL_REALITY.md` | Global & India metals/mining macro (iron ore, coal, zinc/lead, copper, bauxite/aluminium, critical minerals): ore-grade decline, stripping ratios, capex intensity, unplanned mill/smelter/haulage downtime, critical-mineral security. | `working_deck/natural_resources/01_capital_reality.html` | Done |
| **DR-2** | `natural_resources_research/DR2_BARRIERS_AND_CHAINS.md` | Swiss Cheese failure chains: TSF failures (GISTM), pit-wall/slope instability, underground strata/ventilation/methane, mine-to-mill grade dilution, smelter potline/furnace freeze-ups. | `working_deck/natural_resources/02_swiss_cheese.html`, `04_plug_is_an_agent.html` | Done |
| **DR-3** | `natural_resources_research/DR3_WORKFORCE_CREW_CHANGE.md` | Mining talent cliff: retiring geologists, mine planners, metallurgists, geotechnical & DGMS-certified managers; falling enrollments; remote-site attrition; tacit knowledge trapped in shift books, core logs, and spreadsheets. | `working_deck/natural_resources/03_great_crew_change.html` | Done |
| **DR-4** | `natural_resources_research/DR4_STANDARDS_AND_MONOLITHS.md` | Competency standards (JORC, NI 43-101, UNFC, DGMS, AusIMM, ICMM, GISTM) & incumbent monolith inventory (Leapfrog, Datamine, Deswik, Vulcan, Modular Dispatch, MineStar, AVEVA PI, AspenTech, SAP PM/Maximo, LIMS). | `persona_research/persona_research_output/P56..P70.md`, `persona_registry.json` | Done |
| **DR-5** | `natural_resources_research/DR5_VALUE_MODEL_AND_DEMO.md` | Published unit economics for `data/value_model.js` (Human Capital, critical-path Asset Capital, Asset Risk across Productivity / Uptime / Integrity / Recovery) + Flagship Demo specification (Mine-to-Mill Grade & Recovery Optimisation Cockpit). | `data/value_model.js`, `data/live_agents.js`, `working_deck/natural_resources/05_mine_to_mill_demo.html` | Done |

---

## 3. Natural Resources Persona Roster (`P56`–`P70`, 15 Roles · 225 Actions · 92 Agents)

Authored to `persona_research/PERSONA_TEMPLATE v3.md` (15 actions each, 3-test scoring, citations, `Reads`/`Stops at` boundaries) and validated via `scripts/validate_dossier.py` (total estate: **68 personas · 1,023 actions · ₹4,738 Cr/yr**):

| Group | IDs & Roles |
|---|---|
| **Exploration & Resource Geology** | `P56` Mineral Exploration Geologist · `P57` Resource Geologist (JORC/UNFC Competent Person) · `P58` Grade Control Geologist |
| **Mine Planning & Geotechnical** | `P59` Mine Planning Engineer (Short & Long Term) · `P60` Geotechnical & Slope Stability Engineer · `P61` Drill & Blast Engineer |
| **Mine Operations & Fleet** | `P62` Mine Manager (DGMS Statutory Head) · `P63` Pit Dispatch & Fleet Controller · `P64` Underground Ventilation & Strata Control Engineer |
| **Processing & Metallurgy** | `P65` Concentrator / Mill Metallurgist · `P66` Smelter & Refining Process Engineer · `P67` Assay & Laboratory Quality Manager |
| **Tailings, HSE & ESG** | `P68` Tailings Storage Facility (TSF) Engineer · `P69` Mine Safety & DGMS Compliance Officer |
| **Supply Chain & Commercial** | `P70` Ore Blending & Mine-to-Port Logistics Scheduler |

---

## 4. Exact Code & Data Touchpoints

| Phase | Files to Create / Update | Purpose |
|---|---|---|
| **Phase 0** | `BUILD.md`, `index.html`, `working_deck/**/*.html` | Clean fork, `.githooks/pre-commit`, fix `STAGE NN` / `index.html` numbering drift & prototype `<title>` tags |
| **Phase 1** | `natural_resources_research/DR1..DR5.md`, `persona_research/persona_research_output/P54..P68.md` | Deep research corpus + 15 validated v3 persona dossiers |
| **Phase 2** | `persona_research/persona_registry.json`, `data/value_model.js`, `data/live_agents.js`, `scripts/extract_persona_research.py`, `scripts/build_matrix.js` | Register `"natural_resources"` domain, regenerate `data/persona_research.json`, `data/personas/P*.js`, `working_deck/data/matrix.js`, add avatars & sector photo |
| **Phase 3** | `working_deck/natural_resources/01_capital_reality.html` .. `05_mine_to_mill_demo.html` | 5 Aurora-compliant Track D slides + interactive Mine-to-Mill Recovery Cockpit |
| **Phase 4** | `index.html`, `working_deck/pages/page_00.html`, `working_deck/pages/why_business_conversation.html`, `working_deck/bridge/06_one_to_many.html`, `working_deck/persona_map.html`, `personas/dossier.html` | Wire 4th column (Aurora Yellow `--g-yellow` / `--yellow-ink`), 4th domain pill, routing, board filter & dossier tabs |
| **Phase 5** | `scripts/validate_dossier.py`, `scripts/smoke_board.py`, link/Aurora audit | Zero broken links, all dossiers pass v3 validation, all 4 domains pass smoke checks, `.githooks/pre-commit` clean |

---

## 5. Non-Negotiable Quality & Brand Rules
1. **Aurora Only:** `#3186FF` (Upstream), `#4B31E3` (Midstream), `#00AF57` (Downstream), `#FEC700` + `--yellow-ink` (Natural Resources), `#FC413D` (Safety/Hard Stop). Flat `#F8F9FC` / `#121317` surfaces; no gradient backgrounds or gradient headline text on new slides.
2. **Generic Pitch:** No client names on any slide; published operator anchors live only in `data/value_model.js`.
3. **Monoliths + Agents:** Every agent sits *above* or *between* incumbent monoliths (Leapfrog, Deswik, Dispatch, PI, SAP) — never duplicates them.
4. **No Confidential Material:** `.githooks/pre-commit` must stay enabled (`git config core.hooksPath .githooks`) before any commit to GitHub.
