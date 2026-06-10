import React from 'react';
import { useGame } from '../context/GameContext';

export default function Header({ currentView, onGoHome }) {
  const { xp, streak, resetProgress, developerMode, toggleDeveloperMode } = useGame();

  const handleReset = () => {
    if (window.confirm("Deseja realmente reiniciar todo o seu progresso? Isso limpará seus pontos, conquistas e fases concluídas.")) {
      resetProgress();
      if (onGoHome) onGoHome();
    }
  };

  return (
    <header className="hud-header">
      <div className="hud-logo" style={{ cursor: 'pointer' }} onClick={onGoHome}>
        <span style={{ fontSize: '2rem' }}>⚡</span>
        <h1>FetchRunner</h1>
      </div>

      <div className="hud-stats">
        {currentView !== 'dashboard' && (
          <button className="cyber-btn cyber-btn-purple" onClick={onGoHome}>
            ⬅️ Voltar ao Mapa
          </button>
        )}

        <button 
          className={`cyber-btn ${developerMode ? 'cyber-btn-green' : 'cyber-btn-pink'}`}
          onClick={toggleDeveloperMode}
          title="Modo Desenvolvedor (Bypassa todas as travas e níveis)"
          style={{ padding: '0.4rem 0.8rem', fontSize: '0.8rem' }}
        >
          {developerMode ? '🔓 Modo Dev: ON' : '🔒 Modo Dev: OFF'}
        </button>

        <div className="hud-stat-item xp" title="Pontos de Experiência (XP)">
          <span>✨</span>
          <span>{xp} XP</span>
        </div>

        <div className={`hud-stat-item streak ${streak > 0 ? 'active' : ''}`} title="Dias de ofensiva">
          <span>🔥</span>
          <span>{streak} Dias</span>
        </div>

        <button className="cyber-btn cyber-btn-pink" onClick={handleReset} style={{ padding: '0.4rem 0.8rem', fontSize: '0.75rem' }}>
          🔄 Resetar
        </button>
      </div>
    </header>
  );
}
