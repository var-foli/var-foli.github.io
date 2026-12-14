import { useEffect, useState } from 'react'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Card, CardContent } from '@/components/ui/card'
import { Separator } from '@/components/ui/separator'
import { portfolio } from '@/data/portfolio'
import terminalMark from '@/assets/terminal.svg'
import arrow from '@/assets/arrow.svg'
import envelope from '@/assets/mail.svg'
import milestone from '@/assets/milestone.svg'
import dotsDark from '@/assets/dots-dark.svg'
import projectArrow from '@/assets/project-arrow.svg'
import mufuPreview from '@/assets/mufu-preview.png'
import recipePreview from '@/assets/recipe-preview.png'

const sections = ['About', 'Experience', 'Projects']

function Icon({ kind = 'arrow' }) {
  return <img src={kind === 'mail' ? envelope : arrow} alt="" aria-hidden="true" />
}

function Destination({ url, children, className = '', label }) {
  if (!url) return <span className={className + ' unavailable-link'} aria-disabled="true" title={label + ' link coming soon'}>{children}</span>
  const external = /^https?:/i.test(url)
  return <a className={className} href={url} target={external ? '_blank' : undefined} rel={external ? 'noreferrer' : undefined}>{children}</a>
}

function SocialLinks({ footer = false }) {
  return <div className={'social-links flex items-center ' + (footer ? 'footer-links' : '')}>
    {portfolio.links.map(link => <Destination key={link.label} url={link.url} label={link.label} className="text-link">{link.label}<Icon kind={link.icon} /></Destination>)}
  </div>
}

function Header() {
  const [active, setActive] = useState('about')
  useEffect(() => {
    const update = () => {
      const offset = window.innerWidth < 640 ? 110 : 96
      let current = 'about'
      sections.forEach(label => {
        const section = document.getElementById(label.toLowerCase())
        if (section && section.getBoundingClientRect().top <= offset) current = section.id
      })
      setActive(current)
    }
    update()
    window.addEventListener('scroll', update, { passive: true })
    return () => window.removeEventListener('scroll', update)
  }, [])
  const resumeUrl = portfolio.resume && (/^https?:/i.test(portfolio.resume) ? portfolio.resume : import.meta.env.BASE_URL + portfolio.resume)
  return <header className="site-header sticky top-0 z-30">
    <nav className="site-container header-grid" aria-label="Main navigation">
      <a href="#about" className="wordmark flex items-center gap-2" aria-label={portfolio.name + ' home'}><span className="terminal-mark"><img src={terminalMark} alt="" /></span><span>{portfolio.name}</span></a>
      <div className="section-links flex items-center">
        {sections.map(label => <a key={label} href={'#' + label.toLowerCase()} className="nav-link" aria-current={active === label.toLowerCase() ? 'location' : undefined}>{label}</a>)}
      </div>
      {resumeUrl ? <Button variant="outline" asChild className="resume-button"><a href={resumeUrl} target="_blank" rel="noopener noreferrer" aria-label="Resume PDF (opens in a new tab)">Resume<Icon /></a></Button> : <Button variant="outline" disabled title="Resume coming soon" className="resume-button">Resume<Icon /></Button>}
    </nav>
    <Separator className="header-divider" />
  </header>
}

function SectionHeading({children }) {
  return <div className="section-heading"><h2>{children}</h2></div>
}

function Experience() {
  return <section id="experience" className="site-container content-section experience-section" aria-labelledby="experience-title">
    <Separator />
    <div className="section-inner">
      <div id="experience-title"><SectionHeading>Experience</SectionHeading></div>
      <ol className="timeline">
        {portfolio.experience.map(entry => <li key={entry.role + entry.organization} className="timeline-entry">
          <img className="timeline-milestone" src={milestone} alt="" aria-hidden="true" />
          <div className="role-details">
            <div className="role-heading"><div><h3>{entry.role}</h3><p className="organization">{entry.organization}</p></div><p className="role-dates">{entry.dates}</p></div>
            <ul className="accomplishments">{entry.accomplishments.map(text => <li key={text}>{text}</li>)}</ul>
          </div>
        </li>)}
      </ol>
    </div>
  </section>
}

