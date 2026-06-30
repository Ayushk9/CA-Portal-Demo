import { useState } from 'react';
import { Sparkles, Upload, FileText, AlertTriangle, CheckCircle2, RefreshCw, ChevronRight } from 'lucide-react';
import { mockAISummary } from '../data/mockData';
import { useApp } from '../context/AppContext';

const confidenceConfig = {
  high: { dot: 'bg-success', label: 'High', text: 'text-success' },
  medium: { dot: 'bg-warning', label: 'Medium', text: 'text-warning' },
  low: { dot: 'bg-danger', label: 'Low — Verify', text: 'text-danger' },
};

export default function AISummary() {
  const { addToast } = useApp();
  const [stage, setStage] = useState('idle'); // idle | loading | result
  const [loadingText, setLoadingText] = useState('');

  function handleAnalyze() {
    setStage('loading');
    setLoadingText('Reading document...');

    setTimeout(() => setLoadingText('Extracting fields...'), 600);
    setTimeout(() => setLoadingText('Generating summary...'), 1200);
    setTimeout(() => {
      setStage('result');
    }, 2100);
  }

  function handleVerified() {
    addToast('Document marked as verified', 'success');
  }

  function handleRecheck() {
    setStage('idle');
    addToast('Recheck request noted', 'info');
  }

  return (
    <div className="max-w-5xl">
      <div className="grid grid-cols-1 lg:grid-cols-5 gap-6">
        {/* LEFT — Select Document */}
        <div className="lg:col-span-2 space-y-4">
          <div className="bg-card rounded-xl border border-border shadow-sm p-5">
            <h2 className="font-semibold text-text-main mb-4">Select Document</h2>

            {/* Upload area (cosmetic) */}
            <div className="border-2 border-dashed border-border rounded-xl p-8 text-center bg-surface/50 hover:border-primary/40 hover:bg-primary/5 transition-all cursor-default group">
              <Upload size={28} className="mx-auto mb-2 text-text-muted group-hover:text-primary transition-colors" />
              <p className="text-sm font-medium text-text-muted group-hover:text-text-main transition-colors">
                Drag & drop a document
              </p>
              <p className="text-xs text-text-muted mt-1">or click to browse</p>
              <p className="text-xs text-text-muted/60 mt-3">PDF, XLSX supported · Max 10MB</p>
            </div>

            <div className="flex items-center gap-3 my-4">
              <div className="flex-1 h-px bg-border" />
              <span className="text-xs text-text-muted">or use pre-loaded</span>
              <div className="flex-1 h-px bg-border" />
            </div>

            {/* Pre-loaded document */}
            <div className="flex items-center gap-3 p-3 rounded-xl border border-accent/30 bg-accent/5 cursor-default">
              <div className="w-9 h-9 rounded-lg bg-accent/15 flex items-center justify-center shrink-0">
                <FileText size={18} className="text-accent" />
              </div>
              <div className="flex-1 min-w-0">
                <div className="text-sm font-semibold text-text-main truncate">Form 16.pdf</div>
                <div className="text-xs text-text-muted mt-0.5">
                  {mockAISummary.clientName} · {mockAISummary.generatedOn}
                </div>
              </div>
              <ChevronRight size={14} className="text-accent shrink-0" />
            </div>

            <button
              onClick={handleAnalyze}
              disabled={stage === 'loading'}
              className="w-full mt-4 flex items-center justify-center gap-2 py-3 bg-accent hover:bg-accent/90 text-white rounded-xl text-sm font-bold transition-all duration-150 disabled:opacity-70 shadow-sm"
            >
              {stage === 'loading' ? (
                <>
                  <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                  Analyzing...
                </>
              ) : (
                <>
                  <Sparkles size={16} />
                  Analyze with AI
                </>
              )}
            </button>
          </div>

          {/* About this feature */}
          <div className="bg-primary/5 border border-primary/15 rounded-xl p-4">
            <div className="flex items-center gap-2 mb-2">
              <Sparkles size={14} className="text-primary" />
              <span className="text-xs font-semibold text-primary uppercase tracking-wide">AI Feature · Beta</span>
            </div>
            <p className="text-xs text-text-muted leading-relaxed">
              AI reads and extracts structured data from tax documents — Form 16, bank statements, GST registers.
              Saves significant manual data-entry time. Always verify before filing.
            </p>
          </div>
        </div>

        {/* RIGHT — Summary Output */}
        <div className="lg:col-span-3">
          {stage === 'idle' && (
            <div className="bg-card rounded-xl border border-border shadow-sm h-full min-h-[300px] flex flex-col items-center justify-center text-center p-10">
              <div className="w-16 h-16 rounded-2xl bg-surface flex items-center justify-center mb-4">
                <Sparkles size={28} className="text-text-muted/40" />
              </div>
              <p className="text-text-main font-medium mb-1">No summary yet</p>
              <p className="text-sm text-text-muted">Select a document and click "Analyze with AI" to generate a summary.</p>
            </div>
          )}

          {stage === 'loading' && (
            <div className="bg-card rounded-xl border border-border shadow-sm p-6 space-y-4">
              {/* Loading skeleton */}
              <div className="flex items-center gap-3 mb-6">
                <div className="w-5 h-5 border-2 border-accent/30 border-t-accent rounded-full animate-spin" />
                <span className="text-sm font-medium text-accent">{loadingText}</span>
              </div>
              {/* Skeleton rows */}
              {[...Array(8)].map((_, i) => (
                <div key={i} className="flex gap-4 animate-pulse">
                  <div className="h-4 bg-border rounded w-40 shrink-0" />
                  <div className="h-4 bg-border rounded flex-1" style={{ opacity: 1 - i * 0.08 }} />
                  <div className="h-4 bg-border rounded w-16 shrink-0" />
                </div>
              ))}
            </div>
          )}

          {stage === 'result' && (
            <div className="bg-card rounded-xl border border-border shadow-sm overflow-hidden">
              {/* Header */}
              <div className="px-6 py-5 border-b border-border">
                <div className="flex items-center gap-2 mb-1">
                  <Sparkles size={16} className="text-accent" />
                  <h3 className="font-bold text-text-main">AI-Generated Summary</h3>
                </div>
                <div className="text-xs text-text-muted">
                  {mockAISummary.documentName} · {mockAISummary.clientName} · Generated {mockAISummary.generatedOn}
                </div>
              </div>

              {/* Disclaimer */}
              <div className="mx-6 mt-5 bg-amber-50 border border-amber-200 rounded-xl p-4 flex gap-3">
                <AlertTriangle size={16} className="text-amber-600 shrink-0 mt-0.5" />
                <div>
                  <div className="text-xs font-bold text-amber-800 mb-1">AI-Assisted Summary — Verify Before Use</div>
                  <p className="text-xs text-amber-700 leading-relaxed">
                    This summary was generated by AI and may contain errors or omissions.
                    Do not use these figures in any filing without independently verifying them against
                    the original document. Responsibility remains with the reviewing CA.
                  </p>
                </div>
              </div>

              {/* Extracted fields table */}
              <div className="px-6 py-5">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="border-b border-border">
                      <th className="text-left py-2 text-xs font-semibold text-text-muted uppercase tracking-wide">Field</th>
                      <th className="text-left py-2 text-xs font-semibold text-text-muted uppercase tracking-wide">Extracted Value</th>
                      <th className="text-right py-2 text-xs font-semibold text-text-muted uppercase tracking-wide">Confidence</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-border">
                    {mockAISummary.fields.map((field, i) => {
                      const cfg = confidenceConfig[field.confidence];
                      return (
                        <tr key={i} className="hover:bg-surface/50 transition-colors">
                          <td className="py-3 pr-4 text-text-muted text-xs font-medium">{field.label}</td>
                          <td className="py-3 pr-4 font-semibold text-text-main">{field.value}</td>
                          <td className="py-3 text-right">
                            <span className={`inline-flex items-center gap-1.5 text-xs font-medium ${cfg.text}`}>
                              <span className={`w-2 h-2 rounded-full ${cfg.dot} inline-block`} />
                              {cfg.label}
                            </span>
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>

              {/* Actions */}
              <div className="px-6 pb-6 flex gap-3">
                <button
                  onClick={handleVerified}
                  className="flex items-center gap-2 px-5 py-2.5 bg-primary text-white rounded-xl text-sm font-semibold hover:bg-primary/90 transition-colors"
                >
                  <CheckCircle2 size={15} />
                  Mark as Verified
                </button>
                <button
                  onClick={handleRecheck}
                  className="flex items-center gap-2 px-5 py-2.5 border border-border rounded-xl text-sm font-semibold text-text-muted hover:text-text-main hover:border-text-muted transition-colors"
                >
                  <RefreshCw size={14} />
                  Request Recheck
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
