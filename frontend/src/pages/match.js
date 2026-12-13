import React, { useState, useEffect } from 'react';
import { Award, CheckCircle2, AlertTriangle, RefreshCw, Sliders, RotateCcw, Loader2 } from 'lucide-react';
import {
  ResponsiveContainer, BarChart, Bar, XAxis, YAxis, Tooltip, Cell
} from 'recharts';
import api from '../utils/api';

const FACTOR_COLORS = ['#6366f1', '#a855f7', '#ec4899', '#10b981', '#f59e0b', '#3b82f6'];

export default function JobMatchPage() {
  const [loading, setLoading] = useState(true);
  const [showSliders, setShowSliders] = useState(false);
  const [resumes, setResumes] = useState([]);
  const [jobs, setJobs] = useState([]);
  const [selectedResumeId, setSelectedResumeId] = useState(1);
  const [selectedJobId, setSelectedJobId] = useState(1);

  const [weights, setWeights] = useState({
    skill: 0.30,
    semantic: 0.25,
    experience: 0.15,
    education: 0.10,
    keyword: 0.10,
    project: 0.10
  });

  const [matchData, setMatchData] = useState(null);

  const runMatch = async (rId, jId, w) => {
    setLoading(true);
    try {
      const res = await api.post('/match/analyze', {
        resume_id: Number(rId),
        job_id: Number(jId),
        weights: {
          skill_weight: w.skill,
          semantic_weight: w.semantic,
          experience_weight: w.experience,
          education_weight: w.education,
          keyword_weight: w.keyword,
          project_weight: w.project
        }
      });
      setMatchData(res.data);
    } catch (err) {
      console.error('Match analyze error:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    async function initMatch() {
      try {
        const [resList, jobList] = await Promise.all([api.get('/resumes/'), api.get('/jobs/')]);
        const rArr = resList.data || [];
        const jArr = jobList.data || [];
        setResumes(rArr);
        setJobs(jArr);

        const storedR = typeof window !== 'undefined' ? Number(localStorage.getItem('active_resume_id')) : 0;
        const storedJ = typeof window !== 'undefined' ? Number(localStorage.getItem('active_job_id')) : 0;

        const rId = rArr.some((r) => r.id === storedR) ? storedR : (rArr[0]?.id || 1);
        const jId = jArr.some((j) => j.id === storedJ) ? storedJ : (jArr[0]?.id || 1);

        setSelectedResumeId(rId);
        setSelectedJobId(jId);
        await runMatch(rId, jId, weights);
      } catch (err) {
        setLoading(false);
      }
    }
    initMatch();
  }, []);

  const handleResumeChange = (e) => {
    const rId = Number(e.target.value);
    setSelectedResumeId(rId);
    if (typeof window !== 'undefined') localStorage.setItem('active_resume_id', String(rId));
    runMatch(rId, selectedJobId, weights);
  };

  const handleJobChange = (e) => {
    const jId = Number(e.target.value);
    setSelectedJobId(jId);
    if (typeof window !== 'undefined') localStorage.setItem('active_job_id', String(jId));
    runMatch(selectedResumeId, jId, weights);
  };

  const calculateDynamicScore = (w, s) => {
    if (!s) return '0.0';
    const raw = (
      w.skill * s.skill_score +
      w.semantic * s.semantic_score +
      w.experience * s.experience_score +
      w.education * s.education_score +
      w.keyword * s.keyword_score +
      w.project * s.project_score
    );
    const sumW = w.skill + w.semantic + w.experience + w.education + w.keyword + w.project;
    return sumW > 0 ? (raw / sumW).toFixed(1) : String(s.overall_score);
  };

  const resetWeights = () => {
    setWeights({
      skill: 0.30,
      semantic: 0.25,
      experience: 0.15,
      education: 0.10,
      keyword: 0.10,
      project: 0.10
    });
  };

  const scores = matchData?.scores || {
    overall_score: 0,
    skill_score: 0,
    semantic_score: 0,
    experience_score: 0,
    education_score: 0,
    keyword_score: 0,
    project_score: 0,
    ats_score: 0
  };
  const currentOverallScore = calculateDynamicScore(weights, scores);

  const chartData = [
    { factor: 'Skill', score: scores.skill_score },
    { factor: 'Semantic', score: scores.semantic_score },
    { factor: 'Experience', score: scores.experience_score },
    { factor: 'Education', score: scores.education_score },
    { factor: 'Keyword/ATS', score: scores.keyword_score },
    { factor: 'Projects', score: scores.project_score }
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="mb-8 flex flex-col md:flex-row justify-between items-start md:items-center border-b border-slate-800 pb-6 gap-4">
        <div>
          <h1 className="text-3xl font-extrabold text-white">Hybrid Match Engine & XAI Diagnostics</h1>
          <p className="text-slate-400 mt-1">Deterministic 6-factor mathematical evaluation with Explainable AI score breakdown</p>
        </div>
        <div className="flex flex-wrap gap-3">
          <button
            onClick={() => setShowSliders(!showSliders)}
            className="px-4 py-2 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 font-semibold text-sm transition flex items-center space-x-2 border border-slate-700"
          >
            <Sliders className="w-4 h-4 text-indigo-400" />
            <span>{showSliders ? 'Hide Weight Sliders' : 'Configure Weights'}</span>
          </button>
          <button
            onClick={() => runMatch(selectedResumeId, selectedJobId, weights)}
            disabled={loading}
            className="px-4 py-2 rounded-lg bg-indigo-600 hover:bg-indigo-500 text-white font-semibold text-sm transition flex items-center space-x-2 shadow-md"
          >
            <RefreshCw className={`w-4 h-4 ${loading ? 'animate-spin' : ''}`} />
            <span>Re-Run Match Engine</span>
          </button>
        </div>
      </div>

      {/* Resume & Job Selector Bar */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8 p-4 rounded-2xl bg-slate-900 border border-slate-800">
        <div>
          <label className="block text-xs font-semibold text-slate-400 mb-1">Active Candidate Resume</label>
          <select
            value={selectedResumeId}
            onChange={handleResumeChange}
            className="w-full px-3 py-2 rounded-lg bg-slate-800 border border-slate-700 text-white text-xs font-semibold"
          >
            {resumes.map((r) => (
              <option key={r.id} value={r.id}>
                #{r.id} — {r.filename} ({r.structured_data?.personal_info?.name || 'Candidate'})
              </option>
            ))}
          </select>
        </div>
        <div>
          <label className="block text-xs font-semibold text-slate-400 mb-1">Target Job Description</label>
          <select
            value={selectedJobId}
            onChange={handleJobChange}
            className="w-full px-3 py-2 rounded-lg bg-slate-800 border border-slate-700 text-white text-xs font-semibold"
          >
            {jobs.map((j) => (
              <option key={j.id} value={j.id}>
                #{j.id} — {j.title} ({j.company})
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Weight Adjuster Slider Drawer */}
      {showSliders && (
        <div className="mb-8 p-6 rounded-2xl bg-slate-900 border border-slate-800 space-y-4">
          <div className="flex justify-between items-center pb-2 border-b border-slate-800">
            <h3 className="text-sm font-bold text-white uppercase tracking-wider flex items-center space-x-2">
              <Sliders className="w-4 h-4 text-indigo-400" />
              <span>Configurable 6-Factor Weights</span>
            </h3>
            <button onClick={resetWeights} className="text-xs text-indigo-400 font-semibold hover:underline flex items-center space-x-1">
              <RotateCcw className="w-3 h-3" />
              <span>Reset Default Weights</span>
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 text-xs">
            {[
              { key: 'skill', label: 'Skill Coverage', max: 0.6, color: 'accent-indigo-500' },
              { key: 'semantic', label: 'Semantic Embeddings', max: 0.6, color: 'accent-purple-500' },
              { key: 'experience', label: 'Experience Alignment', max: 0.4, color: 'accent-pink-500' },
              { key: 'education', label: 'Education Match', max: 0.3, color: 'accent-emerald-500' },
              { key: 'keyword', label: 'Keyword & ATS Density', max: 0.3, color: 'accent-amber-500' },
              { key: 'project', label: 'Project Relevance', max: 0.3, color: 'accent-blue-500' }
            ].map((item) => (
              <div key={item.key}>
                <div className="flex justify-between text-slate-300 font-semibold mb-1">
                  <span>{item.label}: {(weights[item.key] * 100).toFixed(0)}%</span>
                </div>
                <input
                  type="range"
                  min="0"
                  max={item.max}
                  step="0.05"
                  value={weights[item.key]}
                  onChange={(e) => setWeights({ ...weights, [item.key]: parseFloat(e.target.value) })}
                  className={`w-full ${item.color} cursor-pointer`}
                />
              </div>
            ))}
          </div>
        </div>
      )}

      {loading && !matchData ? (
        <div className="flex justify-center py-20 text-slate-400 text-sm items-center space-x-2">
          <Loader2 className="w-6 h-6 animate-spin text-indigo-400" />
          <span>Computing hybrid match score...</span>
        </div>
      ) : (
        <>
          {/* Top Gauge & Bar Visualization */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-8">
            <div className="p-8 rounded-2xl bg-gradient-to-b from-slate-900 to-slate-950 border border-slate-800 text-center flex flex-col items-center justify-center">
              <span className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-2">Calculated Overall Score</span>
              <div className="relative w-40 h-40 flex items-center justify-center rounded-full bg-slate-900 border-4 border-indigo-500/40 my-4 shadow-2xl">
                <span className="text-5xl font-black text-white">{currentOverallScore}%</span>
              </div>
              <span className="px-3 py-1 rounded-full bg-emerald-500/10 text-emerald-400 text-xs font-bold border border-emerald-500/20">
                ATS Readiness: {scores.ats_score}%
              </span>
            </div>

            <div className="lg:col-span-2 p-6 rounded-2xl bg-slate-900 border border-slate-800">
              <h3 className="text-sm font-bold text-white uppercase tracking-wider mb-4">6-Factor Score Decomposition</h3>
              <div className="h-64 w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={chartData} margin={{ top: 10, right: 20, left: 0, bottom: 5 }}>
                    <XAxis dataKey="factor" stroke="#94a3b8" fontSize={12} />
                    <YAxis domain={[0, 100]} stroke="#64748b" fontSize={11} />
                    <Tooltip
                      contentStyle={{ backgroundColor: '#0f172a', borderColor: '#334155', borderRadius: '8px', fontSize: '12px' }}
                      formatter={(val) => [`${val}%`, 'Score']}
                    />
                    <Bar dataKey="score" radius={[6, 6, 0, 0]}>
                      {chartData.map((entry, idx) => (
                        <Cell key={entry.factor} fill={FACTOR_COLORS[idx % FACTOR_COLORS.length]} />
                      ))}
                    </Bar>
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>
          </div>

          {/* Matching vs Missing Skills */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8">
            <div className="p-6 rounded-2xl bg-slate-900 border border-slate-800">
              <h3 className="text-sm font-bold text-white uppercase tracking-wider mb-3">
                Matching Skills ({matchData?.matching_skills?.length || 0})
              </h3>
              <div className="flex flex-wrap gap-2">
                {(matchData?.matching_skills || []).map((s) => (
                  <span key={s} className="px-3 py-1 rounded-lg text-xs font-semibold bg-emerald-500/10 text-emerald-300 border border-emerald-500/20">
                    ✓ {s}
                  </span>
                ))}
              </div>
            </div>

            <div className="p-6 rounded-2xl bg-slate-900 border border-slate-800">
              <h3 className="text-sm font-bold text-white uppercase tracking-wider mb-3">
                Missing Skills ({matchData?.missing_skills?.length || 0})
              </h3>
              <div className="flex flex-wrap gap-2">
                {(matchData?.missing_skills || []).length === 0 ? (
                  <span className="text-xs text-emerald-400">No missing target skills!</span>
                ) : (
                  (matchData?.missing_skills || []).map((s) => (
                    <span key={s} className="px-3 py-1 rounded-lg text-xs font-semibold bg-amber-500/10 text-amber-300 border border-amber-500/20">
                      + {s}
                    </span>
                  ))
                )}
              </div>
            </div>
          </div>

          {/* XAI Rationale Breakdown */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8">
            <div className="p-6 rounded-2xl bg-slate-900 border border-slate-800">
              <h3 className="text-lg font-bold text-white mb-4 flex items-center space-x-2">
                <CheckCircle2 className="w-5 h-5 text-emerald-400" />
                <span>Strong Matching Aspects</span>
              </h3>
              <ul className="space-y-3 text-xs text-slate-300">
                {(matchData?.explanation?.strong_points || []).map((pt, i) => (
                  <li key={i} className="p-3 rounded-xl bg-slate-800/60 border border-slate-700/50 flex items-start space-x-2">
                    <span className="text-emerald-400 font-bold">✓</span>
                    <span>{pt}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="p-6 rounded-2xl bg-slate-900 border border-slate-800">
              <h3 className="text-lg font-bold text-white mb-4 flex items-center space-x-2">
                <AlertTriangle className="w-5 h-5 text-amber-400" />
                <span>Weak Aspects & Improvement Focus</span>
              </h3>
              <ul className="space-y-3 text-xs text-slate-300">
                {(matchData?.explanation?.weak_points || []).map((pt, i) => (
                  <li key={i} className="p-3 rounded-xl bg-slate-800/60 border border-slate-700/50 flex items-start space-x-2">
                    <span className="text-amber-400 font-bold">!</span>
                    <span>{pt}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Transparent Scoring Formula Breakdown */}
          {matchData?.explanation?.scoring_breakdown && (
            <div className="p-6 rounded-2xl bg-slate-900 border border-slate-800">
              <h3 className="text-sm font-bold text-white uppercase tracking-wider mb-4">
                Transparent 6-Factor Formula Breakdown
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
                {Object.entries(matchData.explanation.scoring_breakdown).map(([factor, desc]) => (
                  <div key={factor} className="p-3 rounded-xl bg-slate-800/50 border border-slate-700/50">
                    <span className="font-bold text-indigo-300 uppercase">{factor.replace('_', ' ')}:</span>{' '}
                    <span className="text-slate-300">{desc}</span>
                  </div>
                ))}
              </div>
            </div>
          )}
        </>
      )}
    </div>
  );
}
