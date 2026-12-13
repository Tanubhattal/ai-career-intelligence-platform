import '../styles/globals.css';
import Navbar from '../components/Navbar';

export default function App({ Component, pageProps }) {
  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col font-sans selection:bg-indigo-500 selection:text-white">
      <Navbar />
      <main className="flex-grow">
        <Component {...pageProps} />
      </main>
      <footer className="bg-slate-900 border-t border-slate-800 py-6 text-center text-xs text-slate-400">
        <div className="max-w-7xl mx-auto px-4 flex flex-col sm:flex-row items-center justify-between">
          <p>© 2026 AI Career Intelligence Platform. Built for Production AI/ML Engineering.</p>
          <div className="mt-2 sm:mt-0 flex space-x-4">
            <a href="/responsible-ai" className="hover:text-slate-200 transition">Responsible AI Guidelines</a>
            <a href="/evaluation" className="hover:text-slate-200 transition">System Telemetry</a>
          </div>
        </div>
      </footer>
    </div>
  );
}
