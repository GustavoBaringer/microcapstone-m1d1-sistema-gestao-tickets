import { useEffect, useRef, useState } from "react"

import { policy } from "@/data/data.ts"

export default function App() {
  const [showAnswer, setShowAnswer] = useState(false)
  const triggerRef = useRef<HTMLButtonElement>(null)
  const wasShowingAnswer = useRef(false)

  useEffect(() => {
    if (wasShowingAnswer.current && !showAnswer) triggerRef.current?.focus()
    wasShowingAnswer.current = showAnswer
  }, [showAnswer])

  return (
    <div className="app-shell">
      <header className="topbar">
        <a className="wordmark" href="#inicio" aria-label="Início da demonstração">
          <span className="mark" aria-hidden="true"><span /></span>
          <span>Atendimento<span className="wordmark-sub"> · demonstração</span></span>
        </a>
        <span className="demo-tag">AMBIENTE DE TESTE</span>
      </header>

      <main id="inicio" className="main-content">
        <section className="intro" aria-labelledby="page-title">
          <p className="eyebrow"><span className="eyebrow-rule" /> ORIENTAÇÃO GUIADA</p>
          <h1 id="page-title">Uma dúvida sobre<br className="desktop-break" /> troca?</h1>
          <p className="intro-copy">Encontre uma orientação simples, com a origem do conteúdo sempre à vista.</p>
          <div className="notice-row" aria-label="Avisos da demonstração">
            <span className="notice"><span className="notice-dot" />Demonstração acadêmica</span>
            <span className="notice">Dados e políticas fictícios</span>
          </div>
        </section>

        <section className="flow-panel" aria-label="Fluxo guiado de troca">
          <div className="panel-topline">
            <span className="step-label"><span className="step-index">01</span> SUA ORIENTAÇÃO</span>
            <span className="privacy-label">SEM DADOS PESSOAIS</span>
          </div>

          {!showAnswer ? (
            <div className="prompt-state">
              <div className="prompt-symbol" aria-hidden="true">
                <span className="symbol-page" /><span className="symbol-line symbol-line-one" /><span className="symbol-line symbol-line-two" />
              </div>
              <div className="prompt-copy">
                <h2>Por onde começo?</h2>
                <p>Escolha uma opção para ver uma orientação fictícia.</p>
              </div>
              <button ref={triggerRef} className="flow-button" type="button" onClick={() => setShowAnswer(true)}>
                Como funciona a troca?
                <span className="button-arrow" aria-hidden="true">→</span>
              </button>
            </div>
          ) : (
            <div className="answer-state" aria-live="polite">
              <p className="answer-label"><span className="answer-check" aria-hidden="true">✓</span> ORIENTAÇÃO SOBRE TROCAS</p>
              <p className="answer-text">{policy.response}</p>
              <div className="source-card" aria-label="Origem da orientação">
                <span className="source-icon" aria-hidden="true">i</span>
                <div className="source-details">
                  <span className="source-name">{policy.source}</span>
                  <span className="source-meta"><span>{policy.id}</span><span className="meta-divider" /><span>Versão <span>{policy.version}</span></span></span>
                </div>
                <span className="source-status">FICTÍCIA</span>
              </div>
              <button className="back-button" type="button" onClick={() => setShowAnswer(false)}>
                <span aria-hidden="true">←</span> Voltar ao início
              </button>
            </div>
          )}
          <div className="panel-footer">
            <span className="footer-mark" aria-hidden="true">!</span>
            <p>Esta é uma simulação. Nenhuma solicitação foi enviada.</p>
          </div>
        </section>

        <footer className="page-footer">
          <span>DEMONSTRAÇÃO DE FLUXO DETERMINÍSTICO</span>
          <span>CONTEÚDO SINTÉTICO · SEM OPERAÇÃO REAL</span>
        </footer>
      </main>
    </div>
  )
}
