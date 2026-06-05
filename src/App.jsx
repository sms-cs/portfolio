import { useEffect, useRef, useState } from 'react'
import exploreSonicDj from './assets/explore-sonic-dj.jpg'
import globeStarMark from './assets/globe-star-mark.jpg'
import laptopPerson from './assets/laptop-person-clean.png'
import linkedInHeadshot from './assets/linkedin-headshot.jpg'
import starLogo from './assets/top-left-logo.png'
import './App.css'

const resumeUrl = `${import.meta.env.BASE_URL}resume_sms.pdf`
const resumePreviewUrl = `${import.meta.env.BASE_URL}resume-preview.png`

const routes = {
  portfolio: {
    eyebrow: 'portfolio route',
    title: 'Portfolio',
  },
  explore: {
    eyebrow: 'explore route',
    title: 'Explore',
  },
}

const exploreCards = [
  {
    id: 'visual-board',
    title: 'visual board',
    body: 'A place for references, scans, posters, fashion, old web texture, and weird little interface ideas.',
  },
  {
    id: 'tools',
    title: 'tool shelf',
    body: 'Tiny experiments can live here later: playlists, cursor toys, calculators, notes, or whatever feels useful.',
  },
  {
    id: 'notes',
    title: 'process log',
    body: 'A loose changelog for what the site is becoming, what inspired it, and what is still under construction.',
  },
]

const storyFrames = [
  { label: 'photo', detail: 'reference stills' },
  { label: 'collage', detail: 'cut paper / scan' },
  { label: 'draw', detail: 'marks and icons' },
  { label: 'motion', detail: 'mini movie loops' },
]

const warpGridLines = Array.from({ length: 19 }, (_, index) => index)

const portfolioMenuItems = [
  { label: 'About', target: 'portfolio-about' },
  { label: 'Education', target: 'portfolio-education' },
  { label: 'Experience', target: 'portfolio-experience' },
  { label: 'Projects', target: 'portfolio-projects' },
  { label: 'Contact', target: 'portfolio-contact' },
]

function MixedMediaField({ tone = 'light' }) {
  return (
    <div className={`mixed-media-field mixed-media-field-${tone}`} aria-hidden="true">
      <span className="media-scrap media-scrap-photo" />
      <span className="media-scrap media-scrap-paper" />
      <span className="media-scrap media-scrap-line" />
      <span className="media-scrap media-scrap-tag">photo / collage / draw</span>
      <span className="media-scrap media-scrap-frame" />
    </div>
  )
}

function Preloader({ progress, onSkip }) {
  const isComplete = progress >= 100

  return (
    <main
      className={`preloader-screen ${isComplete ? 'preloader-screen-complete' : ''}`}
      aria-label="Loading portfolio"
    >
      <section className="preloader-bubble" aria-label={`Loading ${progress}%`}>
        <strong className="preloader-percent">
          {progress}
          <small>%</small>
        </strong>
        <span
          className="preloader-logo"
          style={{ '--logo-src': `url(${starLogo})` }}
          aria-hidden="true"
        />
      </section>

      <section className="preloader-intro-panel" aria-label="Portfolio introduction">
        <div className="preloader-intro-copy">
          <p>Hello, my name is</p>
          <h1>Sebastian Michael Salazar</h1>
          <strong>a computer science graduate.</strong>
        </div>
      </section>

      <nav className="selection-footer-links preloader-footer-links" aria-label="Loading controls">
        <button type="button" onClick={onSkip}>
          Skip loading
        </button>
      </nav>
    </main>
  )
}

function handleSelectionCardMove(event) {
  const bounds = event.currentTarget.getBoundingClientRect()
  const x = ((event.clientX - bounds.left) / bounds.width) * 100
  const y = ((event.clientY - bounds.top) / bounds.height) * 100

  event.currentTarget.style.setProperty('--card-x', `${x}%`)
  event.currentTarget.style.setProperty('--card-y', `${y}%`)
}

function handlePortfolioGridEnter(event) {
  event.currentTarget.style.setProperty('--grid-speed', '6.5s')
}

function handlePortfolioGridLeave(event) {
  event.currentTarget.style.removeProperty('--grid-speed')
}

