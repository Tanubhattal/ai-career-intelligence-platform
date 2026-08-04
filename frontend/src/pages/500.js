import Head from 'next/head';
import Link from 'next/link';
import Navbar from '../components/layout/Navbar';
import Footer from '../components/layout/Footer';
import Button from '../components/ui/Button';
import { AlertTriangle, ArrowLeft } from 'lucide-react';

export default function Custom500() {
  return (
    <>
      <Head>
        <title>500 – Server Error | MindSeren AI</title>
      </Head>

      <div className="min-h-screen flex flex-col justify-between">
        <Navbar />

        <main className="flex-1 flex flex-col items-center justify-center p-6 text-center max-w-xl mx-auto my-12">
          <div className="p-4 rounded-3xl bg-amber-500/10 border border-amber-500/20 text-amber-400 mb-6">
            <AlertTriangle className="w-12 h-12" />
          </div>

          <h1 className="text-4xl font-extrabold text-slate-900 dark:text-white mb-2">500 – Internal Error</h1>
          <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 leading-relaxed mb-6">
            Our systems encountered a momentary hiccup. Our engineering team has been notified.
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
