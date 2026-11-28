# ForgeSense

> **Automated Life Cycle Assessment (LCA) and Environmental Compliance Platform for Indian Metallurgy, Mining & Steel Enterprises**
> Strict Adherence to SEBI BRSR Core (Principle 6), ISO 14040/14044, Ministry of Steel Green Tech Guidelines, and EU CBAM Regulation (EU) 2023/956.

---

## 🌟 Executive Overview

ForgeSense is an enterprise-grade, deterministic Life Cycle Assessment (LCA) and environmental compliance SaaS platform built specifically for Indian metallurgy, mining, and steel manufacturing enterprises. It completely replaces experimental black-box AI estimations with auditable matrix-based mass balance calculations, verified environmental datasets (Central Electricity Authority CEA India v19/v20, Indian Bureau of Mines, Ecoinvent v3.10), and Indian market regulatory disclosures.

### Key Pillars for the Indian Metal Sector
1. **SEBI BRSR Core Mandated Disclosures:** Direct calculation and PDF generation for Principle 6 (Environmental Stewardship), covering Scope 1 direct furnace emissions, Scope 2 indirect emissions from the CEA Central Grid, water withdrawal intensity (WDP), and solid waste recycling.
2. **India's Green Steel Mission & Net-Zero 2070:** Benchmark plant performance against the Ministry of Steel trajectory (<2.0 t CO₂e/t by 2030) and national Panchamrit Net-Zero 2070 roadmap.
3. **EU CBAM Export Margin Protection:** Frame EU CBAM strictly as an export protection shield for Indian steel and metal manufacturers shipping to Europe (e.g., Tata Steel, JSW, Jindal, SAIL), calculating border tariffs shielded in Indian Rupees (₹ / INR per tonne and ₹ Crores annually).
4. **Circularity & Waste-to-Value:** Account for 100% blast furnace slag valorization into Ground Granulated Blast-Furnace Slag (GGBS) utilized in Portland Slag Cement (IS 12089).

---

## 🏗 Architecture & Technology Stack

* **Frontend:**
  * **React 18** with **Vite**
  * **Tailwind CSS** with a corporate sustainability palette: Deep Trust Navy (`#0f172a`), Clean White (`#ffffff`), and Emerald Green (`#059669`)
  * **Lucide React** enterprise icons
  * Spreadsheet-like dense editable data grids
  * Real-time Sensitivity Simulator & Material Swapping
  * Recharts interactive multi-scenario and modular stage graphs
  * JWT-based secure authentication gateway
* **Backend:**
  * **FastAPI** (Python 3.14)
  * **SQLAlchemy** ORM (SQLite zero-config local engine, PostgreSQL ready via `DATABASE_URL`)
  * **PyJWT** for token-based authentication session management
  * **ReportLab** for audit-grade SEBI BRSR Core and ISO 14025 Type III EPD PDF generation
  * **openpyxl** for EU CBAM Annex IV customs declaration Excel packages (.xlsx) and drag-and-drop BOM ingestion
* **Deterministic LCA Engine:**
  * Matrix-based characterization calculation across core ISO 14040/14044 and EN 15804+A2 indicators:
    * **GWP-Total, GWP-Fossil, GWP-Biogenic** (kg CO₂ eq)
    * **Acidification Potential (AP)** (mol H⁺ eq)
    * **Eutrophication (EP)** (kg P eq)
    * **Water Deprivation Potential (WDP)** (m³ world eq)
    * **Abiotic Depletion Potential** (Minerals & Fossil)
  * CEA India (Central Electricity Authority) Regional Grid Emission Factor Adjustments (National Grid 0.718 kg CO₂/kWh, Eastern Region 0.785 kg/kWh, Southern Region 0.665 kg/kWh, Captive Solar/Wind PPA 0.035 kg/kWh).
  * EU CBAM embedded carbon benchmarking against the EU ETS 1.328 t CO₂/t liquid steel cap, with liability and savings converted to Indian Rupees (₹ / INR).