function WarpGrid({
  className = 'selection-warp-grid',
  filterId = 'selection-warp-grid-filter',
  scale = 24,
}) {
  return (
    <svg
      className={className}
      viewBox="0 0 420 280"
      preserveAspectRatio="none"
      aria-hidden="true"
    >
      <defs>
        <filter id={filterId}>
          <feTurbulence
            type="fractalNoise"
            baseFrequency="0.012 0.026"
            numOctaves="2"
            seed="8"
            result="noise"
          >
            <animate
              attributeName="baseFrequency"
              dur="16s"
              repeatCount="indefinite"
              values="0.012 0.026;0.022 0.014;0.01 0.03;0.012 0.026"
            />
          </feTurbulence>
          <feDisplacementMap
            in="SourceGraphic"
            in2="noise"
            scale={scale}
            xChannelSelector="R"
            yChannelSelector="G"
          />
        </filter>
      </defs>
      <g filter={`url(#${filterId})`}>
        {warpGridLines.map((line) => (
          <line
            key={`vertical-${line}`}
            x1={line * 24}
            x2={line * 24}
            y1="-20"
            y2="300"
          />
        ))}
        {warpGridLines.map((line) => (
          <line
            key={`horizontal-${line}`}
            x1="-20"
            x2="440"
            y1={line * 17}
            y2={line * 17}
          />
        ))}
      </g>
    </svg>
  )
}

function SelectionScreen({ onSelect }) {
  const [isInfoOpen, setIsInfoOpen] = useState(false)

  return (
    <main className="home-screen home-screen-minimal" aria-label="Choose portfolio or explore">
      <button
        className="selection-top-mark"
        type="button"
        onClick={() => setIsInfoOpen((currentValue) => !currentValue)}
        aria-expanded={isInfoOpen}
        aria-controls="selection-about-card"
        aria-label="About this site"
      >
        <img src={globeStarMark} alt="" aria-hidden="true" />
      </button>

      {isInfoOpen && (
        <section className="selection-about-card" id="selection-about-card">
          <p>about</p>
          <strong>Sebastian Salazar</strong>
          <span>
            Computer science student building toward software engineering with a site split
            between work and experiments.
          </span>
          <span>
            Portfolio is for resume, projects, experience, and recruiter links. Explore is
            for visual ideas, tools, references, and weird little internet things.
          </span>
        </section>
      )}

      <section className="selection-guide" aria-hidden="true">
        <p>select screen</p>
        <span />
      </section>

      <section className="minimal-card-row" aria-label="Select screen">
        <button
          className="selection-card selection-card-portfolio"
          type="button"
          onMouseEnter={handlePortfolioGridEnter}
          onMouseLeave={handlePortfolioGridLeave}
          onMouseMove={handleSelectionCardMove}
          onClick={() => onSelect('portfolio')}
        >
          <span className="selection-card-art selection-card-art-portfolio">
            <WarpGrid />
            <span
              className="selection-card-logo selection-card-logo-large"
              style={{ '--logo-src': `url(${starLogo})` }}
              aria-hidden="true"
            />
          </span>
          <span className="selection-card-title">Portfolio</span>
        </button>

        <button
          className="selection-card selection-card-explore"
          type="button"
          onMouseMove={handleSelectionCardMove}
          onClick={() => onSelect('explore')}
        >
          <span className="selection-card-art selection-card-art-explore">
            <img
              className="selection-card-photo"
              src={exploreSonicDj}
              alt=""
              aria-hidden="true"
            />
            <span
              className="selection-card-logo selection-card-logo-red"
              style={{ '--logo-src': `url(${starLogo})` }}
              aria-hidden="true"
            />
          </span>
          <span className="selection-card-title">Explore the Site</span>
        </button>
      </section>

      <nav className="selection-footer-links" aria-label="Profile links">
        <a href={resumeUrl} target="_blank" rel="noreferrer">
          resume
        </a>
        <a href="https://www.linkedin.com/in/smscs/" target="_blank" rel="noreferrer">
          linkedin
        </a>
        <a href="https://github.com/sms-cs" target="_blank" rel="noreferrer">
          github
        </a>
      </nav>
    </main>
  )
}

function ResumeModal({ onClose }) {
  return (
    <div className="resume-modal" role="dialog" aria-modal="true" aria-label="Resume preview">
      <div className="resume-modal-card">
        <div className="resume-modal-top">
          <p>resume preview</p>
          <button type="button" onClick={onClose}>
            close
          </button>
        </div>

        <img src={resumePreviewUrl} alt="Sebastian Salazar resume preview" />

        <div className="resume-modal-actions">
          <a href={resumeUrl} target="_blank" rel="noreferrer">
            open pdf -&gt;
          </a>
          <a href={resumeUrl} download>
            download -&gt;
          </a>
        </div>
      </div>
    </div>
  )
}

