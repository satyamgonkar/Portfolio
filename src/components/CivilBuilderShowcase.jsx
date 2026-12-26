import { useState } from 'react'

export function CivilBuilderLogo({ size = 44 }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 64 64"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className="cb-logo-svg"
    >
      <rect width="64" height="64" rx="16" fill="#022B5E" />
      <rect
        x="1.5"
        y="1.5"
        width="61"
        height="61"
        rx="14.5"
        stroke="#E91E63"
        strokeOpacity="0.58"
        strokeWidth="3"
      />
      {/* Main residential tower */}
      <rect x="24" y="14" width="16" height="34" rx="2" fill="#0077B6" stroke="#E0F2FE" strokeWidth="2.2" />
      {/* Side wing */}
      <rect x="14" y="26" width="10" height="22" rx="1.5" fill="#023E8A" stroke="#BAE6FD" strokeWidth="2" />
      <rect x="40" y="22" width="10" height="26" rx="1.5" fill="#023E8A" stroke="#BAE6FD" strokeWidth="2" />
      {/* Windows */}
      <rect x="28" y="19" width="3" height="3.5" rx="0.5" fill="#E0F2FE" />
      <rect x="33" y="19" width="3" height="3.5" rx="0.5" fill="#E0F2FE" />
      <rect x="28" y="26" width="3" height="3.5" rx="0.5" fill="#E0F2FE" />
      <rect x="33" y="26" width="3" height="3.5" rx="0.5" fill="#E0F2FE" />
      <rect x="28" y="33" width="3" height="3.5" rx="0.5" fill="#E0F2FE" />
      <rect x="33" y="33" width="3" height="3.5" rx="0.5" fill="#E0F2FE" />
      {/* Ground line + lotus magenta accent bar */}
      <line x1="11" y1="49" x2="53" y2="49" stroke="#E91E63" strokeWidth="3.2" strokeLinecap="round" />
    </svg>
  )
}

export function CivilBuilderCardBanner({ project }) {
  return (
    <div className="cb-card-banner">
      <div className="cb-banner-top">
        <span className="cb-banner-badge">{project.badge}</span>
        <span className="cb-banner-status">
          <span className="cb-live-dot" /> {project.status}
        </span>
      </div>

      <div className="cb-banner-brand">
        <CivilBuilderLogo size={42} />
        <div className="cb-banner-copy">
          <span className="cb-banner-title">Lotus Builders</span>
          <span className="cb-banner-sub">Dombivli-Kalyan &bull; Client Web &amp; Logo</span>
        </div>
      </div>

      <div className="cb-banner-bottom">
        <div className="cb-key-triad" aria-label="Property statuses: Ongoing, Completed, Upcoming">
          <span className="cbk-pill cbk-ongoing">ONGOING</span>
          <span className="cbk-pill cbk-done">COMPLETED</span>
          <span className="cbk-pill cbk-soon">UPCOMING</span>
        </div>
        <div className="cb-brand-mini" aria-label="MAHARERA registered showcase and Web3Forms lead capture">
          <div className="cb-brand-track">
            <span className="cb-brand-blue" style={{ width: '58%' }} />
            <span className="cb-brand-pink" style={{ width: '42%' }} />
          </div>
          <small>MAHARERA &bull; Web3Forms</small>
        </div>
      </div>
    </div>
  )
}

