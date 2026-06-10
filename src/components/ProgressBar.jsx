import React from 'react';

export default function ProgressBar({ currentStepKey }) {
  // Steps: 'a' (multiple choice), 'b' (blanks), 'c' (code editor)
  const steps = [
    { key: 'a', label: '1. Teoria & Múltipla Escolha' },
    { key: 'b', label: '2. Preenchimento de Lacunas' },
    { key: 'c', label: '3. Desafio de Código' }
  ];

  const getStepClass = (stepKey) => {
    const order = ['a', 'b', 'c'];
    const currentIndex = order.indexOf(currentStepKey);
    const stepIndex = order.indexOf(stepKey);

    if (stepIndex < currentIndex) return 'completed';
    if (stepIndex === currentIndex) return 'current';
    return '';
  };

  const getPercentage = () => {
    if (currentStepKey === 'a') return '10%';
    if (currentStepKey === 'b') return '50%';
    if (currentStepKey === 'c') return '90%';
    return '0%';
  };

  return (
    <div className="progress-container">
      <div className="progress-header">
        <span>Progresso do Desafio</span>
        <span>{getPercentage()} completo</span>
      </div>
      <div className="progress-steps">
        {steps.map((step) => (
          <div
            key={step.key}
            className={`progress-step ${getStepClass(step.key)}`}
            title={step.label}
          />
        ))}
      </div>
    </div>
  );
}
