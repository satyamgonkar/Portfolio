import { useState } from 'react'

export function PortfolioLogo({ size = 44 }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 64 64"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className="pf-logo-svg"
    >
      <rect width="64" height="64" rx="16" fill="#140B29" />
      <rect
        x="1.5"
        y="1.5"
        width="61"
        height="61"
        rx="14.5"
        stroke="#A78BFA"
        strokeOpacity="0.52"
        strokeWidth="3"
      />
      {/* Stylized browser frame */}
      <rect
        x="13"
        y="15"
        width="38"
        height="34"
        rx="5"
        fill="#1E103D"
        stroke="#C4B5FD"
        strokeOpacity="0.4"
        strokeWidth="1.8"
      />
      <path d="M13 24H51" stroke="#C4B5FD" strokeOpacity="0.35" strokeWidth="1.8" />
      <circle cx="19" cy="19.5" r="1.8" fill="#F472B6" />
      <circle cx="24.5" cy="19.5" r="1.8" fill="#FBBF24" />
      <circle cx="30" cy="19.5" r="1.8" fill="#38BDF8" />
      {/* Mini constellation lines */}
      <path
        d="M21 40L30 32L39 38L44 29"
        stroke="#A78BFA"
        strokeWidth="2.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle cx="21" cy="40" r="2.8" fill="#C084FC" />
      <circle cx="30" cy="32" r="2.8" fill="#38BDF8" />
      <circle cx="39" cy="38" r="2.8" fill="#F472B6" />
      <circle cx="44" cy="29" r="2.4" fill="#FFFFFF" />
    </svg>
  )
}

export function PortfolioCardBanner({ project }) {
  return (
    <div className="pf-card-banner">
      <div className="pf-banner-top">
        <span className="pf-banner-badge">{project.badge}</span>
        <span className="pf-banner-status">
          <span className="pf-live-dot" /> {project.status}
        </span>
      </div>

      <div className="pf-banner-brand">
        <PortfolioLogo size={42} />
        <div className="pf-banner-copy">
          <span className="pf-banner-title">Personal Portfolio</span>
          <span className="pf-banner-sub">React 18 &bull; Vite 5 &bull; Dark &amp; Light UI</span>
        </div>
      </div>

      <div className="pf-banner-bottom">
        <div className="pf-key-triad" aria-label="Stack: React 18, Vite 5, Canvas">
          <span className="pfk-pill pfk-react">REACT 18</span>
          <span className="pfk-pill pfk-vite">VITE 5</span>
          <span className="pfk-pill pfk-canvas">CANVAS</span>
        </div>
        <div className="pf-theme-mini" aria-label="Dark and light theme across 8 sections">
          <div className="pf-theme-track">
            <span className="pf-theme-dark" style={{ width: '60%' }} />
            <span className="pf-theme-light" style={{ width: '40%' }} />
          </div>
          <small>Dark &amp; Light &bull; 8 Sections</small>
        </div>
      </div>
    </div>
  )
}

