import Head from 'next/head';
import Link from 'next/link';
import { AlertTriangle, ArrowLeft } from 'lucide-react';

export default function Custom500() {
  return (
    <>
      <Head>
        <title>500 – Server Error | CareerIntel.AI</title>
      </Head>
      <div className="min-h-[70vh] flex flex-col items-center justify-center p-6 text-center max-w-xl mx-auto">
        <div className="p-4 rounded-2xl bg-amber-500/10 border border-amber-500/20 text-amber-400 mb-6">
          <AlertTriangle className="w-12 h-12" />
        </div>
        <h1 className="text-4xl font-extrabold text-white mb-2">500 – Unexpected Server Error</h1>
        <p className="text-sm text-slate-400 leading-relaxed mb-6">
          Something went wrong while rendering this view. Please try again or return to the main dashboard.
        </p>
        <Link
          href="/dashboard"
          className="px-6 py-3 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-semibold text-sm transition flex items-center space-x-2"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Return to Dashboard</span>
        </Link>
      </div>
    </>
  );
}
