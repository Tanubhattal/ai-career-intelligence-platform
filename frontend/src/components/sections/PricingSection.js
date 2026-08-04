import { CheckCircle2, Sparkles } from 'lucide-react';
import GlassCard from '../ui/GlassCard';
import Button from '../ui/Button';

export default function PricingSection() {
  const PLANS = [
    {
      name: "Starter Mindful",
      price: "$0",
      period: "Forever Free",
      desc: "Essential AI mood logging and guided breathing exercises.",
      features: [
        "Daily Mood Logging & Heatmap",
        "4-7-8 & Box Breathing Timer",
        "3 Guided Meditation Tracks",
        "Basic Sereni AI Chatbot (20 msgs/day)"
      ],
      cta: "Get Started Free",
      variant: "secondary",
      featured: false
    },
    {
      name: "MindSeren Pro",
      price: "$12",
      period: "per month",
      desc: "Complete Machine Learning wellness engine with full soundscape library.",
      features: [
        "Unlimited AI Mood & Sentiment Analysis",
        "Unlimited Sereni AI Therapist Chat",
        "Full Ambient Soundscape Library (Rain, Ocean, Binaural)",
        "Dynamic Routine Generator & Sleep Plan",
        "Downloadable PDF/JSON Analytics Reports",
        "XP Leaderboard & Custom Achievement Badges"
      ],
      cta: "Start 14-Day Free Trial",
      variant: "primary",
      featured: true
    },
    {
      name: "Enterprise Clinical",
      price: "$49",
      period: "per seat / month",
      desc: "For organizations, teams, and wellness providers requiring custom NLP models.",
      features: [
        "Everything in Pro Tier",
        "Admin Portal & Organization Metrics",
        "Custom Meditation Track Publisher",
        "Dedicated Clinical Safety Protocols",
        "Priority 24/7 Support & SLA"
      ],
      cta: "Contact Enterprise Sales",
      variant: "secondary",
      featured: false
    }
  ];

  return (
    <section id="pricing" className="py-16 px-6 lg:px-8 max-w-7xl mx-auto space-y-10">
      <div className="text-center space-y-3 max-w-2xl mx-auto">
        <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-900 dark:text-white">
          Transparent Mindful Pricing
        </h2>
        <p className="text-sm text-slate-600 dark:text-slate-400">
          Invest in your emotional equilibrium with scalable AI plans.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-stretch">
        {PLANS.map((plan, idx) => (
          <GlassCard
            key={idx}
            className={`flex flex-col justify-between ${
              plan.featured ? 'border-teal-500/50 shadow-2xl scale-105' : ''
            }`}
          >
            <div>
              {plan.featured && (
                <span className="text-[10px] font-extrabold px-3 py-1 rounded-full bg-teal-500 text-slate-950 uppercase tracking-widest block w-fit mb-3">
                  Most Popular
                </span>
              )}
              <h3 className="text-lg font-bold text-slate-900 dark:text-slate-100">{plan.name}</h3>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">{plan.desc}</p>

              <div className="my-6">
                <span className="text-4xl font-extrabold text-slate-900 dark:text-white">{plan.price}</span>
                <span className="text-xs text-slate-500 dark:text-slate-400 ml-1.5">{plan.period}</span>
              </div>

              <ul className="space-y-2.5 border-t border-slate-200 dark:border-slate-800 pt-4 text-xs text-slate-600 dark:text-slate-300">
                {plan.features.map((feat, fIdx) => (
                  <li key={fIdx} className="flex items-center space-x-2">
                    <CheckCircle2 className="w-4 h-4 text-teal-500 shrink-0" />
                    <span>{feat}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-8">
              <Button variant={plan.variant} className="w-full">
                {plan.cta}
              </Button>
            </div>
          </GlassCard>
        ))}
      </div>
    </section>
  );
}
