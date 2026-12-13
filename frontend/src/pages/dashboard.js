import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/router';
import {
  BarChart2, Briefcase, Cpu, CheckCircle2, AlertTriangle,
  ArrowRight, Award, Zap, Database, Loader2
} from 'lucide-react';
import {
  ResponsiveContainer, BarChart, Bar, XAxis, YAxis, Tooltip, Cell
} from 'recharts';
import api from '../utils/api';

const CATEGORY_COLORS = {
  'Data Analytics & BI': '#6366f1',
  'Data Engineering': '#a855f7',
  'Databases': '#06b6d4',
  'Languages': '#10b981',
  'AI/ML': '#ec4899',
  'Frameworks': '#f59e0b',
  'Cloud/DevOps': '#3b82f6',
  'Software Engineering': '#14b8a6',
  'Soft Skills': '#64748b'
};

export default function Dashboard() {
  const router = useRouter();
  const [loading, setLoading] = useState(true);
  const [resumesList, setResumesList] = useState([]);
  const [activeResume, setActiveResume] = useState(null);
  const [matchResult, setMatchResult] = useState(null);
  const [recommendations, setRecommendations] = useState([]);
  const [categoryStats, setCategoryStats] = useState([]);

  const loadForResume = async (selectedResume, jobId) => {
    setActiveResume(selectedResume);
    if (typeof window !== 'undefined' && selectedResume) {
      localStorage.setItem('active_resume', JSON.stringify(selectedResume));
      localStorage.setItem('active_resume_id', String(selectedResume.id));
    }
    const [matchRes, recRes] = await Promise.all([
      api.post('/match/analyze', { resume_id: selectedResume.id, job_id: jobId }),
      api.get(`/match/recommendations/${selectedResume.id}`)
    ]);
    setMatchResult(matchRes.data);
    setRecommendations(recRes.data || []);

    const catMap = selectedResume?.structured_data?.categorized_skills || {};
    const chartRows = Object.entries(catMap).map(([category, skills]) => ({
      category: category.replace('Data Analytics & BI', 'Data Analytics').replace('Software Engineering', 'Software Eng'),
      fullCategory: category,
      count: skills.length,
      skills
    }));
    setCategoryStats(chartRows);
  };

  useEffect(() => {
    async function loadDashboard() {
      setLoading(true);
      try {
        let resumeId = typeof window !== 'undefined' ? Number(localStorage.getItem('active_resume_id')) : 0;
        let jobId = typeof window !== 'undefined' ? Number(localStorage.getItem('active_job_id')) : 0;

        const resumesRes = await api.get('/resumes/');
        const resumes = resumesRes.data || [];
        setResumesList(resumes);
        let selectedResume = resumes.find((r) => r.id === resumeId) || resumes[0];

        if (!selectedResume) {
          const sampleRes = await api.post('/resumes/sample/1');
          selectedResume = sampleRes.data;
          setResumesList([selectedResume]);
        }

        if (!jobId) {
          const jobsRes = await api.get('/jobs/');
          if (jobsRes.data && jobsRes.data.length > 0) {
            jobId = jobsRes.data[0].id;
            if (typeof window !== 'undefined') {
              localStorage.setItem('active_job', JSON.stringify(jobsRes.data[0].structured_data || jobsRes.data[0]));
              localStorage.setItem('active_job_id', String(jobId));
            }
          } else {
            jobId = 1;
          }
        }

        await loadForResume(selectedResume, jobId);
      } catch (err) {
        console.error('Dashboard load error:', err);
      } finally {
        setLoading(false);
      }
    }

    loadDashboard();
  }, []);

  const handleResumeSwitch = async (e) => {
    const newId = Number(e.target.value);
    const found = resumesList.find((r) => r.id === newId);
    if (!found) return;
    setLoading(true);
    try {
      const jobId = typeof window !== 'undefined' ? (Number(localStorage.getItem('active_job_id')) || 1) : 1;
      await loadForResume(found, jobId);
    } finally {
      setLoading(false);
    }
  };

  const handleSelectJob = (rec) => {
    if (typeof window !== 'undefined') {
      localStorage.setItem('active_job_id', String(rec.job_id));
    }
    router.push('/match');
  };

  const scores = matchResult?.scores || {};
  const matchingSkills = matchResult?.matching_skills || [];
  const missingSkills = matchResult?.missing_skills || [];
  const totalJobSkills = matchingSkills.length + missingSkills.length;
  const skillCoverage = totalJobSkills > 0 ? Math.round((matchingSkills.length / totalJobSkills) * 100) : 0;
  const candidateName = activeResume?.structured_data?.personal_info?.name || 'Candidate';
  const allSkills = activeResume?.structured_data?.skills || [];
  const categorizedSkills = activeResume?.structured_data?.categorized_skills || {};

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Header */}
      <div className="flex flex-col md:flex-row items-start md:items-center justify-between mb-8 pb-6 border-b border-slate-800">
        <div>
          <div className="flex items-center space-x-2 mb-1">
            <span className="px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-indigo-500/15 text-indigo-300 border border-indigo-500/30">
              Active Profile: {candidateName} ({activeResume?.filename || 'Loading...'})
            </span>
          </div>
          <h1 className="text-3xl font-extrabold text-white">Career Intelligence Dashboard</h1>
          <p className="text-slate-400 mt-1">
            Live Data Analyst & AI/ML skill analytics, ATS readiness, and deterministic job match scoring
          </p>
        </div>
        <div className="mt-4 md:mt-0 flex flex-wrap items-center gap-3">
          {resumesList.length > 0 && (
            <select
              value={activeResume?.id || ''}
              onChange={handleResumeSwitch}
              className="px-3 py-2 rounded-lg bg-slate-900 border border-slate-700 text-xs font-semibold text-slate-200"
            >
              {resumesList.map((r) => (
                <option key={r.id} value={r.id}>
                  #{r.id} {r.filename}
                </option>
              ))}
            </select>
          )}
          <Link href="/resume" className="px-4 py-2 rounded-lg bg-slate-800 hover:bg-slate-700 text-white font-medium text-sm transition flex items-center space-x-1.5 border border-slate-700">
            <Briefcase className="w-4 h-4 text-indigo-400" />
            <span>Upload My Resume</span>
          </Link>
          <Link href="/match" className="px-4 py-2 rounded-lg bg-indigo-600 hover:bg-indigo-500 text-white font-semibold text-sm transition flex items-center space-x-1.5 shadow-md">
            <Award className="w-4 h-4" />
            <span>Open Match Engine</span>
          </Link>
        </div>
      </div>

      {loading ? (
        <div className="flex flex-col items-center justify-center py-24 space-y-3 text-slate-400 text-sm">
          <Loader2 className="w-8 h-8 text-indigo-400 animate-spin" />
          <span>Running deterministic hybrid matching & skill analytics...</span>
        </div>
      ) : (
        <>
          {/* Top 4 Stat Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            <div className="p-6 rounded-2xl bg-slate-900 border border-slate-800 shadow-sm">
              <div className="flex justify-between items-center">
                <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Overall Match Score</span>
                <Zap className="w-5 h-5 text-indigo-400" />
              </div>
              <div className="mt-3 flex items-baseline space-x-2">
                <span className="text-4xl font-extrabold text-white">{scores.overall_score ?? 0}%</span>
                <span className="text-xs text-emerald-400 font-semibold">Hybrid XAI</span>
              </div>
              <div className="mt-3 w-full bg-slate-800 h-2 rounded-full overflow-hidden">
                <div className="bg-gradient-to-r from-indigo-500 to-purple-500 h-full rounded-full" style={{ width: `${scores.overall_score ?? 0}%` }} />
              </div>
            </div>

            <div className="p-6 rounded-2xl bg-slate-900 border border-slate-800 shadow-sm">
              <div className="flex justify-between items-center">
                <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider">ATS Readiness</span>
                <CheckCircle2 className="w-5 h-5 text-emerald-400" />
              </div>
              <div className="mt-3 flex items-baseline space-x-2">
                <span className="text-4xl font-extrabold text-white">{scores.ats_score ?? 0}%</span>
                <span className="text-xs text-emerald-400 font-semibold">
                  {(scores.ats_score ?? 0) >= 75 ? 'High ATS Pass' : 'Needs Keywords'}
                </span>
              </div>
              <div className="mt-3 w-full bg-slate-800 h-2 rounded-full overflow-hidden">
                <div className="bg-emerald-500 h-full rounded-full" style={{ width: `${scores.ats_score ?? 0}%` }} />
              </div>
            </div>

            <div className="p-6 rounded-2xl bg-slate-900 border border-slate-800 shadow-sm">
              <div className="flex justify-between items-center">
                <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Semantic Similarity</span>
                <Award className="w-5 h-5 text-pink-400" />
              </div>
              <div className="mt-3 flex items-baseline space-x-2">
                <span className="text-4xl font-extrabold text-white">{scores.semantic_score ?? 0}%</span>
                <span className="text-xs text-indigo-400 font-semibold">Cosine Vector</span>
              </div>
              <div className="mt-3 w-full bg-slate-800 h-2 rounded-full overflow-hidden">
                <div className="bg-gradient-to-r from-purple-500 to-pink-500 h-full rounded-full" style={{ width: `${scores.semantic_score ?? 0}%` }} />
              </div>
            </div>

            <div className="p-6 rounded-2xl bg-slate-900 border border-slate-800 shadow-sm">
              <div className="flex justify-between items-center">
                <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Skill Coverage</span>
                <Cpu className="w-5 h-5 text-purple-400" />
              </div>
              <div className="mt-3 flex items-baseline space-x-2">
                <span className="text-4xl font-extrabold text-white">{skillCoverage}%</span>
                <span className="text-xs text-amber-400 font-semibold">{missingSkills.length} Missing</span>
              </div>
              <div className="mt-3 w-full bg-slate-800 h-2 rounded-full overflow-hidden">
                <div className="bg-purple-500 h-full rounded-full" style={{ width: `${skillCoverage}%` }} />
              </div>
            </div>
          </div>

          {/* Skill Category Chart + Categorized Data Analyst Skills Showcase */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-8">
            <div className="lg:col-span-2 p-6 rounded-2xl bg-slate-900 border border-slate-800">
              <div className="flex items-center justify-between mb-4">
                <div>
                  <h3 className="text-lg font-bold text-white flex items-center space-x-2">
                    <Database className="w-5 h-5 text-indigo-400" />
                    <span>Candidate Skill Profile by Domain ({allSkills.length} Canonical Skills)</span>
                  </h3>
                  <p className="text-xs text-slate-400 mt-0.5">
                    Extracted & normalized from {activeResume?.filename} via canonical taxonomy
                  </p>
                </div>
                <Link href="/resume" className="text-xs text-indigo-400 font-semibold hover:underline">
                  Inspect Full Resume →
                </Link>
              </div>

              <div className="space-y-4">
                {Object.entries(categorizedSkills).map(([category, skills]) => (
                  <div key={category} className="p-3.5 rounded-xl bg-slate-800/40 border border-slate-800">
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-xs font-bold text-slate-200 uppercase tracking-wider">{category}</span>
                      <span className="text-[11px] font-mono text-indigo-300">{skills.length} skills</span>
                    </div>
                    <div className="flex flex-wrap gap-1.5">
                      {skills.map((skill) => (
                        <span
                          key={skill}
                          className="px-2.5 py-1 rounded-md text-xs font-medium bg-indigo-500/10 text-indigo-200 border border-indigo-500/20"
                        >
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Category Bar Chart */}
            <div className="p-6 rounded-2xl bg-slate-900 border border-slate-800 flex flex-col justify-between">
              <div>
                <h3 className="text-lg font-bold text-white mb-1 flex items-center space-x-2">
                  <BarChart2 className="w-5 h-5 text-purple-400" />
                  <span>Skill Distribution</span>
                </h3>
                <p className="text-xs text-slate-400 mb-4">Verified capabilities across technical categories</p>
              </div>

              <div className="h-64 w-full">
                {categoryStats.length > 0 ? (
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={categoryStats} layout="vertical" margin={{ top: 5, right: 16, left: 10, bottom: 5 }}>
                      <XAxis type="number" stroke="#64748b" fontSize={11} allowDecimals={false} />
                      <YAxis type="category" dataKey="category" stroke="#cbd5e1" fontSize={11} width={105} />
                      <Tooltip
                        contentStyle={{ backgroundColor: '#0f172a', borderColor: '#334155', borderRadius: '8px', fontSize: '12px' }}
                        formatter={(value) => [`${value} skills`, 'Count']}
                      />
                      <Bar dataKey="count" radius={[0, 6, 6, 0]}>
                        {categoryStats.map((entry) => (
                          <Cell key={entry.fullCategory} fill={CATEGORY_COLORS[entry.fullCategory] || '#6366f1'} />
                        ))}
                      </Bar>
                    </BarChart>
                  </ResponsiveContainer>
                ) : (
                  <div className="h-full flex items-center justify-center text-xs text-slate-500">
                    No categorized skills available yet.
                  </div>
                )}
              </div>

              <div className="pt-4 border-t border-slate-800 mt-4">
                <Link href="/skills" className="text-xs text-indigo-400 font-semibold hover:underline flex items-center justify-between">
                  <span>View Skill Gap Priority Matrix</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>
          </div>

          {/* Matching vs Missing + Recommended Jobs */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2 space-y-6">
              <div className="p-6 rounded-2xl bg-slate-900 border border-slate-800">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-lg font-bold text-white flex items-center space-x-2">
                    <CheckCircle2 className="w-5 h-5 text-emerald-400" />
                    <span>Matched Target Role Skills ({matchingSkills.length})</span>
                  </h3>
                  <Link href="/match" className="text-xs text-indigo-400 font-semibold hover:underline">Full XAI Breakdown →</Link>
                </div>
                <div className="flex flex-wrap gap-2">
                  {matchingSkills.map((skill) => (
                    <span key={skill} className="px-3 py-1.5 rounded-lg text-xs font-semibold bg-emerald-500/10 text-emerald-300 border border-emerald-500/20">
                      ✓ {skill}
                    </span>
                  ))}
                </div>
              </div>

              <div className="p-6 rounded-2xl bg-slate-900 border border-slate-800">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-lg font-bold text-white flex items-center space-x-2">
                    <AlertTriangle className="w-5 h-5 text-amber-400" />
                    <span>Missing Target Skills ({missingSkills.length})</span>
                  </h3>
                  <Link href="/skills" className="text-xs text-amber-400 font-semibold hover:underline">Learning Roadmap →</Link>
                </div>
                {missingSkills.length === 0 ? (
                  <p className="text-xs text-emerald-400">All required & preferred skills matched for the active target role.</p>
                ) : (
                  <div className="flex flex-wrap gap-2">
                    {missingSkills.map((skill) => (
                      <span key={skill} className="px-3 py-1.5 rounded-lg text-xs font-semibold bg-amber-500/10 text-amber-300 border border-amber-500/20">
                        + {skill}
                      </span>
                    ))}
                  </div>
                )}
              </div>
            </div>

            {/* Recommended Jobs */}
            <div className="p-6 rounded-2xl bg-slate-900 border border-slate-800">
              <h3 className="text-lg font-bold text-white mb-1">Recommended Jobs</h3>
              <p className="text-xs text-slate-400 mb-4">Ranked by live hybrid match against your active resume</p>
              <div className="space-y-3">
                {recommendations.slice(0, 4).map((rec) => (
                  <button
                    key={rec.job_id}
                    onClick={() => handleSelectJob(rec)}
                    className="w-full text-left p-3.5 rounded-xl bg-slate-800/60 hover:bg-slate-800 transition border border-slate-700/50"
                  >
                    <div className="flex items-center justify-between">
                      <span className="text-sm font-bold text-white">{rec.title}</span>
                      <span className="px-2 py-0.5 rounded text-xs font-bold bg-indigo-500/20 text-indigo-300">
                        {rec.overall_score}%
                      </span>
                    </div>
                    <p className="text-xs text-slate-400 mt-0.5">{rec.company}</p>
                    <p className="text-[11px] text-emerald-400 mt-1.5 truncate">
                      Matched: {rec.matching_skills.join(', ')}
                    </p>
                  </button>
                ))}
              </div>
            </div>
          </div>
        </>
      )}
    </div>
  );
}
