import { useEffect, useState } from 'react'
import { createPortal } from 'react-dom'
import { ArrowDown, ArrowRight, ArrowUpRight, BarChart3, BriefcaseBusiness, Check, ChevronDown, Code2, Database, Download, ExternalLink, FileText, Github, GraduationCap, Linkedin, Mail, MapPin, Menu, Moon, Send, Sun, X, Phone, Award, Sparkles } from 'lucide-react'
import data from './data/portfolioData'

const IconLink = ({ href, label, children }) => <a className="icon-link" href={href} target="_blank" rel="noreferrer" aria-label={label}>{children}</a>
const SectionHeading = ({ eyebrow, title, text }) => <div className="section-heading"><span className="eyebrow">{eyebrow}</span><h2>{title}</h2>{text && <p>{text}</p>}</div>

export default function App() {
  const [theme, setTheme] = useState(() => localStorage.getItem('portfolio-theme') || 'dark')
  const [loading, setLoading] = useState(true)
  const [menuOpen, setMenuOpen] = useState(false)
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' })
  const [formState, setFormState] = useState('idle')
  const [scrolled, setScrolled] = useState(false)
  const [scrollProgress, setScrollProgress] = useState(0)
  const [activeProject, setActiveProject] = useState(null)
  const [activeScreenshot, setActiveScreenshot] = useState(0)
  useEffect(() => {
    const timer = window.setTimeout(() => setLoading(false), 1050)
    return () => window.clearTimeout(timer)
  }, [])
  useEffect(() => {
    document.documentElement.dataset.theme = theme
    localStorage.setItem('portfolio-theme', theme)
  }, [theme])
  useEffect(() => {
    if (!activeProject) return
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => { document.body.style.overflow = previousOverflow }
  }, [activeProject])
  useEffect(() => {
    const updateScroll = () => {
      const scrollableHeight = document.documentElement.scrollHeight - window.innerHeight
      const progress = scrollableHeight > 0 ? (window.scrollY / scrollableHeight) * 100 : 0
      setScrollProgress(Math.min(100, Math.max(0, progress)))
      setScrolled(window.scrollY > 20)
    }
    updateScroll()
    window.addEventListener('scroll', updateScroll, { passive: true })
    window.addEventListener('resize', updateScroll)
    return () => {
      window.removeEventListener('scroll', updateScroll)
      window.removeEventListener('resize', updateScroll)
    }
  }, [])
  useEffect(() => {
    const nodes = document.querySelectorAll('.reveal-on-scroll')
    if (!('IntersectionObserver' in window)) {
      nodes.forEach(node => node.classList.add('is-visible'))
      return
    }
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible')
          observer.unobserve(entry.target)
        }
      })
    }, { threshold: 0.12, rootMargin: '0px 0px -35px 0px' })
    nodes.forEach(node => observer.observe(node))
    return () => observer.disconnect()
  }, [])
  const nav = [['About', '#about'], ['Skills', '#skills'], ['Experience', '#experience'], ['Projects', '#projects'], ['Education', '#education'], ['Contact', '#contact']]
  const closeMenu = () => setMenuOpen(false)
  const openProject = (project) => { setActiveProject(project); setActiveScreenshot(0) }
  const closeProject = () => setActiveProject(null)
  useEffect(() => {
    if (!activeProject) return
    const handleKeyDown = (event) => { if (event.key === 'Escape') closeProject() }
    document.addEventListener('keydown', handleKeyDown)
    document.body.style.overflow = 'hidden'
    return () => { document.removeEventListener('keydown', handleKeyDown); document.body.style.overflow = '' }
  }, [activeProject])
  const submitForm = async (e) => {
    e.preventDefault()
    setFormState('sending')
    try {
      const response = await fetch('https://api.emailjs.com/api/v1.0/email/send', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          service_id: import.meta.env.VITE_EMAILJS_SERVICE_ID,
          template_id: import.meta.env.VITE_EMAILJS_TEMPLATE_ID,
          user_id: import.meta.env.VITE_EMAILJS_PUBLIC_KEY,
          template_params: {
            name: form.name.trim(),
            email: form.email.trim(),
            title: form.subject.trim(),
            message: form.message.trim()
          }
        })
      })
      if (!response.ok) throw new Error('EmailJS request failed')
      setFormState('success')
      setForm({ name: '', email: '', subject: '', message: '' })
    } catch {
      setFormState('error')
    }
  }
  return <div className="site-shell">
    <div className="scroll-progress" aria-hidden="true"><span style={{ width: `${scrollProgress}%` }} /></div>
    <div className={`preloader ${loading ? 'preloader-visible' : 'preloader-hidden'}`} aria-hidden={!loading}>
      <div className="preloader-content">
        <div className="preloader-mark">SK<span>.</span></div>
        <div className="preloader-line"><span /></div>
        <div className="preloader-name">SAMIR KUMAR</div>
        <div className="preloader-role">DATA ANALYST</div>
      </div>
    </div>
    <header className={`topbar ${scrolled ? 'topbar-scrolled' : ''}`}>
      <a className="brand" href="#home" onClick={closeMenu}><span className="brand-mark">S<span>.</span></span><span>Samir Kumar</span></a>
      <nav className={`nav-links ${menuOpen ? 'nav-open' : ''}`} aria-label="Main navigation">
        {nav.map(([label, href]) => <a key={href} href={href} onClick={closeMenu}>{label}</a>)}
        <a className="nav-cta" href="#contact" onClick={closeMenu}>Let's talk <ArrowUpRight size={15}/></a>
      </nav>
      <div className="nav-actions">
        <button className="theme-toggle" onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')} aria-label="Toggle color theme">{theme === 'dark' ? <Sun size={18}/> : <Moon size={18}/>}</button>
        <button className="menu-toggle" onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle menu">{menuOpen ? <X/> : <Menu/>}</button>
      </div>
    </header>

    <main>
      <section className="hero section-wrap" id="home">
        <div className="hero-copy">
          <p className="hero-kicker">HELLO, I'M</p>
          <h1>Samir <span>Kumar.</span></h1>
          <div className="hero-role"><span className="role-line"/> Data Analyst <span className="role-muted">· Jaipur, India</span></div>
          <p className="hero-tagline">{data.personal.tagline}</p>
          <p className="hero-intro">{data.personal.intro}</p>
          <div className="hero-buttons">
            <a className="btn btn-primary" href={data.personal.resume} download="Samir_Kumar_Resume.pdf"><Download size={17}/> Download Resume</a>
            <a className="btn btn-secondary" href="#contact">Contact Me <ArrowUpRight size={17}/></a>
          </div>
          <div className="hero-socials">
            <span>FIND ME ON</span>
            <IconLink href={data.personal.linkedin} label="LinkedIn"><Linkedin size={17}/></IconLink>
            <IconLink href={data.personal.github} label="GitHub"><Github size={17}/></IconLink>
            <IconLink href={`mailto:${data.personal.email}`} label="Email"><Mail size={17}/></IconLink>
          </div>
        </div>
        <div className="hero-visual">
          <div className="portrait-frame"><div className="portrait-glow"/><img src={data.personal.photo} alt="Samir Kumar wearing a navy blazer and white shirt"/><div className="portrait-caption"><span className="caption-dot"/> DATA · INSIGHTS · IMPACT</div></div>
          <div className="float-card float-card-top"><BarChart3 size={17}/><span>Data-driven<br/><b>thinking</b></span></div>
          <div className="float-card float-card-bottom"><span className="mini-bars"><i/><i/><i/><i/><i/></span><span>Curious mind.<br/><b>Clear insights.</b></span></div>
          <div className="hero-orbit orbit-one"/><div className="hero-orbit orbit-two"/>
        </div>
        <a className="scroll-cue" href="#about"><span>SCROLL TO EXPLORE</span><ArrowDown size={15}/></a>
      </section>

      <section className="highlights section-wrap reveal-on-scroll" aria-label="Highlights">{data.highlights.map((item, i) => <div className="highlight" key={item.label}><span className="highlight-index">0{i + 1}</span><strong>{item.value}</strong><span>{item.label}</span></div>)}</section>

      <section className="section-wrap content-section reveal-on-scroll" id="about">
        <SectionHeading eyebrow="A LITTLE ABOUT ME" title="Curiosity meets clarity." text="I like finding the story hidden inside the numbers."/>
        <div className="about-grid"><div className="about-main"><p>{data.personal.about}</p><div className="about-note"><Sparkles size={18}/><span>My focus: thoughtful analysis, clear communication and practical outcomes.</span></div></div><div className="about-side"><div className="about-side-icon"><Code2 size={22}/></div><span className="eyebrow">WHAT DRIVES ME</span><h3>Make data make sense.</h3><p>From preparing datasets to presenting dashboards, I enjoy each step that turns information into something people can use.</p><a href="#projects" className="text-link">Explore my work <ArrowRight size={16}/></a></div></div>
      </section>

      <section className="section-wrap content-section reveal-on-scroll" id="skills">
        <SectionHeading eyebrow="MY TOOLKIT" title="Skills & technologies." text="Tools and concepts I use to explore, analyze and communicate data."/>
        <div className="skills-grid">{data.skills.map((group, i) => <article className="skill-card" key={group.title}><div className="skill-card-top"><span className="skill-number">0{i + 1}</span><span className="skill-icon">{i === 0 ? <Code2/> : i === 1 ? <BarChart3/> : i === 2 ? <Database/> : i === 3 ? <Sparkles/> : <GraduationCap/>}</span></div><h3>{group.title}</h3><div className="tag-list">{group.items.map(item => <span className="tag" key={item}>{item}</span>)}</div></article>)}</div>
      </section>

      <section className="section-wrap content-section reveal-on-scroll" id="experience">
        <SectionHeading eyebrow="WHERE I'VE CONTRIBUTED" title="Experience." text="Practical exposure to analytics workflows and business reporting."/>
        <div className="timeline"><div className="timeline-line"/><article className="timeline-item"><div className="timeline-marker"><BriefcaseBusiness size={17}/></div><div className="timeline-card"><div className="timeline-meta"><span className="eyebrow">INTERNSHIP</span><span className="date-pill">{data.experience[0].dates}</span></div><h3>{data.experience[0].role}</h3><h4>{data.experience[0].company}</h4><ul>{data.experience[0].points.map(point => <li key={point}>{point}</li>)}</ul></div></article></div>
      </section>

      <section className="section-wrap content-section reveal-on-scroll" id="projects">
        <SectionHeading eyebrow="SELECTED WORK" title="Projects that tell a story." text="A closer look at how I use data tools to understand real-world datasets."/>
        <div className="projects-grid">{data.projects.map(project => <article className="project-card" key={project.number}><div className="project-visual"><div className="project-visual-grid"/><div className="project-symbol">{project.number === '01' ? <BarChart3 size={42}/> : <Database size={42}/>}</div><span className="project-type">{project.type}</span><span className="project-number">{project.number}</span></div><div className="project-body"><div className="project-title-row"><h3>{project.name}</h3><button type="button" className="round-link" onClick={() => openProject(project)} aria-label={`View ${project.name} details`}><ArrowUpRight size={19}/></button></div><p>{project.description}</p><div className="metric-row">{project.metrics.map(metric => <span key={metric}>{metric}</span>)}</div><div className="project-footer"><div className="tag-list">{project.tech.map(tech => <span className="tag" key={tech}>{tech}</span>)}</div><button type="button" className="github-link project-details-trigger" onClick={() => openProject(project)}>View project <ArrowRight size={16}/></button></div></div></article>)}</div>
        {activeProject && createPortal(<div className="project-modal-backdrop" onMouseDown={(event) => { if (event.target === event.currentTarget) closeProject() }}><section className="project-modal" role="dialog" aria-modal="true" aria-labelledby="project-modal-title"><div className="project-modal-header"><div><span className="eyebrow">PROJECT {activeProject.number} · {activeProject.type}</span><h2 id="project-modal-title">{activeProject.name}</h2></div><button type="button" className="project-modal-close" onClick={closeProject} aria-label="Close project details"><X size={21}/></button></div><div className="project-modal-content"><div className="project-modal-preview"><div className="project-modal-image-wrap"><img src={activeProject.screenshots[activeScreenshot]} alt={`${activeProject.name} – ${activeProject.pages[activeScreenshot]}`} /></div><div className="project-modal-gallery-controls"><span>{activeProject.pages[activeScreenshot]}</span>{activeProject.screenshots.length > 1 && <div><button type="button" onClick={() => setActiveScreenshot((activeScreenshot + activeProject.screenshots.length - 1) % activeProject.screenshots.length)} aria-label="Previous dashboard page">‹</button><span>{activeScreenshot + 1} / {activeProject.screenshots.length}</span><button type="button" onClick={() => setActiveScreenshot((activeScreenshot + 1) % activeProject.screenshots.length)} aria-label="Next dashboard page">›</button></div>}</div></div><div className="project-modal-info"><p className="project-modal-description">{activeProject.description}</p><h3>Key metrics</h3><div className="project-modal-metrics">{[...activeProject.metrics, ...activeProject.extraMetrics].map(metric => <span key={metric}>{metric}</span>)}</div><h3>Dashboard insights</h3><ul>{activeProject.details.map(detail => <li key={detail}>{detail}</li>)}</ul><h3>Tools & technologies</h3><div className="tag-list">{activeProject.tech.map(tech => <span className="tag" key={tech}>{tech}</span>)}</div><a className="btn btn-secondary project-modal-repo" href={activeProject.github} target="_blank" rel="noreferrer"><Github size={17}/> View GitHub repository <ArrowUpRight size={16}/></a></div></div></section></div>, document.body)}
      </section>

      <section className="section-wrap content-section two-column-section reveal-on-scroll" id="education">
        <div><SectionHeading eyebrow="MY FOUNDATION" title="Education." text="Building a strong base in computing and analytical thinking."/><article className="education-card"><div className="education-icon"><GraduationCap size={24}/></div><span className="date-pill">{data.education.dates}</span><h3>{data.education.degree}</h3><h4>{data.education.branch}</h4><p>{data.education.institution}</p><span className="education-location"><MapPin size={14}/>{data.education.location}</span></article></div>
        <div className="cert-column"><SectionHeading eyebrow="CONTINUOUS LEARNING" title="Certifications." text="Courses and credentials supporting my learning journey."/><div className="cert-list">{data.certifications.map((cert, i) => <article className="cert-item" key={cert.name}><div className="cert-icon"><Award size={19}/></div><div className="cert-info"><h3>{cert.name}</h3><span>{cert.issuer}</span></div><a href={cert.url} target="_blank" rel="noreferrer" className="cert-link" aria-label={`View ${cert.name}`}><ExternalLink size={17}/></a></article>)}</div></div>
      </section>

      <section className="section-wrap content-section achievements-section reveal-on-scroll"><div className="achievement-heading"><span className="eyebrow">MILESTONES</span><h2>Small wins.<br/><span>Steady progress.</span></h2></div><div className="achievement-list">{data.achievements.map((achievement, i) => <div className="achievement-item" key={achievement}><span>0{i + 1}</span><p>{achievement}</p><Check size={17}/></div>)}</div></section>

      <section className="section-wrap content-section resume-section reveal-on-scroll"><div className="resume-copy"><span className="eyebrow">WANT THE DETAILS?</span><h2>One document.<br/><span>My journey so far.</span></h2><p>Explore my experience, skills, education and projects in a concise format.</p><div className="resume-actions"><a className="btn btn-primary" href={data.personal.resume} download="Samir_Kumar_Resume.pdf"><Download size={17}/> Download Resume</a><a className="text-link" href={data.personal.resume} target="_blank" rel="noreferrer">Open PDF <ArrowUpRight size={16}/></a></div></div><div className="resume-preview"><div className="pdf-toolbar"><span><FileText size={15}/> SAMIR_KUMAR_RESUME.PDF</span><span className="pdf-dots"><i/><i/><i/></span></div><iframe title="Resume PDF preview" src={`${data.personal.resume}#toolbar=0&navpanes=0&view=FitH`}/></div></section>

      <section className="section-wrap content-section contact-section reveal-on-scroll" id="contact">
        <div className="contact-intro"><SectionHeading eyebrow="LET'S CONNECT" title="Have a question or an opportunity?" text="I'm always happy to connect, talk about data and learn about interesting opportunities."/><div className="contact-details"><a href={`mailto:${data.personal.email}`}><span className="contact-icon"><Mail size={18}/></span><span><small>EMAIL ME</small>{data.personal.email}</span><ArrowUpRight size={16}/></a><a href={`tel:${data.personal.phone.replaceAll(' ', '')}`}><span className="contact-icon"><Phone size={18}/></span><span><small>CALL ME</small>{data.personal.phone}</span><ArrowUpRight size={16}/></a><div className="contact-location"><span className="contact-icon"><MapPin size={18}/></span><span><small>BASED IN</small>{data.personal.location}</span></div></div><div className="contact-socials"><IconLink href={data.personal.linkedin} label="LinkedIn"><Linkedin/></IconLink><IconLink href={data.personal.github} label="GitHub"><Github/></IconLink></div></div>
        <form className="contact-form" onSubmit={submitForm}><div className="form-heading"><h3>Send me a message</h3><span>I'll get back to you as soon as I can.</span></div><label>Your name<input required value={form.name} onChange={e => setForm({...form, name:e.target.value})} placeholder="Jane Smith"/></label><label>Email address<input required type="email" value={form.email} onChange={e => setForm({...form, email:e.target.value})} placeholder="jane@example.com"/></label><label>Subject<input required value={form.subject} onChange={e => setForm({...form, subject:e.target.value})} placeholder="What would you like to discuss?"/></label><label>Message<textarea required rows="4" value={form.message} onChange={e => setForm({...form, message:e.target.value})} placeholder="Write your message here..."/></label><button className="btn btn-primary submit-btn" type="submit" disabled={formState === 'sending'}>{formState === 'sending' ? 'Sending...' : 'Send Message'} <Send size={16}/></button>{formState === 'success' && <p className="form-message success">Message sent successfully. Thank you!</p>}{formState === 'error' && <p className="form-message error">Something went wrong. Please try again or email me directly.</p>}</form>
      </section>
    </main>
    <footer className="footer"><a className="brand" href="#home"><span className="brand-mark">S<span>.</span></span><span>Samir Kumar</span></a><span>Designed with purpose. Built with curiosity.</span><a href="#home" className="back-top">BACK TO TOP ↑</a><small>© {new Date().getFullYear()} Samir Kumar. All rights reserved.</small></footer>
  </div>
}
