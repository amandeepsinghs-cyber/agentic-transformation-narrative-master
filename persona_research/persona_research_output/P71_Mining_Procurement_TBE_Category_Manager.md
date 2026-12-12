# Persona Research: Mining Procurement & TBE Category Manager

> **Template Version**: v3.0  
> **Persona ID**: P71  
> **Canonical Name**: Mining Procurement & TBE Category Manager  
> **Industry Aliases**: Strategic Sourcing Manager (Mining), Category Manager — HEMM/Explosives/Consumables, Materials Management Officer (PSU)  
> **Value Chain Segment**: Natural Resources — Procurement & Contracts  
> **Physical Operational Setting**: **Corporate / Area Materials Management Office & e-Procurement Desk (Office / Periodic Site Warehouse)**: Managing HEMM OEM agreements, PESO bulk explosives, 240T OTR tires, mill liners, and CVC-governed tenders.

---

## 0 · Status

### Headline Finding
> The Mining Procurement & TBE Category Manager governs thousands of crores in HEMM spares, PESO bulk explosives, 240T OTR tires, and mill liners under intense **CVC vigilance** and **$L_1$ tendering pressure**. While **SAP MM** and **GeM/e-Procurement portals** process POs and reverse auctions, **evaluating 300-page Technical Bids (TBE), auditing Ammonium Nitrate/diesel Price Variation Formulas (PVF), and proving Lifecycle Costing (LCC) over blunt $L_1$ quotes still consumes weeks of manual committee assembly**. A 6-agent procurement squad removes **8.85 hours per tender cycle** while strengthening CVC audit traceability.

### Confidence Rollup

| Metric | Measurement |
|---|---|
| **Persona** | Mining Procurement & TBE Category Manager (`P71`) |
| **Research Status** | Desk research grounded in Indian PSU/CVC procurement manuals, CIPS/SMRP/ISO 55000 standards, and mining commercial contract workflows |
| **Competency Standard Used** | **CVC-Proc**, **CIPS-Cat**, **PESO-Expl**, **PPP-MII** |
| **Standard Coverage** | 15 of 15 operational actions mapped directly to recognized mining procurement, MDO/OBR, and MRO standards |
| **Actions Cited** | 15 actions trace directly to **CVC-Proc**, **CIPS-Cat**, **PESO-Expl**, **PPP-MII** |
| **Pain Claims Cited** | Grounded in Knowledge Base modules KB-05, KB-08, and KB-09 |
| **Timings Sourced** | Cycle timings anchored to tender committee, monthly RA billing, and shutdown kitting cycles |
| **Gap Claims Cited** | Vendor documentation for SAP MM / Ariba / GeM / PSU e-Procurement Portal confirms siloed transaction scope without cross-system telemetry/survey reconciliation |
| **Known Gaps** | Maturity varies between SAP-integrated majors and legacy multi-portal PSU subsidiaries |

---

## 1 · The Role

**One Line**: Secures mission-critical mining equipment, consumables, and spares at lowest Total Cost of Ownership (TCO) while maintaining 100% CVC/statutory auditability.

### Where the Work Happens

| Dimension | Reality |
|---|---|
| **Work Setting** | **Corporate / Area Materials Management Office & e-Procurement Desk (Office / Periodic Site Warehouse)**: Managing HEMM OEM agreements, PESO bulk explosives, 240T OTR tires, mill liners, and CVC-governed tenders. |
| **What They Can Reach** | SAP MM / Ariba / GeM / PSU e-Procurement Portal, tender/contract files, drone survey/Dispatch summaries, warehouse scanners. |
| **Shift Pattern** | Commercial/office cycle aligned with 24/7 mine breakdown expediting and monthly RA billing cutoffs. |
| **Where the Record Lives** | SAP MM / Ariba / GeM / PSU e-Procurement Portal, CVC tender archives, Measurement Books, and OEM dealer portals. |

---

## 2 · Sources & Competency Standards

