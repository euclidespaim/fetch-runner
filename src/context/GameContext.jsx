import React, { createContext, useContext, useState, useEffect } from 'react';

const GameContext = createContext();

const BADGES = [
  { id: 'welcome', name: 'Primeiro Passo', desc: 'Começou a trilha do FetchRunner!', icon: '⚡' },
  { id: 'js-master', name: 'Mestre do JS', desc: 'Completou a revisão de JavaScript moderno (Nível 1).', icon: '⚛️' },
  { id: 'node-pioneer', name: 'Explorador de APIs', desc: 'Completou o módulo de APIs & JSON (Nível 2).', icon: '🚀' },
  { id: 'async-ninja', name: 'Ninja Assíncrono', desc: 'Dominou Promises, chamadas Fetch e assincronismo.', icon: '🥷' },
  { id: 'fs-wizard', name: 'Explorador JSON', desc: 'Dominou o formato JSON e o simulador json-server.', icon: '📁' },
  { id: 'http-architect', name: 'Arquiteto Web', desc: 'Completou a trilha e dominou a integração com APIs REST.', icon: '🌐' }
];

export const GameProvider = ({ children }) => {
  const [xp, setXp] = useState(0);
  const [streak, setStreak] = useState(1);
  const [lastActiveDate, setLastActiveDate] = useState(null);
  const [completedSubphases, setCompletedSubphases] = useState([]); // ex: ['1-a', '1-b']
  const [unlockedBadges, setUnlockedBadges] = useState([]); // ex: ['welcome']
  const [currentPhaseId, setCurrentPhaseId] = useState(1);
  const [subphaseAttempts, setSubphaseAttempts] = useState({});
  const [developerMode, setDeveloperMode] = useState(false);
  const [activeLevel, setActiveLevel] = useState(1);

  // Load state from localStorage on mount
  useEffect(() => {
    const savedXp = localStorage.getItem('nq_xp');
    const savedStreak = localStorage.getItem('nq_streak');
    const savedLastActive = localStorage.getItem('nq_last_active');
    const savedSubphases = localStorage.getItem('nq_subphases');
    const savedBadges = localStorage.getItem('nq_badges');
    const savedPhaseId = localStorage.getItem('nq_current_phase');
    const savedLevel = localStorage.getItem('nq_active_level');

    if (savedXp) setXp(parseInt(savedXp, 10));
    if (savedStreak) setStreak(parseInt(savedStreak, 10));
    if (savedLastActive) setLastActiveDate(savedLastActive);
    if (savedSubphases) setCompletedSubphases(JSON.parse(savedSubphases));
    if (savedBadges) setUnlockedBadges(JSON.parse(savedBadges));
    if (savedPhaseId) setCurrentPhaseId(parseInt(savedPhaseId, 10));
    if (savedLevel) setActiveLevel(parseInt(savedLevel, 10));

    const today = new Date().toDateString();
    if (savedLastActive && savedLastActive !== today) {
      const yesterday = new Date();
      yesterday.setDate(yesterday.getDate() - 1);
      if (savedLastActive === yesterday.toDateString()) {
        const newStreak = parseInt(savedStreak || '1', 10) + 1;
        setStreak(newStreak);
        localStorage.setItem('nq_streak', newStreak.toString());
      } else {
        setStreak(1);
        localStorage.setItem('nq_streak', '1');
      }
    }
    setLastActiveDate(today);
    localStorage.setItem('nq_last_active', today);
  }, []);

  const saveState = (key, value) => {
    localStorage.setItem(key, typeof value === 'string' ? value : JSON.stringify(value));
  };

  const addXp = (amount) => {
    setXp(prev => {
      const next = prev + amount;
      saveState('nq_xp', next.toString());
      return next;
    });
  };

  const registerAttempt = (phaseId, subphaseKey) => {
    const key = `${phaseId}-${subphaseKey}`;
    setSubphaseAttempts(prev => ({
      ...prev,
      [key]: (prev[key] || 0) + 1
    }));
  };

  const toggleDeveloperMode = () => {
    setDeveloperMode(prev => !prev);
  };

  const setLevel = (lvl) => {
    setActiveLevel(lvl);
    saveState('nq_active_level', lvl.toString());
  };

  const unlockBadge = (badgeId) => {
    if (unlockedBadges.includes(badgeId)) return null;
    
    const badge = BADGES.find(b => b.id === badgeId);
    if (badge) {
      setUnlockedBadges(prev => {
        const next = [...prev, badgeId];
        saveState('nq_badges', next);
        return next;
      });
      return badge;
    }
    return null;
  };

  const completeSubphase = (phaseId, subphaseKey, xpGained) => {
    const key = `${phaseId}-${subphaseKey}`;
    let newlyUnlockedBadge = null;

    if (completedSubphases.includes(key)) {
      return null;
    }

    const updatedSubphases = [...completedSubphases, key];
    setCompletedSubphases(updatedSubphases);
    saveState('nq_subphases', updatedSubphases);

    addXp(xpGained);

    // Welcome Badge
    if (updatedSubphases.length === 1) {
      newlyUnlockedBadge = unlockBadge('welcome');
    }
    
    // Nível 1 Complete check (Phases 1 to 10 completed)
    const level1Phases = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];
    const isL1Done = level1Phases.every(pid => 
      ['a', 'b', 'c'].every(s => updatedSubphases.includes(`${pid}-${s}`))
    );
    if (isL1Done) {
      const b = unlockBadge('js-master');
      if (b) newlyUnlockedBadge = b;
    }

    // Nível 2 Complete check (Phases 11 to 16 completed)
    const level2Phases = [11, 12, 13, 14, 15, 16];
    const isL2Done = level2Phases.every(pid => 
      ['a', 'b', 'c'].every(s => updatedSubphases.includes(`${pid}-${s}`))
    );
    if (isL2Done) {
      const b = unlockBadge('node-pioneer');
      if (b) newlyUnlockedBadge = b;
    }

    // Async Ninja check (Phases 14, 15, 17, 18 completed)
    const asyncPhases = [14, 15, 17, 18];
    const isAsyncDone = asyncPhases.every(pid => 
      ['a', 'b', 'c'].every(s => updatedSubphases.includes(`${pid}-${s}`))
    );
    if (isAsyncDone) {
      const b = unlockBadge('async-ninja');
      if (b) newlyUnlockedBadge = b;
    }

    // JSON Explorer check (Phases 11, 13 completed)
    const jsonPhases = [11, 13];
    const isJSONDone = jsonPhases.every(pid => 
      ['a', 'b', 'c'].every(s => updatedSubphases.includes(`${pid}-${s}`))
    );
    if (isJSONDone) {
      const b = unlockBadge('fs-wizard');
      if (b) newlyUnlockedBadge = b;
    }

    // HTTP Architect check (All 22 phases completed)
    const isAllDone = Array.from({ length: 22 }, (_, i) => i + 1).every(pid =>
      ['a', 'b', 'c'].every(s => updatedSubphases.includes(`${pid}-${s}`))
    );
    if (isAllDone) {
      const b = unlockBadge('http-architect');
      if (b) newlyUnlockedBadge = b;
    }

    return newlyUnlockedBadge;
  };

  const resetProgress = () => {
    localStorage.clear();
    setXp(0);
    setStreak(1);
    setCompletedSubphases([]);
    setUnlockedBadges([]);
    setCurrentPhaseId(1);
    setSubphaseAttempts({});
    setDeveloperMode(false);
    setActiveLevel(1);
    const today = new Date().toDateString();
    setLastActiveDate(today);
    localStorage.setItem('nq_last_active', today);
  };

  return (
    <GameContext.Provider value={{
      xp,
      streak,
      completedSubphases,
      unlockedBadges,
      currentPhaseId,
      subphaseAttempts,
      developerMode,
      activeLevel,
      completeSubphase,
      registerAttempt,
      resetProgress,
      toggleDeveloperMode,
      setLevel,
      unlockBadge,
      allBadges: BADGES
    }}>
      {children}
    </GameContext.Provider>
  );
};

export const useGame = () => {
  const context = useContext(GameContext);
  if (!context) {
    throw new Error('useGame deve ser usado dentro de um GameProvider');
  }
  return context;
};
