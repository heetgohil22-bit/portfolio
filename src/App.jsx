import { useEffect, useState } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import Lenis from 'lenis'
import AboutSection from './components/AboutSection.jsx'
import ContactSection from './components/ContactSection.jsx'
import Hero from './components/Hero.jsx'
import ProjectCard from './components/ProjectCard.jsx'
import ServicesSection from './components/ServicesSection.jsx'
import SiteNav from './components/SiteNav.jsx'
import portfolioData from './data/portfolioData.js'

gsap.registerPlugin(ScrollTrigger)

export default function App() {
  const [activeSection, setActiveSection] = useState('home')

  useEffect(() => {
    document.title = portfolioData.page.title
    document.querySelector('meta[name="description"]')?.setAttribute('content', portfolioData.page.description)
    document.querySelector('meta[property="og:title"]')?.setAttribute('content', portfolioData.page.title)
    document.querySelector('meta[property="og:description"]')?.setAttribute('content', portfolioData.page.description)

    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    let lenis
    let ticker
    let cleanupTilt

    if (!reduceMotion) {
      lenis = new Lenis({ smoothWheel: true, lerp: 0.1, anchors: true })
      lenis.on('scroll', ScrollTrigger.update)
      ticker = (time) => lenis.raf(time * 1000)
      gsap.ticker.add(ticker)
      gsap.ticker.lagSmoothing(0)
    }

    const context = gsap.context(() => {
      if (!reduceMotion) {
        const intro = gsap.timeline({ defaults: { ease: 'power3.out' }, delay: 0.06 })
        intro
          .fromTo('.hero-eyebrow', { opacity: 0, y: 12 }, { opacity: 1, y: 0, duration: 0.45 })
          .fromTo('.hero-line-first', { yPercent: 112 }, { yPercent: 0, duration: 0.7 }, '-=0.12')
          .fromTo('.hero-line-second', { yPercent: 112 }, { yPercent: 0, duration: 0.75 }, '-=0.48')
          .fromTo(
            '.hero-role, .hero-description, .hero-buttons',
            { opacity: 0, y: 16 },
            { opacity: 1, y: 0, duration: 0.45, stagger: 0.08 },
            '-=0.36'
          )
          .fromTo('.hero-art-card', { opacity: 0, scale: 0.95, y: 18 }, { opacity: 1, scale: 1, y: 0, duration: 0.75 }, '-=0.65')
          .fromTo('.hero-float-stat', { opacity: 0, y: 14 }, { opacity: 1, y: 0, duration: 0.5, stagger: 0.1 }, '-=0.4')
          .fromTo('.hero-bottom-bar', { opacity: 0 }, { opacity: 1, duration: 0.4 }, '-=0.25')

        gsap.utils.toArray('.reveal').forEach((element) => {
          gsap.from(element, {
            y: 26,
            opacity: 0,
            duration: 0.65,
            ease: 'power2.out',
            scrollTrigger: { trigger: element, start: 'top 88%', once: true },
          })
        })

        gsap.utils.toArray('.stat-count').forEach((el) => {
          const target = Number(el.dataset.target || 0)
          if (!target) return
          const counter = { val: 0 }
          gsap.to(counter, {
            val: target,
            duration: 1.2,
            ease: 'power2.out',
            scrollTrigger: { trigger: el, start: 'top 90%', once: true },
            onUpdate: () => {
              el.textContent = String(Math.round(counter.val))
            },
          })
        })

        const tiltCard = document.querySelector('[data-tilt-card]')
        if (tiltCard && window.matchMedia('(pointer: fine)').matches) {
          const rotX = gsap.quickTo(tiltCard, 'rotationX', { duration: 0.45, ease: 'power3.out' })
          const rotY = gsap.quickTo(tiltCard, 'rotationY', { duration: 0.45, ease: 'power3.out' })
          const onMove = (e) => {
            const rect = tiltCard.getBoundingClientRect()
            const nx = (e.clientX - rect.left) / rect.width - 0.5
            const ny = (e.clientY - rect.top) / rect.height - 0.5
            rotX(-ny * 8)
            rotY(nx * 8)
          }
          const onLeave = () => {
            rotX(0)
            rotY(0)
          }
          const parent = tiltCard.parentElement
          parent?.addEventListener('mousemove', onMove)
          parent?.addEventListener('mouseleave', onLeave)
          cleanupTilt = () => {
            parent?.removeEventListener('mousemove', onMove)
            parent?.removeEventListener('mouseleave', onLeave)
          }
        }
      }

      portfolioData.navigation.forEach(({ id }) => {
        const section = document.getElementById(id)
        if (!section) return
        ScrollTrigger.create({
          trigger: section,
          start: 'top 48%',
          end: 'bottom 48%',
          onEnter: () => setActiveSection(id),
          onEnterBack: () => setActiveSection(id),
        })
      })

      gsap.to('.scroll-progress-fill', {
        scaleX: 1,
        ease: 'none',
        scrollTrigger: { trigger: document.documentElement, start: 'top top', end: 'bottom bottom', scrub: 0.2 },
      })
    }, document)

    return () => {
      cleanupTilt?.()
      context.revert()
      if (ticker) gsap.ticker.remove(ticker)
      lenis?.destroy()
    }
  }, [])

  return (
    <>
      <a className="skip-link" href="#main-content">Skip to content</a>
      <div className="scroll-progress" aria-hidden="true">
        <span className="scroll-progress-fill" />
      </div>
      <SiteNav activeSection={activeSection} />

      <main id="main-content">
        <Hero />

        <section className="section work-section section-shell" id="work" aria-labelledby="work-title">
          <div className="section-inner">
            <div className="section-heading reveal">
              <div>
                <p className="micro-label section-kicker">
                  <span className="eyebrow-line" />
                  Selected work <span className="section-index">01 — 05</span>
                </p>
                <h2 id="work-title">
                  Made with <em>intention.</em>
                </h2>
              </div>
              <p className="section-intro">
                A few ideas I’ve taken from first sketch to something people can use.
              </p>
            </div>
            <div className="project-grid">
              {portfolioData.work.projects.map((project, index) => (
                <ProjectCard project={project} index={index} key={project.title} />
              ))}
            </div>
          </div>
        </section>

        <AboutSection />

        <section className="section journey-section section-shell" id="journey" aria-labelledby="journey-title">
          <div className="section-inner">
            <div className="section-heading reveal">
              <div>
                <p className="micro-label section-kicker">
                  <span className="eyebrow-line" />
                  A little about the path
                </p>
                <h2 id="journey-title">
                  Still learning.
                  <br />
                  <em>Always building.</em>
                </h2>
              </div>
              <p className="section-intro">
                Curiosity has been the through line: learn a new tool, try an idea, and see where it leads.
              </p>
            </div>
            <ol className="journey-list">
              {portfolioData.journey.milestones.map((milestone, index) => (
                <li className="journey-item reveal" key={milestone.title}>
                  <span className="journey-number micro-label">0{index + 1}</span>
                  <div className="journey-copy">
                    <h3>{milestone.title}</h3>
                    <p>{milestone.description}</p>
                  </div>
                  <span className="journey-mark" aria-hidden="true">↗</span>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section className="section skills-section section-shell" id="skills" aria-labelledby="skills-title">
          <div className="section-inner">
            <div className="section-heading reveal">
              <div>
                <p className="micro-label section-kicker">
                  <span className="eyebrow-line" />
                  Tools I reach for
                </p>
                <h2 id="skills-title">
                  A growing <em>toolkit.</em>
                </h2>
              </div>
              <p className="section-intro">
                I enjoy learning the fundamentals and putting them to work in real projects.
              </p>
            </div>
            <div className="skills-grid">
              {portfolioData.skills.groups.map((group, index) => (
                <article className="skill-group reveal" key={group.title}>
                  <div className="skill-group-head">
                    <span className="micro-label skill-index">0{index + 1} / 04</span>
                    <span className="skill-dot" aria-hidden="true" />
                  </div>
                  <h3>{group.title}</h3>
                  <ul className="skill-tags">
                    {group.skills.map((skill) => (
                      <li key={skill}>{skill}</li>
                    ))}
                  </ul>
                </article>
              ))}
            </div>
          </div>
        </section>

        <ServicesSection />
        <ContactSection />
      </main>

      <footer className="site-footer">
        <div className="footer-inner">
          <a className="footer-brand" href="#home">
            <span className="footer-brand-mark">{portfolioData.identity.monogram}</span>
            <span>{portfolioData.identity.name}</span>
          </a>
          <p className="micro-label">
            Built with curiosity <span aria-hidden="true">✳</span> © {new Date().getFullYear()}
          </p>
          <div className="footer-links">
            <a href={portfolioData.identity.github} target="_blank" rel="noopener noreferrer">
              GitHub<span className="sr-only"> (opens in a new tab)</span>
            </a>
            <a href={portfolioData.identity.linkedin} target="_blank" rel="noopener noreferrer">
              LinkedIn<span className="sr-only"> (opens in a new tab)</span>
            </a>
            <a href={'mailto:' + portfolioData.identity.email}>Email</a>
          </div>
        </div>
      </footer>
    </>
  )
}
