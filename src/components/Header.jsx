import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useLanguage } from '../i18n/LanguageContext'
import './Header.css'

export default function Header() {
  const { t, toggleLanguage } = useLanguage()
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)

  const navLinks = [
    { label: t.nav.about, href: '#about' },
    { label: t.nav.services, href: '#expertise' },
    { label: t.nav.faq, href: '#faq' },
  ]

  const closeMenu = () => setIsMobileMenuOpen(false)

  useEffect(() => {
    if (isMobileMenuOpen) {
      document.body.style.overflow = 'hidden'
    } else {
      document.body.style.overflow = ''
    }
    return () => {
      document.body.style.overflow = ''
    }
  }, [isMobileMenuOpen])

  return (
    <motion.header 
      className={`site-header ${isMobileMenuOpen ? 'menu-open' : ''}`}
      initial={{ y: -50, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
    >
      <div className="wrap site-header__inner">
        <a href="/" className="site-header__logo" aria-label="Meridian Land">
          <img src="/assets/Logo.png" alt="Meridian Land Logo" style={{ maxHeight: '40px' }} />
        </a>
        
        <nav className="site-header__nav desktop-nav" aria-label="Primary">
          {navLinks.map((link) => (
            <a key={link.label} href={link.href} className="site-header__link">
              {link.label}
            </a>
          ))}
          <button type="button" className="site-header__link site-header__switch" onClick={toggleLanguage}>
            {t.switchLabel}
          </button>
          <a href="#contact" className="site-header__cta">
            {t.nav.contact}
          </a>
        </nav>

        <button 
          className={`hamburger ${isMobileMenuOpen ? 'is-active' : ''}`}
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          aria-label="Toggle menu"
          aria-expanded={isMobileMenuOpen}
        >
          <span></span>
          <span></span>
          <span></span>
        </button>
      </div>

      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div 
            className="mobile-menu"
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
          >
            <nav className="mobile-menu__nav">
              {navLinks.map((link) => (
                <a key={link.label} href={link.href} className="mobile-menu__link" onClick={closeMenu}>
                  {link.label}
                </a>
              ))}
              <button type="button" className="mobile-menu__link" onClick={() => { toggleLanguage(); closeMenu(); }}>
                {t.switchLabel}
              </button>
              <a href="#contact" className="site-header__cta mobile-menu__cta" onClick={closeMenu}>
                {t.nav.contact}
              </a>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  )
}
