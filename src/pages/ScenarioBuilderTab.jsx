import React, { useState, useEffect } from 'react';
import { 
  GitCompare, 
  ArrowRight, 
  CheckCircle2, 
  TrendingDown, 
  Flame, 
  Sliders, 
  RefreshCw,
  Plus,
  Layers,
  Zap,
  Leaf,
  IndianRupee,
  ShieldCheck
} from 'lucide-react';
import { compareScenarios, createDesign } from '../services/api';

export default function ScenarioBuilderTab({ currentProject, currentDesign, onRefresh, onSelectDesign }) {
  const [comparisonResults, setComparisonResults] = useState(null);
  const [loading, setLoading] = useState(false);
  const [newScenarioName, setNewScenarioName] = useState('');
  const [creating, setCreating] = useState(false);

  // Material Swap Simulation state tailored for Indian steelmaking
  const [simulatedRoute, setSimulatedRoute] = useState('bf_bof'); // 'bf_bof' vs 'dri_eaf' vs 'h2_dri'
  const [simulatedBiocarbon, setSimulatedBiocarbon] = useState(20);
  const [simulatedPower, setSimulatedPower] = useState('cea'); // 'cea' vs 'solar_ppa'

  useEffect(() => {
    if (currentProject && currentProject.designs && currentProject.designs.length > 0) {
      loadComparison();
    }
  }, [currentProject]);

  const loadComparison = async () => {
    if (!currentProject || !currentProject.designs) return;
    setLoading(true);
    try {
      const designIds = currentProject.designs.map(d => d.id);
      const res = await compareScenarios(designIds);
      setComparisonResults(res.scenarios || []);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleCreateNewIteration = async () => {
    if (!newScenarioName.trim() || !currentProject || !currentDesign) return;
    setCreating(true);
    try {
      const res = await createDesign(currentProject.id, {
        name: newScenarioName.trim(),
        iteration_label: `v${(currentProject.designs?.length || 1) + 1}.0-Branch`,
        clone_from_design_id: currentDesign.id,
        is_baseline: false
      });
      setNewScenarioName('');
      onRefresh();
      if (res.design_id) {
        onSelectDesign(res.design_id);
      }
    } catch (err) {
      alert('Error creating scenario branch: ' + err.message);
    } finally {
      setCreating(false);
    }
  };

  // Instant simulation metrics
  let simBase = 2550;
  if (simulatedRoute === 'dri_eaf') simBase = 1480;
  if (simulatedRoute === 'h2_dri') simBase = 380;
  const simBioSavings = (simulatedBiocarbon / 100) * 450;
  const simPpaSavings = simulatedPower === 'solar_ppa' ? 280 : 0;
  const simNetGwp = Math.max(simBase - simBioSavings - simPpaSavings, 150);
  const simCbamTonne = simNetGwp / 1000;
  const simShieldedInr = Math.round(Math.max((2.55 - simCbamTonne), 0) * 6480);

  return (
    <div className="space-y-6 text-left font-sans">
      
      {/* Overview Banner */}
      <div className="bg-white border border-navy-200 rounded-2xl p-6 shadow-card flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center space-x-2">
            <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-navy-500 bg-navy-100 px-2 py-0.5 rounded">
              LCA Analyst Workspace
            </span>
            <span className="text-xs px-2.5 py-0.5 rounded-md bg-emerald-50 text-emerald-800 font-bold border border-emerald-200">
              Comparative Mass Balance & Decarbonization Roadmap
            </span>
          </div>
          <h2 className="text-xl font-black text-navy-900 tracking-tight mt-1">
            Indian Metallurgical Scenario Comparison & Branching
          </h2>
          <p className="text-xs text-navy-500 mt-0.5 max-w-2xl">
            Side-by-side comparison tables benchmarking decarbonization routes (BF-BOF vs Sponge Iron DRI vs Net-Zero 2070 H2-DRI) and evaluating export margin protection before plant capital expenditure.
          </p>
        </div>

        {/* Clone / Branch New Scenario */}
        <div className="flex items-center space-x-2 shrink-0">
          <input
            type="text"
            placeholder="New scenario branch name..."
            value={newScenarioName}
            onChange={(e) => setNewScenarioName(e.target.value)}
            className="border border-navy-300 rounded-xl px-3 py-2 text-xs focus:ring-2 focus:ring-emerald-500 focus:outline-none text-navy-900 font-medium"
          />
          <button
            onClick={handleCreateNewIteration}
            disabled={creating || !newScenarioName.trim()}
            className="inline-flex items-center space-x-1.5 px-4 py-2 bg-emerald-cta hover:bg-emerald-700 text-white rounded-xl text-xs font-bold shadow-subtle transition disabled:opacity-50 shrink-0"
          >
            <Plus className="w-3.5 h-3.5" />
            <span>Branch Route</span>
          </button>
        </div>
      </div>

      {/* Side-by-Side Comparison Cards */}
      <div className="bg-white border border-navy-200 rounded-2xl p-6 shadow-card space-y-4">
        <div className="flex items-center justify-between border-b border-navy-100 pb-3">
          <h3 className="text-sm font-bold text-navy-900">Active Facility Process Iterations</h3>
          <button
            onClick={loadComparison}
            disabled={loading}
            className="text-xs text-navy-500 hover:text-navy-900 flex items-center space-x-1 transition font-semibold"
          >
            <RefreshCw className={`w-3.5 h-3.5 ${loading ? 'animate-spin text-emerald-600' : ''}`} />
            <span>Refresh Table</span>
          </button>
        </div>

        {loading ? (
          <div className="py-12 text-center text-xs text-navy-400">Loading comparison metrics...</div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs border-collapse">
              <thead>
                <tr className="bg-navy-50/50 text-navy-500 uppercase text-[10px] tracking-wider border-b border-navy-200 font-bold">
                  <th className="py-3 px-4">Design Iteration</th>
                  <th className="py-3 px-3">Type</th>
                  <th className="py-3 px-4 text-right">Total GWP (kg CO2e/t)</th>
                  <th className="py-3 px-4 text-right">Abatement vs Baseline</th>
                  <th className="py-3 px-4 text-right">EU CBAM Embedded</th>
                  <th className="py-3 px-4 text-right">Export Margin Shield (₹/t)</th>
                  <th className="py-3 px-3 text-center">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-navy-100 font-mono">
                {comparisonResults?.map((scen) => {
                  const isBaseline = scen.is_baseline;
                  const deltaPct = scen.delta_pct || 0;
                  const isImprovement = deltaPct < 0;

                  return (
                    <tr 
                      key={scen.design_id} 
                      className={`hover:bg-navy-50/50 transition ${scen.design_id === currentDesign?.id ? 'bg-emerald-50/30' : ''}`}
                    >
                      <td className="py-3 px-4 font-sans font-bold text-navy-950">
                        <div className="flex items-center space-x-2">
                          <span>{scen.design_name}</span>
                          <span className="text-[10px] px-2 py-0.5 rounded bg-navy-100 text-navy-700 font-mono font-bold">
                            {scen.iteration_label}
                          </span>
                        </div>
                      </td>
                      <td className="py-3 px-3 font-sans">
                        {isBaseline ? (
                          <span className="text-[10px] px-2 py-0.5 rounded-full font-bold bg-navy-100 text-navy-700">
                            Baseline
                          </span>
                        ) : (
                          <span className="text-[10px] px-2 py-0.5 rounded-full font-bold bg-emerald-50 text-emerald-800 border border-emerald-200">
                            Green Scenario
                          </span>
                        )}
                      </td>
                      <td className="py-3 px-4 text-right font-black text-navy-950">
                        {Math.round(scen.total_gwp).toLocaleString()}
                      </td>
                      <td className="py-3 px-4 text-right">
                        {isBaseline ? (
                          <span className="text-navy-400 font-sans text-[11px]">— Reference —</span>
                        ) : (
                          <span className={`font-bold ${isImprovement ? 'text-emerald-700' : 'text-amber-700'}`}>
                            {deltaPct > 0 ? `+${deltaPct}%` : `${deltaPct}%`}
                          </span>
                        )}
                      </td>
                      <td className="py-3 px-4 text-right text-navy-900 font-semibold">
                        {scen.cbam_embedded_co2?.toFixed(3)} t
                      </td>
                      <td className="py-3 px-4 text-right text-emerald-700 font-bold">
                        ₹{scen.margin_shielded_inr_per_tonne ? Math.round(scen.margin_shielded_inr_per_tonne).toLocaleString() : '0'}
                      </td>
                      <td className="py-3 px-3 text-center font-sans">
                        {scen.design_id === currentDesign?.id ? (
                          <span className="text-[10px] text-emerald-700 font-bold">Active</span>
                        ) : (
                          <button
                            onClick={() => onSelectDesign(scen.design_id)}
                            className="text-xs text-navy-700 hover:text-navy-950 font-bold underline transition"
                          >
                            Load
                          </button>
                        )}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* Interactive Quick Parameter Experimentation Box */}
      <div className="bg-white border border-navy-200 rounded-2xl p-6 shadow-card space-y-4">
        <div className="flex items-center space-x-2 text-navy-900 font-bold text-sm">
          <Sliders className="w-4 h-4 text-emerald-600" />
          <span>Rapid Material Sensitivity Simulation</span>
        </div>
        <p className="text-xs text-navy-500">
          Simulate carbon impact and border tariff avoidance before creating formal model iterations.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-2">
          <div>
            <label className="block text-xs font-bold text-navy-800 mb-1">Metallurgy Route</label>
            <select
              value={simulatedRoute}
              onChange={(e) => setSimulatedRoute(e.target.value)}
              className="w-full border border-navy-300 rounded-xl p-2.5 text-xs font-semibold focus:ring-2 focus:ring-emerald-500 focus:outline-none"
            >
              <option value="bf_bof">Conventional BF-BOF Baseline</option>
              <option value="dri_eaf">Sponge Iron (DRI) + EAF Scrap</option>
              <option value="h2_dri">Net-Zero 2070 Green H2-DRI</option>
            </select>
          </div>

          <div>
            <label className="block text-xs font-bold text-navy-800 mb-1">Agro-Biocarbon Reductant ({simulatedBiocarbon}%)</label>
            <input
              type="range"
              min="0"
              max="30"
              step="5"
              value={simulatedBiocarbon}
              onChange={(e) => setSimulatedBiocarbon(Number(e.target.value))}
              className="w-full h-2 bg-navy-200 rounded-lg appearance-none cursor-pointer accent-emerald-cta mt-3"
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-navy-800 mb-1">Electricity Power Source</label>
            <select
              value={simulatedPower}
              onChange={(e) => setSimulatedPower(e.target.value)}
              className="w-full border border-navy-300 rounded-xl p-2.5 text-xs font-semibold focus:ring-2 focus:ring-emerald-500 focus:outline-none"
            >
              <option value="cea">CEA Central Grid (0.718 kg/kWh)</option>
              <option value="solar_ppa">Solar/Wind Captive PPA (0.035 kg/kWh)</option>
            </select>
          </div>
        </div>

        {/* Simulation Output Banner */}
        <div className="p-4 rounded-xl bg-navy-900 text-white flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs">
          <div>
            <span className="text-navy-400 block text-[10px] uppercase font-bold">Simulated Product Carbon</span>
            <span className="text-xl font-black font-mono text-white">
              {Math.round(simNetGwp).toLocaleString()} kg CO2e / tonne
            </span>
          </div>

          <div className="text-left sm:text-right">
            <span className="text-navy-400 block text-[10px] uppercase font-bold">Export Margin Shielded</span>
            <span className="text-xl font-black font-mono text-emerald-400">
              ₹{simShieldedInr.toLocaleString()} / tonne
            </span>
          </div>
        </div>
      </div>

    </div>
  );
}
