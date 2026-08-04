import Link from 'next/link';
import { Sparkles, Github, Twitter, Linkedin, Mail, Heart, Send } from 'lucide-react';
import Button from '../ui/Button';

export default function Footer() {
  return (
    <footer className="glass-panel border-t border-slate-200/50 dark:border-slate-800/80 mt-20 pt-16 pb-12 px-6 lg:px-8">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-10">
        {/* Col 1: Brand & Bio */}
        <div className="space-y-4 md:col-span-1">
          <Link href="/" className="flex items-center space-x-3">
            <div className="w-10 h-10 rounded-2xl bg-gradient-to-tr from-teal-500 to-indigo-600 flex items-center justify-center text-white shadow-lg shadow-teal-500/20">
              <Sparkles className="w-5 h-5" />
            </div>
            <span className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-teal-300 to-indigo-300">
              MindSeren AI
            </span>
          </Link>
          <p className="text-xs text-slate-400 leading-relaxed">
            Enterprise-grade AI mental wellness platform empowering emotional equilibrium through personalized Machine Learning, NLP, and Generative AI.
          </p>
          <div className="flex items-center space-x-3 pt-2">
            <a href="https://github.com" target="_blank" rel="noreferrer" className="p-2 rounded-xl bg-slate-900 border border-slate-800 text-slate-400 hover:text-teal-300 transition-colors">
              <Github className="w-4 h-4" />
            </a>
            <a href="https://twitter.com" target="_blank" rel="noreferrer" className="p-2 rounded-xl bg-slate-900 border border-slate-800 text-slate-400 hover:text-teal-300 transition-colors">
              <Twitter className="w-4 h-4" />
            </a>
            <a href="https://linkedin.com" target="_blank" rel="noreferrer" className="p-2 rounded-xl bg-slate-900 border border-slate-800 text-slate-400 hover:text-teal-300 transition-colors">
              <Linkedin className="w-4 h-4" />
            </a>
          </div>
        </div>

        {/* Col 2: Platform Features */}
        <div className="space-y-3">
          <h4 className="text-xs font-bold text-slate-200 uppercase tracking-wider">Platform</h4>
          <ul className="space-y-2 text-xs text-slate-400">
            <li><Link href="/dashboard" className="hover:text-teal-300 transition-colors">Wellness Dashboard</Link></li>
            <li><Link href="/mood-tracker" className="hover:text-teal-300 transition-colors">AI Mood Heatmap</Link></li>
            <li><Link href="/journal" className="hover:text-teal-300 transition-colors">AI Pattern Journal</Link></li>
            <li><Link href="/therapist" className="hover:text-teal-300 transition-colors">Sereni AI Therapist</Link></li>
            <li><Link href="/meditation" className="hover:text-teal-300 transition-colors">Guided Soundscapes</Link></li>
          </ul>
        </div>

        {/* Col 3: Resources & Safety */}
        <div className="space-y-3">
          <h4 className="text-xs font-bold text-slate-200 uppercase tracking-wider">Resources</h4>
          <ul className="space-y-2 text-xs text-slate-400">
            <li><a href="#about" className="hover:text-teal-300 transition-colors">Clinical & Safety Guardrails</a></li>
            <li><a href="#pricing" className="hover:text-teal-300 transition-colors">Pricing Plans</a></li>
            <li><a href="https://findahelpline.com" target="_blank" rel="noreferrer" className="hover:text-rose-400 font-semibold transition-colors">🆘 Crisis Helpline 988</a></li>
            <li><Link href="/analytics" className="hover:text-teal-300 transition-colors">Export Wellness Report</Link></li>
          </ul>
        </div>

        {/* Col 4: Newsletter Subscription */}
        <div className="space-y-3">
          <h4 className="text-xs font-bold text-slate-200 uppercase tracking-wider">Mindful Newsletter</h4>
          <p className="text-xs text-slate-400">Get weekly AI wellness tips and soundscape releases directly to your inbox.</p>
          <form onSubmit={(e) => e.preventDefault()} className="flex items-center space-x-2">
            <input
              type="email"
              placeholder="Enter your email..."
              className="px-3.5 py-2 rounded-xl bg-slate-900 border border-slate-800 text-xs text-slate-100 placeholder-slate-500 focus:outline-none focus:border-teal-500 w-full"
            />
            <Button size="sm" icon={Send} ariaLabel="Subscribe to Newsletter" />
          </form>
        </div>
      </div>

      <div className="max-w-7xl mx-auto mt-12 pt-6 border-t border-slate-800/80 flex flex-col sm:flex-row items-center justify-between text-[11px] text-slate-500 gap-4">
        <p>© 2026 MindSeren AI Inc. All rights reserved.</p>
        <div className="flex items-center space-x-6">
          <a href="#" className="hover:text-slate-300">Privacy Policy</a>
          <a href="#" className="hover:text-slate-300">Terms of Service</a>
          <a href="#" className="hover:text-slate-300">Security Guardrails</a>
        </div>
      </div>
    </footer>
  );
}
