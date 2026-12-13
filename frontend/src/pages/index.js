import React from 'react';
import Link from 'next/link';
import { Cpu, ArrowRight, BarChart2, MessageSquare, Terminal, Database, LineChart } from 'lucide-react';

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-slate-950 text-slate-100">
      {/* Hero Section */}
      <section className="relative pt-20 pb-24 overflow-hidden border-b border-slate-800/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
          <div className="inline-flex items-center space-x-2 px-3 py-1.5 rounded-full bg-indigo-500/10 border border-indigo-500/30 text-indigo-400 text-xs font-semibold mb-6">
            <LineChart className="w-4 h-4" />
            <span>Data Analytics • AI/ML Engineering • Explainable Matching</span>
          </div>

          <h1 className="text-4xl sm:text-6xl font-extrabold text-white tracking-tight max-w-4xl mx-auto leading-tight">
            AI Career Intelligence <br />
            <span className="bg-gradient-to-r from-indigo-400 via-purple-400 to-pink-400 bg-clip-text text-transparent">
              Platform & Explainable XAI Engine
            </span>
          </h1>

          <p className="mt-6 text-lg sm:text-xl text-slate-400 max-w-2xl mx-auto leading-relaxed">
            Built for Data Analysts and AI/ML Engineers. Evaluate resumes with deterministic 6-factor hybrid matching, SQL/BI/Python skill taxonomy normalization, semantic embeddings, and source-cited RAG career coaching.
          </p>

          <div className="mt-10 flex flex-wrap justify-center items-center gap-4">
            <Link
              href="/dashboard"
              className="px-8 py-3.5 rounded-xl font-bold bg-gradient-to-r from-indigo-500 via-purple-600 to-pink-500 text-white shadow-lg hover:shadow-indigo-500/25 hover:scale-[1.02] transition flex items-center space-x-2"
            >
              <span>Launch Intelligence Dashboard</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
            <Link
              href="/resume"
              className="px-6 py-3.5 rounded-xl font-semibold bg-slate-900 border border-slate-800 text-slate-300 hover:text-white hover:bg-slate-800 transition flex items-center space-x-2"
            >
              <Database className="w-4 h-4 text-emerald-400" />
              <span>Analyze Resume & Skills</span>
            </Link>
            <Link
              href="/evaluation"
              className="px-6 py-3.5 rounded-xl font-semibold bg-slate-900 border border-slate-800 text-slate-300 hover:text-white hover:bg-slate-800 transition flex items-center space-x-2"
            >
              <BarChart2 className="w-4 h-4 text-indigo-400" />
              <span>System Telemetry</span>
            </Link>
          </div>
        </div>
      </section>

      {/* 6-Factor Hybrid Architecture Diagram */}
      <section className="py-20 bg-slate-900/40 border-b border-slate-800/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-white">Deterministic 6-Factor Hybrid Matching</h2>
            <p className="text-slate-400 mt-2">Transparent, mathematical scoring formula designed to prevent AI hallucinations</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="p-6 rounded-2xl bg-slate-900 border border-slate-800 hover:border-indigo-500/50 transition">
              <div className="w-10 h-10 rounded-lg bg-indigo-500/10 flex items-center justify-center text-indigo-400 font-bold mb-4">30%</div>
              <h3 className="text-lg font-semibold text-white">Skill Coverage Score</h3>
              <p className="text-slate-400 text-sm mt-2">Weighted required vs preferred skill overlap across SQL, Power BI, Tableau, Excel, Python & AI/ML taxonomy.</p>
            </div>

            <div className="p-6 rounded-2xl bg-slate-900 border border-slate-800 hover:border-purple-500/50 transition">
              <div className="w-10 h-10 rounded-lg bg-purple-500/10 flex items-center justify-center text-purple-400 font-bold mb-4">25%</div>
              <h3 className="text-lg font-semibold text-white">Semantic Similarity</h3>
              <p className="text-slate-400 text-sm mt-2">Sentence-Transformers (all-MiniLM-L6-v2) 384-dim dense vector cosine similarity.</p>
            </div>

            <div className="p-6 rounded-2xl bg-slate-900 border border-slate-800 hover:border-pink-500/50 transition">
              <div className="w-10 h-10 rounded-lg bg-pink-500/10 flex items-center justify-center text-pink-400 font-bold mb-4">15%</div>
              <h3 className="text-lg font-semibold text-white">Experience Alignment</h3>
              <p className="text-slate-400 text-sm mt-2">Quantitative role duration delta and job seniority qualification matching.</p>
            </div>

            <div className="p-6 rounded-2xl bg-slate-900 border border-slate-800 hover:border-emerald-500/50 transition">
              <div className="w-10 h-10 rounded-lg bg-emerald-500/10 flex items-center justify-center text-emerald-400 font-bold mb-4">10%</div>
              <h3 className="text-lg font-semibold text-white">Education Qualification</h3>
              <p className="text-slate-400 text-sm mt-2">Degree level, CGPA, and major field of study alignment verification.</p>
            </div>

            <div className="p-6 rounded-2xl bg-slate-900 border border-slate-800 hover:border-amber-500/50 transition">
              <div className="w-10 h-10 rounded-lg bg-amber-500/10 flex items-center justify-center text-amber-400 font-bold mb-4">10%</div>
              <h3 className="text-lg font-semibold text-white">Keyword & ATS Density</h3>
              <p className="text-slate-400 text-sm mt-2">Term frequency density scanning for Applicant Tracking Systems.</p>
            </div>

            <div className="p-6 rounded-2xl bg-slate-900 border border-slate-800 hover:border-blue-500/50 transition">
              <div className="w-10 h-10 rounded-lg bg-blue-500/10 flex items-center justify-center text-blue-400 font-bold mb-4">10%</div>
              <h3 className="text-lg font-semibold text-white">Project Tech Relevance</h3>
              <p className="text-slate-400 text-sm mt-2">Hands-on analytics dashboards, ETL pipelines, and ML project relevance against role duties.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Tech Stack Breakdown */}
      <section className="py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-white">Full-Stack Data & AI Engineering Architecture</h2>
          <p className="text-slate-400 mt-2">Built with Python, FastAPI, Next.js, Recharts, scikit-learn, and PostgreSQL</p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-center">
          <div className="p-5 rounded-xl bg-slate-900/60 border border-slate-800">
            <Terminal className="w-8 h-8 text-indigo-400 mx-auto mb-2" />
            <h4 className="font-semibold text-white">FastAPI Backend</h4>
            <p className="text-xs text-slate-400 mt-1">Pydantic v2 & REST APIs</p>
          </div>
          <div className="p-5 rounded-xl bg-slate-900/60 border border-slate-800">
            <Database className="w-8 h-8 text-purple-400 mx-auto mb-2" />
            <h4 className="font-semibold text-white">PostgreSQL & pgvector</h4>
            <p className="text-xs text-slate-400 mt-1">SQLAlchemy 2.0 & Vectors</p>
          </div>
          <div className="p-5 rounded-xl bg-slate-900/60 border border-slate-800">
            <Cpu className="w-8 h-8 text-pink-400 mx-auto mb-2" />
            <h4 className="font-semibold text-white">scikit-learn & Analytics</h4>
            <p className="text-xs text-slate-400 mt-1">RandomForest & 75+ Skills</p>
          </div>
          <div className="p-5 rounded-xl bg-slate-900/60 border border-slate-800">
            <MessageSquare className="w-8 h-8 text-emerald-400 mx-auto mb-2" />
            <h4 className="font-semibold text-white">RAG Assistant</h4>
            <p className="text-xs text-slate-400 mt-1">Source-Cited Vector Q&A</p>
          </div>
        </div>
      </section>
    </div>
  );
}
