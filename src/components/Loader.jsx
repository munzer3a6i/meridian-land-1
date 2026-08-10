import { motion } from 'framer-motion'
import './Loader.css'

export default function Loader({ onComplete }) {
  return (
    <motion.div 
      className="loader-overlay"
      initial={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.8, ease: "easeInOut" }}
    >
      <video 
        className="loader-video"
        src="/assets/Loading Animation.mp4" 
        autoPlay 
        muted 
        playsInline 
        onEnded={onComplete}
      />
    </motion.div>
  )
}
