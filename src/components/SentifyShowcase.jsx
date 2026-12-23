import { useState } from 'react'

export function SentifyLogo({ size = 44 }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="18 18 72 72"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className="sentify-logo-svg"
    >
      <circle cx="54" cy="54" r="30" fill="#14A098" />
      <circle cx="49" cy="52" r="12" stroke="#FFFFFF" strokeWidth="5" />
      <path d="M58 61L68 71" stroke="#FFFFFF" strokeWidth="5.5" strokeLinecap="round" />
      <path
        d="M43 52L47.5 56.5L56 47.5"
        stroke="#FFFFFF"
        strokeWidth="4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}

export function SentifyCardBanner({ project }) {
  return (
    <div className="sentify-card-banner">
      <div className="sentify-banner-top">
        <span className="sentify-banner-badge">{project.badge}</span>
        <span className="sentify-banner-status">
          <span className="sentify-live-dot" /> {project.status}
        </span>
      </div>

      <div className="sentify-banner-brand">
        <SentifyLogo size={42} />
        <div className="sentify-banner-copy">
          <span className="sentify-banner-title">Sentify</span>
          <span className="sentify-banner-sub">Amazon &bull; Flipkart Review Intelligence</span>
        </div>
      </div>

      <div className="sentify-banner-bottom">
        <div className="sentify-verdict-triad" aria-label="Possible verdicts: GOOD, AVERAGE, WASTE">
          <span className="sv-pill sv-good">GOOD</span>
          <span className="sv-pill sv-average">AVERAGE</span>
          <span className="sv-pill sv-waste">WASTE</span>
        </div>
        <div className="sentify-trust-mini" aria-label="Trust score weighting: 60 percent text, 40 percent stars">
          <div className="sentify-trust-track">
            <span className="sentify-trust-text" style={{ width: '60%' }} />
            <span className="sentify-trust-stars" style={{ width: '40%' }} />
          </div>
          <small>60% Text &bull; 40% Stars</small>
        </div>
      </div>
    </div>
  )
}

export function SentifyModalContent({ data, onClose }) {
  const cs = data.caseStudy || {}
  const categories = cs.categories || []
  const [activeCat, setActiveCat] = useState(categories[0]?.id || 'fashion')
  const selectedCategory = categories.find((c) => c.id === activeCat) || categories[0]

  return (
    <div className="sentify-modal">
      {/* Navy-to-Teal Hero Header matching Sentify's actual app.py */}
      <div className="sentify-modal-hero">
        <button className="sentify-modal-close" onClick={onClose} aria-label="Close modal">
          ✕
        </button>

        <div className="sentify-modal-brand-row">
          <SentifyLogo size={54} />
          <div>
            <div className="sentify-modal-pills">
              <span className="sm-pill sm-pill-teal">{data.version || 'v1.0.5'} Web</span>
              {data.apkVersion && (
                <span className="sm-pill sm-pill-glass">{data.apkVersion} Android APK</span>
              )}
              {(cs.platforms || []).map((plat) => (
                <span key={plat} className="sm-pill sm-pill-glass">
                  {plat}
                </span>
              ))}
              <span className="sm-pill sm-pill-live">● {data.status || 'Live'}</span>
            </div>
            <h3 id="modal-title" className="sentify-modal-title">
              {data.title}
            </h3>
            <p className="sentify-modal-subtitle">
              {data.subtitle || 'E-Commerce Product Sentiment & Rating Analyzer'}
            </p>
          </div>
        </div>

        <p className="sentify-modal-lead">{data.body}</p>
      </div>

      {/* Scrollable Body */}
      <div className="sentify-modal-body">
        {/* Quick KPI Strip mirroring Sentify dashboard */}
        {cs.quickStats && cs.quickStats.length > 0 && (
          <div className="sentify-kpi-grid">
            {cs.quickStats.map((item) => (
              <div key={item.label} className="sentify-kpi-card">
                <span className="sentify-kpi-val">{item.value}</span>
                <span className="sentify-kpi-lbl">{item.label}</span>
              </div>
            ))}
          </div>
        )}

        {/* Verdict System + Trust Score Formula */}
        {cs.verdicts && cs.verdicts.length > 0 && (
          <section className="sentify-section">
            <h4 className="sentify-sec-title">Explainable Trust Score &amp; Verdict System</h4>
            <div className="sentify-formula-card">
              <div className="sentify-formula-top">
                <span>
                  <strong>Trust Score (0–100)</strong> = <code>60%</code> Text Sentiment Index +{' '}
                  <code>40%</code> Star Rating Index
                </span>
                <span className="sentify-formula-note">
                  Up to −6 pt penalty if rating-vs-text mismatches ≥ 10%
                </span>
              </div>
              <div className="sentify-formula-bar" aria-hidden="true">
                <span className="sfb-text">60% VADER Text</span>
                <span className="sfb-stars">40% Star Ratings</span>
              </div>
            </div>

            <div className="sentify-verdict-grid">
              {cs.verdicts.map((v) => (
                <div
                  key={v.label}
                  className={`sentify-verdict-tile svt-${v.label.toLowerCase()}`}
                >
                  <span className="svt-label">{v.label}</span>
                  <strong className="svt-criteria">{v.criteria}</strong>
                  <p className="svt-meaning">{v.meaning}</p>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* 8-Step Pipeline */}
        {cs.pipeline && cs.pipeline.length > 0 && (
          <section className="sentify-section">
            <h4 className="sentify-sec-title">How Sentify Works — 8-Step Pipeline</h4>
            <div className="sentify-pipeline-grid">
              {cs.pipeline.map((p) => (
                <div key={p.step} className="sentify-step-card">
                  <span className="sentify-step-num">{p.step}</span>
                  <h5>{p.title}</h5>
                  <p>{p.desc}</p>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* 5 Multi-Domain Categories (Interactive Taxonomy Explorer) */}
        {categories.length > 0 && selectedCategory && (
          <section className="sentify-section">
            <h4 className="sentify-sec-title">Auto-Detected Categories &amp; Complaint Drivers</h4>
            <div className="sentify-cat-tabs" role="tablist" aria-label="Product categories">
              {categories.map((cat) => (
                <button
                  key={cat.id}
                  type="button"
                  role="tab"
                  aria-selected={cat.id === selectedCategory.id}
                  className={`sentify-cat-tab ${cat.id === selectedCategory.id ? 'active' : ''}`}
                  onClick={() => setActiveCat(cat.id)}
                >
                  {cat.label}
                </button>
              ))}
            </div>
            <div className="sentify-cat-panel" role="tabpanel">
              <div className="sentify-driver-chips">
                {selectedCategory.drivers.map((driver) => (
                  <span key={driver} className="sentify-driver-chip">
                    {driver}
                  </span>
                ))}
              </div>
            </div>
          </section>
        )}

        {/* Visual Analytics Dashboard */}
        {cs.visuals && cs.visuals.length > 0 && (
          <section className="sentify-section">
            <h4 className="sentify-sec-title">6 Visual Analytics Charts</h4>
            <div className="sentify-visuals-grid">
              {cs.visuals.map((vis) => (
                <div key={vis.title} className="sentify-visual-card">
                  <span className="sentify-vis-icon" aria-hidden="true">
                    {vis.icon}
                  </span>
                  <div>
                    <strong>{vis.title}</strong>
                    <p>{vis.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Repository Architecture */}
        {cs.modules && cs.modules.length > 0 && (
          <section className="sentify-section">
            <h4 className="sentify-sec-title">Repository Architecture</h4>
            <div className="sentify-modules-grid">
              {cs.modules.map((mod) => (
                <div key={mod.path} className="sentify-module-item">
                  <code>{mod.path}</code>
                  <span>{mod.desc}</span>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Tech Stack */}
        {data.tags && data.tags.length > 0 && (
          <section className="sentify-section">
            <h4 className="sentify-sec-title">Tech Stack</h4>
            <div className="sentify-tech-row">
              {data.tags.map((tag) => (
                <span key={tag} className="sentify-tech-chip">
                  {tag}
                </span>
              ))}
            </div>
          </section>
        )}

        {/* Honest Limitations + Team */}
        <div className="sentify-bottom-meta">
          {cs.limitations && cs.limitations.length > 0 && (
            <div className="sentify-meta-box">
              <h5>Current Limitations</h5>
              <ul>
                {cs.limitations.map((lim) => (
                  <li key={lim}>{lim}</li>
                ))}
              </ul>
            </div>
          )}

          {cs.team && cs.team.length > 0 && (
            <div className="sentify-meta-box">
              <h5>Minor Project Team &mdash; BGI Mandideep</h5>
              <div className="sentify-team-chips">
                {cs.team.map((member) => (
                  <span key={member} className="sentify-team-chip">
                    {member}
                  </span>
                ))}
              </div>
              <small className="sentify-meta-year">
                Timeline: {data.year} &bull; Web {data.version || 'v1.0.5'} &amp; Android APK{' '}
                {data.apkVersion || 'v1.0.4'}
              </small>
            </div>
          )}
        </div>
      </div>

      {/* Footer Actions */}
      <div className="sentify-modal-footer">
        <div className="sentify-modal-links">
          {data.liveUrl && (
            <a
              href={data.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="sentify-btn sentify-btn-primary"
            >
              Launch Web App ↗
            </a>
          )}
          {data.apkUrl && (
            <a
              href={data.apkUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="sentify-btn sentify-btn-secondary"
            >
              Android APK ({data.apkVersion || 'Latest'}) ↗
            </a>
          )}
          {data.github && (
            <a
              href={data.github}
              target="_blank"
              rel="noopener noreferrer"
              className="sentify-btn sentify-btn-secondary"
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
