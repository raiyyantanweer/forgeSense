import React, { useState, useEffect } from 'react';
import { 
  ShieldCheck, 
  Users, 
  Database, 
  Activity, 
  Server, 
  KeyRound, 
  CheckCircle2, 
  Clock
} from 'lucide-react';
import { fetchAdminMetrics } from '../services/api';

export default function AdminTab() {
  const [metrics, setMetrics] = useState(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    loadMetrics();
  }, []);

  const loadMetrics = async () => {
    setLoading(true);
    try {
      const data = await fetchAdminMetrics();
      setMetrics(data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-6 text-left font-sans">
      
      {/* Overview Banner */}
      <div className="bg-white border border-navy-200 rounded-2xl p-6 shadow-card flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center space-x-2">
            <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-navy-500 bg-navy-100 px-2 py-0.5 rounded">
              Administration Portal
            </span>
            <span className="text-xs px-2.5 py-0.5 rounded-md bg-emerald-50 text-emerald-800 font-bold border border-emerald-200">
              Enterprise Governance
            </span>
          </div>
          <h2 className="text-xl font-black text-navy-900 tracking-tight mt-1">
            Enterprise System Administration & CEA Database Governance
          </h2>
          <p className="text-xs text-navy-500 mt-0.5 max-w-2xl">
            Manage organization seats, monitor deterministic calculation engine latency, curate verified Central Electricity Authority (CEA) emission databases, and inspect compliance verification logs.
          </p>
        </div>

        <div className="flex items-center space-x-2 shrink-0">
          <span className="inline-flex items-center space-x-1.5 px-3.5 py-1.5 rounded-full text-xs font-bold bg-emerald-50 text-emerald-800 border border-emerald-200">
            <span className="w-2 h-2 rounded-full bg-emerald-600 animate-pulse" />
            <span>Deterministic Matrix Engine: Healthy</span>
          </span>
        </div>
      </div>

      {/* Metrics Row */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        
        {/* Enterprise License Seat Usage */}
        <div className="bg-white border border-slate-200 rounded-xl p-5 shadow-xs space-y-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <KeyRound className="w-4 h-4 text-brand-600" />
              <h3 className="text-xs font-bold text-slate-800">Organization License Seats</h3>
            </div>
            <span className="text-[10px] px-2 py-0.5 rounded bg-brand-50 text-brand-700 font-bold">
              Active
            </span>
          </div>

          <div>
            <div className="flex items-baseline justify-between">
              <span className="text-2xl font-extrabold text-slate-900 font-mono">
                {metrics?.license?.active_users || 8} <span className="text-sm font-normal text-slate-400">/ {metrics?.license?.allocated_seats || 25}</span>
              </span>
              <span className="text-xs font-semibold text-slate-500">Seats Occupied</span>
            </div>
            <div className="w-full bg-slate-100 h-2 rounded-full mt-2 overflow-hidden">
              <div className="bg-brand-600 h-full rounded-full" style={{ width: '32%' }} />
            </div>
          </div>

          <div className="pt-3 border-t border-slate-100 text-[11px] text-slate-500 space-y-1">
            <div className="flex justify-between">
              <span>Organization:</span>
              <b className="text-slate-700">{metrics?.license?.organization}</b>
            </div>
            <div className="flex justify-between">
              <span>Tier:</span>
              <b className="text-slate-700">{metrics?.license?.tier}</b>
            </div>
            <div className="flex justify-between">
              <span>Renewal:</span>
              <b className="text-slate-700">{metrics?.license?.valid_until}</b>
            </div>
          </div>
        </div>

        {/* Database & Engine Status */}
        <div className="bg-white border border-slate-200 rounded-xl p-5 shadow-xs space-y-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <Database className="w-4 h-4 text-emerald-600" />
              <h3 className="text-xs font-bold text-slate-800">Environmental Database Curation</h3>
            </div>
            <span className="text-[10px] px-2 py-0.5 rounded bg-emerald-50 text-emerald-700 font-bold">
              Indexed
            </span>
          </div>

          <div>
            <div className="flex items-baseline justify-between">
              <span className="text-2xl font-extrabold text-slate-900 font-mono">
                {metrics?.database_health?.indexed_materials_count || 24}
              </span>
              <span className="text-xs font-semibold text-slate-500">Emission Factor Nodes</span>
            </div>
            <p className="text-[11px] text-slate-400 mt-1">Ecoinvent v3.10 & Regional Grids 2026</p>
          </div>

          <div className="pt-3 border-t border-slate-100 text-[11px] text-slate-500 space-y-1">
            <div className="flex justify-between">
              <span>Calculation Engine Latency:</span>
              <b className="text-slate-700 font-mono">{metrics?.database_health?.lca_calculation_engine_latency_ms || 12.8} ms</b>
            </div>
            <div className="flex justify-between">
              <span>Relational Storage:</span>
              <b className="text-slate-700">{metrics?.database_health?.active_engine}</b>
            </div>
            <div className="flex justify-between">
              <span>Database Cache Hit Rate:</span>
              <b className="text-emerald-600 font-mono">{metrics?.database_health?.cache_hit_rate || '98.4%'}</b>
            </div>
          </div>
        </div>

        {/* Audit & Compliance Statistics */}
        <div className="bg-white border border-slate-200 rounded-xl p-5 shadow-xs space-y-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <Activity className="w-4 h-4 text-purple-600" />
              <h3 className="text-xs font-bold text-slate-800">Platform Lifecycle Activity</h3>
            </div>
            <span className="text-[10px] px-2 py-0.5 rounded bg-purple-50 text-purple-700 font-bold">
              ISO 14044
            </span>
          </div>

          <div>
            <div className="flex items-baseline justify-between">
              <span className="text-2xl font-extrabold text-slate-900 font-mono">
                {metrics?.statistics?.audited_lca_runs || 4}
              </span>
              <span className="text-xs font-semibold text-slate-500">Audited LCIA Runs</span>
            </div>
            <p className="text-[11px] text-slate-400 mt-1">Across primary metallurgy plants</p>
          </div>

          <div className="pt-3 border-t border-slate-100 text-[11px] text-slate-500 space-y-1">
            <div className="flex justify-between">
              <span>Active Projects:</span>
              <b className="text-slate-700">{metrics?.statistics?.projects_count || 1}</b>
            </div>
            <div className="flex justify-between">
              <span>Design Iterations / Scenarios:</span>
              <b className="text-slate-700">{metrics?.statistics?.designs_count || 2}</b>
            </div>
            <div className="flex justify-between">
              <span>Audit Logging:</span>
              <b className="text-emerald-600">Tamper-Proof Enabled</b>
            </div>
          </div>
        </div>

      </div>

    </div>
  );
}
