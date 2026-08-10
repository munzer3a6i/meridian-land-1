import { motion } from 'framer-motion'
import { useLanguage } from '../i18n/LanguageContext'
import './Expertise.css'

const containerVariants = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.15 }
  }
}

const itemVariants = {
  hidden: { opacity: 0, x: -30 },
  show: { opacity: 1, x: 0, transition: { duration: 0.6 } }
}

export default function Expertise() {
  const { t } = useLanguage()

  return (
    <section className="expertise" id="expertise">
      <div className="wrap">
        <motion.h2 
          className="expertise__heading"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ duration: 0.6 }}
        >
          {t.expertise.heading}
        </motion.h2>
        <motion.div 
          className="expertise__list"
          variants={containerVariants}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-50px" }}
        >
          {t.expertise.services.map((service) => (
            <motion.article variants={itemVariants} className="expertise__row" key={service.number}>
              <div className="expertise__number">{service.number}</div>
              <div className="expertise__body">
                <h3 className="expertise__title">{service.title}</h3>
                <p className="expertise__desc">{service.description}</p>
              </div>
              <ul className="expertise__tags">
                {service.tags.map((tag) => (
                  <li key={tag}>{tag}</li>
                ))}
              </ul>
            </motion.article>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