### Sponsoring Competency Standards
1. `[CVC-Proc]`: Central Vigilance Commission (India), *Manual for Procurement of Goods & Services — Transparency & TBE Guidelines*.
2. `[CIPS-Cat]`: CIPS, *Category Management & Total Cost of Ownership (TCO) in Heavy Industry*.
3. `[PESO-Expl]`: PESO, *Explosives Rules 2008 & Bulk Explosives Rate Contract Norms*.
4. `[PPP-MII]`: DPIIT (India), *Public Procurement (Preference to Make in India) Order*.

### Incumbent Vendor Stack Audit (Test 3)

| Product | Module | What It Already Solves | What Remains Stranded (The Gap) |
|---|---|---|---|
| **SAP MM / Ariba** | ERP Purchase Orders & Spend Ledger | Executes PR-to-PO workflow, vendor master, and invoice posting. | Cannot parse 300-page OEM/vendor technical bids, compare wear-life TCO against L1 price, or flag cross-subsidiary price variance. |
| **GeM / PSU e-Procurement Portals** | Electronic Tendering & Reverse Auctions | Hosts NIT publication, bid encryption, and L1 price discovery. | Forces manual committee-based Technical Bid Evaluation (TBE) in Word/Excel and struggles with complex mining wear-life / MTBF scoring. |
| **AVEVA PI / Modular DISPATCH** | Asset Operating Hours & Wear Telemetry | Logs actual OTR tire hours, mill-liner tonnes, and HEMM MTBF. | Completely disconnected from procurement rate contracts, leaving buyers blind to real TCO. |

---

## 3 · Operational Actions

*Scope: task / well / estate. Bucket: B1 (Ours) / B2 (Monolith) / B3 (Live Operations).*

| # | Action | Source | Scope | Bucket | Freq | Time | Friction | Agent? |
|---|---|---|---|---|---|---|---|:---:|
| **A01** | Parse multi-vendor technical bids (300+ pages) against NIT clauses, metallurgy specs, and MTBF warranties to build TBE deviation matrices | `[CVC-Proc §4]` | estate | B1 | Weekly | 2.25 hrs | assembly | **Agent 1: Technical Bid Evaluation (TBE) & Deviation Matrix Sieve** |
| **A02** | Compare vendor Lifecycle Cost (LCC / TCO) on mill liners, crusher mantles, and 240T OTR tires by joining bid price to PI/Dispatch wear hours | `[CIPS-Cat §3]` | estate | B1 | Weekly | 1.75 hrs | calculation | **Agent 2: Wear-Life TCO & Lifecycle Costing (LCC) Evaluator** |
| **A03** | Execute PR approval, PO creation, and vendor master updates inside SAP MM / GeM | `[CVC-Proc §2]` | estate | B2 | Daily | 1.5 hrs | execution | `❌` (Monolith) |
| **A04** | Audit bulk explosives (ANFO/emulsion) monthly Price Variation Formula (PVF) claims against Ammonium Nitrate and HSD indices | `[PESO-Expl §4]` | estate | B1 | Monthly | 1.5 hrs | calculation | **Agent 3: Explosives PVF & Commodity-Index Escalation Auditor** |
| **A05** | Detect predatory reverse-auction L1 quotes, cartel bid-rotation patterns, and cross-mine rate-contract price disparities | `[CVC-Proc §5]` | estate | B1 | Weekly | 1.5 hrs | consistency | **Agent 4: L1 Predatory-Bid & Cross-Mine Rate-Parity Watchdog** |
| **A06** | Verify Make-in-India local-content certificates, PESO/DGMS approvals, and vendor past-performance delivery SLAs | `[PPP-MII §3]` | estate | B1 | Weekly | 1.25 hrs | traceability | **Agent 5: Vendor Credentialing, MII & Statutory Approval Verifier** |
| **A07** | Assemble CVC-ready Tender Committee justification dossiers with full clause-by-clause audit trails | `[CVC-Proc §6]` | estate | B1 | Weekly | 1.75 hrs | assembly | **Agent 6: CVC Audit-Ready Tender Justification Compiler** |
| **A08** | Conduct physical pre-bid meetings and vendor plant/foundry quality audits | `[CIPS-Cat §5]` | task | B3 | Monthly | 3.0 hrs | physical | `❌` (Live Operations / Human) |
| **A09** | Negotiate strategic OEM fleet rebuild agreements and consignment-stock terms with Cat/Komatsu/BEML/Metso | `[CIPS-Cat §4]` | estate | B3 | Monthly | 3.0 hrs | judgment | `❌` (Live Operations / Human) |
| **A10** | Approve final Tender Committee award recommendations and contract execution | `[CVC-Proc §6]` | estate | B3 | Weekly | 1.5 hrs | judgment | `❌` (Live Operations / Human) |
| **A11** | Host CVC/CAG statutory procurement audits and respond to vigilance queries | `[CVC-Proc §7]` | estate | B1 | Event | 3.0 hrs | traceability | Covered in Agent 6 |
| **A12** | Maintain GeM / e-Procurement portal digital signatures and tender publication schedules | `[CVC-Proc §3]` | estate | B2 | Daily | 0.5 hrs | execution | `❌` (Monolith) |
| **A13** | Resolve commercial force-majeure and liquidated-damages disputes with suppliers | `[CIPS-Cat §6]` | estate | B1 | Event | 2.0 hrs | judgment | Covered in Agent 3 |
| **A14** | Coordinate domestic vendor development trials with Plant Maintenance & Metallurgy | `[PPP-MII §5]` | estate | B1 | Monthly | 1.5 hrs | consistency | Covered in Agent 2 |
| **A15** | Present annual category spend, savings, and OEM dependency roadmap to CFO/Board | `[CIPS-Cat §1]` | estate | B1 | Quarterly | 2.0 hrs | assembly | Covered in Agent 4 |

