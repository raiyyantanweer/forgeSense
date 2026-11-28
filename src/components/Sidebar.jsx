import React from 'react';
import { 
  LayoutDashboard,
  Table2, 
  UploadCloud, 
  BarChart3, 
  GitCompare, 
  FileCheck2, 
  Database, 
  ShieldCheck,
  FolderKanban,
  FileText
} from 'lucide-react';

export default function Sidebar({ activeTab, setActiveTab, currentUser, calculationData, onOpenProjectModal }) {
  const role = currentUser?.role || 'INDUSTRY_USER';

  const navItems = [
    {
      id: 'dashboard',
      label: 'Facility Dashboard',
      sublabel: 'BRSR & plant indicators',
      icon: LayoutDashboard,
      roles: ['INDUSTRY_USER', 'SUSTAINABILITY_ANALYST', 'SYSTEM_ADMIN']
    },
    {
      id: 'bom',
      label: 'Bill of Materials',
      sublabel: 'Spreadsheet input & units',
      icon: Table2,
      badge: 'BOM',
      roles: ['INDUSTRY_USER', 'SUSTAINABILITY_ANALYST', 'SYSTEM_ADMIN']
    },
    {
      id: 'upload',
      label: 'Data Integration',
      sublabel: 'Excel / ERP automated mapping',
      icon: UploadCloud,
      badge: 'Ingest',
      roles: ['INDUSTRY_USER', 'SYSTEM_ADMIN']
    },
    {
      id: 'hotspots',
      label: 'Results & Hotspots',
      sublabel: 'Scope 1–3 & stage charts',
      icon: BarChart3,
      badge: calculationData?.hotspot_analysis?.length ? `${calculationData.hotspot_analysis.length} Levers` : null,
      roles: ['INDUSTRY_USER', 'SUSTAINABILITY_ANALYST', 'SYSTEM_ADMIN']
    },
    {
      id: 'scenarios',
      label: 'Scenario Comparison',
      sublabel: 'BF-BOF vs Sponge DRI vs H2',
      icon: GitCompare,
      roles: ['SUSTAINABILITY_ANALYST', 'SYSTEM_ADMIN']
    },
    {
      id: 'compliance',
      label: 'Reports & Compliance',
      sublabel: 'SEBI BRSR, EPD & CBAM',
      icon: FileCheck2,
      badge: calculationData?.cbam_metrics?.status === 'COMPLIANT' ? 'Verified' : 'Audited',
      roles: ['INDUSTRY_USER', 'SUSTAINABILITY_ANALYST', 'SYSTEM_ADMIN']
    },
    {
      id: 'catalog',
      label: 'Materials & CEA Grids',
      sublabel: 'Indian & global emission factors',
      icon: Database,
      roles: ['INDUSTRY_USER', 'SUSTAINABILITY_ANALYST', 'SYSTEM_ADMIN']
    },
    {
      id: 'admin',
      label: 'Enterprise Settings',
      sublabel: 'Seats, engine & license',
      icon: ShieldCheck,
      badge: 'Admin',
      roles: ['SYSTEM_ADMIN']
    }
  ];

  const visibleItems = navItems.filter(item => item.roles.includes(role));

  return (
    <aside className="w-64 bg-white border-r border-navy-200 flex flex-col justify-between shrink-0 shadow-subtle text-left font-sans">
      <div className="p-4 space-y-1">
        <div className="px-3 py-2 text-[10px] font-black tracking-widest text-navy-400 uppercase">
          Enterprise Workspace
        </div>
        {visibleItems.map((item) => {
          const Icon = item.icon;
          const isActive = activeTab === item.id;
          return (
            <button
              key={item.id}
              onClick={() => setActiveTab(item.id)}
              className={`w-full flex items-start space-x-3 px-3 py-2.5 rounded-xl text-left transition ${
                isActive
                  ? 'bg-navy-900 text-white font-bold shadow-subtle'
                  : 'text-navy-600 hover:bg-navy-50 hover:text-navy-950 font-medium'
              }`}
            >
              <Icon className={`w-4 h-4 shrink-0 mt-0.5 ${isActive ? 'text-emerald-400' : 'text-navy-400'}`} />
              <div className="flex-1 min-w-0">
                <div className="flex items-center justify-between">
                  <span className="text-xs truncate">{item.label}</span>
                  {item.badge && (
                    <span className={`text-[10px] px-1.5 py-0.2 rounded-full font-bold ${
                      isActive ? 'bg-emerald-cta text-white' : 'bg-navy-100 text-navy-700'
                    }`}>
                      {item.badge}
                    </span>
                  )}
                </div>
                <p className={`text-[10px] truncate mt-0.5 ${isActive ? 'text-navy-300' : 'text-navy-400'}`}>
                  {item.sublabel}
                </p>
              </div>
            </button>
          );
        })}
      </div>

      {/* Compliance Standard Assurance Banner */}
      <div className="p-4 m-3 bg-navy-50 border border-navy-200 rounded-xl space-y-1.5">
        <div className="flex items-center space-x-1.5 text-navy-900 font-bold text-xs">
          <ShieldCheck className="w-4 h-4 text-emerald-600" />
          <span>Statutory Alignment</span>
        </div>
        <p className="text-[10px] text-navy-500 leading-relaxed">
          Deterministic mass balance calculations conforming to <b>SEBI BRSR Core</b>, <b>ISO 14040/44</b>, and <b>CEA Grid v19</b>.
        </p>
      </div>
    </aside>
  );
}
