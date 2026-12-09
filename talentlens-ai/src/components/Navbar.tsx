// src/components/Navbar.tsx
interface NavbarProps {
  activePortal: 'candidate' | 'recruiter';
  setActivePortal: (portal: 'candidate' | 'recruiter') => void;
}

export function Navbar({ activePortal, setActivePortal }: NavbarProps) {
  return (
    <header className="sticky top-0 z-40 w-full bg-slate-950/80 backdrop-blur-xl border-b border-slate-800/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        {/* Brand Logo */}
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-teal-400 to-emerald-600 flex items-center justify-center shadow-lg shadow-teal-500/20">
            <span className="text-slate-950 font-black text-lg tracking-tighter">TL</span>
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="text-lg font-extrabold bg-gradient-to-r from-white via-slate-200 to-teal-300 bg-clip-text text-transparent">
                TalentLensAI
              </span>
              <span className="text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full bg-teal-500/10 text-teal-400 border border-teal-500/20">
                Smart ATS
              </span>
            </div>
            <p className="text-[11px] text-slate-400 hidden sm:block">
              Real-Time Resume Intelligence & Hiring Engine
            </p>
          </div>
        </div>

        {/* Portal Switcher Pill */}
        <div className="flex items-center bg-slate-900/90 p-1 rounded-xl border border-slate-800 shadow-inner">
          <button
            onClick={() => setActivePortal('candidate')}
            className={`px-4 py-1.5 rounded-lg text-xs sm:text-sm font-semibold transition-all duration-200 flex items-center gap-1.5 ${
              activePortal === 'candidate'
                ? 'bg-gradient-to-r from-teal-500 to-emerald-500 text-slate-950 shadow-md shadow-teal-500/20'
                : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            <span>🎯</span> Candidate Portal
          </button>
          <button
            onClick={() => setActivePortal('recruiter')}
            className={`px-4 py-1.5 rounded-lg text-xs sm:text-sm font-semibold transition-all duration-200 flex items-center gap-1.5 ${
              activePortal === 'recruiter'
                ? 'bg-gradient-to-r from-teal-500 to-emerald-500 text-slate-950 shadow-md shadow-teal-500/20'
                : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            <span>📊</span> Recruiter Portal
          </button>
        </div>
      </div>
    </header>
  );
}