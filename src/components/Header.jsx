import { motion } from 'framer-motion'
import { useLanguage } from '../i18n/LanguageContext'
import './Header.css'

export default function Header() {
  const { t, toggleLanguage } = useLanguage()

  const navLinks = [
    { label: t.nav.partners, href: '#partners' },
    { label: t.nav.properties, href: '#expertise' },
    { label: t.nav.services, href: '#expertise' },
  ]

  return (
    <motion.header 
      className="site-header"
      initial={{ y: -50, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
    >
      <div className="wrap site-header__inner">
        <a href="/" className="site-header__logo" aria-label="Meridian Land">
          <img src="/assets/Logo.png" alt="Meridian Land Logo" style={{ maxHeight: '40px' }} />
        </a>
        <nav className="site-header__nav" aria-label="Primary">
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
      </div>
    </motion.header>
  )
}