function ProjectPreview({ type }) {
  const screenshots = {
    mufu: { src: mufuPreview, alt: 'MuFu application showing molecular prediction and dataset exploration options', width: 1736, height: 713 },
    recipes: { src: recipePreview, alt: 'Recipe Recommender application showing the ingredient search form', width: 1408, height: 436 },
  }
  const screenshot = screenshots[type]
  if (screenshot) return <div className="project-preview project-preview-screenshot">
    <img src={screenshot.src} alt={screenshot.alt} width={screenshot.width} height={screenshot.height} loading="lazy" decoding="async" />
  </div>

  const previews = {
    wad: { title: 'WAD / FILESYSTEM', lines: ['Binary archive → directory tree', 'C++ · FUSE · POSIX I/O', 'Read, create, write, remount'] },
  }
  const preview = previews[type]
  return <div className="project-preview" aria-hidden="true">
    <div className={'preview-window ' + (type === 'wad' ? 'preview-terminal' : 'preview-monitor')}>
      <div className="preview-toolbar"><span>{preview.title}</span><img src={dotsDark} alt="" /></div>
      {preview.statistic && <div className="monitor-reading"><strong>{preview.statistic}</strong><span>{preview.unit}</span></div>}
      <div className="preview-facts">{preview.lines.map(line => <p key={line}>{line}</p>)}</div>
    </div>
  </div>
}

function Projects() {
  return <section id="projects" className="site-container content-section projects-section" aria-labelledby="projects-title">
    <Separator />
    <div className="section-inner">
      <div id="projects-title"><SectionHeading>Projects</SectionHeading></div>
      <div className="project-grid grid grid-cols-1 sm:grid-cols-2">
        {portfolio.projects.map(project => <Card key={project.name} className="project-card" role="article" aria-label={project.name}>
          <ProjectPreview type={project.preview} />
          <CardContent className="project-details">
            <div>
              <p className="project-dates">{project.dates}</p>
              <h3>{project.name}</h3>
              {project.subtitle && <p className="project-subtitle">{project.subtitle}</p>}
              <p className="project-description">{project.description}</p>
            </div>
            <ul className="accomplishments project-accomplishments">{project.accomplishments.map(text => <li key={text}>{text}</li>)}</ul>
            <ul className="technology-tags flex flex-wrap gap-2" aria-label="Technologies">{project.technologies.map(tag => <li key={tag}><Badge variant="secondary" className="technology-tag">{tag}</Badge></li>)}</ul>
            {(project.url || project.liveUrl) && <div className="project-destinations flex flex-wrap gap-2">
              {project.liveUrl && <Destination url={project.liveUrl} label={project.name + ' live site'} className="project-link text-link">Visit site<img src={projectArrow} alt="" aria-hidden="true" /></Destination>}
              {project.url && <Destination url={project.url} label={project.name + ' repository'} className="project-link text-link">View on GitHub<img src={projectArrow} alt="" aria-hidden="true" /></Destination>}
            </div>}
          </CardContent>
        </Card>)}
      </div>
    </div>
  </section>
}

export default function App() {
  return <>
    <a href="#main" className="skip-link">Skip to content</a>
    <Header />
    <main id="main">
      <section id="about" className="site-container about-section" aria-labelledby="intro-title">
        <div className="introduction">
          <h1 id="intro-title">Software<br />Engineer</h1>
          <p className="intro-copy">{portfolio.intro}</p>
          <div className="skills-summary">
            <p className="skills-label">Skills</p>
            <ul className="skills-list" aria-label="Technical skills">{portfolio.skills.map(skill => <li key={skill}>{skill}</li>)}</ul>
          </div>
          <SocialLinks />
        </div>
      </section>
      <Experience />
      <Projects />
    </main>
    <footer className="site-container site-footer"><Separator /><div className="footer-details"><div className="footer-signature"><p>{portfolio.name}</p><p>{portfolio.role}</p></div><SocialLinks footer /></div></footer>
  </>
}
