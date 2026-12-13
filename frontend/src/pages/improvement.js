import React, { useState, useEffect } from 'react';
import { Cpu, CheckCircle2, AlertTriangle, Copy, Check, RefreshCw, Loader2 } from 'lucide-react';
import api from '../utils/api';

export default function ResumeImprovementPage() {
  const [loading, setLoading] = useState(true);
  const [copiedIdx, setCopiedIdx] = useState(null);
  const [data, setData] = useState({
    ai_commentary: '',
    missing_keywords: [],
    formatting_warnings: [],
    suggested_rewrites: [],
    ats_compatibility_tips: []
  });

  const loadImprovements = async () => {
    setLoading(true);
    let resId = 1;
    let jobId = 1;
    if (typeof window !== 'undefined') {
      resId = Number(localStorage.getItem('active_resume_id')) || 1;
      jobId = Number(localStorage.getItem('active_job_id')) || 1;
    }

    try {
      const res = await api.post('/resume/improve/analyze', { resume_id: resId, job_id: jobId });
      setData(res.data);
    } catch (err) {
      console.error('Resume improvement API error:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadImprovements();
  }, []);

  const handleCopy = (text, idx) => {
    navigator.clipboard.writeText(text);
    setCopiedIdx(idx);
    setTimeout(() => setCopiedIdx(null), 2000);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="mb-8 flex flex-col md:flex-row justify-between items-start md:items-center border-b border-slate-800 pb-6">
        <div>
          <h1 className="text-3xl font-extrabold text-white">LLM Resume Improvement & Bullet Optimizer</h1>
          <p className="text-slate-400 mt-1">Achievement-oriented before/after rewrites, ATS compatibility warnings, and missing target keywords</p>
        </div>
        <button
          onClick={loadImprovements}
          disabled={loading}
          className="mt-4 md:mt-0 px-4 py-2 rounded-lg bg-indigo-600 hover:bg-indigo-500 text-white font-semibold text-sm transition flex items-center space-x-2 shadow-md"
        >
          {loading ? <Loader2 className="w-4 h-4 animate-spin" /> : <RefreshCw className="w-4 h-4" />}
          <span>Refresh Recommendations</span>
        </button>
      </div>

      {loading ? (
        <div className="flex justify-center py-20 text-slate-400 text-sm items-center space-x-2">
          <Loader2 className="w-6 h-6 animate-spin text-indigo-400" />
          <span>Generating personalized bullet point improvements...</span>
        </div>
      ) : (
        <>
          {data.ai_commentary && (
            <div className="mb-6 p-4 rounded-xl bg-indigo-500/10 border border-indigo-500/20 text-xs text-indigo-200">
              {data.ai_commentary}
            </div>
          )}

          {/* Suggested Bullet Rewrites (Before & After) */}
          <div className="space-y-6 mb-8">
            <h3 className="text-lg font-bold text-white flex items-center space-x-2">
              <Cpu className="w-5 h-5 text-indigo-400" />
              <span>Action-Verb Bullet Point Rewrites (Original vs Suggested)</span>
            </h3>

            {data.suggested_rewrites?.map((item, idx) => (
              <div key={idx} className="p-6 rounded-2xl bg-slate-900 border border-slate-800 space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="p-4 rounded-xl bg-red-500/5 border border-red-500/20">
                    <span className="text-[10px] font-bold uppercase tracking-wider text-red-400">Candidate Original Bullet</span>
                    <p className="text-xs text-slate-300 mt-2 font-mono">{item.original}</p>
                  </div>

                  <div className="p-4 rounded-xl bg-emerald-500/5 border border-emerald-500/20 relative">
                    <div className="flex justify-between items-center mb-1">
                      <span className="text-[10px] font-bold uppercase tracking-wider text-emerald-400">Suggested High-Impact Rewrite</span>
                      <button
                        onClick={() => handleCopy(item.improved, idx)}
                        className="px-2 py-1 rounded bg-slate-800 hover:bg-slate-700 text-slate-300 text-[10px] font-semibold flex items-center space-x-1 border border-slate-700 transition"
                      >
                        {copiedIdx === idx ? <Check className="w-3 h-3 text-emerald-400" /> : <Copy className="w-3 h-3 text-indigo-400" />}
                        <span>{copiedIdx === idx ? 'Copied!' : 'Copy'}</span>
                      </button>
                    </div>
                    <p className="text-xs text-emerald-200 mt-1 font-mono font-semibold">{item.improved}</p>
                  </div>
                </div>

                <p className="text-xs text-indigo-300 bg-indigo-500/10 p-3 rounded-lg border border-indigo-500/20">
                  <strong>Optimization Rationale:</strong> {item.reasoning}
                </p>
              </div>
            ))}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="p-6 rounded-2xl bg-slate-900 border border-slate-800">
              <h3 className="text-base font-bold text-white mb-4 flex items-center space-x-2">
                <AlertTriangle className="w-5 h-5 text-amber-400" />
                <span>ATS Formatting & Structure Advice</span>
              </h3>
              <ul className="space-y-2 text-xs text-slate-300">
                {data.formatting_warnings?.map((warn, i) => (
                  <li key={i} className="flex items-start space-x-2">
                    <span className="text-amber-400 font-bold">•</span>
                    <span>{warn}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="p-6 rounded-2xl bg-slate-900 border border-slate-800">
              <h3 className="text-base font-bold text-white mb-4 flex items-center space-x-2">
                <CheckCircle2 className="w-5 h-5 text-indigo-400" />
                <span>Missing ATS Target Keywords</span>
              </h3>
              <div className="flex flex-wrap gap-2">
                {data.missing_keywords?.map((kw) => (
                  <span key={kw} className="px-3 py-1.5 rounded-lg text-xs font-semibold bg-indigo-500/10 text-indigo-300 border border-indigo-500/20">
                    + {kw}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </>
      )}
    </div>
  );
}
