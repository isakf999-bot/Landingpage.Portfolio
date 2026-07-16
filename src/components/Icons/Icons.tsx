/**
 * Nebula icon set — crafted line-art emblems, not stock glyphs.
 * All share a 24×24 box, round joins, 1.6 stroke, currentColor.
 * (DEL 10: crafted icons/emblems over placeholder shapes.)
 */
import type { SVGProps } from 'react'

type IconProps = SVGProps<SVGSVGElement>

const base: IconProps = {
  width: 24,
  height: 24,
  viewBox: '0 0 24 24',
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 1.6,
  strokeLinecap: 'round',
  strokeLinejoin: 'round',
}

/* Brand mark — orbiting nebula (also used in navbar/footer) */
export function NebulaMark(props: IconProps) {
  return (
    <svg width={28} height={28} viewBox="0 0 28 28" fill="none" {...props}>
      <circle cx="14" cy="14" r="4.4" fill="currentColor" />
      <ellipse
        cx="14"
        cy="14"
        rx="10"
        ry="4"
        transform="rotate(-28 14 14)"
        stroke="currentColor"
        strokeWidth="1.5"
        opacity="0.85"
      />
      <circle cx="22.4" cy="8.1" r="1.4" fill="currentColor" />
      <circle cx="5.4" cy="19.6" r="1" fill="currentColor" opacity="0.6" />
    </svg>
  )
}

/* Real-time streams */
export function IconPulse(props: IconProps) {
  return (
    <svg {...base} {...props}>
      <path d="M3 12h3.2l2-6 3.6 12 2.4-7 1.8 3.2H21" />
    </svg>
  )
}

/* AI forecasting */
export function IconForecast(props: IconProps) {
  return (
    <svg {...base} {...props}>
      <path d="M3 16.5c3-1 4.5-6.5 7.5-6.5 2.4 0 3 3.4 5 3.4 2 0 2.8-4.4 5.5-6.4" />
      <path d="M18.5 4.5 21 7l-2.5 2.5" opacity="0.75" />
      <circle cx="7" cy="19" r="1" fill="currentColor" />
      <circle cx="14" cy="19" r="1" fill="currentColor" />
    </svg>
  )
}

/* Anomaly detection */
export function IconRadar(props: IconProps) {
  return (
    <svg {...base} {...props}>
      <circle cx="12" cy="12" r="9" opacity="0.35" />
      <circle cx="12" cy="12" r="5" opacity="0.6" />
      <path d="M12 12 19 6.8" />
      <circle cx="12" cy="12" r="1.4" fill="currentColor" />
      <circle cx="17.6" cy="7.4" r="1.5" fill="currentColor" />
    </svg>
  )
}

/* Collaboration */
export function IconOrbitTeam(props: IconProps) {
  return (
    <svg {...base} {...props}>
      <circle cx="12" cy="9" r="3" />
      <path d="M6.5 19a5.5 5.5 0 0 1 11 0" />
      <circle cx="4.2" cy="6.5" r="1.3" fill="currentColor" opacity="0.7" />
      <circle cx="19.8" cy="6.5" r="1.3" fill="currentColor" opacity="0.7" />
    </svg>
  )
}

/* Security / governance */
export function IconShield(props: IconProps) {
  return (
    <svg {...base} {...props}>
      <path d="M12 3 5 6v5.5c0 4.3 3 7.4 7 9.5 4-2.1 7-5.2 7-9.5V6l-7-3Z" />
      <path d="M9 12l2.2 2.2L15.2 10" />
    </svg>
  )
}

/* Integrations */
export function IconGrid(props: IconProps) {
  return (
    <svg {...base} {...props}>
      <rect x="3.5" y="3.5" width="7" height="7" rx="2" />
      <rect x="13.5" y="3.5" width="7" height="7" rx="2" opacity="0.6" />
      <rect x="3.5" y="13.5" width="7" height="7" rx="2" opacity="0.6" />
      <path d="M17 13.5v7M13.5 17h7" />
    </svg>
  )
}

/* Speed / latency */
export function IconBolt(props: IconProps) {
  return (
    <svg {...base} {...props}>
      <path d="M13 3 5 13.2h5l-1 7.8 8-10.2h-5l1-7.8Z" />
    </svg>
  )
}

