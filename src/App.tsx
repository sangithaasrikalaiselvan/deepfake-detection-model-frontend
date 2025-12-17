import { useState } from 'react';
import LandingPage from './components/LandingPage';
import ScanPage from './components/ScanPage';

function App() {
  const [currentPage, setCurrentPage] = useState<'landing' | 'scan'>('landing');

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950">
      {currentPage === 'landing' && (
        <LandingPage onLaunch={() => setCurrentPage('scan')} />
      )}
      {currentPage === 'scan' && <ScanPage />}
    </div>
  );
}

export default App;
