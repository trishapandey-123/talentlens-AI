// src/components/CandidateApplicationForm.tsx
import { useState } from 'react';
import { useQuery, useMutation } from 'convex/react';
import { api } from '../../convex/_generated/api';

export function CandidateApplicationForm() {
  const [candidateName, setCandidateName] = useState('');
  const [candidateEmail, setCandidateEmail] = useState('');
  const [resumeText, setResumeText] = useState('');
  const [selectedJobId, setSelectedJobId] = useState<string>('');
  const [result, setResult] = useState<{
    matchScore: number;
    skillsFound: string[];
    missingSkills: string[];
  } | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Fetch active jobs with live match percentages based on resume input
  const jobs = useQuery(api.screening.matchJobsWithResume, {
    resumeText: resumeText || '',
  });

  const applyMutation = useMutation(api.screening.evaluateAndApply);

  const handleApply = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedJobId) {
      alert('Pehle ek Job select kijiye!');
      return;
    }
    if (!candidateName.trim() || !candidateEmail.trim() || !resumeText.trim()) {
      alert('Kripya saari details aur resume bhariye.');
      return;
    }

    try {
      setIsSubmitting(true);
      const res = await applyMutation({
        jobId: selectedJobId as any,
        candidateName,
        candidateEmail,
        resumeText,
      });

      setResult({
        matchScore: res.matchScore,
        skillsFound: res.skillsFound,
        missingSkills: res.missingSkills,
      });
      alert('Application successfully submit ho gayi!');
    } catch (err: any) {
      console.error(err);
      alert('Application submit karne me error aayi: ' + err.message);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
      {/* Left Column: Candidate Resume & Application Form */}
      <div className="lg:col-span-6 bg-slate-900 border border-slate-800 rounded-xl p-6 shadow-lg">
        <h2 className="text-xl font-bold text-teal-400 mb-1">Apply & Screen Resume</h2>
        <p className="text-sm text-slate-400 mb-5">
          Apni details aur resume paste karein. System instant skills aur match percentage calculate karega.
        </p>

        <form onSubmit={handleApply} className="space-y-4">
          <div>
            <label className="block text-xs font-semibold text-slate-300 uppercase mb-1">
              Select Job Opening
            </label>
            <select
              value={selectedJobId}
              onChange={(e) => setSelectedJobId(e.target.value)}
              className="w-full bg-slate-950 border border-slate-700 rounded-lg p-2.5 text-sm text-slate-100 focus:outline-none focus:border-teal-500"
              required
            >
              <option value="">-- Choose an active job --</option>
              {jobs?.map((job) => (
                <option key={job._id} value={job._id}>
                  {job.title} ({job.location}) {job.deadline ? `- Deadline: ${job.deadline}` : ''}
                </option>
              ))}
            </select>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-semibold text-slate-300 uppercase mb-1">
                Full Name
              </label>
              <input
                type="text"
                placeholder="e.g. Rahul Sharma"
                value={candidateName}
                onChange={(e) => setCandidateName(e.target.value)}
                className="w-full bg-slate-950 border border-slate-700 rounded-lg p-2.5 text-sm text-slate-100 focus:outline-none focus:border-teal-500"
                required
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-300 uppercase mb-1">
                Email Address
              </label>
              <input
                type="email"
                placeholder="e.g. rahul@example.com"
                value={candidateEmail}
                onChange={(e) => setCandidateEmail(e.target.value)}
                className="w-full bg-slate-950 border border-slate-700 rounded-lg p-2.5 text-sm text-slate-100 focus:outline-none focus:border-teal-500"
                required
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-300 uppercase mb-1">
              Resume Text / Skills
            </label>
            <textarea
              rows={8}
              placeholder="Resume text paste karein ya apni skills mention karein (e.g. React, TypeScript, Node.js, Git, Tailwind CSS)..."
              value={resumeText}
              onChange={(e) => setResumeText(e.target.value)}
              className="w-full bg-slate-950 border border-slate-700 rounded-lg p-2.5 text-sm text-slate-100 focus:outline-none focus:border-teal-500"
              required
            />
          </div>

          <button
            type="submit"
            disabled={isSubmitting}
            className="w-full bg-teal-500 hover:bg-teal-400 text-slate-950 font-bold py-2.5 rounded-lg transition disabled:opacity-50"
          >
            {isSubmitting ? 'Evaluating ATS Match...' : 'Submit Application'}
          </button>
        </form>

        {/* Screening Result Card */}
        {result && (
          <div className="mt-6 bg-slate-950 border border-teal-500/40 rounded-lg p-4">
            <div className="flex items-center justify-between mb-3">
              <span className="text-sm font-semibold text-slate-300">Screening Result</span>
              <span className="text-lg font-black text-teal-400">{result.matchScore}% Match</span>
            </div>

            <div className="space-y-2 text-xs">
              <div>
                <span className="text-slate-400 block mb-1">Matched Skills:</span>
                <div className="flex flex-wrap gap-1">
                  {result.skillsFound.length > 0 ? (
                    result.skillsFound.map((s) => (
                      <span key={s} className="bg-emerald-500/20 text-emerald-400 px-2 py-0.5 rounded border border-emerald-500/30">
                        ✓ {s}
                      </span>
                    ))
                  ) : (
                    <span className="text-slate-500">None matched</span>
                  )}
                </div>
              </div>

              <div className="pt-2">
                <span className="text-slate-400 block mb-1">Missing Skills:</span>
                <div className="flex flex-wrap gap-1">
                  {result.missingSkills.length > 0 ? (
                    result.missingSkills.map((s) => (
                      <span key={s} className="bg-rose-500/20 text-rose-400 px-2 py-0.5 rounded border border-rose-500/30">
                        ✗ {s}
                      </span>
                    ))
                  ) : (
                    <span className="text-emerald-400">All required skills present!</span>
                  )}
                </div>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Right Column: Live Matching Job Openings */}
      <div className="lg:col-span-6 bg-slate-900 border border-slate-800 rounded-xl p-6 shadow-lg">
        <h2 className="text-xl font-bold text-slate-200 mb-1">Matching Openings</h2>
        <p className="text-sm text-slate-400 mb-5">
          Jaise-jaise resume likhenge, jobs aapke profile match ke hisaab se rank hongi.
        </p>

        <div className="space-y-3 max-h-[560px] overflow-y-auto pr-1">
          {jobs?.map((job) => (
            <div
              key={job._id}
              onClick={() => setSelectedJobId(job._id)}
              className={`p-4 rounded-lg border transition cursor-pointer ${
                selectedJobId === job._id
                  ? 'bg-slate-800 border-teal-400'
                  : 'bg-slate-950 border-slate-800 hover:border-slate-700'
              }`}
            >
              <div className="flex justify-between items-start mb-2">
                <div>
                  <h3 className="font-semibold text-slate-100">{job.title}</h3>
                  <p className="text-xs text-slate-400">{job.department} • {job.location}</p>
                </div>
                <span className="bg-teal-500/20 text-teal-300 font-bold text-xs px-2.5 py-1 rounded-full border border-teal-500/30">
                  {job.matchScore}% Match
                </span>
              </div>

              <div className="flex flex-wrap gap-3 text-xs text-slate-300 mb-3">
                {job.salary && <span>💰 {job.salary}</span>}
                {job.deadline && <span className="text-amber-400">⏳ Last Date: {job.deadline}</span>}
              </div>

              <div className="flex flex-wrap gap-1">
                {job.requiredSkills.map((sk: string) => (
                  <span key={sk} className="bg-slate-800 text-slate-400 text-[11px] px-2 py-0.5 rounded">
                    {sk}
                  </span>
                ))}
              </div>
            </div>
          ))}
          {(!jobs || jobs.length === 0) && (
            <p className="text-sm text-slate-500 text-center py-8">Koi active jobs nahi mili.</p>
          )}
        </div>
      </div>
    </div>
  );
}