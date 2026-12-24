import { useState } from 'react'

export function SnakeLogo({ size = 44 }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 64 64"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className="snake-logo-svg"
    >
      <rect width="64" height="64" rx="16" fill="#071912" />
      <rect
        x="1.5"
        y="1.5"
        width="61"
        height="61"
        rx="14.5"
        stroke="#34D399"
        strokeOpacity="0.45"
        strokeWidth="3"
      />
      <path
        d="M15 44H34C38.4183 44 42 40.4183 42 36V34C42 29.5817 38.4183 26 34 26H28C23.5817 26 20 22.4183 20 18"
        stroke="#34D399"
        strokeWidth="8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle cx="17.5" cy="17.5" r="1.8" fill="#06130E" />
      <circle cx="22.8" cy="17.5" r="1.8" fill="#06130E" />
      <circle cx="48" cy="18" r="5.5" fill="#FBBF24" />
      <circle cx="46.5" cy="16.5" r="1.5" fill="#FEF3C7" />
    </svg>
  )
}

export function SnakeCardBanner({ project }) {
  return (
    <div className="snake-card-banner">
      <div className="snake-banner-top">
        <span className="snake-banner-badge">{project.badge}</span>
        <span className="snake-banner-status">
          <span className="snake-live-dot" /> {project.status}
        </span>
      </div>

      <div className="snake-banner-brand">
        <SnakeLogo size={42} />
        <div className="snake-banner-copy">
          <span className="snake-banner-title">Snake Game in C</span>
          <span className="snake-banner-sub">32×18 Terminal Grid &bull; Linked-List Engine</span>
        </div>
      </div>

      <div className="snake-banner-bottom">
        <div className="snake-key-triad" aria-label="Controls: WASD, Arrows, R to replay">
          <span className="sk-pill sk-move">WASD</span>
          <span className="sk-pill sk-arrow">ARROWS</span>
          <span className="sk-pill sk-replay">R / Q</span>
        </div>
        <div className="snake-speed-mini" aria-label="Speed scaling from 170ms down to 60ms">
          <div className="snake-speed-track">
            <span className="snake-speed-base" style={{ width: '65%' }} />
            <span className="snake-speed-boost" style={{ width: '35%' }} />
          </div>
          <small>170ms → 60ms &bull; +10 pts</small>
        </div>
      </div>
    </div>
  )
}

