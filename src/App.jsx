import { useEffect, useRef, useState } from 'react'
import centerStreet from './assets/selection-center-street.jpg'
import laptopPerson from './assets/laptop-person-clean.png'
import starFaceArt from './assets/star-face-art.jpg'
import starLogo from './assets/top-left-logo.png'
import starMouthArt from './assets/star-mouth-art.jpg'
import './App.css'

const resumeUrl = `${import.meta.env.BASE_URL}resume_sms.pdf`
const resumePreviewUrl = `${import.meta.env.BASE_URL}resume-preview.png`

const socialLinks = [
  { label: 'resume', href: resumeUrl, isButton: true },
  { label: 'linkedin', href: 'https://www.linkedin.com/in/smscs/' },
  { label: 'github', href: 'https://github.com/sms-cs' },
]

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

const portfolioSections = [
  {
    number: '01',
    title: 'About',
    body: 'Computer science student building toward software engineering, product-minded tools, and clean interfaces with a little personality.',
  },
  {
    number: '02',
    title: 'Experience',
    body: 'Coursework, technical projects, and early career work will sit here once the full portfolio copy is locked in.',
  },
  {
    number: '03',
    title: 'Projects',
    body: 'Featured builds, case studies, GitHub links, screenshots, and short technical notes will live in this lane.',
  },
  {
    number: '04',
    title: 'Contact',
    body: 'Quick access to resume, LinkedIn, GitHub, and email-ready contact details for recruiters.',
  },
]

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

function Preloader({ progress }) {
  return (
    <main className="preloader-screen" aria-label="Loading portfolio">
      <span
        className="site-mark"
        style={{ '--logo-src': `url(${starLogo})` }}
        aria-hidden="true"
      />

      <section className="loader-panel">
        <p>loading site</p>
        <strong>{String(progress).padStart(3, '0')}%</strong>
        <div className="loader-track" aria-hidden="true">
          <span style={{ width: `${progress}%` }} />
        </div>
      </section>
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

function SelectionScreen({ onSelect }) {
  return (
    <main className="home-screen home-screen-minimal" aria-label="Choose portfolio or explore">
      <div className="selection-top-mark" aria-hidden="true">
        <span style={{ '--logo-src': `url(${starLogo})` }} />
      </div>

      <section className="selection-guide" aria-hidden="true">
        <p>select screen</p>
        <span />
      </section>

      <section className="minimal-card-row" aria-label="Select screen">
        <button
          className="selection-card selection-card-portfolio"
          type="button"
          onMouseMove={handleSelectionCardMove}
          onClick={() => onSelect('portfolio')}
        >
          <span className="selection-card-art selection-card-art-portfolio">
            <img src={starMouthArt} alt="" aria-hidden="true" />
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
              src={centerStreet}
              alt=""
              aria-hidden="true"
            />
            <img
              className="selection-card-star"
              src={starFaceArt}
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
    </main>
  )
}

function LinkCluster({ onResume }) {
  return (
    <div className="link-cluster" aria-label="Profile links">
      {socialLinks.map((link) => {
        if (link.isButton) {
          return (
            <button key={link.label} type="button" onClick={onResume}>
              {link.label} -&gt;
            </button>
          )
        }

        return (
          <a key={link.label} href={link.href} target="_blank" rel="noreferrer">
            {link.label} -&gt;
          </a>
        )
      })}
    </div>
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

function PortfolioRoute({ onResume }) {
  return (
    <section className="route-content portfolio-content">
      <nav className="route-nav" aria-label="Portfolio sections">
        <a href="#about">About</a>
        <a href="#experience">Experience</a>
        <a href="#projects">Projects</a>
        <a href="#contact">Contact</a>
      </nav>

      <header className="portfolio-hero">
        <p>software engineer / portfolio</p>
        <h1>
          Hello, my name is
          <span>Sebastian Salazar.</span>
        </h1>
        <small>building clean systems, useful products, and an internet corner that still feels like me.</small>
        <LinkCluster onResume={onResume} />
      </header>

      <div className="portfolio-grid">
        {portfolioSections.map((section) => (
          <article id={section.title.toLowerCase()} key={section.title} className="portfolio-card">
            <span>{section.number}</span>
            <h2>{section.title}</h2>
            <p>{section.body}</p>
          </article>
        ))}
      </div>
    </section>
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
      <span
        className="site-mark"
        style={{ '--logo-src': `url(${starLogo})` }}
        aria-hidden="true"
      />
      <MixedMediaField tone={route} />

      {route === 'portfolio' ? (
        <PortfolioRoute onResume={() => setIsResumeOpen(true)} />
      ) : (
        <ExploreRoute />
      )}

      {route === 'explore' && <DuckFollower />}

      <button className="back-orbit" type="button" onClick={onBack}>
        <span aria-hidden="true" />
        back to selection
      </button>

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
        const nextProgress = Math.min(
          100,
          currentProgress + Math.max(2, Math.round((100 - currentProgress) * 0.18)),
        )

        if (nextProgress === 100) {
          window.clearInterval(loader)
          window.setTimeout(() => setIsLoaded(true), 420)
        }

        return nextProgress
      })
    }, 90)

    return () => window.clearInterval(loader)
  }, [])

  if (!isLoaded) {
    return <Preloader progress={progress} />
  }

  if (selectedRoute) {
    return <RouteScreen route={selectedRoute} onBack={() => setSelectedRoute(null)} />
  }

  return <SelectionScreen onSelect={setSelectedRoute} />
}

export default App
