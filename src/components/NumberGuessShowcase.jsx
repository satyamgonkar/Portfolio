import { useState } from 'react'

export function NumberGuessLogo({ size = 44 }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 64 64"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className="ng-logo-svg"
    >
      <rect width="64" height="64" rx="16" fill="#1C1006" />
      <rect
        x="1.5"
        y="1.5"
        width="61"
        height="61"
        rx="14.5"
        stroke="#F59E0B"
        strokeOpacity="0.52"
        strokeWidth="3"
      />
      {/* Left/right search brackets representing [low, high] */}
      <path
        d="M17 18H13V46H17M47 18H51V46H47"
        stroke="#FDE68A"
        strokeOpacity="0.72"
        strokeWidth="2.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {/* Halved range bar */}
      <line
        x1="20"
        y1="38"
        x2="31"
        y2="38"
        stroke="#F59E0B"
        strokeWidth="3.5"
        strokeLinecap="round"
      />
      <line
        x1="33"
        y1="38"
        x2="44"
        y2="38"
        stroke="#78350F"
        strokeWidth="3.5"
        strokeLinecap="round"
      />
      {/* Midpoint node */}
      <circle cx="32" cy="38" r="4.2" fill="#FDE68A" stroke="#D97706" strokeWidth="2" />
      {/* Target question mark */}
      <path
        d="M27.5 22.5C27.5 19.9 29.6 18 32 18C34.5 18 36.5 19.8 36.5 22C36.5 24 35.1 25 33.4 25.9C32.5 26.4 32 27 32 28.2"
        stroke="#FDE68A"
        strokeWidth="2.8"
        strokeLinecap="round"
      />
      <circle cx="32" cy="31.3" r="1.6" fill="#FDE68A" />
    </svg>
  )
}

export function NumberGuessCardBanner({ project }) {
  return (
    <div className="ng-card-banner">
      <div className="ng-banner-top">
        <span className="ng-banner-badge">{project.badge}</span>
        <span className="ng-banner-status">
          <span className="ng-live-dot" /> {project.status}
        </span>
      </div>

      <div className="ng-banner-brand">
        <NumberGuessLogo size={42} />
        <div className="ng-banner-copy">
          <span className="ng-banner-title">Number Guessing Game</span>
          <span className="ng-banner-sub">Binary Search &bull; Mind-Reader Engine</span>
        </div>
      </div>

      <div className="ng-banner-bottom">
        <div className="ng-key-triad" aria-label="Modes and controls: 1-50, 1-100, Y or N">
          <span className="ngk-pill ngk-easy">1–50</span>
          <span className="ngk-pill ngk-med">1–100</span>
          <span className="ngk-pill ngk-yn">Y / N</span>
        </div>
        <div className="ng-split-mini" aria-label="Binary search halves the range every question">
          <div className="ng-split-track">
            <span className="ng-split-yes" style={{ width: '50%' }} />
            <span className="ng-split-no" style={{ width: '50%' }} />
          </div>
          <small>⌈log₂ N⌉ Max Questions</small>
        </div>
      </div>
    </div>
  )
}

