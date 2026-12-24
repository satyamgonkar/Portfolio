import ParticleCanvas from './ParticleCanvas'
import Typewriter from './Typewriter'
import KeyHighlightsCard from './KeyHighlightsCard'
import { personalInfo, typewriterWords } from '../data/content'

export default function Hero() {
  return (
    <section className="hero-section" id="top">
      <ParticleCanvas />
      
      <div className="wrap hero-container">
        <div className="hero-content">
          <div className="status-badge">
            <span className="pulse-dot" />
            <span className="badge-text">{personalInfo.availability}</span>
          </div>

          <h1 className="hero-headline">
            <span className="greeting">Hi, I'm</span>
            <span className="name-gradient">{personalInfo.name}</span>
            <span className="role-line">
              I'm a <Typewriter words={typewriterWords} />
            </span>
          </h1>

          <p className="hero-description">{personalInfo.bio}</p>

          <div className="hero-cta-group">
            <a href="#projects" className="btn btn-primary">
              View Work <span className="btn-arrow">→</span>
            </a>
            <a href="#contact" className="btn btn-outline">
              Let's Connect
            </a>
            <a
              href={personalInfo.github}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-ghost"
            >
              GitHub ↗
            </a>
          </div>
        </div>

        <KeyHighlightsCard />
      </div>
    </section>
  )
}
