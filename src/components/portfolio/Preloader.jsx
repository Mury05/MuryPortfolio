import React, { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'

export function Preloader({ lang, onComplete }) {
  const [progress, setProgress] = useState(0)
  const [visible, setVisible] = useState(() => {
    if (typeof window !== 'undefined') {
      return !window.matchMedia('(prefers-reduced-motion: reduce)').matches
    }
    return true
  })

  useEffect(() => {
    if (!visible) {
      onComplete?.()
      return undefined
    }

    const duration = 2000
    const start = performance.now()
    let rafId = null

    const tick = (now) => {
      const elapsed = now - start
      const t = Math.min(1, elapsed / duration)
      // Ease out cubic
      const eased = 1 - Math.pow(1 - t, 3)
      const pct = Math.round(eased * 100)
      setProgress(pct)

      if (t < 1) {
        rafId = requestAnimationFrame(tick)
      } else {
        setTimeout(() => {
          setVisible(false)
          onComplete?.()
        }, 160)
      }
    }

    rafId = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(rafId)
  }, [visible, onComplete])

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          className="preloader-curtain"
          role="status"
          aria-label={lang === 'fr' ? 'Chargement du portfolio' : 'Loading portfolio'}
          initial={{ y: 0, opacity: 1 }}
          exit={{
            y: '-100%',
            transition: { duration: 0.65, ease: [0.76, 0, 0.24, 1] },
          }}
        >
          <div className="preloader-glow" aria-hidden="true" />

          <div className="preloader-inner">
            <motion.div
              className="preloader-top mono"
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.35 }}
            >
              <img src="/images/svg/logo.svg" alt="" width="28" height="28" />
              <span>SYSTEM_INIT // 2026</span>
            </motion.div>

            <motion.div
              className="preloader-brand display-font"
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.06 }}
            >
              <span>MURIELLE</span>{' '}
              <span className="serif-italic preloader-accent">Bokossa.</span>
            </motion.div>

            <div className="preloader-track-wrap">
              <div className="preloader-track">
                <div
                  className="preloader-fill"
                  style={{ width: `${progress}%` }}
                />
              </div>
              <div className="preloader-meta mono">
                <span>
                  {lang === 'fr'
                    ? 'Full-Stack & DevOps'
                    : 'Full-Stack & DevOps'}
                </span>
                <span>{String(progress).padStart(2, '0')}%</span>
              </div>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
