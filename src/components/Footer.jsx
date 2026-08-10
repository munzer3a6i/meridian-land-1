import { useLanguage } from '../i18n/LanguageContext'
import './Footer.css'

export default function Footer() {
  const { t } = useLanguage()

  return (
    <footer className="site-footer">
      <div className="wrap site-footer__inner">
        <a href="/" aria-label="Meridian Land">
          <img src="/assets/Logo.png" alt="Meridian Land Logo" className="site-footer__logo" />
        </a>
        <p className="site-footer__copy">{t.footer.copy}</p>
      </div>
    </footer>
  )
}
