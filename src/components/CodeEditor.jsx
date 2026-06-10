import React, { useRef, useEffect } from 'react';

export default function CodeEditor({ code, onChange, logs, error, success, onRun, isRunning }) {
  const textareaRef = useRef(null);

  // Generate line numbers based on the code content
  const lineCount = code.split('\n').length;
  const lineNumbers = Array.from({ length: Math.max(lineCount, 6) }, (_, i) => i + 1);

  // Intercept tab key to insert spaces instead of losing focus
  const handleKeyDown = (e) => {
    if (e.key === 'Tab') {
      e.preventDefault();
      const start = e.target.selectionStart;
      const end = e.target.selectionEnd;
      const val = e.target.value;
      const newVal = val.substring(0, start) + "  " + val.substring(end);
      onChange(newVal);
      
      // Reset cursor position after React update
      setTimeout(() => {
        if (textareaRef.current) {
          textareaRef.current.selectionStart = textareaRef.current.selectionEnd = start + 2;
        }
      }, 0);
    }
  };

  return (
    <div className="editor-wrapper">
      <div className="editor-header">
        <div className="editor-title">
          <span>💻</span>
          <span>main.js</span>
        </div>
        <div className="editor-dots">
          <div className="editor-dot red" />
          <div className="editor-dot yellow" />
          <div className="editor-dot green" />
        </div>
      </div>
      
      <div className="editor-body">
        <div className="editor-gutter">
          {lineNumbers.map(n => (
            <div key={n} style={{ height: '1.5em', lineHeight: '1.5em' }}>{n}</div>
          ))}
        </div>
        
        <textarea
          ref={textareaRef}
          className="editor-textarea"
          value={code}
          onChange={(e) => onChange(e.target.value)}
          onKeyDown={handleKeyDown}
          placeholder="// Escreva seu código aqui..."
          spellCheck="false"
          style={{ height: `${Math.max(lineCount, 10) * 1.5}em`, minHeight: '200px' }}
        />
      </div>

      {/* Action panel inside editor footer */}
      <div style={{ padding: '0.75rem 1rem', background: '#111322', display: 'flex', justifyContent: 'flex-end', borderTop: '1px solid rgba(255, 255, 255, 0.05)' }}>
        <button
          className="cyber-btn cyber-btn-cyan"
          onClick={onRun}
          disabled={isRunning}
          style={{ padding: '0.5rem 1.2rem', fontSize: '0.8rem' }}
        >
          {isRunning ? '⏳ Rodando...' : '▶️ Rodar Testes'}
        </button>
      </div>

      {/* Terminal Console log box */}
      <div className="console-box">
        <div className="console-title">Saída do Terminal</div>
        
        {/* Render console logs */}
        {logs.map((log, index) => (
          <div key={index} className="console-line log">
            <span style={{ color: '#6b7280' }}>&gt;</span> {log}
          </div>
        ))}
        
        {/* Render run success or validation error */}
        {error && (
          <div className="console-line error">
            <span style={{ fontWeight: 'bold' }}>❌ Erro de Validação:</span> {error}
          </div>
        )}
        
        {success && (
          <div className="console-line success">
            <span style={{ fontWeight: 'bold' }}>✅ Sucesso:</span> Todos os testes passaram! Código correto.
          </div>
        )}

        {!error && !success && logs.length === 0 && (
          <div className="console-line info" style={{ color: '#4b5563' }}>
            Nenhum resultado de teste. Clique em "Rodar Testes" para validar seu desafio.
          </div>
        )}
      </div>
    </div>
  );
}
