// src/components/ApplicantLoginScreen.tsx
import { useState } from 'react';
import type { ScreenType } from './Sidebar';

interface LoginProps {
  onNavigate: (screen: ScreenType) => void;
  setCandidateName: (name: string) => void;
  setCandidateEmail: (email: string) => void;
}

export function ApplicantLoginScreen({ onNavigate, setCandidateName, setCandidateEmail }: LoginProps) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleSignIn = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;

    const cleanName =
      name.trim() ||
      email
        .split('@')[0]
        .replace(/[._]/g, ' ')
        .split(' ')
        .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
        .join(' ');

    setCandidateName(cleanName);
    setCandidateEmail(email.trim());
    onNavigate('ats');
  };

  return (
    <div className="min-h-screen bg-[#F5F7FA] text-slate-800 flex flex-col">
      {/* Top Bar */}
      <header className="max-w-6xl w-full mx-auto px-6 py-6 flex items-center justify-between">
        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-lg bg-white shadow-sm border border-slate-200 flex items-center justify-center">
            <div className="grid grid-cols-2 gap-0.5 w-4 h-4">
              <span className="bg-emerald-500 rounded-xs" />
              <span className="bg-blue-500 rounded-xs" />
              <span className="bg-amber-400 rounded-xs" />
              <span className="bg-rose-500 rounded-xs" />
            </div>
          </div>
          <span className="text-xl font-extrabold text-slate-900 tracking-tight">TalentLens AI</span>
        </div>

        <div className="flex items-center gap-3">
          <button
            onClick={() => onNavigate('ats')}
            className="px-7 py-2 rounded-full bg-[#10B981] hover:bg-emerald-600 text-white text-xs font-bold shadow-sm transition cursor-pointer"
          >
            Candidate Portal
          </button>
          <button
            onClick={() => onNavigate('recruiter')}
            className="px-7 py-2 rounded-full bg-[#2563EB] hover:bg-blue-700 text-white text-xs font-bold shadow-sm transition cursor-pointer"
          >
            Recruiter Portal
          </button>
        </div>
      </header>

      {/* Center White Card */}
      <main className="flex-1 flex items-center justify-center px-4 pb-12">
        <div className="bg-white rounded-2xl shadow-xl shadow-slate-200/80 border border-slate-100 max-w-4xl w-full p-8 sm:p-12 grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
          {/* Left Form */}
          <form onSubmit={handleSignIn} className="md:col-span-6 space-y-4">
            <h1 className="text-2xl font-extrabold text-[#1D70F5] tracking-wide uppercase">
              APPLICANT PORTAL
            </h1>

            <div className="space-y-3">
              <div className="relative">
                <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400 text-xs">🪪</span>
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Full Name"
                  className="w-full pl-9 pr-4 py-2.5 rounded-full border border-slate-200 focus:border-blue-500 focus:outline-none text-xs text-slate-700"
                />
              </div>

              <div className="relative">
                <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400 text-xs">👤</span>
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Email Address"
                  className="w-full pl-9 pr-4 py-2.5 rounded-full border border-blue-200 focus:border-blue-500 focus:outline-none text-xs text-slate-700"
                />
              </div>

              <div className="relative">
                <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400 text-xs">🔒</span>
                <input
                  type="password"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Password"
                  className="w-full pl-9 pr-4 py-2.5 rounded-full border border-slate-200 focus:border-blue-500 focus:outline-none text-xs text-slate-700"
                />
              </div>
            </div>

            <div className="flex items-center justify-between text-[11px] text-slate-500 px-1">
              <label className="flex items-center gap-1.5 cursor-pointer">
                <input type="checkbox" className="rounded border-slate-300" />
                <span>Remember</span>
              </label>
              <span className="text-slate-400">Real-Time ATS Session</span>
            </div>

            <button
              type="submit"
              className="w-full py-2.5 rounded-full bg-[#10B981] hover:bg-emerald-600 text-white font-bold text-xs tracking-wider uppercase shadow-md shadow-emerald-500/20 transition cursor-pointer"
            >
              SIGN IN
            </button>

            <div className="text-center space-y-2.5 pt-2">
              <p className="text-[10px] text-slate-400">Or Continue Directly</p>
              <div className="grid grid-cols-2 gap-2">
                <button
                  type="button"
                  onClick={() => onNavigate('ats')}
                  className="py-2 px-3 rounded bg-slate-800 hover:bg-slate-900 text-white text-[10px] font-semibold cursor-pointer"
                >
                  Open ATS Screening
                </button>
                <button
                  type="button"
                  onClick={() => onNavigate('recruiter')}
                  className="py-2 px-3 rounded bg-[#0077B5] hover:bg-blue-700 text-white text-[10px] font-semibold cursor-pointer"
                >
                  Open Recruiter Dashboard
                </button>
              </div>
            </div>
          </form>

          {/* Right Panel */}
          <div className="md:col-span-6 h-72 sm:h-80 bg-gradient-to-br from-slate-100 via-blue-50 to-emerald-50 rounded-xl border border-slate-200/80 p-6 flex flex-col justify-between">
            <div className="flex items-center justify-between">
              <span className="text-[11px] font-bold text-slate-600 bg-white px-3 py-1 rounded-full shadow-xs">
                Dual-Portal Hiring Engine
              </span>
              <span className="text-xs font-extrabold text-emerald-600">Convex Live</span>
            </div>

            <div className="space-y-3 my-auto">
              <div className="bg-white p-3.5 rounded-xl shadow-xs border border-slate-100">
                <p className="text-xs font-bold text-slate-800">1. Recruiter Posts Job</p>
                <p className="text-[11px] text-slate-500 mt-0.5">
                  Define required skills, salary range, and application deadline.
                </p>
              </div>

              <div className="bg-white p-3.5 rounded-xl shadow-xs border border-slate-100">
                <p className="text-xs font-bold text-slate-800">2. Candidate Smart Apply</p>
                <p className="text-[11px] text-slate-500 mt-0.5">
                  Paste resume text to compute live ATS match percentage and skill gaps.
                </p>
              </div>
            </div>

            <p className="text-[11px] text-slate-500 text-center">
              Sign in with your details or switch directly to Recruiter Portal
            </p>
          </div>
        </div>
      </main>
    </div>
  );
}