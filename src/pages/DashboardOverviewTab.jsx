import React from 'react';
import { 
  BarChart3, 
  Factory, 
  ShieldCheck, 
  TrendingDown, 
  FileCheck2, 
  ArrowRight, 
  Calendar, 
  RefreshCw, 
  Droplets, 
  Layers, 
  FileDown, 
  GitCompare, 
  Zap,
  FileSpreadsheet,
  FileText,
  Award
} from 'lucide-react';
import { getEpdPdfUrl, getBrsrPdfUrl, getCbamExcelUrl } from '../services/api';

export default function DashboardOverviewTab({ 
  currentProject, 
  currentDesign, 
  calculationData, 
  onNavigateToTab, 
  onRecalculate, 
  calculating 
}) {
  const totals = calculationData?.totals || {};
  const cbam = calculationData?.cbam_metrics || {};
  const stages = calculationData?.stage_breakdown || {};
  const brsr = calculationData?.brsr_core_metrics || {};
  const engineering = calculationData?.engineering_analysis || {};

  const totalGwp = Math.round(totals.gwp_total || 0);

  return (
    <div className="space-y-6 text-left font-sans">
      
      {/* Overview Top Header Banner */}
      <div className="bg-white rounded-2xl border border-navy-200 p-6 shadow-card flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center space-x-2">
            <span className="text-xs font-bold uppercase tracking-wider text-emerald-800 bg-emerald-50 px-2.5 py-0.5 rounded border border-emerald-200">
              Active Metallurgy Facility Model
            </span>
            <span className="text-xs text-navy-400 font-mono">
              Plant ID: {currentProject?.code || 'PRJ-TATA-JAMSHEDPUR'}
            </span>
          </div>
          <h2 className="text-xl sm:text-2xl font-black text-navy-900 tracking-tight mt-1">
            {currentDesign?.name}
          </h2>
          <p className="text-xs text-navy-500 mt-0.5 max-w-2xl">
            {currentDesign?.notes || 'Comprehensive deterministic life cycle assessment conforming to SEBI BRSR Core, ISO 14040/44, and Ministry of Steel Green Tech Guidelines.'}
          </p>
        </div>

        {/* Quick Report Actions */}
        <div className="flex flex-wrap items-center gap-2.5 shrink-0">
          <button
            onClick={onRecalculate}
            disabled={calculating}
            className="px-3.5 py-2 bg-white border border-navy-300 hover:bg-navy-50 text-navy-800 rounded-xl text-xs font-bold transition flex items-center space-x-1.5 shadow-subtle disabled:opacity-50"
          >
            <RefreshCw className={`w-3.5 h-3.5 ${calculating ? 'animate-spin text-emerald-600' : 'text-navy-500'}`} />
            <span>Recalculate</span>
          </button>

          <button
            onClick={() => currentDesign && window.open(getBrsrPdfUrl(currentDesign.id), '_blank')}
            className="px-3.5 py-2 bg-navy-900 hover:bg-navy-800 text-white rounded-xl text-xs font-bold transition flex items-center space-x-1.5 shadow-subtle"
          >
            <FileText className="w-3.5 h-3.5 text-emerald-400" />
            <span>Download BRSR (PDF)</span>
          </button>

          <button
            onClick={() => currentDesign && window.open(getEpdPdfUrl(currentDesign.id), '_blank')}
            className="px-3.5 py-2 bg-white border border-navy-300 hover:bg-navy-50 text-navy-800 rounded-xl text-xs font-bold transition flex items-center space-x-1.5 shadow-subtle"
          >
            <FileDown className="w-3.5 h-3.5" />
            <span>Download EPD (PDF)</span>
          </button>

          <button
            onClick={() => currentDesign && window.open(getCbamExcelUrl(currentDesign.id), '_blank')}
            className="px-3.5 py-2 bg-emerald-cta hover:bg-emerald-700 text-white rounded-xl text-xs font-bold transition flex items-center space-x-1.5 shadow-subtle"
          >
            <FileSpreadsheet className="w-3.5 h-3.5" />
            <span>Export CBAM (Excel)</span>
          </button>
        </div>
      </div>

      {/* Primary KPI Metrics Strip */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        
        {/* Total Cradle-to-Gate GWP */}
        <div className="bg-white rounded-2xl border border-navy-200 p-5 shadow-card">
          <span className="text-xs font-bold text-navy-500 uppercase tracking-wider block">
            Cradle-to-Gate Carbon (A1–A3)
          </span>
          <div className="flex items-baseline space-x-2 mt-2">
            <span className="text-3xl font-black font-mono text-navy-950">
              {totalGwp.toLocaleString()}
            </span>
            <span className="text-xs text-navy-500 font-semibold">kg CO2e / tonne</span>
          </div>
          <span className="text-[11px] text-navy-400 mt-2 block font-mono">
            Declared Unit: 1 Metric Tonne Crude Steel
          </span>
        </div>

        {/* SEBI BRSR Core Specific GHG Intensity */}
        <div className="bg-white rounded-2xl border border-navy-200 p-5 shadow-card">
          <span className="text-xs font-bold text-navy-500 uppercase tracking-wider block">
            SEBI BRSR Scope 1 + 2 Intensity
          </span>
          <div className="flex items-baseline space-x-2 mt-2">
            <span className="text-3xl font-black font-mono text-navy-950">
              {cbam.functional_unit_total_t_co2?.toFixed(3) || '0.000'}
            </span>
            <span className="text-xs text-navy-500 font-semibold">t CO2e / tonne</span>
          </div>
          <div className="mt-2 flex items-center space-x-1.5 text-[11px]">
            <span className="font-bold text-emerald-700">
              Target &lt;2.00 t
            </span>
            <span className="text-navy-400">Ministry of Steel 2030 Roadmap</span>
          </div>
        </div>

        {/* EU CBAM Export Protection Metric in INR */}
        <div className="bg-white rounded-2xl border border-navy-200 p-5 shadow-card">
          <span className="text-xs font-bold text-navy-500 uppercase tracking-wider block">
            EU CBAM Export Tariff Shield
          </span>
          <div className="flex items-baseline space-x-2 mt-2">
            <span className="text-3xl font-black font-mono text-emerald-700">
              ₹{cbam.inr_margin_shielded_per_tonne ? Math.round(cbam.inr_margin_shielded_per_tonne).toLocaleString() : '5,800'}
            </span>
            <span className="text-xs text-navy-500 font-semibold">/ tonne protected</span>
          </div>
          <span className="text-[11px] text-emerald-700 mt-2 block font-semibold">
            ~₹{cbam.annual_margin_shielded_inr_cr || '29.0'} Crores / yr export margin saved
          </span>
        </div>

        {/* Water Deprivation & Slag Co-Product Circularity */}
        <div className="bg-white rounded-2xl border border-navy-200 p-5 shadow-card">
          <span className="text-xs font-bold text-navy-500 uppercase tracking-wider block">
            Slag Circularity & Water WDP
          </span>
          <div className="flex items-baseline space-x-2 mt-2">
            <span className="text-3xl font-black font-mono text-navy-950">
              100%
            </span>
            <span className="text-xs text-navy-500 font-semibold">GGBS Slag Valorized</span>
          </div>
          <span className="text-[11px] text-navy-500 mt-2 block font-mono">
            Water Intensity: {totals.wdp?.toFixed(2) || '0.00'} m³ world eq/t
          </span>
        </div>

      </div>

      {/* Main Two Column Area: Stage Breakdown & Decarbonization Roadmap */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* Left: Life Cycle Stage Contribution (5 cols) */}
        <div className="lg:col-span-5 bg-white rounded-2xl border border-navy-200 p-6 shadow-card space-y-5">
          <div className="flex items-center justify-between pb-3 border-b border-navy-100">
            <div>
              <h3 className="text-sm font-bold text-navy-900">Life Cycle Stages (EN 15804)</h3>
              <p className="text-[11px] text-navy-500">Modular emissions contribution across value chain</p>
            </div>
            <span className="text-[10px] font-mono font-bold bg-navy-50 text-navy-700 px-2 py-0.5 rounded border border-navy-200">
              Mass Balanced
            </span>
          </div>

          <div className="space-y-4">
            {Object.entries(stages).map(([key, data]) => {
              let label = "Raw Material Extraction (A1 - Hematite & Coal)";
              let color = "bg-sky-600";
              if (key.includes("A2")) { label = "Inbound Freight (A2 - Indian Railways DFC)"; color = "bg-amber-600"; }
              if (key.includes("A3")) { label = "Blast Furnace & Smelting (A3 - Indian Plant)"; color = "bg-emerald-600"; }
              if (key.includes("A4")) { label = "Outbound Port Logistics (A4)"; color = "bg-indigo-600"; }

              return (
                <div key={key} className="space-y-1.5">
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-semibold text-navy-800">{label}</span>
                    <div className="flex items-center space-x-2 font-mono">
                      <span className="text-navy-500">{Math.round(data.gwp).toLocaleString()} kg</span>
                      <span className="font-bold text-navy-950">{data.pct}%</span>
                    </div>
                  </div>
                  <div className="w-full bg-navy-100 h-2 rounded-full overflow-hidden">
                    <div 
                      className={`h-full rounded-full ${color}`} 
                      style={{ width: `${Math.max(data.pct, 2)}%` }} 
                    />
                  </div>
                </div>
              );
            })}
          </div>

          <div className="pt-3 border-t border-navy-100 flex items-center justify-between">
            <button
              onClick={() => onNavigateToTab('results')}
              className="text-xs font-bold text-emerald-700 hover:text-emerald-800 flex items-center space-x-1"
            >
              <span>View Detailed Results & Sankey Map</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

        {/* Right: Deterministic Decarbonization Levers (7 cols) */}
        <div className="lg:col-span-7 bg-white rounded-2xl border border-navy-200 p-6 shadow-card space-y-4">
          <div className="flex items-center justify-between pb-3 border-b border-navy-100">
            <div>
              <h3 className="text-sm font-bold text-navy-900">Deterministic Decarbonization Protocols (India)</h3>
              <p className="text-[11px] text-navy-500">Engineering pathways to lower plant carbon and eliminate export tariff exposure</p>
            </div>
            <span className="text-xs font-mono font-bold text-emerald-800 bg-emerald-50 px-2 py-0.5 rounded border border-emerald-200">
              Up to -{engineering.deterministic_abatement_potential_pct || 48.5}% Potential
            </span>
          </div>

          <div className="space-y-3">
            {engineering.engineering_levers?.map((lever, idx) => (
              <div 
                key={idx}
                className="p-4 rounded-xl bg-navy-50 border border-navy-200 space-y-1.5"
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-2">
                    <span className="text-[10px] font-mono font-bold px-2 py-0.5 rounded bg-white text-navy-700 border border-navy-200">
                      {lever.tier}
                    </span>
                    <span className="text-xs font-bold text-navy-900">{lever.title}</span>
                  </div>
                  <div className="text-right">
                    <span className="text-xs font-mono font-bold text-emerald-700 block">
                      {lever.impact_reduction}
                    </span>
                    {lever.financial_saving && (
                      <span className="text-[10px] font-mono text-navy-500 font-semibold">
                        {lever.financial_saving}
                      </span>
                    )}
                  </div>
                </div>
                <p className="text-[11px] text-navy-600 leading-relaxed font-sans">
                  {lever.technical_protocol}
                </p>
              </div>
            ))}
          </div>

          <div className="pt-2 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs">
            <span className="text-navy-500">
              CBAM Compliance Assessment: <b className="text-navy-800">{engineering.cbam_liability_status}</b>
            </span>
            <button
              onClick={() => onNavigateToTab('scenarios')}
              className="text-xs font-bold text-emerald-700 hover:text-emerald-800 flex items-center space-x-1 shrink-0"
            >
              <span>Compare Scenarios</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

      </div>

    </div>
  );
}