export function NumberGuessModalContent({ data, onClose }) {
  const cs = data.caseStudy || {}
  const explorerTabs = cs.explorerTabs || []
  const [activeTab, setActiveTab] = useState(explorerTabs[0]?.id || 'ranges')
  const selectedTab = explorerTabs.find((t) => t.id === activeTab) || explorerTabs[0]

  return (
    <div className="ng-modal">
      {/* Amber-Espresso Hero Header */}
      <div className="ng-modal-hero">
        <button className="ng-modal-close" onClick={onClose} aria-label="Close modal">
          ✕
        </button>

        <div className="ng-modal-brand-row">
          <NumberGuessLogo size={54} />
          <div>
            <div className="ng-modal-pills">
              <span className="ngm-pill ngm-pill-gold">{data.version || 'C++14'}</span>
              <span className="ngm-pill ngm-pill-glass">Windows &bull; POSIX</span>
              <span className="ngm-pill ngm-pill-glass">Zero External Libs</span>
              <span className="ngm-pill ngm-pill-live">● {data.status || '1-Player'}</span>
            </div>
            <h3 id="modal-title" className="ng-modal-title">
              {data.title}
            </h3>
            <p className="ng-modal-subtitle">
              {data.subtitle || 'Binary-Search Range-Narrowing Console Game in C++14'}
            </p>
          </div>
        </div>

        <p className="ng-modal-lead">{data.body}</p>
      </div>

      {/* Scrollable Body */}
      <div className="ng-modal-body">
        {/* Quick KPI Strip */}
        {cs.quickStats && cs.quickStats.length > 0 && (
          <div className="ng-kpi-grid">
            {cs.quickStats.map((item) => (
              <div key={item.label} className="ng-kpi-card">
                <span className="ng-kpi-val">{item.value}</span>
                <span className="ng-kpi-lbl">{item.label}</span>
              </div>
            ))}
          </div>
        )}

        {/* Binary Search Rule + Core Mechanics Triad */}
        {cs.mechanics && cs.mechanics.length > 0 && (
          <section className="ng-section">
            <h4 className="ng-sec-title">Range-Halving Logic &amp; Core Mechanics</h4>
            <div className="ng-formula-card">
              <div className="ng-formula-top">
                <span>
                  <strong>Midpoint:</strong> <code>mid = low + (high - low) / 2</code> &bull; Worst case:{' '}
                  <code>⌈log₂(max − min + 1)⌉</code>
                </span>
                <span className="ng-formula-note">
                  Overflow-safe halving — finds any number in the fewest yes/no steps
                </span>
              </div>
              <div className="ng-formula-bar" aria-hidden="true">
                <span className="ngfb-yes">y / yes → high = mid (Left Half)</span>
                <span className="ngfb-no">n / no → low = mid + 1 (Right Half)</span>
              </div>
            </div>

            <div className="ng-mechanics-grid">
              {cs.mechanics.map((m) => (
                <div key={m.key} className={`ng-mechanic-tile ngmt-${m.key}`}>
                  <span className="ngmt-label">{m.label}</span>
                  <strong className="ngmt-criteria">{m.criteria}</strong>
                  <p className="ngmt-meaning">{m.meaning}</p>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Live Terminal Preview matching README.md / main.cpp stdout */}
        <section className="ng-section">
          <h4 className="ng-sec-title">Live Terminal Gameplay Preview</h4>
          <pre
            className="ng-terminal-preview"
            aria-label="Sample console output from Number Guessing Game in C++"
          >
{`Think of a number between 1 and 100 (keep it secret!).
I will find it in at most 7 questions.
Press Enter when you are ready (or 'q' to quit):

Q1 | Current range: 1 to 100
Is your number between 1 and 50? (y/n, or 'q' to quit): y
Okay! New range: 1 to 50.

Q2 | Current range: 1 to 50
Is your number between 1 and 25? (y/n, or 'q' to quit): n
Okay! New range: 26 to 50.
...
Only one number is left in the range: 37!
Is your number 37? (y/n): y
Got it! Your number is 37!
Found in 7 questions.`}
          </pre>
        </section>

        {/* 6-Step Execution Loop */}
        {cs.loopSteps && cs.loopSteps.length > 0 && (
          <section className="ng-section">
            <h4 className="ng-sec-title">Binary-Search Execution Loop — 6 Steps</h4>
            <div className="ng-pipeline-grid">
              {cs.loopSteps.map((s) => (
                <div key={s.step} className="ng-step-card">
                  <span className="ng-step-num">{s.step}</span>
                  <h5>{s.title}</h5>
                  <p>{s.desc}</p>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Interactive Explorer Tabs */}
        {explorerTabs.length > 0 && selectedTab && (
          <section className="ng-section">
            <h4 className="ng-sec-title">Ranges, Controls, Build Commands &amp; Functions</h4>
            <div className="ng-exp-tabs" role="tablist" aria-label="Number Guessing Game details">
              {explorerTabs.map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={tab.id === selectedTab.id}
                  className={`ng-exp-tab ${tab.id === selectedTab.id ? 'active' : ''}`}
                  onClick={() => setActiveTab(tab.id)}
                >
                  {tab.label}
                </button>
              ))}
            </div>
            <div className="ng-exp-panel" role="tabpanel">
              {selectedTab.code ? (
                <pre className="ng-cmd-block">{selectedTab.code}</pre>
              ) : (
                <div className="ng-item-chips">
                  {selectedTab.items.map((item) => (
                    <div key={item.title} className="ng-item-chip">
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
          <section className="ng-section">
            <h4 className="ng-sec-title">Repository Structure</h4>
            <div className="ng-modules-grid">
              {cs.modules.map((mod) => (
                <div key={mod.path} className="ng-module-item">
                  <code>{mod.path}</code>
                  <span>{mod.desc}</span>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Tech Stack */}
        {data.tags && data.tags.length > 0 && (
          <section className="ng-section">
            <h4 className="ng-sec-title">Tech Stack</h4>
            <div className="ng-tech-row">
              {data.tags.map((tag) => (
                <span key={tag} className="ng-tech-chip">
                  {tag}
                </span>
              ))}
            </div>
          </section>
        )}

        {/* Honest Limitations + Build Specs */}
        <div className="ng-bottom-meta">
          {cs.limitations && cs.limitations.length > 0 && (
            <div className="ng-meta-box">
              <h5>Current Limitations</h5>
              <ul>
                {cs.limitations.map((lim) => (
                  <li key={lim}>{lim}</li>
                ))}
              </ul>
            </div>
          )}

          <div className="ng-meta-box">
            <h5>Build &amp; Repository Specs</h5>
            <div className="ng-spec-chips">
              <span className="ng-spec-chip">C++14 Standard</span>
              <span className="ng-spec-chip">-Wall -Wextra -Werror -pedantic</span>
              <span className="ng-spec-chip">MinGW g++ &amp; POSIX</span>
              <span className="ng-spec-chip">11 Commits</span>
            </div>
            <small className="ng-meta-year">
              Timeline: {data.year} &bull; Single-file source: <code>main.cpp</code> (432 lines)
            </small>
          </div>
        </div>
      </div>

      {/* Footer Actions */}
      <div className="ng-modal-footer">
        <div className="ng-modal-links">
          {data.github && (
            <a
              href={data.github}
              target="_blank"
              rel="noopener noreferrer"
              className="ng-btn ng-btn-primary"
            >
              GitHub Repo ↗
            </a>
          )}
          {data.readmeUrl && (
            <a
              href={data.readmeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="ng-btn ng-btn-secondary"
            >
              Play Guide ↗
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
