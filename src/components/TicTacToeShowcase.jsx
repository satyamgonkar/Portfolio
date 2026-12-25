import { useState } from 'react'

export function TicTacToeLogo({ size = 44 }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 64 64"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className="ttt-logo-svg"
    >
      <rect width="64" height="64" rx="16" fill="#0A1633" />
      <rect
        x="1.5"
        y="1.5"
        width="61"
        height="61"
        rx="14.5"
        stroke="#38BDF8"
        strokeOpacity="0.48"
        strokeWidth="3"
      />
      {/* 3x3 Grid */}
      <path
        d="M26 14V50M38 14V50M14 26H50M14 38H50"
        stroke="#93C5FD"
        strokeOpacity="0.42"
        strokeWidth="2.4"
        strokeLinecap="round"
      />
      {/* X marks (winning diagonal top-left -> center -> bottom-right) */}
      <path
        d="M16.9 16.9L23.1 23.1M23.1 16.9L16.9 23.1"
        stroke="#38BDF8"
        strokeWidth="3.2"
        strokeLinecap="round"
      />
      <path
        d="M28.9 28.9L35.1 35.1M35.1 28.9L28.9 35.1"
        stroke="#38BDF8"
        strokeWidth="3.2"
        strokeLinecap="round"
      />
      <path
        d="M40.9 40.9L47.1 47.1M47.1 40.9L40.9 47.1"
        stroke="#38BDF8"
        strokeWidth="3.2"
        strokeLinecap="round"
      />
      {/* O marks */}
      <circle cx="44" cy="20" r="3.3" stroke="#FB7185" strokeWidth="2.8" />
      <circle cx="20" cy="44" r="3.3" stroke="#FB7185" strokeWidth="2.8" />
    </svg>
  )
}

export function TicTacToeCardBanner({ project }) {
  return (
    <div className="ttt-card-banner">
      <div className="ttt-banner-top">
        <span className="ttt-banner-badge">{project.badge}</span>
        <span className="ttt-banner-status">
          <span className="ttt-live-dot" /> {project.status}
        </span>
      </div>

      <div className="ttt-banner-brand">
        <TicTacToeLogo size={42} />
        <div className="ttt-banner-copy">
          <span className="ttt-banner-title">Tic Tac Toe in C++</span>
          <span className="ttt-banner-sub">3×3 Console Grid &bull; OOP Class Engine</span>
        </div>
      </div>

      <div className="ttt-banner-bottom">
        <div className="ttt-key-triad" aria-label="Controls: 1 to 9, X versus O, Q to quit">
          <span className="tttk-pill tttk-move">1–9</span>
          <span className="tttk-pill tttk-mode">X vs O</span>
          <span className="tttk-pill tttk-flow">Q / Y / N</span>
        </div>
        <div className="ttt-balance-mini" aria-label="8 winning lines with persistent session scoreboard">
          <div className="ttt-balance-track">
            <span className="ttt-balance-x" style={{ width: '50%' }} />
            <span className="ttt-balance-o" style={{ width: '50%' }} />
          </div>
          <small>8 Win Lines &bull; Scoreboard</small>
        </div>
      </div>
    </div>
  )
}

