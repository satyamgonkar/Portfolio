import { certifications, experienceData, personalInfo, projects } from '../data/content'

function KeyHighlightsLogo({ size = 42 }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 64 64"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className="kh-logo-svg"
    >
      <defs>
        <linearGradient id="khStrokeGrad" x1="0" y1="0" x2="64" y2="64" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#A78BFA" />
          <stop offset="100%" stopColor="#22D3EE" />
        </linearGradient>
      </defs>
      <rect width="64" height="64" rx="16" fill="#0D1026" />
      <rect
        x="1.5"
        y="1.5"
        width="61"
        height="61"
        rx="14.5"
        stroke="url(#khStrokeGrad)"
        strokeOpacity="0.6"
        strokeWidth="3"
      />
      <rect x="16" y="34" width="8" height="14" rx="3" fill="#A78BFA" />
      <rect x="28" y="25" width="8" height="23" rx="3" fill="#22D3EE" />
      <rect x="40" y="18" width="8" height="30" rx="3" fill="#FBBF24" />
      <path
        d="M17 24L25 18L33 21L45 12"
        stroke="#FFFFFF"
        strokeWidth="3"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle cx="45" cy="12" r="2.6" fill="#FFFFFF" />
    </svg>
  )
}

const shortCertName = (name) =>
  name
    .replace(' Credential', '')
    .replace(' Fundamentals', '')
    .replace(' Sector Skill Council', '')

