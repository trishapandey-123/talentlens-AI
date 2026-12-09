// src/components/RecruiterDashboard.tsx
import { useState } from 'react';
import { useQuery, useMutation } from 'convex/react';
import { api } from '../../convex/_generated/api';

export function RecruiterDashboard() {
  const jobs = useQuery(api.recruiter.getAllJobs);
  const createJobMutation = useMutation(api.recruiter.createJob);

  const [selectedJobId, setSelectedJobId] = useState<string | null>(null);
  const [showPostForm, setShowPostForm] = useState(false);
  const [copied, setCopied] = useState(false);
  const [viewingResume, setViewingResume] = useState<{
    name: string;
    email: string;
    score: number;
    text: string;
    matched: string[];
  } | null>(null);

  // Job Form States
  const [title, setTitle] = useState('');
  const [department, setDepartment] = useState('Engineering');
  const [location, setLocation] = useState('Remote');
  const [experienceLevel, setExperienceLevel] = useState('Entry');
  const [salary, setSalary] = useState('');
  const [deadline, setDeadline] = useState('');
  const [skillsInput, setSkillsInput] = useState('');
  const [description, setDescription] = useState('');
  const [isPosting, setIsPosting] = useState(false);

  const activeJobId = selectedJobId || (jobs && jobs.length > 0 ? jobs[0]._id : null);
  const selectedJob = jobs?.find((j) => j._id === activeJobId);

  const applicants = useQuery(
    api.recruiter.getApplicantsByJob,
    activeJobId ? { jobId: activeJobId as any } : 'skip'
  );

  const topScore = applicants && applicants.length > 0 ? applicants[0].matchScore : 0;
  const avgScore =
    applicants && applicants.length > 0
      ? Math.round(applicants.reduce((acc, a) => acc + a.matchScore, 0) / applicants.length)
      : 0;

  const handleCreateJob = async (e: React.FormEvent) => {
    e.preventDefault();
    const requiredSkills = skillsInput
      .split(',')
      .map((s) => s.trim())
      .filter(Boolean);

    if (requiredSkills.length === 0) {
      alert('Please enter at least one required skill separated by commas.');
      return;
    }

    try {
      setIsPosting(true);
      const newJobId = await createJobMutation({
        title,
        department,
        location,
        description,
        requiredSkills,
        experienceLevel,
        salary: salary || undefined,
        deadline: deadline || undefined,
      });

      setSelectedJobId(newJobId);
      setShowPostForm(false);
      setTitle('');
      setSalary('');
      setDeadline('');
      setSkillsInput('');
      setDescription('');
    } catch (err: any) {
      alert('Error posting job: ' + err.message);
    } finally {
      setIsPosting(false);
    }
  };

  const getScoreTheme = (score: number) => {
    if (score >= 75) {
      return {
        text: 'text-emerald-600',
        bar: 'bg-emerald-500',
        badge: 'bg-emerald-50 border-emerald-200 text-emerald-700',
      };
    }
    if (score >= 45) {
      return {
        text: 'text-amber-600',
        bar: 'bg-amber-500',
        badge: 'bg-amber-50 border-amber-200 text-amber-700',
      };
    }
    return {
      text: 'text-rose-600',
      bar: 'bg-rose-500',
      badge: 'bg-rose-50 border-rose-200 text-rose-700',
    };
  };

  return (
    <div className="space-y-6 text-slate-800">
      {/* Top 4 Pastel KPI Cards (Matching 1st Image) */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        {/* Card 1: Soft Blue */}
        <div className="bg-gradient-to-br from-[#EEF4FF] to-[#F7FAFF] border border-blue-100 rounded-2xl p-5 flex items-start gap-4 shadow-xs">
          <div className="w-10 h-10 rounded-xl bg-blue-100 text-[#1D63ED] flex items-center justify-center text-base shrink-0">
            💼
          </div>
          <div>
            <p className="text-xs font-semibold text-slate-600">Active Job Openings</p>
            <p className="text-2xl font-extrabold text-slate-900 mt-1">{jobs?.length || 0}</p>
            <span className="text-[11px] font-medium text-[#1D63ED] mt-1 inline-block">
              Live on Candidate Feed →
            </span>
          </div>
        </div>

        {/* Card 2: Soft Lavender */}
        <div className="bg-gradient-to-br from-[#F3EFFF] to-[#FAF8FF] border border-indigo-100 rounded-2xl p-5 flex items-start gap-4 shadow-xs">
          <div className="w-10 h-10 rounded-xl bg-indigo-100 text-indigo-600 flex items-center justify-center text-base shrink-0">
            👥
          </div>
          <div>
            <p className="text-xs font-semibold text-slate-600">Applicants Selected (Role)</p>
            <p className="text-2xl font-extrabold text-slate-900 mt-1">{applicants?.length || 0}</p>
            <span className="text-[11px] text-slate-500 mt-1 truncate block max-w-[140px]">
              {selectedJob?.title || 'No role selected'}
            </span>
          </div>
        </div>

        {/* Card 3: Soft Mint Green */}
        <div className="bg-gradient-to-br from-[#EAFBF3] to-[#F6FEFA] border border-emerald-100 rounded-2xl p-5 flex items-start gap-4 shadow-xs">
          <div className="w-10 h-10 rounded-xl bg-emerald-100 text-emerald-600 flex items-center justify-center text-base shrink-0">
            🏆
          </div>
          <div>
            <p className="text-xs font-semibold text-slate-600">Highest ATS Match</p>
            <p className="text-2xl font-extrabold text-[#10B981] mt-1">{topScore}%</p>
            <span className="text-[11px] text-slate-500 mt-1 inline-block">Top Ranked Candidate</span>
          </div>
        </div>

        {/* Card 4: Soft Warm Yellow + Royal Blue CTA */}
        <div className="bg-gradient-to-br from-[#FFF8EA] to-[#FFFDF7] border border-amber-100 rounded-2xl p-5 flex flex-col justify-between shadow-xs">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-amber-100 text-amber-500 flex items-center justify-center text-sm shrink-0">
              ⚡
            </div>
            <p className="text-xs font-semibold text-slate-700">Quick Action</p>
          </div>
          <button
            onClick={() => setShowPostForm(!showPostForm)}
            className="mt-3 w-full bg-[#1D63ED] hover:bg-blue-700 text-white font-bold py-2.5 px-4 rounded-xl text-xs shadow-sm transition-all cursor-pointer"
          >
            {showPostForm ? '✕ Close Job Form' : '+ Post New Job'}
          </button>
        </div>
      </div>

      {/* Collapsible Job Posting Form */}
      {showPostForm && (
        <form
          onSubmit={handleCreateJob}
          className="bg-white border border-blue-200 rounded-2xl p-6 space-y-5 shadow-md"
        >
          <div className="flex justify-between items-center border-b border-slate-100 pb-3">
            <div>
              <h3 className="text-base font-bold text-slate-900">Create New Job Opening</h3>
              <p className="text-xs text-slate-500">
                Required skills are used by the ATS scoring engine to rank candidates
              </p>
            </div>
            <span className="text-xs bg-blue-50 text-[#1D63ED] font-semibold px-3 py-1 rounded-full border border-blue-100">
              Instant Publish
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1.5">Job Title *</label>
              <input
                type="text"
                required
                placeholder="e.g. Frontend React Developer"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                className="w-full bg-slate-50 border border-slate-200 focus:border-[#1D63ED] focus:bg-white focus:outline-none rounded-xl p-2.5 text-xs text-slate-800"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1.5">Salary Package</label>
              <input
                type="text"
                placeholder="e.g. ₹8 - 12 LPA"
                value={salary}
                onChange={(e) => setSalary(e.target.value)}
                className="w-full bg-slate-50 border border-slate-200 focus:border-[#1D63ED] focus:bg-white focus:outline-none rounded-xl p-2.5 text-xs text-slate-800"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1.5">Application Deadline</label>
              <input
                type="date"
                value={deadline}
                onChange={(e) => setDeadline(e.target.value)}
                className="w-full bg-slate-50 border border-slate-200 focus:border-[#1D63ED] focus:bg-white focus:outline-none rounded-xl p-2.5 text-xs text-slate-800"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1.5">Department</label>
              <input
                type="text"
                value={department}
                onChange={(e) => setDepartment(e.target.value)}
                className="w-full bg-slate-50 border border-slate-200 focus:border-[#1D63ED] focus:bg-white focus:outline-none rounded-xl p-2.5 text-xs text-slate-800"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1.5">Location</label>
              <input
                type="text"
                value={location}
                onChange={(e) => setLocation(e.target.value)}
                className="w-full bg-slate-50 border border-slate-200 focus:border-[#1D63ED] focus:bg-white focus:outline-none rounded-xl p-2.5 text-xs text-slate-800"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1.5">Experience Level</label>
              <select
                value={experienceLevel}
                onChange={(e) => setExperienceLevel(e.target.value)}
                className="w-full bg-slate-50 border border-slate-200 focus:border-[#1D63ED] focus:bg-white focus:outline-none rounded-xl p-2.5 text-xs text-slate-800"
              >
                <option value="Entry">Entry Level / Fresher</option>
                <option value="Mid">Mid Level (2-4 yrs)</option>
                <option value="Senior">Senior Level (5+ yrs)</option>
              </select>
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1.5">
              Required Skills (Comma separated) *
            </label>
            <input
              type="text"
              required
              placeholder="e.g. React, TypeScript, Tailwind CSS, Node.js"
              value={skillsInput}
              onChange={(e) => setSkillsInput(e.target.value)}
              className="w-full bg-slate-50 border border-slate-200 focus:border-[#1D63ED] focus:bg-white focus:outline-none rounded-xl p-2.5 text-xs text-slate-800"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1.5">Job Description *</label>
            <textarea
              rows={3}
              required
              placeholder="Describe role responsibilities and tech stack..."
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              className="w-full bg-slate-50 border border-slate-200 focus:border-[#1D63ED] focus:bg-white focus:outline-none rounded-xl p-2.5 text-xs text-slate-800"
            />
          </div>

          <div className="flex justify-end gap-3">
            <button
              type="button"
              onClick={() => setShowPostForm(false)}
              className="px-4 py-2 rounded-xl text-xs font-semibold text-slate-600 hover:bg-slate-100 bg-slate-50 border border-slate-200"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={isPosting}
              className="bg-[#1D63ED] hover:bg-blue-700 text-white font-bold px-6 py-2 rounded-xl text-xs shadow-sm transition cursor-pointer"
            >
              {isPosting ? 'Publishing...' : 'Publish Job Opening'}
            </button>
          </div>
        </form>
      )}

      {/* Split Workspace: Open Positions & ATS Ranked Candidates */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left: Open Positions */}
        <div className="lg:col-span-5 bg-white border border-slate-200/80 rounded-2xl p-5 shadow-xs h-fit">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-2">
              <span className="text-[#1D63ED] text-sm">💼</span>
              <h3 className="text-xs font-extrabold uppercase tracking-wider text-slate-800">
                OPEN POSITIONS ({jobs?.length || 0})
              </h3>
            </div>
            <span className="text-[11px] font-semibold text-[#1D63ED]">Click to inspect pipeline →</span>
          </div>

          <div className="space-y-3">
            {jobs?.map((job) => {
              const isSelected = activeJobId === job._id;
              return (
                <div
                  key={job._id}
                  onClick={() => setSelectedJobId(job._id)}
                  className={`p-4 rounded-xl border transition-all cursor-pointer ${
                    isSelected
                      ? 'bg-blue-50/50 border-[#1D63ED] shadow-xs'
                      : 'bg-white border-slate-200 hover:border-blue-300'
                  }`}
                >
                  <div className="flex justify-between items-start gap-2">
                    <h4 className="font-bold text-slate-900 text-sm">{job.title}</h4>
                    <span className="text-[10px] font-bold uppercase tracking-wider bg-emerald-50 text-emerald-700 border border-emerald-200 px-2.5 py-0.5 rounded-full shrink-0">
                      {job.status}
                    </span>
                  </div>
                  <p className="text-xs text-slate-500 mt-1">
                    {job.department} • {job.location} • {job.experienceLevel}
                  </p>

                  <div className="flex flex-wrap gap-2 mt-3">
                    {job.salary && (
                      <span className="text-[11px] bg-blue-50 text-[#1D63ED] border border-blue-100 px-2.5 py-0.5 rounded-lg font-medium">
                        💰 {job.salary}
                      </span>
                    )}
                    {job.deadline && (
                      <span className="text-[11px] bg-amber-50 text-amber-700 border border-amber-100 px-2.5 py-0.5 rounded-lg font-medium">
                        ⏳ Due: {job.deadline}
                      </span>
                    )}
                  </div>

                  <div className="flex flex-wrap gap-1.5 mt-3 pt-2.5 border-t border-slate-100">
                    {job.requiredSkills.slice(0, 4).map((skill: string) => (
                      <span
                        key={skill}
                        className="text-[10px] bg-slate-100 text-slate-700 font-medium px-2 py-0.5 rounded-md"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              );
            })}

            {(!jobs || jobs.length === 0) && (
              <div className="text-center py-12 px-4 border border-dashed border-slate-200 rounded-xl bg-slate-50/40">
                <div className="w-10 h-10 mx-auto rounded-xl bg-blue-50 text-[#1D63ED] flex items-center justify-center text-lg mb-2">
                  📋
                </div>
                <p className="text-sm font-bold text-slate-800">No active jobs yet</p>
                <p className="text-xs text-slate-500 mt-1">Click &quot;+ Post New Job&quot; above to create one.</p>
              </div>
            )}
          </div>
        </div>

        {/* Right: ATS Ranked Candidates */}
        <div className="lg:col-span-7 bg-white border border-slate-200/80 rounded-2xl p-5 shadow-xs">
          <div className="flex flex-wrap justify-between items-center gap-2 mb-4">
            <div className="flex items-center gap-2">
              <span className="text-[#1D63ED] text-sm">★</span>
              <h3 className="text-xs font-extrabold uppercase tracking-wider text-slate-800">
                ATS RANKED CANDIDATES ({applicants?.length || 0})
              </h3>
              {applicants && applicants.length > 0 && (
                <span className="text-[11px] text-slate-400">• Avg {avgScore}%</span>
              )}
            </div>
            <span className="text-[11px] font-semibold bg-blue-50 text-[#1D63ED] border border-blue-100 px-3 py-1 rounded-full">
              Auto-Sorted by Match %
            </span>
          </div>

          <div className="space-y-4">
            {applicants?.map((app, index) => {
              const theme = getScoreTheme(app.matchScore);
              return (
                <div
                  key={app._id}
                  className="bg-white border border-slate-200 hover:border-blue-300 rounded-xl p-4 space-y-3 shadow-2xs transition-all"
                >
                  <div className="flex justify-between items-start gap-4">
                    <div className="flex items-start gap-3">
                      <span className="text-xs font-extrabold px-2.5 py-1 rounded-lg bg-blue-50 text-[#1D63ED] border border-blue-100">
                        #{index + 1}
                      </span>
                      <div>
                        <h4 className="font-bold text-slate-900 text-sm">{app.candidateName}</h4>
                        <p className="text-xs text-slate-500">{app.candidateEmail}</p>
                      </div>
                    </div>

                    <div className={`px-3 py-1 rounded-xl border text-right ${theme.badge}`}>
                      <span className={`text-base font-black ${theme.text}`}>{app.matchScore}%</span>
                      <span className="block text-[9px] uppercase tracking-wider font-bold">ATS Score</span>
                    </div>
                  </div>

                  <div className="w-full bg-slate-100 h-1.5 rounded-full overflow-hidden">
                    <div
                      className={`h-full rounded-full transition-all duration-500 ${theme.bar}`}
                      style={{ width: `${app.matchScore}%` }}
                    />
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs pt-1">
                    <div className="bg-slate-50 p-2.5 rounded-lg border border-slate-100">
                      <span className="text-[11px] font-semibold text-slate-600 block mb-1.5">
                        Matched Skills ({app.skillsFound.length})
                      </span>
                      <div className="flex flex-wrap gap-1.5">
                        {app.skillsFound.map((s: string) => (
                          <span
                            key={s}
                            className="bg-emerald-50 text-emerald-700 border border-emerald-200 px-2 py-0.5 rounded-md text-[11px] font-medium"
                          >
                            ✓ {s}
                          </span>
                        ))}
                        {app.skillsFound.length === 0 && <span className="text-slate-400">None detected</span>}
                      </div>
                    </div>

                    <div className="bg-slate-50 p-2.5 rounded-lg border border-slate-100">
                      <span className="text-[11px] font-semibold text-slate-600 block mb-1.5">
                        Missing Skills ({app.missingSkills.length})
                      </span>
                      <div className="flex flex-wrap gap-1.5">
                        {app.missingSkills.map((s: string) => (
                          <span
                            key={s}
                            className="bg-rose-50 text-rose-700 border border-rose-200 px-2 py-0.5 rounded-md text-[11px] font-medium"
                          >
                            ✗ {s}
                          </span>
                        ))}
                        {app.missingSkills.length === 0 && (
                          <span className="text-emerald-600 font-semibold">100% Skill Match!</span>
                        )}
                      </div>
                    </div>
                  </div>

                  <div className="pt-1 flex justify-end">
                    <button
                      onClick={() => {
                        setCopied(false);
                        setViewingResume({
                          name: app.candidateName,
                          email: app.candidateEmail,
                          score: app.matchScore,
                          text: app.resumeText,
                          matched: app.skillsFound,
                        });
                      }}
                      className="text-xs bg-blue-50 hover:bg-blue-100 text-[#1D63ED] font-semibold px-3.5 py-1.5 rounded-lg border border-blue-100 transition flex items-center gap-1.5 cursor-pointer"
                    >
                      <span>📄</span> View Full Resume
                    </button>
                  </div>
                </div>
              );
            })}

            {(!applicants || applicants.length === 0) && (
              <div className="text-center py-12 px-4 border border-dashed border-slate-200 rounded-xl bg-slate-50/40">
                <div className="w-10 h-10 mx-auto rounded-xl bg-blue-50 text-[#1D63ED] flex items-center justify-center text-lg mb-2">
                  👥
                </div>
                <p className="text-sm font-bold text-slate-800">No applications received for this role yet</p>
                <p className="text-xs text-slate-500 mt-1">
                  Switch to Candidate Portal to test applying with a resume!
                </p>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Resume Modal */}
      {viewingResume && (
        <div className="fixed inset-0 bg-slate-900/50 backdrop-blur-xs flex items-center justify-center p-4 z-50">
          <div className="bg-white border border-slate-200 rounded-2xl max-w-2xl w-full p-6 space-y-4 shadow-2xl">
            <div className="flex justify-between items-start border-b border-slate-100 pb-4">
              <div>
                <div className="flex items-center gap-2.5">
                  <h3 className="text-lg font-bold text-slate-900">{viewingResume.name}</h3>
                  <span className="text-xs font-bold bg-emerald-50 text-emerald-700 border border-emerald-200 px-2.5 py-0.5 rounded-full">
                    {viewingResume.score}% ATS Match
                  </span>
                </div>
                <p className="text-xs text-slate-500 mt-0.5">{viewingResume.email}</p>
              </div>
              <button
                onClick={() => setViewingResume(null)}
                className="w-8 h-8 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-600 flex items-center justify-center text-sm font-bold"
              >
                ✕
              </button>
            </div>

            <div className="bg-slate-50 border border-slate-200 rounded-xl p-4 max-h-80 overflow-y-auto text-xs text-slate-800 whitespace-pre-wrap font-mono leading-relaxed">
              {viewingResume.text}
            </div>

            <div className="flex justify-between items-center pt-2">
              <button
                onClick={() => {
                  navigator.clipboard.writeText(viewingResume.text);
                  setCopied(true);
                }}
                className="text-xs bg-slate-100 hover:bg-slate-200 text-slate-700 font-semibold px-4 py-2 rounded-xl transition"
              >
                {copied ? '✓ Copied to Clipboard' : '📋 Copy Resume Text'}
              </button>
              <button
                onClick={() => setViewingResume(null)}
                className="bg-[#1D63ED] hover:bg-blue-700 text-white font-bold px-5 py-2 rounded-xl text-xs"
              >
                Done
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}