import { useState } from 'react'
import laptopPerson from './assets/laptop-person-clean.png'
import starLogo from './assets/top-left-logo.png'
import './App.css'

const navItems = ['About', 'Experience', 'Projects', 'Contacts']

const resumeUrl = `${import.meta.env.BASE_URL}resume_sms.pdf`
const resumePreviewUrl = `${import.meta.env.BASE_URL}resume-preview.png`

const profileLinks = [
  { label: 'linkedin ->', href: 'https://www.linkedin.com/in/smscs/' },
  { label: 'github ->', href: 'https://github.com/sms-cs' },
]

const introTags = ['software', 'security', 'design taste', 'hamden / nyc']

const portfolioNotes = [
  ['01', 'resume preview'],
  ['02', 'linkedin profile'],
  ['03', 'github work'],
]

const quickFacts = [
  ['Based', 'NY / CT'],
  ['Degree', 'CS B.S. 2026'],
  ['Next', 'Cybersecurity M.S. 2027'],
  ['Stack', 'React / Python / Java'],
]

const skillRows = [
  ['Languages', 'Python, Java, C++, JavaScript, SQL, HTML, CSS'],
  ['Tools', 'React, Flask, SQLite, MySQL, DuckDB, PostgreSQL, AWS, Git, Arduino, Figma'],
  ['Coursework', 'Algorithms, operating systems, networks, databases, UI design, cryptography'],
]

const experienceItems = [
  {
    role: 'Founder & Engineer',
    place: 'SaloStack',
    time: 'May 2026 - Present',
    detail:
      'Freelance software work for small businesses: client websites, app demos, practical builds, and clear project handoff.',
  },
  {
    role: 'Summer Analyst',
    place: 'Options Group',
    time: 'June 2025 - Aug 2025',
    detail:
      'Researched capital markets and technical talent pools to support executive search strategy and internal decision-making.',
  },
  {
    role: 'Undergraduate Research Assistant',
    place: 'Quinnipiac Psychology',
    time: 'Nov 2024 - Jan 2025',
    detail:
      'Programmed and repaired Arduino/C++ actuator systems used in behavioral neuroscience research.',
  },
]

const projectItems = [
  {
    title: 'AI-DJ',
    label: 'real-time audio controller',
    meta: 'Python / React / JavaScript / DuckDB / Ollama',
    detail:
      'A real-time audio controller for smoother playlist transitions, queue suggestions, and AI-assisted set planning.',
  },
  {
    title: 'FitAI',
    label: 'award-winning fitness dashboard',
    meta: 'Python / Flask / JavaScript / SQLite',
    detail:
      'Hackathon fitness dashboard for calorie, macro, and gym progress tracking. Won 3rd place overall and an attractive design award.',
  },
  {
    title: 'Trivia Game',
    label: 'client-server game',
    meta: 'Java / TCP/IP',
    detail:
      'Client-server trivia game built for multiple players on the same network with real-time scoring and session reliability work.',
  },
  {
    title: 'Dream Quest',
    label: '2D RPG prototype',
    meta: 'Java / Git / Agile',
    detail:
      'A playable 2D RPG prototype with quests, combat, story navigation, and release planning through small team updates.',
  },
]

const tickerItems = [
  'software developer',
  'cybersecurity student',
  'native english + spanish',
  'full-stack projects',
  'taste matters',
]

const fieldNotes = [
  ['01', 'clean systems'],
  ['02', 'visual taste'],
  ['03', 'security mindset'],
  ['04', 'practical delivery'],
]

function PageChrome({ showNav, showProfileLinks, onResumeClick }) {
  return (
    <>
      <span
        className="corner-logo"
        style={{ '--logo-src': `url(${starLogo})` }}
        role="img"
        aria-label="Portfolio logo"
      />

      {showNav && (
        <nav className="category-list" aria-label="Explore sections">
          {navItems.map((item) => (
            <a key={item} href={`#${item.toLowerCase()}`}>
              {item}
            </a>
          ))}
        </nav>
      )}

      {showProfileLinks && (
        <nav className="profile-links" aria-label="Profile links">
          <button type="button" onClick={onResumeClick}>
            resume -&gt;
          </button>

          {profileLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              target={link.href.startsWith('http') ? '_blank' : undefined}
              rel={link.href.startsWith('http') ? 'noreferrer' : undefined}
            >
              {link.label}
            </a>
          ))}
        </nav>
      )}

      <div className="dot-stack" aria-hidden="true">
        <span />
        <span />
        <span />
      </div>
    </>
  )
}