export function TicTacToeModalContent({ data, onClose }) {
  const cs = data.caseStudy || {}
  const explorerTabs = cs.explorerTabs || []
  const [activeTab, setActiveTab] = useState(explorerTabs[0]?.id || 'controls')
  const selectedTab = explorerTabs.find((t) => t.id === activeTab) || explorerTabs[0]

  return (
    <div className="ttt-modal">
      {/* Cobalt-Indigo Hero Header matching Tic Tac Toe X vs O identity */}
      <div className="ttt-modal-hero">
        <button className="ttt-modal-close" onClick={onClose} aria-label="Close modal">
          ✕
        </button>

        <div className="ttt-modal-brand-row">
          <TicTacToeLogo size={54} />
          <div>
            <div className="ttt-modal-pills">
              <span className="tttm-pill tttm-pill-sky">{data.version || 'C++14'}</span>
              <span className="tttm-pill tttm-pill-glass">Windows &bull; POSIX</span>
              <span className="tttm-pill tttm-pill-glass">Zero External Libs</span>
              <span className="tttm-pill tttm-pill-live">● {data.status || '2-Player'}</span>
            </div>
            <h3 id="modal-title" className="ttt-modal-title">
              {data.title}
            </h3>
            <p className="ttt-modal-subtitle">
              {data.subtitle || 'Two-Player Console Game with OOP Class & Multi-Round Scoreboard'}
            </p>
          </div>
        </div>

        <p className="ttt-modal-lead">{data.body}</p>
      </div>

      {/* Scrollable Body */}
      <div className="ttt-modal-body">
        {/* Quick KPI Strip */}
        {cs.quickStats && cs.quickStats.length > 0 && (
          <div className="ttt-kpi-grid">
            {cs.quickStats.map((item) => (
              <div key={item.label} className="ttt-kpi-card">
                <span className="ttt-kpi-val">{item.value}</span>
                <span className="ttt-kpi-lbl">{item.label}</span>
              </div>
            ))}
          </div>
        )}

        {/* Cell Mapping Rule + Core Mechanics Triad */}
        {cs.mechanics && cs.mechanics.length > 0 && (
          <section className="ttt-section">
            <h4 className="ttt-sec-title">Cell Mapping &amp; Core Game Rules</h4>
            <div className="ttt-formula-card">
              <div className="ttt-formula-top">
                <span>
                  <strong>Cell 1–9</strong> maps via <code>row = (cell - 1) / 3</code> and{' '}
                  <code>col = (cell - 1) % 3</code>
                </span>
                <span className="ttt-formula-note">
                  Starting player alternates every replay round (X → O → X)
                </span>
              </div>
              <div className="ttt-formula-bar" aria-hidden="true">
                <span className="tttfb-x">Player X • Odd Rounds</span>
                <span className="tttfb-o">Player O • Even Rounds</span>
              </div>
            </div>

            <div className="ttt-mechanics-grid">
              {cs.mechanics.map((m) => (
                <div key={m.key} className={`ttt-mechanic-tile tttmt-${m.key}`}>
                  <span className="tttmt-label">{m.label}</span>
                  <strong className="tttmt-criteria">{m.criteria}</strong>
                  <p className="tttmt-meaning">{m.meaning}</p>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* ASCII Terminal Preview matching main.cpp stdout */}
        <section className="ttt-section">
          <h4 className="ttt-sec-title">Live Terminal Frame Layout</h4>
          <pre
            className="ttt-terminal-preview"
            aria-label="Sample console output from Tic Tac Toe in C++"
          >
{`=== Tic Tac Toe (C++) ===

--- Round 1 (Player X starts) ---

   X | 2 | O
  ---+---+---
   4 | X | 6
  ---+---+---
   7 | O | X

Player X wins!
Scoreboard  |  X: 1  |  O: 0  |  Draws: 0
Play again? (y/n):`}
          </pre>
        </section>

        {/* 6-Step Game Loop Pipeline */}
        {cs.loopSteps && cs.loopSteps.length > 0 && (
          <section className="ttt-section">
            <h4 className="ttt-sec-title">Turn-Based Execution Loop — 6 Steps</h4>
            <div className="ttt-pipeline-grid">
              {cs.loopSteps.map((s) => (
                <div key={s.step} className="ttt-step-card">
                  <span className="ttt-step-num">{s.step}</span>
                  <h5>{s.title}</h5>
                  <p>{s.desc}</p>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Interactive Explorer: Controls, Build Commands & Class API */}
        {explorerTabs.length > 0 && selectedTab && (
          <section className="ttt-section">
            <h4 className="ttt-sec-title">Controls, Build Commands &amp; OOP Class API</h4>
            <div className="ttt-exp-tabs" role="tablist" aria-label="Tic Tac Toe project details">
              {explorerTabs.map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={tab.id === selectedTab.id}
                  className={`ttt-exp-tab ${tab.id === selectedTab.id ? 'active' : ''}`}
                  onClick={() => setActiveTab(tab.id)}
                >
                  {tab.label}
                </button>
              ))}
            </div>
            <div className="ttt-exp-panel" role="tabpanel">
              {selectedTab.code ? (
                <pre className="ttt-cmd-block">{selectedTab.code}</pre>
              ) : (
                <div className="ttt-item-chips">
                  {selectedTab.items.map((item) => (
                    <div key={item.title} className="ttt-item-chip">
                      <code>{item.title}</code>
                      <span>{item.desc}</span>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </section>
        )}

        {/* Repository Structure */}
        {cs.modules && cs.modules.length > 0 && (
          <section className="ttt-section">
            <h4 className="ttt-sec-title">Repository Structure</h4>
            <div className="ttt-modules-grid">
              {cs.modules.map((mod) => (
                <div key={mod.path} className="ttt-module-item">
                  <code>{mod.path}</code>
                  <span>{mod.desc}</span>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Tech Stack */}
        {data.tags && data.tags.length > 0 && (
          <section className="ttt-section">
            <h4 className="ttt-sec-title">Tech Stack</h4>
            <div className="ttt-tech-row">
              {data.tags.map((tag) => (
                <span key={tag} className="ttt-tech-chip">
                  {tag}
                </span>
              ))}
            </div>
          </section>
        )}

        {/* Honest Limitations + Build Specs */}
        <div className="ttt-bottom-meta">
          {cs.limitations && cs.limitations.length > 0 && (
            <div className="ttt-meta-box">
              <h5>Current Limitations</h5>
              <ul>
                {cs.limitations.map((lim) => (
                  <li key={lim}>{lim}</li>
                ))}
              </ul>
            </div>
          )}

          <div className="ttt-meta-box">
            <h5>Build &amp; Repository Specs</h5>
            <div className="ttt-spec-chips">
              <span className="ttt-spec-chip">C++14 Standard</span>
              <span className="ttt-spec-chip">-Wall -Wextra -Werror</span>
              <span className="ttt-spec-chip">MinGW g++ &amp; POSIX</span>
              <span className="ttt-spec-chip">10 Commits</span>
            </div>
            <small className="ttt-meta-year">
              Timeline: {data.year} &bull; Single-file source: <code>main.cpp</code> (264 lines)
            </small>
          </div>
        </div>
      </div>

      {/* Footer Actions */}
      <div className="ttt-modal-footer">
        <div className="ttt-modal-links">
          {data.github && (
            <a
              href={data.github}
              target="_blank"
              rel="noopener noreferrer"
              className="ttt-btn ttt-btn-primary"
            >
              GitHub Repo ↗
            </a>
          )}
          {data.readmeUrl && (
            <a
              href={data.readmeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="ttt-btn ttt-btn-secondary"
            >
              Build Guide ↗
            </a>
          )}
        </div>
        <button className="btn btn-outline btn-sm" onClick={onClose}>
          Close
        </button>
      </div>
    </div>
  )
}
