import { motion } from 'framer-motion'
import { useLanguage } from '../i18n/LanguageContext'
import './About.css'

export default function About() {
  const { t } = useLanguage()

  return (
    <motion.section 
      className="about"
      id="about"
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      viewport={{ once: true, margin: "-50px" }}
    >
      <div className="wrap about__inner">
        <p className="eyebrow">{t.about.eyebrow}</p>
        <p className="about__text">{t.about.text}</p>
      </div>
    </motion.section>
  )
}
