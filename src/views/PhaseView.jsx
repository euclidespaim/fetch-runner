import React, { useState, useEffect } from 'react';
import { useGame } from '../context/GameContext';
import { executeChallenge } from '../utils/codeRunner';
import ProgressBar from '../components/ProgressBar';
import CodeEditor from '../components/CodeEditor';
import Modal from '../components/Modal';

export default function PhaseView({ phase, onGoHome }) {
  const { completeSubphase, registerAttempt, subphaseAttempts } = useGame();
  
  const [currentStep, setCurrentStep] = useState('a'); // 'a', 'b', 'c'
  
  // Subphase A: Choice State
  const [selectedChoice, setSelectedChoice] = useState(null);
  const [choiceChecked, setChoiceChecked] = useState(false);
  const [choiceError, setChoiceError] = useState(false);

  // Subphase B: Blanks State
  const [blankInputs, setBlankInputs] = useState({});
  const [blanksChecked, setBlanksChecked] = useState(false);
  const [blanksValidation, setBlanksValidation] = useState(null); // { 0: true, 1: false, allCorrect: false }

  // Subphase C: Coding State
  const [studentCode, setStudentCode] = useState(phase.challenges.c.initialCode || '');
  const [isRunning, setIsRunning] = useState(false);
  const [consoleLogs, setConsoleLogs] = useState([]);
  const [consoleError, setConsoleError] = useState(null);
  const [codeSuccess, setCodeSuccess] = useState(false);
  const [showHint, setShowHint] = useState(false);
  const [isShaking, setIsShaking] = useState(false);

  // Modal State
  const [modalOpen, setModalOpen] = useState(false);
  const [modalConfig, setModalConfig] = useState({ type: '', title: '', message: '', badge: null });

  // Refs for handling shake feedback timeout
  const shakeTimeoutRef = React.useRef(null);

  // Helper to trigger sensory feedback (shake and vibration) on consecutive errors
  const triggerShake = () => {
    if (shakeTimeoutRef.current) clearTimeout(shakeTimeoutRef.current);
    setIsShaking(false);
    if (navigator.vibrate) {
      navigator.vibrate(200);
    }
    setTimeout(() => {
      setIsShaking(true);
      shakeTimeoutRef.current = setTimeout(() => {
        setIsShaking(false);
      }, 450);
    }, 20);
  };

  // Helper to retry the current subphase on failure, resetting local fields but keeping attempt counts
  const handleRetry = () => {
    setModalOpen(false);
    if (currentStep === 'a') {
      setSelectedChoice(null);
      setChoiceChecked(false);
      setChoiceError(false);
    } else if (currentStep === 'b') {
      setBlanksChecked(false);
      setBlanksValidation(null);
    }
  };

  // Reset states when phase changes or step changes
  useEffect(() => {
    setSelectedChoice(null);
    setChoiceChecked(false);
    setChoiceError(false);
    setBlankInputs({});
    setBlanksChecked(false);
    setBlanksValidation(null);
    setStudentCode(phase.challenges.c.initialCode || '');
    setConsoleLogs([]);
    setConsoleError(null);
    setCodeSuccess(false);
    setShowHint(false);
    setIsShaking(false);
    if (shakeTimeoutRef.current) clearTimeout(shakeTimeoutRef.current);
  }, [phase.id, currentStep]);

  // Handle Multiple Choice Verification
  const handleCheckChoice = () => {
    if (selectedChoice === null) return;
    
    const challenge = phase.challenges.a;
    const isCorrect = selectedChoice === challenge.correctAnswer;
    
    setChoiceChecked(true);
    registerAttempt(phase.id, 'a');

    // Calculate XP: 1st try = 50 XP, 2nd try = 30 XP, 3rd+ = 0 XP
    const key = `${phase.id}-a`;
    const attempt = (subphaseAttempts[key] || 0) + 1;
    let xpAwarded = 0;
    if (attempt === 1) xpAwarded = 50;
    else if (attempt === 2) xpAwarded = 30;

    if (isCorrect) {
      setChoiceError(false);
      const badge = completeSubphase(phase.id, 'a', xpAwarded);
      
      setModalConfig({
        type: 'success',
        title: 'Resposta Correta! 🎉',
        message: `${challenge.explanation}\n\nVocê ganhou ${xpAwarded} XP! (Tentativa ${attempt})`,
        badge: badge
      });
      setModalOpen(true);
    } else {
      setChoiceError(true);
      triggerShake();
      
      setModalConfig({
        type: 'error',
        title: 'Resposta Incorreta ❌',
        message: 'Tente novamente! Releia a teoria com calma para entender melhor o conceito.',
        badge: null
      });
      setModalOpen(true);
    }
  };

  // Handle Blank Input Changes
  const handleBlankChange = (index, value) => {
    setBlankInputs(prev => ({
      ...prev,
      [index]: value
    }));
  };

  // Handle Blanks Verification
  const handleCheckBlanks = () => {
    const challenge = phase.challenges.b;
    const validation = { allCorrect: true };
    
    registerAttempt(phase.id, 'b');

    challenge.answers.forEach((expected, index) => {
      const studentVal = (blankInputs[index] || '').trim();
      const isOk = studentVal === expected;
      validation[index] = isOk;
      if (!isOk) validation.allCorrect = false;
    });

    setBlanksChecked(true);
    setBlanksValidation(validation);

    // Calculate XP: 1st try = 50 XP, 2nd try = 35 XP, 3rd try = 20 XP, 4th+ = 0 XP
    const key = `${phase.id}-b`;
    const attempt = (subphaseAttempts[key] || 0) + 1;
    let xpAwarded = 0;
    if (attempt === 1) xpAwarded = 50;
    else if (attempt === 2) xpAwarded = 35;
    else if (attempt === 3) xpAwarded = 20;

    if (validation.allCorrect) {
      const badge = completeSubphase(phase.id, 'b', xpAwarded);
      
      setModalConfig({
        type: 'success',
        title: 'Excelente! Lacunas Preenchidas! 🎯',
        message: `${challenge.explanation}\n\nVocê ganhou ${xpAwarded} XP! (Tentativa ${attempt})`,
        badge: badge
      });
      setModalOpen(true);
    } else {
      triggerShake();

      setModalConfig({
        type: 'error',
        title: 'Algo está errado... 🔍',
        message: 'Algumas lacunas estão incorretas ou incompletas. Corrija os campos em vermelho e valide novamente.',
        badge: null
      });
      setModalOpen(true);
    }
  };

  // Run Code Challenge Validation
  const handleRunCode = async () => {
    setIsRunning(true);
    setConsoleLogs(['Compilando e executando testes no navegador...']);
    setConsoleError(null);
    setCodeSuccess(false);

    registerAttempt(phase.id, 'c');

    const result = await executeChallenge(studentCode, phase.challenges.c.validation);
    
    setIsRunning(false);
    setConsoleLogs(result.logs);

    // Calculate XP: 1st try = 100 XP, 2nd try = 75 XP, 3rd try = 50 XP, 4th try = 25 XP, 5th+ = 0 XP
    const key = `${phase.id}-c`;
    const attempt = (subphaseAttempts[key] || 0) + 1;
    let xpAwarded = 0;
    if (attempt === 1) xpAwarded = 100;
    else if (attempt === 2) xpAwarded = 75;
    else if (attempt === 3) xpAwarded = 50;
    else if (attempt === 4) xpAwarded = 25;

    if (result.success) {
      setCodeSuccess(true);
      const badge = completeSubphase(phase.id, 'c', xpAwarded);
      
      setModalConfig({
        type: 'success',
        title: 'DESAFIO CONCLUÍDO! 🏆',
        message: `Parabéns! Seu código passou em todos os testes unitários da Fase ${phase.id}!\n\nVocê ganhou ${xpAwarded} XP! (Tentativa ${attempt})`,
        badge: badge
      });
      setModalOpen(true);
    } else {
      setConsoleError(result.error);
      triggerShake();
    }
  };

  // Parse Blanks Code structure to render inputs inline
  const renderBlanksMarkup = () => {
    const challenge = phase.challenges.b;
    const codeText = challenge.code;
    
    const parts = codeText.split(/\[INPUT_\d+\]/g);
    const matches = [...codeText.matchAll(/\[INPUT_(\d+)\]/g)].map(m => parseInt(m[1], 10));

    return (
      <div className="fill-blanks-container">
        {parts.map((part, index) => {
          const isLast = index === parts.length - 1;
          if (isLast) return <span key={index}>{part}</span>;
          
          const inputIndex = matches[index];
          const isCorrect = blanksValidation && blanksValidation[inputIndex] === true;
          const isIncorrect = blanksValidation && blanksValidation[inputIndex] === false;
          
          let inputClass = "blank-input";
          if (isCorrect) inputClass += " correct";
          if (isIncorrect) inputClass += " incorrect";

          return (
            <React.Fragment key={index}>
              <span>{part}</span>
              <input
                type="text"
                className={inputClass}
                value={blankInputs[inputIndex] || ''}
                onChange={(e) => handleBlankChange(inputIndex, e.target.value)}
                style={{ width: `${Math.max((blankInputs[inputIndex] || '').length * 8 + 30, 60)}px` }}
                disabled={blanksValidation?.allCorrect}
                spellCheck="false"
              />
            </React.Fragment>
          );
        })}
      </div>
    );
  };

  const handleNextStep = () => {
    setModalOpen(false);
    if (currentStep === 'a') setCurrentStep('b');
    else if (currentStep === 'b') setCurrentStep('c');
    else if (currentStep === 'c') onGoHome(); // Return to dashboard
  };

  return (
    <div className="phase-page-container">
      <div className="phase-workspace">
        
        {/* Left Panel: Theory and Instructions */}
        <div className="workspace-panel">
          <div className="panel-header">
            <div className="panel-subtitle">Fase {phase.id} / Subfase {currentStep.toUpperCase()}</div>
            <h2 className="panel-title">{phase.title}</h2>
          </div>
          
          <div className="theory-content">
            <div dangerouslySetInnerHTML={{ __html: phase.theory }} />
            
            {currentStep === 'c' && (
              <>
                <div className="theory-note" style={{ marginTop: '1.5rem' }}>
                  <strong style={{ color: 'var(--neon-cyan)' }}>📝 Instruções do Desafio de Código:</strong>
                  <p style={{ marginTop: '0.5rem', whiteSpace: 'pre-line' }}>{phase.challenges.c.instructions}</p>
                </div>
                
                {phase.challenges.c.hint && (
                  <div style={{ marginTop: '1rem' }}>
                    <button 
                      className="cyber-btn cyber-btn-purple" 
                      onClick={() => setShowHint(!showHint)}
                      style={{ padding: '0.4rem 0.8rem', fontSize: '0.75rem', height: 'auto' }}
                    >
                      {showHint ? '👁️ Ocultar Dica' : '💡 Mostrar Dica'}
                    </button>
                    {showHint && (
                      <div className="theory-note" style={{ borderColor: 'var(--neon-yellow)', background: 'rgba(255, 230, 0, 0.05)', marginTop: '0.5rem' }}>
                        <strong style={{ color: 'var(--neon-yellow)' }}>💡 Dica de Resolução:</strong>
                        <p style={{ marginTop: '0.25rem', fontSize: '0.85rem', color: 'var(--text-secondary)' }}>
                          {phase.challenges.c.hint}
                        </p>
                      </div>
                    )}
                  </div>
                )}
              </>
            )}
          </div>

          <ProgressBar currentStepKey={currentStep} />
        </div>

        {/* Right Panel: Challenge Interaction Area */}
        <div className="workspace-panel">
          <div className="panel-header">
            <div className="panel-subtitle">Desafio da Subfase</div>
            <h2 className="panel-title">
              {currentStep === 'a' && 'Escolha a Alternativa'}
              {currentStep === 'b' && 'Preencha as Lacunas'}
              {currentStep === 'c' && 'Editor de Código'}
            </h2>
          </div>

          <div className={`challenge-box ${isShaking ? 'shake-effect' : ''}`}>
            
            {/* SUBPHASE A: MULTIPLE CHOICE */}
            {currentStep === 'a' && (
              <div className="multiple-choice-container">
                <p style={{ color: 'var(--text-secondary)', marginBottom: '1rem', fontWeight: 500 }}>
                  {phase.challenges.a.question}
                </p>
                {phase.challenges.a.options.map((option, idx) => {
                  let optClass = 'choice-option';
                  if (selectedChoice === idx) optClass += ' selected';
                  
                  if (choiceChecked) {
                    if (idx === phase.challenges.a.correctAnswer) optClass += ' correct';
                    else if (selectedChoice === idx) optClass += ' incorrect';
                  }

                  return (
                    <button
                      key={idx}
                      className={optClass}
                      onClick={() => !choiceChecked && setSelectedChoice(idx)}
                      disabled={choiceChecked}
                    >
                      <div className="choice-badge">
                        {String.fromCharCode(65 + idx)}
                      </div>
                      <span>{option}</span>
                    </button>
                  );
                })}
              </div>
            )}

            {/* SUBPHASE B: FILL-IN-THE-BLANKS */}
            {currentStep === 'b' && (
              <div>
                <p style={{ color: 'var(--text-secondary)', marginBottom: '1rem', fontWeight: 500 }}>
                  {phase.challenges.b.question}
                </p>
                {renderBlanksMarkup()}
              </div>
            )}

            {/* SUBPHASE C: CODE RUNNER EDITOR */}
            {currentStep === 'c' && (
              <CodeEditor
                code={studentCode}
                onChange={setStudentCode}
                logs={consoleLogs}
                error={consoleError}
                success={codeSuccess}
                onRun={handleRunCode}
                isRunning={isRunning}
              />
            )}

            {/* FOOTER ACTIONS FOR SUBPHASES A AND B */}
            {currentStep !== 'c' && (
              <div style={{ display: 'flex', justifyContent: 'flex-end', marginTop: '1.5rem' }}>
                {currentStep === 'a' && (
                  <button
                    className="cyber-btn cyber-btn-cyan"
                    disabled={selectedChoice === null || choiceChecked && !choiceError}
                    onClick={handleCheckChoice}
                  >
                    Verificar Resposta
                  </button>
                )}
                
                {currentStep === 'b' && (
                  <button
                    className="cyber-btn cyber-btn-cyan"
                    disabled={blanksChecked && blanksValidation?.allCorrect}
                    onClick={handleCheckBlanks}
                  >
                    Validar Lacunas
                  </button>
                )}
              </div>
            )}

          </div>
        </div>

      </div>

      {/* POPUP FEEDBACK MODAL (CONFETTI / BADGES / ERRORS) */}
      <Modal
        isOpen={modalOpen}
        type={modalConfig.type}
        title={modalConfig.title}
        message={modalConfig.message}
        badge={modalConfig.badge}
        onClose={modalConfig.type === 'error' ? handleRetry : () => setModalOpen(false)}
        actionLabel={
          modalConfig.type === 'success' 
            ? (currentStep === 'c' ? 'Concluir Fase 🏁' : 'Avançar ➡️')
            : 'Tentar Novamente 🔄'
        }
        onAction={modalConfig.type === 'success' ? handleNextStep : handleRetry}
      />
    </div>
  );
}
