// src/components/Sidebar.tsx
export type ScreenType = 'login' | 'ats' | 'mock' | 'report' | 'recruiter';

interface SidebarProps {
  activeScreen: ScreenType;
  setActiveScreen: (screen: ScreenType) => void;
  candidateName?: string;
}

export function Sidebar({ activeScreen, setActiveScreen, candidateName = '' }: SidebarProps) {
  const navItems: { id: ScreenType; label: string }[] = [
    { id: 'ats', label: 'ATS Screening' },
    { id: 'mock', label: 'Mock Interview' },
    { id: 'report', label: 'Question Kit' },
    { id: 'ats', label: 'Authenticity Check' },
    { id: 'report', label: 'Final Report' },
  ];

  const displayName = candidateName.trim() || 'Applicant';
  const initials = displayName
    .split(' ')
    .filter(Boolean)
    .map((n) => n[0])
    .join('')
    .slice(0, 2)
    .toUpperCase();

  return (
    <aside className="w-64 min-h-screen bg-[#1D3B6C] text-white flex flex-col justify-between shrink-0 select-none">
      <div>
        {/* Brand Header */}
        <div
          onClick={() => setActiveScreen('login')}
          className="px-6 py-5 flex items-center gap-2.5 cursor-pointer border-b border-white/10"
        >
          <div className="w-7 h-7 rounded-lg bg-white flex items-center justify-center shadow-sm">
            <div className="grid grid-cols-2 gap-0.5 w-4 h-4">
              <span className="bg-emerald-500 rounded-xs" />
              <span className="bg-blue-500 rounded-xs" />
              <span className="bg-amber-400 rounded-xs" />
              <span className="bg-rose-500 rounded-xs" />
            </div>
          </div>
          <span className="font-bold text-base tracking-tight">TalentLens AI</span>
        </div>

        {/* Profile Avatar Block */}
        <div className="py-7 px-6 flex flex-col items-center border-b border-white/10">
          <div className="w-20 h-20 rounded-full bg-slate-300/90 border-4 border-white/20 flex items-center justify-center text-[#1D3B6C] font-extrabold text-xl shadow-inner">
            {initials || 'A'}
          </div>
          <p className="mt-3 text-sm font-semibold text-white text-center">{displayName}</p>
          <span className="text-[11px] text-blue-200/80 mt-0.5">Candidate Portal</span>
        </div>

        {/* Navigation Menu */}
        <nav className="mt-4 px-3 space-y-1">
          {navItems.map((item, idx) => {
            const isActive =
              (idx === 0 && activeScreen === 'ats') ||
              (idx === 1 && activeScreen === 'mock') ||
              (idx === 4 && activeScreen === 'report');

            return (
              <button
                key={item.label}
                onClick={() => setActiveScreen(item.id)}
                className={`w-full flex items-center justify-between px-3.5 py-2.5 rounded-lg text-xs font-medium transition-all cursor-pointer ${
                  isActive
                    ? 'bg-[#13294B] text-white shadow-sm border-l-4 border-emerald-400'
                    : 'text-blue-100/80 hover:bg-white/10 hover:text-white'
                }`}
              >
                <div className="flex items-center gap-3">
                  <span
                    className={`w-3.5 h-3.5 rounded-xs border ${
                      isActive ? 'bg-white border-white' : 'border-blue-200/50 bg-white/10'
                    }`}
                  />
                  <span>{item.label}</span>
                </div>
              </button>
            );
          })}

          {/* Recruiter Live Dashboard Switch */}
          <div className="pt-4 mt-4 border-t border-white/10">
            <button
              onClick={() => setActiveScreen('recruiter')}
              className={`w-full flex items-center gap-3 px-3.5 py-2.5 rounded-lg text-xs font-semibold transition-all cursor-pointer ${
                activeScreen === 'recruiter'
                  ? 'bg-emerald-500 text-slate-950'
                  : 'bg-white/10 text-emerald-300 hover:bg-white/20'
              }`}
            >
              <span>📊</span>
              <span>Recruiter Live Portal</span>
            </button>
          </div>
        </nav>
      </div>

      {/* Logout */}
      <div className="p-4 border-t border-white/10">
        <button
          onClick={() => setActiveScreen('login')}
          className="w-full flex items-center gap-3 px-3.5 py-2 rounded-lg text-xs font-medium text-blue-100/80 hover:bg-white/10 hover:text-white transition cursor-pointer"
        >
          <span className="w-3.5 h-3.5 bg-white/80 rounded-xs inline-block" />
          <span>Logout</span>
        </button>
      </div>
    </aside>
  );
}