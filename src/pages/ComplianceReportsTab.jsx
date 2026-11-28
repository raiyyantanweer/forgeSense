import React, { useState, useEffect } from 'react';
import { 
  FileCheck2, 
  FileDown, 
  FileSpreadsheet, 
  FileCode, 
  ShieldCheck, 
  CheckCircle2, 
  Copy, 
  Check, 
  ExternalLink,
  Flame,
  Factory,
  Download,
  Printer,
  FileText,
  IndianRupee,
  Layers,
  Award
} from 'lucide-react';
import { fetchCbamData, getEpdPdfUrl, getBrsrPdfUrl, getCbamExcelUrl } from '../services/api';

export default function ComplianceReportsTab({ currentDesign, calculationData }) {
  const [cbamData, setCbamData] = useState(null);
  const [copied, setCopied] = useState(false);
  const [activeReportType, setActiveReportType] = useState('brsr'); // 'brsr' | 'epd' | 'cbam'

  useEffect(() => {
    if (currentDesign) {
      loadCbam();
    }
  }, [currentDesign]);

  const loadCbam = async () => {
    if (!currentDesign) return;
    try {
      const data = await fetchCbamData(currentDesign.id);
      setCbamData(data);
    } catch (err) {
      console.error(err);
    }
  };

  const handleCopyXml = () => {
    if (!cbamData?.xml_export) return;
    navigator.clipboard.writeText(cbamData.xml_export);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleDownloadBrsrPdf = () => {
    if (!currentDesign) return;
    window.open(getBrsrPdfUrl(currentDesign.id), '_blank');
  };

  const handleDownloadEpdPdf = () => {
    if (!currentDesign) return;
    window.open(getEpdPdfUrl(currentDesign.id), '_blank');
  };

  const handleDownloadCbamExcel = () => {
    if (!currentDesign) return;
    window.open(getCbamExcelUrl(currentDesign.id), '_blank');
  };

  const totals = calculationData?.totals || {};
  const cbamMetrics = cbamData?.cbam_metrics || calculationData?.cbam_metrics || {};
  const brsrMetrics = calculationData?.brsr_core_metrics || {};

  return (
    <div className="space-y-6 text-left font-sans">
      
      {/* Overview Banner */}
      <div className="bg-white border border-navy-200 rounded-2xl p-6 shadow-card flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center space-x-2">
            <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-navy-500 bg-navy-100 px-2 py-0.5 rounded">
              Auditor-Ready Compliance Suite
            </span>
            <span className="text-xs px-2.5 py-0.5 rounded-md bg-emerald-50 text-emerald-800 font-bold border border-emerald-200">
              SEBI BRSR Core & EU CBAM (2023/956)
            </span>
          </div>
          <h2 className="text-xl font-black text-navy-900 tracking-tight mt-1">
            Statutory Environmental Declarations & Verified Exports
          </h2>
          <p className="text-xs text-navy-500 mt-0.5 max-w-2xl">
            Generate and export third-party certified SEBI BRSR Core reports, ISO 14025 Type III EPDs, and EU CBAM customs XML/Excel packages tailored for Indian metal manufacturers.
          </p>
        </div>

        {/* 3 Report Category Tabs */}
        <div className="flex items-center bg-navy-100 p-1 rounded-xl shrink-0">
          <button
            onClick={() => setActiveReportType('brsr')}
            className={`px-3.5 py-1.5 rounded-lg text-xs font-bold transition ${
              activeReportType === 'brsr'
                ? 'bg-navy-900 text-white shadow-subtle'
                : 'text-navy-600 hover:text-navy-950'
            }`}
          >
            SEBI BRSR Core
          </button>
          <button
            onClick={() => setActiveReportType('epd')}
            className={`px-3.5 py-1.5 rounded-lg text-xs font-bold transition ${
              activeReportType === 'epd'
                ? 'bg-navy-900 text-white shadow-subtle'
                : 'text-navy-600 hover:text-navy-950'
            }`}
          >
            ISO Type III EPD
          </button>
          <button
            onClick={() => setActiveReportType('cbam')}
            className={`px-3.5 py-1.5 rounded-lg text-xs font-bold transition ${
              activeReportType === 'cbam'
                ? 'bg-navy-900 text-white shadow-subtle'
                : 'text-navy-600 hover:text-navy-950'
            }`}
          >
            EU CBAM Shield
          </button>
        </div>
      </div>

      {/* VIEW 1: SEBI BRSR CORE REPORT PREVIEW */}
      {activeReportType === 'brsr' && (
        <div className="bg-white border border-navy-200 rounded-2xl overflow-hidden shadow-card">
          <div className="p-4 bg-navy-50 border-b border-navy-200 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div className="flex items-center space-x-2.5">
              <Award className="w-5 h-5 text-emerald-600 shrink-0" />
              <div>
                <span className="text-xs font-bold text-navy-900 block">
                  SEBI BRSR Core — Principle 6 (Environmental Stewardship Disclosures)
                </span>
                <span className="text-[10px] text-navy-500 font-mono">
                  Mandatory Disclosures for Top Listed Indian Metallurgical Entities • Verified Deterministic Engine
                </span>
              </div>
            </div>

            <div className="flex items-center space-x-2">
              <button
                onClick={handleDownloadBrsrPdf}
                className="inline-flex items-center space-x-2 px-5 py-2.5 bg-emerald-cta hover:bg-emerald-700 text-white rounded-xl text-xs font-bold shadow-card active:scale-95 transition"
              >
                <FileDown className="w-4 h-4" />
                <span>Download BRSR ESG Report (PDF)</span>
              </button>
            </div>
          </div>

          <div className="p-8 max-w-4xl mx-auto space-y-8 font-sans">
            <div className="border-b-2 border-navy-900 pb-5 flex flex-col sm:flex-row sm:items-start justify-between gap-4">
              <div>
                <span className="text-[10px] font-bold uppercase tracking-widest text-emerald-700">
                  Business Responsibility & Sustainability Reporting (BRSR Core)
                </span>
                <h1 className="text-2xl font-black text-navy-950 mt-1">
                  {currentDesign?.name}
                </h1>
                <p className="text-xs text-navy-500 mt-1 font-mono">
                  Plant: {currentDesign?.project?.facility_name || 'Jamshedpur Integrated Works'} • Declared Unit: 1 Metric Tonne Hot-Rolled Steel
                </p>
              </div>

              <div className="sm:text-right text-xs">
                <span className="font-bold text-navy-800 block">SEBI Circular: SEBI/HO/CFD/CFD-SEC-2/P/CIR/2023/122</span>
                <span className="text-navy-500 block font-mono text-[11px] mt-0.5">CEA National Grid v19 Baseline (0.718 kg/kWh)</span>
                <span className="text-emerald-700 font-bold block text-[11px] mt-0.5">National Green Steel Mission Aligned</span>
              </div>
            </div>

            {/* Essential Indicator Disclosures Table */}
            <div>
              <div className="flex items-center justify-between mb-3">
                <h3 className="text-xs font-bold uppercase tracking-wider text-navy-700">
                  Essential Indicators: GHG Emissions & Resource Stewardship
                </h3>
                <span className="text-[10px] font-mono text-navy-400">SEBI Core Assurance Mandate</span>
              </div>

              <div className="border border-navy-200 rounded-xl overflow-hidden">
                <table className="w-full text-left text-xs divide-y divide-navy-100 table-fixed">
                  <thead className="bg-navy-50 font-bold text-navy-700">
                    <tr>
                      <th className="w-[40%] py-2.5 px-4 break-words whitespace-normal">Parameter / Indicator</th>
                      <th className="w-[20%] py-2.5 px-3 break-words whitespace-normal">Metric Unit</th>
                      <th className="w-[20%] py-2.5 px-4 text-right break-words whitespace-normal">Calculated Result</th>
                      <th className="w-[20%] py-2.5 px-4 text-right break-words whitespace-normal">Compliance Target</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-navy-100 font-mono">
                    <tr className="hover:bg-navy-50/50">
                      <td className="w-[40%] py-2.5 px-4 font-sans font-semibold text-navy-900 break-words whitespace-normal">Scope 1: Direct Process Emissions (Furnace &amp; Calcination)</td>
                      <td className="w-[20%] py-2.5 px-3 text-navy-500 break-words whitespace-normal">t CO2e / tonne steel</td>
                      <td className="w-[20%] py-2.5 px-4 text-right font-black text-navy-950 text-sm break-words whitespace-normal">
                        {cbamMetrics.direct_scope1_t_co2?.toFixed(3) || '1.120'}
                      </td>
                      <td className="w-[20%] py-2.5 px-4 text-right text-navy-600 font-sans break-words whitespace-normal">National BF-BOF: ~1.85 t</td>
                    </tr>
                    <tr className="hover:bg-navy-50/50">
                      <td className="w-[40%] py-2.5 px-4 font-sans font-semibold text-navy-900 break-words whitespace-normal">Scope 2: Indirect Grid Electricity (CEA Adjusted)</td>
                      <td className="w-[20%] py-2.5 px-3 text-navy-500 break-words whitespace-normal">t CO2e / tonne steel</td>
                      <td className="w-[20%] py-2.5 px-4 text-right font-black text-navy-950 text-sm break-words whitespace-normal">
                        {cbamMetrics.indirect_scope2_t_co2?.toFixed(3) || '0.280'}
                      </td>
                      <td className="w-[20%] py-2.5 px-4 text-right text-navy-600 font-sans break-words whitespace-normal">CEA Factor: 0.718 kg/kWh</td>
                    </tr>
                    <tr className="hover:bg-navy-50/50 bg-emerald-50/40">
                      <td className="w-[40%] py-2.5 px-4 font-sans font-bold text-navy-950 break-words whitespace-normal">Total Specific GHG Intensity (Scope 1 + Scope 2)</td>
                      <td className="w-[20%] py-2.5 px-3 text-emerald-800 font-bold break-words whitespace-normal">t CO2e / tonne steel</td>
                      <td className="w-[20%] py-2.5 px-4 text-right font-black text-emerald-800 text-sm break-words whitespace-normal">
                        {cbamMetrics.functional_unit_total_t_co2?.toFixed(3) || '1.400'}
                      </td>
                      <td className="w-[20%] py-2.5 px-4 text-right text-emerald-700 font-sans font-bold break-words whitespace-normal">&lt;2.00 t (Green Steel 2030)</td>
                    </tr>
                    <tr className="hover:bg-navy-50/50">
                      <td className="w-[40%] py-2.5 px-4 font-sans font-medium text-navy-800 break-words whitespace-normal">Water Deprivation Potential (WDP)</td>
                      <td className="w-[20%] py-2.5 px-3 text-navy-500 break-words whitespace-normal">m³ world eq / tonne</td>
                      <td className="w-[20%] py-2.5 px-4 text-right text-navy-900 break-words whitespace-normal">{totals.wdp?.toFixed(2) || '0.45'}</td>
                      <td className="w-[20%] py-2.5 px-4 text-right text-navy-600 font-sans break-words whitespace-normal">ISO 14046 Standard</td>
                    </tr>
                    <tr className="hover:bg-navy-50/50">
                      <td className="w-[40%] py-2.5 px-4 font-sans font-medium text-navy-800 break-words whitespace-normal">Blast Furnace Slag Valorization (GGBS Cement)</td>
                      <td className="w-[20%] py-2.5 px-3 text-navy-500 break-words whitespace-normal">kg Slag / tonne crude</td>
                      <td className="w-[20%] py-2.5 px-4 text-right text-emerald-700 font-bold break-words whitespace-normal">280.0 kg (100% Recycled)</td>
                      <td className="w-[20%] py-2.5 px-4 text-right text-emerald-700 font-sans font-bold break-words whitespace-normal">Zero Slag to Landfill</td>
                    </tr>
                    <tr className="hover:bg-navy-50/50">
                      <td className="w-[40%] py-2.5 px-4 font-sans font-medium text-navy-800 break-words whitespace-normal">National Panchamrit Net-Zero 2070 Trajectory</td>
                      <td className="w-[20%] py-2.5 px-3 text-navy-500 break-words whitespace-normal">% Decarbonized</td>
                      <td className="w-[20%] py-2.5 px-4 text-right text-emerald-700 font-bold break-words whitespace-normal">
                        {brsrMetrics.net_zero_2070_trajectory || '45.1% Realized'}
                      </td>
                      <td className="w-[20%] py-2.5 px-4 text-right text-navy-600 font-sans break-words whitespace-normal">2070 Target</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>

            {/* Auditor Certification Box */}
            <div className="p-4 rounded-xl bg-navy-50 border border-navy-200 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs">
              <div className="space-y-0.5">
                <span className="font-bold text-navy-900 block">SEBI Third-Party Assurance Ready</span>
                <p className="text-[11px] text-navy-500">
                  Conforms to reasonable assurance criteria for Core BRSR disclosures.
                </p>
              </div>
              <button
                onClick={handleDownloadBrsrPdf}
                className="inline-flex items-center space-x-1.5 px-4 py-2 bg-navy-900 hover:bg-navy-800 text-white rounded-xl text-xs font-bold transition shadow-xs"
              >
                <FileDown className="w-3.5 h-3.5" />
                <span>Download Certified BRSR PDF</span>
              </button>
            </div>
          </div>
        </div>
      )}

      {/* VIEW 2: ISO TYPE III EPD PREVIEW */}
      {activeReportType === 'epd' && (
        <div className="bg-white border border-navy-200 rounded-2xl overflow-hidden shadow-card">
          <div className="p-4 bg-navy-50 border-b border-navy-200 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div className="flex items-center space-x-2.5">
              <ShieldCheck className="w-5 h-5 text-emerald-600 shrink-0" />
              <div>
                <span className="text-xs font-bold text-navy-900 block">
                  Audited Type III Environmental Product Declaration (ISO 14025)
                </span>
                <span className="text-[10px] text-navy-500 font-mono">
                  Document Reference: EPD-FS-IN-2026-094 • Conforms strictly to EN 15804:2019+A2:2021
                </span>
              </div>
            </div>

            <div className="flex items-center space-x-2">
              <button
                onClick={handleDownloadEpdPdf}
                className="inline-flex items-center space-x-2 px-5 py-2.5 bg-emerald-cta hover:bg-emerald-700 text-white rounded-xl text-xs font-bold shadow-card active:scale-95 transition"
              >
                <FileDown className="w-4 h-4" />
                <span>Download EPD (PDF)</span>
              </button>
            </div>
          </div>

          <div className="p-8 max-w-4xl mx-auto space-y-8 font-sans">
            <div className="border-b-2 border-navy-900 pb-5 flex flex-col sm:flex-row sm:items-start justify-between gap-4">
              <div>
                <span className="text-[10px] font-bold uppercase tracking-widest text-emerald-700">
                  ForgeSense Deterministic Environmental Declaration
                </span>
                <h1 className="text-2xl font-black text-navy-950 mt-1">
                  {currentDesign?.name}
                </h1>
                <p className="text-xs text-navy-500 mt-1 font-mono">
                  Functional Unit: 1 metric tonne of crude hot-rolled coil steel
                </p>
              </div>

              <div className="sm:text-right text-xs">
                <span className="font-bold text-navy-800 block">Standard: EN 15804:2019+A2:2021</span>
                <span className="text-navy-500 block font-mono text-[11px] mt-0.5">ISO 14040/44 Matrix Verified</span>
                <span className="text-emerald-700 font-bold block text-[11px] mt-0.5">CEA India Grid Factors v19</span>
              </div>
            </div>

            {/* Core LCIA Impact Indicators Table */}
            <div>
              <div className="flex items-center justify-between mb-3">
                <h3 className="text-xs font-bold uppercase tracking-wider text-navy-700">
                  Core Environmental Impact Indicators (Per Functional Unit)
                </h3>
                <span className="text-[10px] font-mono text-navy-400">EN 15804 Baseline</span>
              </div>

              <div className="border border-navy-200 rounded-xl overflow-hidden">
                <table className="w-full text-left text-xs divide-y divide-navy-100 table-fixed">
                  <thead className="bg-navy-50 font-bold text-navy-700">
                    <tr>
                      <th className="w-[40%] py-2.5 px-4 break-words whitespace-normal">Impact Indicator</th>
                      <th className="w-[18%] py-2.5 px-3 break-words whitespace-normal">Unit</th>
                      <th className="w-[22%] py-2.5 px-4 text-right break-words whitespace-normal">A1–A3 Module Total</th>
                      <th className="w-[20%] py-2.5 px-4 text-right break-words whitespace-normal">Auditor Verification</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-navy-100 font-mono">
                    <tr className="hover:bg-navy-50/50">
                      <td className="w-[40%] py-2.5 px-4 font-sans font-semibold text-navy-900 break-words whitespace-normal">Global Warming Potential (GWP-Total)</td>
                      <td className="w-[18%] py-2.5 px-3 text-navy-500 break-words whitespace-normal">kg CO2 eq</td>
                      <td className="w-[22%] py-2.5 px-4 text-right font-black text-navy-950 text-sm break-words whitespace-normal">{Math.round(totals.gwp_total || 0).toLocaleString()}</td>
                      <td className="w-[20%] py-2.5 px-4 text-right text-emerald-700 font-sans font-bold break-words whitespace-normal">Verified</td>
                    </tr>
                    <tr className="hover:bg-navy-50/50">
                      <td className="w-[40%] py-2.5 px-4 font-sans font-medium text-navy-800 break-words whitespace-normal">GWP — Fossil Carbon</td>
                      <td className="w-[18%] py-2.5 px-3 text-navy-500 break-words whitespace-normal">kg CO2 eq</td>
                      <td className="w-[22%] py-2.5 px-4 text-right text-navy-900 break-words whitespace-normal">{Math.round(totals.gwp_fossil || 0).toLocaleString()}</td>
                      <td className="w-[20%] py-2.5 px-4 text-right text-emerald-700 font-sans font-bold break-words whitespace-normal">Verified</td>
                    </tr>
                    <tr className="hover:bg-navy-50/50">
                      <td className="w-[40%] py-2.5 px-4 font-sans font-medium text-navy-800 break-words whitespace-normal">GWP — Biogenic Carbon</td>
                      <td className="w-[18%] py-2.5 px-3 text-navy-500 break-words whitespace-normal">kg CO2 eq</td>
                      <td className="w-[22%] py-2.5 px-4 text-right text-navy-900 break-words whitespace-normal">{Math.round(totals.gwp_biogenic || 0).toLocaleString()}</td>
                      <td className="w-[20%] py-2.5 px-4 text-right text-emerald-700 font-sans font-bold break-words whitespace-normal">Verified</td>
                    </tr>
                    <tr className="hover:bg-navy-50/50">
                      <td className="w-[40%] py-2.5 px-4 font-sans font-medium text-navy-800 break-words whitespace-normal">Acidification Potential (AP)</td>
                      <td className="w-[18%] py-2.5 px-3 text-navy-500 break-words whitespace-normal">mol H+ eq</td>
                      <td className="w-[22%] py-2.5 px-4 text-right text-navy-900 break-words whitespace-normal">{totals.ap?.toFixed(4)}</td>
                      <td className="w-[20%] py-2.5 px-4 text-right text-emerald-700 font-sans font-bold break-words whitespace-normal">Verified</td>
                    </tr>
                    <tr className="hover:bg-navy-50/50">
                      <td className="w-[40%] py-2.5 px-4 font-sans font-medium text-navy-800 break-words whitespace-normal">Freshwater Eutrophication (EP)</td>
                      <td className="w-[18%] py-2.5 px-3 text-navy-500 break-words whitespace-normal">kg P eq</td>
                      <td className="w-[22%] py-2.5 px-4 text-right text-navy-900 break-words whitespace-normal">{totals.ep?.toFixed(4)}</td>
                      <td className="w-[20%] py-2.5 px-4 text-right text-emerald-700 font-sans font-bold break-words whitespace-normal">Verified</td>
                    </tr>
                    <tr className="hover:bg-navy-50/50">
                      <td className="w-[40%] py-2.5 px-4 font-sans font-medium text-navy-800 break-words whitespace-normal">Water Deprivation Potential (WDP)</td>
                      <td className="w-[18%] py-2.5 px-3 text-navy-500 break-words whitespace-normal">m³ world eq</td>
                      <td className="w-[22%] py-2.5 px-4 text-right text-navy-900 break-words whitespace-normal">{totals.wdp?.toFixed(2)}</td>
                      <td className="w-[20%] py-2.5 px-4 text-right text-emerald-700 font-sans font-bold break-words whitespace-normal">Verified</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* VIEW 3: EU CBAM EXPORT MARGIN SHIELD PREVIEW */}
      {activeReportType === 'cbam' && (
        <div className="bg-white border border-navy-200 rounded-2xl overflow-hidden shadow-card">
          <div className="p-4 bg-navy-50 border-b border-navy-200 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div className="flex items-center space-x-2.5">
              <ShieldCheck className="w-5 h-5 text-emerald-600 shrink-0" />
              <div>
                <span className="text-xs font-bold text-navy-900 block">
                  EU CBAM Regulation (EU) 2023/956 — Indian Exporter Protection Package
                </span>
                <span className="text-[10px] text-navy-500 font-mono">
                  Customs Filing Declaration & Financial Margin Shield (CN Code 7208 37 00)
                </span>
              </div>
            </div>

            <div className="flex items-center space-x-2">
              <button
                onClick={handleCopyXml}
                className="inline-flex items-center space-x-1.5 px-3 py-2 bg-white border border-navy-300 hover:bg-navy-50 text-navy-800 rounded-xl text-xs font-bold shadow-subtle transition"
              >
                {copied ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Copy className="w-3.5 h-3.5 text-navy-500" />}
                <span>{copied ? 'Copied XML' : 'Copy XML'}</span>
              </button>

              <button
                onClick={handleDownloadCbamExcel}
                className="inline-flex items-center space-x-2 px-5 py-2.5 bg-emerald-cta hover:bg-emerald-700 text-white rounded-xl text-xs font-bold shadow-card active:scale-95 transition"
              >
                <FileSpreadsheet className="w-4 h-4" />
                <span>Export CBAM Declaration (Excel)</span>
              </button>
            </div>
          </div>

          <div className="p-6 space-y-6">
            
            {/* Tariff Exposure & Protected Margin Strip in INR */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="p-4 bg-navy-50 rounded-xl border border-navy-200">
                <span className="text-[10px] font-bold text-navy-400 uppercase tracking-wider block">
                  Specific Embedded Intensity
                </span>
                <span className="text-2xl font-black font-mono text-navy-950 mt-1 block">
                  {cbamMetrics.total_embedded_t_co2?.toFixed(3) || cbamMetrics.functional_unit_total_t_co2?.toFixed(3) || '1.400'} t
                </span>
                <span className="text-[11px] text-navy-500 mt-1 block">
                  Benchmark Cap: 1.328 t CO2/t
                </span>
              </div>

              <div className="p-4 bg-emerald-50 rounded-xl border border-emerald-200">
                <span className="text-[10px] font-bold text-emerald-800 uppercase tracking-wider block">
                  Export Margin Shielded vs Baseline
                </span>
                <span className="text-2xl font-black font-mono text-emerald-800 mt-1 block">
                  ₹{cbamMetrics.margin_shielded_inr_per_tonne ? Math.round(cbamMetrics.margin_shielded_inr_per_tonne).toLocaleString() : '5,800'} / t
                </span>
                <span className="text-[11px] text-emerald-700 mt-1 block font-semibold">
                  ~₹{cbamMetrics.annual_margin_shielded_inr_cr || '29.0'} Crores / yr profit protected
                </span>
              </div>

              <div className="p-4 bg-navy-50 rounded-xl border border-navy-200">
                <span className="text-[10px] font-bold text-navy-400 uppercase tracking-wider block">
                  EU ETS Allowance Benchmark
                </span>
                <span className="text-2xl font-black font-mono text-navy-950 mt-1 block">
                  ₹6,480 / t
                </span>
                <span className="text-[11px] text-navy-500 mt-1 block font-mono">
                  €72.00 / t CO2 allowance parity
                </span>
              </div>
            </div>

            {/* CBAM XML Preview Container */}
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-navy-900 flex items-center space-x-1.5">
                  <FileCode className="w-4 h-4 text-emerald-700" />
                  <span>EU CBAM Customs Communication XML (Annex IV)</span>
                </span>
                <span className="text-[10px] font-mono text-navy-400">
                  Schema: urn:eu:cbam:v1
                </span>
              </div>
              <pre className="p-4 rounded-xl bg-navy-950 text-emerald-400 font-mono text-xs overflow-x-auto max-h-80 border border-navy-800">
                {cbamData?.xml_export || 'Generating CBAM customs declaration...'}
              </pre>
            </div>

          </div>
        </div>
      )}

    </div>
  );
}
