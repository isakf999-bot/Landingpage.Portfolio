import { useEffect } from 'react'

/**
 * Scroll-reveal via IntersectionObserver.
 * Any element carrying the `.reveal` class fades/slides in once when it
 * enters the viewport. Content is never permanently hidden: if JS is off,
 * the `.reveal` styles simply don't apply meaningfully because we only add
 * the observed behavior here, and we reveal-then-unobserve so it stays shown.
 */
export function useReveal() {
  useEffect(() => {
    const els = Array.from(document.querySelectorAll<HTMLElement>('.reveal'))

    // Respect reduced-motion / no-IO: reveal everything immediately.
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (prefersReduced || typeof IntersectionObserver === 'undefined') {
      els.forEach((el) => el.classList.add('is-in'))
      return
    }

    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const el = entry.target as HTMLElement
            const delay = el.dataset.revealDelay
            if (delay) el.style.transitionDelay = `${delay}ms`
            el.classList.add('is-in')
            io.unobserve(el)
          }
        })
      },
      { threshold: 0.15, rootMargin: '0px 0px -8% 0px' },
    )

    els.forEach((el) => io.observe(el))
    return () => io.disconnect()
  }, [])
}