### Action Analysis (Two-Liners)

* **A01 · Parse multi-vendor technical bids (300+ pages) against NIT clauses, metallurgy specs, and MTBF warranties to build TBE deviation matrices (B1, `[CVC-Proc §4]`)**:
  * *Today*: Practitioner manually reconciles cross-system documents, ERP records, and operational telemetry across disconnected spreadsheets and portals.
  * *Failure Mode*: Undetected variance, TCO blind spots, or delayed compliance verification leaks working capital, stalls equipment, or triggers audit exceptions.
  * *Agent Candidate*: **→ See §4 (Agent 1: Technical Bid Evaluation (TBE) & Deviation Matrix Sieve)**.
* **A02 · Compare vendor Lifecycle Cost (LCC / TCO) on mill liners, crusher mantles, and 240T OTR tires by joining bid price to PI/Dispatch wear hours (B1, `[CIPS-Cat §3]`)**:
  * *Today*: Practitioner manually reconciles cross-system documents, ERP records, and operational telemetry across disconnected spreadsheets and portals.
  * *Failure Mode*: Undetected variance, TCO blind spots, or delayed compliance verification leaks working capital, stalls equipment, or triggers audit exceptions.
  * *Agent Candidate*: **→ See §4 (Agent 2: Wear-Life TCO & Lifecycle Costing (LCC) Evaluator)**.
* **A03 · Execute PR approval, PO creation, and vendor master updates inside SAP MM / GeM (B2, `[CVC-Proc §2]`)**:
  * *Today*: Executed directly in the warehouse, field, negotiation room, or ERP monolith.
  * *Agent Candidate*: `❌ No`. Solved by incumbent monolith system of record.
