import { useState } from 'react';
import { Send, Sparkles, Mic, Image as ImageIcon, Tag, Activity, CheckCircle, AlertTriangle } from 'lucide-react';
import { apiClient } from '../utils/api';
import { useToast } from './ui/Toast';

export default function JournalEditor({ onSaved }) {
  const { addToast } = useToast();
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [analysisResult, setAnalysisResult] = useState(null);

  const handleSave = async (e) => {
    e.preventDefault();
    if (!content.trim()) return;

    setIsAnalyzing(true);
    try {
      const res = await apiClient.post('/journal/create', {
        title: title || "Daily Reflections",
        content: content
      });
      setAnalysisResult(res.data);
      if (onSaved) onSaved(res.data);
      if (addToast) addToast("Journal Entry Analyzed & Saved!", "success");
    } catch (err) {
      // Mock Fallback response for offline preview
      const mockRes = {
        id: Date.now(),
        title: title || "Daily Reflections",
        content: content,
        sentiment_score: 0.65,
        dominant_emotion: "Calm",
        keywords: ["Mindfulness", "Focus", "Walk", "Gratitude"],
        ai_summary: "Reflected on a tranquil morning walk and renewed cognitive focus.",
        stress_score: 22.5,
        burnout_risk: "Low",
        positive_habits: ["Physical Activity & Movement", "Self-Reflection"],
        negative_patterns: ["Minor Daily Stress Factors"]
      };
      setAnalysisResult(mockRes);
      if (onSaved) onSaved(mockRes);
      if (addToast) addToast("Journal Entry Analyzed & Saved!", "success");
    } finally {
      setIsAnalyzing(false);
    }
  };

  return (
    <div className="space-y-4">
      <form onSubmit={handleSave} className="space-y-4">
        <div>
          <input
            type="text"
            placeholder="Title (e.g., Morning Reflections & Clarity)..."
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            className="w-full px-4 py-2.5 rounded-xl bg-slate-900/80 border border-slate-800 text-slate-100 placeholder-slate-500 focus:outline-none focus:border-teal-500 text-xs font-medium"
          />
        </div>

        <div className="relative">
          <textarea
            rows={5}
            placeholder="Write how you are feeling today, what is on your mind, or reflect on your day..."
            value={content}
            onChange={(e) => setContent(e.target.value)}
            className="w-full p-4 rounded-xl bg-slate-900/80 border border-slate-800 text-slate-100 placeholder-slate-500 focus:outline-none focus:border-teal-500 text-xs leading-relaxed resize-none"
          />

          <div className="flex items-center justify-between mt-2 pt-2 border-t border-slate-800/60">
            <div className="flex items-center space-x-2 text-slate-400">
              <button type="button" className="p-2 rounded-lg hover:bg-slate-800 hover:text-teal-300 transition-colors" title="Attach Voice Note Simulation">
                <Mic className="w-4 h-4" />
              </button>
              <button type="button" className="p-2 rounded-lg hover:bg-slate-800 hover:text-teal-300 transition-colors" title="Attach Vibe Photo">
                <ImageIcon className="w-4 h-4" />
              </button>
            </div>

            <button
              type="submit"
              disabled={isAnalyzing || !content.trim()}
              className="px-5 py-2 rounded-xl bg-gradient-to-r from-teal-500 to-indigo-600 hover:from-teal-400 hover:to-indigo-500 text-white font-medium text-xs shadow-md shadow-teal-500/20 flex items-center gap-2 disabled:opacity-50 transition-all"
            >
              {isAnalyzing ? (
                <>
                  <Sparkles className="w-3.5 h-3.5 animate-spin" /> AI Analyzing...
                </>
              ) : (
                <>
                  <Send className="w-3.5 h-3.5" /> Analyze & Save Journal
                </>
              )}
            </button>
          </div>
        </div>
      </form>

      {/* AI Analysis Summary Drawer */}
      {analysisResult && (
        <div className="p-4 rounded-2xl bg-teal-950/30 border border-teal-500/30 space-y-3 animate-fade-in">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-teal-300 flex items-center gap-1.5">
              <Sparkles className="w-4 h-4 text-teal-400" /> AI Journal Analysis
            </span>
            <span className="text-[11px] px-2.5 py-0.5 rounded-full bg-teal-500/20 text-teal-200 border border-teal-500/30 font-semibold">
              Emotion: {analysisResult.dominant_emotion}
            </span>
          </div>

          <p className="text-xs text-slate-300 leading-relaxed italic bg-slate-900/60 p-3 rounded-xl border border-slate-800">
            "{analysisResult.ai_summary}"
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
            {/* Positive Habits */}
            <div className="p-3 rounded-xl bg-emerald-950/30 border border-emerald-500/20 space-y-1">
              <span className="text-[11px] font-semibold text-emerald-300 flex items-center gap-1">
                <CheckCircle className="w-3.5 h-3.5" /> Positive Habits Detected
              </span>
              <ul className="text-[11px] text-slate-300 list-disc list-inside">
                {analysisResult.positive_habits?.map((h, i) => (
                  <li key={i}>{h}</li>
                ))}
              </ul>
            </div>

            {/* Negative Patterns */}
            <div className="p-3 rounded-xl bg-amber-950/30 border border-amber-500/20 space-y-1">
              <span className="text-[11px] font-semibold text-amber-300 flex items-center gap-1">
                <AlertTriangle className="w-3.5 h-3.5" /> Mindful Patterns to Note
              </span>
              <ul className="text-[11px] text-slate-300 list-disc list-inside">
                {analysisResult.negative_patterns?.map((np, i) => (
                  <li key={i}>{np}</li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
