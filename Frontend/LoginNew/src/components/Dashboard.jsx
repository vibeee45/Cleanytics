import { ArrowRight, Bot, CheckCheck, Download, FileSpreadsheet, Filter, PieChart, Plus, Rows3, ShieldCheck, TrendingUp, UploadCloud } from 'lucide-react';
import '../styles/Home.css';

export default function Dashboard({ userName = 'User Name', dashboardStats, recentDatasets, availableDatasets = [], selectedDataset, onSelectDataset, isLoading, fileInputRef, onUpload, onNavigate }) {
  const statCards = [[Rows3, 'Total Datasets', dashboardStats.totalDatasets, <DatasetStackVisual />], [CheckCheck, 'Cleaned Datasets', dashboardStats.cleanedDatasets, <CleaningFlowVisual />]];
  const qualityScore = Number(dashboardStats.qualityScore) || 92;
  const latestDataset = recentDatasets[0];
  const activityFileName = latestDataset?.name || 'placement_data.csv';
  const activityRows = latestDataset?.rows || (dashboardStats.cleanedRows ? dashboardStats.cleanedRows.toLocaleString() : '100');

  return <div className="max-w-7xl mx-auto space-y-6 relative z-10">
    <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4"><div><h2 className="text-2xl font-bold">Welcome back, {userName} <span className="animate-wave inline-block">👋</span></h2><p className="text-sm text-[rgb(var(--text-s))] mt-1">Let AI clean your data and generate powerful insights.</p></div></div>
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4"><ActionCard icon={UploadCloud} title="Upload Data" text="Upload your CSV or Excel file to get started." action="Upload Now" onClick={() => fileInputRef.current?.click()}><input ref={fileInputRef} type="file" className="hidden" accept=".csv,.xlsx,.xls" onChange={onUpload} /></ActionCard><ActionCard icon={PieChart} title="Executive Dashboard" text="Get an executive summary with key insights." action="View Dashboard" onClick={() => onNavigate('Dashboard')} /><ActionCard icon={Download} title="Download Clean CSV" text="Download the cleaned and processed dataset." action="Download Now" onClick={() => onNavigate('History')} /><div className="file-slicer-card file-slicer-card-compact"><div><p className="file-slicer-kicker"><Filter size={13} /> HOME FILE SLICER</p><h3>Showing insights for {selectedDataset?.name || 'all files'}</h3></div><select aria-label="Choose a file for Home insights" value={selectedDataset?.id || ''} onChange={(event) => onSelectDataset?.(availableDatasets.find((dataset) => String(dataset.id) === event.target.value) || null)}><option value="">All files</option>{availableDatasets.map((dataset) => <option key={dataset.id} value={dataset.id}>{dataset.name}</option>)}</select></div></div>
    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">{statCards.map(([Icon, label, value, visual]) => <div key={label} className="stat-card jelly-hover relative overflow-hidden p-5 rounded-2xl bg-[rgba(var(--bg-surface),0.9)] border border-[rgb(var(--border))]"><div className="relative z-10"><div className="flex items-center gap-2 text-[var(--c-main)]"><Icon size={18} /><p className="text-xs text-[rgb(var(--text-s))]">{label}</p></div><strong className="text-2xl block mt-2">{isLoading ? '—' : value}</strong></div><div className="stat-visual-layer" aria-hidden="true">{visual}</div></div>)}<div className="jelly-hover p-5 rounded-2xl bg-[rgba(var(--bg-surface),0.9)] border border-[rgb(var(--border))]"><p className="text-xs text-[rgb(var(--text-s))]">CLEANING IMPACT</p><div className="grid grid-cols-2 gap-x-4 gap-y-2 mt-3 text-xs"><span className="text-[rgb(var(--text-s))]">Rows before <strong className="block text-base text-[rgb(var(--text-p))]">{isLoading ? '—' : dashboardStats.originalRows.toLocaleString()}</strong></span><span className="text-[rgb(var(--text-s))]">Rows after <strong className="block text-base text-[var(--c-main)]">{isLoading ? '—' : dashboardStats.cleanedRows.toLocaleString()}</strong></span><span className="text-[rgb(var(--text-s))]">Columns before <strong className="block text-base text-[rgb(var(--text-p))]">{isLoading ? '—' : dashboardStats.originalColumns}</strong></span><span className="text-[rgb(var(--text-s))]">Columns after <strong className="block text-base text-[var(--c-main)]">{isLoading ? '—' : dashboardStats.cleanedColumns}</strong></span></div></div></div>
    <section className="recommendation-panel p-5 rounded-2xl border border-[rgba(var(--c-main-rgb),0.25)] bg-[linear-gradient(120deg,rgba(var(--c-main-rgb),.1),rgba(var(--c-sec-rgb),.04))]"><div className="flex items-start gap-3 mb-4"><div className="recommendation-icon"><Bot size={20} /></div><div><h3 className="font-semibold">Smart recommendations</h3><p className="text-xs text-[rgb(var(--text-s))] mt-1">Based on your workspace activity, here are your next best actions.</p></div></div><div className="grid grid-cols-1 md:grid-cols-3 gap-3"><Recommendation icon={UploadCloud} title="Clean a new file" text="Upload CSV or Excel data for automatic cleaning." action="Upload file" onClick={() => fileInputRef.current?.click()} /><QualityRecommendation score={qualityScore} onClick={() => onNavigate('History')} /><ActivityRecommendation fileName={activityFileName} rows={activityRows} status={latestDataset?.status} onClick={() => onNavigate('History')} /></div></section>
    <section className="p-5 rounded-2xl bg-[rgba(var(--bg-surface),0.9)] border border-[rgb(var(--border))]"><div className="flex justify-between items-center mb-4"><div><h3 className="font-semibold">Recent datasets</h3><p className="text-xs text-[rgb(var(--text-s))] mt-1">Your latest uploaded files.</p></div><button onClick={() => onNavigate('History')} className="text-xs text-[var(--c-main)]">View all</button></div>{recentDatasets.length ? recentDatasets.map(file => <div key={file.id} className="flex items-center gap-3 py-3 border-t border-[rgb(var(--border))]"><FileSpreadsheet className="text-[var(--c-main)]" size={18} /><span className="text-sm flex-1">{file.name}</span><small className="text-xs text-[rgb(var(--text-s))]">{file.status}</small></div>) : <p className="text-sm text-[rgb(var(--text-s))]">No datasets yet. Upload your first file.</p>}</section>
  </div>;
}

