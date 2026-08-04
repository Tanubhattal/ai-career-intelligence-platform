import Head from 'next/head';
import Link from 'next/link';
import Navbar from '../components/layout/Navbar';
import Footer from '../components/layout/Footer';
import Button from '../components/ui/Button';
import { Sparkles, ArrowLeft, Frown } from 'lucide-react';

export default function Custom404() {
  return (
    <>
      <Head>
        <title>404 – Page Not Found | MindSeren AI</title>
      </Head>

      <div className="min-h-screen flex flex-col justify-between">
        <Navbar />

        <main className="flex-1 flex flex-col items-center justify-center p-6 text-center max-w-xl mx-auto my-12">
          <div className="p-4 rounded-3xl bg-teal-500/10 border border-teal-500/20 text-teal-400 mb-6">
            <Frown className="w-12 h-12" />
          </div>

          <h1 className="text-4xl font-extrabold text-slate-900 dark:text-white mb-2">404 – Mindful Pause</h1>
          <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 leading-relaxed mb-6">
            The page you are looking for has drifted away or does not exist. Take a deep breath and return to safety.
          </p>

          <Link href="/">
            <Button icon={ArrowLeft}>Return to Home</Button>
          </Link>
        </main>

        <Footer />
      </div>
    </>
  );
}
