// src/components/FinalReportScreen.tsx
interface FinalReportProps {
  candidateName: string;
  latestAtsResult: {
    jobTitle: string;
    score: number;
    skillsFound: string[];
    missingSkills: string[];
  } | null;
}

export function FinalReportScreen({ candidateName, latestAtsResult }: FinalReportProps) {
  const score = latestAtsResult ? latestAtsResult.score : 0;
  const matchedCount = latestAtsResult ? latestAtsResult.skillsFound.length : 0;
  const missingCount = latestAtsResult ? latestAtsResult.missingSkills.length : 0;

  return (
    <div className="flex-1 bg-[#F8FAFC] text-slate-800 flex flex-col min-h-screen">
      <header className="bg-white border-b border-slate-200 px-8 py-4 flex items-center justify-between">
        <div>
          <h2 className="text-sm font-extrabold text-slate-900 uppercase">FINAL REPORT</h2>
          <p className="text-xs text-slate-500">Quantitative performance audit &amp; hiring intelligence report</p>
        </div>
        <button
          onClick={() => window.print()}
          className="px-4 py-1.5 rounded-md bg-[#1D3B6C] text-white text-xs font-bold cursor-pointer"
        >
          Print / Save PDF
        </button>
      </header>

      <main className="flex-1 p-8 max-w-5xl w-full mx-auto space-y-6">
        <h1 className="text-xl font-bold text-slate-900">Comprehensive Evaluation Summary</h1>

        {/* Candidate Summary Header Card */}
        <div className="bg-white rounded-xl border border-slate-200 p-5 flex items-center justify-between shadow-2xs">
          <div>
            <h3 className="text-base font-bold text-slate-900">{candidateName || 'Candidate'}</h3>
            <p className="text-xs text-slate-500 mt-0.5">
              Target Role: {latestAtsResult ? latestAtsResult.jobTitle : 'No application submitted yet'}
            </p>
            <p className="text-[11px] text-slate-400 mt-1">
              Matched Skills: {matchedCount} | Missing Skills: {missingCount}
            </p>
          </div>
          <div className="text-center">
            <span className="text-[10px] font-bold text-slate-500 block">Overall ATS Fit</span>
            <div className="w-16 h-16 mt-1 rounded-full border-4 border-emerald-500 flex items-center justify-center text-emerald-600 font-extrabold text-lg">
              {score}%
            </div>
          </div>
        </div>

        {/* AI Competency Breakdown Card */}
        <div className="bg-white rounded-xl border border-slate-200 p-6 shadow-2xs space-y-4">
          <div>
            <h4 className="text-sm font-bold text-slate-900">ATS Skill &amp; Qualification Breakdown</h4>
            <p className="text-xs text-emerald-600 font-bold mt-0.5">
              {!latestAtsResult
                ? 'Submit an application in ATS Screening to generate your live report'
                : score >= 50
                ? 'SHORTLISTED FOR NEXT ROUND'
                : 'SKILL UPSKILLING RECOMMENDED'}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-center py-2">
            {/* Score Circle */}
            <div className="w-52 h-52 mx-auto rounded-full bg-gradient-to-tr from-blue-100 via-slate-100 to-emerald-100 border-4 border-white shadow-inner flex flex-col items-center justify-center text-center p-4">
              <span className="text-xs font-extrabold text-[#1D3B6C]">ATS Match Index</span>
              <span className="text-3xl font-black text-slate-900 my-1">{score} / 100</span>
              <span className="text-[10px] font-semibold text-slate-700 bg-white px-2.5 py-0.5 rounded-full">
                {latestAtsResult ? latestAtsResult.jobTitle : 'Pending'}
              </span>
            </div>

            {/* Real Skill Breakdown */}
            <div className="space-y-3 text-xs">
              <div className="p-3 rounded-lg bg-slate-50 border border-slate-200">
                <span className="font-bold text-slate-700 block mb-1">Detected Skills ({matchedCount})</span>
                <p className="text-slate-600">
                  {latestAtsResult && latestAtsResult.skillsFound.length > 0
                    ? latestAtsResult.skillsFound.join(', ')
                    : 'No matched skills recorded yet.'}
                </p>
              </div>

              <div className="p-3 rounded-lg bg-slate-50 border border-slate-200">
                <span className="font-bold text-slate-700 block mb-1">Missing Skills ({missingCount})</span>
                <p className="text-slate-600">
                  {latestAtsResult && latestAtsResult.missingSkills.length > 0
                    ? latestAtsResult.missingSkills.join(', ')
                    : 'None'}
                </p>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}