/* Globe / scale */
export function IconGlobe(props: IconProps) {
  return (
    <svg {...base} {...props}>
      <circle cx="12" cy="12" r="9" />
      <path d="M3 12h18M12 3c2.6 2.5 4 5.6 4 9s-1.4 6.5-4 9c-2.6-2.5-4-5.6-4-9s1.4-6.5 4-9Z" />
    </svg>
  )
}

/* Check (pricing lists) */
export function IconCheck(props: IconProps) {
  return (
    <svg {...base} width={18} height={18} viewBox="0 0 24 24" {...props}>
      <path d="M5 12.5 10 17.5 19 6.5" />
    </svg>
  )
}

/* Arrow (links / CTAs) */
export function IconArrow(props: IconProps) {
  return (
    <svg {...base} width={18} height={18} viewBox="0 0 24 24" {...props}>
      <path d="M5 12h13M12 6l6 6-6 6" />
    </svg>
  )
}

/* Chevron (nav dropdown) */
export function IconChevron(props: IconProps) {
  return (
    <svg {...base} width={16} height={16} viewBox="0 0 24 24" {...props}>
      <path d="M6 9l6 6 6-6" />
    </svg>
  )
}

/* Sparkle (badge) */
export function IconSparkle(props: IconProps) {
  return (
    <svg {...base} width={16} height={16} viewBox="0 0 24 24" {...props}>
      <path d="M12 3v5M12 16v5M3 12h5M16 12h5" opacity="0.55" />
      <path d="M12 8.5 13.4 12 12 15.5 10.6 12 12 8.5Z" fill="currentColor" />
    </svg>
  )
}

/* Play (secondary CTA) */
export function IconPlay(props: IconProps) {
  return (
    <svg {...base} width={16} height={16} viewBox="0 0 24 24" {...props}>
      <path d="M8 5.5v13l11-6.5-11-6.5Z" fill="currentColor" />
    </svg>
  )
}

/* Menu / Close (mobile) */
export function IconMenu(props: IconProps) {
  return (
    <svg {...base} {...props}>
      <path d="M4 7h16M4 12h16M4 17h16" />
    </svg>
  )
}
export function IconClose(props: IconProps) {
  return (
    <svg {...base} {...props}>
      <path d="M6 6l12 12M18 6 6 18" />
    </svg>
  )
}

/* Socials (footer) */
export function IconX(props: IconProps) {
  return (
    <svg {...base} width={18} height={18} {...props}>
      <path d="M4 4l16 16M20 4 4 20" />
    </svg>
  )
}
export function IconGithub(props: IconProps) {
  return (
    <svg width={18} height={18} viewBox="0 0 24 24" fill="currentColor" {...props}>
      <path d="M12 2a10 10 0 0 0-3.16 19.49c.5.09.68-.22.68-.48v-1.7c-2.78.6-3.37-1.34-3.37-1.34-.45-1.16-1.11-1.47-1.11-1.47-.91-.62.07-.6.07-.6 1 .07 1.53 1.03 1.53 1.03.9 1.53 2.36 1.09 2.94.83.09-.65.35-1.09.63-1.34-2.22-.25-4.55-1.11-4.55-4.94 0-1.09.39-1.98 1.03-2.68-.1-.25-.45-1.27.1-2.65 0 0 .84-.27 2.75 1.02a9.6 9.6 0 0 1 5 0c1.91-1.29 2.75-1.02 2.75-1.02.55 1.38.2 2.4.1 2.65.64.7 1.03 1.59 1.03 2.68 0 3.84-2.34 4.68-4.57 4.93.36.31.68.92.68 1.85v2.74c0 .27.18.58.69.48A10 10 0 0 0 12 2Z" />
    </svg>
  )
}
export function IconLinkedin(props: IconProps) {
  return (
    <svg width={18} height={18} viewBox="0 0 24 24" fill="currentColor" {...props}>
      <path d="M6.94 5a1.94 1.94 0 1 1-3.88 0 1.94 1.94 0 0 1 3.88 0ZM3.3 8.4h3.28V21H3.3V8.4Zm5.34 0h3.14v1.72h.05c.44-.83 1.5-1.71 3.1-1.71 3.31 0 3.92 2.18 3.92 5.02V21h-3.27v-5.9c0-1.4-.03-3.22-1.96-3.22-1.97 0-2.27 1.53-2.27 3.11V21H8.64V8.4Z" />
    </svg>
  )
}
