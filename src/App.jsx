import { useState } from 'react'
import { AnimatePresence } from 'framer-motion'
import Header from './components/Header'
import Hero from './components/Hero'
import About from './components/About'
import Expertise from './components/Expertise'
import Faq from './components/Faq'
import Partners from './components/Partners'
import Cta from './components/Cta'
import Contact from './components/Contact'
import Footer from './components/Footer'
import Loader from './components/Loader'

export default function App() {
  const [isLoading, setIsLoading] = useState(true)

  return (
    <>
      <AnimatePresence>
        {isLoading && (
          <Loader key="loader" onComplete={() => setIsLoading(false)} />
        )}
      </AnimatePresence>
      
      {!isLoading && (
        <div className="page">
          <Header />
          <main>
            <Hero />
            <About />
            <Expertise />
            <Faq />
            <Partners />
            <Cta />
            <Contact />
          </main>
          <Footer />
        </div>
      )}
    </>
  )
}
