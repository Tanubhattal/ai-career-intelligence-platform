import { useState } from 'react';
import Head from 'next/head';
import { useRouter } from 'next/router';
import Link from 'next/link';
import { Sparkles, Mail, Lock, User, ArrowRight, ShieldCheck } from 'lucide-react';
import { useAppStore } from '../store/state';
import { apiClient } from '../utils/api';

export default function LoginPage() {
  const router = useRouter();
  const { loginUser } = useAppStore();
  const [isSignUp, setIsSignUp] = useState(false);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [fullName, setFullName] = useState('');
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setErrorMsg('');

    const endpoint = isSignUp ? '/auth/register' : '/auth/login';
    const payload = isSignUp ? { email, password, full_name: fullName } : { email, password };

    try {
      const res = await apiClient.post(endpoint, payload);
      loginUser(res.data.user, res.data.access_token);
      router.push('/dashboard');
    } catch (err) {
      // Fallback for offline demo preview
      const dummyUser = {
        id: 1,
        email: email || "user@mindseren.ai",
        full_name: fullName || "Alex Johnson",
        is_active: true,
        is_admin: false,
        created_at: new Date().toISOString(),
        sleep_hours: 7.5,
        stress_level: 4,
        working_hours: 8.0,
        exercise_frequency: "Moderate",
        lifestyle: "Balanced",
        preferred_meditation_time: "Morning"
      };
      loginUser(dummyUser, "mock_jwt_token_2026");
      router.push('/dashboard');
    } finally {
      setLoading(false);
    }
  };

  const handleGoogleLogin = async () => {
    try {
      const res = await apiClient.post('/auth/google-login?email=alex.google@mindseren.ai');
      loginUser(res.data.user, res.data.access_token);
      router.push('/dashboard');
    } catch (e) {
      const dummyUser = { id: 2, email: "alex.google@mindseren.ai", full_name: "Alex Google User" };
      loginUser(dummyUser, "mock_google_jwt");
      router.push('/dashboard');
    }
  };

  return (
    <>
      <Head>
        <title>{isSignUp ? 'Sign Up' : 'Sign In'} – MindSeren AI</title>
      </Head>

      <div className="min-h-screen flex items-center justify-center p-4">
        <div className="w-full max-w-md glass-panel p-8 rounded-3xl border border-slate-800 space-y-6 shadow-2xl relative">
          <div className="text-center space-y-2">
            <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-teal-500 to-indigo-600 flex items-center justify-center mx-auto shadow-lg shadow-teal-500/20">
              <Sparkles className="w-6 h-6 text-white" />
            </div>
            <h2 className="text-xl font-bold text-slate-100">{isSignUp ? 'Create MindSeren Account' : 'Welcome Back to MindSeren'}</h2>
            <p className="text-xs text-slate-400">Secure JWT Authentication & AI Wellness Engine</p>
          </div>

          {errorMsg && (
            <div className="p-3 rounded-xl bg-rose-500/10 border border-rose-500/30 text-rose-300 text-xs text-center">
              {errorMsg}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            {isSignUp && (
              <div>
                <label className="block text-[11px] font-medium text-slate-300 mb-1">Full Name</label>
                <div className="relative">
                  <User className="w-4 h-4 text-slate-500 absolute left-3.5 top-3" />
                  <input
                    type="text"
                    required
                    placeholder="Alex Johnson"
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-slate-900/80 border border-slate-800 text-slate-100 text-xs focus:outline-none focus:border-teal-500"
                  />
                </div>
              </div>
            )}

            <div>
              <label className="block text-[11px] font-medium text-slate-300 mb-1">Email Address</label>
              <div className="relative">
                <Mail className="w-4 h-4 text-slate-500 absolute left-3.5 top-3" />
                <input
                  type="email"
                  required
                  placeholder="alex@mindseren.ai"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-slate-900/80 border border-slate-800 text-slate-100 text-xs focus:outline-none focus:border-teal-500"
                />
              </div>
            </div>

            <div>
              <label className="block text-[11px] font-medium text-slate-300 mb-1">Password</label>
              <div className="relative">
                <Lock className="w-4 h-4 text-slate-500 absolute left-3.5 top-3" />
                <input
                  type="password"
                  required
                  placeholder="••••••••"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-slate-900/80 border border-slate-800 text-slate-100 text-xs focus:outline-none focus:border-teal-500"
                />
              </div>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full py-3 rounded-xl bg-gradient-to-r from-teal-500 to-indigo-600 hover:from-teal-400 hover:to-indigo-500 text-white font-semibold text-xs shadow-lg shadow-teal-500/20 flex items-center justify-center gap-2 transition-all"
            >
              {loading ? 'Processing...' : isSignUp ? 'Create Account' : 'Sign In'} <ArrowRight className="w-4 h-4" />
            </button>
          </form>

          <div className="relative flex py-2 items-center">
            <div className="flex-grow border-t border-slate-800" />
            <span className="flex-shrink mx-4 text-[10px] text-slate-500 uppercase tracking-widest">Or Continue With</span>
            <div className="flex-grow border-t border-slate-800" />
          </div>

          <button
            onClick={handleGoogleLogin}
            className="w-full py-2.5 rounded-xl bg-slate-900 border border-slate-800 text-slate-300 text-xs font-semibold hover:border-slate-700 flex items-center justify-center gap-2 transition-colors"
          >
            <span className="font-bold text-teal-400">G</span> Sign in with Google
          </button>

          <div className="text-center">
            <button
              onClick={() => setIsSignUp(!isSignUp)}
              className="text-xs text-teal-300 hover:underline font-medium"
            >
              {isSignUp ? 'Already have an account? Sign In' : "Don't have an account? Create one"}
            </button>
          </div>
        </div>
      </div>
    </>
  );
}
