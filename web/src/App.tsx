import { useEffect, useRef, useState } from "react"

import { catalog, registry } from "@/data/data.ts"
import { resolveRoute, type Resolution, type Topic } from "@/lib/resolve-route.ts"

type Screen = { route: "start" } | Resolution

const topics: { id: Topic; label: string; heading: string }[] = [
  { id: "exchange", label: "Como funciona a troca?", heading: "ORIENTAÇÃO SOBRE TROCAS" },
  { id: "delivery", label: "Como funciona a entrega?", heading: "ORIENTAÇÃO SOBRE ENTREGA" },
  { id: "refund", label: "Como funciona o reembolso?", heading: "ORIENTAÇÃO SOBRE REEMBOLSO" },
]

export default function App() {
  const [screen, setScreen] = useState<Screen>({ route: "start" })
  const firstButtonRef = useRef<HTMLButtonElement>(null)
  const headingRef = useRef<HTMLHeadingElement>(null)
  const previousScreen = useRef<Screen>(screen)

  useEffect(() => {
    if (previousScreen.current !== screen) {
      if (screen.route === "start") firstButtonRef.current?.focus()
      else headingRef.current?.focus()
      previousScreen.current = screen
    }
  }, [screen])

  function choose(value: Topic | "human") {
    setScreen(resolveRoute(value, catalog, registry, Date.now()))
  }

  const policy = screen.route === "orientation" ? screen.policy : null
  const heading = screen.route === "orientation"
    ? topics.find(({ id }) => id === screen.topic)?.heading
    : undefined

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
          <h1 id="page-title">Uma dúvida sobre<br className="desktop-break" /> sua compra?</h1>
          <p className="intro-copy">Encontre uma orientação simples, com a origem do conteúdo sempre à vista.</p>
          <div className="notice-row" aria-label="Avisos da demonstração">
            <span className="notice"><span className="notice-dot" />Demonstração acadêmica</span>
            <span className="notice">Dados e políticas fictícios</span>
          </div>
        </section>

        <section className="flow-panel" aria-label="Fluxo guiado de orientação">
          <div className="panel-topline">
            <span className="step-label"><span className="step-index">01</span> SUA ORIENTAÇÃO</span>
            <span className="privacy-label">SEM DADOS PESSOAIS</span>
          </div>

          {screen.route === "start" ? (
            <div className="prompt-state">
              <div className="prompt-symbol" aria-hidden="true">
                <span className="symbol-page" /><span className="symbol-line symbol-line-one" /><span className="symbol-line symbol-line-two" />
              </div>
              <div className="prompt-copy">
                <h2>Por onde começo?</h2>
                <p>Escolha uma opção para ver uma orientação fictícia.</p>
              </div>
              <div className="flow-actions">
                {topics.map(({ id, label }, index) => (
                  <button
                    key={id}
                    ref={index === 0 ? firstButtonRef : undefined}
                    className={index === 0 ? "flow-button" : "human-button"}
                    type="button"
                    onClick={() => choose(id)}
                  >
                    {label}{index === 0 && <span className="button-arrow" aria-hidden="true">→</span>}
                  </button>
                ))}
                <button className="human-button" type="button" onClick={() => choose("human")}>Falar com uma pessoa</button>
              </div>
            </div>
          ) : policy ? (
            <div className="answer-state" aria-live="polite">
              <h2 ref={headingRef} className="answer-label" tabIndex={-1}><span className="answer-check" aria-hidden="true">✓</span> {heading}</h2>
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
                <button className="back-button" type="button" onClick={() => setScreen({ route: "start" })}><span aria-hidden="true">←</span> Voltar ao início</button>
                <button className="human-button" type="button" onClick={() => choose("human")}>Falar com uma pessoa</button>
              </div>
            </div>
          ) : (
            <div className="answer-state human-state" aria-live="polite">
              <p className="answer-label"><span className="human-indicator" aria-hidden="true" /> ATENDIMENTO SIMULADO</p>
              <h2 ref={headingRef} className="human-title" tabIndex={-1}>Atendimento humano simulado</h2>
              <p className="human-copy">Em uma operação real, este caso seria direcionado ao suporte humano.</p>
              <button className="back-button" type="button" onClick={() => setScreen({ route: "start" })}><span aria-hidden="true">←</span> Voltar ao início</button>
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