---

## 👥 Multi-Role Enterprise User Workflows

The platform features seamless JWT authentication and role persona switching:

1. **Industry User (Plant Managers / Process Engineers):**
   * **Bill of Materials (BOM):** Dense spreadsheet grid with inline editing of feedstocks (Odisha hematite, Jharia coal, quicklime, scrap), quantities, units, scrap loss %, and slag co-product allocations.
   * **Excel / CSV Upload:** Drag-and-drop operational spreadsheets with intelligent fuzzy auto-mapping to verified CEA and Ecoinvent emission nodes.
   * **1-Click Reports:** Instant generation of official SEBI BRSR Core ESG PDFs, ISO 14025 EPDs, and EU CBAM Excel declaration packages.

2. **Sustainability Analyst (LCA Experts):**
   * **Hotspot Analysis:** Deterministic ranking of primary carbon drivers with severity classifications (CRITICAL >25%, HIGH, MODERATE, LOW) and actionable decarbonization protocols.
   * **Process Flow / Sankey Map:** Visual tracking of raw domestic feeds, core blast furnace reduction, CEA grid power, and direct/indirect GHG emissions.
   * **Scenario Builder:** Side-by-side comparison tables benchmarking baseline Indian BF-BOF routes against Sponge Iron DRI + EAF routes and Net-Zero 2070 Green Hydrogen pathways.
   * **Material Swapper Simulator:** Live sensitivity simulator testing the impact of switching to pyrolyzed Indian agro-biocarbon or captive solar/wind open-access PPAs.

3. **System Administrator:**
   * Enterprise seat allocation and license management (Tata Steel Limited, 35 seats).
   * Curation and indexing of verified Indian Bureau of Mines and CEA emission databases.
   * Calculation engine health monitoring and response latency tracking.

---

## 🚀 How to Run the Platform

### Method 1: Single-Click Launch (Recommended)
Double-click `start.bat` or run:
```bash
python run_forgesense.py
```
This automatically boots both the FastAPI backend (`http://127.0.0.1:8000`) and the Vite React frontend (`http://localhost:5173`), and opens your web browser.

### Method 2: Manual Terminal Execution

#### Terminal 1 — Backend:
```bash
cd backend
python -m uvicorn main:app --host 127.0.0.1 --port 8000 --reload
```
* Interactive API Documentation (Swagger / OpenAPI): `http://127.0.0.1:8000/docs`

#### Terminal 2 — Frontend:
```bash
cd frontend
npm run dev
```
* Access the UI at: `http://localhost:5173`

---

## 📊 Pre-Loaded Demonstration Data

The platform comes pre-seeded with real-world Indian metallurgical facility data:
* **Project 1:** *Jamshedpur 3.2 MTPA Hot-Rolled Coil Works* (Tata Steel Limited, India)
  * **Baseline Design:** Conventional Indian Integrated BF-BOF route with Odisha Hematite (62% Fe), Imported Prime Coking Coal, Jharia Coal Blend, Calcined Lime, Blast Furnace Slag Granulation (100% GGBS Cement Offset), and CEA National Grid electricity.
  * **Green Scenario Design:** Sponge Iron (DRI) + EAF route with post-consumer scrap steel, Indian agro-biocarbon tuyere injection, and clean freight.
  * **Net-Zero 2070 Route:** 100% Green Hydrogen DRI-EAF powered by dedicated solar & wind captive Open Access PPA.
* **Project 2:** *Bellary Vijayanagar Heavy Metallurgy Complex* (JSW Steel, Karnataka)
  * Multi-unit smelting facility with southern regional grid accounting and circular slag valorization.



<img width="1535" height="728" alt="Screenshot 2026-11-28 231410" src="https://github.com/user-attachments/assets/329d880a-9621-433a-9f1e-1b06f02aa2b9" />

