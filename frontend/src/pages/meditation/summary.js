import { useState } from 'react';
import Head from 'next/head';
import { useRouter } from 'next/router';
import Navbar from '../../components/layout/Navbar';
import GlassCard from '../../components/ui/GlassCard';
import Button from '../../components/ui/Button';
import { Trophy, Sparkles, CheckCircle2, HeartPulse, ArrowRight, Home, Smile } from 'lucide-react';
import { useToast } from '../../components/ui/Toast';

const EMOTION_RATINGS = [
  { rating: 5, label: 'Deeply Calm', emoji: '🧘' },
  { rating: 4, label: 'Refreshed', emoji: '😊' },
  { rating: 3, label: 'Neutral', emoji: '😐' },
  { rating: 2, label: 'Still Tired', emoji: '🥱' }
];

export default function SessionSummaryPage() {
  const router = useRouter();
  const { addToast } = useToast();
  const { title = '10-Minute Stress Relief', duration = 10 } = router.query;

  const [selectedRating, setSelectedRating] = useState(5);
  const [feedbackNotes, setFeedbackNotes] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmitFeedback = (e) => {
    e.preventDefault();
    setSubmitted(true);
    if (addToast) addToast("Session Micro-Survey Saved! +100 XP Awarded.", "success");
  };

  return (
    <>
      <Head>
        <title>Session Summary & Feedback – MindSeren AI</title>
      </Head>

      <div className="min-h-screen flex flex-col justify-between">
        <Navbar />

        <main className="flex-1 max-w-2xl w-full mx-auto px-6 py-12 space-y-6">
          <div className="text-center space-y-2">
            <div className="w-14 h-14 rounded-2xl bg-gradient-to-tr from-teal-500 to-indigo-600 flex items-center justify-center text-white mx-auto shadow-xl shadow-teal-500/20">
              <Trophy className="w-7 h-7" />
            </div>
            <h1 className="text-3xl font-extrabold text-slate-900 dark:text-white">Session Complete! 🎉</h1>
            <p className="text-xs text-slate-400">Great work completing {title}</p>
          </div>

          {/* Reward Banner */}
          <div className="p-4 rounded-2xl bg-gradient-to-r from-teal-950/80 via-slate-900 to-indigo-950/80 border border-teal-500/40 text-center space-y-1">
            <span className="text-xs font-bold text-amber-400 uppercase tracking-widest flex items-center justify-center gap-1">
              <Sparkles className="w-4 h-4" /> Reward Unlocked
            </span>
            <div className="text-2xl font-extrabold text-teal-300">+{parseInt(duration) * 10} XP Awarded!</div>
            <p className="text-[11px] text-slate-400">Added to your total mindfulness minutes and streak counter.</p>
          </div>

          {/* Post-Session Micro Survey */}
          <GlassCard title="Micro-Survey: How do you feel now?" icon={Smile}>
            {!submitted ? (
              <form onSubmit={handleSubmitFeedback} className="space-y-4">
                <div>
                  <label className="block text-[11px] font-medium text-slate-300 mb-2">Select Current Feeling</label>
                  <div className="grid grid-cols-4 gap-2">
                    {EMOTION_RATINGS.map((em) => (
                      <button
                        key={em.rating}
                        type="button"
                        onClick={() => setSelectedRating(em.rating)}
                        className={`p-3 rounded-2xl border text-center transition-all ${
                          selectedRating === em.rating
                            ? 'bg-teal-500/20 border-teal-400 text-teal-200 scale-105 shadow-md shadow-teal-500/20'
                            : 'bg-slate-900 border-slate-800 text-slate-400 hover:border-slate-700'
                        }`}
                      >
                        <div className="text-2xl mb-1">{em.emoji}</div>
                        <span className="text-[10px] font-bold block">{em.label}</span>
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <label className="block text-[11px] font-medium text-slate-300 mb-1">Feedback Notes (Optional)</label>
                  <textarea
                    rows={2}
                    placeholder="Any thoughts about this session..."
                    value={feedbackNotes}
                    onChange={(e) => setFeedbackNotes(e.target.value)}
                    className="w-full p-3 rounded-xl bg-slate-900 border border-slate-800 text-slate-100 text-xs focus:outline-none focus:border-teal-500 resize-none"
                  />
                </div>

                <Button type="submit" className="w-full" icon={CheckCircle2}>
                  Submit & Calibrate AI Engine
                </Button>
              </form>
            ) : (
              <div className="p-4 rounded-xl bg-teal-950/40 border border-teal-500/30 text-center space-y-2">
                <CheckCircle2 className="w-8 h-8 text-teal-400 mx-auto" />
                <h4 className="text-xs font-bold text-teal-300">Feedback Saved!</h4>
                <p className="text-[11px] text-slate-300 leading-relaxed">
                  Your response has updated the AI engine. Tomorrow's wellness plan will be recalibrated automatically.
                </p>
              </div>
            )}
          </GlassCard>

          {/* Navigation Action Buttons */}
          <div className="flex items-center justify-between gap-4 pt-2">
            <Button
              variant="secondary"
              icon={Home}
              onClick={() => router.push('/dashboard')}
              className="w-full"
            >
              Return to Dashboard
            </Button>

            <Button
              variant="primary"
              icon={ArrowRight}
              onClick={() => router.push('/meditation')}
              className="w-full"
            >
              Explore Meditation Library
            </Button>
          </div>
        </main>
      </div>
    </>
  );
}
