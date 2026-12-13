import React, { useState, useEffect } from 'react';
import { useRouter } from 'next/router';
import { Cpu, CheckCircle2, AlertCircle, ArrowRight, Loader2 } from 'lucide-react';
import api from '../utils/api';

export default function JobAnalyzer() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [statusMsg, setStatusMsg] = useState('');
  const [title, setTitle] = useState('Data Analyst / Business Intelligence Analyst');
  const [company, setCompany] = useState('InsightFlow Analytics');
  const [jobText, setJobText] = useState(
    'We are looking for a detail-oriented Data Analyst to transform raw business data into actionable insights and executive dashboards.\n' +
    'Required Skills:\n' +
    '- 1+ years of experience with SQL (joins, CTEs, window functions), Microsoft Excel (Pivot Tables, Power Query), and Data Visualization.\n' +
    '- Proficiency in Power BI (DAX) or Tableau for building KPI dashboards.\n' +
    '- Strong Python (Pandas, NumPy, Matplotlib, Seaborn) skills for Data Cleaning, Exploratory Data Analysis (EDA), and Statistics.\n' +
    '- Experience with A/B Testing, Hypothesis Testing, and ETL workflows.\n' +
    'Preferred Skills:\n' +
    '- Familiarity with Google BigQuery, Snowflake, dbt, Looker, or Google Analytics (GA4).'
  );
  const [parsedJob, setParsedJob] = useState(null);

  useEffect(() => {
    async function loadInitialJob() {
      try {
        const res = await api.get('/jobs/');
        const jobs = res.data || [];
        if (jobs.length > 0) {
          const activeId = typeof window !== 'undefined' ? Number(localStorage.getItem('active_job_id')) : 0;
          const job = jobs.find((j) => j.id === activeId) || jobs[0];
          setParsedJob(job.structured_data || job);
          setTitle(job.title);
          setCompany(job.company || 'Target Company');
          setJobText(job.description_text);
        }
      } catch (err) {
        console.error('Failed to load initial job:', err);
      }
    }
    loadInitialJob();
  }, []);

  const handleAnalyze = async () => {
    setLoading(true);
    setStatusMsg('');
    try {
      const res = await api.post('/jobs/analyze', {
        title,
        company,
        description_text: jobText
      });
      const dataToSave = res.data.structured_data || res.data;
      setParsedJob(dataToSave);
      if (typeof window !== 'undefined') {
        localStorage.setItem('active_job', JSON.stringify(dataToSave));
        localStorage.setItem('active_job_id', String(res.data.id));
      }
      setStatusMsg('Job description analyzed and indexed into RAG vector store.');
    } catch (err) {
      setStatusMsg(err.response?.data?.detail || 'Failed to analyze job description.');
    } finally {
      setLoading(false);
    }
  };

  const handleSampleJob = async (sampleId) => {
    setLoading(true);
    setStatusMsg('');
    try {
      const res = await api.post(`/jobs/sample/${sampleId}`);
      const dataToSave = res.data.structured_data || res.data;
      setParsedJob(dataToSave);
      setTitle(res.data.title);
      setCompany(res.data.company || 'Target Company');
      setJobText(res.data.description_text);
      if (typeof window !== 'undefined') {
        localStorage.setItem('active_job', JSON.stringify(dataToSave));
        localStorage.setItem('active_job_id', String(res.data.id));
      }
      setStatusMsg(`Loaded sample role: ${res.data.title}`);
    } catch (err) {
      setStatusMsg('Failed to load sample job posting.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="mb-8">
        <h1 className="text-3xl font-extrabold text-white">Job Description Parser & Requirement Analyzer</h1>
        <p className="text-slate-400 mt-1">
          Extract required vs preferred skills, years of experience, degree criteria, and responsibilities
        </p>
      </div>

      {statusMsg && (
        <div className="mb-6 p-3.5 rounded-xl bg-emerald-500/10 border border-emerald-500/20 text-emerald-300 text-xs font-semibold flex items-center space-x-2">
          <CheckCircle2 className="w-4 h-4 text-emerald-400" />
          <span>{statusMsg}</span>
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Left Form */}
        <div className="space-y-6">
          <div className="p-6 rounded-2xl bg-slate-900 border border-slate-800">
            <h3 className="text-lg font-bold text-white mb-4">Paste Target Job Description</h3>
            <div className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-slate-400 mb-1">Target Job Title</label>
                  <input
                    type="text"
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-lg bg-slate-800 border border-slate-700 text-white text-sm focus:outline-none focus:border-indigo-500"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-400 mb-1">Company</label>
                  <input
                    type="text"
                    value={company}
                    onChange={(e) => setCompany(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-lg bg-slate-800 border border-slate-700 text-white text-sm focus:outline-none focus:border-indigo-500"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-400 mb-1">Job Description Text</label>
                <textarea
                  rows={9}
                  value={jobText}
                  onChange={(e) => setJobText(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-lg bg-slate-800 border border-slate-700 text-white font-mono text-xs focus:outline-none focus:border-indigo-500"
                />
              </div>

              <button
                onClick={handleAnalyze}
                disabled={loading}
                className="w-full py-3 rounded-lg bg-indigo-600 hover:bg-indigo-500 text-white font-semibold text-sm transition shadow-md flex items-center justify-center space-x-2"
              >
                {loading ? <Loader2 className="w-4 h-4 animate-spin" /> : <Cpu className="w-4 h-4" />}
                <span>Analyze Job Requirements</span>
              </button>
            </div>
          </div>

          <div className="p-6 rounded-2xl bg-slate-900 border border-slate-800">
            <h3 className="text-sm font-bold text-white mb-3">Quick Load Benchmark Roles:</h3>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
              <button onClick={() => handleSampleJob(1)} className="p-2.5 rounded-lg bg-indigo-500/15 hover:bg-indigo-500/25 border border-indigo-500/30 text-xs font-semibold text-indigo-300 text-center">
                1. Data / BI Analyst
              </button>
              <button onClick={() => handleSampleJob(5)} className="p-2.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-xs font-semibold text-cyan-300 text-center">
                2. Product Data Analyst
              </button>
              <button onClick={() => handleSampleJob(4)} className="p-2.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-xs font-semibold text-emerald-400 text-center">
                3. Data & Analytics Eng
              </button>
              <button onClick={() => handleSampleJob(2)} className="p-2.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-xs font-semibold text-purple-400 text-center">
                4. Senior AI/ML Eng
              </button>
              <button onClick={() => handleSampleJob(3)} className="p-2.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-xs font-semibold text-pink-400 text-center">
                5. Full-Stack SaaS
              </button>
            </div>
          </div>
        </div>

        {/* Right Parsed Job Output */}
        <div className="p-6 rounded-2xl bg-slate-900 border border-slate-800 space-y-6">
          {parsedJob ? (
            <>
              <div className="pb-4 border-b border-slate-800 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
                <div>
                  <h3 className="text-xl font-extrabold text-white">{parsedJob.title}</h3>
                  <p className="text-xs text-indigo-400 mt-1 font-semibold">
                    {parsedJob.company || company} • Min {parsedJob.experience_years} Years Experience • {parsedJob.degree_requirements}
                  </p>
                </div>
                <button
                  onClick={() => router.push('/match')}
                  className="px-3.5 py-2 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-semibold flex items-center space-x-1.5 shrink-0"
                >
                  <span>Match Resume</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>

              <div>
                <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-2.5 flex items-center space-x-1.5">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                  <span>Required Core Skills ({parsedJob.required_skills?.length || 0})</span>
                </h4>
                <div className="flex flex-wrap gap-2">
                  {parsedJob.required_skills?.map((s) => (
                    <span key={s} className="px-3 py-1.5 rounded-lg text-xs font-semibold bg-emerald-500/10 text-emerald-300 border border-emerald-500/20">
                      {s}
                    </span>
                  ))}
                </div>
              </div>

              <div>
                <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-2.5 flex items-center space-x-1.5">
                  <AlertCircle className="w-4 h-4 text-purple-400" />
                  <span>Preferred / Bonus Skills ({parsedJob.preferred_skills?.length || 0})</span>
                </h4>
                <div className="flex flex-wrap gap-2">
                  {parsedJob.preferred_skills?.map((s) => (
                    <span key={s} className="px-3 py-1.5 rounded-lg text-xs font-semibold bg-purple-500/10 text-purple-300 border border-purple-500/20">
                      {s}
                    </span>
                  ))}
                </div>
              </div>

              <div>
                <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">Key Role Responsibilities</h4>
                <ul className="space-y-2 text-xs text-slate-300">
                  {parsedJob.responsibilities?.map((r, i) => (
                    <li key={i} className="flex items-start space-x-2">
                      <span className="text-indigo-400 font-bold">•</span>
                      <span>{r}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </>
          ) : (
            <div className="py-20 text-center text-xs text-slate-400">
              Select a role or paste a job description to extract requirements.
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