export default function KeyHighlightsCard() {
  const featuredCount = projects.filter((p) => p.featured).length

  const priorityOrder = ['sentify', 'snake-game', 'musafirhub', 'agriconnect']
  const orderedProjects = [
    ...priorityOrder
      .map((id) => projects.find((p) => p.id === id))
      .filter(Boolean),
    ...projects.filter((p) => !priorityOrder.includes(p.id))
  ]
  const visibleProjects = orderedProjects.slice(0, 4)
  const remainingProjects = Math.max(0, projects.length - visibleProjects.length)

  const sortedCerts = [...certifications].sort((a, b) => Number(b.year) - Number(a.year))

  const awards = experienceData.achievements.filter((a) => !/\bcert\b/i.test(a.title))
  const topAward = awards[0]

  const projectChipLabel = (project) => {
    if (project.id === 'sentify') return `Sentify ${project.version || ''} • Live`.replace('  ', ' ')
    if (project.id === 'snake-game') return 'Snake in C • 6/6 Tests'
    return project.name
  }

  return (
    <aside className="kh-card" aria-label="Key Highlights">
      {/* Animated gradient banner matching Sentify & Snake Game cards */}
      <div className="kh-banner">
        <div className="kh-banner-top">
          <span className="kh-banner-badge">Weighted Profile</span>
          <span className="kh-banner-status">
            <span className="kh-live-dot" />
            {topAward ? "TechnoVision '26 #1" : `${projects.length} Shipped`}
          </span>
        </div>

        <div className="kh-banner-brand">
          <KeyHighlightsLogo size={42} />
          <div className="kh-banner-copy">
            <h3 className="kh-banner-title">Key Highlights</h3>
            <span className="kh-banner-sub">Projects &bull; Certifications &bull; Acknowledgments</span>
          </div>
        </div>

        <div className="kh-banner-bottom">
          <div className="kh-triad" aria-label="Priority pillars: Projects, Certifications, Awards">
            <span className="kh-pill kh-pill-projects">PROJECTS</span>
            <a
              href={personalInfo.certificatesUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="kh-pill kh-pill-certs kh-link-reset"
              aria-label="Open certificates folder on Google Drive"
            >
              CERTS
            </a>
            <span className="kh-pill kh-pill-awards">AWARDS</span>
          </div>

          <div className="kh-weight-mini" aria-label="Weightage: 50% Projects, 25% Certifications, 25% Acknowledgments">
            <div className="kh-weight-track">
              <span className="kh-weight-projects" style={{ width: '50%' }} />
              <span className="kh-weight-certs" style={{ width: '25%' }} />
              <span className="kh-weight-awards" style={{ width: '25%' }} />
            </div>
            <small>50% Proj &bull; 25% Cert &bull; 25% Award</small>
          </div>
        </div>
      </div>

      {/* Body structured like Sentify / Snake card body */}
      <div className="kh-body">
        <div className="kh-kpi-grid">
          <div className="kh-kpi-item kh-kpi-primary">
            <span className="kh-kpi-val kh-val-projects">{projects.length}</span>
            <span className="kh-kpi-lbl">Projects</span>
            <small className="kh-kpi-sub">{featuredCount} Flagship</small>
          </div>
          <a
            href={personalInfo.certificatesUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="kh-kpi-item kh-kpi-link"
            aria-label={`View ${certifications.length} certificates on Google Drive`}
          >
            <span className="kh-kpi-val kh-val-certs">{certifications.length}</span>
            <span className="kh-kpi-lbl">Certificates</span>
            <small className="kh-kpi-sub">2025–2026</small>
          </a>
          <div className="kh-kpi-item">
            <span className="kh-kpi-val kh-val-awards">{awards.length}</span>
            <span className="kh-kpi-lbl">Honors</span>
            <small className="kh-kpi-sub">State &amp; Natl.</small>
          </div>
        </div>

        <div className="kh-pillars">
          {/* Primary Weightage: Projects (50%) */}
          <div className="kh-pillar kh-pillar-projects">
            <div className="kh-pillar-head">
              <span className="kh-pillar-title">🚀 Flagship Projects</span>
              <span className="kh-weight-badge kh-wb-projects">50% Weight</span>
            </div>
            <div className="kh-chip-row">
              {visibleProjects.map((proj) => (
                <span
                  key={proj.id}
                  className={`kh-chip ${
                    proj.id === 'sentify'
                      ? 'kh-chip-sentify'
                      : proj.id === 'snake-game'
                      ? 'kh-chip-snake'
                      : ''
                  }`}
                >
                  {projectChipLabel(proj)}
                </span>
              ))}
              {remainingProjects > 0 && (
                <span className="kh-chip kh-chip-more">+{remainingProjects} more</span>
              )}
            </div>
          </div>

          {/* Secondary Weightage: Certifications (25%) */}
          <div className="kh-pillar kh-pillar-certs">
            <div className="kh-pillar-head">
              <span className="kh-pillar-title">📜 Certifications</span>
              <span className="kh-weight-badge kh-wb-certs">25% Weight</span>
            </div>
            <div className="kh-chip-row">
              {sortedCerts.map((cert) => (
                <a
                  key={cert.name}
                  href={personalInfo.certificatesUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="kh-chip kh-chip-link"
                >
                  {shortCertName(cert.name)} ({cert.year})
                </a>
              ))}
            </div>
          </div>

          {/* Secondary Weightage: Acknowledgments & Awards (25%) */}
          <div className="kh-pillar kh-pillar-awards">
            <div className="kh-pillar-head">
              <span className="kh-pillar-title">🏆 Acknowledgments</span>
              <span className="kh-weight-badge kh-wb-awards">25% Weight</span>
            </div>
            <ul className="kh-award-list">
              {awards.map((ach) => (
                <li key={ach.title} className="kh-award-item">
                  <span className="kh-award-name">{ach.title}</span>
                  <span className="kh-award-level">{ach.badge}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="kh-footer">
          <a href="#projects" className="kh-details-link">
            Explore Projects →
          </a>
          <div className="kh-card-links">
            <a href="#achievements" className="kh-quick-link primary">
              Awards ↗
            </a>
            <a
              href={personalInfo.certificatesUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="kh-quick-link"
            >
              Certs ↗
            </a>
          </div>
        </div>
      </div>
    </aside>
  )
}
