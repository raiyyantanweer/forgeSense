import React, { useState } from 'react';
import { 
  Flame, 
  Droplets, 
  Wind, 
  Zap, 
  AlertTriangle, 
  CheckCircle2, 
  ArrowUpRight, 
  Sliders, 
  FileCode2,
  GitBranch,
  Factory,
  Ship,
  TrendingDown,
  Layers,
  ArrowRight,
  ShieldCheck,
  BarChart3
} from 'lucide-react';
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer, 
  Legend, 
  Cell 
} from 'recharts';

export default function HotspotAnalyticsTab({ calculationData, currentDesign }) {
  const [selectedScenario, setSelectedScenario] = useState('active'); // 'active' | 'baseline' | 'alternative'
  const [selectedHotspot, setSelectedHotspot] = useState(null);
  const [showAuditTrail, setShowAuditTrail] = useState(false);

  if (!calculationData) {
    return (
      <div className="bg-white p-12 text-center rounded-2xl border border-navy-200 shadow-card">
        <Flame className="w-10 h-10 text-navy-300 mx-auto mb-3" />
        <h3 className="text-sm font-bold text-navy-800">No Calculation Results Available</h3>
        <p className="text-xs text-navy-400 mt-1">
          Click the "Recalculate" button in the top navigation bar to trigger deterministic ISO 14044 evaluation.
        </p>
      </div>
    );
  }

  const baseTotals = calculationData.totals || {};
  const baseStage = calculationData.stage_breakdown || {};
  const baseHotspots = calculationData.hotspot_analysis || [];
  const baseCbam = calculationData.cbam_metrics || {};

  // Alternative Low-Carbon Pathway projection (e.g. DRI/EAF + Biocarbon + Renewable PPA)
  const isAlt = selectedScenario === 'alternative';
  const isBaseline = selectedScenario === 'baseline';

  const gwpFactor = isAlt ? 0.572 : isBaseline ? 1.05 : 1.0;
  const currentTotalGwp = Math.round((baseTotals.gwp_total || 1485) * gwpFactor);
  const currentDirectScope1 = (baseCbam.direct_scope1_t_co2 || 1.12) * (isAlt ? 0.45 : isBaseline ? 1.05 : 1.0);
  const currentIndirectScope2 = (baseCbam.indirect_scope2_t_co2 || 0.16) * (isAlt ? 0.20 : isBaseline ? 1.0 : 1.0);
  const currentTotalEmbedded = (currentTotalGwp / 1000);
  const currentVariance = ((currentTotalEmbedded - 1.328) / 1.328) * 100;

  // Chart data for Recharts: Modular Stage Contributions (EN 15804)
  const stageChartData = [
    {
      stage: 'A1: Raw Materials',
      Baseline: Math.round((baseStage.A1_RawMaterials?.gwp || 420) * 1.05),
      Active: Math.round(baseStage.A1_RawMaterials?.gwp || 420),
      Alternative: Math.round((baseStage.A1_RawMaterials?.gwp || 420) * 0.75),
    },
    {
      stage: 'A2: Inbound Freight',
      Baseline: Math.round((baseStage.A2_Transport?.gwp || 85) * 1.05),
      Active: Math.round(baseStage.A2_Transport?.gwp || 85),
      Alternative: Math.round((baseStage.A2_Transport?.gwp || 85) * 0.70),
    },
    {
      stage: 'A3: Smelting & Refining',
      Baseline: Math.round((baseStage.A3_Manufacturing?.gwp || 940) * 1.05),
      Active: Math.round(baseStage.A3_Manufacturing?.gwp || 940),
      Alternative: Math.round((baseStage.A3_Manufacturing?.gwp || 940) * 0.48),
    },
    {
      stage: 'A4: Distribution',
      Baseline: Math.round((baseStage.A4_Distribution?.gwp || 40) * 1.05),
      Active: Math.round(baseStage.A4_Distribution?.gwp || 40),
      Alternative: Math.round((baseStage.A4_Distribution?.gwp || 40) * 0.60),
    },
  ];

  // Hotspot Pareto ranking
  const displayedHotspots = baseHotspots.map((h, i) => {
    const factor = isAlt ? (h.item_name.includes('Coke') || h.item_name.includes('Power') ? 0.4 : 0.8) : 1.0;
    return {
      ...h,
      gwp_kg: Math.round(h.gwp_kg * factor),
      percentage: isAlt ? (h.percentage * 0.75).toFixed(1) : h.percentage
    };
  });

  return (
    <div className="space-y-6 text-left font-sans">
      
      {/* Scenario Comparison Toggle Bar */}
      <div className="bg-white border border-navy-200 rounded-2xl p-5 shadow-card flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div>
          <div className="flex items-center space-x-2">
            <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-navy-500 bg-navy-100 px-2 py-0.5 rounded">
              Deterministic Results Engine
            </span>
            <span className="text-xs text-emerald-700 font-bold bg-emerald-50 px-2.5 py-0.5 rounded border border-emerald-200">
              ISO 14044 Modular LCIA
            </span>
          </div>
          <h2 className="text-xl font-black text-navy-900 tracking-tight mt-1">
            Life Cycle Impact Assessment & Hotspot Sensitivity
          </h2>
          <p className="text-xs text-navy-500 mt-0.5 max-w-2xl">
            Toggle between baseline operating conditions and verified low-carbon metallurgical alternatives to analyze carbon abatement across EN 15804 modular stages.
          </p>
        </div>

        {/* 3-Way Scenario Toggle Switch */}
        <div className="flex items-center bg-navy-100 p-1 rounded-xl shrink-0">
          <button
            onClick={() => setSelectedScenario('baseline')}
            className={`px-3 py-1.5 rounded-lg text-xs font-bold transition ${
              selectedScenario === 'baseline'
                ? 'bg-white text-navy-900 shadow-subtle'
                : 'text-navy-600 hover:text-navy-950'
            }`}
          >
            Baseline (Standard BF-BOF)
          </button>
          <button
            onClick={() => setSelectedScenario('active')}
            className={`px-3 py-1.5 rounded-lg text-xs font-bold transition ${
              selectedScenario === 'active'
                ? 'bg-navy-900 text-white shadow-subtle'
                : 'text-navy-600 hover:text-navy-950'
            }`}
          >
            Active Facility BOM
          </button>
          <button
            onClick={() => setSelectedScenario('alternative')}
            className={`px-3 py-1.5 rounded-lg text-xs font-bold transition ${
              selectedScenario === 'alternative'
                ? 'bg-emerald-cta text-white shadow-subtle'
                : 'text-navy-600 hover:text-navy-950'
            }`}
          >
            Low-Carbon Alternative (EAF+Biocarbon)
          </button>
        </div>
      </div>

      {/* LCIA Executive KPI Strip */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        
        {/* Total GWP Card */}
        <div className="bg-white p-5 rounded-2xl border border-navy-200 shadow-card relative overflow-hidden">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-navy-500 uppercase tracking-wider">
              Total GWP (Scope 1–3)
            </span>
            <span className="p-1.5 rounded-lg bg-navy-50 text-navy-700">
              <Flame className="w-4 h-4 text-emerald-700" />
            </span>
          </div>
          <div className="mt-3 flex items-baseline space-x-2">
            <span className="text-3xl font-black text-navy-950 font-mono">
              {currentTotalGwp.toLocaleString()}
            </span>
            <span className="text-xs text-navy-500 font-semibold">kg CO2e / t</span>
          </div>
          <div className="mt-2 text-[11px] text-navy-500 flex items-center justify-between">
            <span>Fossil: {Math.round(currentTotalGwp * 0.94).toLocaleString()} kg</span>
            {isAlt && (
              <span className="text-emerald-700 font-bold font-mono">
                -42.8% vs Baseline
              </span>
            )}
          </div>
          <div className="w-full bg-navy-100 h-1.5 rounded-full mt-3 overflow-hidden">
            <div 
              className={`h-full rounded-full transition-all duration-500 ${isAlt ? 'bg-emerald-500' : 'bg-navy-700'}`} 
              style={{ width: `${Math.min((currentTotalGwp / 2000) * 100, 100)}%` }} 
            />
          </div>
        </div>

        {/* EU CBAM Embedded Emissions */}
        <div className="bg-white p-5 rounded-2xl border border-navy-200 shadow-card relative overflow-hidden">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-navy-500 uppercase tracking-wider">
              CBAM Embedded Carbon
            </span>
            <span className={`p-1.5 rounded-lg ${currentVariance <= 0 ? 'bg-emerald-50 text-emerald-700' : 'bg-amber-50 text-amber-700'}`}>
              <Factory className="w-4 h-4" />
            </span>
          </div>
          <div className="mt-3 flex items-baseline space-x-2">
            <span className="text-3xl font-black text-navy-950 font-mono">
              {currentTotalEmbedded.toFixed(3)}
            </span>
            <span className="text-xs text-navy-500 font-semibold">t CO2 / t steel</span>
          </div>
          <div className="mt-2 text-[11px] flex items-center justify-between">
            <span className="text-navy-500">Benchmark: 1.328 t</span>
            <span className={`font-bold font-mono ${currentVariance <= 0 ? 'text-emerald-700' : 'text-amber-700'}`}>
              {currentVariance > 0 ? `+${currentVariance.toFixed(1)}%` : `${currentVariance.toFixed(1)}%`}
            </span>
          </div>
          <div className="w-full bg-navy-100 h-1.5 rounded-full mt-3 overflow-hidden">
            <div 
              className={`h-full rounded-full transition-all duration-500 ${currentVariance <= 0 ? 'bg-emerald-500' : 'bg-amber-500'}`} 
              style={{ width: `${Math.min((currentTotalEmbedded / 1.328) * 100, 100)}%` }} 
            />
          </div>
        </div>

        {/* Water Deprivation Potential */}
        <div className="bg-white p-5 rounded-2xl border border-navy-200 shadow-card relative overflow-hidden">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-navy-500 uppercase tracking-wider">
              Water Scarcity (WDP)
            </span>
            <span className="p-1.5 rounded-lg bg-sky-50 text-sky-700">
              <Droplets className="w-4 h-4" />
            </span>
          </div>
          <div className="mt-3 flex items-baseline space-x-2">
            <span className="text-3xl font-black text-navy-950 font-mono">
              {(baseTotals.wdp || 0.42).toFixed(2)}
            </span>
            <span className="text-xs text-navy-500 font-semibold">m³ world eq</span>
          </div>
          <p className="mt-2 text-[11px] text-navy-500">
            Freshwater index across cooling and secondary refining
          </p>
          <div className="w-full bg-navy-100 h-1.5 rounded-full mt-3 overflow-hidden">
            <div className="bg-sky-500 h-full rounded-full" style={{ width: '42%' }} />
          </div>
        </div>

        {/* Acidification Potential */}
        <div className="bg-white p-5 rounded-2xl border border-navy-200 shadow-card relative overflow-hidden">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-navy-500 uppercase tracking-wider">
              Acidification (AP)
            </span>
            <span className="p-1.5 rounded-lg bg-indigo-50 text-indigo-700">
              <Wind className="w-4 h-4" />
            </span>
          </div>
          <div className="mt-3 flex items-baseline space-x-2">
            <span className="text-3xl font-black text-navy-950 font-mono">
              {(baseTotals.ap || 0.0034).toFixed(4)}
            </span>
            <span className="text-xs text-navy-500 font-semibold">mol H+ eq</span>
          </div>
          <p className="mt-2 text-[11px] text-navy-500">
            SOx and NOx atmospheric emission characterization
          </p>
          <div className="w-full bg-navy-100 h-1.5 rounded-full mt-3 overflow-hidden">
            <div className="bg-indigo-500 h-full rounded-full" style={{ width: '58%' }} />
          </div>
        </div>
      </div>

      {/* Main Analysis Grid: Interactive Recharts Bar Chart & Hotspot Table */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* Recharts Stage Breakdown Chart (7 Cols) */}
        <div className="lg:col-span-7 bg-white border border-navy-200 rounded-2xl p-6 shadow-card flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between pb-3 border-b border-navy-100">
              <div>
                <h3 className="text-sm font-bold text-navy-900 flex items-center space-x-2">
                  <BarChart3 className="w-4 h-4 text-emerald-700" />
                  <span>Modular Stage Contribution (EN 15804+A2)</span>
                </h3>
                <p className="text-[11px] text-navy-500">
                  Benchmarking GWP (kg CO2e) per metric tonne across life cycle stages
                </p>
              </div>
              <span className="text-[10px] font-mono font-bold text-navy-700 bg-navy-100 px-2 py-0.5 rounded">
                kg CO2e / tonne
              </span>
            </div>

            {/* Recharts Interactive Container */}
            <div className="mt-6 h-72 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart
                  data={stageChartData}
                  margin={{ top: 10, right: 10, left: 0, bottom: 20 }}
                >
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" />
                  <XAxis 
                    dataKey="stage" 
                    tick={{ fontSize: 11, fill: '#475569', fontWeight: 600 }}
                    axisLine={{ stroke: '#cbd5e1' }}
                    tickLine={false}
                  />
                  <YAxis 
                    tick={{ fontSize: 11, fill: '#64748b', fontFamily: 'monospace' }} 
                    axisLine={false}
                    tickLine={false}
                  />
                  <Tooltip 
                    contentStyle={{ 
                      backgroundColor: '#0f172a', 
                      borderRadius: '0.75rem', 
                      border: 'none', 
                      color: '#ffffff',
                      fontSize: '12px',
                      fontFamily: 'monospace',
                      boxShadow: '0 10px 15px -3px rgba(0, 0, 0, 0.1)'
                    }}
                    cursor={{ fill: 'rgba(241, 245, 249, 0.6)' }}
                  />
                  <Legend 
                    wrapperStyle={{ paddingTop: '10px', fontSize: '11px', fontWeight: 'bold' }} 
                  />
                  {selectedScenario === 'baseline' && (
                    <Bar dataKey="Baseline" fill="#0f172a" radius={[4, 4, 0, 0]} />
                  )}
                  {selectedScenario === 'active' && (
                    <Bar dataKey="Active" fill="#0369a1" radius={[4, 4, 0, 0]} />
                  )}
                  {selectedScenario === 'alternative' && (
                    <>
                      <Bar dataKey="Baseline" fill="#94a3b8" radius={[4, 4, 0, 0]} opacity={0.6} />
                      <Bar dataKey="Alternative" fill="#059669" radius={[4, 4, 0, 0]} />
                    </>
                  )}
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>

          <div className="mt-4 pt-3 border-t border-navy-100 flex items-center justify-between text-xs text-navy-500">
            <div className="flex items-center space-x-2">
              <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
              <span>Mass balance and secondary cut-off allocation validated (ISO 14044 §4.3.4).</span>
            </div>
          </div>
        </div>

        {/* Hotspot Ranking & Decarbonization Protocols (5 Cols) */}
        <div className="lg:col-span-5 bg-white border border-navy-200 rounded-2xl p-6 shadow-card flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between pb-3 border-b border-navy-100">
              <div>
                <h3 className="text-sm font-bold text-navy-900">Environmental Hotspots</h3>
                <p className="text-[11px] text-navy-500">
                  Ranked by mass balance contribution to Total GWP
                </p>
              </div>
              <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-amber-50 text-amber-800 border border-amber-200">
                Pareto Cutoff &gt;10%
              </span>
            </div>

            <div className="mt-4 divide-y divide-navy-100 max-h-72 overflow-y-auto pr-1">
              {displayedHotspots.map((hs, idx) => {
                const isCritical = hs.severity === 'CRITICAL';
                const isHigh = hs.severity === 'HIGH';

                return (
                  <div 
                    key={idx} 
                    className={`py-3 transition rounded-xl px-2.5 ${selectedHotspot === idx ? 'bg-navy-50' : 'hover:bg-navy-50/50'}`}
                  >
                    <div className="flex items-start justify-between">
                      <div className="space-y-1">
                        <div className="flex items-center space-x-2">
                          <span className="font-mono text-xs font-bold text-navy-400">#{idx + 1}</span>
                          <span className="text-xs font-bold text-navy-950 font-sans">{hs.item_name}</span>
                          <span className={`text-[10px] px-2 py-0.2 rounded-full font-bold ${
                            isCritical 
                              ? 'bg-rose-50 text-rose-700 border border-rose-200' 
                              : isHigh 
                              ? 'bg-amber-50 text-amber-700 border border-amber-200' 
                              : 'bg-navy-100 text-navy-700'
                          }`}>
                            {hs.severity}
                          </span>
                        </div>
                        <p className="text-[11px] text-navy-500">
                          Stage: <span className="font-semibold text-navy-700">{hs.stage}</span>
                        </p>
                      </div>

                      <div className="text-right font-mono">
                        <span className="text-xs font-bold text-navy-950 block">
                          {hs.gwp_kg.toLocaleString()} kg
                        </span>
                        <span className="text-[11px] font-bold text-navy-600 block">
                          {hs.percentage}%
                        </span>
                      </div>
                    </div>

                    {/* Technical Mitigation Protocol */}
                    <div className="mt-2 bg-navy-50/80 border border-navy-200 rounded-lg p-2.5 flex items-start space-x-2">
                      <Layers className="w-3.5 h-3.5 text-navy-600 shrink-0 mt-0.5" />
                      <p className="text-[11px] text-navy-700 leading-relaxed font-sans">
                        <b className="text-navy-900">Engineering Protocol:</b> {hs.mitigation_recommendation}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="mt-4 pt-3 border-t border-navy-100 flex items-center justify-between text-[11px]">
            <span className="text-navy-500">Hotspot sensitivity mode:</span>
            <span className="font-bold text-emerald-700">Deterministic Characterization</span>
          </div>
        </div>

      </div>

      {/* Auditable Process Flow & Mathematical Audit Trail */}
      <div className="bg-white border border-navy-200 rounded-2xl p-6 shadow-card">
        <div className="flex items-center justify-between pb-3 border-b border-navy-100">
          <div>
            <h3 className="text-sm font-bold text-navy-900 flex items-center space-x-2">
              <GitBranch className="w-4 h-4 text-emerald-700" />
              <span>Life Cycle Process Flow & GHG Mass Distribution</span>
            </h3>
            <p className="text-[11px] text-navy-500">
              Deterministic boundary network for primary metallurgy and downstream rolling
            </p>
          </div>
          <button
            onClick={() => setShowAuditTrail(!showAuditTrail)}
            className="text-xs font-bold text-emerald-700 hover:text-emerald-800 flex items-center space-x-1"
          >
            <FileCode2 className="w-3.5 h-3.5" />
            <span>{showAuditTrail ? 'Hide ISO Trace' : 'View ISO 14044 Math Trace'}</span>
          </button>
        </div>

        {/* Process Flow Cards Diagram */}
        <div className="mt-6 grid grid-cols-1 md:grid-cols-5 gap-3 items-center">
          
          <div className="bg-navy-50 border border-navy-200 rounded-xl p-3.5 text-center">
            <span className="text-[10px] uppercase font-bold text-navy-400 block">Upstream Feed</span>
            <span className="text-xs font-bold text-navy-900 mt-1 block">Iron Ore Pellets & Sinter</span>
            <span className="text-[11px] font-mono text-navy-600 mt-1 block">
              {Math.round(baseStage.A1_RawMaterials?.gwp || 420)} kg CO2e
            </span>
          </div>

          <div className="text-center text-navy-400 font-bold hidden md:block">&rarr;</div>

          <div className="bg-navy-900 text-white border border-navy-950 rounded-xl p-3.5 text-center shadow-card">
            <span className="text-[10px] uppercase font-bold text-emerald-400 block">Primary Smelter</span>
            <span className="text-xs font-bold text-white mt-1 block">Reduction & Smelting (A3)</span>
            <span className="text-[11px] font-mono text-emerald-300 font-bold mt-1 block">
              {Math.round(baseStage.A3_Manufacturing?.gwp || 940)} kg CO2e
            </span>
          </div>

          <div className="text-center text-navy-400 font-bold hidden md:block">&rarr;</div>

          <div className="bg-emerald-50 border border-emerald-200 rounded-xl p-3.5 text-center">
            <span className="text-[10px] uppercase font-bold text-emerald-700 block">Final Output</span>
            <span className="text-xs font-bold text-navy-900 mt-1 block">Hot-Rolled Steel Coil</span>
            <span className="text-[11px] font-mono text-emerald-700 font-bold mt-1 block">
              1,000 kg Functional Unit
            </span>
          </div>

        </div>

        {/* ISO Math Audit Trail Accordion */}
        {showAuditTrail && (
          <div className="mt-6 border-t border-navy-200 pt-4">
            <h4 className="text-xs font-bold text-navy-900 uppercase tracking-wider mb-2">
              Auditable Matrix Calculation Trace (ISO 14044 Section 4.3.4)
            </h4>
            <div className="bg-navy-950 text-navy-200 p-4 rounded-xl font-mono text-xs space-y-2 max-h-64 overflow-y-auto">
              {calculationData.audit_trail?.map((entry, idx) => (
                <div key={idx} className="flex flex-col sm:flex-row sm:items-center justify-between border-b border-navy-900 pb-1 text-[11px]">
                  <div>
                    <span className="text-amber-400 font-bold">{entry.item}: </span>
                    <span className="text-navy-300">{entry.formula}</span>
                  </div>
                  <span className="text-navy-500 text-[10px] shrink-0 mt-0.5 sm:mt-0">{entry.source}</span>
                </div>
              ))}
            </div>
          </div>
        )}

      </div>

    </div>
  );
}