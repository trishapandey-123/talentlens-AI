// src/components/MockInterviewScreen.tsx
import { useState } from 'react';
import type { ScreenType } from './Sidebar';

interface MockProps {
  onNavigate: (s: ScreenType) => void;
  targetRole?: string;
}

export function MockInterviewScreen({ onNavigate, targetRole }: MockProps) {
  const [response, setResponse] = useState('');
  const [scratchpad, setScratchpad] = useState('');
  const [difficulty, setDifficulty] = useState('Medium');
  const [topic, setTopic] = useState('System Architecture');

  const computedMockScore = response.trim().length > 40 ? Math.min(95, 60 + Math.floor(response.trim().length / 8)) : 0;

  return (
    <div className="flex-1 bg-[#F8FAFC] text-slate-800 flex flex-col min-h-screen">
      <header className="bg-white border-b border-slate-200 px-8 py-4 flex items-center justify-between">
        <div>
          <h2 className="text-sm font-extrabold text-slate-900 uppercase">INTERVIEW PREPARATION</h2>
          <p className="text-xs text-slate-500">Real-time technical probing and evaluation session</p>
        </div>
        <button
          onClick={() => onNavigate('report')}
          className="px-4 py-1.5 rounded-md bg-[#10B981] hover:bg-emerald-600 text-white text-xs font-bold cursor-pointer"
        >
          Complete &amp; View Final Report →
        </button>
      </header>

      <main className="flex-1 p-8 max-w-5xl w-full mx-auto space-y-5">
        <div>
          <h1 className="text-xl font-bold text-slate-900">Technical Mock Interview</h1>
          <p className="text-sm font-medium text-slate-600 mt-0.5">
            Target Role: {targetRole || 'Select a job role in ATS Screening'}
          </p>
        </div>

        {/* Question 1 */}
        <div className="space-y-1.5">
          <label className="text-xs font-bold text-slate-700">Question 1: {topic}</label>
          <div className="bg-white border border-slate-200 rounded-xl px-4 py-3 text-xs text-slate-700 shadow-2xs">
            Describe a challenging technical problem you solved in your recent project, your architectural approach, and how you handled edge cases or scalability.
          </div>
        </div>

        {/* Candidate Response */}
        <div className="space-y-1.5">
          <label className="text-xs font-bold text-slate-700">Candidate Response (STAR Format)</label>
          <textarea
            rows={3}
            value={response}
            onChange={(e) => setResponse(e.target.value)}
            placeholder="Type your Situation, Task, Action, and Result response here..."
            className="w-full bg-white border border-slate-200 rounded-xl px-4 py-3 text-xs text-slate-800 shadow-2xs focus:outline-none focus:border-blue-500"
          />
        </div>

        {/* Instant Evaluation */}
        <div className="space-y-1.5">
          <label className="text-xs font-bold text-slate-700">Instant Evaluation &amp; Feedback</label>
          <div className="bg-white border border-slate-200 rounded-xl px-4 py-3 text-xs text-slate-700 shadow-2xs">
            {response.trim() ? (
              <span>
                <strong>Response Score: {computedMockScore}%</strong> | Word Count: {response.trim().split(/\s+/).length} words |{' '}
                {computedMockScore >= 75
                  ? 'Clear structured explanation.'
                  : 'Add more technical details on implementation and measurable results.'}
              </span>
            ) : (
              <span className="text-slate-400">Enter your response above to generate live feedback.</span>
            )}
          </div>
        </div>

        {/* Controls */}
        <div className="pt-2 space-y-3">
          <div className="flex flex-wrap gap-6">
            <div>
              <span className="block text-[11px] font-bold text-slate-700 mb-1">Difficulty &amp; Topic</span>
              <div className="flex gap-2">
                <select
                  value={difficulty}
                  onChange={(e) => setDifficulty(e.target.value)}
                  className="bg-white border border-slate-200 rounded-full px-4 py-1.5 text-xs"
                >
                  <option>Easy</option>
                  <option>Medium</option>
                  <option>Hard</option>
                </select>
                <select
                  value={topic}
                  onChange={(e) => setTopic(e.target.value)}
                  className="bg-white border border-slate-200 rounded-full px-4 py-1.5 text-xs"
                >
                  <option>System Architecture</option>
                  <option>Frontend &amp; State Management</option>
                  <option>Database &amp; API Design</option>
                </select>
              </div>
            </div>
          </div>
        </div>

        {/* Scratchpad */}
        <div className="space-y-1.5">
          <label className="text-xs font-bold text-slate-700">Candidate Scratchpad / Live Code Snippet (Optional)</label>
          <textarea
            rows={4}
            value={scratchpad}
            onChange={(e) => setScratchpad(e.target.value)}
            placeholder="// Write pseudocode, SQL queries, or architecture notes here..."
            className="w-full bg-white border border-slate-200 rounded-xl p-4 text-xs font-mono text-slate-800 focus:outline-none focus:border-blue-500"
          />
        </div>
      </main>
    </div>
  );
}