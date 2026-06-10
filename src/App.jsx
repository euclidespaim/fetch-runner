import React, { useState } from 'react';
import { GameProvider } from './context/GameContext';
import { phases } from './data/phases';
import Header from './components/Header';
import Dashboard from './views/Dashboard';
import PhaseView from './views/PhaseView';

// Styling files imports
import './styles/global.css';
import './styles/components.css';
import './styles/pages.css';

function MainAppContent() {
  const [currentView, setCurrentView] = useState('dashboard'); // 'dashboard' | 'phase'
  const [selectedPhaseId, setSelectedPhaseId] = useState(1);

  const handleSelectPhase = (phaseId) => {
    setSelectedPhaseId(phaseId);
    setCurrentView('phase');
  };

  const handleGoHome = () => {
    setCurrentView('dashboard');
  };

  const activePhase = phases.find(p => p.id === selectedPhaseId);

  return (
    <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      <Header currentView={currentView} onGoHome={handleGoHome} />
      
      <main style={{ flex: 1 }}>
        {currentView === 'dashboard' ? (
          <Dashboard onSelectPhase={handleSelectPhase} />
        ) : (
          activePhase && <PhaseView phase={activePhase} onGoHome={handleGoHome} />
        )}
      </main>
    </div>
  );
}

export default function App() {
  return (
    <GameProvider>
      <MainAppContent />
    </GameProvider>
  );
}
