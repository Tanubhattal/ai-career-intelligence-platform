import React, { useState, useEffect } from 'react';
import { BookOpen, Layers, CheckCircle2, Loader2 } from 'lucide-react';
import api from '../utils/api';

export default function SkillGapDashboard() {
  const [loading, setLoading] = useState(true);
  const [data, setData] = useState({
    possessed_skills: [],
    required_skills: [],
    missing_skills: [],
    critical_missing: [],
    high_priority_missing: [],
    medium_priority_missing: [],
    low_priority_missing: [],
    skill_priorities: []
  });

  useEffect(() => {
    async function loadSkillGaps() {
      setLoading(true);
      try {
        const resId = typeof window !== 'undefined' ? (localStorage.getItem('active_resume_id') || 1) : 1;
        const jobId = typeof window !== 'undefined' ? (localStorage.getItem('active_job_id') || 1) : 1;
        const response = await api.get(`/skills/gaps/${resId}/${jobId}`);
        setData(response.data);
      } catch (err) {
        console.error('Skill gaps fetch failed:', err);
      } finally {
        setLoading(false);
      }
    }
    loadSkillGaps();
  }, []);

  const badgeClass = (priority) => {
    if (priority === 'Critical') return 'bg-red-500/15 text-red-300 border-red-500/30';
    if (priority === 'High') return 'bg-amber-500/15 text-amber-300 border-amber-500/30';
    return 'bg-indigo-500/15 text-indigo-300 border-indigo-500/30';
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="mb-8">
        <h1 className="text-3xl font-extrabold text-white">Skill Gap Analysis & Priority Learning Sequence</h1>
        <p className="text-slate-400 mt-1">Categorized skill breakdown by priority levels (Critical, High, Medium, Low) for your active resume & target job</p>
      </div>

      {loading ? (
        <div className="flex justify-center py-20 text-slate-400 text-sm items-center space-x-2">
          <Loader2 className="w-6 h-6 animate-spin text-indigo-400" />
          <span>Analyzing skill gaps against target role...</span>
        </div>
      ) : (
        <>
          {/* Summary Matrix */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
            <div className="p-6 rounded-2xl bg-slate-900 border border-slate-800">
              <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Candidate Possessed Skills</span>
              <div className="mt-2 text-3xl font-extrabold text-emerald-400">{data.possessed_skills?.length || 0} Skills</div>
              <p className="text-xs text-slate-400 mt-1 truncate">
                {data.possessed_skills?.slice(0, 6).join(', ')}
              </p>
            </div>

            <div className="p-6 rounded-2xl bg-slate-900 border border-slate-800">
              <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Target Job Skills</span>
              <div className="mt-2 text-3xl font-extrabold text-indigo-400">{data.required_skills?.length || 0} Skills</div>
              <p className="text-xs text-slate-400 mt-1 truncate">
                {data.required_skills?.slice(0, 6).join(', ')}
              </p>
            </div>

            <div className="p-6 rounded-2xl bg-slate-900 border border-slate-800">
              <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Missing Skill Gap</span>
              <div className="mt-2 text-3xl font-extrabold text-amber-400">{data.missing_skills?.length || 0} Skills</div>
              <p className="text-xs text-amber-400 font-semibold mt-1">
                {data.critical_missing?.length || 0} Critical • {data.high_priority_missing?.length || 0} High Priority
              </p>
            </div>
          </div>

          {/* Possessed Skills Pills */}
          <div className="p-6 rounded-2xl bg-slate-900 border border-slate-800 mb-8">
            <h3 className="text-base font-bold text-white mb-4 flex items-center space-x-2">
              <CheckCircle2 className="w-5 h-5 text-emerald-400" />
              <span>Verified Candidate Skills ({data.possessed_skills?.length || 0})</span>
            </h3>
            <div className="flex flex-wrap gap-2">
              {data.possessed_skills?.map((s) => (
                <span key={s} className="px-3 py-1 rounded-lg text-xs font-semibold bg-emerald-500/10 text-emerald-300 border border-emerald-500/20">
                  ✓ {s}
                </span>
              ))}
            </div>
          </div>

          {/* Prioritized Learning Roadmap */}
          <div className="p-6 rounded-2xl bg-slate-900 border border-slate-800">
            <h3 className="text-lg font-bold text-white mb-6 flex items-center space-x-2">
              <Layers className="w-5 h-5 text-indigo-400" />
              <span>Recommended Learning Sequence</span>
            </h3>

            {data.skill_priorities?.length === 0 ? (
              <div className="p-6 text-center text-emerald-400 text-sm font-semibold">
                100% Skill Coverage! Your active resume covers every required and preferred skill extracted for this role.
              </div>
            ) : (
              <div className="space-y-4">
                {data.skill_priorities?.map((item, idx) => (
                  <div key={item.skill_name} className="p-5 rounded-xl bg-slate-800/60 border border-slate-700/60 flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
                    <div className="flex items-start space-x-4">
                      <div className="w-8 h-8 rounded-lg bg-amber-500/10 flex items-center justify-center text-amber-400 font-bold text-sm shrink-0">
                        #{idx + 1}
                      </div>
                      <div>
                        <div className="flex flex-wrap items-center gap-2">
                          <h4 className="text-base font-bold text-white font-mono">{item.skill_name}</h4>
                          <span className={`px-2.5 py-0.5 rounded text-[10px] font-bold uppercase border ${badgeClass(item.priority)}`}>
                            {item.priority} Priority
                          </span>
                          <span className="px-2 py-0.5 rounded text-[10px] bg-slate-700 text-slate-300">
                            {item.category}
                          </span>
                        </div>
                        <p className="text-xs text-slate-300 mt-1">{item.reason}</p>
                      </div>
                    </div>

                    <div className="flex items-center space-x-2 self-end md:self-center">
                      <BookOpen className="w-4 h-4 text-indigo-400 shrink-0" />
                      <span className="text-xs text-indigo-300 font-semibold">{item.recommended_resource}</span>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </>
      )}
    </div>
  );
}
