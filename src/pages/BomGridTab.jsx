import React, { useState } from 'react';
import { 
  Plus, 
  Trash2, 
  Search, 
  Settings2, 
  Check, 
  AlertCircle,
  Database,
  ArrowRight,
  ExternalLink,
  ShieldCheck,
  FileSpreadsheet
} from 'lucide-react';
import { addMaterialInput, updateMaterialInput, deleteMaterialInput, searchMaterials } from '../services/api';

export default function BomGridTab({ currentDesign, onRefresh, calculationData }) {
  const [editingItem, setEditingItem] = useState(null);
  const [searchModalOpen, setSearchModalOpen] = useState(false);
  const [activeItemForSearch, setActiveItemForSearch] = useState(null);
  const [datasetSearchResults, setDatasetSearchResults] = useState([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [searching, setSearching] = useState(false);

  const [newRowStageId, setNewRowStageId] = useState(null);
  const [newItemName, setNewItemName] = useState('');
  const [newItemQty, setNewItemQty] = useState(100);
  const [newItemUnit, setNewItemUnit] = useState('kg');

  const [overrideModalItem, setOverrideModalItem] = useState(null);
  const [customFactorInput, setCustomFactorInput] = useState('');
  const [supplierEpdInput, setSupplierEpdInput] = useState('');

  const handleOpenDatasetSearch = async (item) => {
    setActiveItemForSearch(item);
    setSearchQuery(item.item_name || '');
    setSearchModalOpen(true);
    setSearching(true);
    try {
      const results = await searchMaterials({ q: item.item_name });
      setDatasetSearchResults(results);
    } catch (err) {
      console.error(err);
    } finally {
      setSearching(false);
    }
  };

  const handleDoSearch = async (q) => {
    setSearchQuery(q);
    setSearching(true);
    try {
      const results = await searchMaterials({ q });
      setDatasetSearchResults(results);
    } catch (err) {
      console.error(err);
    } finally {
      setSearching(false);
    }
  };

  const handleSelectDataset = async (dataset) => {
    if (!activeItemForSearch || !currentDesign) return;
    try {
      await updateMaterialInput(currentDesign.id, activeItemForSearch.id, {
        dataset_id: dataset.id
      });
      setSearchModalOpen(false);
      onRefresh();
    } catch (err) {
      alert('Error updating dataset binding: ' + err.message);
    }
  };

  const handleInlineSave = async (itemId, field, value) => {
    if (!currentDesign) return;
    try {
      await updateMaterialInput(currentDesign.id, itemId, {
        [field]: Number(value) || value
      });
      onRefresh();
    } catch (err) {
      console.error(err);
    }
  };

  const handleDeleteItem = async (itemId) => {
    if (!currentDesign || !window.confirm('Remove this line from the Bill of Materials?')) return;
    try {
      await deleteMaterialInput(currentDesign.id, itemId);
      onRefresh();
    } catch (err) {
      alert('Error deleting item: ' + err.message);
    }
  };

  const handleAddNewItem = async (stageId) => {
    if (!newItemName.trim() || !currentDesign) return;
    try {
      await addMaterialInput(currentDesign.id, {
        sub_assembly_id: stageId,
        item_name: newItemName.trim(),
        quantity: Number(newItemQty) || 1.0,
        unit: newItemUnit
      });
      setNewRowStageId(null);
      setNewItemName('');
      setNewItemQty(100);
      onRefresh();
    } catch (err) {
      alert('Error adding item: ' + err.message);
    }
  };

  const handleSaveOverride = async () => {
    if (!overrideModalItem || !currentDesign) return;
    try {
      const hasCustom = customFactorInput.trim() !== '';
      await updateMaterialInput(currentDesign.id, overrideModalItem.id, {
        has_custom_override: hasCustom,
        custom_gwp_override: hasCustom ? parseFloat(customFactorInput) : null,
        supplier_epd_number: supplierEpdInput.trim() || null
      });
      setOverrideModalItem(null);
      onRefresh();
    } catch (err) {
      alert('Error saving custom override: ' + err.message);
    }
  };

  if (!currentDesign) {
    return <div className="p-8 text-center text-navy-500">No active plant model selected.</div>;
  }

  return (
    <div className="space-y-6 text-left font-sans">
      
      {/* Design Header & Mass Allocation Strategy Bar */}
      <div className="bg-white border border-navy-200 rounded-2xl p-6 shadow-card flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center space-x-2">
            <h2 className="text-xl font-bold text-navy-950">{currentDesign.name}</h2>
            <span className="text-xs px-2.5 py-0.5 rounded-lg bg-navy-100 text-navy-800 font-mono font-bold border border-navy-200">
              {currentDesign.iteration_label}
            </span>
            {currentDesign.is_baseline && (
              <span className="text-xs px-2.5 py-0.5 rounded-lg bg-emerald-50 text-emerald-800 font-bold border border-emerald-200">
                Baseline Reference
              </span>
            )}
          </div>
          <p className="text-xs text-navy-500 mt-1 max-w-2xl">
            Spreadsheet data-grid interface for inventory entry of raw materials, fuels, power consumption, and co-product mass allocations.
          </p>
        </div>

        <div className="flex items-center space-x-5 bg-navy-50 p-3 rounded-xl border border-navy-200 text-xs shrink-0">
          <div>
            <span className="text-navy-400 block text-[10px] uppercase font-bold">Allocation Standard</span>
            <span className="font-bold text-navy-800">ISO 14044 Mass Balance</span>
          </div>
          <div className="h-7 w-px bg-navy-200" />
          <div>
            <span className="text-navy-400 block text-[10px] uppercase font-bold">Embodied Carbon</span>
            <span className="font-mono font-black text-navy-950 text-sm">
              {calculationData?.totals?.gwp_total ? `${Math.round(calculationData.totals.gwp_total).toLocaleString()} kg CO2e/t` : '—'}
            </span>
          </div>
        </div>
      </div>

      {/* Hierarchical SubAssembly Stages & BOM Grid */}
      <div className="space-y-6">
        {currentDesign.sub_assemblies?.map((stage) => {
          const stageTotal = stage.material_inputs?.reduce((acc, curr) => {
            const factor = curr.has_custom_override && curr.custom_gwp_override 
              ? curr.custom_gwp_override 
              : (curr.dataset?.gwp_total || 0);
            return acc + (curr.quantity * factor);
          }, 0);

          return (
            <div key={stage.id} className="bg-white border border-navy-200 rounded-2xl overflow-hidden shadow-card">
              
              {/* Stage Header */}
              <div className="bg-navy-50 px-6 py-3.5 border-b border-navy-200 flex items-center justify-between">
                <div className="flex items-center space-x-3">
                  <span className="w-8 h-8 rounded-lg bg-navy-900 text-white font-mono font-black text-xs flex items-center justify-center">
                    {stage.stage_code}
                  </span>
                  <div>
                    <h3 className="text-xs font-bold text-navy-950">{stage.name}</h3>
                    <span className="text-[10px] text-navy-500">
                      {stage.material_inputs?.length || 0} active inputs mapped
                    </span>
                  </div>
                </div>

                <div className="flex items-center space-x-3">
                  <span className="text-xs font-mono font-bold text-navy-700 bg-white px-3 py-1 rounded-lg border border-navy-200 shadow-subtle">
                    Stage Total: <span className="text-navy-950">{Math.round(stageTotal || 0).toLocaleString()} kg CO2e</span>
                  </span>
                  <button
                    onClick={() => {
                      setNewRowStageId(stage.id);
                      setNewItemName('');
                    }}
                    className="inline-flex items-center space-x-1 px-3 py-1 rounded-lg text-xs font-bold bg-white border border-navy-300 text-navy-800 hover:bg-navy-50 transition shadow-subtle"
                  >
                    <Plus className="w-3.5 h-3.5 text-navy-600" />
                    <span>Add Input</span>
                  </button>
                </div>
              </div>

              {/* Dense Professional Spreadsheet Table */}
              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs border-collapse">
                  <thead>
                    <tr className="bg-navy-50/50 border-b border-navy-200 text-navy-500 font-bold uppercase text-[10px] tracking-wider">
                      <th className="py-3 px-4 w-1/4">Material / Process / Fuel Feedstock</th>
                      <th className="py-3 px-4 w-1/4">Verified Environmental Factor (CEA / Ecoinvent / IBM)</th>
                      <th className="py-3 px-3 w-28 text-right">Quantity</th>
                      <th className="py-3 px-2 w-20">Declared Unit</th>
                      <th className="py-3 px-3 w-20 text-right" title="Scrap / Process Loss Rate %">Loss %</th>
                      <th className="py-3 px-3 w-24 text-right" title="By-Product Burden Allocation %">Co-Product %</th>
                      <th className="py-3 px-3 w-24 text-right">Factor (CO2e/u)</th>
                      <th className="py-3 px-4 w-28 text-right font-bold text-navy-950">GWP Total</th>
                      <th className="py-3 px-3 w-16 text-center">Action</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-navy-100">
                    {stage.material_inputs?.length === 0 ? (
                      <tr>
                        <td colSpan={9} className="py-6 text-center text-navy-400 italic">
                          No inputs registered in this life cycle module. Click "Add Input" to record inventory data.
                        </td>
                      </tr>
                    ) : (
                      stage.material_inputs?.map((item) => {
                        const factor = item.has_custom_override && item.custom_gwp_override !== null
                          ? item.custom_gwp_override
                          : (item.dataset?.gwp_total ?? 0.0);
                        const effectiveQty = item.quantity * (1 + (item.waste_rate_pct || 0) / 100);
                        const allocMult = item.by_product_allocation_pct ? (100 - item.by_product_allocation_pct) / 100 : 1;
                        const rowTotal = effectiveQty * factor * allocMult;

                        return (
                          <tr key={item.id} className="hover:bg-navy-50/50 transition font-mono text-xs">
                            
                            {/* Material Name */}
                            <td className="py-2.5 px-4 font-sans font-semibold text-navy-950">
                              <input
                                type="text"
                                defaultValue={item.item_name}
                                onBlur={(e) => handleInlineSave(item.id, 'item_name', e.target.value)}
                                className="w-full bg-transparent hover:bg-white focus:bg-white px-2 py-1 rounded border border-transparent hover:border-navy-300 focus:border-navy-600 focus:outline-none transition font-semibold"
                              />
                            </td>

                            {/* Verified Node Binding */}
                            <td className="py-2.5 px-4 font-sans">
                              <button
                                onClick={() => handleOpenDatasetSearch(item)}
                                className="text-left flex items-center justify-between w-full px-2.5 py-1.5 rounded-lg bg-navy-50 border border-navy-200 hover:bg-white transition"
                                title="Click to bind a verified environmental dataset from Ecoinvent"
                              >
                                <div className="truncate pr-1">
                                  <span className="text-xs font-semibold text-navy-900 block truncate">
                                    {item.dataset?.name || 'Unmapped / Click to Map'}
                                  </span>
                                  <span className="text-[10px] text-navy-400 block truncate">
                                    {item.dataset?.verified_source || 'Generic secondary factor'}
                                  </span>
                                </div>
                                <Search className="w-3.5 h-3.5 text-navy-400 shrink-0" />
                              </button>
                            </td>

                            {/* Quantity */}
                            <td className="py-2.5 px-3 text-right">
                              <input
                                type="number"
                                step="any"
                                defaultValue={item.quantity}
                                onBlur={(e) => handleInlineSave(item.id, 'quantity', e.target.value)}
                                className="w-24 text-right bg-transparent hover:bg-white focus:bg-white px-2 py-1 rounded border border-transparent hover:border-navy-300 focus:border-navy-600 focus:outline-none transition font-mono font-bold text-navy-900"
                              />
                            </td>

                            {/* Unit */}
                            <td className="py-2.5 px-2 text-navy-600 font-mono text-[11px]">
                              {item.unit}
                            </td>

                            {/* Loss % */}
                            <td className="py-2.5 px-3 text-right">
                              <input
                                type="number"
                                step="0.1"
                                defaultValue={item.waste_rate_pct || 0}
                                onBlur={(e) => handleInlineSave(item.id, 'waste_rate_pct', e.target.value)}
                                className="w-16 text-right bg-transparent hover:bg-white focus:bg-white px-1.5 py-1 rounded border border-transparent hover:border-navy-300 focus:border-navy-600 focus:outline-none transition font-mono text-navy-700"
                              />
                            </td>

                            {/* Co-Product Allocation % */}
                            <td className="py-2.5 px-3 text-right">
                              <input
                                type="number"
                                step="0.5"
                                defaultValue={item.by_product_allocation_pct || 0}
                                onBlur={(e) => handleInlineSave(item.id, 'by_product_allocation_pct', e.target.value)}
                                className="w-16 text-right bg-transparent hover:bg-white focus:bg-white px-1.5 py-1 rounded border border-transparent hover:border-navy-300 focus:border-navy-600 focus:outline-none transition font-mono text-navy-700"
                              />
                            </td>

                            {/* Emission Factor */}
                            <td className="py-2.5 px-3 text-right">
                              <button
                                onClick={() => {
                                  setOverrideModalItem(item);
                                  setCustomFactorInput(item.custom_gwp_override !== null ? String(item.custom_gwp_override) : '');
                                  setSupplierEpdInput(item.supplier_epd_number || '');
                                }}
                                className={`text-[11px] underline decoration-dotted font-bold transition ${
                                  item.has_custom_override ? 'text-emerald-700' : 'text-navy-700 hover:text-navy-950'
                                }`}
                                title="Click to override secondary factor with verified supplier Type III EPD data"
                              >
                                {factor.toFixed(3)}
                              </button>
                            </td>

                            {/* Row Total GWP */}
                            <td className="py-2.5 px-4 text-right font-bold text-navy-950 font-mono">
                              {Math.round(rowTotal).toLocaleString()} kg
                            </td>

                            {/* Delete */}
                            <td className="py-2.5 px-3 text-center">
                              <button
                                onClick={() => handleDeleteItem(item.id)}
                                className="p-1 text-navy-300 hover:text-rose-600 rounded transition"
                                title="Remove row"
                              >
                                <Trash2 className="w-3.5 h-3.5" />
                              </button>
                            </td>

                          </tr>
                        );
                      })
                    )}

                    {/* Inline Add Row Form */}
                    {newRowStageId === stage.id && (
                      <tr className="bg-navy-50/70 border-t-2 border-navy-300">
                        <td className="py-2.5 px-4">
                          <input
                            type="text"
                            placeholder="e.g. Iron Ore pellets 65% Fe"
                            value={newItemName}
                            onChange={(e) => setNewItemName(e.target.value)}
                            className="w-full bg-white px-3 py-1.5 rounded-lg border border-navy-300 text-xs focus:outline-none font-sans"
                            autoFocus
                          />
                        </td>
                        <td className="py-2.5 px-4 text-navy-400 text-xs italic font-sans">
                          Bound automatically upon save
                        </td>
                        <td className="py-2.5 px-3 text-right">
                          <input
                            type="number"
                            value={newItemQty}
                            onChange={(e) => setNewItemQty(e.target.value)}
                            className="w-24 text-right bg-white px-2 py-1.5 rounded-lg border border-navy-300 text-xs font-mono"
                          />
                        </td>
                        <td className="py-2.5 px-2">
                          <select
                            value={newItemUnit}
                            onChange={(e) => setNewItemUnit(e.target.value)}
                            className="bg-white px-1.5 py-1.5 rounded-lg border border-navy-300 text-xs font-mono"
                          >
                            <option value="kg">kg</option>
                            <option value="t">t</option>
                            <option value="kWh">kWh</option>
                            <option value="MJ">MJ</option>
                            <option value="t*km">t*km</option>
                            <option value="m3">m3</option>
                          </select>
                        </td>
                        <td colSpan={3} className="py-2.5 px-3 text-right text-xs text-navy-400 font-sans">
                          Standard factors applied
                        </td>
                        <td className="py-2.5 px-4 text-right">
                          <button
                            onClick={() => handleAddNewItem(stage.id)}
                            className="px-3.5 py-1.5 bg-emerald-cta text-white rounded-lg text-xs font-bold hover:bg-emerald-600 transition"
                          >
                            Save Line
                          </button>
                        </td>
                        <td className="py-2.5 px-3 text-center">
                          <button
                            onClick={() => setNewRowStageId(null)}
                            className="text-xs text-navy-400 hover:text-navy-600 font-semibold"
                          >
                            Cancel
                          </button>
                        </td>
                      </tr>
                    )}

                  </tbody>
                </table>
              </div>

            </div>
          );
        })}
      </div>

      {/* Dataset Search Modal */}
      {searchModalOpen && (
        <div className="fixed inset-0 bg-navy-950/50 backdrop-blur-xs flex items-center justify-center z-50 p-4">
          <div className="bg-white border border-navy-200 rounded-3xl max-w-2xl w-full shadow-2xl overflow-hidden flex flex-col max-h-[80vh]">
            <div className="px-6 py-4 border-b border-navy-200 flex items-center justify-between bg-navy-50">
              <div>
                <h3 className="text-sm font-bold text-navy-950">Bind Verified Environmental Node</h3>
                <p className="text-xs text-navy-500">
                  Select an audited emission factor for: <b>{activeItemForSearch?.item_name}</b>
                </p>
              </div>
              <button
                onClick={() => setSearchModalOpen(false)}
                className="text-navy-400 hover:text-navy-700 font-bold text-lg"
              >
                &times;
              </button>
            </div>

            <div className="p-4 border-b border-navy-100">
              <div className="relative">
                <Search className="w-4 h-4 text-navy-400 absolute left-3 top-3" />
                <input
                  type="text"
                  placeholder="Search Ecoinvent materials, alloys, energy mixes..."
                  value={searchQuery}
                  onChange={(e) => handleDoSearch(e.target.value)}
                  className="w-full pl-9 pr-4 py-2 border border-navy-300 rounded-xl text-xs focus:ring-2 focus:ring-navy-600 focus:outline-none"
                  autoFocus
                />
              </div>
            </div>

            <div className="p-4 overflow-y-auto space-y-2 flex-1">
              {searching ? (
                <div className="py-8 text-center text-xs text-navy-400">Querying database...</div>
              ) : datasetSearchResults.length === 0 ? (
                <div className="py-8 text-center text-xs text-navy-400">No matching datasets found.</div>
              ) : (
                datasetSearchResults.map((ds) => (
                  <div
                    key={ds.id}
                    onClick={() => handleSelectDataset(ds)}
                    className="p-3 border border-navy-200 rounded-xl hover:border-navy-600 hover:bg-navy-50/50 cursor-pointer transition flex items-center justify-between"
                  >
                    <div>
                      <div className="flex items-center space-x-2">
                        <span className="font-bold text-xs text-navy-900">{ds.name}</span>
                        <span className="text-[10px] px-1.5 py-0.5 rounded bg-navy-100 text-navy-700 font-mono">
                          {ds.region}
                        </span>
                      </div>
                      <div className="flex items-center space-x-3 text-[11px] text-navy-500 mt-1 font-mono">
                        <span>Source: {ds.verified_source}</span>
                        <span>•</span>
                        <span>Factor: <b className="text-navy-900">{ds.gwp_total} kg CO2e / {ds.unit}</b></span>
                      </div>
                    </div>
                    <button className="px-3 py-1 bg-white border border-navy-300 text-xs font-bold rounded-lg hover:bg-navy-900 hover:text-white transition">
                      Bind
                    </button>
                  </div>
                ))
              )}
            </div>
          </div>
        </div>
      )}

      {/* Custom Supplier EPD Override Modal */}
      {overrideModalItem && (
        <div className="fixed inset-0 bg-navy-950/50 backdrop-blur-xs flex items-center justify-center z-50 p-4">
          <div className="bg-white border border-navy-200 rounded-3xl max-w-md w-full shadow-2xl p-6 space-y-4 text-left">
            <h3 className="text-sm font-bold text-navy-950">Primary Supplier Type III EPD Override</h3>
            <p className="text-xs text-navy-500 leading-relaxed">
              In accordance with ISO 14044 Section 4.2.3, replace generic secondary factors with certified primary supplier EPD data.
            </p>

            <div className="space-y-3 text-xs">
              <div>
                <label className="block font-bold text-navy-800 mb-1">Material Feedstock</label>
                <input
                  type="text"
                  disabled
                  value={overrideModalItem.item_name}
                  className="w-full bg-navy-50 border border-navy-200 rounded-xl p-2.5 text-navy-600"
                />
              </div>

              <div>
                <label className="block font-bold text-navy-800 mb-1">
                  Custom GWP Factor (kg CO2e / {overrideModalItem.unit})
                </label>
                <input
                  type="number"
                  step="0.001"
                  placeholder="e.g. 0.420"
                  value={customFactorInput}
                  onChange={(e) => setCustomFactorInput(e.target.value)}
                  className="w-full border border-navy-300 rounded-xl p-2.5 font-mono focus:ring-2 focus:ring-navy-600 focus:outline-none"
                />
              </div>

              <div>
                <label className="block font-bold text-navy-800 mb-1">
                  Supplier EPD Registration / Certificate No.
                </label>
                <input
                  type="text"
                  placeholder="e.g. EPD-NOR-2025-8812"
                  value={supplierEpdInput}
                  onChange={(e) => setSupplierEpdInput(e.target.value)}
                  className="w-full border border-navy-300 rounded-xl p-2.5 focus:ring-2 focus:ring-navy-600 focus:outline-none"
                />
              </div>
            </div>

            <div className="flex items-center justify-end space-x-2 pt-2">
              <button
                onClick={() => setOverrideModalItem(null)}
                className="px-4 py-2 border border-navy-300 rounded-xl text-xs font-semibold text-navy-700 hover:bg-navy-50"
              >
                Cancel
              </button>
              <button
                onClick={handleSaveOverride}
                className="px-5 py-2 bg-emerald-cta text-white rounded-xl text-xs font-bold hover:bg-emerald-600 shadow-subtle"
              >
                Apply Override
              </button>
            </div>
          </div>
        </div>
      )}

    </div>
  );
}
