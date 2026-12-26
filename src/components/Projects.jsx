import { useState } from 'react'
import { projects } from '../data/content'
import { SentifyCardBanner } from './SentifyShowcase'
import { SnakeCardBanner } from './SnakeShowcase'
import { TicTacToeCardBanner } from './TicTacToeShowcase'
import { NumberGuessCardBanner } from './NumberGuessShowcase'
import { AegisCardBanner } from './AegisShowcase'
import { CivilBuilderCardBanner } from './CivilBuilderShowcase'
import { AgriConnectCardBanner } from './AgriConnectShowcase'
import { PortfolioCardBanner } from './PortfolioShowcase'

export default function Projects({ openModal }) {
  const [searchTerm, setSearchTerm] = useState('')
  const [activeCategory, setActiveCategory] = useState('all')

  const categories = [
    { key: 'all', label: 'All Projects' },
    { key: 'ds', label: 'Data Science & AI' },
    { key: 'web', label: 'Web Applications' },
    { key: 'freelance', label: 'Freelance & Client' },
    { key: 'cpp', label: 'C/C++ & Games' },
    { key: 'iot', label: 'IoT & Hardware' }
  ]

  const filteredProjects = projects.filter((p) => {
    const matchesCategory = activeCategory === 'all' || p.category === activeCategory
    const query = searchTerm.toLowerCase().trim()
    const matchesSearch =
      !query ||
      p.name.toLowerCase().includes(query) ||
      p.summary.toLowerCase().includes(query) ||
      p.description.toLowerCase().includes(query) ||
      p.tags.some((t) => t.toLowerCase().includes(query))

    return matchesCategory && matchesSearch
  })

  return (
    <section className="section-padding" id="projects">
      <div className="wrap">
        <div className="section-heading">
          <h2 className="section-title">
            Projects I've <span className="gradient-text">Built & Loved.</span>
          </h2>
          <p className="section-desc">
            Explore data science models, full-stack applications, freelance websites, and C/C++ game engines.
          </p>
        </div>

        {/* Filter Bar & Search */}
        <div className="projects-control-bar">
          <div className="filter-tabs">
            {categories.map((cat) => (
              <button
                key={cat.key}
                className={`filter-btn ${activeCategory === cat.key ? 'active' : ''}`}
                onClick={() => setActiveCategory(cat.key)}
              >
                {cat.label}
              </button>
            ))}
          </div>

          <div className="search-box">
            <span className="search-icon">🔍</span>
            <input
              type="text"
              placeholder="Search by name, Python, React, NLP..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="search-input"
            />
            {searchTerm && (
              <button className="clear-search" onClick={() => setSearchTerm('')}>
                ✕
              </button>
            )}
          </div>
        </div>

        {/* Projects Grid */}
        <div className="projects-grid">
          {filteredProjects.length === 0 ? (
            <div className="empty-projects">
              <span className="empty-icon">📂</span>
              <h3>No projects match your filter</h3>
              <p>Try clearing your search terms or picking another category.</p>
              <button
                className="btn btn-outline"
                onClick={() => {
                  setSearchTerm('')
                  setActiveCategory('all')
                }}
              >
                Reset Filters
              </button>
            </div>
          ) : (
            filteredProjects.map((project) => {
              const isSentify = project.customView === 'sentify'
              const isSnake = project.customView === 'snake'
              const isTicTacToe = project.customView === 'tictactoe'
              const isNumberGuess = project.customView === 'numberguess'
              const isAegis = project.customView === 'aegis'
              const isCivilBuilder = project.customView === 'civilbuilder'
              const isAgriConnect = project.customView === 'agriconnect'
              const isPortfolio = project.customView === 'portfolio'
              const isShowcase =
                isSentify ||
                isSnake ||
                isTicTacToe ||
                isNumberGuess ||
                isAegis ||
                isCivilBuilder ||
                isAgriConnect ||
                isPortfolio
              const showcaseClass = isSentify
                ? 'sentify'
                : isSnake
                ? 'snake'
                : isTicTacToe
                ? 'ttt'
                : isNumberGuess
                ? 'ng'
                : isAegis
                ? 'aegis'
                : isCivilBuilder
                ? 'cb'
                : isAgriConnect
                ? 'ac'
                : isPortfolio
                ? 'pf'
                : ''
              const tagLimit = isSentify ? 7 : 6

              return (
                <article
                  key={project.id}
                  className={`project-card ${isShowcase ? `project-card-${showcaseClass}` : ''}`}
                >
                  {isSentify ? (
                    <SentifyCardBanner project={project} />
                  ) : isSnake ? (
                    <SnakeCardBanner project={project} />
                  ) : isTicTacToe ? (
                    <TicTacToeCardBanner project={project} />
                  ) : isNumberGuess ? (
                    <NumberGuessCardBanner project={project} />
                  ) : isAegis ? (
                    <AegisCardBanner project={project} />
                  ) : isCivilBuilder ? (
                    <CivilBuilderCardBanner project={project} />
                  ) : isAgriConnect ? (
                    <AgriConnectCardBanner project={project} />
                  ) : isPortfolio ? (
                    <PortfolioCardBanner project={project} />
                  ) : (
                    <div className="project-banner">
                      <div className="proj-icon">{project.icon}</div>
                      <span className="proj-badge">{project.badge}</span>
                      <span className={`status-indicator ${project.statusClass}`}>
                        ● {project.status}
                      </span>
                    </div>
                  )}

                  <div className="project-body">
                    <div className="project-meta">
                      <span className="project-year">{project.year}</span>
                      {isShowcase && project.subtitle && (
                        <span className={`${showcaseClass}-meta-tag`}>{project.subtitle}</span>
                      )}
                    </div>

                    <h3 className="project-name">{project.name}</h3>
                    <p className="project-summary">{project.summary}</p>

                    <div className="project-tags">
                      {(isShowcase ? project.tags.slice(0, tagLimit) : project.tags).map((tag, i) => (
                        <span
                          key={i}
                          className={`tech-tag ${isShowcase ? `tech-tag-${showcaseClass}` : ''}`}
                        >
                          {tag}
                        </span>
                      ))}
                      {isShowcase && project.tags.length > tagLimit && (
                        <span
                          className={`tech-tag tech-tag-more ${
                            isSnake
                              ? 'tech-tag-more-snake'
                              : isTicTacToe
                              ? 'tech-tag-more-ttt'
                              : isNumberGuess
                              ? 'tech-tag-more-ng'
                              : isAegis
                              ? 'tech-tag-more-aegis'
                              : isCivilBuilder
                              ? 'tech-tag-more-cb'
                              : isAgriConnect
                              ? 'tech-tag-more-ac'
                              : isPortfolio
                              ? 'tech-tag-more-pf'
                              : ''
                          }`}
                        >
                          +{project.tags.length - tagLimit} more
                        </span>
                      )}
                    </div>

                    <div className="project-card-footer">
                      <button
                        className={`btn-details ${isShowcase ? `btn-details-${showcaseClass}` : ''}`}
                        onClick={() =>
                          openModal({
                            customView: project.customView,
                            title: project.name,
                            subtitle: project.subtitle,
                            body: project.description,
                            highlights: project.highlights,
                            tags: project.tags,
                            year: project.year,
                            version: project.version,
                            apkVersion: project.apkVersion,
                            status: project.status,
                            github: project.github,
                            liveUrl: project.liveUrl,
                            apkUrl: project.apkUrl,
                            apkDownloadUrl: project.apkDownloadUrl,
                            readmeUrl: project.readmeUrl,
                            caseStudy: project.caseStudy
                          })
                        }
                      >
                        {isAegis
                          ? 'Explore Concept →'
                          : isShowcase
                          ? 'Explore Case Study →'
                          : 'Read Full Details →'}
                      </button>

                      {isSentify && (
                        <div className="sentify-card-links">
                          {project.liveUrl && (
                            <a
                              href={project.liveUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="sentify-quick-link primary"
                            >
                              Live ↗
                            </a>
                          )}
                          {project.apkUrl && (
                            <a
                              href={project.apkUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="sentify-quick-link"
                            >
                              APK
                            </a>
                          )}
                          {project.github && (
                            <a
                              href={project.github}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="sentify-quick-link"
                            >
                              GitHub
                            </a>
                          )}
                        </div>
                      )}

                      {isSnake && (
                        <div className="snake-card-links">
                          {project.github && (
                            <a
                              href={project.github}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="snake-quick-link primary"
                            >
                              GitHub ↗
                            </a>
                          )}
                          {project.readmeUrl && (
                            <a
                              href={project.readmeUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="snake-quick-link"
                            >
                              Build
                            </a>
                          )}
                        </div>
                      )}

                      {isTicTacToe && (
                        <div className="ttt-card-links">
                          {project.github && (
                            <a
                              href={project.github}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="ttt-quick-link primary"
                            >
                              GitHub ↗
                            </a>
                          )}
                          {project.readmeUrl && (
                            <a
                              href={project.readmeUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="ttt-quick-link"
                            >
                              Build
                            </a>
                          )}
                        </div>
                      )}

                      {isNumberGuess && (
                        <div className="ng-card-links">
                          {project.github && (
                            <a
                              href={project.github}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="ng-quick-link primary"
                            >
                              GitHub ↗
                            </a>
                          )}
                          {project.readmeUrl && (
                            <a
                              href={project.readmeUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="ng-quick-link"
                            >
                              Guide
                            </a>
                          )}
                        </div>
                      )}

                      {isAegis && (
                        <div className="aegis-card-links">
                          <span className="aegis-concept-pill">Concept Only</span>
                        </div>
                      )}

                      {isCivilBuilder && (
                        <div className="cb-card-links">
                          {project.github && (
                            <a
                              href={project.github}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="cb-quick-link primary"
                            >
                              GitHub ↗
                            </a>
                          )}
                          {project.readmeUrl && (
                            <a
                              href={project.readmeUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="cb-quick-link"
                            >
                              Demo
                            </a>
                          )}
                        </div>
                      )}

                      {isAgriConnect && (
                        <div className="ac-card-links">
                          {project.github && (
                            <a
                              href={project.github}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="ac-quick-link primary"
                            >
                              GitHub ↗
                            </a>
                          )}
                          {project.readmeUrl && (
                            <a
                              href={project.readmeUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="ac-quick-link"
                            >
                              AI Docs
                            </a>
                          )}
                        </div>
                      )}

                      {isPortfolio && (
                        <div className="pf-card-links">
                          {project.liveUrl && (
                            <a
                              href={project.liveUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="pf-quick-link primary"
                            >
                              Live ↗
                            </a>
                          )}
                          {project.github && (
                            <a
                              href={project.github}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="pf-quick-link"
                            >
                              GitHub
                            </a>
                          )}
                        </div>
                      )}
                    </div>
                  </div>
                </article>
              )
            })
          )}
        </div>
      </div>
    </section>
  )
}