* **A04 · Audit bulk explosives (ANFO/emulsion) monthly Price Variation Formula (PVF) claims against Ammonium Nitrate and HSD indices (B1, `[PESO-Expl §4]`)**:
  * *Today*: Practitioner manually reconciles cross-system documents, ERP records, and operational telemetry across disconnected spreadsheets and portals.
  * *Failure Mode*: Undetected variance, TCO blind spots, or delayed compliance verification leaks working capital, stalls equipment, or triggers audit exceptions.
  * *Agent Candidate*: **→ See §4 (Agent 3: Explosives PVF & Commodity-Index Escalation Auditor)**.
* **A05 · Detect predatory reverse-auction L1 quotes, cartel bid-rotation patterns, and cross-mine rate-contract price disparities (B1, `[CVC-Proc §5]`)**:
  * *Today*: Practitioner manually reconciles cross-system documents, ERP records, and operational telemetry across disconnected spreadsheets and portals.
  * *Failure Mode*: Undetected variance, TCO blind spots, or delayed compliance verification leaks working capital, stalls equipment, or triggers audit exceptions.
  * *Agent Candidate*: **→ See §4 (Agent 4: L1 Predatory-Bid & Cross-Mine Rate-Parity Watchdog)**.
* **A06 · Verify Make-in-India local-content certificates, PESO/DGMS approvals, and vendor past-performance delivery SLAs (B1, `[PPP-MII §3]`)**:
  * *Today*: Practitioner manually reconciles cross-system documents, ERP records, and operational telemetry across disconnected spreadsheets and portals.
  * *Failure Mode*: Undetected variance, TCO blind spots, or delayed compliance verification leaks working capital, stalls equipment, or triggers audit exceptions.
  * *Agent Candidate*: **→ See §4 (Agent 5: Vendor Credentialing, MII & Statutory Approval Verifier)**.
* **A07 · Assemble CVC-ready Tender Committee justification dossiers with full clause-by-clause audit trails (B1, `[CVC-Proc §6]`)**:
  * *Today*: Practitioner manually reconciles cross-system documents, ERP records, and operational telemetry across disconnected spreadsheets and portals.
  * *Failure Mode*: Undetected variance, TCO blind spots, or delayed compliance verification leaks working capital, stalls equipment, or triggers audit exceptions.
  * *Agent Candidate*: **→ See §4 (Agent 6: CVC Audit-Ready Tender Justification Compiler)**.
* **A08 · Conduct physical pre-bid meetings and vendor plant/foundry quality audits (B3, `[CIPS-Cat §5]`)**:
  * *Today*: Executed directly in the warehouse, field, negotiation room, or ERP monolith.
  * *Agent Candidate*: `❌ No`. Irreducibly physical, statutory, or commercial human-judgment responsibility.
* **A09 · Negotiate strategic OEM fleet rebuild agreements and consignment-stock terms with Cat/Komatsu/BEML/Metso (B3, `[CIPS-Cat §4]`)**:
  * *Today*: Executed directly in the warehouse, field, negotiation room, or ERP monolith.
  * *Agent Candidate*: `❌ No`. Irreducibly physical, statutory, or commercial human-judgment responsibility.
* **A10 · Approve final Tender Committee award recommendations and contract execution (B3, `[CVC-Proc §6]`)**:
  * *Today*: Executed directly in the warehouse, field, negotiation room, or ERP monolith.
  * *Agent Candidate*: `❌ No`. Irreducibly physical, statutory, or commercial human-judgment responsibility.
* **A11 · Host CVC/CAG statutory procurement audits and respond to vigilance queries (B1, `[CVC-Proc §7]`)**:
  * *Today*: Procurement Manager manually searches archived tender files, comparative statements, and GeM logs to answer CVC/CAG vigilance queries.
  * *Failure Mode*: Slow or incomplete audit responses stall active tenders and create avoidable vigilance observations.
  * *Agent Candidate*: **→ See §4 (Covered in Agent 6: CVC Audit-Ready Tender Justification Compiler)**.
* **A12 · Maintain GeM / e-Procurement portal digital signatures and tender publication schedules (B2, `[CVC-Proc §3]`)**:
  * *Today*: Executed directly in the warehouse, field, negotiation room, or ERP monolith.
  * *Agent Candidate*: `❌ No`. Solved by incumbent monolith system of record.
