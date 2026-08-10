import { createContext, useContext, useEffect, useMemo, useState } from 'react'
import { translations } from './translations'

const LanguageContext = createContext(null)

export function LanguageProvider({ children }) {
  const [language, setLanguage] = useState('ar')

  useEffect(() => {
    document.documentElement.lang = language
    document.documentElement.dir = translations[language].dir
  }, [language])

  const value = useMemo(
    () => ({
      language,
      dir: translations[language].dir,
      t: translations[language],
      toggleLanguage: () => setLanguage((prev) => (prev === 'ar' ? 'en' : 'ar')),
      setLanguage,
    }),
    [language],
  )

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>
}

export function useLanguage() {
  const context = useContext(LanguageContext)
  if (!context) {
    throw new Error('useLanguage must be used within a LanguageProvider')
  }
  return context
}