function DuckFollower() {
  const duckRef = useRef(null)

  useEffect(() => {
    const duck = duckRef.current

    if (!duck) return undefined

    const current = {
      x: window.innerWidth * 0.72,
      y: window.innerHeight * 0.58,
    }
    const target = { ...current }
    let animationFrame = 0

    function updateDuckPosition() {
      current.x += (target.x - current.x) * 0.14
      current.y += (target.y - current.y) * 0.14

      duck.style.setProperty('--duck-x', `${current.x}px`)
      duck.style.setProperty('--duck-y', `${current.y}px`)
      duck.style.setProperty('--duck-flip', target.x < current.x ? '-1' : '1')

      animationFrame = window.requestAnimationFrame(updateDuckPosition)
    }

    function handlePointerMove(event) {
      target.x = event.clientX
      target.y = event.clientY
    }

    duck.style.setProperty('--duck-x', `${current.x}px`)
    duck.style.setProperty('--duck-y', `${current.y}px`)
    window.addEventListener('pointermove', handlePointerMove)
    animationFrame = window.requestAnimationFrame(updateDuckPosition)

    return () => {
      window.removeEventListener('pointermove', handlePointerMove)
      window.cancelAnimationFrame(animationFrame)
    }
  }, [])

  return (
    <div className="duck-follower" ref={duckRef} aria-hidden="true">
      <span className="duck-shadow" />
      <span className="duck-tail" />
      <span className="duck-body">
        <i className="duck-wing" />
        <i className="duck-foot duck-foot-left" />
        <i className="duck-foot duck-foot-right" />
      </span>
      <span className="duck-head">
        <i className="duck-eye" />
        <i className="duck-beak" />
      </span>
    </div>
  )
}

function SebGptWidget() {
  const [isOpen, setIsOpen] = useState(false)
  const [draft, setDraft] = useState('')
  const [messages, setMessages] = useState([])
  const replyTimers = useRef([])

  useEffect(() => {
    const timers = replyTimers.current

    return () => {
      timers.forEach((timer) => window.clearTimeout(timer))
    }
  }, [])

  function handleSubmit(event) {
    event.preventDefault()

    const messageText = draft.trim()

    if (!messageText) return

    const userId = window.crypto?.randomUUID?.() ?? `user-${Date.now()}`
    const replyId = window.crypto?.randomUUID?.() ?? `reply-${Date.now()}`

    setMessages((currentMessages) => [
      ...currentMessages,
      { id: userId, role: 'user', text: messageText },
      { id: replyId, role: 'bot', text: 'thinking', isThinking: true },
    ])
    setDraft('')

    const timer = window.setTimeout(() => {
      setMessages((currentMessages) =>
        currentMessages.map((message) =>
          message.id === replyId
            ? { ...message, text: 'your mom', isThinking: false }
            : message,
        ),
      )
    }, 900)

    replyTimers.current.push(timer)
  }

  return (
    <aside className={`sebgpt-widget ${isOpen ? 'sebgpt-widget-open' : ''}`}>
      {isOpen && (
        <section className="sebgpt-panel" aria-label="SEBGPT chat">
          <header className="sebgpt-header">
            <div>
              <strong>SEBGPT</strong>
              <span>totally useful assistant</span>
            </div>
            <button type="button" onClick={() => setIsOpen(false)} aria-label="Close SEBGPT">
              close
            </button>
          </header>

          <div className="sebgpt-messages" aria-live="polite">
            {messages.length === 0 ? (
              <p className="sebgpt-empty">send a message.</p>
            ) : (
              messages.map((message) => (
                <p
                  className={`sebgpt-message sebgpt-message-${message.role} ${
                    message.isThinking ? 'sebgpt-message-thinking' : ''
                  }`}
                  key={message.id}
                >
                  {message.text}
                </p>
              ))
            )}
          </div>

          <form className="sebgpt-form" onSubmit={handleSubmit}>
            <input
              aria-label="Message SEBGPT"
              onChange={(event) => setDraft(event.target.value)}
              placeholder="say something"
              value={draft}
            />
            <button type="submit">send</button>
          </form>
        </section>
      )}

      <button
        className="sebgpt-bubble"
        type="button"
        onClick={() => setIsOpen((currentValue) => !currentValue)}
        aria-label={isOpen ? 'Close SEBGPT' : 'Open SEBGPT'}
      >
        SEBGPT
      </button>
    </aside>
  )
}