function ResumeModal({ onClose }) {
  return (
    <div className="resume-modal" role="dialog" aria-modal="true" aria-labelledby="resume-title">
      <div className="resume-panel">
        <header className="resume-panel-header">
          <h2 id="resume-title">resume preview</h2>
          <button type="button" onClick={onClose}>
            close -&gt;
          </button>
        </header>

        <div className="resume-preview">
          <img src={resumePreviewUrl} alt="Resume preview" />
        </div>

        <footer className="resume-panel-actions">
          <a href={resumeUrl} download="Sebastian-Salazar-Resume.pdf">
            download -&gt;
          </a>
        </footer>
      </div>
    </div>
  )
}

function IntroScreen({ isTransitioning, onExplore, onResumeClick }) {
  return (
    <main
      className={`intro-screen selection-screen${isTransitioning ? ' is-transitioning' : ''}`}
      aria-label="Portfolio welcome selection"
    >
      <div className="selection-frame" style={{ '--logo-src': `url(${starLogo})` }}>
        <header className="selection-name" aria-label="Sebastian Michael Salazar">
          <span>Sebastian Michael</span>
          <strong>Salazar</strong>
        </header>

        <section className="choice-panel portfolio-choice" aria-labelledby="portfolio-choice-title">
          <div className="panel-noise" aria-hidden="true" />
          <p className="choice-kicker">portfolio / direct links</p>
          <h1 id="portfolio-choice-title">Portfolio</h1>
          <p className="choice-copy">
            The quick recruiter lane: resume, LinkedIn, GitHub, and the clean proof that
            I can build, communicate, and ship.
          </p>

          <div className="portfolio-link-grid" aria-label="Portfolio links">
            <button type="button" onClick={onResumeClick}>
              resume -&gt;
            </button>
            <a href="https://www.linkedin.com/in/smscs/" target="_blank" rel="noreferrer">
              linkedin -&gt;
            </a>
            <a href="https://github.com/sms-cs" target="_blank" rel="noreferrer">
              github -&gt;
            </a>
          </div>

          <div className="portfolio-notes" aria-hidden="true">
            {portfolioNotes.map(([number, label]) => (
              <span key={label}>
                <b>{number}</b>
                {label}
              </span>
            ))}
          </div>

          <div className="portfolio-tags" aria-label="Portfolio tags">
            {introTags.map((tag) => (
              <span key={tag}>{tag}</span>
            ))}
          </div>
        </section>

        <section className="choice-panel explore-choice" aria-labelledby="explore-choice-title">
          <div className="collage-type" aria-hidden="true">
            <span>SMS</span>
            <span>JP-01</span>
            <span>ENTER</span>
          </div>
          <div className="ripped-strip" aria-hidden="true" />
          <div className="eye-bars" aria-hidden="true">
            <span />
            <span />
            <span />
          </div>

          <p className="choice-kicker">experimental page / current build</p>
          <h2 id="explore-choice-title">Explore the Site</h2>
          <p className="choice-copy">
            Opens the main portfolio build: projects, experience, profile notes, and the
            stranger visual system I am still shaping.
          </p>

          <div className="laptop-stage">
            <img className="choice-laptop" src={laptopPerson} alt="Person sitting with a laptop" />
          </div>

          <button
            className="enter-site-link"
            type="button"
            onClick={onExplore}
            disabled={isTransitioning}
          >
            enter site -&gt;
          </button>
        </section>
      </div>
    </main>
  )
}