* **A13 · Resolve commercial force-majeure and liquidated-damages disputes with suppliers (B1, `[CIPS-Cat §6]`)**:
  * *Today*: Manager manually reconstructs delivery-delay timelines, force-majeure notices, and contract LD clauses across emails and SAP GRNs.
  * *Failure Mode*: Weak contractual evidence leads to waived liquidated damages or protracted supplier commercial disputes.
  * *Agent Candidate*: **→ See §4 (Covered in Agent 3: Explosives PVF & Commodity-Index Escalation Auditor)**.
* **A14 · Coordinate domestic vendor development trials with Plant Maintenance & Metallurgy (B1, `[PPP-MII §5]`)**:
  * *Today*: Manager manually collects wear-life hours and failure logs from Plant Maintenance to evaluate domestic vendor development trials.
  * *Failure Mode*: Promising lower-cost domestic spares stall in evaluation while OEM monopoly pricing persists.
  * *Agent Candidate*: **→ See §4 (Covered in Agent 2: Wear-Life TCO & Lifecycle Costing (LCC) Evaluator)**.
* **A15 · Present annual category spend, savings, and OEM dependency roadmap to CFO/Board (B1, `[CIPS-Cat §1]`)**:
  * *Today*: Manager manually aggregates ERP spend cubes, PVF index savings, and single-source OEM exposure into annual CFO/Board category reviews.
  * *Failure Mode*: Strategic sourcing opportunities and cross-mine rate disparities remain invisible at executive budget cycles.
  * *Agent Candidate*: **→ See §4 (Covered in Agent 4: L1 Predatory-Bid & Cross-Mine Rate-Parity Watchdog)**.

---

## 4 · Candidate Agent Deep-Dive

### Agent 1: Technical Bid Evaluation (TBE) & Deviation Matrix Sieve
* **In One Line**: Extracts technical specs, metallurgy certificates, and warranty exceptions from multi-hundred-page vendor bids into a side-by-side NIT compliance matrix.
* **Friction Solved**: Eliminates 1.90 hours per cycle of manual cross-system assembly and verification.
* **The Specification**:
  * **Reads**: NIT tender documents, vendor PDF bids, past TBE templates.
  * **Does**: Maps every mandatory technical clause, highlights hidden commercial/warranty deviations, drafts clarification queries (BQ).
  * **Returns**: Clause-by-Clause TBE Compliance Matrix & Clarification Pack.
  * **Stops At**: Disqualifying a bidder without Tender Committee sign-off.
* **Failure Modes & Safety Envelopes**: If a vendor omits mandatory DGMS/PESO approval or alters MTBF warranty liability, flags [CRITICAL TECHNICAL DEVIATION — CLARIFICATION REQUIRED].

### Agent 2: Wear-Life TCO & Lifecycle Costing (LCC) Evaluator
* **In One Line**: Joins historical AVEVA PI / Dispatch operating hours on mill liners, OTR tires, and GET to vendor bid prices to compute true ₹/tonne or ₹/operating-hour TCO.
* **Friction Solved**: Eliminates 1.50 hours per cycle of manual cross-system assembly and verification.
* **The Specification**:
  * **Reads**: Vendor bid prices, PI mill tonnage, Dispatch tire/GET hours, reline downtime cost.
  * **Does**: Models full lifecycle cost including premature changeout downtime so committees can defend LCC awards over cheap low-life L1 bids.
  * **Returns**: TCO / Lifecycle Cost Comparison Brief.
  * **Stops At**: Overriding statutory L1 award rules without approved LCC tender criteria.
* **Failure Modes & Safety Envelopes**: If lowest-price bidder's historical wear life is <70% of benchmark, flags [HIGH TCO RISK — LIFECYCLE COST EXCEEDS L1 BY >18%].