export function SnakeModalContent({ data, onClose }) {
  const cs = data.caseStudy || {}
  const explorerTabs = cs.explorerTabs || []
  const [activeTab, setActiveTab] = useState(explorerTabs[0]?.id || 'controls')
  const selectedTab = explorerTabs.find((t) => t.id === activeTab) || explorerTabs[0]

  return (
    <div className="snake-modal">
      {/* Deep Terminal Emerald Hero Header matching Snake Game in C */}
      <div className="snake-modal-hero">
        <button className="snake-modal-close" onClick={onClose} aria-label="Close modal">
          ✕
        </button>

        <div className="snake-modal-brand-row">
          <SnakeLogo size={54} />
          <div>
            <div className="snake-modal-pills">
              <span className="snm-pill snm-pill-emerald">{data.version || 'C11'}</span>
              <span className="snm-pill snm-pill-glass">Windows &bull; POSIX</span>
              <span className="snm-pill snm-pill-glass">Zero External Libs</span>
              <span className="snm-pill snm-pill-live">● {data.status || '6/6 Tests'}</span>
            </div>
            <h3 id="modal-title" className="snake-modal-title">
              {data.title}
            </h3>
            <p className="snake-modal-subtitle">
              {data.subtitle || 'Terminal Arcade Engine with Linked-List Body & Speed Scaling'}
            </p>
          </div>
        </div>

        <p className="snake-modal-lead">{data.body}</p>
      </div>

      {/* Scrollable Body */}
      <div className="snake-modal-body">
        {/* Quick KPI Strip */}
        {cs.quickStats && cs.quickStats.length > 0 && (
          <div className="snake-kpi-grid">
            {cs.quickStats.map((item) => (
              <div key={item.label} className="snake-kpi-card">
                <span className="snake-kpi-val">{item.value}</span>
                <span className="snake-kpi-lbl">{item.label}</span>
              </div>
            ))}
          </div>
        )}

        {/* Speed Scaling Curve + Core Mechanics Triad */}
        {cs.mechanics && cs.mechanics.length > 0 && (
          <section className="snake-section">
            <h4 className="snake-sec-title">Speed Scaling &amp; Core Engine Rules</h4>
            <div className="snake-formula-card">
              <div className="snake-formula-top">
                <span>
                  <strong>Frame Delay</strong> starts at <code>170ms</code> and drops by{' '}
                  <code>10ms</code> per food down to <code>60ms</code>
                </span>
                <span className="snake-formula-note">
                  Reaches top speed after 11 food pickups (110 pts)
                </span>
              </div>
              <div className="snake-formula-bar" aria-hidden="true">
                <span className="snfb-base">170ms → 100ms Ramp</span>
                <span className="snfb-peak">60ms Max Speed</span>
              </div>
            </div>

            <div className="snake-mechanics-grid">
              {cs.mechanics.map((m) => (
                <div key={m.key} className={`snake-mechanic-tile smt-${m.key}`}>
                  <span className="smt-label">{m.label}</span>
                  <strong className="smt-criteria">{m.criteria}</strong>
                  <p className="smt-meaning">{m.meaning}</p>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* ASCII Terminal Preview matching src/render.c */}
        <section className="snake-section">
          <h4 className="snake-sec-title">Live Terminal Frame Layout</h4>
          <pre className="snake-terminal-preview" aria-label="Sample ASCII rendering of the Snake game board">
{`==================================
   SNAKE GAME IN C  |  Score: 30
   High Score: 140  |  Speed: 140ms
==================================
+--------------------------------+
|                                |
|            oooo@      *        |
|            o                   |
|                                |
+--------------------------------+
Controls: W/A/S/D or Arrows | Q: Quit`}
          </pre>
        </section>

        {/* 6-Step Game Loop Pipeline */}
        {cs.loopSteps && cs.loopSteps.length > 0 && (
          <section className="snake-section">
            <h4 className="snake-sec-title">Real-Time Execution Loop — 6 Steps</h4>
            <div className="snake-pipeline-grid">
              {cs.loopSteps.map((s) => (
                <div key={s.step} className="snake-step-card">
                  <span className="snake-step-num">{s.step}</span>
                  <h5>{s.title}</h5>
                  <p>{s.desc}</p>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Interactive Explorer: Controls, Build Commands & Tests */}
        {explorerTabs.length > 0 && selectedTab && (
          <section className="snake-section">
            <h4 className="snake-sec-title">Controls, Build Commands &amp; Automated Tests</h4>
            <div className="snake-exp-tabs" role="tablist" aria-label="Snake project details">
              {explorerTabs.map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={tab.id === selectedTab.id}
                  className={`snake-exp-tab ${tab.id === selectedTab.id ? 'active' : ''}`}
                  onClick={() => setActiveTab(tab.id)}
                >
                  {tab.label}
                </button>
              ))}
            </div>
            <div className="snake-exp-panel" role="tabpanel">
              {selectedTab.code ? (
                <pre className="snake-cmd-block">{selectedTab.code}</pre>
              ) : (
                <div className="snake-item-chips">
                  {selectedTab.items.map((item) => (
                    <div key={item.title} className="snake-item-chip">
                      <code>{item.title}</code>
                      <span>{item.desc}</span>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </section>
        )}

        {/* Repository Architecture */}
        {cs.modules && cs.modules.length > 0 && (
          <section className="snake-section">
            <h4 className="snake-sec-title">Repository Architecture</h4>
            <div className="snake-modules-grid">
              {cs.modules.map((mod) => (
                <div key={mod.path} className="snake-module-item">
                  <code>{mod.path}</code>
                  <span>{mod.desc}</span>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Tech Stack */}
        {data.tags && data.tags.length > 0 && (
          <section className="snake-section">
            <h4 className="snake-sec-title">Tech Stack</h4>
            <div className="snake-tech-row">
              {data.tags.map((tag) => (
                <span key={tag} className="snake-tech-chip">
                  {tag}
                </span>
              ))}
            </div>
          </section>
        )}

        {/* Honest Limitations + Build Summary */}
        <div className="snake-bottom-meta">
          {cs.limitations && cs.limitations.length > 0 && (
            <div className="snake-meta-box">
              <h5>Current Limitations</h5>
              <ul>
                {cs.limitations.map((lim) => (
                  <li key={lim}>{lim}</li>
                ))}
              </ul>
            </div>
          )}

          <div className="snake-meta-box">
            <h5>Build &amp; Verification Specs</h5>
            <div className="snake-spec-chips">
              <span className="snake-spec-chip">C11 Standard</span>
              <span className="snake-spec-chip">-Wall -Wextra -Werror</span>
              <span className="snake-spec-chip">MinGW GCC &amp; POSIX</span>
              <span className="snake-spec-chip">8 Atomic Commits</span>
            </div>
            <small className="snake-meta-year">
              Timeline: {data.year} &bull; Unit Tests: 6/6 Passing (<code>tests/test_snake.c</code>)
            </small>
          </div>
        </div>
      </div>

      {/* Footer Actions */}
      <div className="snake-modal-footer">
        <div className="snake-modal-links">
          {data.github && (
            <a
              href={data.github}
              target="_blank"
              rel="noopener noreferrer"
              className="snake-btn snake-btn-primary"
            >
              GitHub Repo ↗
            </a>
          )}
          {data.readmeUrl && (
            <a
              href={data.readmeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="snake-btn snake-btn-secondary"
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