export function PortfolioModalContent({ data, onClose }) {
  const cs = data.caseStudy || {}
  const explorerTabs = cs.explorerTabs || []
  const [activeTab, setActiveTab] = useState(explorerTabs[0]?.id || 'features')
  const selectedTab = explorerTabs.find((t) => t.id === activeTab) || explorerTabs[0]

  return (
    <div className="pf-modal">
      {/* Violet-Plum Hero Header echoing ParticleCanvas aesthetic */}
      <div className="pf-modal-hero">
        <button className="pf-modal-close" onClick={onClose} aria-label="Close modal">
          ✕
        </button>

        <div className="pf-modal-brand-row">
          <PortfolioLogo size={54} />
          <div>
            <div className="pf-modal-pills">
              <span className="pfm-pill pfm-pill-violet">{data.version || 'React 18'}</span>
              <span className="pfm-pill pfm-pill-glass">Vite 5 &bull; SPA</span>
              <span className="pfm-pill pfm-pill-glass">GitHub Pages &bull; Netlify</span>
              <span className="pfm-pill pfm-pill-live">● {data.status || 'Live'}</span>
            </div>
            <h3 id="modal-title" className="pf-modal-title">
              {data.title}
            </h3>
            <p className="pf-modal-subtitle">
              {data.subtitle || 'Single-Page React & Vite Portfolio with Interactive Case Studies'}
            </p>
          </div>
        </div>

        <p className="pf-modal-lead">{data.body}</p>
      </div>

      {/* Scrollable Body */}
      <div className="pf-modal-body">
        {/* Quick KPI Strip */}
        {cs.quickStats && cs.quickStats.length > 0 && (
          <div className="pf-kpi-grid">
            {cs.quickStats.map((item) => (
              <div key={item.label} className="pf-kpi-card">
                <span className="pf-kpi-val">{item.value}</span>
                <span className="pf-kpi-lbl">{item.label}</span>
              </div>
            ))}
          </div>
        )}

        {/* Theme System + Core Pillars Triad */}
        {cs.pillars && cs.pillars.length > 0 && (
          <section className="pf-section">
            <h4 className="pf-sec-title">Design System &amp; Core Architecture</h4>
            <div className="pf-formula-card">
              <div className="pf-formula-top">
                <span>
                  <strong>Theme Tokens</strong> toggle via <code>data-theme</code> using{' '}
                  <code>useTheme()</code> &amp; local storage
                </span>
                <span className="pf-formula-note">
                  Zero UI component libraries — pure CSS custom properties
                </span>
              </div>
              <div className="pf-formula-bar" aria-hidden="true">
                <span className="pffb-dark">Dark Default &bull; #8B5CF6 Canvas</span>
                <span className="pffb-light">Light Mode &bull; High Contrast</span>
              </div>
            </div>

            <div className="pf-pillars-grid">
              {cs.pillars.map((p) => (
                <div key={p.key} className={`pf-pillar-tile pfmt-${p.key}`}>
                  <span className="pfmt-label">{p.label}</span>
                  <strong className="pfmt-criteria">{p.criteria}</strong>
                  <p className="pfmt-meaning">{p.meaning}</p>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* App Component Tree Preview matching src/App.jsx */}
        <section className="pf-section">
          <h4 className="pf-sec-title">Application Section Tree (src/App.jsx)</h4>
          <pre
            className="pf-tree-preview"
            aria-label="Component layout tree of src/App.jsx"
          >
{`<App>   useTheme() • useScroll() • modalData
 ├─ Header       sticky nav + dark/light toggle
 ├─ Hero         ParticleCanvas (≤90) • Typewriter • KeyHighlights
 ├─ About        profile summary & key stats
 ├─ Experience   freelance case study & awards
 ├─ Projects     category tabs + live search + custom modals
 ├─ Skills       bars, categories, CS concepts & learning
 ├─ Journey      2022 → 2026 milestone timeline
 ├─ Faq          expandable Q&A accordion
 ├─ Contact      validated mailto form + LinkedIn phone modal
 └─ Footer       __BUILD_DATE__ injected by Vite`}
          </pre>
        </section>

        {/* 6-Step Architecture & Build Pipeline */}
        {cs.pipelineSteps && cs.pipelineSteps.length > 0 && (
          <section className="pf-section">
            <h4 className="pf-sec-title">Data-to-Deploy Flow — 6 Steps</h4>
            <div className="pf-pipeline-grid">
              {cs.pipelineSteps.map((s) => (
                <div key={s.step} className="pf-step-card">
                  <span className="pf-step-num">{s.step}</span>
                  <h5>{s.title}</h5>
                  <p>{s.desc}</p>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Interactive Explorer: Features, Dev Commands, Build & Hooks */}
        {explorerTabs.length > 0 && selectedTab && (
          <section className="pf-section">
            <h4 className="pf-sec-title">Key Features, Commands &amp; Custom Hooks</h4>
            <div className="pf-exp-tabs" role="tablist" aria-label="Portfolio project details">
              {explorerTabs.map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={tab.id === selectedTab.id}
                  className={`pf-exp-tab ${tab.id === selectedTab.id ? 'active' : ''}`}
                  onClick={() => setActiveTab(tab.id)}
                >
                  {tab.label}
                </button>
              ))}
            </div>
            <div className="pf-exp-panel" role="tabpanel">
              {selectedTab.code ? (
                <pre className="pf-cmd-block">{selectedTab.code}</pre>
              ) : (
                <div className="pf-item-chips">
                  {selectedTab.items.map((item) => (
                    <div key={item.title} className="pf-item-chip">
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
          <section className="pf-section">
            <h4 className="pf-sec-title">Repository Structure</h4>
            <div className="pf-modules-grid">
              {cs.modules.map((mod) => (
                <div key={mod.path} className="pf-module-item">
                  <code>{mod.path}</code>
                  <span>{mod.desc}</span>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Tech Stack */}
        {data.tags && data.tags.length > 0 && (
          <section className="pf-section">
            <h4 className="pf-sec-title">Tech Stack</h4>
            <div className="pf-tech-row">
              {data.tags.map((tag) => (
                <span key={tag} className="pf-tech-chip">
                  {tag}
                </span>
              ))}
            </div>
          </section>
        )}

        {/* Honest Limitations + Hosting Specs */}
        <div className="pf-bottom-meta">
          {cs.limitations && cs.limitations.length > 0 && (
            <div className="pf-meta-box">
              <h5>Current Limitations</h5>
              <ul>
                {cs.limitations.map((lim) => (
                  <li key={lim}>{lim}</li>
                ))}
              </ul>
            </div>
          )}

          <div className="pf-meta-box">
            <h5>Build &amp; Hosting Specs</h5>
            <div className="pf-spec-chips">
              <span className="pf-spec-chip">React 18.3.1</span>
              <span className="pf-spec-chip">Vite 5.4.0</span>
              <span className="pf-spec-chip">GitHub Pages</span>
              <span className="pf-spec-chip">Netlify Ready</span>
            </div>
            <small className="pf-meta-year">
              Timeline: {data.year} &bull; Build output: <code>dist/</code> (print &amp; reduced-motion ready)
            </small>
          </div>
        </div>
      </div>

      {/* Footer Actions */}
      <div className="pf-modal-footer">
        <div className="pf-modal-links">
          {data.liveUrl && (
            <a
              href={data.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="pf-btn pf-btn-primary"
            >
              Live Site ↗
            </a>
          )}
          {data.github && (
            <a
              href={data.github}
              target="_blank"
              rel="noopener noreferrer"
              className="pf-btn pf-btn-secondary"
            >
              GitHub Repo ↗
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
