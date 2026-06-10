import React from 'react';
import { useGame } from '../context/GameContext';

export default function Badge() {
  const { unlockedBadges, allBadges } = useGame();

  return (
    <div>
      <h3 className="sidebar-card-title">
        <span>🏆</span> Conquistas ({unlockedBadges.length}/{allBadges.length})
      </h3>
      <div className="badge-grid">
        {allBadges.map((badge) => {
          const isUnlocked = unlockedBadges.includes(badge.id);
          return (
            <div
              key={badge.id}
              className={`badge-item ${isUnlocked ? 'unlocked' : ''}`}
              title={`${badge.name}: ${badge.desc}`}
            >
              <div className="badge-icon">{badge.icon}</div>
              <div className="badge-name">{badge.name}</div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
