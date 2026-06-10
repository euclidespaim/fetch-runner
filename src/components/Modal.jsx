import React, { useEffect } from 'react';
import confetti from 'canvas-confetti';

export default function Modal({ isOpen, type, title, message, badge, onClose, actionLabel, onAction }) {
  
  useEffect(() => {
    if (isOpen && (type === 'success' || type === 'badge')) {
      // Trigger confetti burst
      const duration = 1.5 * 1000;
      const animationEnd = Date.now() + duration;
      const defaults = { startVelocity: 30, spread: 360, ticks: 60, zIndex: 1100 };

      const randomInRange = (min, max) => Math.random() * (max - min) + min;

      const interval = setInterval(() => {
        const timeLeft = animationEnd - Date.now();

        if (timeLeft <= 0) {
          return clearInterval(interval);
        }

        const particleCount = 50 * (timeLeft / duration);
        // confettis from left and right corners
        confetti({ ...defaults, particleCount, origin: { x: randomInRange(0.1, 0.3), y: Math.random() - 0.2 } });
        confetti({ ...defaults, particleCount, origin: { x: randomInRange(0.7, 0.9), y: Math.random() - 0.2 } });
      }, 250);

      return () => clearInterval(interval);
    }
  }, [isOpen, type]);

  if (!isOpen) return null;

  return (
    <div className="modal-overlay">
      <div className={`modal-content ${type || ''}`}>
        {type === 'badge' && badge && (
          <div className="modal-badge-unlocked">
            {badge.icon}
          </div>
        )}
        
        <h2 className="modal-title">{title}</h2>
        
        <div className="modal-body">
          {message}
          {type === 'badge' && badge && (
            <div style={{ marginTop: '1rem' }}>
              <strong style={{ color: 'var(--neon-purple)', fontSize: '1.2rem' }}>{badge.name}</strong>
              <p style={{ fontStyle: 'italic', fontSize: '0.9rem', marginTop: '0.25rem' }}>{badge.desc}</p>
            </div>
          )}
        </div>
        
        <div className="modal-actions">
          {onAction && actionLabel && (
            <button className="cyber-btn cyber-btn-cyan" onClick={onAction}>
              {actionLabel}
            </button>
          )}
          <button className="cyber-btn cyber-btn-purple" onClick={onClose}>
            Fechar
          </button>
        </div>
      </div>
    </div>
  );
}
