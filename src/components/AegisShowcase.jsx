import { useState } from 'react'

export function AegisLogo({ size = 44 }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 64 64"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className="aegis-logo-svg"
    >
      <rect width="64" height="64" rx="16" fill="#140D12" />
      <rect
        x="1.5"
        y="1.5"
        width="61"
        height="61"
        rx="14.5"
        stroke="#FB7185"
        strokeOpacity="0.48"
        strokeWidth="3"
      />
      {/* Shield outline */}
      <path
        d="M32 12L48 18.5V31.5C48 41.2 41.3 48.2 32 52C22.7 48.2 16 41.2 16 31.5V18.5L32 12Z"
        fill="#2A111A"
        stroke="#FB7185"
        strokeWidth="2.6"
        strokeLinejoin="round"
      />
      {/* Minimal home roofline inside shield */}
      <path
        d="M23.5 31.5L32 24.5L40.5 31.5"
        stroke="#FFE4E6"
        strokeWidth="2.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {/* Home base */}
      <path
        d="M26.5 30V39.5H37.5V30"
        stroke="#FFE4E6"
        strokeWidth="2.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {/* NFC/RFID signal dot */}
      <circle cx="32" cy="34.5" r="2.2" fill="#38BDF8" />
    </svg>
  )
}

export function AegisCardBanner({ project }) {
  return (
    <div className="aegis-card-banner">
      <div className="aegis-banner-top">
        <span className="aegis-banner-badge">{project.badge}</span>
        <span className="aegis-banner-status">
          <span className="aegis-live-dot" /> {project.status}
        </span>
      </div>

      <div className="aegis-banner-brand">
        <AegisLogo size={42} />
        <div className="aegis-banner-copy">
          <span className="aegis-banner-title">Aegis Link</span>
          <span className="aegis-banner-sub">Smart-Home Security &amp; Automation Suite</span>
        </div>
      </div>

      <div className="aegis-banner-bottom">
        <div className="aegis-key-triad" aria-label="Core modules: RFID and NFC, PIR and IR, Gas Alert">
          <span className="aegisk-pill aegisk-access">RFID/NFC</span>
          <span className="aegisk-pill aegisk-auto">PIR/IR</span>
          <span className="aegisk-pill aegisk-safety">GAS ALERT</span>
        </div>
        <div className="aegis-layer-mini" aria-label="Three layers: access, automation, safety">
          <div className="aegis-layer-track">
            <span className="aegis-layer-access" style={{ width: '34%' }} />
            <span className="aegis-layer-auto" style={{ width: '33%' }} />
            <span className="aegis-layer-safety" style={{ width: '33%' }} />
          </div>
          <small>Access &bull; Auto &bull; Safety</small>
        </div>
      </div>
    </div>
  )
}

