import { useState } from 'react'

export function AgriConnectLogo({ size = 44 }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 64 64"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className="ac-logo-svg"
    >
      <rect width="64" height="64" rx="16" fill="#123124" />
      <rect
        x="1.5"
        y="1.5"
        width="61"
        height="61"
        rx="14.5"
        stroke="#52B788"
        strokeOpacity="0.54"
        strokeWidth="3"
      />
      {/* Central stalk */}
      <path d="M32 50V17" stroke="#D8F3DC" strokeWidth="2.8" strokeLinecap="round" />
      {/* Paired grain leaves */}
      <path
        d="M32 41C24.5 41 20 35.8 20 29C27.5 29 32 33.8 32 41Z"
        fill="#52B788"
        fillOpacity="0.92"
      />
      <path
        d="M32 35C39.5 35 44 29.8 44 23C36.5 23 32 27.8 32 35Z"
        fill="#86EFAC"
        fillOpacity="0.92"
      />
      {/* Top grain tip */}
      <ellipse cx="32" cy="17.5" rx="3.4" ry="5" fill="#FBBF24" />
      {/* Warm earth soil arc */}
      <path d="M19 50H45" stroke="#BC6A1F" strokeWidth="3.2" strokeLinecap="round" />
    </svg>
  )
}

export function AgriConnectCardBanner({ project }) {
  return (
    <div className="ac-card-banner">
      <div className="ac-banner-top">
        <span className="ac-banner-badge">{project.badge}</span>
        <span className="ac-banner-status">
          <span className="ac-live-dot" /> {project.status}
        </span>
      </div>

      <div className="ac-banner-brand">
        <AgriConnectLogo size={42} />
        <div className="ac-banner-copy">
          <span className="ac-banner-title">AgriConnect</span>
          <span className="ac-banner-sub">Direct Farm-to-Market &bull; Voice AI</span>
        </div>
      </div>

      <div className="ac-banner-bottom">
        <div className="ac-key-triad" aria-label="Portals: Farmer, Wholesale, Admin">
          <span className="ack-pill ack-farmer">FARMER</span>
          <span className="ack-pill ack-wholesale">WHOLESALE</span>
          <span className="ack-pill ack-admin">ADMIN</span>
        </div>
        <div className="ac-ai-mini" aria-label="3-tier AI fallback with Hindi and English voice">
          <div className="ac-ai-track">
            <span className="ac-ai-g" style={{ width: '40%' }} />
            <span className="ac-ai-l" style={{ width: '32%' }} />
            <span className="ac-ai-r" style={{ width: '28%' }} />
          </div>
          <small>3-Tier AI &bull; HI / EN</small>
        </div>
      </div>
    </div>
  )
}

