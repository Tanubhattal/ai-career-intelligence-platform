import { useState } from 'react';
import { Mail, MessageSquare, Send, CheckCircle2, PhoneCall } from 'lucide-react';
import GlassCard from '../ui/GlassCard';
import Button from '../ui/Button';

export default function ContactSection() {
  const [submitted, setSubmitted] = useState(false);

  return (
    <section id="contact" className="py-16 px-6 lg:px-8 max-w-7xl mx-auto">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        <div className="lg:col-span-5 space-y-4">
          <h2 className="text-3xl font-extrabold text-slate-900 dark:text-white">Get in Touch with MindSeren</h2>
          <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
            Have questions about enterprise integration, custom ML models, or platform feedback? Reach out to our team.
          </p>

          <div className="space-y-3 pt-2 text-xs">
            <div className="p-3.5 rounded-2xl bg-slate-900/80 border border-slate-800 flex items-center space-x-3">
              <Mail className="w-4 h-4 text-teal-400" />
              <span className="text-slate-300">support@mindseren.ai</span>
            </div>
            <div className="p-3.5 rounded-2xl bg-slate-900/80 border border-slate-800 flex items-center space-x-3">
              <PhoneCall className="w-4 h-4 text-indigo-400" />
              <span className="text-slate-300">24/7 Crisis Hotline: Dial 988</span>
            </div>
          </div>
        </div>

        <GlassCard className="lg:col-span-7" title="Send a Message" icon={MessageSquare}>
          {submitted ? (
            <div className="p-6 text-center space-y-2">
              <CheckCircle2 className="w-10 h-10 text-teal-400 mx-auto" />
              <h4 className="text-sm font-bold text-slate-100">Message Received!</h4>
              <p className="text-xs text-slate-400">Thank you for contacting MindSeren AI. Our support team will reply shortly.</p>
            </div>
          ) : (
            <form onSubmit={(e) => { e.preventDefault(); setSubmitted(true); }} className="space-y-4 text-xs">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block font-medium text-slate-300 mb-1">Your Name</label>
                  <input required placeholder="Alex Johnson" className="w-full p-3 rounded-xl bg-slate-900 border border-slate-800 text-slate-100 focus:outline-none focus:border-teal-500" />
                </div>
                <div>
                  <label className="block font-medium text-slate-300 mb-1">Your Email</label>
                  <input required type="email" placeholder="alex@mindseren.ai" className="w-full p-3 rounded-xl bg-slate-900 border border-slate-800 text-slate-100 focus:outline-none focus:border-teal-500" />
                </div>
              </div>

              <div>
                <label className="block font-medium text-slate-300 mb-1">Message</label>
                <textarea rows={4} required placeholder="How can we help you on your wellness journey?" className="w-full p-3 rounded-xl bg-slate-900 border border-slate-800 text-slate-100 focus:outline-none focus:border-teal-500 resize-none" />
              </div>

              <Button type="submit" icon={Send} className="w-full">
                Send Message
              </Button>
            </form>
          )}
        </GlassCard>
      </div>
    </section>
  );
}