export function CivilBuilderModalContent({ data, onClose }) {
  const cs = data.caseStudy || {}
  const explorerTabs = cs.explorerTabs || []
  const [activeTab, setActiveTab] = useState(explorerTabs[0]?.id || 'amenities')
  const selectedTab = explorerTabs.find((t) => t.id === activeTab) || explorerTabs[0]

  return (
    <div className="cb-modal">
      {/* Blueprint Blue + Lotus Magenta Hero Header */}
      <div className="cb-modal-hero">
        <button className="cb-modal-close" onClick={onClose} aria-label="Close modal">
          ✕
        </button>

        <div className="cb-modal-brand-row">
          <CivilBuilderLogo size={54} />
          <div>
            <div className="cb-modal-pills">
              <span className="cbm-pill cbm-pill-pink">Paid Freelance Client</span>
              <span className="cbm-pill cbm-pill-glass">Internshala</span>
              <span className="cbm-pill cbm-pill-glass">Dombivli-Kalyan</span>
              <span className="cbm-pill cbm-pill-live">● {data.status || 'Delivered'}</span>
            </div>
            <h3 id="modal-title" className="cb-modal-title">
              {data.title}
            </h3>
            <p className="cb-modal-subtitle">
              {data.subtitle || 'Lotus Builders & Developers — Real Estate Website & Lead Generation'}
            </p>
          </div>
        </div>

        <p className="cb-modal-lead">{data.body}</p>
      </div>

      {/* Scrollable Body */}
      <div className="cb-modal-body">
        {/* Quick KPI Strip */}
        {cs.quickStats && cs.quickStats.length > 0 && (
          <div className="cb-kpi-grid">
            {cs.quickStats.map((item) => (
              <div key={item.label} className="cb-kpi-card">
                <span className="cb-kpi-val">{item.value}</span>
                <span className="cb-kpi-lbl">{item.label}</span>
              </div>
            ))}
          </div>
        )}

        {/* Featured Residential Portfolio */}
        {cs.properties && cs.properties.length > 0 && (
          <section className="cb-section">
            <h4 className="cb-sec-title">Featured Developments on the Site</h4>
            <div className="cb-properties-grid">
              {cs.properties.map((prop) => (
                <div key={prop.name} className={`cb-prop-tile cbp-${prop.statusKey}`}>
                  <span className="cbp-badge">{prop.statusLabel}</span>
                  <strong className="cbp-name">{prop.name}</strong>
                  <span className="cbp-meta">{prop.meta}</span>
                  <p className="cbp-desc">{prop.desc}</p>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* 6 Page Sections Flow */}
        {cs.sections && cs.sections.length > 0 && (
          <section className="cb-section">
            <h4 className="cb-sec-title">Landing Page Architecture — 6 Sections</h4>
            <div className="cb-pipeline-grid">
              {cs.sections.map((s) => (
                <div key={s.step} className="cb-step-card">
                  <span className="cb-step-num">{s.step}</span>
                  <h5>{s.title}</h5>
                  <p>{s.desc}</p>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Interactive Explorer Tabs */}
        {explorerTabs.length > 0 && selectedTab && (
          <section className="cb-section">
            <h4 className="cb-sec-title">Amenities, Specs, Connectivity &amp; Lead Capture</h4>
            <div className="cb-exp-tabs" role="tablist" aria-label="Lotus Builders site details">
              {explorerTabs.map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={tab.id === selectedTab.id}
                  className={`cb-exp-tab ${tab.id === selectedTab.id ? 'active' : ''}`}
                  onClick={() => setActiveTab(tab.id)}
                >
                  {tab.label}
                </button>
              ))}
            </div>
            <div className="cb-exp-panel" role="tabpanel">
              <div className="cb-item-chips">
                {selectedTab.items.map((item) => (
                  <div key={item.title} className="cb-item-chip">
                    <strong>{item.title}</strong>
                    <span>{item.desc}</span>
                  </div>
                ))}
              </div>
            </div>
          </section>
        )}

        {/* Repository Structure */}
        {cs.modules && cs.modules.length > 0 && (
          <section className="cb-section">
            <h4 className="cb-sec-title">Repository Structure</h4>
            <div className="cb-modules-grid">
              {cs.modules.map((mod) => (
                <div key={mod.path} className="cb-module-item">
                  <code>{mod.path}</code>
                  <span>{mod.desc}</span>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Tech Stack */}
        {data.tags && data.tags.length > 0 && (
          <section className="cb-section">
            <h4 className="cb-sec-title">Tech Stack</h4>
            <div className="cb-tech-row">
              {data.tags.map((tag) => (
                <span key={tag} className="cb-tech-chip">
                  {tag}
                </span>
              ))}
            </div>
          </section>
        )}

        {/* Honest Repo Notes + Client Details */}
        <div className="cb-bottom-meta">
          {cs.limitations && cs.limitations.length > 0 && (
            <div className="cb-meta-box">
              <h5>Repository Notes</h5>
              <ul>
                {cs.limitations.map((lim) => (
                  <li key={lim}>{lim}</li>
                ))}
              </ul>
            </div>
          )}

          <div className="cb-meta-box">
            <h5>Client Delivery Profile</h5>
            <div className="cb-spec-chips">
              <span className="cb-spec-chip">Lotus Builders &amp; Developers</span>
              <span className="cb-spec-chip">Internshala Freelance</span>
              <span className="cb-spec-chip">MAHARERA: P51700079342</span>
              <span className="cb-spec-chip">Responsive CSS Grid</span>
            </div>
            <small className="cb-meta-year">
              Timeline: {data.year} &bull; Repo: <code>lotusBuilder_webpage</code>
            </small>
          </div>
        </div>
      </div>

      {/* Footer Actions */}
      <div className="cb-modal-footer">
        <div className="cb-modal-links">
          {data.github && (
            <a
              href={data.github}
              target="_blank"
              rel="noopener noreferrer"
              className="cb-btn cb-btn-primary"
            >
              GitHub Repo ↗
            </a>
          )}
          {data.readmeUrl && (
            <a
              href={data.readmeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="cb-btn cb-btn-secondary"
            >
              Demo HTML ↗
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
