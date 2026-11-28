import React, { useState } from 'react';
import { 
  UploadCloud, 
  FileSpreadsheet, 
  CheckCircle2, 
  AlertTriangle, 
  ArrowRight, 
  Download,
  Check,
  RefreshCw
} from 'lucide-react';
import { uploadBomFile, applyUploadedBom } from '../services/api';

export default function ExcelUploadTab({ currentDesign, onRefresh, onNavigateToBom }) {
  const [file, setFile] = useState(null);
  const [uploading, setUploading] = useState(false);
  const [parsedData, setParsedData] = useState(null);
  const [importing, setImporting] = useState(false);
  const [importSuccess, setImportSuccess] = useState(false);

  const handleFileChange = (e) => {
    if (e.target.files && e.target.files[0]) {
      setFile(e.target.files[0]);
      setParsedData(null);
      setImportSuccess(false);
    }
  };

  const handleDrop = (e) => {
    e.preventDefault();
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      setFile(e.dataTransfer.files[0]);
      setParsedData(null);
      setImportSuccess(false);
    }
  };

  const handleUploadAndMap = async () => {
    if (!file) return;
    setUploading(true);
    try {
      const res = await uploadBomFile(file);
      setParsedData(res);
    } catch (err) {
      alert('Upload failed: ' + err.message);
    } finally {
      setUploading(false);
    }
  };

  const handleCommitImport = async () => {
    if (!parsedData || !currentDesign) return;
    setImporting(true);
    try {
      await applyUploadedBom(currentDesign.id, parsedData.mapped_items);
      setImportSuccess(true);
      onRefresh();
    } catch (err) {
      alert('Import failed: ' + err.message);
    } finally {
      setImporting(false);
    }
  };

  // Generate and download a sample CSV file
  const handleDownloadSample = () => {
    const csvContent = "data:text/csv;charset=utf-8," + 
      "Item,Quantity,Unit,Stage\n" +
      "Indian Iron Ore (Odisha Hematite 62% Fe),1580,kg,A1\n" +
      "Hard Coking Coal (Imported Prime Met Coal),440,kg,A1\n" +
      "Jharia Beneficiated Metallurgical Coal,160,kg,A1\n" +
      "Calcined Quicklime Flux,58,kg,A1\n" +
      "Steel Scrap (Internal Circulating),160,kg,A1\n" +
      "Indian Railways Dedicated Freight Corridor,1250,t*km,A2\n" +
      "CEA Grid Electricity Substation Power,410,kWh,A3\n" +
      "Electrified Rail to Paradip Export Port,320,t*km,A4\n";
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement("a");
    link.setAttribute("href", encodedUri);
    link.setAttribute("download", "indian_metallurgy_sample_bom.csv");
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="space-y-6 text-left font-sans">
      {/* Overview Banner */}
      <div className="bg-white border border-navy-200 rounded-2xl p-6 shadow-card flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center space-x-2">
            <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-navy-500 bg-navy-100 px-2 py-0.5 rounded">
              ERP / Plant Ingestion
            </span>
            <span className="text-xs px-2.5 py-0.5 rounded-md bg-emerald-50 text-emerald-800 font-bold border border-emerald-200">
              SAP • Oracle • Excel Ingestion
            </span>
          </div>
          <h2 className="text-xl font-black text-navy-900 tracking-tight mt-1">
            Indian Plant Operational Data & BOM Integration
          </h2>
          <p className="text-xs text-navy-500 mt-0.5 max-w-2xl">
            Upload enterprise ERP exports, weighbridge logs, or bills of materials. The deterministic mapping engine maps items to verified CEA India Central Grid, Indian Bureau of Mines, and Ecoinvent emission factors with auditable confidence scores.
          </p>
        </div>

        <button
          onClick={handleDownloadSample}
          className="inline-flex items-center space-x-2 px-4 py-2 border border-navy-300 rounded-xl text-xs font-bold text-navy-800 hover:bg-navy-50 shadow-subtle transition shrink-0"
        >
          <Download className="w-3.5 h-3.5 text-navy-600" />
          <span>Download Indian Plant Sample</span>
        </button>
      </div>

      {/* Drag & Drop Upload Container */}
      <div 
        onDragOver={(e) => e.preventDefault()}
        onDrop={handleDrop}
        className="bg-white border-2 border-dashed border-slate-300 hover:border-brand-500 rounded-xl p-8 text-center transition flex flex-col items-center justify-center space-y-4"
      >
        <div className="w-12 h-12 rounded-full bg-brand-50 flex items-center justify-center text-brand-600">
          <UploadCloud className="w-6 h-6" />
        </div>

        <div className="space-y-1">
          <h3 className="text-sm font-bold text-slate-800">
            {file ? file.name : 'Drag and drop your spreadsheet here'}
          </h3>
          <p className="text-xs text-slate-500">
            Supports Microsoft Excel (<span className="font-mono">.xlsx</span>, <span className="font-mono">.xls</span>) and Comma-Separated Values (<span className="font-mono">.csv</span>)
          </p>
        </div>

        <div className="flex items-center space-x-3">
          <label className="cursor-pointer px-4 py-2 bg-white border border-slate-300 hover:bg-slate-50 rounded-lg text-xs font-semibold text-slate-700 shadow-xs transition">
            Browse Computer
            <input
              type="file"
              accept=".xlsx,.xls,.csv"
              onChange={handleFileChange}
              className="hidden"
            />
          </label>

          {file && (
            <button
              onClick={handleUploadAndMap}
              disabled={uploading}
              className="inline-flex items-center space-x-2 px-5 py-2 bg-emerald-cta hover:bg-emerald-700 text-white rounded-lg text-xs font-semibold shadow-xs transition disabled:opacity-50"
            >
              <RefreshCw className={`w-3.5 h-3.5 ${uploading ? 'animate-spin' : ''}`} />
              <span>{uploading ? 'Parsing & Mapping...' : 'Auto-Map to Database'}</span>
            </button>
          )}
        </div>
      </div>

      {/* Parsed & Mapped Data Preview Table */}
      {parsedData && (
        <div className="bg-white border border-slate-200 rounded-xl overflow-hidden shadow-xs space-y-4">
          <div className="p-5 border-b border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-slate-50">
            <div>
              <div className="flex items-center space-x-2">
                <span className="text-xs font-bold text-slate-900">
                  {parsedData.total_rows_parsed} Feedstock Lines Extracted
                </span>
                <span className="text-[10px] px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-800 font-medium">
                  Auto-Matched
                </span>
              </div>
              <p className="text-xs text-slate-500 mt-0.5">
                Target Design: <b>{currentDesign.name}</b> ({currentDesign.iteration_label})
              </p>
            </div>

            <div className="flex items-center space-x-3">
              {importSuccess ? (
                <div className="flex items-center space-x-2 text-emerald-700 font-semibold text-xs">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                  <span>Successfully injected into BOM!</span>
                  <button
                    onClick={onNavigateToBom}
                    className="ml-2 text-brand-600 hover:underline"
                  >
                    View BOM &rarr;
                  </button>
                </div>
              ) : (
                <button
                  onClick={handleCommitImport}
                  disabled={importing}
                  className="inline-flex items-center space-x-2 px-4 py-2 bg-emerald-600 hover:bg-emerald-700 text-white rounded-lg text-xs font-semibold shadow-xs transition disabled:opacity-50"
                >
                  <Check className="w-4 h-4" />
                  <span>{importing ? 'Importing...' : 'Confirm & Commit into Design'}</span>
                </button>
              )}
            </div>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs border-collapse font-mono">
              <thead>
                <tr className="bg-slate-50 text-slate-500 font-semibold uppercase text-[10px] tracking-wider border-b border-slate-200">
                  <th className="py-2.5 px-4 font-sans">Uploaded Feedstock String</th>
                  <th className="py-2.5 px-3 text-right">Quantity</th>
                  <th className="py-2.5 px-2">Unit</th>
                  <th className="py-2.5 px-3">Stage</th>
                  <th className="py-2.5 px-4 font-sans">Matched Verified Node (Ecoinvent v3.10)</th>
                  <th className="py-2.5 px-4 text-center">Confidence Rating</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {parsedData.mapped_items.map((row, idx) => {
                  const isHigh = row.match_confidence.includes('High');
                  return (
                    <tr key={idx} className="hover:bg-slate-50 transition">
                      <td className="py-2.5 px-4 font-sans font-medium text-slate-800">
                        {row.raw_input_name}
                      </td>
                      <td className="py-2.5 px-3 text-right font-medium text-slate-700">
                        {row.quantity.toLocaleString()}
                      </td>
                      <td className="py-2.5 px-2 text-slate-500 text-[11px]">
                        {row.unit}
                      </td>
                      <td className="py-2.5 px-3">
                        <span className="text-[10px] px-1.5 py-0.5 rounded bg-slate-100 text-slate-700 font-bold">
                          {row.suggested_stage}
                        </span>
                      </td>
                      <td className="py-2.5 px-4 font-sans">
                        <span className="font-semibold text-slate-800 block text-xs">
                          {row.matched_dataset_name}
                        </span>
                      </td>
                      <td className="py-2.5 px-4 text-center">
                        <span className={`text-[10px] px-2 py-0.5 rounded-full font-semibold ${
                          isHigh ? 'bg-emerald-50 text-emerald-700 border border-emerald-200' : 'bg-amber-50 text-amber-700 border border-amber-200'
                        }`}>
                          {row.match_confidence}
                        </span>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
}
