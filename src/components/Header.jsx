import React from 'react';
import { 
  Layers, 
  RefreshCw, 
  FileDown, 
  UserCheck, 
  Building2, 
  ChevronDown, 
  CheckCircle2, 
  ChevronRight, 
  ArrowLeft, 
  LogOut, 
  ShieldCheck, 
  FileText 
} from 'lucide-react';
import { getEpdPdfUrl, getBrsrPdfUrl } from '../services/api';
import forgesenseLogoDark from '../assets/forgesense-logo-dark.png';

export default function Header({ 
  projects, 
  currentProject, 
  currentDesign, 
  onSelectProject, 
  onSelectDesign, 
  onRecalculate, 
  calculating,
  currentUser,
  onSwitchRole,
  onBackToWebsite,
  onSignOut
}) {
  const handleExportPdf = () => {
    if (!currentDesign) return;
    window.open(getEpdPdfUrl(currentDesign.id), '_blank');
  };

  const handleExportBrsr = () => {
    if (!currentDesign) return;
    window.open(getBrsrPdfUrl(currentDesign.id), '_blank');
  };

  const getRoleBadge = (role) => {
    switch (role) {
      case 'INDUSTRY_USER':
        return { label: 'Plant Manager', color: 'bg-emerald-50 text-emerald-800 border-emerald-200' };
      case 'SUSTAINABILITY_ANALYST':
        return { label: 'Senior LCA Expert', color: 'bg-sky-50 text-sky-800 border-sky-200' };
      case 'SYSTEM_ADMIN':
        return { label: 'Enterprise Admin', color: 'bg-navy-100 text-navy-800 border-navy-200' };
      default:
        return { label: role || 'Plant Manager', color: 'bg-navy-50 text-navy-700 border-navy-200' };
    }
  };

  const roleInfo = getRoleBadge(currentUser?.role);

  return (
    <header className="bg-white border-b border-navy-200 sticky top-0 z-30 shadow-subtle text-left font-sans">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          
          {/* Logo & Indian Enterprise Context */}
          <div className="flex items-center space-x-4">
            
            <div className="flex items-center cursor-pointer shrink-0" onClick={onBackToWebsite}>
              <img 
                src={forgesenseLogoDark} 
                alt="ForgeSense - Automated LCA & Environmental Compliance" 
                className="h-9 w-auto object-contain cursor-pointer transition-opacity hover:opacity-90" 
              />
            </div>

            {/* Breadcrumb Path & Company Name */}
            <div className="hidden xl:flex items-center space-x-2 text-xs text-navy-400 pl-4 border-l border-navy-200">
              <Building2 className="w-3.5 h-3.5 text-navy-400" />
              <span className="font-bold text-navy-900 truncate max-w-[170px]">
                {currentUser?.organization || 'Tata Steel Limited (India)'}
              </span>
              <ChevronRight className="w-3.5 h-3.5 text-navy-300" />
              <span className="font-medium text-emerald-800 bg-emerald-50 px-2 py-0.5 rounded border border-emerald-200 truncate max-w-[200px]">
                {currentDesign?.name}
              </span>
            </div>

          </div>

          {/* Plant Facility & Design Route Selectors */}
          <div className="hidden lg:flex items-center space-x-3">
            <div className="flex items-center space-x-1.5 bg-navy-50 border border-navy-200 rounded-lg p-1">
              <select
                className="bg-transparent text-xs font-semibold text-navy-700 px-2 py-1 focus:outline-none cursor-pointer"
                value={currentProject?.id || ''}
                onChange={(e) => onSelectProject(Number(e.target.value))}
              >
                {projects.map((p) => (
                  <option key={p.id} value={p.id}>
                    {p.name} ({p.country})
                  </option>
                ))}
              </select>
            </div>

            <div className="flex items-center space-x-1.5 bg-navy-50 border border-navy-200 rounded-lg p-1">
              <select
                className="bg-transparent text-xs font-bold text-navy-900 px-2 py-1 focus:outline-none cursor-pointer"
                value={currentDesign?.id || ''}
                onChange={(e) => onSelectDesign(Number(e.target.value))}
              >
                {currentProject?.designs?.map((d) => (
                  <option key={d.id} value={d.id}>
                    {d.name} [{d.iteration_label}]
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* Action Strip: Recalculate, Role Persona, Export EPD/BRSR, Sign Out */}
          <div className="flex items-center space-x-2.5">
            
            {/* Recalculate Button */}
            <button
              onClick={onRecalculate}
              disabled={calculating}
              className="inline-flex items-center space-x-1.5 px-3 py-1.5 rounded-lg text-xs font-bold bg-white border border-navy-300 text-navy-800 hover:bg-navy-50 active:scale-95 transition disabled:opacity-50 shadow-subtle"
              title="Run deterministic ISO 14044 calculation"
            >
              <RefreshCw className={`w-3.5 h-3.5 text-navy-500 ${calculating ? 'animate-spin text-emerald-600' : ''}`} />
              <span className="hidden sm:inline">Recalculate</span>
            </button>

            {/* Role Persona Switcher */}
            <div className="relative group">
              <button className={`flex items-center space-x-1.5 px-2.5 py-1.5 text-xs font-semibold rounded-lg border ${roleInfo.color} transition shadow-subtle`}>
                <UserCheck className="w-3.5 h-3.5" />
                <span className="hidden md:inline max-w-[130px] truncate">
                  {currentUser?.full_name?.split(' ')[0] || roleInfo.label}
                </span>
                <ChevronDown className="w-3 h-3 text-navy-400" />
              </button>
              <div className="absolute right-0 mt-1 w-64 bg-white border border-navy-200 rounded-xl shadow-elevated py-1 hidden group-hover:block z-50 text-xs">
                <div className="px-3 py-1.5 border-b border-navy-100 font-bold text-navy-400 uppercase tracking-wider text-[10px]">
                  Enterprise Role Persona
                </div>
                <button
                  onClick={() => onSwitchRole('INDUSTRY_USER')}
                  className={`w-full text-left px-3 py-2 hover:bg-navy-50 flex items-center justify-between ${currentUser?.role === 'INDUSTRY_USER' ? 'font-bold text-emerald-800 bg-emerald-50/50' : 'text-navy-700'}`}
                >
                  <span>Plant Manager (Process Lead)</span>
                  {currentUser?.role === 'INDUSTRY_USER' && <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />}
                </button>
                <button
                  onClick={() => onSwitchRole('SUSTAINABILITY_ANALYST')}
                  className={`w-full text-left px-3 py-2 hover:bg-navy-50 flex items-center justify-between ${currentUser?.role === 'SUSTAINABILITY_ANALYST' ? 'font-bold text-sky-800 bg-sky-50/50' : 'text-navy-700'}`}
                >
                  <span>Senior LCA Expert (BRSR Auditor)</span>
                  {currentUser?.role === 'SUSTAINABILITY_ANALYST' && <CheckCircle2 className="w-3.5 h-3.5 text-sky-600" />}
                </button>
                <button
                  onClick={() => onSwitchRole('SYSTEM_ADMIN')}
                  className={`w-full text-left px-3 py-2 hover:bg-navy-50 flex items-center justify-between ${currentUser?.role === 'SYSTEM_ADMIN' ? 'font-bold text-navy-950 bg-navy-100/50' : 'text-navy-700'}`}
                >
                  <span>Enterprise Administrator</span>
                  {currentUser?.role === 'SYSTEM_ADMIN' && <CheckCircle2 className="w-3.5 h-3.5 text-navy-700" />}
                </button>
              </div>
            </div>

            {/* Quick BRSR Report Download */}
            <button
              onClick={handleExportBrsr}
              className="inline-flex items-center space-x-1.5 px-3 py-1.5 rounded-lg text-xs font-bold bg-navy-900 text-white hover:bg-navy-800 active:scale-95 transition shadow-subtle"
              title="Download SEBI BRSR Core Environmental Report PDF"
            >
              <FileText className="w-3.5 h-3.5 text-emerald-400" />
              <span className="hidden sm:inline">BRSR PDF</span>
            </button>

            {/* Return to Website */}
            <button
              onClick={onBackToWebsite}
              className="inline-flex items-center space-x-1 px-2.5 py-1.5 rounded-lg text-xs font-bold bg-navy-100 hover:bg-navy-200 text-navy-800 transition"
              title="Return to Public Corporate Website"
            >
              <ArrowLeft className="w-3 h-3" />
              <span className="hidden xl:inline">Public Site</span>
            </button>

            {/* Sign Out Button */}
            <button
              onClick={onSignOut}
              className="inline-flex items-center space-x-1 px-2.5 py-1.5 rounded-lg text-xs font-bold bg-red-50 hover:bg-red-100 text-red-700 border border-red-200 transition"
              title="Sign Out of Session"
            >
              <LogOut className="w-3.5 h-3.5" />
              <span className="hidden md:inline">Sign Out</span>
            </button>

          </div>

        </div>
      </div>
    </header>
  );
}
