import { useState } from 'react';
import { Search, X, Sparkles, ArrowRight, LayoutDashboard, Headphones, BookOpen, HeartHandshake } from 'lucide-react';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';

export default function SearchModal({ isOpen, onClose }) {
  const [query, setQuery] = useState('');

  const SEARCH_ITEMS = [
    { title: 'Dashboard Overview', category: 'Analytics', href: '/dashboard', icon: LayoutDashboard },
    { title: '4-7-8 Breathing Technique', category: 'Wellness Engine', href: '/recommendations', icon: Sparkles },
    { title: 'Guided Sleep Meditation Track', category: 'Meditation', href: '/meditation', icon: Headphones },
    { title: 'AI Reflection Journal', category: 'Journal', href: '/journal', icon: BookOpen },
    { title: 'Sereni AI Therapist Companion', category: 'AI Therapist', href: '/therapist', icon: HeartHandshake }
  ];

  const filtered = SEARCH_ITEMS.filter(item =>
    item.title.toLowerCase().includes(query.toLowerCase()) ||
    item.category.toLowerCase().includes(query.toLowerCase())
  );

  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 overflow-y-auto p-4 sm:p-6 md:p-20">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 bg-slate-950/70 backdrop-blur-md"
        />

        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: -20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95 }}
          className="relative max-w-xl mx-auto glass-panel rounded-3xl border border-teal-500/30 overflow-hidden shadow-2xl z-10"
        >
          {/* Search Input Bar */}
          <div className="p-4 bg-slate-900/90 border-b border-slate-800 flex items-center gap-3">
            <Search className="w-5 h-5 text-teal-400 shrink-0" />
            <input
              type="text"
              autoFocus
              placeholder="Search features, meditations, breathing exercises..."
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              className="flex-1 bg-transparent text-slate-100 placeholder-slate-500 text-sm focus:outline-none"
            />
            <button onClick={onClose} className="p-1 rounded-lg text-slate-400 hover:text-white">
              <X className="w-4 h-4" />
            </button>
          </div>

          {/* Results List */}
          <div className="p-4 max-h-80 overflow-y-auto space-y-2">
            {filtered.map((item, idx) => {
              const Icon = item.icon;
              return (
                <Link
                  key={idx}
                  href={item.href}
                  onClick={onClose}
                  className="p-3 rounded-2xl bg-slate-900/60 hover:bg-slate-800/80 border border-slate-800/80 hover:border-teal-500/30 flex items-center justify-between text-xs transition-all group"
                >
                  <div className="flex items-center space-x-3">
                    <div className="p-2 rounded-xl bg-teal-500/10 text-teal-400 border border-teal-500/20">
                      <Icon className="w-4 h-4" />
                    </div>
                    <div>
                      <span className="font-bold text-slate-100 group-hover:text-teal-300 block">{item.title}</span>
                      <span className="text-[10px] text-slate-500">{item.category}</span>
                    </div>
                  </div>
                  <ArrowRight className="w-4 h-4 text-slate-500 group-hover:text-teal-400 group-hover:translate-x-1 transition-all" />
                </Link>
              );
            })}
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
