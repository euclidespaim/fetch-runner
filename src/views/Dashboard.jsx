import React, { useState, useEffect, useRef } from 'react';
import { useGame } from '../context/GameContext';
import { phases } from '../data/phases';
import Badge from '../components/Badge';

export default function Dashboard({ onSelectPhase }) {
  const { completedSubphases, developerMode, activeLevel, setLevel } = useGame();
  const gridRef = useRef(null);
  const [nodeCoords, setNodeCoords] = useState([]);

  // Helper: check if a specific phase is completed
  const isPhaseCompleted = (phaseId) => {
    return ['a', 'b', 'c'].every(key => completedSubphases.includes(`${phaseId}-${key}`));
  };

  // Helper: check if a phase is unlocked
  const isPhaseUnlocked = (phaseId) => {
    if (developerMode) return true;
    if (phaseId === 1) return true;
    return isPhaseCompleted(phaseId - 1);
  };

  // Helper: check if a Level (1, 2, 3) is unlocked
  const isLevelUnlocked = (lvl) => {
    if (developerMode) return true;
    if (lvl === 1) return true;
    
    // Level 2 unlocked if Level 1 is fully completed (phases 1 to 10)
    if (lvl === 2) {
      return Array.from({ length: 10 }, (_, i) => i + 1).every(pid => isPhaseCompleted(pid));
    }
    // Level 3 unlocked if Level 2 is fully completed (phases 11 to 16)
    if (lvl === 3) {
      return Array.from({ length: 6 }, (_, i) => i + 11).every(pid => isPhaseCompleted(pid));
    }
    return false;
  };

  // Filter phases by current active level
  const levelPhases = phases.filter(p => p.level === activeLevel);
  const numRows = Math.ceil(levelPhases.length / 3);

  useEffect(() => {
    // Clear old coords immediately so the line doesn't flash awkwardly when level changes
    setNodeCoords([]);

    const updateCoords = () => {
      if (gridRef.current) {
        const gridRect = gridRef.current.getBoundingClientRect();
        const nodes = gridRef.current.querySelectorAll('.trail-node');
        if (nodes.length === 0) return;
        const coords = Array.from(nodes).map(node => {
          const rect = node.getBoundingClientRect();
          return {
            x: rect.left - gridRect.left + rect.width / 2,
            y: rect.top - gridRect.top + rect.height / 2
          };
        });
        setNodeCoords(coords);
      }
    };

    // Delay measurement slightly to ensure DOM has updated and layout is complete
    const timer = setTimeout(updateCoords, 100);

    let observer;
    if (typeof ResizeObserver !== 'undefined' && gridRef.current) {
      observer = new ResizeObserver(() => {
        requestAnimationFrame(updateCoords);
      });
      observer.observe(gridRef.current);
    }

    window.addEventListener('resize', updateCoords);
    return () => {
      clearTimeout(timer);
      if (observer) observer.disconnect();
      window.removeEventListener('resize', updateCoords);
    };
  }, [levelPhases]);

  const getRowIndex = (index) => {
    return Math.floor(index / 3);
  };

  // Helper to get column index for horizontal serpentine trail (3 per row)
  const getColIndex = (index) => {
    const rowIndex = getRowIndex(index);
    const colPosition = index % 3; // 0, 1, 2
    if (rowIndex % 2 === 0) {
      // Even row: Left to Right
      return colPosition + 1; // 1, 2, 3
    } else {
      // Odd row: Right to Left
      return 3 - colPosition; // 3, 2, 1
    }
  };

  // Compute serpentine coordinates for center points in SVG using smooth bezier curves (in pixels)
  const getSvgPath = () => {
    if (nodeCoords.length === 0) return "";
    let pathData = "";
    const offset = 65; // Outward U-turn control point offset in pixels

    nodeCoords.forEach((coord, index) => {
      const { x, y } = coord;
      if (index === 0) {
        pathData += `M ${x} ${y}`;
      } else {
        const prev = nodeCoords[index - 1];
        const prevRow = getRowIndex(index - 1);
        const currRow = getRowIndex(index);
        
        if (prevRow === currRow) {
          // Horizontal connection on the same row: straight line
          pathData += ` L ${x} ${y}`;
        } else {
          // U-turn transition between different rows
          const isRightSide = prevRow % 2 === 0;
          const sideOffset = isRightSide ? offset : -offset;
          pathData += ` C ${prev.x + sideOffset} ${prev.y}, ${x + sideOffset} ${y}, ${x} ${y}`;
        }
      }
    });
    return pathData;
  };

  return (
    <div className="dashboard-container">
      {/* Left Column: Level tabs + Sinuous Serpentine Map */}
      <section className="map-section">
        
        {/* Level Tabs */}
        <div className="level-tabs" style={{ display: 'flex', gap: '1rem', marginBottom: '1.5rem' }}>
          {[
            { id: 1, name: 'Nível 1', label: '1. Revisão JS' },
            { id: 2, name: 'Nível 2', label: '2. APIs & JSON' },
            { id: 3, name: 'Nível 3', label: '3. Domínio CRUD' }
          ].map(lvl => {
            const unlocked = isLevelUnlocked(lvl.id);
            const active = activeLevel === lvl.id;
            
            let tabClass = "cyber-tab";
            if (active) tabClass += " active";
            if (!unlocked) tabClass += " locked";

            return (
              <button
                key={lvl.id}
                className={tabClass}
                onClick={() => unlocked && setLevel(lvl.id)}
                disabled={!unlocked}
                style={{
                  flex: 1,
                  padding: '0.8rem 1rem',
                  fontSize: '0.9rem',
                  fontWeight: 'bold',
                  background: active ? 'rgba(189, 0, 255, 0.15)' : 'rgba(17, 19, 34, 0.6)',
                  border: '1px solid',
                  borderColor: active ? 'var(--neon-purple)' : (unlocked ? 'rgba(255,255,255,0.1)' : 'rgba(255,255,255,0.03)'),
                  color: active ? 'var(--neon-cyan)' : (unlocked ? 'var(--text-secondary)' : 'var(--text-muted)'),
                  boxShadow: active ? 'var(--glow-purple)' : 'none',
                  cursor: unlocked ? 'pointer' : 'not-allowed',
                  borderRadius: '8px',
                  transition: 'all 0.2s ease',
                  textTransform: 'uppercase',
                  letterSpacing: '0.05em'
                }}
              >
                {unlocked ? '' : '🔒 '} {lvl.label}
              </button>
            );
          })}
        </div>

        <h2 className="map-title" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <span>🗺️ Trilha Sinuosa: {activeLevel === 1 ? 'Revisão JS' : activeLevel === 2 ? 'APIs & JSON' : 'Domínio CRUD'}</span>
          <span style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>{levelPhases.length} Fases</span>
        </h2>

        {/* Serpentine Map Container */}
        <div className="trail-map" style={{ padding: '3rem 1.5rem', minHeight: `${numRows * 220 + 80}px`, position: 'relative' }}>
          
          {/* Serpentine Grid layout */}
          <div ref={gridRef} className="trail-map-grid" style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(3, 1fr)',
            gap: '8rem 2rem',
            width: '100%',
            position: 'relative',
            zIndex: 2
          }}>
             {/* Sinuous SVG connecting lines placed inside the grid to align coords */}
            {levelPhases.length > 0 && nodeCoords.length > 0 && (
              <svg className="trail-line-svg" style={{
                position: 'absolute',
                top: 0,
                left: 0,
                width: '100%',
                height: '100%',
                gridColumn: '1 / -1',
                gridRow: '1 / -1',
                pointerEvents: 'none',
                zIndex: 1
              }}>
                {/* 1. Base wider glowing track */}
                <path d={getSvgPath()} fill="none" stroke="rgba(189, 0, 255, 0.08)" strokeWidth="14" strokeLinecap="round" />
                {/* 2. Thin guide line */}
                <path d={getSvgPath()} fill="none" stroke="rgba(0, 240, 255, 0.25)" strokeWidth="4" strokeLinecap="round" />
                {/* 3. Glowing round footprints / steps */}
                <path d={getSvgPath()} fill="none" stroke="var(--neon-cyan)" strokeWidth="8" strokeDasharray="0 24" strokeLinecap="round" style={{ opacity: 0.9, filter: 'drop-shadow(0 0 3px var(--neon-cyan))' }} />
              </svg>
            )}

            {levelPhases.map((phase, index) => {
              const unlocked = isPhaseUnlocked(phase.id);
              const completed = isPhaseCompleted(phase.id);
              const active = unlocked && !completed;

              let nodeClass = 'locked';
              if (completed) nodeClass = 'completed';
              else if (active) nodeClass = 'active';

              const rowIndex = getRowIndex(index);
              const colIndex = getColIndex(index);

              const handleNodeClick = () => {
                if (unlocked) {
                  onSelectPhase(phase.id);
                }
              };

              return (
                <div
                  key={phase.id}
                  style={{
                    gridRow: rowIndex + 1,
                    gridColumn: colIndex,
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    position: 'relative'
                  }}
                >
                  <button
                    className={`trail-node ${nodeClass}`}
                    onClick={handleNodeClick}
                    disabled={!unlocked}
                    title={phase.title}
                  >
                    {completed ? '✅' : phase.id}
                  </button>
                  <span className={`node-label ${nodeClass}`}>
                    F. {phase.id}: {phase.title}
                  </span>
                </div>
              );
            })}
          </div>

        </div>
      </section>

      {/* Right Column: Information & Badge Showcase */}
      <aside className="sidebar-section">
        <div className="cyber-card purple-accent">
          <h3 className="sidebar-card-title">
            <span>⚙️</span> Modo Instrutor (3º Ano)
          </h3>
          <p style={{ fontSize: '0.9rem', color: 'var(--text-secondary)', lineHeight: '1.5' }}>
            Esta trilha foi dividida em 3 Níveis para suavizar a curva de aprendizado em baby-steps.
          </p>
          <ul style={{ fontSize: '0.85rem', color: 'var(--text-muted)', margin: '0.75rem 0 0 1.2rem', lineHeight: '1.6' }}>
            <li><strong>Nível 1:</strong> Revisão profunda de lógica no Front-end com JS moderno;</li>
            <li><strong>Nível 2:</strong> O "Lado de Lá" - Entendendo APIs, formato JSON, assincronismo e leitura com GET;</li>
            <li><strong>Nível 3:</strong> Hackeando a API - Dominando as operações CRUD de escrita, edição e exclusão.</li>
          </ul>
          {developerMode && (
            <div style={{ marginTop: '1rem', padding: '0.5rem', background: 'rgba(57,255,20,0.1)', border: '1px solid var(--neon-green)', borderRadius: '4px', fontSize: '0.8rem', color: 'var(--neon-green)' }}>
              <strong>🔓 MODO DEV ATIVO:</strong> Todos os caminhos e níveis estão liberados para fins de testes rápidos do instrutor.
            </div>
          )}
        </div>

        <div className="cyber-card">
          <Badge />
        </div>
      </aside>
    </div>
  );
}
