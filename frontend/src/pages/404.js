import Head from 'next/head';
import Link from 'next/link';
import { ArrowLeft, Compass } from 'lucide-react';

export default function Custom404() {
  return (
    <>
      <Head>
        <title>404 – Page Not Found | CareerIntel.AI</title>
      </Head>
      <div className="min-h-[70vh] flex flex-col items-center justify-center p-6 text-center max-w-xl mx-auto">
        <div className="p-4 rounded-2xl bg-indigo-500/10 border border-indigo-500/20 text-indigo-400 mb-6">
          <Compass className="w-12 h-12" />
        </div>
        <h1 className="text-4xl font-extrabold text-white mb-2">404 – Route Not Found</h1>
        <p className="text-sm text-slate-400 leading-relaxed mb-6">
          The Career Intelligence route you requested does not exist. Return to the dashboard to analyze resumes, skills, and job matches.
        </p>
        <Link
          href="/dashboard"
          className="px-6 py-3 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-semibold text-sm transition flex items-center space-x-2"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to Dashboard</span>
        </Link>
      </div>
    </>
  );
}
