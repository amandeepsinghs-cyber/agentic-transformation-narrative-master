# KB-08 · OT/IT Architecture, Incumbent Monoliths & The 8 End-to-End Workflows

> **Module:** `KB-08` · **Status:** Consolidated (Round 1 + Round 2)  
> **Provenance:** Primary Architecture Standard (ISA99 / Purdue Model) + Web-Search Synthesis of SAP Mining (IS-MIN), AusIMM, Wipro SIC, Fortinet/Honeywell/Industrial Cyber OT security, and Private 5G/Edge AI studies.

---

## 1. The Mining Digital Spine (`Monoliths + Agents`)
```
[Geology / Resource]     [Mine Planning]       [Fleet & Execution]       [Plant / Historian]       [Enterprise & Logistics]
  acQuire / Leapfrog  →   Deswik / Whittle  →   Modular DISPATCH /    →    AVEVA PI / DCS /     →   SAP PM/MM/TM · GeM ·
  Datamine / Vulcan       SHOTPlus / Slide3     Cat MineStar               LIMS / CEMS              FOIS · IsoMetrix
```

## 2. The 8 Cross-Functional Workflows Where Handoffs Break
1. **W1 · Exploration-to-Reserve & F1/F2/F3 Reconciliation** (`acQuire/LIMS → Leapfrog → Datamine/Vulcan → GC → Mill`)
2. **W2 · Mine-to-Mill & Short Interval Control (2–4 hr SIC)** (`Leapfrog/MWD → Deswik/SHOTPlus → BMM → DISPATCH → PI/DCS`)
3. **W3 · TSF & Geotechnical TARP / GISTM OMS** (`Piezometers + InSAR + Slope Radar + Rainfall + Thickener PI → OMS TARP → EoR/ITRB`)
4. **W4 · Smelter Thermal & Environmental Integrity** (`LIMS + PI Voltage/Superheat + IR Thermography + Grid + CEMS → DCS`)
5. **W5 · Procurement, Technical Bid Evaluation (TBE) & MRO Critical Spares** (`SAP PM/RCM → RFQ/GeM → TBE Compliance → L1/LCC → CVC → Warehouse`)
6. **W6 · MDO & Overburden Removal (OBR) Measurement & Billing** (`Drone/LiDAR BCM + DISPATCH Trips + Swell Factor + PVF Diesel/AN → SAP`)
7. **W7 · Pit-to-Port Evacuation, FOIS Rake Allotment & Demurrage** (`FMC/RLS → Blend → Rake Indent → FOIS/e-RR → 3–6 hr Free Time → CIMFR → Port Laycan`)
8. **W8 · Shift Command, Contractor Competency & DGMS Statutory Governance** (`Biometric/VTC + PTW/SIMOPS + IsoMetrix + Statutory Registers → 07:00 Huddle → DGMS/IBM`)

## 3. Remote Mine Edge AI, Private 5G & Purdue Model Cybersecurity
Remote mines operate on intermittent Starlink/VSAT links and harsh physical environments where pure cloud-only architectures fail and OT-aware ransomware poses existential risk:
* **Private 5G / LTE Backbone:** Provides deterministic, ultra-reliable low-latency wireless (URLLC) in dense metal pits and underground headings where Wi-Fi/public cellular fail.
* **Purdue Model Enforcement:**
  * **Levels 0–1 (PLCs/DCS/Sensors):** Zero direct external connectivity.
  * **Level 2 (Edge AI Nodes — e.g., Google Distributed Cloud Edge):** Containerized, micro-segmented AI inference running locally even during complete WAN blackouts, backed by TPM hardware root-of-trust and cryptographically signed model weights.
  * **Level 3 (Site SCADA/Historian + Local Immutable Backups):** On-site air-gapped immutable backups enabling rapid PLC/HMI recovery from OT ransomware without multi-terabyte WAN downloads.
  * **Level 3.5 (Industrial DMZ):** Unidirectional data diodes / stateful firewalls terminating all site-to-cloud traffic; **store-and-forward** encrypted buffering for WAN drops; **Just-In-Time (JIT) MFA bastion access** eliminating persistent vendor VPN backdoors.
* **Direct Link to Google Cloud Story:** Maps 1-to-1 onto Build Slide `10_architecture` ("Build the agent once, run it where your data and your plant are — Cloud, On-Premises, or Air-Gapped via Google Distributed Cloud").
