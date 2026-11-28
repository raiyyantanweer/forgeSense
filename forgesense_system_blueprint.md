# Project: ForgeSense - Indian Metallurgy & Mining Edition

**Tagline:** Automated Life Cycle Assessment (LCA) and Environmental Compliance Platform for Indian Metallurgy & Mining.
**Objective:** Enterprise-grade B2B SaaS platform that automates deterministic LCA calculations, streamlines verified EPD (Environmental Product Declaration) generation, ensures mandatory SEBI BRSR Core compliance, and protects export margins against EU CBAM tariffs for Indian steelmakers and mining conglomerates.

## 1. Technology Stack Architecture

* **Frontend:** React 18, Tailwind CSS, Vite, Lucide Icons, Recharts (Scope 1/2/3 breakdown and hotspot analysis).
* **Backend:** FastAPI (Python 3.12+), SQLAlchemy (ORM), Pydantic v2, PyJWT (HMAC-SHA256 authentication).
* **Deterministic LCA Engine:** Formula-driven matrix LCA engine (`Impact = ∑(Quantity × Verified Factor × Transport × Allocation)`). Fully transparent, verifiable, and free of non-deterministic models.
* **Reporting Engines:** ReportLab (SEBI BRSR Core Principle 6 Environmental PDF & ISO 14025 EPD PDF) and OpenPyXL (EU CBAM Declaration Multi-Tab Excel Workbook).
* **Database:** SQLite (Embedded for local development) / PostgreSQL (Production relational store).

## 2. Indian Market Localization & Regulatory Compliance

* **Mandatory Frameworks:**
  * **SEBI BRSR Core (Principle 6 - Environment):** Mandatory reporting for top 1,000 listed Indian firms, tracking Scope 1 & 2 GHG emissions (t CO₂e), water withdrawal intensity, waste generation, and slag co-product recycling.
  * **Ministry of Steel Green Steel Mission:** Benchmark target of `< 2.0 t CO₂/t liquid steel` by 2030 and Net-Zero 2070 decarbonization trajectories.
  * **CEA National Grid Baseline:** Central Electricity Authority (CEA) CO₂ Baseline Database for the Indian Power Sector (v19/2026: `0.718 kg CO₂/kWh` national weighted average).
* **EU CBAM Export Tariff Shield:**
  * Calculates carbon border tariff exposure on shipments to European destinations based on benchmark differential (`Total Emissions - 1.328 t EU Benchmark`).
  * Currency parity: €72/t EUA allowance = ₹6,480/t.
  * Quantifies domestic tariff mitigation in Indian Rupees (₹ / INR) and total annual margin savings (₹ Crores).

## 3. Frontend UI/UX Design System

* **Color Palette:**
  * Deep Trust Navy (`#0f172a`, `slate-900`) - Primary structural backgrounds & headers.
  * Clean White (`#ffffff`) & Light Industrial Grey (`#f8fafc`, `slate-50`).
  * Emerald Green (`#059669`, `emerald-600`) - Primary Call-to-Action (CTA) buttons, compliance checkmarks, and positive savings metrics.
  * Steel Silver (`#64748b`, `slate-500`) - Secondary borders and audit badges.
* **Navigation Architecture:**
  * **Public Landing Page:** Sticky top navigation bar, logo, Solutions, Compliance, Resources, "Sign In" link, and prominent Emerald Green "Sign Up / Request Access" button. Hero section with statutory trust bar (SEBI, CEA, ISO 14040/44, EPD Hub, WorldSteel).
  * **Workspace Dashboard (Post-Login):** Left sidebar navigation, top bar with plant switcher (*Tata Steel Jamshedpur*, *JSW Steel Vijayanagar*), user profile badge, direct PDF download trigger, and sign out button.
  * **Workspace Tabs:**
    1. *Dashboard Overview:* KPI summary, Scope 1/2/3 charts, statutory compliance status, and 1-click report exports.
    2. *Bill of Materials (BOM):* Spreadsheet-style grid with CEA and Indian Bureau of Mines emission factors, transportation legs, and slag circularity allocations.
    3. *Decarbonization Scenario Builder:* Side-by-side comparison of baseline Blast Furnace (BF-BOF) vs Sponge Iron DRI vs H2-Green DRI pathways with ₹ Cr export margin protection.
    4. *Compliance Reports:* Dedicated downloads for SEBI BRSR ESG Report (PDF), verified EPD (PDF), and CBAM Declaration (Excel).
    5. *ERP / Excel Upload:* Plant batch ingestion with automated Indian material mapping.
    6. *Material Catalog:* Indian metallurgical database (Odisha Hematite, Jharia Coal, DFC Rail freight, Biocarbon).
    7. *System Audit:* Deterministic audit trail and database version logs.

## 4. Backend Authentication & API Endpoints

* **Authentication:**
  * `POST /api/auth/register` - Create enterprise account.
  * `POST /api/auth/login` - Secure PBKDF2-HMAC-SHA256 password verification returning JWT access token.
  * `GET /api/auth/me` - Bearer token validation and profile retrieval.
* **Deterministic LCA & CRUD:**
  * `GET /api/projects` & `POST /api/projects` - Plant projects management.
  * `GET /api/materials` - Indian metallurgical raw material and CEA electricity catalog.
  * `POST /api/designs/{id}/calculate` - Deterministic mass-balance LCA execution.
* **Statutory Compliance Exports:**
  * `GET /api/reports/brsr-pdf/{design_id}` - SEBI BRSR Core Principle 6 environmental audit report.
  * `GET /api/reports/epd-pdf/{design_id}` - ISO 14025 Type III Environmental Product Declaration.
  * `GET /api/reports/cbam-excel/{design_id}` - EU CBAM Declaration spreadsheet with SEBI Annex.
