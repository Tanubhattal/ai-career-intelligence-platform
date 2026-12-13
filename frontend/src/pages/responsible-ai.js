import React from 'react';
import { ShieldCheck, Lock, Eye, CheckCircle2, AlertTriangle } from 'lucide-react';

export default function ResponsibleAIPage() {
  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="mb-8 border-b border-slate-800 pb-6">
        <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-xs font-semibold mb-3">
          <ShieldCheck className="w-4 h-4" />
          <span>Ethics & Safety Protocol</span>
        </div>
        <h1 className="text-3xl font-extrabold text-white">Responsible AI Framework & Transparency Policy</h1>
        <p className="text-slate-400 mt-1">Our commitment to unbiased candidate evaluation, explainable scoring, data privacy, and security</p>
      </div>

      <div className="space-y-6">
        {/* Core Principles Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="p-6 rounded-2xl bg-slate-900 border border-slate-800 space-y-3">
            <div className="w-10 h-10 rounded-xl bg-emerald-500/10 flex items-center justify-center text-emerald-400">
              <ShieldCheck className="w-5 h-5" />
            </div>
            <h3 className="text-lg font-bold text-white">Demographic Bias Mitigation</h3>
            <p className="text-xs text-slate-300 leading-relaxed">
              Our NLP pipeline automatically scrubs protected demographic attributes (gender, race, date of birth, religion, marital status, nationality) before feeding text to matching algorithms.
            </p>
          </div>

          <div className="p-6 rounded-2xl bg-slate-900 border border-slate-800 space-y-3">
            <div className="w-10 h-10 rounded-xl bg-indigo-500/10 flex items-center justify-center text-indigo-400">
              <Eye className="w-5 h-5" />
            </div>
            <h3 className="text-lg font-bold text-white">Deterministic Explainability (XAI)</h3>
            <p className="text-xs text-slate-300 leading-relaxed">
              Numerical scores are calculated deterministically via transparent feature engineering formulas. We never rely on black-box LLM prompt scoring for numerical percentages.
            </p>
          </div>

          <div className="p-6 rounded-2xl bg-slate-900 border border-slate-800 space-y-3">
            <div className="w-10 h-10 rounded-xl bg-purple-500/10 flex items-center justify-center text-purple-400">
              <Lock className="w-5 h-5" />
            </div>
            <h3 className="text-lg font-bold text-white">Prompt Injection Guardrails</h3>
            <p className="text-xs text-slate-300 leading-relaxed">
              The RAG chatbot monitors all user queries for system prompt overrides, prompt injection, and unauthorized instruction attempts, blocking malicious queries before model execution.
            </p>
          </div>

          <div className="p-6 rounded-2xl bg-slate-900 border border-slate-800 space-y-3">
            <div className="w-10 h-10 rounded-xl bg-amber-500/10 flex items-center justify-center text-amber-400">
              <AlertTriangle className="w-5 h-5" />
            </div>
            <h3 className="text-lg font-bold text-white">Human Decision Support Disclaimer</h3>
            <p className="text-xs text-slate-300 leading-relaxed">
              This platform serves exclusively as an analytical decision-support tool for job candidates and recruiters. It does NOT automatically determine employment, hiring, or rejection decisions.
            </p>
          </div>
        </div>

        {/* User Privacy & Consent Panel */}
        <div className="p-6 rounded-2xl bg-slate-900 border border-slate-800">
          <h3 className="text-base font-bold text-white mb-3">User Consent & Data Rights</h3>
          <ul className="space-y-2 text-xs text-slate-300">
            <li className="flex items-center space-x-2">
              <CheckCircle2 className="w-4 h-4 text-emerald-400" />
              <span>Users retain full ownership of uploaded resume files and parsed structured data.</span>
            </li>
            <li className="flex items-center space-x-2">
              <CheckCircle2 className="w-4 h-4 text-emerald-400" />
              <span>Resume data is processed strictly in-memory and stored securely using encrypted SQL tables.</span>
            </li>
            <li className="flex items-center space-x-2">
              <CheckCircle2 className="w-4 h-4 text-emerald-400" />
              <span>Users may request complete account data deletion at any time via API endpoint `/auth/me`.</span>
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
}
