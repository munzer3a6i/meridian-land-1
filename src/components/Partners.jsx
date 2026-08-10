import { motion } from 'framer-motion'
import { useLanguage } from '../i18n/LanguageContext'
import './Partners.css'

const partners = [
  '/assets/image 7.png',
  '/assets/image 8.png',
  '/assets/image 9.png',
  '/assets/image 10.png',
  '/assets/image 13.png',
  '/assets/image 14.png',
  '/assets/image 15.png',
  '/assets/image 16.png'
]

const containerVariants = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.1 }
  }
}

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0, transition: { duration: 0.5 } }
}

export default function Partners() {
  const { t } = useLanguage()

  return (
    <motion.section 
      className="partners" 
      id="partners"
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, margin: "-50px" }}
    >
      <div className="wrap partners__inner">
        <motion.div variants={itemVariants} className="partners__heading">
          <p className="eyebrow eyebrow--sm">{t.partners.eyebrow}</p>
          <h2 className="section-heading">{t.partners.heading}</h2>
        </motion.div>
        <motion.div variants={containerVariants} className="partners__grid">
          {partners.map((src, idx) => (
            <motion.div variants={itemVariants} className="partners__cell" key={idx}>
              <img src={src} alt={`Partner ${idx + 1}`} className="partners__logo" />
            </motion.div>
          ))}
        </motion.div>
      </div>
    </motion.section>
  )
}
