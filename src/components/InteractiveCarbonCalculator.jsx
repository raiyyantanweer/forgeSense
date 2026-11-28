import React, { useState } from 'react';
import { 
  Calculator, 
  TrendingDown, 
  ShieldCheck, 
  Factory, 
  Zap, 
  Leaf, 
  ArrowRight,
  BarChart3,
  IndianRupee
} from 'lucide-react';

export default function InteractiveCarbonCalculator({ onLaunchWorkspace }) {
  const [productionTonnes, setProductionTonnes] = useState(1200000);
  const [productionRoute, setProductionRoute] = useState('bf_bof'); // 'bf_bof', 'dri_eaf', 'h2_dri'
  const [gridChoice, setGridChoice] = useState('cea_national'); // 'cea_national', 'eastern_grid', 'solar_wind_ppa'
  const [reductantBlend, setReductantBlend] = useState(20); // 0 to 30% agro-biocarbon

  // Deterministic calculation logic tailored for Indian metallurgy (ISO 14044 baseline)
  let baseEmissionKg = 2550; // Conventional Indian BF-BOF baseline (2.55 t CO2/t)
  if (productionRoute === 'dri_eaf') baseEmissionKg = 1480; // Sponge Iron DRI + EAF
  if (productionRoute === 'h2_dri') baseEmissionKg = 380;   // Green Hydrogen DRI + EAF

  // CEA Grid factors delta vs standard thermal mix
  let gridDelta = 0;
  if (gridChoice === 'eastern_grid') gridDelta = 35;
  else if (gridChoice === 'solar_wind_ppa') gridDelta = -285; // Solar/Wind PPA displacement

  // Agro-biocarbon savings (displacing metallurgical coal)
  const biocarbonSavingsKg = (reductantBlend / 100) * 480;
  const netCarbonPerTonneKg = Math.max(baseEmissionKg + gridDelta - biocarbonSavingsKg, 150);
  const netCarbonTonnes = netCarbonPerTonneKg / 1000;

  // EU ETS / CBAM benchmark: 1.328 t CO2 per tonne steel
  const cbamBenchmarkTonnes = 1.328;
  const euaPriceEur = 72.0;
  const eurToInr = 90.0;
  const euaPriceInr = euaPriceEur * eurToInr; // ₹6,480 per tonne CO2

  // Tariff exposure on European shipments:
  const excessCarbonTonne = Math.max(netCarbonTonnes - cbamBenchmarkTonnes, 0);
  const cbamTariffPerTonneInr = Math.round(excessCarbonTonne * euaPriceInr);
  
  // Baseline exposure without decarbonization:
  const baselineExcess = Math.max((2550 / 1000) - cbamBenchmarkTonnes, 0);
  const baselineTariffInr = Math.round(baselineExcess * euaPriceInr); // ~₹7,918/tonne
  
  // Export margin shielded:
  const exportMarginShieldedInr = Math.max(baselineTariffInr - cbamTariffPerTonneInr, 0);
  const annualMarginShieldedCrores = Math.round(((exportMarginShieldedInr * productionTonnes) / 10000000) * 10) / 10;
  const annualCarbonAvoidedTonnes = Math.round(((2550 - netCarbonPerTonneKg) * productionTonnes) / 1000);

  const complianceStatus = netCarbonTonnes <= cbamBenchmarkTonnes;

  return (
    <div className="bg-white rounded-3xl border border-navy-200 shadow-elevated p-6 sm:p-10 max-w-5xl mx-auto text-left font-sans">
      
      {/* Header Strip */}
      <div className="flex flex-col md:flex-row md:items-center justify-between pb-6 border-b border-navy-100 gap-4">
        <div>
          <div className="flex items-center space-x-2 text-emerald-700 font-bold text-xs uppercase tracking-wider mb-1">
            <Calculator className="w-4 h-4 text-emerald-600" />
            <span>Deterministic Sensitivity & Export Tariff Shield Model</span>
          </div>
          <h3 className="text-xl sm:text-2xl font-black text-navy-950 tracking-tight">
            Estimate Indian Plant Abatement & EU CBAM Margin Protection
          </h3>
          <p className="text-xs text-navy-500 mt-1">
            Deterministic mass balance engine calibrated with CEA India CO2 baseline (0.718 kg/kWh) and European ETS benchmark allowances (€72 / ₹6,480 per tonne EUA).
          </p>
        </div>

        <div className="flex items-center space-x-2 shrink-0">
          <span className="text-xs font-semibold text-navy-600">Export Protection:</span>
          <span className={`px-3 py-1 rounded-xl text-xs font-mono font-bold ${
            complianceStatus ? 'bg-emerald-50 text-emerald-800 border border-emerald-200' : 'bg-amber-50 text-amber-800 border border-amber-200'
          }`}>
            {complianceStatus ? '100% CBAM Tariff Shielded' : 'Partial Tariff Exposure'}
          </span>
        </div>
      </div>

      <div className="mt-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
        
        {/* Left Column: Interactive Inputs (7 cols) */}
        <div className="lg:col-span-7 space-y-6">
          
          {/* Production Volume */}
          <div className="space-y-2">
            <div className="flex items-center justify-between text-xs">
              <label className="font-bold text-navy-900 flex items-center space-x-1.5">
                <Factory className="w-3.5 h-3.5 text-navy-500" />
                <span>Annual Metallurgical Output</span>
              </label>
              <span className="font-mono font-bold text-navy-900 bg-navy-50 px-2.5 py-0.5 rounded border border-navy-200">
                {productionTonnes.toLocaleString()} metric tonnes / year
              </span>
            </div>
            <input
              type="range"
              min="100000"
              max="5000000"
              step="100000"
              value={productionTonnes}
              onChange={(e) => setProductionTonnes(Number(e.target.value))}
              className="w-full h-2 bg-navy-200 rounded-lg appearance-none cursor-pointer accent-emerald-cta"
            />
            <div className="flex justify-between text-[10px] text-navy-400 font-mono">
              <span>1 Lakh tonnes</span>
              <span>25 Lakh tonnes</span>
              <span>50 Lakh tonnes (5 MTPA)</span>
            </div>
          </div>

          {/* Process Route Selection */}
          <div className="space-y-2">
            <label className="block text-xs font-bold text-navy-900">
              Primary Metallurgical Route
            </label>
            <div className="grid grid-cols-3 gap-2.5">
              <button
                type="button"
                onClick={() => setProductionRoute('bf_bof')}
                className={`p-3 rounded-xl border text-xs text-left transition ${
                  productionRoute === 'bf_bof'
                    ? 'border-emerald-600 bg-emerald-50/50 text-navy-950 font-bold shadow-subtle'
                    : 'border-navy-200 bg-white hover:bg-navy-50 text-navy-700'
                }`}
              >
                <span className="block font-bold">Indian BF-BOF</span>
                <span className="text-[10px] text-navy-500 font-mono">Baseline ~2.55 t CO2/t</span>
              </button>

              <button
                type="button"
                onClick={() => setProductionRoute('dri_eaf')}
                className={`p-3 rounded-xl border text-xs text-left transition ${
                  productionRoute === 'dri_eaf'
                    ? 'border-emerald-600 bg-emerald-50/50 text-navy-950 font-bold shadow-subtle'
                    : 'border-navy-200 bg-white hover:bg-navy-50 text-navy-700'
                }`}
              >
                <span className="block font-bold">Sponge Iron (DRI)</span>
                <span className="text-[10px] text-navy-500 font-mono">EAF + Scrap (~1.48 t)</span>
              </button>

              <button
                type="button"
                onClick={() => setProductionRoute('h2_dri')}
                className={`p-3 rounded-xl border text-xs text-left transition ${
                  productionRoute === 'h2_dri'
                    ? 'border-emerald-600 bg-emerald-50/50 text-navy-950 font-bold shadow-subtle'
                    : 'border-navy-200 bg-white hover:bg-navy-50 text-navy-700'
                }`}
              >
                <span className="block font-bold">Net-Zero 2070</span>
                <span className="text-[10px] text-navy-500 font-mono">Green H2-DRI (~0.38 t)</span>
              </button>
            </div>
          </div>

          {/* Electricity Grid Power Supply */}
          <div className="space-y-2">
            <label className="block text-xs font-bold text-navy-900">
              Electricity Power Sourcing (CEA Central Database)
            </label>
            <div className="grid grid-cols-3 gap-2.5">
              <button
                type="button"
                onClick={() => setGridChoice('cea_national')}
                className={`p-2.5 rounded-xl border text-xs text-left transition ${
                  gridChoice === 'cea_national'
                    ? 'border-emerald-600 bg-emerald-50/50 text-navy-950 font-bold shadow-subtle'
                    : 'border-navy-200 bg-white hover:bg-navy-50 text-navy-700'
                }`}
              >
                <span className="block font-semibold">CEA National Grid</span>
                <span className="text-[10px] text-navy-500 font-mono">0.718 kg CO2/kWh</span>
              </button>

              <button
                type="button"
                onClick={() => setGridChoice('eastern_grid')}
                className={`p-2.5 rounded-xl border text-xs text-left transition ${
                  gridChoice === 'eastern_grid'
                    ? 'border-emerald-600 bg-emerald-50/50 text-navy-950 font-bold shadow-subtle'
                    : 'border-navy-200 bg-white hover:bg-navy-50 text-navy-700'
                }`}
              >
                <span className="block font-semibold">Eastern Region</span>
                <span className="text-[10px] text-navy-500 font-mono">Odisha/Jkd (0.785 kg)</span>
              </button>

              <button
                type="button"
                onClick={() => setGridChoice('solar_wind_ppa')}
                className={`p-2.5 rounded-xl border text-xs text-left transition ${
                  gridChoice === 'solar_wind_ppa'
                    ? 'border-emerald-600 bg-emerald-50/50 text-navy-950 font-bold shadow-subtle'
                    : 'border-navy-200 bg-white hover:bg-navy-50 text-navy-700'
                }`}
              >
                <span className="block font-semibold">Solar/Wind PPA</span>
                <span className="text-[10px] text-emerald-700 font-mono font-bold">Captive Open Access</span>
              </button>
            </div>
          </div>

          {/* Agro-Biocarbon Reductant Slider */}
          <div className="space-y-2">
            <div className="flex items-center justify-between text-xs">
              <label className="font-bold text-navy-900 flex items-center space-x-1.5">
                <Leaf className="w-3.5 h-3.5 text-emerald-600" />
                <span>Pyrolyzed Agro-Biocarbon Tuyere Injection Blend</span>
              </label>
              <span className="font-mono font-bold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded border border-emerald-200">
                {reductantBlend}% Blend (-{Math.round(biocarbonSavingsKg)} kg CO2e/t)
              </span>
            </div>
            <input
              type="range"
              min="0"
              max="30"
              step="5"
              value={reductantBlend}
              onChange={(e) => setReductantBlend(Number(e.target.value))}
              className="w-full h-2 bg-navy-200 rounded-lg appearance-none cursor-pointer accent-emerald-cta"
            />
            <div className="flex justify-between text-[10px] text-navy-400 font-mono">
              <span>0% (Fossil Only)</span>
              <span>15% Blend</span>
              <span>30% High-Ratio Biocarbon</span>
            </div>
          </div>

        </div>

        {/* Right Column: Financial & Emissions Outputs in INR (5 cols) */}
        <div className="lg:col-span-5 bg-navy-900 text-white rounded-2xl p-6 sm:p-7 space-y-5 border border-navy-800 shadow-elevated">
          
          <div className="flex items-center justify-between pb-3 border-b border-navy-800">
            <span className="text-xs font-bold uppercase tracking-wider text-navy-400">
              Plant Carbon & Export Metrics
            </span>
            <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-emerald-950 text-emerald-400 font-bold border border-emerald-800">
              SEBI BRSR Core
            </span>
          </div>

          {/* Net Carbon Intensity */}
          <div>
            <span className="text-xs text-navy-300 block mb-1">Calculated Specific Carbon Intensity</span>
            <div className="flex items-baseline space-x-2">
              <span className="text-3xl sm:text-4xl font-black font-mono text-white">
                {netCarbonPerTonneKg.toLocaleString()}
              </span>
              <span className="text-xs text-navy-400 font-mono">kg CO2e / tonne</span>
            </div>
            <span className="text-[11px] text-emerald-400 mt-1 block">
              {netCarbonTonnes <= 2.0 ? '✓ Aligned with Ministry of Steel Green Tech 2030 Target' : 'Transition pathway recommended'}
            </span>
          </div>

          {/* Export Margin Shielded in INR */}
          <div className="p-4 rounded-xl bg-navy-950 border border-navy-800 space-y-2">
            <div className="flex items-center justify-between text-xs">
              <span className="text-navy-300 font-semibold">EU CBAM Tariff Shielded:</span>
              <span className="font-mono font-black text-emerald-400 text-sm">
                ₹{exportMarginShieldedInr.toLocaleString()} / tonne
              </span>
            </div>
            <div className="flex items-center justify-between text-xs">
              <span className="text-navy-300 font-semibold">Annual Margin Protected:</span>
              <span className="font-mono font-black text-white text-base">
                ₹{annualMarginShieldedCrores.toLocaleString()} Crores / yr
              </span>
            </div>
            <p className="text-[10px] text-navy-400 font-sans border-t border-navy-800/80 pt-1.5 mt-1">
              Protects Indian export profits against EU border customs penalties (Regulation 2023/956 at €72/t ETS allowance).
            </p>
          </div>

          {/* Annual Carbon Avoided */}
          <div className="flex justify-between items-center text-xs pt-1 border-t border-navy-800 font-mono">
            <span className="text-navy-400 font-sans">Total Annual CO2 Abatement:</span>
            <span className="font-bold text-white">
              {annualCarbonAvoidedTonnes.toLocaleString()} metric tonnes
            </span>
          </div>

          <button
            onClick={onLaunchWorkspace}
            className="w-full py-3 bg-emerald-cta hover:bg-emerald-600 active:scale-95 text-white font-bold rounded-xl text-xs transition flex items-center justify-center space-x-2 shadow-card"
          >
            <span>Model Your Plant in ForgeSense Workspace</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>

        </div>

      </div>

    </div>
  );
}
