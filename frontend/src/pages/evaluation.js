import React, { useState, useEffect } from 'react';
import { BarChart2, Cpu, Database, Activity, RefreshCw, Loader2 } from 'lucide-react';
import api from '../utils/api';

export default function EvaluationDashboard() {
  const [loading, setLoading] = useState(true);
  const [metrics, setMetrics] = useState(null);

  const fetchMetrics = async () => {
    setLoading(true);
    try {
      const res = await api.get('/evaluation/');
      setMetrics(res.data);
    } catch (err) {
      console.error('Failed to fetch evaluation metrics:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchMetrics();
  }, []);

  const ml = metrics?.ml_metrics || {};
  const rag = metrics?.rag_metrics || {};
  const sys = metrics?.telemetry || {};

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="mb-8 border-b border-slate-800 pb-6 flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h1 className="text-3xl font-extrabold text-white flex items-center space-x-2">
            <BarChart2 className="w-8 h-8 text-indigo-400" />
            <span>Developer Evaluation & System Telemetry</span>
          </h1>
          <p className="text-slate-400 mt-1">Empirical ML model benchmarks, live RAG evaluation metrics, and database telemetry</p>
        </div>
        <div className="flex items-center space-x-3">
          <div className="flex items-center space-x-2 px-3 py-1.5 rounded-lg bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-xs font-semibold">
            <Activity className="w-4 h-4" />
            <span>Live Telemetry Active</span>
          </div>
          <button
            onClick={fetchMetrics}
            disabled={loading}
            className="px-3.5 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-semibold border border-slate-700 flex items-center space-x-1.5"
          >
            <RefreshCw className={`w-3.5 h-3.5 ${loading ? 'animate-spin' : ''}`} />
            <span>Re-Evaluate</span>
          </button>
        </div>
      </div>

      {loading && !metrics ? (
        <div className="flex justify-center py-20 text-slate-400 text-sm items-center space-x-2">
          <Loader2 className="w-6 h-6 animate-spin text-indigo-400" />
          <span>Running live RAG & ML evaluation pipeline...</span>
        </div>
      ) : (
        <>
          <div className="mb-8">
            <h3 className="text-lg font-bold text-white mb-4 flex items-center space-x-2">
              <Cpu className="w-5 h-5 text-indigo-400" />
              <span>scikit-learn Classifier Benchmark ({ml.model_name || 'RandomForestClassifier'} • {ml.total_samples || 240} Test Samples)</span>
            </h3>

            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4">
              <div className="p-4 rounded-xl bg-slate-900 border border-slate-800 text-center">
                <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Accuracy</span>
                <div className="text-2xl font-black text-white mt-1">{((ml.accuracy || 0) * 100).toFixed(2)}%</div>
              </div>
              <div className="p-4 rounded-xl bg-slate-900 border border-slate-800 text-center">
                <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Precision</span>
                <div className="text-2xl font-black text-indigo-400 mt-1">{((ml.precision || 0) * 100).toFixed(2)}%</div>
              </div>
              <div className="p-4 rounded-xl bg-slate-900 border border-slate-800 text-center">
                <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Recall</span>
                <div className="text-2xl font-black text-purple-400 mt-1">{((ml.recall || 0) * 100).toFixed(2)}%</div>
              </div>
              <div className="p-4 rounded-xl bg-slate-900 border border-slate-800 text-center">
                <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">F1-Score</span>
                <div className="text-2xl font-black text-emerald-400 mt-1">{((ml.f1_score || 0) * 100).toFixed(2)}%</div>
              </div>
              <div className="p-4 rounded-xl bg-slate-900 border border-slate-800 text-center col-span-2 sm:col-span-1">
                <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">ROC-AUC</span>
                <div className="text-2xl font-black text-pink-400 mt-1">{((ml.roc_auc || 0) * 100).toFixed(2)}%</div>
              </div>
            </div>
          </div>

          <div className="mb-8">
            <h3 className="text-lg font-bold text-white mb-4 flex items-center space-x-2">
              <Database className="w-5 h-5 text-purple-400" />
              <span>Measured RAG Retrieval & Groundedness Benchmarks</span>
            </h3>

            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
              <div className="p-5 rounded-xl bg-slate-900 border border-slate-800">
                <span className="text-xs font-semibold text-slate-400">Retrieval Precision</span>
                <div className="text-2xl font-bold text-white mt-1">{((rag.retrieval_precision || 0) * 100).toFixed(1)}%</div>
                <p className="text-[10px] text-slate-500 mt-1">Measured keyword hits in top-k retrieved chunks</p>
              </div>
              <div className="p-5 rounded-xl bg-slate-900 border border-slate-800">
                <span className="text-xs font-semibold text-slate-400">Answer Groundedness</span>
                <div className="text-2xl font-bold text-emerald-400 mt-1">{((rag.answer_groundedness || 0) * 100).toFixed(1)}%</div>
                <p className="text-[10px] text-slate-500 mt-1">Measured adherence to retrieved knowledge</p>
              </div>
              <div className="p-5 rounded-xl bg-slate-900 border border-slate-800">
                <span className="text-xs font-semibold text-slate-400">Ungrounded / Gap Rate</span>
                <div className="text-2xl font-bold text-amber-400 mt-1">{((rag.hallucination_rate || 0) * 100).toFixed(1)}%</div>
                <p className="text-[10px] text-slate-500 mt-1">1.0 - Groundedness across benchmark queries</p>
              </div>
              <div className="p-5 rounded-xl bg-slate-900 border border-slate-800">
                <span className="text-xs font-semibold text-slate-400">Retrieval Latency</span>
                <div className="text-2xl font-bold text-indigo-400 mt-1">{rag.avg_latency_seconds ?? 0} sec</div>
                <p className="text-[10px] text-slate-500 mt-1">Measured end-to-end RAG query time</p>
              </div>
            </div>
          </div>

          <div className="p-6 rounded-2xl bg-slate-900 border border-slate-800">
            <h3 className="text-sm font-bold text-white uppercase tracking-wider mb-4">Live API Telemetry & Database Counts</h3>
            <div className="grid grid-cols-2 md:grid-cols-5 gap-4 text-xs">
              <div><span className="text-slate-400">Active Resumes:</span> <span className="text-white font-semibold">{sys.active_resumes_count ?? 0}</span></div>
              <div><span className="text-slate-400">Active Jobs:</span> <span className="text-white font-semibold">{sys.active_jobs_count ?? 0}</span></div>
              <div><span className="text-slate-400">Evaluated Matches:</span> <span className="text-indigo-400 font-semibold">{sys.total_matches_evaluated ?? 0}</span></div>
              <div><span className="text-slate-400">Parsing Success Rate:</span> <span className="text-emerald-400 font-semibold">{sys.parsing_success_rate ?? 0}%</span></div>
              <div><span className="text-slate-400">LLM Provider:</span> <span className="text-purple-400 font-semibold uppercase">{sys.llm_provider_active || 'local'}</span></div>
            </div>
          </div>
        </>
      )}
    </div>
  );
}