function BananaRainWidget() {
  const [isVisible, setIsVisible] = useState(true)
  const [bananas, setBananas] = useState([])
  const rainTimer = useRef(null)

  useEffect(() => {
    return () => window.clearTimeout(rainTimer.current)
  }, [])

  function startBananaRain() {
    const nextBananas = Array.from({ length: 34 }, (_, index) => ({
      id: `${Date.now()}-${index}`,
      delay: Math.random() * 0.85,
      duration: 2.5 + Math.random() * 1.45,
      left: Math.random() * 100,
      rotate: -80 + Math.random() * 160,
      size: 24 + Math.random() * 18,
      sway: -60 + Math.random() * 120,
    }))

    setBananas(nextBananas)
    window.clearTimeout(rainTimer.current)
    rainTimer.current = window.setTimeout(() => setBananas([]), 4400)
  }

  return (
    <>
      {bananas.length > 0 && (
        <div className="banana-rain-layer" aria-hidden="true">
          {bananas.map((banana) => (
            <span
              key={banana.id}
              className="banana-drop"
              style={{
                '--banana-delay': `${banana.delay}s`,
                '--banana-duration': `${banana.duration}s`,
                '--banana-left': `${banana.left}%`,
                '--banana-rotate': `${banana.rotate}deg`,
                '--banana-size': `${banana.size}px`,
                '--banana-sway': `${banana.sway}px`,
              }}
            >
              🍌
            </span>
          ))}
        </div>
      )}

      {isVisible && (
        <aside className="banana-popup" aria-label="Banana rain popup">
          <button
            className="banana-popup-close"
            type="button"
            onClick={() => setIsVisible(false)}
            aria-label="Close banana popup"
          >
            x
          </button>
          <button className="banana-popup-action" type="button" onClick={startBananaRain}>
            <span>break glass</span>
            banana rain
          </button>
        </aside>
      )}
    </>
  )
}

function handlePortfolioAboutMove(event) {
  const bounds = event.currentTarget.getBoundingClientRect()
  const x = ((event.clientX - bounds.left) / bounds.width - 0.5) * 2
  const y = ((event.clientY - bounds.top) / bounds.height - 0.5) * 2

  event.currentTarget.style.setProperty('--about-x', x.toFixed(3))
  event.currentTarget.style.setProperty('--about-y', y.toFixed(3))
}

function handlePortfolioAboutLeave(event) {
  event.currentTarget.style.setProperty('--about-x', '0')
  event.currentTarget.style.setProperty('--about-y', '0')
}

