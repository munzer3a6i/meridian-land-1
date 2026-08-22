import { motion } from 'framer-motion'
import { useLanguage } from '../i18n/LanguageContext'
import './Partners.css'

const partners = [
  {
    logo: '/assets/partner-tech.svg',
    roleAr: 'الشريك التقني',
    roleEn: 'Technical Partner',
  },
  {
    logo: '/assets/partner-creative.png',
    roleAr: 'الشريك الإبداعي',
    roleEn: 'Creative Partner',
  },
  {
    logo: '/assets/partner-legal.png',
    roleAr: 'الشريك القانوني',
    roleEn: 'Legal Partner',
  },
]

const sectionVariants = {
  hidden: { opacity: 0 },
  show: { opacity: 1, transition: { staggerChildren: 0.12 } },
}

const itemVariants = {
  hidden: { opacity: 0, y: 18 },
  show: { opacity: 1, y: 0, transition: { duration: 0.55, ease: [0.22, 1, 0.36, 1] } },
}

export default function Partners() {
  const { t, language } = useLanguage()

  return (
    <motion.section
      className="partners"
      id="partners"
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, margin: '-60px' }}
      variants={sectionVariants}
    >
      <div className="wrap partners__inner">
        <motion.p variants={itemVariants} className="eyebrow eyebrow--sm">
          {t.partners.eyebrow}
        </motion.p>

        <motion.div variants={sectionVariants} className="partners__row">
          {partners.map((partner, idx) => (
            <motion.div variants={itemVariants} className="partners__item" key={idx}>
              <div className="partners__logo-wrap">
                <img
                  src={partner.logo}
                  alt={language === 'ar' ? partner.roleAr : partner.roleEn}
                  className="partners__logo"
                />
              </div>
              <p className="partners__role">
                {language === 'ar' ? partner.roleAr : partner.roleEn}
              </p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </motion.section>
  )
}