function ExploreScreen({ onResumeClick }) {
  return (
    <main className="empty-screen explore-screen" aria-label="Portfolio content">
      <div className="site-atmosphere" aria-hidden="true">
        <span className="atmosphere-eye" />
        <span className="atmosphere-paper" />
        <span className="atmosphere-number">7</span>
      </div>

      <div className="explore-shell">
        <section className="explore-hero" id="about">
          <div className="explore-hero-copy">
            <p className="eyebrow">Sebastian Michael Salazar / portfolio</p>
            <h1>Software with taste, rhythm, and a little weirdness.</h1>
            <p className="hero-summary">
              I am a computer science graduate student building full-stack tools,
              cybersecurity foundations, and interfaces with enough personality to feel
              human without losing the point.
            </p>

            <div className="hero-actions">
              <button type="button" onClick={onResumeClick}>
                resume preview -&gt;
              </button>
              <a href="https://github.com/sms-cs" target="_blank" rel="noreferrer">
                github -&gt;
              </a>
            </div>
          </div>

          <div className="explore-hero-visual" aria-hidden="true">
            <div className="hero-portrait-card">
              <span />
              <span />
              <span />
            </div>
            <div className="poster-stack">
              <span>BUILD</span>
              <span>SHIP</span>
              <span>STUDY</span>
              <span>STYLE</span>
            </div>
            <img src={laptopPerson} alt="" />
            <p>site still evolving / work is real</p>
          </div>
        </section>

        <section className="ticker-strip" aria-label="Profile highlights">
          {tickerItems.map((item) => (
            <span key={item}>{item}</span>
          ))}
        </section>

        <ul className="quick-facts" aria-label="Quick facts">
          {quickFacts.map(([label, value]) => (
            <li key={label}>
              <span>{label}</span>
              <strong>{value}</strong>
            </li>
          ))}
        </ul>

        <section className="field-note-strip" aria-label="Portfolio field notes">
          <div className="field-note-copy">
            <p className="eyebrow">field notes / working style</p>
            <h2>Not just clean. Not just loud.</h2>
          </div>
          <div className="field-note-grid">
            {fieldNotes.map(([number, label]) => (
              <span key={label}>
                <b>{number}</b>
                {label}
              </span>
            ))}
          </div>
        </section>

        <section className="content-section profile-section">
          <p className="section-number">00</p>
          <div>
            <h2>Profile</h2>
            <div className="profile-grid">
              <p>
                I like practical software that still has a point of view: clean systems,
                clear handoff, useful automation, and interfaces that do not feel cloned
                from the same template.
              </p>
              <div className="skill-list">
                {skillRows.map(([label, value]) => (
                  <article key={label}>
                    <span>{label}</span>
                    <p>{value}</p>
                  </article>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section className="content-section experience-section" id="experience">
          <p className="section-number">01</p>
          <div>
            <h2>Experience</h2>
            <div className="timeline-list">
              {experienceItems.map((item) => (
                <article className="timeline-item" key={`${item.role}-${item.place}`}>
                  <div>
                    <h3>{item.role}</h3>
                    <p>{item.place}</p>
                  </div>
                  <time>{item.time}</time>
                  <p>{item.detail}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="content-section projects-section" id="projects">
          <p className="section-number">02</p>
          <div>
            <h2>Selected work</h2>
            <div className="project-grid">
              {projectItems.map((project, index) => (
                <article className="project-card" key={project.title}>
                  <div>
                    <span>{String(index + 1).padStart(2, '0')}</span>
                    <span>{project.label}</span>
                  </div>
                  <h3>{project.title}</h3>
                  <p className="project-meta">{project.meta}</p>
                  <p>{project.detail}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="content-section contact-section" id="contacts">
          <p className="section-number">03</p>
          <div>
            <h2>Contact</h2>
            <p>
              Still shaping the final site, but the important stuff is live. Reach out for
              software roles, project ideas, or anything that needs a thoughtful builder
              who can keep the work organized and make it look considered.
            </p>
            <div className="contact-links">
              <a href="mailto:sebsmike21@gmail.com">email -&gt;</a>
              <a href="https://www.linkedin.com/in/smscs/" target="_blank" rel="noreferrer">
                linkedin -&gt;
              </a>
            </div>
          </div>
        </section>
      </div>
    </main>
  )
}

function App() {
  const [isExploring, setIsExploring] = useState(false)
  const [isTransitioning, setIsTransitioning] = useState(false)
  const [isResumeOpen, setIsResumeOpen] = useState(false)

  function handleExplore() {
    if (isTransitioning) return

    setIsTransitioning(true)

    window.setTimeout(() => {
      setIsExploring(true)
      setIsTransitioning(false)
    }, 720)
  }

  return (
    <>
      <PageChrome
        showNav={isExploring}
        showProfileLinks={isExploring}
        onResumeClick={() => setIsResumeOpen(true)}
      />
      {isExploring ? (
        <ExploreScreen onResumeClick={() => setIsResumeOpen(true)} />
      ) : (
        <IntroScreen
          isTransitioning={isTransitioning}
          onExplore={handleExplore}
          onResumeClick={() => setIsResumeOpen(true)}
        />
      )}
      {isResumeOpen && <ResumeModal onClose={() => setIsResumeOpen(false)} />}
    </>
  )
}

export default App
