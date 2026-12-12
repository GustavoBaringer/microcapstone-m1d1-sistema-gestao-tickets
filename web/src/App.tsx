import { useEffect, useRef, useState } from "react"

import { policy } from "@/data/data.ts"
import { resolveRoute, type Route } from "@/lib/resolve-route.ts"

type Screen = "start" | Route

export default function App() {
  const [screen, setScreen] = useState<Screen>("start")
  const exchangeButtonRef = useRef<HTMLButtonElement>(null)
  const headingRef = useRef<HTMLHeadingElement>(null)
  const previousScreen = useRef<Screen>("start")

  useEffect(() => {
    if (previousScreen.current !== screen) {
      if (screen === "start") exchangeButtonRef.current?.focus()
      else headingRef.current?.focus()
      previousScreen.current = screen
    }
  }, [screen])

  function chooseRoute(value: string) {
    setScreen(resolveRoute(value))
  }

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

          {screen === "start" ? (
            <div className="prompt-state">
              <div className="prompt-symbol" aria-hidden="true">
                <span className="symbol-page" /><span className="symbol-line symbol-line-one" /><span className="symbol-line symbol-line-two" />
              </div>
              <div className="prompt-copy">
                <h2>Por onde começo?</h2>
                <p>Escolha uma opção para ver uma orientação fictícia.</p>
              </div>
              <div className="flow-actions">
                <button ref={exchangeButtonRef} className="flow-button" type="button" onClick={() => chooseRoute("exchange")}>
                  Como funciona a troca?
                  <span className="button-arrow" aria-hidden="true">→</span>
                </button>
                <button className="human-button" type="button" onClick={() => chooseRoute("human")}>
                  Falar com uma pessoa
                </button>
              </div>
            </div>
          ) : screen === "exchange" ? (
            <div className="answer-state" aria-live="polite">
              <h2 ref={headingRef} className="answer-label" tabIndex={-1}><span className="answer-check" aria-hidden="true">✓</span> ORIENTAÇÃO SOBRE TROCAS</h2>
              <p className="answer-text">{policy.response}</p>
              <div className="source-card" aria-label="Origem da orientação">
                <span className="source-icon" aria-hidden="true">i</span>
                <div className="source-details">
                  <span className="source-name">{policy.source}</span>
                  <span className="source-meta"><span>{policy.id}</span><span className="meta-divider" /><span>Versão <span>{policy.version}</span></span></span>
                </div>
                <span className="source-status">FICTÍCIA</span>
              </div>
              <div className="flow-actions flow-actions-response">
                <button className="back-button" type="button" onClick={() => setScreen("start")}>
                  <span aria-hidden="true">←</span> Voltar ao início
                </button>
                <button className="human-button" type="button" onClick={() => chooseRoute("human")}>
                  Falar com uma pessoa
                </button>
              </div>
            </div>
          ) : (
            <div className="answer-state human-state" aria-live="polite">
              <p className="answer-label"><span className="human-indicator" aria-hidden="true" /> ATENDIMENTO SIMULADO</p>
              <h2 ref={headingRef} className="human-title" tabIndex={-1}>Atendimento humano simulado</h2>
              <p className="human-copy">Em uma operação real, este caso seria direcionado ao suporte humano.</p>
              <button className="back-button" type="button" onClick={() => setScreen("start")}>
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
