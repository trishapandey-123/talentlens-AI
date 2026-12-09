// src/App.tsx
import { useState } from 'react';
import { Sidebar, type ScreenType } from './components/Sidebar';
import { ApplicantLoginScreen } from './components/ApplicantLoginScreen';
import { ATSDashboardScreen } from './components/ATSDashboardScreen';
import { MockInterviewScreen } from './components/MockInterviewScreen';
import { FinalReportScreen } from './components/FinalReportScreen';
import { RecruiterDashboard } from './components/RecruiterDashboard';

export function App() {
  const [activeScreen, setActiveScreen] = useState<ScreenType>('login');
  const [candidateName, setCandidateName] = useState('');
  const [candidateEmail, setCandidateEmail] = useState('');
  const [latestAtsResult, setLatestAtsResult] = useState<{
    jobTitle: string;
    score: number;
    skillsFound: string[];
    missingSkills: string[];
  } | null>(null);

  if (activeScreen === 'login') {
    return (
      <ApplicantLoginScreen
        onNavigate={setActiveScreen}
        setCandidateName={setCandidateName}
        setCandidateEmail={setCandidateEmail}
      />
    );
  }

  return (
    <div className="flex min-h-screen bg-[#F7F9FC] text-slate-800">
      <Sidebar
        activeScreen={activeScreen}
        setActiveScreen={setActiveScreen}
        candidateName={candidateName}
      />

      {activeScreen === 'ats' && (
        <ATSDashboardScreen
          onNavigate={setActiveScreen}
          candidateName={candidateName}
          candidateEmail={candidateEmail}
          setLatestAtsResult={setLatestAtsResult}
        />
      )}
      {activeScreen === 'mock' && (
        <MockInterviewScreen
          onNavigate={setActiveScreen}
          targetRole={latestAtsResult?.jobTitle}
        />
      )}
      {activeScreen === 'report' && (
        <FinalReportScreen
          candidateName={candidateName}
          latestAtsResult={latestAtsResult}
        />
      )}
      {activeScreen === 'recruiter' && (
        <div className="flex-1 bg-[#F7F9FC] text-slate-800 p-8 overflow-y-auto">
          <RecruiterDashboard />
        </div>
      )}
    </div>
  );
}

export default App;