function Recommendation({ icon: Icon, title, text, action, onClick }) { return <article className="recommendation-card"><div className="recommendation-card-icon"><Icon size={18} /></div><h4>{title}</h4><p>{text}</p><button onClick={onClick}>{action}<ArrowRight size={14} /></button></article>; }

function DatasetStackVisual() {
  return <div className="dataset-stack-visual"><i className="stat-particle particle-one" /><i className="stat-particle particle-two" /><i className="stat-particle particle-three" /><span className="dataset-sheet sheet-back" /><span className="dataset-sheet sheet-middle" /><span className="dataset-sheet sheet-front"><b /><b /><b /></span></div>;
}

function CleaningFlowVisual() {
  return <div className="cleaning-flow-visual"><i className="cleaning-row row-one" /><i className="cleaning-row row-two" /><i className="cleaning-row row-three" /><span className="cleaning-filter" /><span className="cleaning-check"><CheckCheck size={13} /></span></div>;
}

function QualityRecommendation({ score, onClick }) {
  return <article className="recommendation-card recommendation-detail-card">
    <div className="recommendation-card-icon"><ShieldCheck size={18} /></div>
    <h4>Data Quality Score</h4>
    <div className="quality-score-row"><strong>{score}%</strong><span>Overall score</span></div>
    <div className="quality-progress" role="progressbar" aria-label="Data quality score" aria-valuemin="0" aria-valuemax="100" aria-valuenow={score}><span style={{ width: `${Math.min(score, 100)}%` }} /></div>
    <div className="recommendation-metrics"><span>Missing Values <b>12</b></span><span>Duplicate Rows <b>5</b></span><span>Invalid Values <b>3</b></span></div>
    <button onClick={onClick}>View Details <ArrowRight size={14} /></button>
  </article>;
}

function ActivityRecommendation({ fileName, rows, status, onClick }) {
  const completed = !status || status === 'Completed';
  return <article className="recommendation-card recommendation-detail-card">
    <div className="recommendation-card-icon"><FileSpreadsheet size={18} /></div>
    <h4>Recent Activity</h4>
    <div className="activity-list"><span><FileSpreadsheet size={13} /> {fileName} uploaded</span><span><CheckCheck size={13} /> {completed ? 'Cleaning completed' : `Cleaning ${String(status).toLowerCase()}`}</span><span><Rows3 size={13} /> {rows} rows processed</span><small>Last updated: Today</small></div>
    <button onClick={onClick}>View History <ArrowRight size={14} /></button>
  </article>;
}
function ActionCard({ icon: Icon, title, text, action, onClick, children }) { return <div onClick={onClick} className="bg-[rgba(var(--bg-surface),0.9)] border border-[rgb(var(--border))] rounded-2xl p-5 cursor-pointer hover:border-[rgba(var(--c-sec-rgb),0.5)] transition-all"><div className="flex items-start gap-4"><div className="p-3 bg-[rgba(var(--c-sec-rgb),0.1)] text-[var(--c-sec)] rounded-xl"><Icon className="w-6 h-6" /></div><div><h3 className="font-semibold">{title}</h3><p className="text-xs text-[rgb(var(--text-s))] mt-1 leading-relaxed">{text}</p></div></div>{children}<button className="w-full mt-5 py-2 bg-[rgba(var(--bg-hover),0.6)] border border-[rgb(var(--border))] rounded-lg text-[var(--c-sec)] text-xs">{action} <Plus className="inline w-3.5 h-3.5" /></button></div>; }

