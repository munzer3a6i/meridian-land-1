import { motion } from 'framer-motion'
import { useLanguage } from '../i18n/LanguageContext'
import './Hero.css'

const containerVariants = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.2, delayChildren: 0.3 }
  }
}

const itemVariants = {
  hidden: { opacity: 0, y: 30 },
  show: { opacity: 1, y: 0, transition: { duration: 0.8, ease: "easeOut" } }
}

export default function Hero() {
  const { t } = useLanguage()

  return (
    <motion.section 
      className="hero"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 1 }}
    >
      <div className="hero__backdrop" aria-hidden="true">
        <video 
          className="hero__video"
          src="/assets/Hero Video.mp4" 
          autoPlay 
          muted 
          loop 
          playsInline 
        />
        <div className="hero__grid" />
      </div>
      <div className="wrap hero__inner">
        <motion.div 
          className="hero__content"
          variants={containerVariants}
          initial="hidden"
          animate="show"
        >
          <motion.h1 variants={itemVariants} className="hero__title">{t.hero.title}</motion.h1>
          <motion.p variants={itemVariants} className="hero__subtitle">{t.hero.subtitle}</motion.p>
          <motion.div variants={itemVariants} className="hero__actions">
            <motion.a whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }} href="#contact" className="btn btn--filled">
              {t.hero.ctaOutline}
            </motion.a>
          </motion.div>
        </motion.div>
      </div>
    </motion.section>
  )
}