export function AgriConnectModalContent({ data, onClose }) {
  const cs = data.caseStudy || {}
  const explorerTabs = cs.explorerTabs || []
  const [activeTab, setActiveTab] = useState(explorerTabs[0]?.id || 'portals')
  const selectedTab = explorerTabs.find((t) => t.id === activeTab) || explorerTabs[0]

  return (
    <div className="ac-modal">
      {/* Forest Green + Harvest Earth Hero Header */}
      <div className="ac-modal-hero">
        <button className="ac-modal-close" onClick={onClose} aria-label="Close modal">
          ✕
        </button>

        <div className="ac-modal-brand-row">
          <AgriConnectLogo size={54} />
          <div>
            <div className="ac-modal-pills">
              <span className="acm-pill acm-pill-mint">{data.version || 'Next.js 14'}</span>
              <span className="acm-pill acm-pill-glass">Neon Postgres</span>
              <span className="acm-pill acm-pill-glass">Gemini + Groq AI</span>
              <span className="acm-pill acm-pill-live">● {data.status || 'Active'}</span>
            </div>
            <h3 id="modal-title" className="ac-modal-title">
              {data.title}
            </h3>
            <p className="ac-modal-subtitle">
              {data.subtitle || 'Multi-Portal Agricultural Marketplace with 3-Tier Bilingual Voice AI'}
            </p>
          </div>
        </div>

        <p className="ac-modal-lead">{data.body}</p>
      </div>

      {/* Scrollable Body */}
      <div className="ac-modal-body">
        {/* Quick KPI Strip */}
        {cs.quickStats && cs.quickStats.length > 0 && (
          <div className="ac-kpi-grid">
            {cs.quickStats.map((item) => (
              <div key={item.label} className="ac-kpi-card">
                <span className="ac-kpi-val">{item.value}</span>
                <span className="ac-kpi-lbl">{item.label}</span>
              </div>
            ))}
          </div>
        )}

        {/* 3-Tier Voice AI Fallback Chain */}
        {cs.aiTiers && cs.aiTiers.length > 0 && (
          <section className="ac-section">
            <h4 className="ac-sec-title">3-Tier Voice AI Fallback Chain</h4>
            <div className="ac-bar-card">
              <div className="ac-bar-top">
                <span>
                  <strong>Never Fails Silently:</strong> Round-robin Gemini → Groq Llama 3.3 → Offline NLP
                </span>
                <span className="ac-bar-note">
                  Extracts Hindi/Devanagari crops, units &amp; prices into strict JSON
                </span>
              </div>
              <div className="ac-split-bar" aria-hidden="true">
                <span className="acsb-gemini">Gemini 2.0 Flash (×3 keys)</span>
                <span className="acsb-groq">Groq Llama 3.3 70B</span>
                <span className="acsb-local">Offline Regex NLP</span>
              </div>
            </div>

            <div className="ac-tiers-grid">
              {cs.aiTiers.map((tier) => (
                <div key={tier.key} className={`ac-tier-tile act-${tier.key}`}>
                  <span className="act-label">{tier.label}</span>
                  <strong className="act-criteria">{tier.criteria}</strong>
                  <p className="act-meaning">{tier.meaning}</p>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* 6-Step Voice-to-Action Pipeline */}
        {cs.voiceSteps && cs.voiceSteps.length > 0 && (
          <section className="ac-section">
            <h4 className="ac-sec-title">Voice-First Listing Pipeline — 6 Steps</h4>
            <div className="ac-pipeline-grid">
              {cs.voiceSteps.map((s) => (
                <div key={s.step} className="ac-step-card">
                  <span className="ac-step-num">{s.step}</span>
                  <h5>{s.title}</h5>
                  <p>{s.desc}</p>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Interactive Explorer Tabs */}
        {explorerTabs.length > 0 && selectedTab && (
          <section className="ac-section">
            <h4 className="ac-sec-title">Portals, Voice Intents, APIs &amp; State Stores</h4>
            <div className="ac-exp-tabs" role="tablist" aria-label="AgriConnect system details">
              {explorerTabs.map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={tab.id === selectedTab.id}
                  className={`ac-exp-tab ${tab.id === selectedTab.id ? 'active' : ''}`}
                  onClick={() => setActiveTab(tab.id)}
                >
                  {tab.label}
                </button>
              ))}
            </div>
            <div className="ac-exp-panel" role="tabpanel">
              <div className="ac-item-chips">
                {selectedTab.items.map((item) => (
                  <div key={item.title} className="ac-item-chip">
                    <code>{item.title}</code>
                    <span>{item.desc}</span>
                  </div>
                ))}
              </div>
            </div>
          </section>
        )}

        {/* Repository Architecture */}
        {cs.modules && cs.modules.length > 0 && (
          <section className="ac-section">
            <h4 className="ac-sec-title">Codebase Architecture</h4>
            <div className="ac-modules-grid">
              {cs.modules.map((mod) => (
                <div key={mod.path} className="ac-module-item">
                  <code>{mod.path}</code>
                  <span>{mod.desc}</span>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Tech Stack */}
        {data.tags && data.tags.length > 0 && (
          <section className="ac-section">
            <h4 className="ac-sec-title">Tech Stack</h4>
            <div className="ac-tech-row">
              {data.tags.map((tag) => (
                <span key={tag} className="ac-tech-chip">
                  {tag}
                </span>
              ))}
            </div>
          </section>
        )}

        {/* Scope Notes + Build Profile */}
        <div className="ac-bottom-meta">
          {cs.limitations && cs.limitations.length > 0 && (
            <div className="ac-meta-box">
              <h5>Architecture Notes</h5>
              <ul>
                {cs.limitations.map((lim) => (
                  <li key={lim}>{lim}</li>
                ))}
              </ul>
            </div>
          )}

          <div className="ac-meta-box">
            <h5>Platform Specs</h5>
            <div className="ac-spec-chips">
              <span className="ac-spec-chip">Next.js 14 App Router</span>
              <span className="ac-spec-chip">Pure Custom CSS</span>
              <span className="ac-spec-chip">240+ HI Translations</span>
              <span className="ac-spec-chip">Netlify SSR Plugin</span>
            </div>
            <small className="ac-meta-year">
              Timeline: {data.year} &bull; Collaborative repo: <code>agriconnect-final</code>
            </small>
          </div>
        </div>
      </div>

      {/* Footer Actions */}
      <div className="ac-modal-footer">
        <div className="ac-modal-links">
          {data.github && (
            <a
              href={data.github}
              target="_blank"
              rel="noopener noreferrer"
              className="ac-btn ac-btn-primary"
            >
              GitHub Repo ↗
            </a>
          )}
          {data.readmeUrl && (
            <a
              href={data.readmeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="ac-btn ac-btn-secondary"
            >
              AI System Docs ↗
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