export function AegisModalContent({ data, onClose }) {
  const cs = data.caseStudy || {}
  const explorerTabs = cs.explorerTabs || []
  const [activeTab, setActiveTab] = useState(explorerTabs[0]?.id || 'access')
  const selectedTab = explorerTabs.find((t) => t.id === activeTab) || explorerTabs[0]

  return (
    <div className="aegis-modal">
      {/* Obsidian-Crimson Hero Header */}
      <div className="aegis-modal-hero">
        <button className="aegis-modal-close" onClick={onClose} aria-label="Close modal">
          ✕
        </button>

        <div className="aegis-modal-brand-row">
          <AegisLogo size={54} />
          <div>
            <div className="aegis-modal-pills">
              <span className="aegism-pill aegism-pill-rose">{data.version || 'IoT Concept'}</span>
              <span className="aegism-pill aegism-pill-glass">RFID &bull; NFC</span>
              <span className="aegism-pill aegism-pill-glass">Multi-Sensor</span>
              <span className="aegism-pill aegism-pill-live">● {data.status || 'Completed'}</span>
            </div>
            <h3 id="modal-title" className="aegis-modal-title">
              {data.title}
            </h3>
            <p className="aegis-modal-subtitle">
              {data.subtitle || 'Smart-Home Keyless Entry, Automation & Safety Platform'}
            </p>
          </div>
        </div>

        <p className="aegis-modal-lead">{data.body}</p>
      </div>

      {/* Scrollable Body */}
      <div className="aegis-modal-body">
        {/* Quick KPI Strip */}
        {cs.quickStats && cs.quickStats.length > 0 && (
          <div className="aegis-kpi-grid">
            {cs.quickStats.map((item) => (
              <div key={item.label} className="aegis-kpi-card">
                <span className="aegis-kpi-val">{item.value}</span>
                <span className="aegis-kpi-lbl">{item.label}</span>
              </div>
            ))}
          </div>
        )}

        {/* 3 Smart-Home Layers */}
        {cs.layers && cs.layers.length > 0 && (
          <section className="aegis-section">
            <h4 className="aegis-sec-title">Three-Layer Smart-Home Architecture</h4>
            <div className="aegis-bar-card">
              <div className="aegis-bar-top">
                <span>
                  <strong>Unified Home Node:</strong> Keyless entry, switchless control &amp; hazard alerts
                </span>
                <span className="aegis-bar-note">
                  Microcontroller sensor array paired with a central dashboard concept
                </span>
              </div>
              <div className="aegis-split-bar" aria-hidden="true">
                <span className="asb-access">Access • RFID/NFC</span>
                <span className="asb-auto">Control • PIR/IR</span>
                <span className="asb-safety">Safety • Gas + Buzzer</span>
              </div>
            </div>

            <div className="aegis-layers-grid">
              {cs.layers.map((layer) => (
                <div key={layer.key} className={`aegis-layer-tile alt-${layer.key}`}>
                  <span className="alt-label">{layer.label}</span>
                  <strong className="alt-criteria">{layer.criteria}</strong>
                  <p className="alt-meaning">{layer.meaning}</p>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* 6-Step Signal & Automation Flow */}
        {cs.flowSteps && cs.flowSteps.length > 0 && (
          <section className="aegis-section">
            <h4 className="aegis-sec-title">Signal &amp; Automation Flow — 6 Steps</h4>
            <div className="aegis-pipeline-grid">
              {cs.flowSteps.map((s) => (
                <div key={s.step} className="aegis-step-card">
                  <span className="aegis-step-num">{s.step}</span>
                  <h5>{s.title}</h5>
                  <p>{s.desc}</p>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Interactive Subsystem Explorer */}
        {explorerTabs.length > 0 && selectedTab && (
          <section className="aegis-section">
            <h4 className="aegis-sec-title">Hardware Subsystems &amp; Dashboard Concept</h4>
            <div className="aegis-exp-tabs" role="tablist" aria-label="Aegis Link subsystems">
              {explorerTabs.map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={tab.id === selectedTab.id}
                  className={`aegis-exp-tab ${tab.id === selectedTab.id ? 'active' : ''}`}
                  onClick={() => setActiveTab(tab.id)}
                >
                  {tab.label}
                </button>
              ))}
            </div>
            <div className="aegis-exp-panel" role="tabpanel">
              <div className="aegis-item-chips">
                {selectedTab.items.map((item) => (
                  <div key={item.title} className="aegis-item-chip">
                    <strong>{item.title}</strong>
                    <span>{item.desc}</span>
                  </div>
                ))}
              </div>
            </div>
          </section>
        )}

        {/* Tech & Sensor Stack */}
        {data.tags && data.tags.length > 0 && (
          <section className="aegis-section">
            <h4 className="aegis-sec-title">Technologies &amp; Sensor Modules</h4>
            <div className="aegis-tech-row">
              {data.tags.map((tag) => (
                <span key={tag} className="aegis-tech-chip">
                  {tag}
                </span>
              ))}
            </div>
          </section>
        )}

        {/* Scope Notes + Concept Specs */}
        <div className="aegis-bottom-meta">
          {cs.limitations && cs.limitations.length > 0 && (
            <div className="aegis-meta-box">
              <h5>Scope &amp; Notes</h5>
              <ul>
                {cs.limitations.map((lim) => (
                  <li key={lim}>{lim}</li>
                ))}
              </ul>
            </div>
          )}

          <div className="aegis-meta-box">
            <h5>Concept Profile</h5>
            <div className="aegis-spec-chips">
              <span className="aegis-spec-chip">Hardware Concept</span>
              <span className="aegis-spec-chip">C++ Firmware</span>
              <span className="aegis-spec-chip">IoT Automation</span>
              <span className="aegis-spec-chip">No Public Repo Yet</span>
            </div>
            <small className="aegis-meta-year">
              Timeline: {data.year} &bull; Multi-sensor smart-home &amp; safety architecture
            </small>
          </div>
        </div>
      </div>

      {/* Footer Actions */}
      <div className="aegis-modal-footer">
        <div className="aegis-modal-links">
          {data.github && (
            <a
              href={data.github}
              target="_blank"
              rel="noopener noreferrer"
              className="aegis-btn aegis-btn-secondary"
            >
              GitHub Profile ↗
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