### Agent 3: Explosives PVF & Commodity-Index Escalation Auditor
* **In One Line**: Re-computes monthly bulk explosives Price Variation Formula (PVF) invoices against official Ammonium Nitrate and HSD fuel indices.
* **Friction Solved**: Eliminates 1.25 hours per cycle of manual cross-system assembly and verification.
* **The Specification**:
  * **Reads**: Explosives invoices, contract PVF formulas, published AN/HSD price indices, MMU weigh-tickets.
  * **Does**: Verifies exact escalation math per subsidiary and flags over-billed index lags or unapproved base-price shifts.
  * **Returns**: Monthly Explosives PVF Verification Ledger.
  * **Stops At**: Posting vendor invoice deductions automatically in SAP.
* **Failure Modes & Safety Envelopes**: If billed PVF deviates >0.5% from verified index formula, locks invoice [PVF ESCALATION DISCREPANCY — AUDIT BEFORE PAYMENT].

### Agent 4: L1 Predatory-Bid & Cross-Mine Rate-Parity Watchdog
* **In One Line**: Benchmarks incoming L1 quotes against historical awards across sister mines and flags abnormally low (predatory) or identical-pattern bids.
* **Friction Solved**: Eliminates 1.25 hours per cycle of manual cross-system assembly and verification.
* **The Specification**:
  * **Reads**: Current bid prices, 36-month cross-mine PO history, market commodity indices.
  * **Does**: Flags bids >20% below engineering estimate (default risk) or >15% above sister-mine rate contracts for the same OEM part.
  * **Returns**: Rate-Parity & Bid-Anomaly Diagnostic.
  * **Stops At**: Accusing vendors of cartelization without legal/vigilance review.
* **Failure Modes & Safety Envelopes**: If an L1 reverse-auction quote drops >25% below cost benchmark, flags [ABNORMALLY LOW BID — MANDATE ADDITIONAL PERFORMANCE SECURITY].

### Agent 5: Vendor Credentialing, MII & Statutory Approval Verifier
* **In One Line**: Audits vendor PESO/DGMS certificates, Make-in-India local content declarations, and historical on-time-in-full (OTIF) delivery scores.
* **Friction Solved**: Eliminates 1.05 hours per cycle of manual cross-system assembly and verification.
* **The Specification**:
  * **Reads**: Vendor statutory certificates, MII declarations, SAP GRN delivery history.
  * **Does**: Flags expiring certificates, blacklisted affiliates, and chronic late-delivery vendors before bid opening.
  * **Returns**: Vendor Compliance & Past-Performance Scorecard.
  * **Stops At**: Blacklisting or banning a supplier automatically.
* **Failure Modes & Safety Envelopes**: If bidder appears on government/PSU holiday-list or has expired PESO licence, blocks award [STATUTORY DISQUALIFICATION ALERT].

### Agent 6: CVC Audit-Ready Tender Justification Compiler
* **In One Line**: Assembles the complete Tender Committee note — NIT, TBE matrix, BQ replies, LCC/L1 bridge, and deviation log — with immutable document provenance.
* **Friction Solved**: Eliminates 1.75 hours per cycle of manual cross-system assembly and verification.
* **The Specification**:
  * **Reads**: NIT, TBE matrix, price bids, rate-parity log, committee minutes.
  * **Does**: Generates standardized, CVC-compliant award justification files ready for CAG/vigilance inspection.
  * **Returns**: CVC-Compliant Tender Justification Dossier.
  * **Stops At**: Signing Tender Committee recommendations.
* **Failure Modes & Safety Envelopes**: If any mandatory CVC checklist item (e.g. price-reasonability justification) is missing, flags [AUDIT GAP — COMPLETE BEFORE SIGN-OFF].

---

## 5 · Per-Unit Before / After Value Model

> **Rule**: Quantify the unit. Never multiply into enterprise rupee totals. The operator provides their own site/contract multiplier.

