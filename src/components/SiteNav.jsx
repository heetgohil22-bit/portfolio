import { useEffect, useRef, useState } from 'react'
import portfolioData from '../data/portfolioData.js'

export default function SiteNav({ activeSection }) {
  const [menuOpen, setMenuOpen] = useState(false)
  const toggleRef = useRef(null)

  useEffect(() => {
    const onKeyDown = (event) => {
      if (event.key === 'Escape') {
        setMenuOpen(false)
        toggleRef.current?.focus()
      }
    }
    const onResize = () => {
      if (window.innerWidth > 760) setMenuOpen(false)
    }
    document.addEventListener('keydown', onKeyDown)
    window.addEventListener('resize', onResize)
    return () => {
      document.removeEventListener('keydown', onKeyDown)
      window.removeEventListener('resize', onResize)
    }
  }, [])

  return (
    <header className="site-header">
      <nav className="site-nav" aria-label="Main navigation">
        <a className="brand" href="#home" aria-label={portfolioData.identity.name + ' home'} onClick={() => setMenuOpen(false)}>
          <span className="brand-mark" aria-hidden="true">{portfolioData.identity.monogram}</span>
          <span className="brand-name">{portfolioData.identity.name}</span>
        </a>

        <button
          ref={toggleRef}
          className="menu-toggle"
          type="button"
          aria-label={menuOpen ? 'Close navigation' : 'Open navigation'}
          aria-expanded={menuOpen}
          aria-controls="primary-nav"
          onClick={() => setMenuOpen((open) => !open)}
        >
          <span /><span />
        </button>

        <ul id="primary-nav" className={'nav-pills' + (menuOpen ? ' is-open' : '')}>
          {portfolioData.navigation.map((item) => (
            <li key={item.id}>
              <a
                className={activeSection === item.id ? 'active' : ''}
                href={'#' + item.id}
                aria-current={activeSection === item.id ? 'location' : undefined}
                onClick={() => setMenuOpen(false)}
              >
                {item.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="nav-actions">
          {portfolioData.identity.socialLinks.map((social) => (
            <a
              className="nav-social"
              href={portfolioData.identity[social.hrefKey]}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={social.label + ' (opens in a new tab)'}
              key={social.label}
            >
              {social.mark}
            </a>
          ))}
          <a className="nav-contact" href={'mailto:' + portfolioData.identity.email}>
            Let’s talk <span aria-hidden="true">↗</span>
          </a>
        </div>
      </nav>
    </header>
  )
}
