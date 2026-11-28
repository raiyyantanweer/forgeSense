import React, { useState } from 'react';
import { 
  ShieldCheck, 
  ArrowRight, 
  CheckCircle2, 
  Factory, 
  FileCheck2, 
  Database, 
  Layers, 
  TrendingDown, 
  UploadCloud, 
  FileText,
  BarChart3,
  Calendar,
  Lock,
  Building2,
  Mail,
  User,
  Phone,
  Check,
  X,
  FileSpreadsheet,
  Award
} from 'lucide-react';
import InteractiveCarbonCalculator from '../components/InteractiveCarbonCalculator';

export default function LandingPage({ onLaunchApp, onOpenAuth }) {
  const [demoModalOpen, setDemoModalOpen] = useState(false);
  const [demoSubmitted, setDemoSubmitted] = useState(false);
  const [demoForm, setDemoForm] = useState({
    fullName: '',
    workEmail: '',
    company: 'Tata Steel / JSW / Jindal / SAIL',
    facilityType: 'Integrated Steel Plant (BF-BOF / DRI-EAF)',
    stateLocation: 'Jharkhand / Odisha / Karnataka / Chhattisgarh'
  });

  const handleDemoSubmit = (e) => {
    e.preventDefault();
    if (!demoForm.fullName || !demoForm.workEmail) return;
    setDemoSubmitted(true);
    setTimeout(() => {
      setDemoSubmitted(false);
      setDemoModalOpen(false);
    }, 2500);
  };

  return (
    <div className="bg-white text-navy-900 font-sans selection:bg-emerald-600 selection:text-white">
      
      {/* 1. Hero Section */}
      <section className="relative pt-16 pb-20 sm:pt-24 sm:pb-32 bg-navy-900 text-white overflow-hidden text-left">
        
        {/* Subtle geometric grid background */}
        <div className="absolute inset-0 opacity-10 bg-[radial-gradient(#ffffff_1px,transparent_1px)] [background-size:24px_24px] pointer-events-none" />
        <div className="absolute bottom-0 right-0 w-[600px] h-[600px] bg-emerald-600/10 rounded-full blur-3xl pointer-events-none" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            
            {/* Left Column: Value Proposition (7 cols) */}
            <div className="lg:col-span-7 space-y-6">
              
              <div className="inline-flex items-center space-x-2 px-3.5 py-1.5 rounded-full bg-navy-800 border border-navy-700 text-emerald-400 text-xs font-semibold">
                <ShieldCheck className="w-4 h-4 text-emerald-400" />
                <span>SEBI BRSR Core Mandated • Ministry of Steel Green Tech Guidelines</span>
              </div>

              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black tracking-tight leading-[1.1] text-white">
                Automated Life Cycle Assessment for <br />
                <span className="text-emerald-400">Indian Metallurgy & Mining</span>
              </h1>

              <p className="text-base sm:text-lg text-navy-200 leading-relaxed max-w-2xl">
                Ensure BRSR compliance, generate verified EPDs, and protect your EU export margins with India's most trusted deterministic LCA engine.
              </p>

              {/* Two Clear CTAs */}
              <div className="pt-2 flex flex-col sm:flex-row items-center gap-4">
                <button
                  onClick={() => onOpenAuth ? onOpenAuth('signup') : onLaunchApp()}
                  className="w-full sm:w-auto px-8 py-4 bg-emerald-cta hover:bg-emerald-600 active:scale-95 text-white font-bold text-sm rounded-xl shadow-card transition flex items-center justify-center space-x-2"
                >
                  <span>Sign Up for Free</span>
                  <ArrowRight className="w-4 h-4" />
                </button>

                <button
                  onClick={() => setDemoModalOpen(true)}
                  className="w-full sm:w-auto px-8 py-4 bg-navy-800 hover:bg-navy-700 active:scale-95 border border-navy-600 text-white font-bold text-sm rounded-xl shadow-card transition flex items-center justify-center space-x-2"
                >
                  <Calendar className="w-4 h-4 text-emerald-400" />
                  <span>Book a Demo</span>
                </button>
              </div>

              {/* Enterprise Guarantee Metrics */}
              <div className="pt-6 grid grid-cols-3 gap-6 border-t border-navy-800 text-left">
                <div>
                  <span className="text-2xl font-black font-mono text-white block">100%</span>
                  <span className="text-xs text-navy-300">Deterministic Mass Balance</span>
                </div>
                <div>
                  <span className="text-2xl font-black font-mono text-white block">CEA v19</span>
                  <span className="text-xs text-navy-300">Central Grid Emission Data</span>
                </div>
                <div>
                  <span className="text-2xl font-black font-mono text-white block">Net-Zero 2070</span>
                  <span className="text-xs text-navy-300">National Panchamrit Aligned</span>
                </div>
              </div>

            </div>

            {/* Right Column: Indian Process Model Preview (5 cols) */}
            <div className="lg:col-span-5">
              <div className="bg-navy-950 rounded-2xl border border-navy-800 p-6 shadow-elevated space-y-5">
                
                <div className="flex items-center justify-between border-b border-navy-800 pb-3">
                  <div className="flex items-center space-x-2">
                    <Factory className="w-4 h-4 text-emerald-400" />
                    <span className="text-xs font-bold text-white uppercase tracking-wider">
                      Indian Mill Cradle-to-Gate Model
                    </span>
                  </div>
                  <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-emerald-950 text-emerald-300 border border-emerald-800 font-bold">
                    Jamshedpur 3.2 MTPA Works
                  </span>
                </div>

                {/* Process Modules List */}
                <div className="space-y-2.5 font-mono text-xs">
                  <div className="p-3 rounded-xl bg-navy-900 border border-navy-800 flex items-center justify-between">
                    <div>
                      <span className="text-navy-400 text-[10px] block font-sans">A1: Domestic Raw Feed</span>
                      <span className="font-bold text-white">Odisha Hematite (62% Fe) + Jharia Coal</span>
                    </div>
                    <span className="text-emerald-400 font-bold">1,740 kg</span>
                  </div>

                  <div className="p-3 rounded-xl bg-navy-900 border border-navy-800 flex items-center justify-between">
                    <div>
                      <span className="text-navy-400 text-[10px] block font-sans">A2: Inbound Rail Logistics</span>
                      <span className="font-bold text-white">Indian Railways Electrified DFC</span>
                    </div>
                    <span className="text-navy-300 font-bold">1,250 t*km</span>
                  </div>

                  <div className="p-3 rounded-xl bg-navy-900 border border-navy-800 flex items-center justify-between">
                    <div>
                      <span className="text-navy-400 text-[10px] block font-sans">A3: Smelting & Slag Recovery</span>
                      <span className="font-bold text-white">Blast Furnace + 100% GGBS Cement Credit</span>
                    </div>
                    <span className="text-emerald-400 font-bold">280 kg Slag</span>
                  </div>
                </div>

                {/* EU CBAM Tariff Protection Shield Box */}
                <div className="p-4 rounded-xl bg-emerald-950/70 border border-emerald-800 flex items-center justify-between">
                  <div>
                    <span className="text-[10px] text-emerald-300 uppercase tracking-wider font-bold block">
                      EU CBAM Export Tariff Shield
                    </span>
                    <span className="text-base sm:text-lg font-black font-mono text-white">
                      ₹5,800 / tonne Protected
                    </span>
                    <span className="text-[11px] text-emerald-300 block">
                      ~₹29.0 Crores Annual Margin Saved
                    </span>
                  </div>
                  <span className="px-2.5 py-1 rounded-lg bg-emerald-600 text-white text-xs font-bold font-mono">
                    SHIELDED
                  </span>
                </div>

                <button
                  onClick={() => onOpenAuth ? onOpenAuth('signin') : onLaunchApp()}
                  className="w-full py-2.5 bg-navy-800 hover:bg-navy-700 text-white rounded-xl text-xs font-bold transition flex items-center justify-center space-x-1.5 border border-navy-700"
                >
                  <span>Launch Enterprise Workspace</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>

              </div>
            </div>

          </div>

        </div>

      </section>

      {/* 2. Social Proof / Standards & Accreditations Trust Bar */}
      <section id="standards" className="py-12 bg-navy-50 border-y border-navy-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-center text-xs font-bold uppercase tracking-widest text-navy-500 mb-8">
            Fully Aligned with Indian Regulatory Bodies, Central Emission Databases & Global Standards
          </p>
          
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-5 items-center text-center">
            
            <div className="p-4 rounded-xl bg-white border border-navy-200 shadow-subtle">
              <span className="text-xs font-bold text-navy-900 block font-mono">SEBI BRSR Core</span>
              <span className="text-[10px] text-navy-500">Principle 6 Environment</span>
            </div>

            <div className="p-4 rounded-xl bg-white border border-navy-200 shadow-subtle">
              <span className="text-xs font-bold text-navy-900 block font-mono">CEA India v19</span>
              <span className="text-[10px] text-navy-500">National Grid Baseline</span>
            </div>

            <div className="p-4 rounded-xl bg-white border border-navy-200 shadow-subtle">
              <span className="text-xs font-bold text-navy-900 block font-mono">Green Steel Mission</span>
              <span className="text-[10px] text-navy-500">Ministry of Steel Target</span>
            </div>

            <div className="p-4 rounded-xl bg-white border border-navy-200 shadow-subtle">
              <span className="text-xs font-bold text-navy-900 block font-mono">ISO 14040/14044</span>
              <span className="text-[10px] text-navy-500">LCA Framework</span>
            </div>

            <div className="p-4 rounded-xl bg-white border border-navy-200 shadow-subtle">
              <span className="text-xs font-bold text-navy-900 block font-mono">EPD Hub / ISO 14025</span>
              <span className="text-[10px] text-navy-500">Type III Declarations</span>
            </div>

            <div className="p-4 rounded-xl bg-white border border-navy-200 shadow-subtle">
              <span className="text-xs font-bold text-navy-900 block font-mono">EU CBAM 2026</span>
              <span className="text-[10px] text-navy-500">Export Margin Shield</span>
            </div>

          </div>
        </div>
      </section>

      {/* 3. Feature Blocks (Left / Right Alternating Layout) */}
      <section id="solutions" className="py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-28">
        
        {/* Block 1: Data Integration (Left Text / Right Visual) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center text-left">
          <div className="lg:col-span-6 space-y-5">
            <div className="inline-flex items-center space-x-1.5 px-3 py-1 rounded-full bg-emerald-50 text-emerald-800 text-xs font-bold border border-emerald-200">
              <UploadCloud className="w-3.5 h-3.5 text-emerald-600" />
              <span>Indian Plant Data Ingestion</span>
            </div>
            
            <h2 className="text-3xl sm:text-4xl font-extrabold text-navy-900 tracking-tight leading-tight">
              Drag-and-Drop Integration for Indian Plant Operational Data
            </h2>
            
            <p className="text-sm text-navy-600 leading-relaxed">
              Eliminate manual data re-entry across your steelworks and mines. Ingest raw bills of materials, fuel invoices, weighbridge receipts, and laboratory assays directly from Microsoft Excel (.xlsx/.csv), SAP, or Oracle. The deterministic matching engine binds your plant descriptions to verified Central Electricity Authority (CEA) grid factors and Indian Bureau of Mines emission nodes with auditable verification trails.
            </p>

            <ul className="space-y-3 text-xs text-navy-700">
              <li className="flex items-start space-x-2.5">
                <CheckCircle2 className="w-4 h-4 text-emerald-600 mt-0.5 shrink-0" />
                <span>Bulk drag-and-drop ingestion of operational logs for blast furnaces, sinter plants, and rolling mills.</span>
              </li>
              <li className="flex items-start space-x-2.5">
                <CheckCircle2 className="w-4 h-4 text-emerald-600 mt-0.5 shrink-0" />
                <span>Automated fuzzy string matching to verified Indian iron ore, coking coal, and flux datasets.</span>
              </li>
              <li className="flex items-start space-x-2.5">
                <CheckCircle2 className="w-4 h-4 text-emerald-600 mt-0.5 shrink-0" />
                <span>Supplier EPD override capabilities for verified primary supplier data (ISO 14044).</span>
              </li>
            </ul>
          </div>

          <div className="lg:col-span-6 bg-navy-50 rounded-3xl p-8 border border-navy-200 shadow-card">
            <div className="bg-white rounded-2xl p-5 border border-navy-200 shadow-subtle space-y-3 font-mono text-xs">
              <div className="flex items-center justify-between pb-3 border-b border-navy-100">
                <span className="font-bold text-navy-900 font-sans">Automated Ingestion Preview</span>
                <span className="text-[10px] px-2 py-0.5 rounded bg-emerald-50 text-emerald-700 font-bold border border-emerald-200">
                  96% Match Confidence
                </span>
              </div>
              <div className="space-y-2 text-[11px]">
                <div className="p-2.5 bg-navy-50 rounded-lg flex items-center justify-between">
                  <div>
                    <span className="font-bold text-navy-800 block">Odisha Hematite Iron Ore (62% Fe)</span>
                    <span className="text-navy-500 text-[10px]">Mapped: ORE-IN-HEM-018 (Indian Bureau of Mines)</span>
                  </div>
                  <span className="font-bold text-navy-900">1,580 kg</span>
                </div>
                <div className="p-2.5 bg-navy-50 rounded-lg flex items-center justify-between">
                  <div>
                    <span className="font-bold text-navy-800 block">Jharia Beneficiated Coking Coal</span>
                    <span className="text-navy-500 text-[10px]">Mapped: COAL-IN-019 (Coal India Verified)</span>
                  </div>
                  <span className="font-bold text-navy-900">440 kg</span>
                </div>
                <div className="p-2.5 bg-navy-50 rounded-lg flex items-center justify-between">
                  <div>
                    <span className="font-bold text-navy-800 block">CEA National Grid Substation Power</span>
                    <span className="text-navy-500 text-[10px]">Mapped: ELEC-GRID-IN (0.718 kg CO2/kWh)</span>
                  </div>
                  <span className="font-bold text-navy-900">410 kWh</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Block 2: Process Optimization (Right Text / Left Visual) */}
        <div id="compliance" className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center text-left">
          <div className="lg:col-span-6 order-2 lg:order-1 bg-navy-50 rounded-3xl p-8 border border-navy-200 shadow-card">
            <div className="bg-white rounded-2xl p-6 border border-navy-200 shadow-subtle space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-navy-900 uppercase tracking-wider font-sans">
                  Indian Steelmaking Route Transition Model
                </span>
                <span className="text-[10px] font-mono text-navy-500">Functional Unit: 1 Metric Tonne</span>
              </div>

              <div className="space-y-3 font-mono text-xs">
                <div>
                  <div className="flex justify-between text-[11px] mb-1">
                    <span className="text-navy-700">Conventional BF-BOF Baseline</span>
                    <span className="font-bold text-navy-900">2,550 kg CO2e / tonne</span>
                  </div>
                  <div className="w-full bg-navy-100 h-2 rounded-full overflow-hidden">
                    <div className="bg-amber-600 h-full rounded-full" style={{ width: '100%' }} />
                  </div>
                </div>

                <div>
                  <div className="flex justify-between text-[11px] mb-1">
                    <span className="text-navy-700">Sponge Iron (DRI) + EAF Scrap + Biocarbon</span>
                    <span className="font-bold text-navy-900">1,480 kg CO2e (-42%)</span>
                  </div>
                  <div className="w-full bg-navy-100 h-2 rounded-full overflow-hidden">
                    <div className="bg-sky-600 h-full rounded-full" style={{ width: '58%' }} />
                  </div>
                </div>

                <div>
                  <div className="flex justify-between text-[11px] mb-1">
                    <span className="text-navy-700">Net-Zero 2070 Route: Green H2-DRI + Solar PPA</span>
                    <span className="font-bold text-navy-900">380 kg CO2e (-85%)</span>
                  </div>
                  <div className="w-full bg-navy-100 h-2 rounded-full overflow-hidden">
                    <div className="bg-emerald-600 h-full rounded-full" style={{ width: '15%' }} />
                  </div>
                </div>
              </div>

              <div className="pt-3 border-t border-navy-100 flex items-center justify-between text-xs">
                <span className="font-bold text-navy-900 font-sans">Slag Circularity (GGBS Offset):</span>
                <span className="font-mono font-bold text-xs text-emerald-700">100% Granulated for Portland Slag Cement</span>
              </div>
            </div>
          </div>

          <div className="lg:col-span-6 order-1 lg:order-2 space-y-5">
            <div className="inline-flex items-center space-x-1.5 px-3 py-1 rounded-full bg-emerald-50 text-emerald-800 text-xs font-bold border border-emerald-200">
              <BarChart3 className="w-3.5 h-3.5 text-emerald-600" />
              <span>Process Optimization & Decarbonization</span>
            </div>

            <h2 className="text-3xl sm:text-4xl font-extrabold text-navy-900 tracking-tight leading-tight">
              Baseline BF-BOF vs. Sponge Iron DRI & EAF Route Transitions
            </h2>

            <p className="text-sm text-navy-600 leading-relaxed">
              Accurately model transitions specific to the Indian manufacturing context. Compare baseline blast furnace emissions against Direct Reduced Iron (Sponge Iron) paired with Electric Arc Furnaces and secondary steel scrap. Quantify the carbon mitigation potential of injecting pyrolyzed Indian agro-biocarbon into blast furnace tuyeres, and account for 100% blast furnace slag valorization into Ground Granulated Blast-Furnace Slag (GGBS) cement.
            </p>

            <ul className="space-y-3 text-xs text-navy-700">
              <li className="flex items-start space-x-2.5">
                <CheckCircle2 className="w-4 h-4 text-emerald-600 mt-0.5 shrink-0" />
                <span>Deterministic mass balance calculations conforming to ISO 14044 Section 4.3.4 rules.</span>
              </li>
              <li className="flex items-start space-x-2.5">
                <CheckCircle2 className="w-4 h-4 text-emerald-600 mt-0.5 shrink-0" />
                <span>SEBI BRSR Core Principle 6 compliance and India's Green Steel Mission targets.</span>
              </li>
              <li className="flex items-start space-x-2.5">
                <CheckCircle2 className="w-4 h-4 text-emerald-600 mt-0.5 shrink-0" />
                <span>Transparent formula traces for statutory auditors, Bureau of Energy Efficiency (BEE), and EU customs.</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Block 3: Reporting & EU CBAM Export Protection (Left Text / Right Visual) */}
        <div id="cbam-shield" className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center text-left">
          <div className="lg:col-span-6 space-y-5">
            <div className="inline-flex items-center space-x-1.5 px-3 py-1 rounded-full bg-emerald-50 text-emerald-800 text-xs font-bold border border-emerald-200">
              <FileCheck2 className="w-3.5 h-3.5 text-emerald-600" />
              <span>Export Protection & Statutory Reporting</span>
            </div>

            <h2 className="text-3xl sm:text-4xl font-extrabold text-navy-900 tracking-tight leading-tight">
              Shield Your Export Margins from EU CBAM Tariffs
            </h2>

            <p className="text-sm text-navy-600 leading-relaxed">
              Frame EU CBAM strictly as an export protection mechanism for Indian steel, aluminium, and metal exporters. Avoid default prohibitive EU penalty benchmarks by generating auditor-verified, mill-specific CBAM declarations under Regulation (EU) 2023/956, alongside official SEBI BRSR Core ESG reports and Type III EPD declarations.
            </p>

            <ul className="space-y-3 text-xs text-navy-700">
              <li className="flex items-start space-x-2.5">
                <CheckCircle2 className="w-4 h-4 text-emerald-600 mt-0.5 shrink-0" />
                <span>Download verified SEBI BRSR Core ESG compliance reports in publication-ready PDF format.</span>
              </li>
              <li className="flex items-start space-x-2.5">
                <CheckCircle2 className="w-4 h-4 text-emerald-600 mt-0.5 shrink-0" />
                <span>Export official EU CBAM XML customs declaration files with embedded SHA-256 audit hashes.</span>
              </li>
              <li className="flex items-start space-x-2.5">
                <CheckCircle2 className="w-4 h-4 text-emerald-600 mt-0.5 shrink-0" />
                <span>Quantify protected export margins in Indian Rupees (₹ / INR per tonne and ₹ Crores annually).</span>
              </li>
            </ul>
          </div>

          <div className="lg:col-span-6 bg-navy-50 rounded-3xl p-8 border border-navy-200 shadow-card">
            <div className="bg-white rounded-2xl p-6 border border-navy-200 shadow-subtle space-y-4">
              <div className="flex items-center justify-between pb-3 border-b border-navy-100">
                <div className="flex items-center space-x-2">
                  <FileText className="w-5 h-5 text-navy-700" />
                  <span className="font-bold text-xs text-navy-900 font-sans">
                    SEBI BRSR Core ESG Report & CBAM Shield
                  </span>
                </div>
                <span className="text-[10px] font-mono font-bold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded border border-emerald-200">
                  SEBI Principle 6
                </span>
              </div>

              <div className="space-y-2 text-xs text-navy-600">
                <div className="flex justify-between font-mono text-[11px]">
                  <span>Facility:</span>
                  <b className="text-navy-900">Jamshedpur Works Blast Furnace #7</b>
                </div>
                <div className="flex justify-between font-mono text-[11px]">
                  <span>Scope 1 + 2 Specific Intensity:</span>
                  <span className="text-navy-900 font-bold">1.40 t CO2e / tonne crude steel</span>
                </div>
                <div className="flex justify-between font-mono text-[11px]">
                  <span>Export Border Tariff Shielded:</span>
                  <span className="text-emerald-700 font-bold">₹5,800 / tonne (~₹29.0 Cr/yr)</span>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-2 pt-2">
                <button
                  onClick={() => onOpenAuth ? onOpenAuth('signin') : onLaunchApp()}
                  className="py-2.5 bg-navy-900 hover:bg-navy-800 text-white rounded-xl text-xs font-bold transition flex items-center justify-center space-x-1.5 shadow-xs"
                >
                  <FileText className="w-3.5 h-3.5" />
                  <span>Inspect BRSR PDF</span>
                </button>
                <button
                  onClick={() => onOpenAuth ? onOpenAuth('signin') : onLaunchApp()}
                  className="py-2.5 bg-emerald-cta hover:bg-emerald-700 text-white rounded-xl text-xs font-bold transition flex items-center justify-center space-x-1.5 shadow-xs"
                >
                  <FileSpreadsheet className="w-3.5 h-3.5" />
                  <span>Export CBAM Excel</span>
                </button>
              </div>
            </div>
          </div>
        </div>

      </section>

      {/* 4. Interactive Carbon & CBAM Sensitivity Calculator */}
      <section id="carbon-calculator" className="py-20 bg-navy-50 border-y border-navy-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <InteractiveCarbonCalculator onLaunchWorkspace={() => onOpenAuth ? onOpenAuth('signin') : onLaunchApp()} />
        </div>
      </section>

      {/* 5. Enterprise Demo Modal */}
      {demoModalOpen && (
        <div className="fixed inset-0 bg-navy-950/60 backdrop-blur-xs flex items-center justify-center z-50 p-4 text-left font-sans">
          <div className="bg-white rounded-3xl max-w-lg w-full p-8 shadow-2xl border border-navy-200 space-y-5">
            <div className="flex items-center justify-between border-b border-navy-100 pb-3">
              <div>
                <h3 className="text-lg font-bold text-navy-900">Schedule an Enterprise Walkthrough</h3>
                <p className="text-xs text-navy-500 mt-0.5">
                  Connect with a senior metallurgical LCA engineer to evaluate your plant's data.
                </p>
              </div>
              <button
                onClick={() => setDemoModalOpen(false)}
                className="text-navy-400 hover:text-navy-600"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {demoSubmitted ? (
              <div className="py-8 text-center space-y-3">
                <CheckCircle2 className="w-12 h-12 text-emerald-600 mx-auto" />
                <h4 className="text-sm font-bold text-navy-900">Request Confirmed</h4>
                <p className="text-xs text-navy-600">
                  Our engineering team will connect with your technical lead within 24 hours.
                </p>
              </div>
            ) : (
              <form onSubmit={handleDemoSubmit} className="space-y-4 text-xs">
                <div>
                  <label className="block font-bold text-navy-800 mb-1">Full Name</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Rajesh Sharma"
                    value={demoForm.fullName}
                    onChange={(e) => setDemoForm({...demoForm, fullName: e.target.value})}
                    className="w-full border border-navy-300 rounded-xl p-2.5 text-xs focus:ring-2 focus:ring-emerald-500 focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block font-bold text-navy-800 mb-1">Corporate Work Email</label>
                  <input
                    type="email"
                    required
                    placeholder="name@tatasteel.com"
                    value={demoForm.workEmail}
                    onChange={(e) => setDemoForm({...demoForm, workEmail: e.target.value})}
                    className="w-full border border-navy-300 rounded-xl p-2.5 text-xs focus:ring-2 focus:ring-emerald-500 focus:outline-none"
                  />
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block font-bold text-navy-800 mb-1">Company / Enterprise</label>
                    <input
                      type="text"
                      placeholder="e.g. Tata Steel / JSW Steel"
                      value={demoForm.company}
                      onChange={(e) => setDemoForm({...demoForm, company: e.target.value})}
                      className="w-full border border-navy-300 rounded-xl p-2.5 text-xs focus:ring-2 focus:ring-emerald-500 focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="block font-bold text-navy-800 mb-1">State / Mining Belt</label>
                    <input
                      type="text"
                      placeholder="e.g. Jharkhand / Odisha"
                      value={demoForm.stateLocation}
                      onChange={(e) => setDemoForm({...demoForm, stateLocation: e.target.value})}
                      className="w-full border border-navy-300 rounded-xl p-2.5 text-xs focus:ring-2 focus:ring-emerald-500 focus:outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label className="block font-bold text-navy-800 mb-1">Facility Process Route</label>
                  <select
                    value={demoForm.facilityType}
                    onChange={(e) => setDemoForm({...demoForm, facilityType: e.target.value})}
                    className="w-full border border-navy-300 rounded-xl p-2.5 text-xs focus:ring-2 focus:ring-emerald-500 focus:outline-none"
                  >
                    <option value="Integrated Steel Plant (BF-BOF)">Integrated Steel Plant (BF-BOF)</option>
                    <option value="Sponge Iron & EAF / IF Route">Sponge Iron & EAF / IF Route</option>
                    <option value="Primary Aluminium Smelter">Primary Aluminium Smelter</option>
                    <option value="Iron Ore Mining & Pellet Plant">Iron Ore Mining & Pellet Plant</option>
                  </select>
                </div>

                <div className="pt-2">
                  <button
                    type="submit"
                    className="w-full py-3 bg-emerald-cta hover:bg-emerald-600 text-white font-bold rounded-xl text-xs shadow-card transition"
                  >
                    Confirm Walkthrough Request
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      )}

    </div>
  );
}
