# KB-09 · Mining Unit Economics & Value-Model Anchors

> **Module:** `KB-09` · **Status:** Consolidated (Round 1 + Round 2)  
> **Provenance:** Web-Search Synthesis of mining engineering cost benchmarks, HZL disclosures, and metallurgical/processing valuation studies. For use as transparent, client-overridable anchors in future `data/value_model.js` modeling.

---

## 1. Core Unit Economics Benchmarks
| Asset / Lever | Published Benchmark Range | Economic Mechanism & Cost Breakdown |
|---|---|---|
| **Large Haul Truck (Cat 797 / Komatsu 930E)** | **$150–$400+ / operating hour** | Fuel/Energy 30–40% · Maintenance/Parts 30–35% · OTR Tires 15–20% · Operator Labor 10–15% |
| **SAG Mill Unplanned Downtime** | **$10,000–$100,000+ / hour** | Critical-path plant bottleneck; halts downstream flotation/leaching revenue while fixed overhead continues |
| **+1% Metallurgical Recovery** | **Drops straight to EBITDA** | Near-zero extra variable cost. Example: 10 MTPA @ 2 g/t Au (85% base) → +1% = ~6,430 oz ≈ **~$12.8M/yr** at $2,000/oz |
| **EV / EBITDA Valuation Multiple** | **4x – 8x** | Every $10M in sustainable recovery/uptime EBITDA adds **$40M–$80M** in enterprise value |
| **Underground Ventilation Power** | **30%–40% of total UG mine energy** | Cut via Ventilation-on-Demand (VoD) and BEV/diesel-electric fleets |
| **Paste Backfill Stope Recovery** | **>94% extraction ratio** | Proven at HZL Rampura Agucha / Sindesar Khurd; enables top-down sequencing & cuts surface tailings liability |
| **Smelter Potline Freeze** | **Tens to hundreds of millions USD** | $100k+/hr downtime + full manual chisel-out & carbon-lining rebuild across hundreds of cells |
| **Port Capesize Vessel Demurrage** | **$30,000–$50,000+ / day** | Triggered by missed laycans, slow siding loading (>3–6 hr rail free time), or monsoon/IMSBC delays |
| **EU CBAM Export Margin Hit (India)** | **15%–22% pricing/margin pressure** | Penalizes unverified/high-carbon BF-BOF steel & coal-powered aluminium exports to the EU |

## 2. Value-Modeling Discipline (Inherited From `data/value_model.js`)
1. **Quantify the unit; never fabricate enterprise multipliers inside dossiers.**
2. **Three strictly non-overlapping terms:** Human Capital (hours × loaded rate) + Asset Capital (critical-path physical asset hours/tonnes ONLY — zeros are load-bearing!) + Asset Risk (expected annual loss avoided, `alpha * beta <= 0.18`).
3. **Every lever rolls up to the deck's 4 canonical pillars:** Productivity · Uptime · Integrity · Recovery.
