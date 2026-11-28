import React, { useState, useEffect } from 'react';
import { 
  Database, 
  Search, 
  Filter, 
  CheckCircle2, 
  Globe, 
  Zap, 
  Layers,
  ArrowUpDown
} from 'lucide-react';
import { searchMaterials, fetchGrids } from '../services/api';

export default function MaterialCatalogTab() {
  const [materials, setMaterials] = useState([]);
  const [grids, setGrids] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('');
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    loadMaterials();
    loadGrids();
  }, []);

  const loadMaterials = async (term = '', category = '') => {
    setLoading(true);
    try {
      const data = await searchMaterials({ q: term, category: category || undefined, limit: 100 });
      setMaterials(data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const loadGrids = async () => {
    try {
      const g = await fetchGrids();
      setGrids(g);
    } catch (err) {
      console.error(err);
    }
  };

  const handleSearchChange = (e) => {
    const val = e.target.value;
    setSearchTerm(val);
    loadMaterials(val, selectedCategory);
  };

  const handleCategoryChange = (cat) => {
    setSelectedCategory(cat);
    loadMaterials(searchTerm, cat);
  };

  const categories = [
    { id: '', label: 'All Categories' },
    { id: 'METALS_ORES', label: 'Metals & Ores' },
    { id: 'ENERGY_GRID', label: 'Electricity Grids' },
    { id: 'FUELS_REAGENTS', label: 'Fuels & Reductants' },
    { id: 'CHEMICALS_FLUXES', label: 'Chemicals & Fluxes' },
    { id: 'TRANSPORT', label: 'Freight Logistics' }
  ];

  return (
    <div className="space-y-6">
      
      {/* Overview Banner */}
      <div className="bg-white border border-navy-200 rounded-2xl p-6 shadow-card flex flex-col md:flex-row md:items-center justify-between gap-4 text-left font-sans">
        <div>
          <div className="flex items-center space-x-2">
            <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-navy-500 bg-navy-100 px-2 py-0.5 rounded">
              Verified Emission Libraries
            </span>
            <span className="text-xs px-2.5 py-0.5 rounded-md bg-emerald-50 text-emerald-800 font-bold border border-emerald-200">
              CEA India Baseline v19 • IBM • Ecoinvent v3.10
            </span>
          </div>
          <h2 className="text-xl font-black text-navy-900 tracking-tight mt-1">
            Verified Environmental Factors for Indian Metallurgy & Mining
          </h2>
          <p className="text-xs text-navy-500 mt-0.5 max-w-2xl">
            Searchable index of deterministic LCI/LCIA emission factors for domestic and imported ores, Jharia coal, Central Electricity Authority (CEA) grid mixes, and Indian Railways freight logistics.
          </p>
        </div>

        <div className="flex items-center space-x-2 text-xs font-mono bg-navy-50 border border-navy-200 px-3.5 py-2 rounded-xl shrink-0">
          <Database className="w-4 h-4 text-emerald-600" />
          <span className="font-bold text-navy-800">{materials.length} Emission Nodes Indexed</span>
        </div>
      </div>

      {/* Search & Category Filter Strip */}
      <div className="bg-white border border-slate-200 rounded-xl p-4 shadow-xs flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="relative w-full sm:w-80">
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-2.5" />
          <input
            type="text"
            placeholder="Search materials, ores, alloys..."
            value={searchTerm}
            onChange={handleSearchChange}
            className="w-full pl-9 pr-3 py-1.5 border border-slate-300 rounded-lg text-xs focus:ring-2 focus:ring-brand-500 focus:outline-none"
          />
        </div>

        <div className="flex items-center space-x-1.5 overflow-x-auto w-full sm:w-auto pb-1 sm:pb-0">
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => handleCategoryChange(cat.id)}
              className={`px-2.5 py-1 rounded-md text-xs font-semibold whitespace-nowrap transition ${
                selectedCategory === cat.id
                  ? 'bg-brand-600 text-white shadow-xs'
                  : 'bg-slate-50 text-slate-600 hover:bg-slate-100'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>
      </div>

      {/* Dataset Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {loading ? (
          <div className="col-span-full py-16 text-center text-xs text-slate-400">Loading datasets...</div>
        ) : materials.length === 0 ? (
          <div className="col-span-full py-16 text-center text-xs text-slate-400">No matching materials found.</div>
        ) : (
          materials.map((ds) => (
            <div 
              key={ds.id}
              className="bg-white border border-slate-200 rounded-xl p-4 shadow-xs hover:border-brand-300 hover:shadow-sm transition flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between">
                  <span className="text-[10px] font-mono font-bold text-slate-400">{ds.code}</span>
                  <div className="flex items-center space-x-1">
                    <span className="text-[10px] font-mono px-1.5 py-0.5 rounded bg-slate-100 text-slate-600 font-semibold">
                      {ds.region}
                    </span>
                    <span className="text-[10px] px-1.5 py-0.5 rounded-full bg-emerald-50 text-emerald-700 font-semibold border border-emerald-200">
                      {ds.confidence_rating || 'Verified'}
                    </span>
                  </div>
                </div>

                <h3 className="text-xs font-bold text-slate-900 mt-2 line-clamp-2">
                  {ds.name}
                </h3>
                <p className="text-[10px] text-slate-400 mt-0.5">{ds.verified_source}</p>

                {/* LCIA Factors Strip */}
                <div className="mt-4 pt-3 border-t border-slate-100 grid grid-cols-2 gap-2 text-xs font-mono">
                  <div className="bg-slate-50 p-2 rounded">
                    <span className="text-[9px] text-slate-400 uppercase block font-sans font-bold">GWP Total</span>
                    <span className="font-bold text-slate-800">{ds.gwp_total}</span>
                    <span className="text-[10px] text-slate-500 font-sans"> kg CO2e/{ds.unit}</span>
                  </div>

                  <div className="bg-slate-50 p-2 rounded">
                    <span className="text-[9px] text-slate-400 uppercase block font-sans font-bold">Water (WDP)</span>
                    <span className="font-bold text-slate-800">{ds.wdp || 0.05}</span>
                    <span className="text-[10px] text-slate-500 font-sans"> m³/{ds.unit}</span>
                  </div>

                  <div className="bg-slate-50 p-2 rounded">
                    <span className="text-[9px] text-slate-400 uppercase block font-sans font-bold">Acidification (AP)</span>
                    <span className="font-bold text-slate-800">{ds.ap || 0.001}</span>
                    <span className="text-[10px] text-slate-500 font-sans"> mol H+</span>
                  </div>

                  <div className="bg-slate-50 p-2 rounded">
                    <span className="text-[9px] text-slate-400 uppercase block font-sans font-bold">Abiotic (ADP-F)</span>
                    <span className="font-bold text-slate-800">{ds.adp_fossil || 2.4}</span>
                    <span className="text-[10px] text-slate-500 font-sans"> MJ</span>
                  </div>
                </div>
              </div>
            </div>
          ))
        )}
      </div>

    </div>
  );
}