function PortfolioRoute({ onBack }) {
  const [isAboutModalOpen, setIsAboutModalOpen] = useState(false)
  const [isPortfolioMenuOpen, setIsPortfolioMenuOpen] = useState(false)

  function handlePortfolioMenuSelect(target) {
    setIsPortfolioMenuOpen(false)
    document.getElementById(target)?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  return (
    <>
      <span className="portfolio-top-mark" aria-hidden="true">
        <span
          className="portfolio-top-logo"
          style={{ '--logo-src': `url(${starLogo})` }}
        />
      </span>

      <section className="portfolio-grid-room" aria-label="Portfolio cover">
        <WarpGrid
          className="portfolio-page-warp-grid"
          filterId="portfolio-page-warp-grid-filter"
          scale={34}
        />
        <div className="portfolio-intro-panel">
          <div className="portfolio-cover-meta">
            <span>Y 2026</span>
            <span>Sebastian Michael Salazar</span>
            <span>Quinnipiac University</span>
          </div>
          <h1>Portfolio</h1>
          <strong>Computer Science graduate from Quinnipiac University.</strong>
          <div className="portfolio-intro-actions">
            <a href={resumeUrl} target="_blank" rel="noreferrer">
              View Resume
            </a>
            <button type="button">Contact Me</button>
          </div>
        </div>
      </section>

      <div className="portfolio-frame-shell" aria-hidden="true" />

      <section
        className="portfolio-card-section"
        id="portfolio-about"
        onMouseMove={handlePortfolioAboutMove}
        onMouseLeave={handlePortfolioAboutLeave}
      >
        <article className="portfolio-mini-card portfolio-profile-card">
          <div className="portfolio-photo-frame">
            <img src={linkedInHeadshot} alt="Sebastian Salazar" />
          </div>
          <span>01 About</span>
          <h2>Sebastian Salazar</h2>
          <p>
            Recent Computer Science graduate focused on software development,
            cybersecurity, and practical full-stack/AI projects.
          </p>
          <button
            className="portfolio-card-link"
            type="button"
            onClick={() => setIsAboutModalOpen(true)}
          >
            open about
          </button>
        </article>

        <article className="portfolio-mini-card portfolio-summary-card" id="portfolio-education">
          <span>02 Education</span>
          <h2>Quinnipiac University</h2>
          <p>
            Graduated from Quinnipiac University with a Bachelor of Science in Computer
            Science.
          </p>
          <div className="portfolio-education-lines" aria-label="Education details">
            <span>Quinnipiac University</span>
            <span>B.S. Computer Science</span>
            <span>2022 - 2026</span>
          </div>
          <div className="portfolio-card-tags" aria-label="Portfolio focus areas">
            <span>Graduated</span>
            <span>Computer Science</span>
            <span>2026</span>
          </div>
        </article>
      </section>

      <section className="portfolio-detail-sections" aria-label="Portfolio sections">
        <article className="portfolio-detail-section" id="portfolio-experience">
          <header>
            <span>03</span>
            <h2>Experience</h2>
          </header>
          <div className="portfolio-detail-copy">
            <p>
              Internship and professional experience will live here. For now this
              section is a clean placeholder for roles, responsibilities, and impact.
            </p>
            <dl className="portfolio-detail-list">
              <div>
                <dt>Focus</dt>
                <dd>Software engineering, cybersecurity, full-stack systems</dd>
              </div>
              <div>
                <dt>Status</dt>
                <dd>Seeking internship and entry-level opportunities</dd>
              </div>
            </dl>
          </div>
        </article>

        <article className="portfolio-detail-section" id="portfolio-projects">
          <header>
            <span>04</span>
            <h2>Projects</h2>
          </header>
          <div className="portfolio-detail-copy">
            <p>
              Project cards can go here next: Java, Python, React, Flask, SQL,
              Arduino, AI experiments, and TCP/IP networking work.
            </p>
            <div className="portfolio-project-strip" aria-label="Project placeholders">
              <span>Full-stack app</span>
              <span>AI tool</span>
              <span>Networking lab</span>
            </div>
          </div>
        </article>

        <article className="portfolio-detail-section" id="portfolio-contact">
          <header>
            <span>05</span>
            <h2>Contact</h2>
          </header>
          <div className="portfolio-detail-copy">
            <p>
              Open to internships, software engineering work, and projects where
              practical code meets strong visual direction.
            </p>
            <div className="portfolio-contact-links" aria-label="Contact links">
              <a href="https://www.linkedin.com/in/smscs/" target="_blank" rel="noreferrer">
                LinkedIn
              </a>
              <a href="https://github.com/sms-cs" target="_blank" rel="noreferrer">
                GitHub
              </a>
              <a href={resumeUrl} target="_blank" rel="noreferrer">
                Resume
              </a>
            </div>
          </div>
        </article>
      </section>

      <button className="portfolio-bottom-back" type="button" onClick={onBack}>
        <span className="portfolio-control-icon" aria-hidden="true">&larr;</span>
        <span className="portfolio-control-label">back to selection</span>
      </button>

      <aside className={`portfolio-section-menu ${isPortfolioMenuOpen ? 'portfolio-section-menu-open' : ''}`}>
        <button
          className="portfolio-section-trigger"
          type="button"
          onClick={() => setIsPortfolioMenuOpen((currentValue) => !currentValue)}
          aria-expanded={isPortfolioMenuOpen}
        >
          <span className="portfolio-control-label">scroll to continue</span>
          <span className="portfolio-control-icon" aria-hidden="true">&uarr;</span>
        </button>

        {isPortfolioMenuOpen && (
          <nav className="portfolio-section-list" aria-label="Portfolio sections">
            {portfolioMenuItems.map((item) => (
              <button
                key={item.label}
                type="button"
                onClick={() => handlePortfolioMenuSelect(item.target)}
              >
                {item.label}
              </button>
            ))}
          </nav>
        )}
      </aside>

      {isAboutModalOpen && (
        <div className="portfolio-about-modal-layer" role="presentation">
          <section className="portfolio-about-modal" role="dialog" aria-modal="true" aria-label="About page">
            <button
              className="portfolio-about-modal-close"
              type="button"
              onClick={() => setIsAboutModalOpen(false)}
              aria-label="Close about page"
            >
              close
            </button>
            <p>01 About</p>
            <h2>Sebastian Salazar</h2>
            <div className="portfolio-about-modal-empty">
              <span>
                Recent Computer Science graduate from Quinnipiac University and incoming
                M.S. Cybersecurity student focused on software development, cybersecurity,
                and practical full-stack/AI projects.
              </span>
            </div>
          </section>
        </div>
      )}
    </>
  )
}

function ExploreRoute() {
  return (
    <section className="route-content explore-content">
      <nav className="route-nav explore-nav" aria-label="Explore sections">
        <a href="#visuals">Visuals</a>
        <a href="#tools">Tools</a>
        <a href="#notes">Notes</a>
      </nav>

      <header className="explore-hero">
        <div>
          <p>explore / under construction</p>
          <h1>Nothing to see yet, but the room is open.</h1>
        </div>
        <img src={laptopPerson} alt="" aria-hidden="true" />
      </header>

      <section className="mixed-story" id="visuals" aria-label="Mixed media story direction">
        <div className="mixed-story-copy">
          <p>mixed media direction</p>
          <h2>Build the site like a mini movie you keep replaying.</h2>
          <span>
            Blend photography, collage, illustration, motion, and little interface toys into
            a story that still points back to the work.
          </span>
        </div>

        <div className="story-reel" aria-label="Mixed media ingredients">
          {storyFrames.map((frame) => (
            <article key={frame.label} className={`story-frame story-frame-${frame.label}`}>
              <strong>{frame.label}</strong>
              <span>{frame.detail}</span>
            </article>
          ))}
        </div>
      </section>

      <div className="explore-grid">
        {exploreCards.map((card, index) => (
          <article key={card.title} id={card.id} className="explore-card">
            <span>{String(index + 1).padStart(2, '0')}</span>
            <h2>{card.title}</h2>
            <p>{card.body}</p>
          </article>
        ))}
      </div>
    </section>
  )
}

function RouteScreen({ route, onBack }) {
  const routeContent = routes[route]
  const [isResumeOpen, setIsResumeOpen] = useState(false)

  return (
    <main className={`route-screen route-screen-${route}`} aria-label={`${routeContent.title} page`}>
      {route === 'explore' && (
        <>
          <span
            className="site-mark"
            style={{ '--logo-src': `url(${starLogo})` }}
            aria-hidden="true"
          />
          <MixedMediaField tone={route} />
        </>
      )}

      {route === 'portfolio' ? (
        <PortfolioRoute onBack={onBack} />
      ) : (
        <ExploreRoute />
      )}

      {route === 'explore' && <DuckFollower />}
      {route === 'explore' && <SebGptWidget />}
      {route === 'explore' && <BananaRainWidget />}

      {route === 'explore' && (
        <button className="back-orbit" type="button" onClick={onBack}>
          <span aria-hidden="true" />
          back to selection
        </button>
      )}

      {isResumeOpen && <ResumeModal onClose={() => setIsResumeOpen(false)} />}
    </main>
  )
}

function App() {
  const [progress, setProgress] = useState(0)
  const [isLoaded, setIsLoaded] = useState(false)
  const [selectedRoute, setSelectedRoute] = useState(null)

  useEffect(() => {
    const loader = window.setInterval(() => {
      setProgress((currentProgress) => {
        const nextProgress = Math.min(100, currentProgress + (currentProgress < 84 ? 2 : 1))

        if (nextProgress === 100) {
          window.clearInterval(loader)
          window.setTimeout(() => setIsLoaded(true), 980)
        }

        return nextProgress
      })
    }, 95)

    return () => window.clearInterval(loader)
  }, [])

  if (!isLoaded) {
    return (
      <Preloader
        progress={progress}
        onSkip={() => {
          setProgress(100)
          setIsLoaded(true)
        }}
      />
    )
  }

  if (selectedRoute) {
    return <RouteScreen route={selectedRoute} onBack={() => setSelectedRoute(null)} />
  }

  return <SelectionScreen onSelect={setSelectedRoute} />
}

export default App
