# CEO_REFINEMENT_PLAN.md — Making the Natural Resources Narrative Boardroom-Ready

> **Repository:** `agentic-transformation-narrative-master` (`Mining_Narrative`)  
> **Audience:** CMD / CEO, CFO, COO, Chief Geologist / Metallurgist, CIO/CISO of Indian & Global Mining & Metals Enterprises  
> **Standard:** Every slide must pass the **CEO 5-Second Test** — one unmistakable headline, one visual proof, ≤20 words per supporting card, zero O&G terminology leaks on the Natural Resources track, and 100% Aurora visual fidelity.

---

## 1. What Separates a "Research Deck" From a CEO-Ready Narrative

| Dimension | Current State | CEO-Ready Target |
|---|---|---|
| **Opening & Close Cohesion (`00`, `01`, `12`, `16`)** | `page_00` says *"India's Energy Security"*; `why_business_conversation` says *"cost per barrel"* and *"refinery yield"* even on the Natural Resources track; Build governance slide has O&G-only scenarios. | **100% domain-adaptive opening & close:** Selecting `Natural Resources & Mining` dynamically adapts Slide `00` headline, Slide `01` four-pillar metrics (*cost/tonne, mill/smelter OEE, TSF/GISTM & DGMS, metallurgical recovery*), and surfaces a Mining/TSF/Purdue L3.5 governance scenario on Slide `12`. |
| **Boardroom Scannability (Track D `01`–`05`)** | Rich research density, but several cards carry 30–45 words of dense prose that slow executive reading on a 75" screen. | **Crisp executive altitude:** Monumental headline → 1 visual proof → 3–4 scannable cards (≤20 words each) → bottom-line *"So What"* + discreet source footer + embedded presenter speaker notes. |
| **P&L & Enterprise Value Framing** | Numbers sit across separate cards without explicit CFO/EV-EBITDA framing. | Explicitly tie operational levers to **EBITDA & 4x–8x EV/EBITDA**, **working capital** (MRO/MDO), **export margin defense** (EU CBAM 15–22%), and **license to operate** (GISTM/DGMS). |
| **Source & Citation Hygiene** | Sources live in `knowledge_base/MASTER_SOURCE_REGISTRY.md` but need crisp slide-level attribution. | Every Track D data slide carries a clean, single-line mono source footer (`IEA · McKinsey · Ministry of Mines · ICMM/GTMI · AusIMM`). |
| **Persona & Workforce Polish (`P56`–`P73`)** | All 18 roles pass `validate_dossier.py` and render on `persona_map.html`, but still show monogram initials and templated two-liners. | Verify clean 7-group rendering on `persona_map.html?domain=natural_resources`; schedule bespoke portrait generation & practitioner formula deepening as Phase B2. |
| **Visual & Dark/Light Mode QA** | Programmatic link/token checks pass (`0` errors); no overlap/viewport verification yet. | Ensure zero floating-dock overlap, crisp Light & Dark mode contrast (`--amber-ink`, `--cat-1..5`), and clean responsive behavior at `1440×900` and `1280×720`. |

---

## 2. Step-by-Step Execution Sequence

| Step | Scope | Exact Files | Status |
|---|---|---|---|
| **Step 1** | **Domain-Adaptive Shared Opening (`00` & `01`)** — Eliminate O&G-only copy leaks when Natural Resources is selected while preserving O&G tracks intact. | `working_deck/pages/page_00.html`, `working_deck/pages/why_business_conversation.html` | Done |
| **Step 2** | **Executive Scannability, Source Footers & Speaker Notes on Track D (`01`–`05`)** — Tighten card copy to boardroom altitude, add crisp source footers, and embed 30-second CEO speaker notes on every slide. | `working_deck/natural_resources/01_capital_reality.html` .. `05_mine_to_mill_demo.html` | Done |
| **Step 3** | **Mining Governance & Close Alignment (`12` & `16`)** — Add a Natural Resources TSF/Purdue L3.5 governance scenario to `page_04_govern.html` and verify `page_08_100_days.html` reads cleanly for mining executives. | `working_deck/build/page_04_govern.html`, `working_deck/build/page_08_100_days.html` | Done |
| **Step 4** | **Full QA Verification, Commit & Push** — Re-run link, numbering, Aurora-token, and dossier checks across all 34 active HTML pages, commit with `.githooks/pre-commit`, and push to `origin/main`. | All active pages + `git push origin main` | Done |
| **Step 5** | **Flagship Portraits & Live GitHub Pages Deployment** — Added photorealistic editorial portraits for flagship Natural Resources roles (`P65`, `P71`), updated Briefing Map avatar strip (`71 roles, mapped`), and enabled HTTPS GitHub Pages on `main / (root)`. | `personas/avatars/`, `index.html`, GitHub Pages | Done |

---

## 3. Executive Dry-Run Pacing Guide (15-Minute CEO Briefing)
1. **Min 0–2 (`00` → `01`):** Select *Natural Resources & Mining* → Frame AI as a business multiplier across Productivity, Uptime, Integrity, and Recovery.
2. **Min 2–5 (`02`):** **The AI–Minerals Flywheel** — AI chips & data centers need copper/gallium/silicon; greenfield takes 10–15 yrs; toggle **Global ↔ India** to hit Coal GCV, Steel 300 MTPA, MDO/CVC procurement, and EU CBAM.
3. **Min 5–7 (`03`):** **Swiss Cheese & Real Case Studies** — Brumadinho/GISTM, Bingham Canyon, Smelter Potline Freeze, Mine-to-Mill dilution → click **Fortified** to show how agents seal each seam.
4. **Min 7–9 (`04` → `05`):** **The Mining Talent Cliff** (86% recruiting crisis, 71% production hit, India DGMS/UG paradox) → **8 Cross-System Workflows** (`Leapfrog → Deswik → DISPATCH → PI → SAP/FOIS`) running even offline at Purdue L3.5.
5. **Min 9–12 (`06`):** **Live Cockpit Demo** — Click through Hard-Ore SAG Transition, Post-Blast BMM Dilution, and TSF/FOIS Shield with Human Approval Gate.
6. **Min 12–15 (`07` → `08` → `12` → `16`):** From 1 agent to 18 mining roles on the Persona Map → Governed Architecture → **100-Day Proof of Value Ask**.
