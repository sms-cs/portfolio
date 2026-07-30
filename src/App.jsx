import { useState } from 'react'
import './App.css'
import ogiqLogo from './assets/experience-ogiq.png'
import quCasLogo from './assets/experience-quinnipiac-cas.png'
import linkedInHeadshot from './assets/linkedin-headshot.jpg'

const resumeUrl = `${import.meta.env.BASE_URL}resume_sms.pdf`

const exploreBlocks = [
  { label: 'Portfolio', href: '#profile' },
  { label: 'Experiments', href: '#projects' },
  { label: 'Notes', href: '#salostack' },
]

const stackSkills = [
  {
    name: 'React',
    logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/react/react-original.svg',
  },
  {
    name: 'JavaScript',
    logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/javascript/javascript-original.svg',
  },
  {
    name: 'Python',
    logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/python/python-original.svg',
  },
  {
    name: 'Java',
    logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/java/java-original.svg',
  },
  {
    name: 'C++',
    logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/cplusplus/cplusplus-original.svg',
  },
  {
    name: 'SQL',
    logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/mysql/mysql-original.svg',
  },
]

function ProfileIcon({ type }) {
  const icons = {
    resume: (
      <>
        <path d="M7 3h7l4 4v14H7z" />
        <path d="M14 3v5h5" />
        <path d="M10 13h6" />
        <path d="M10 17h5" />
      </>
    ),
    location: (
      <>
        <path d="M12 21s7-5.2 7-11a7 7 0 0 0-14 0c0 5.8 7 11 7 11z" />
        <circle cx="12" cy="10" r="2.4" />
      </>
    ),
    language: (
      <>
        <circle cx="12" cy="12" r="9" />
        <path d="M3.6 9h16.8" />
        <path d="M3.6 15h16.8" />
        <path d="M12 3c2 2.1 3.1 5.1 3.1 9S14 18.9 12 21" />
        <path d="M12 3c-2 2.1-3.1 5.1-3.1 9s1.1 6.9 3.1 9" />
      </>
    ),
    jobs: (
      <>
        <path d="M9 7V5.8A1.8 1.8 0 0 1 10.8 4h2.4A1.8 1.8 0 0 1 15 5.8V7" />
        <path d="M5 7h14v11.5A1.5 1.5 0 0 1 17.5 20h-11A1.5 1.5 0 0 1 5 18.5z" />
        <path d="M5 11.5h14" />
        <path d="M10 12v1.5h4V12" />
      </>
    ),
  }

  return (
    <span className="profile-info-icon" aria-hidden="true">
      <svg viewBox="0 0 24 24" focusable="false">
        {icons[type]}
      </svg>
    </span>
  )
}

function SocialIcon({ type }) {
  if (type === 'github') {
    return (
      <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
        <path d="M12 .5C5.65.5.5 5.65.5 12c0 5.08 3.29 9.38 7.86 10.9.58.1.79-.25.79-.56 0-.28-.01-1.02-.02-2-3.2.7-3.88-1.54-3.88-1.54-.52-1.33-1.28-1.68-1.28-1.68-1.05-.72.08-.7.08-.7 1.16.08 1.77 1.2 1.77 1.2 1.03 1.76 2.7 1.25 3.36.96.1-.75.4-1.25.73-1.54-2.55-.29-5.24-1.28-5.24-5.68 0-1.25.45-2.28 1.19-3.08-.12-.29-.52-1.46.11-3.04 0 0 .97-.31 3.18 1.18A11.1 11.1 0 0 1 12 6.03c.98 0 1.96.13 2.88.39 2.2-1.49 3.17-1.18 3.17-1.18.63 1.58.23 2.75.11 3.04.74.8 1.18 1.83 1.18 3.08 0 4.41-2.69 5.39-5.25 5.67.41.36.78 1.06.78 2.14 0 1.54-.01 2.79-.01 3.17 0 .31.21.67.8.56A11.51 11.51 0 0 0 23.5 12C23.5 5.65 18.35.5 12 .5z" />
      </svg>
    )
  }

  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
      <path d="M20.45 20.45h-3.56v-5.57c0-1.33-.02-3.04-1.85-3.04-1.86 0-2.14 1.45-2.14 2.95v5.66H9.34V9h3.42v1.56h.05c.48-.91 1.64-1.86 3.37-1.86 3.6 0 4.27 2.37 4.27 5.46v6.29zM5.32 7.43a2.06 2.06 0 1 1 0-4.12 2.06 2.06 0 0 1 0 4.12zM7.1 20.45H3.54V9H7.1v11.45z" />
    </svg>
  )
}

