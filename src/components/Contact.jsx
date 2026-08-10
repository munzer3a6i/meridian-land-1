import { useState } from 'react'
import { motion } from 'framer-motion'
import { useLanguage } from '../i18n/LanguageContext'
import './Contact.css'

export default function Contact() {
  const { t } = useLanguage()
  const serviceOptions = t.contact.serviceOptions
  const [form, setForm] = useState({
    phone: '',
    name: '',
    service: serviceOptions[0],
    email: '',
    message: '',
  })
  const [submitted, setSubmitted] = useState(false)
  const [isSubmitting, setIsSubmitting] = useState(false)

  const handleChange = (field) => (e) => {
    setForm((prev) => ({ ...prev, [field]: e.target.value }))
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setIsSubmitting(true)
    
    try {
      const response = await fetch("https://formsubmit.co/ajax/info@meridianland-re.com", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          ...form,
          _subject: "New Contact Form Submission",
          _captcha: "false"
        }),
      })

      if (response.ok) {
        setSubmitted(true)
        setForm({
          phone: '',
          name: '',
          service: serviceOptions[0],
          email: '',
          message: '',
        })
      } else {
        console.error("Form submission failed")
      }
    } catch (error) {
      console.error("Error submitting form", error)
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <motion.section 
      className="contact" 
      id="contact"
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      viewport={{ once: true, margin: "-50px" }}
    >
      <div className="wrap">
        <p className="eyebrow eyebrow--sm contact__eyebrow">{t.contact.eyebrow}</p>
        <h2 className="section-heading contact__heading">{t.contact.heading}</h2>
        <div className="contact__grid">
          <form className="contact__form" onSubmit={handleSubmit}>
            <div className="contact__fields">
              <label className="field">
                <span className="field__label">{t.contact.fields.phone}</span>
                <input
                  type="tel"
                  className="field__input"
                  value={form.phone}
                  onChange={handleChange('phone')}
                  dir="ltr"
                />
              </label>
              <label className="field">
                <span className="field__label">
                  {t.contact.fields.name} <span className="field__required">*</span>
                </span>
                <input type="text" className="field__input" value={form.name} onChange={handleChange('name')} required />
              </label>
              <label className="field">
                <span className="field__label">{t.contact.fields.service}</span>
                <select className="field__input field__select" value={form.service} onChange={handleChange('service')}>
                  {serviceOptions.map((option) => (
                    <option key={option} value={option}>
                      {option}
                    </option>
                  ))}
                </select>
              </label>
              <label className="field">
                <span className="field__label">
                  {t.contact.fields.email} <span className="field__required">*</span>
                </span>
                <input
                  type="email"
                  className="field__input"
                  value={form.email}
                  onChange={handleChange('email')}
                  required
                  dir="ltr"
                />
              </label>
            </div>

            <label className="field field--full">
              <span className="field__label">
                {t.contact.fields.message} <span className="field__required">*</span>
              </span>
              <textarea className="field__input field__textarea" value={form.message} onChange={handleChange('message')} required />
            </label>

            <motion.button 
              type="submit" 
              className="contact__submit"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              disabled={isSubmitting}
              style={{ opacity: isSubmitting ? 0.7 : 1 }}
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" className="contact__submit-icon">
                <path d="M20 4L3 11l7 2 2 7 8-16z" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
              {isSubmitting ? '...' : t.contact.submit}
            </motion.button>
            {submitted && <p className="contact__success">{t.contact.success}</p>}
          </form>

          <div className="contact__info">
            <div className="contact__info-row">
              <p className="contact__label">{t.contact.hoursLabel}</p>
              <p className="contact__value">{t.contact.hoursValue}</p>
            </div>
            <hr className="contact__divider" />
            <div className="contact__info-row">
              <p className="contact__label">{t.contact.addressLabel}</p>
              <p className="contact__value">{t.contact.addressValue}</p>
            </div>
            <hr className="contact__divider" />
            <div className="contact__info-row">
              <p className="contact__label">{t.contact.phoneLabel}</p>
              <p className="contact__value" dir="ltr">
                {t.contact.phoneValue}
              </p>
            </div>
          </div>
        </div>
      </div>
    </motion.section>
  )
}
