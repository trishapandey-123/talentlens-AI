// src/components/ATSDashboardScreen.tsx
import { useState } from 'react';
import { useQuery, useMutation } from 'convex/react';
import { api } from '../../convex/_generated/api';
import type { ScreenType } from './Sidebar';

interface ATSProps {
  onNavigate: (screen: ScreenType) => void;
  candidateName: string;
  candidateEmail: string;
  setLatestAtsResult: (res: {
    jobTitle: string;
    score: number;
    skillsFound: string[];
    missingSkills: string[];
  } | null) => void;
}

export function ATSDashboardScreen({
  onNavigate,
  candidateName,
  candidateEmail,
  setLatestAtsResult,
}: ATSProps) {
  const [activeTab, setActiveTab] = useState<'Overview' | 'Skill Gaps' | 'Keyword Audit' | 'Resume Format'>('Overview');
  const [resumeText, setResumeText] = useState('');
  const [selectedJobId, setSelectedJobId] = useState<string>('');
  const [applyStatus, setApplyStatus] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const matchedJobs = useQuery(api.screening.matchJobsWithResume, { resumeText });
  const evaluateAndApply = useMutation(api.screening.evaluateAndApply);

  const currentJob =
    matchedJobs?.find((j) => j._id === selectedJobId) ||
    (matchedJobs && matchedJobs.length > 0 ? matchedJobs[0] : null);

  const displayScore = currentJob && resumeText.trim() ? currentJob.matchScore : 0;

  const handleApplyToJob = async () => {
    if (!currentJob) {
      alert('No active jobs found. Please post a job in Recruiter Portal first.');
      return;
    }
    if (!resumeText.trim()) {
      alert('Please paste your resume text before running ATS & applying.');
      return;
    }
    try {
      setIsSubmitting(true);
      const res = await evaluateAndApply({
        jobId: currentJob._id as any,
        candidateName: candidateName || 'Applicant',
        candidateEmail: candidateEmail || 'applicant@example.com',
        resumeText,
      });

      setLatestAtsResult({
        jobTitle: currentJob.title,
        score: res.matchScore,
        skillsFound: res.skillsFound,
        missingSkills: res.missingSkills,
      });
      setApplyStatus(`Application submitted for ${currentJob.title}! Live ATS Score: ${res.matchScore}%`);
    } catch (err: any) {
      alert(err.message);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="flex-1 bg-[#F8FAFC] text-slate-800 flex flex-col min-h-screen">
      {/* Top Header */}
      <header className="bg-white border-b border-slate-200 px-8 py-4 flex flex-wrap items-center justify-between gap-4">
        <div>
          <h2 className="text-sm font-extrabold text-slate-900 tracking-wide uppercase">
            RESUME SCREENING &amp; ATS PARSING
          </h2>
          <p className="text-xs text-slate-500">Automated resume &amp; skill keyword analysis against targeted job description</p>
        </div>

        <div className="flex items-center gap-3">
          <button
            onClick={handleApplyToJob}
            disabled={isSubmitting || !currentJob || !resumeText.trim()}
            className="px-5 py-2 rounded-md bg-[#2563EB] hover:bg-blue-700 disabled:bg-slate-300 text-white text-xs font-bold shadow-xs transition cursor-pointer"
          >
            {isSubmitting ? 'Evaluating...' : 'Run ATS & Submit Application'}
          </button>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 p-8 max-w-6xl w-full mx-auto space-y-6">
        <div className="text-center space-y-3">
          <h1 className="text-xl font-bold text-slate-900">Candidate ATS Qualification Dashboard</h1>

          {/* 4 Sub-tabs */}
          <div className="inline-flex flex-wrap items-center justify-center gap-2">
            {(['Overview', 'Skill Gaps', 'Keyword Audit', 'Resume Format'] as const).map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`px-6 py-1.5 rounded-full text-xs font-semibold border transition cursor-pointer ${
                  activeTab === tab
                    ? 'bg-[#1D3B6C] text-white border-[#1D3B6C] shadow-xs'
                    : 'bg-white text-slate-600 border-slate-200 hover:bg-slate-50'
                }`}
              >
                {tab}
              </button>
            ))}
          </div>
        </div>

        {applyStatus && (
          <div className="bg-emerald-50 border border-emerald-200 text-emerald-800 px-4 py-2.5 rounded-xl text-xs font-semibold text-center">
            ✓ {applyStatus}
          </div>
        )}

        {/* Middle 2 Cards: Left Score Ring + Right JD vs Skills */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Left Score Card */}
          <div className="lg:col-span-4 bg-white rounded-xl border border-slate-200/90 shadow-xs p-6 flex flex-col items-center justify-center text-center">
            <div className="w-32 h-32 rounded-full border-[6px] border-[#1D3B6C] flex items-center justify-center">
              <span className="text-3xl font-extrabold text-slate-900">{displayScore}%</span>
            </div>
            <p className="text-xs text-slate-500 mt-4">
              Role: <strong>{currentJob ? currentJob.title : 'No Job Selected'}</strong>
            </p>
            <span
              className={`mt-3 px-6 py-1.5 rounded-full text-white text-[11px] font-extrabold tracking-wider uppercase ${
                !resumeText.trim() || !currentJob
                  ? 'bg-slate-400'
                  : displayScore >= 50
                  ? 'bg-[#10B981]'
                  : 'bg-amber-500'
              }`}
            >
              {!currentJob
                ? 'NO OPEN JOBS'
                : !resumeText.trim()
                ? 'AWAITING RESUME'
                : displayScore >= 50
                ? 'SHORTLISTED'
                : 'LOW MATCH'}
            </span>
          </div>

          {/* Right JD vs Skills Card */}
          <div className="lg:col-span-8 bg-white rounded-xl border border-slate-200/90 shadow-xs p-6 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h3 className="text-base font-bold text-slate-900">JD vs Skills</h3>
              {matchedJobs && matchedJobs.length > 0 ? (
                <select
                  value={currentJob?._id || ''}
                  onChange={(e) => setSelectedJobId(e.target.value)}
                  className="text-xs border border-slate-200 rounded-lg px-3 py-1.5 bg-slate-50 font-medium text-slate-700"
                >
                  {matchedJobs.map((j) => (
                    <option key={j._id} value={j._id}>
                      {j.title} ({resumeText.trim() ? `${j.matchScore}% Match` : 'Select Role'})
                    </option>
                  ))}
                </select>
              ) : (
                <span className="text-xs text-amber-600 font-semibold">
                  No jobs posted yet — create one in Recruiter Portal
                </span>
              )}
            </div>

            <div className="space-y-3">
              <div className="p-3 rounded-lg border border-slate-200 bg-slate-50/70 text-xs text-slate-700">
                <strong>Matched Skills:</strong>{' '}
                {currentJob && resumeText.trim() && currentJob.skillsFound.length > 0
                  ? currentJob.skillsFound.join(', ')
                  : 'Paste your resume below to detect matched skills'}
              </div>

              <div className="p-3 rounded-lg border border-slate-200 bg-slate-50/70 text-xs text-slate-700">
                <strong>Missing Prerequisites:</strong>{' '}
                {currentJob
                  ? currentJob.missingSkills.length > 0
                    ? currentJob.missingSkills.join(', ')
                    : 'None — all required skills matched!'
                  : 'Select a job posting to view required skills'}
              </div>

              <div>
                <label className="block text-[11px] font-bold text-slate-600 mb-1">
                  Paste Your Resume Text *
                </label>
                <textarea
                  rows={4}
                  value={resumeText}
                  onChange={(e) => setResumeText(e.target.value)}
                  placeholder="Paste your full resume text, technical skills, projects, and experience here..."
                  className="w-full rounded-lg border border-slate-200 p-2.5 text-xs text-slate-700 focus:outline-none focus:border-blue-500"
                />
              </div>
            </div>
          </div>
        </div>

        {/* Recommended Next Step Bar */}
        <div className="bg-white rounded-xl border border-slate-200/90 shadow-xs p-5 flex flex-wrap items-center justify-between gap-4">
          <div>
            <h4 className="text-sm font-bold text-slate-900">Recommended Next Step: Technical Validation Round</h4>
            <p className="text-xs text-slate-500">Proceed to mock interview workspace or review evaluation report</p>
          </div>
          <div className="flex items-center gap-2.5">
            <button
              onClick={() => onNavigate('mock')}
              className="px-4 py-2 rounded-md bg-[#2563EB] hover:bg-blue-700 text-white text-xs font-bold transition cursor-pointer"
            >
              Start Mock
            </button>
            <button
              onClick={() => onNavigate('report')}
              className="px-4 py-2 rounded-md bg-[#2563EB] hover:bg-blue-700 text-white text-xs font-bold transition cursor-pointer"
            >
              View Report
            </button>
          </div>
        </div>
      </main>
    </div>
  );
}