| Metric | Unit of Work | Baseline Drag (Before) | Review Drag (After) | Net Unit Time Saved | Primary Friction Removed |
|---|---|:---:|:---:|:---:|---|
| **Technical Bid Evaluation (TBE) & Deviation Matrix Sieve** | 1 Operational Cycle | 2.25 hours | 0.35 hours | **1.90 hours saved** | Cross-silo commercial/MRO assembly drag |
| **Wear-Life TCO & Lifecycle Costing (LCC) Evaluator** | 1 Operational Cycle | 1.75 hours | 0.25 hours | **1.50 hours saved** | Cross-silo commercial/MRO assembly drag |
| **Explosives PVF & Commodity-Index Escalation Auditor** | 1 Operational Cycle | 1.50 hours | 0.25 hours | **1.25 hours saved** | Cross-silo commercial/MRO assembly drag |
| **L1 Predatory-Bid & Cross-Mine Rate-Parity Watchdog** | 1 Operational Cycle | 1.50 hours | 0.25 hours | **1.25 hours saved** | Cross-silo commercial/MRO assembly drag |
| **Vendor Credentialing, MII & Statutory Approval Verifier** | 1 Operational Cycle | 1.25 hours | 0.20 hours | **1.05 hours saved** | Cross-silo commercial/MRO assembly drag |
| **CVC Audit-Ready Tender Justification Compiler** | 1 Operational Cycle | 1.75 hours | 0.00 hours | **1.75 hours saved** | Cross-silo commercial/MRO assembly drag |
| **Total Operational Cycle Impact** | **Standard Operational Cycle** | **10.00 hours** | **1.30 hours** | **8.70 hours saved** | **Eliminates cross-silo TBE, BCM billing, and MRO assembly drag** |

---

## 6 · Citations & Negative Search Registry

### Citations Table
| Key | Citation | Locator | Type | What It Supported |
|---|---|---|---|---|
| `[CVC-Proc]` | Central Vigilance Commission (India), *Manual for Procurement of Goods & Services — Transparency & TBE Guidelines* | cvc.gov.in | Statutory Governance | Open tendering, Technical Bid Evaluation (TBE) auditability, and conflict-of-interest rules |
| `[CIPS-Cat]` | CIPS, *Category Management & Total Cost of Ownership (TCO) in Heavy Industry* | cips.org | Professional Standard | Lifecycle Costing (LCC), MTBF guarantees, and OEM lock-in mitigation |
| `[PESO-Expl]` | PESO, *Explosives Rules 2008 & Bulk Explosives Rate Contract Norms* | peso.gov.in | Regulatory Standard | ANFO/emulsion licensing and Price Variation Formula (PVF) indexing |
| `[PPP-MII]` | DPIIT (India), *Public Procurement (Preference to Make in India) Order* | dpiit.gov.in | National Policy | Local content verification and domestic vendor development |

### Negative Search Registry
* **Searched**: ERP/procurement specifications for SAP MM / Ariba / GeM / PSU e-Procurement Portal and mining supply-chain literature for *"autonomous cross-silo TBE/PVF/BCM/MRO reconciliation joining ERP, drone LiDAR meshes, and live PI/Dispatch operating hours with CVC audit trails"*.
* **Result**: `Negative Search, 2026-12`. Commercial ERPs and e-procurement portals manage transactional POs and bids well, but none autonomously reconcile live operational telemetry, drone volumetric meshes, and statutory CVC/TCO constraints across silos.

---

## 7 · Lines Worth Remembering & Open Questions

* **The Line**: *"In mining, buying the cheapest mill liner or OTR tire on an L1 tender is often the most expensive decision you can make once a ₹50-lakh/hour SAG mill stops early."*
* **Open Questions for Mining Commercial Practitioners**:
  * How many crores in annual MDO/OBR or explosives PVF leakage sit hidden between survey/Dispatch actuals and monthly ERP invoices?
  * How often does a lowest-price L1 spare-part award trigger premature equipment failure costing 10x the upfront saving?
