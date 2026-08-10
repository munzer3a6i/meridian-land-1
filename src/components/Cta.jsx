import { motion } from 'framer-motion'
import { useLanguage } from '../i18n/LanguageContext'
import './Cta.css'

export default function Cta() {
  const { t } = useLanguage()

  return (
    <motion.section 
      className="cta"
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8, ease: "easeOut" }}
      viewport={{ once: true, margin: "-100px" }}
    >
      <div className="cta__backdrop" aria-hidden="true" />
      <div className="wrap cta__inner">
        <h2 className="cta__title">{t.cta.title}</h2>
        <p className="cta__subtitle">{t.cta.subtitle}</p>
        <motion.a 
          whileHover={{ scale: 1.05 }} 
          whileTap={{ scale: 0.95 }} 
          href="#contact" 
          className="btn btn--filled"
        >
          {t.cta.button}
        </motion.a>
      </div>
    </motion.section>
  )
}