export default function App() {
  const [isResumeOpen, setIsResumeOpen] = useState(false)

  return (
    <main className="home-shell" aria-label="Sebastian Michael Salazar portfolio">
      <section className="bento-grid" aria-label="Portfolio sections">
        <article className="bento-card tile-profile" id="profile">
          <button className="profile-resume-button" type="button" onClick={() => setIsResumeOpen(true)}>
            <ProfileIcon type="resume" />
            <span>Resume</span>
          </button>
          <div className="profile-photo">
            <img src={linkedInHeadshot} alt="Sebastian Michael Salazar" />
          </div>
          <div className="profile-copy">
            <h2 className="profile-name">Sebastian Michael Salazar</h2>
            <p className="profile-summary">
              Recent Computer Science graduate finishing my Master's in Cybersecurity.
            </p>
          </div>
          <div className="profile-info-list" aria-label="Profile details">
            <div className="profile-info-row">
              <ProfileIcon type="location" />
              <span>New York</span>
            </div>
            <div className="profile-info-row">
              <ProfileIcon type="language" />
              <span>English and Spanish</span>
            </div>
            <div className="profile-info-row">
              <ProfileIcon type="jobs" />
              <span>Looking for software engineering and cybersecurity roles</span>
            </div>
          </div>
          <div className="profile-socials" aria-label="Social links">
            <a href="https://github.com/sms-cs" target="_blank" rel="noreferrer" aria-label="GitHub">
              <SocialIcon type="github" />
            </a>
            <a href="https://www.linkedin.com/in/smscs/" target="_blank" rel="noreferrer" aria-label="LinkedIn">
              <SocialIcon type="linkedin" />
            </a>
          </div>
        </article>

        <article className="bento-card tile-about" id="about">
          <p className="eyebrow">About</p>
          <h2>Aspiring software engineer building useful systems with personality.</h2>
          <p>
            Recent Computer Science graduate from Quinnipiac University and incoming
            M.S. Cybersecurity student focused on software development, cybersecurity,
            and practical full-stack projects.
          </p>
        </article>

        <article className="bento-card tile-stack" id="stack">
          <div className="stack-heading">
            <div className="stack-label">
              <span className="stack-logo" aria-hidden="true">
                <span />
                <span />
                <span />
              </span>
              <span>My Stacks</span>
            </div>
          </div>
          <div className="stack-grid" aria-label="Technology stack skills">
            {stackSkills.map((skill) => (
              <div className="stack-skill" key={skill.name}>
                <span className="skill-icon" aria-hidden="true">
                  <img src={skill.logo} alt="" loading="lazy" />
                </span>
                <span>{skill.name}</span>
              </div>
            ))}
          </div>
          <button className="stack-action" type="button">
            View Tech Stack
          </button>
        </article>

        <article className="bento-card tile-projects" id="projects">
          <div className="project-heading">
            <div className="project-label">
              <span className="project-logo" aria-hidden="true">
                <span />
                <span />
              </span>
              <span>Projects</span>
            </div>
          </div>
          <div className="project-carousel" aria-label="Project preview carousel">
            <div className="project-track">
              <span />
              <span />
              <span />
              <span />
              <span />
              <span />
              <span />
              <span />
            </div>
          </div>
          <button className="project-action" type="button">
            View All Projects
          </button>
        </article>

        <article className="bento-card tile-work" id="work">
          <div className="experience-heading">
            <div className="experience-label">
              <span className="experience-logo" aria-hidden="true">
                <span />
                <span />
              </span>
              <span>Experience</span>
            </div>
          </div>
          <div className="experience-list" aria-label="Recent work experience">
            <div className="experience-item">
              <span className="experience-mark" aria-hidden="true">
                <img src={ogiqLogo} alt="" />
              </span>
              <div>
                <h3>OGiQ Summer Analyst</h3>
                <p>Options Group - Internship</p>
              </div>
              <time>Jun 2025 - Aug 2025</time>
            </div>
            <div className="experience-item">
              <span className="experience-mark" aria-hidden="true">
                <img src={quCasLogo} alt="" />
              </span>
              <div>
                <h3>Undergraduate Research Assistant</h3>
                <p>Quinnipiac University College of Arts & Sciences</p>
              </div>
              <time>Nov 2024 - Jan 2025</time>
            </div>
          </div>
          <a className="experience-action" href="https://www.linkedin.com/in/smscs/" target="_blank" rel="noreferrer">
            View LinkedIn
          </a>
        </article>

        <div className="bento-card tile-blank" aria-hidden="true" />

        <article className="bento-card tile-salostack" id="salostack">
          <p className="eyebrow">Salostack Involvement</p>
          <h2>&nbsp;</h2>
          <p>&nbsp;</p>
        </article>

        <article className="bento-card tile-explore" id="explore">
          <p className="eyebrow">Explore the Site</p>
          <h2>Blocks that can become separate routes later.</h2>
          <div className="explore-links" aria-label="Explore shortcuts">
            {exploreBlocks.map((block) => (
              <a href={block.href} key={block.label}>
                {block.label}
              </a>
            ))}
          </div>
        </article>

        <article className="bento-card tile-together" id="contact">
          <p className="eyebrow">Let's Work Together</p>
          <h2>Open to internships, projects, and software opportunities.</h2>
          <a className="contact-button" href="https://www.linkedin.com/in/smscs/" target="_blank" rel="noreferrer">
            Contact me
          </a>
        </article>
      </section>

      {isResumeOpen && (
        <div className="resume-modal-layer" role="presentation">
          <section className="resume-modal" role="dialog" aria-modal="true" aria-label="Resume preview">
            <header className="resume-modal-header">
              <div>
                <p>Resume Preview</p>
                <h2>Sebastian Michael Salazar</h2>
              </div>
              <button className="resume-modal-close" type="button" onClick={() => setIsResumeOpen(false)}>
                Close
              </button>
            </header>
            <iframe className="resume-preview" title="Sebastian Salazar resume preview" src={resumeUrl} />
            <a className="resume-download" href={resumeUrl} download="Sebastian-Salazar-Resume.pdf">
              Download Resume
            </a>
          </section>
        </div>
      )}
    </main>
  )
}
