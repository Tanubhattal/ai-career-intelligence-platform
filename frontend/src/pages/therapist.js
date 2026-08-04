import Head from 'next/head';
import Navbar from '../components/navbar';
import Sidebar from '../components/sidebar';
import TherapistChat from '../components/therapist_chat';
import { HeartHandshake, ShieldAlert } from 'lucide-react';

export default function TherapistPage() {
  return (
    <>
      <Head>
        <title>AI Therapist – MindSeren AI</title>
      </Head>

      <div className="min-h-screen flex flex-col">
        <Navbar />

        <div className="flex flex-1 max-w-7xl w-full mx-auto">
          <Sidebar />

          <main className="flex-1 p-4 lg:p-8 space-y-4">
            <div className="flex items-center space-x-3">
              <div className="p-3 rounded-2xl bg-teal-500/10 border border-teal-500/20 text-teal-400">
                <HeartHandshake className="w-6 h-6" />
              </div>
              <div>
                <h1 className="text-xl font-bold text-slate-100">Sereni AI Therapist Companion</h1>
                <p className="text-xs text-slate-400">24/7 Empathetic conversational support & mindful exercise suggestions</p>
              </div>
            </div>

            {/* Medical Disclaimer Alert */}
            <div className="p-3 rounded-xl bg-slate-900/90 border border-slate-800 text-[11px] text-slate-400 flex items-center gap-2">
              <ShieldAlert className="w-4 h-4 text-amber-400 shrink-0" />
              <span>
                <strong>Safety Notice:</strong> Sereni AI provides wellness support and mindfulness tools. It does not provide medical diagnosis or replace professional healthcare. In crisis, call 988 immediately.
              </span>
            </div>

            <TherapistChat />
          </main>
        </div>
      </div>
    </>
  );
}
