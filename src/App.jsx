import React, { useState, useEffect } from 'react';
import LandingNavbar from './components/LandingNavbar';
import LandingPage from './pages/LandingPage';
import LandingFooter from './components/LandingFooter';
import Header from './components/Header';
import Sidebar from './components/Sidebar';
import AuthModal from './components/AuthModal';
import DashboardOverviewTab from './pages/DashboardOverviewTab';
import BomGridTab from './pages/BomGridTab';
import ExcelUploadTab from './pages/ExcelUploadTab';
import HotspotAnalyticsTab from './pages/HotspotAnalyticsTab';
import ScenarioBuilderTab from './pages/ScenarioBuilderTab';
import ComplianceReportsTab from './pages/ComplianceReportsTab';
import MaterialCatalogTab from './pages/MaterialCatalogTab';
import AdminTab from './pages/AdminTab';
import { 
  getCurrentUser, 
  switchUserRole, 
  fetchProjects, 
  fetchDesignDetails, 
  runCalculation,
  createProject,
  logoutUser
} from './services/api';
import { Plus, Building2, Globe, Shield, X, Check, Home, ArrowLeft } from 'lucide-react';

export default function App() {
  // Top-level navigation mode: 'landing' (Corporate Site) vs 'app' (Enterprise LCA Workspace)
  const [viewMode, setViewMode] = useState('landing');

  // Auth modal state
  const [authModalOpen, setAuthModalOpen] = useState(false);
  const [authModalMode, setAuthModalMode] = useState('signin');

  const [currentUser, setCurrentUser] = useState(null);
  const [projects, setProjects] = useState([]);
  const [currentProject, setCurrentProject] = useState(null);
  const [currentDesign, setCurrentDesign] = useState(null);
  const [activeTab, setActiveTab] = useState('dashboard');
  const [calculating, setCalculating] = useState(false);
  const [calculationData, setCalculationData] = useState(null);
  const [newProjectModalOpen, setNewProjectModalOpen] = useState(false);

  // New Indian Project Form State
  const [newProjName, setNewProjName] = useState('');
  const [newProjCode, setNewProjCode] = useState('');
  const [newProjFacility, setNewProjFacility] = useState('');
  const [newProjCountry, setNewProjCountry] = useState('India');
  const [newProjGrid, setNewProjGrid] = useState('IN-National-CEA-2026');
  const [creatingProj, setCreatingProj] = useState(false);

  useEffect(() => {
    initApp();
  }, []);

  const initApp = async () => {
    try {
      const user = await getCurrentUser();
      setCurrentUser(user);

      const projs = await fetchProjects();
      setProjects(projs);

      if (projs.length > 0) {
        const defaultProj = projs[0];
        setCurrentProject(defaultProj);
        if (defaultProj.designs && defaultProj.designs.length > 0) {
          await loadDesign(defaultProj.designs[0].id);
        }
      }
    } catch (err) {
      console.error('Failed to initialize app:', err);
    }
  };

  const loadDesign = async (designId) => {
    try {
      const d = await fetchDesignDetails(designId);
      setCurrentDesign(d);
      
      if (d.calculation_cache) {
        const c = d.calculation_cache;
        setCalculationData({
          design_name: d.name,
          regional_grid: d.project?.regional_grid || 'IN-National-CEA-2026',
          regulatory_benchmark: {
            standard: "SEBI BRSR Core / ISO 14040/14044 / EU CBAM",
            eu_ets_benchmark_t_co2: 1.328,
            cbam_status: c.cbam_benchmark_variance_pct <= 0 ? "CBAM_COMPLIANT" : "SURCHARGE_APPLIES",
            declared_unit: "1 metric tonne hot-rolled coil steel"
          },
          brsr_core_metrics: {
            scope1_direct: c.cbam_direct_co2_per_t,
            scope2_indirect: c.cbam_indirect_co2_per_t,
            net_zero_2070_trajectory: c.total_gwp < 1000 ? "52.4% Realized" : "35.2% Realized"
          },
          engineering_analysis: {
            title: "Deterministic Decarbonization Protocols (India)",
            deterministic_abatement_potential_pct: c.total_gwp > 1000 ? 54.2 : 28.5,
            cbam_liability_status: c.cbam_benchmark_variance_pct <= 0 
              ? "Exempt from EU CBAM Border Tariffs (100% Export Margin Protected)" 
              : `Audited Surcharge Risk: ₹${Math.round((c.cbam_total_embedded_co2_per_t - 1.328) * 72 * 90)}/t (~€${Math.round((c.cbam_total_embedded_co2_per_t - 1.328) * 72)}/t)`,
            engineering_levers: [
              {
                tier: "Tier 1 Priority",
                title: "Captive Solar/Wind Green Open Access PPA",
                technical_protocol: "Contract dedicated renewable power under Ministry of Power Green Open Access Rules 2022 to displace thermal grid power.",
                impact_reduction: "-280 kg CO2e / tonne",
                financial_saving: "Saves ~₹1,814/t in CBAM border tariffs"
              },
              {
                tier: "Tier 1 Priority",
                title: "Agro-Biocarbon Reductant Tuyere Injection",
                technical_protocol: "Inject sustainably pyrolyzed crop residue bio-coke into blast furnace tuyeres, replacing fossil metallurgical coal.",
                impact_reduction: "-380 kg CO2e / tonne",
                financial_saving: "Saves ~₹2,460/t in export penalties"
              },
              {
                tier: "Waste-to-Value",
                title: "Slag Valorization: 100% GGBS Cement Offset",
                technical_protocol: "Direct granulation of molten blast furnace slag into Ground Granulated Blast-Furnace Slag for Portland Slag Cement (IS 12089).",
                impact_reduction: "-95 kg CO2e / tonne avoided",
                financial_saving: "Generates ₹950–₹1,200/t byproduct revenue"
              }
            ]
          },
          totals: {
            gwp_total: c.total_gwp,
            gwp_fossil: c.total_gwp_fossil,
            gwp_biogenic: c.total_gwp_biogenic,
            ap: c.total_ap,
            ep: c.total_ep,
            pocp: c.total_pocp,
            adp_minerals: c.total_adp_minerals,
            adp_fossil: c.total_adp_fossil,
            wdp: c.total_wdp,
          },
          stage_breakdown: c.stage_breakdown || {},
          hotspot_analysis: c.hotspot_analysis || [],
          cbam_metrics: {
            functional_unit_total_t_co2: c.cbam_total_embedded_co2_per_t,
            direct_scope1_t_co2: c.cbam_direct_co2_per_t,
            indirect_scope2_t_co2: c.cbam_indirect_co2_per_t,
            eu_ets_benchmark: 1.328,
            variance_pct: c.cbam_benchmark_variance_pct,
            status: c.cbam_benchmark_variance_pct <= 0 ? 'COMPLIANT' : 'EXCEEDS_BENCHMARK',
            inr_margin_shielded_per_tonne: Math.max(Math.round((2.55 - c.cbam_total_embedded_co2_per_t) * 6480), 0),
            annual_margin_shielded_inr_cr: Math.round(((Math.max(2.55 - c.cbam_total_embedded_co2_per_t, 0) * 6480 * (d.annual_output_tonnes || 1200000)) / 10000000) * 10) / 10
          },
          audit_trail: c.calculation_audit_trail || []
        });
      } else {
        handleRecalculate(designId);
      }
    } catch (err) {
      console.error('Failed to load design:', err);
    }
  };

  const handleSelectProject = (projectId) => {
    const p = projects.find(item => item.id === projectId);
    if (!p) return;
    setCurrentProject(p);
    if (p.designs && p.designs.length > 0) {
      loadDesign(p.designs[0].id);
    } else {
      setCurrentDesign(null);
      setCalculationData(null);
    }
  };

  const handleSelectDesign = (designId) => {
    loadDesign(designId);
  };

  const handleRecalculate = async (designIdToCalc) => {
    const targetId = designIdToCalc || currentDesign?.id;
    if (!targetId) return;
    setCalculating(true);
    try {
      const result = await runCalculation(targetId);
      setCalculationData(result);
      const updated = await fetchDesignDetails(targetId);
      setCurrentDesign(updated);
    } catch (err) {
      alert('Calculation error: ' + err.message);
    } finally {
      setCalculating(false);
    }
  };

  const handleSwitchRole = async (newRole) => {
    try {
      const user = await switchUserRole(newRole);
      setCurrentUser(user);
      if (newRole === 'SUSTAINABILITY_ANALYST' && activeTab === 'upload') {
        setActiveTab('scenarios');
      } else if (newRole === 'SYSTEM_ADMIN') {
        setActiveTab('admin');
      }
    } catch (err) {
      alert('Failed to switch role: ' + err.message);
    }
  };

  const handleOpenAuth = (mode = 'signin') => {
    setAuthModalMode(mode);
    setAuthModalOpen(true);
  };

  const handleAuthSuccess = (user) => {
    setCurrentUser(user);
    setViewMode('app');
    fetchProjects().then((projs) => {
      setProjects(projs);
      if (projs.length > 0) {
        handleSelectProject(projs[0].id);
      }
    });
  };

  const handleSignOut = () => {
    logoutUser();
    setViewMode('landing');
  };

  const handleCreateProject = async () => {
    if (!newProjName.trim() || !newProjCode.trim()) {
      alert('Please enter a project name and unique code');
      return;
    }
    setCreatingProj(true);
    try {
      await createProject({
        name: newProjName.trim(),
        code: newProjCode.trim().toUpperCase(),
        facility_name: newProjFacility.trim() || 'Primary Smelter',
        country: newProjCountry,
        regional_grid: newProjGrid,
        compliance_standard: "SEBI BRSR Core / ISO 14040/14044 / EU CBAM"
      });
      setNewProjectModalOpen(false);
      setNewProjName('');
      setNewProjCode('');
      setNewProjFacility('');
      const projs = await fetchProjects();
      setProjects(projs);
      if (projs.length > 0) {
        const latest = projs[projs.length - 1];
        handleSelectProject(latest.id);
      }
    } catch (err) {
      alert('Failed to create project: ' + err.message);
    } finally {
      setCreatingProj(false);
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 font-sans selection:bg-emerald-600 selection:text-white">
      
      {/* VIEW MODE 1: Corporate Solutions Website */}
      {viewMode === 'landing' ? (
        <div className="flex-1 flex flex-col">
          <LandingNavbar 
            onOpenAuth={handleOpenAuth}
            onLaunchApp={() => setViewMode('app')}
            onScrollToCalculator={() => {
              const el = document.getElementById('carbon-calculator');
              el?.scrollIntoView({ behavior: 'smooth' });
            }}
          />
          <main className="flex-1">
            <LandingPage 
              onLaunchApp={() => setViewMode('app')} 
              onOpenAuth={handleOpenAuth}
            />
          </main>
          <LandingFooter 
            onLaunchApp={() => setViewMode('app')} 
            onOpenAuth={handleOpenAuth}
          />
        </div>
      ) : (
        /* VIEW MODE 2: Enterprise LCA Workspace Dashboard */
        <div className="flex-1 flex flex-col h-screen overflow-hidden">
          
          {/* Header with Facility Context & Action Controls */}
          <div className="relative">
            <Header
              projects={projects}
              currentProject={currentProject}
              currentDesign={currentDesign}
              onSelectProject={handleSelectProject}
              onSelectDesign={handleSelectDesign}
              onRecalculate={() => handleRecalculate()}
              calculating={calculating}
              currentUser={currentUser}
              onSwitchRole={handleSwitchRole}
              onBackToWebsite={() => setViewMode('landing')}
              onSignOut={handleSignOut}
            />
          </div>

          {/* Main Workspace Body */}
          <div className="flex-1 flex overflow-hidden">
            {/* Left Navigation Sidebar */}
            <Sidebar
              activeTab={activeTab}
              setActiveTab={setActiveTab}
              currentUser={currentUser}
              calculationData={calculationData}
              onOpenProjectModal={() => setNewProjectModalOpen(true)}
            />

            {/* Tab Workspace Content */}
            <main className="flex-1 overflow-y-auto p-6 max-w-7xl mx-auto w-full space-y-6">
              
              {/* Facility Breadcrumb & Return to Website Strip */}
              <div className="bg-navy-50 border border-navy-200 rounded-2xl px-5 py-3 flex items-center justify-between text-xs text-navy-800 shadow-subtle">
                <div className="flex items-center space-x-2.5">
                  <span className="w-2.5 h-2.5 rounded-full bg-emerald-600 animate-pulse" />
                  <span>
                    <b>Deterministic Workspace:</b> SEBI BRSR Core & ISO 14040/44 mass balance engine active for <b>{currentProject?.name || 'Primary Metallurgy Facility'}</b>.
                  </span>
                </div>
                <button
                  onClick={() => setViewMode('landing')}
                  className="font-bold text-emerald-800 hover:text-emerald-900 flex items-center space-x-1.5 transition"
                >
                  <ArrowLeft className="w-3.5 h-3.5" />
                  <span>Return to Corporate Website</span>
                </button>
              </div>

              {/* Dynamic View by Selected Tab */}
              {activeTab === 'dashboard' && (
                <DashboardOverviewTab
                  currentProject={currentProject}
                  currentDesign={currentDesign}
                  calculationData={calculationData}
                  onNavigateToTab={(tab) => setActiveTab(tab === 'results' ? 'hotspots' : tab)}
                  onRecalculate={() => handleRecalculate()}
                  calculating={calculating}
                />
              )}

              {activeTab === 'bom' && (
                <BomGridTab
                  currentDesign={currentDesign}
                  onRefresh={() => currentDesign && loadDesign(currentDesign.id)}
                  calculationData={calculationData}
                />
              )}

              {activeTab === 'upload' && (
                <ExcelUploadTab
                  currentDesign={currentDesign}
                  onRefresh={() => currentDesign && loadDesign(currentDesign.id)}
                  onNavigateToBom={() => setActiveTab('bom')}
                />
              )}

              {activeTab === 'hotspots' && (
                <HotspotAnalyticsTab
                  calculationData={calculationData}
                  currentDesign={currentDesign}
                />
              )}

              {activeTab === 'scenarios' && (
                <ScenarioBuilderTab
                  currentProject={currentProject}
                  currentDesign={currentDesign}
                  onRefresh={() => {
                    fetchProjects().then(setProjects);
                    if (currentDesign) loadDesign(currentDesign.id);
                  }}
                  onSelectDesign={handleSelectDesign}
                />
              )}

              {activeTab === 'compliance' && (
                <ComplianceReportsTab
                  currentDesign={currentDesign}
                  calculationData={calculationData}
                />
              )}

              {activeTab === 'catalog' && (
                <MaterialCatalogTab />
              )}

              {activeTab === 'admin' && (
                <AdminTab />
              )}
            </main>
          </div>

        </div>
      )}

      {/* Authentication Gateway Modal */}
      <AuthModal
        isOpen={authModalOpen}
        onClose={() => setAuthModalOpen(false)}
        initialMode={authModalMode}
        onAuthSuccess={handleAuthSuccess}
      />

      {/* Create Project Modal */}
      {newProjectModalOpen && (
        <div className="fixed inset-0 bg-navy-950/60 backdrop-blur-xs flex items-center justify-center z-50 p-4 font-sans text-left">
          <div className="bg-white rounded-2xl max-w-lg w-full p-6 shadow-elevated border border-navy-200 space-y-4">
            <div className="flex items-center justify-between border-b border-navy-100 pb-3">
              <div className="flex items-center space-x-2">
                <Building2 className="w-5 h-5 text-emerald-600" />
                <h3 className="text-sm font-bold text-navy-900">Create Indian Metallurgical Plant Project</h3>
              </div>
              <button
                onClick={() => setNewProjectModalOpen(false)}
                className="text-navy-400 hover:text-navy-600"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="space-y-3 text-xs">
              <div>
                <label className="block font-semibold text-navy-700 mb-1">Project / Facility Name</label>
                <input
                  type="text"
                  placeholder="e.g. Angul 4.0 MTPA Green Steel Demonstration Plant"
                  value={newProjName}
                  onChange={(e) => setNewProjName(e.target.value)}
                  className="w-full border border-navy-300 rounded-xl p-2.5 focus:ring-2 focus:ring-emerald-500 focus:outline-none"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-semibold text-navy-700 mb-1">Project Code</label>
                  <input
                    type="text"
                    placeholder="e.g. PRJ-JSPL-ANGUL"
                    value={newProjCode}
                    onChange={(e) => setNewProjCode(e.target.value)}
                    className="w-full border border-navy-300 rounded-xl p-2.5 font-mono uppercase focus:ring-2 focus:ring-emerald-500 focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block font-semibold text-navy-700 mb-1">Smelter / Unit Name</label>
                  <input
                    type="text"
                    placeholder="e.g. Angul BF & DRI Complex"
                    value={newProjFacility}
                    onChange={(e) => setNewProjFacility(e.target.value)}
                    className="w-full border border-navy-300 rounded-xl p-2.5 focus:ring-2 focus:ring-emerald-500 focus:outline-none"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-semibold text-navy-700 mb-1">Country</label>
                  <select
                    value={newProjCountry}
                    onChange={(e) => setNewProjCountry(e.target.value)}
                    className="w-full border border-navy-300 rounded-xl p-2.5 focus:ring-2 focus:ring-emerald-500 focus:outline-none"
                  >
                    <option value="India">India</option>
                    <option value="Germany">Germany (Export Partner)</option>
                    <option value="United States">United States</option>
                  </select>
                </div>

                <div>
                  <label className="block font-semibold text-navy-700 mb-1">CEA Regional Grid</label>
                  <select
                    value={newProjGrid}
                    onChange={(e) => setNewProjGrid(e.target.value)}
                    className="w-full border border-navy-300 rounded-xl p-2.5 font-mono focus:ring-2 focus:ring-emerald-500 focus:outline-none"
                  >
                    <option value="IN-National-CEA-2026">IN-National-CEA-2026 (0.718 kg/kWh)</option>
                    <option value="IN-Eastern-Grid">IN-Eastern-Grid (0.785 kg/kWh)</option>
                    <option value="IN-Western-Grid">IN-Western-Grid (0.690 kg/kWh)</option>
                    <option value="IN-Southern-Grid">IN-Southern-Grid (0.665 kg/kWh)</option>
                    <option value="IN-Green-PPA-SolarWind">Captive Solar/Wind PPA (0.035 kg/kWh)</option>
                  </select>
                </div>
              </div>
            </div>

            <div className="flex items-center justify-end space-x-2 pt-2 border-t border-navy-100">
              <button
                onClick={() => setNewProjectModalOpen(false)}
                className="px-4 py-2 border border-navy-300 rounded-xl text-xs font-semibold text-navy-700 hover:bg-navy-50"
              >
                Cancel
              </button>
              <button
                onClick={handleCreateProject}
                disabled={creatingProj}
                className="px-5 py-2 bg-emerald-cta hover:bg-emerald-700 text-white rounded-xl text-xs font-bold shadow-subtle disabled:opacity-50"
              >
                {creatingProj ? 'Creating...' : 'Create Facility Project'}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
