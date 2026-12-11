import { motion, useInView, useReducedMotion } from 'motion/react'
import { useEffect, useRef, useState, type ReactNode } from 'react'

export const ease = [0.22, 1, 0.36, 1] as const

/** Apparition douce : fondu, léger flou et montée. */
export function FadeIn({ children, delay = 0, className = '', y = 18 }: {
  children: ReactNode
  delay?: number
  className?: string
  y?: number
}) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y, filter: 'blur(6px)' }}
      whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
      viewport={{ once: true, margin: '0px 0px -80px 0px' }}
      transition={{ duration: 0.9, delay, ease }}
    >
      {children}
    </motion.div>
  )
}

export function Button({ href, children, variant = 'light', className = '' }: {
  href: string
  children: ReactNode
  variant?: 'light' | 'ghost'
  className?: string
}) {
  const styles = variant === 'light'
    ? 'bg-ink text-bg hover:bg-white'
    : 'text-soft ring-1 ring-edge-strong ring-inset hover:text-ink hover:bg-white/[.04]'
  return (
    <a
      href={href}
      className={`group inline-flex h-11 items-center justify-center gap-2 rounded-full px-5 text-[15px] font-medium tracking-[-.01em] transition-all duration-300 ease-out-soft ${styles} ${className}`}
    >
      {children}
      {variant === 'light' && (
        <svg width="14" height="14" viewBox="0 0 14 14" aria-hidden="true" className="transition-transform duration-300 ease-out-soft group-hover:translate-x-0.5">
          <path d="M2 7h9M7.5 3.5 11 7l-3.5 3.5" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      )}
    </a>
  )
}

export function Eyebrow({ children }: { children: ReactNode }) {
  return (
    <span className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[.18em] text-mute">
      <span className="size-1 rounded-full bg-sage" />
      {children}
    </span>
  )
}

export function SectionTitle({ eyebrow, title, text, align = 'center' }: {
  eyebrow?: string
  title: ReactNode
  text?: ReactNode
  align?: 'center' | 'left'
}) {
  return (
    <FadeIn className={align === 'center' ? 'mx-auto max-w-2xl text-center' : 'max-w-xl'}>
      {eyebrow && <Eyebrow>{eyebrow}</Eyebrow>}
      <h2 className="mt-5 text-[clamp(32px,4.2vw,52px)] font-medium leading-[1.04] tracking-[-.035em] text-balance">{title}</h2>
      {text && <p className="mt-5 text-[17px] leading-relaxed text-soft text-pretty">{text}</p>}
    </FadeIn>
  )
}

export function Logo({ className = '' }: { className?: string }) {
  return (
    <span className={`flex items-center gap-2 text-[17px] font-medium tracking-[-.02em] ${className}`}>
      <svg width="22" height="22" viewBox="0 0 32 32" aria-hidden="true">
        <rect width="32" height="32" rx="9" fill="#efede8" />
        <path d="M9 20.5h7.5v-9H23" fill="none" stroke="#0b0b0a" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" />
        <circle cx="23" cy="11.5" r="2.4" fill="#8fbf9f" />
      </svg>
      Relais
    </span>
  )
}

/** Cadre de fenêtre d'application, pour les démonstrations. */
export function AppWindow({ title, children, className = '', right }: {
  title: ReactNode
  children: ReactNode
  className?: string
  right?: ReactNode
}) {
  return (
    <div className={`overflow-hidden rounded-2xl bg-raise ring-1 ring-edge shadow-[0_40px_120px_-40px_rgba(0,0,0,.9),0_0_0_1px_rgba(255,255,255,.02)] ${className}`}>
      <div className="flex h-10 items-center gap-3 border-b border-edge px-4">
        <div className="flex gap-1.5" aria-hidden="true">
          <span className="size-2.5 rounded-full bg-white/10" />
          <span className="size-2.5 rounded-full bg-white/10" />
          <span className="size-2.5 rounded-full bg-white/10" />
        </div>
        <div className="truncate font-mono text-[11px] text-mute">{title}</div>
        {right && <div className="ml-auto">{right}</div>}
      </div>
      {children}
    </div>
  )
}

export function Caption({ children = 'Démonstration fictive : données inventées pour l’illustration.' }: { children?: ReactNode }) {
  return <p className="mt-4 text-center font-mono text-[11px] text-faint">{children}</p>
}

/**
 * Fait avancer une séquence d'étapes en boucle tant que l'élément est visible.
 * durations[i] = durée de l'étape i en ms. Avec « moins d'animations »,
 * l'étape finale est affichée sans boucle.
 */
export function useTimeline(durations: number[], { loop = true, finalStep }: { loop?: boolean; finalStep?: number } = {}) {
  const ref = useRef<HTMLDivElement | null>(null)
  const inView = useInView(ref, { margin: '-15% 0px -15% 0px' })
  const reduce = useReducedMotion()
  const [step, setStep] = useState(0)

  useEffect(() => {
    if (reduce) { setStep(finalStep ?? durations.length - 1); return }
    if (!inView) return
    const t = window.setTimeout(() => {
      setStep((s) => (s + 1 < durations.length ? s + 1 : loop ? 0 : s))
    }, durations[step])
    return () => window.clearTimeout(t)
  }, [step, inView, reduce, durations, loop, finalStep])

  return { ref, step, reduce: !!reduce }
}

/** Texte qui s'écrit lettre par lettre. */
export function Typed({ text, active, speed = 34, className = '' }: { text: string; active: boolean; speed?: number; className?: string }) {
  const [n, setN] = useState(active ? 0 : text.length)
  useEffect(() => {
    if (!active) { setN(text.length); return }
    setN(0)
    const id = window.setInterval(() => setN((v) => { if (v >= text.length) { window.clearInterval(id); return v } return v + 1 }), speed)
    return () => window.clearInterval(id)
  }, [active, text, speed])
  return (
    <span className={className}>
      {text.slice(0, n)}
      {active && n < text.length && <span className="ml-px inline-block h-[1em] w-px translate-y-[2px] animate-pulse bg-ink" />}
    </span>
  )
}

/** Nombre qui glisse d'une valeur à l'autre. */
export function Flip({ value, className = '' }: { value: string | number; className?: string }) {
  return (
    <span className={`relative inline-flex overflow-hidden tabular-nums ${className}`}>
      <motion.span
        key={String(value)}
        initial={{ y: '100%', opacity: 0 }}
        animate={{ y: '0%', opacity: 1 }}
        transition={{ duration: 0.5, ease }}
      >
        {value}
      </motion.span>
    </span>
  )
}

export function Dots() {
  return (
    <span className="inline-flex gap-1" aria-label="L'assistant réfléchit">
      {[0, 1, 2].map((i) => (
        <motion.span
          key={i}
          className="size-1.5 rounded-full bg-soft"
          animate={{ opacity: [0.25, 1, 0.25], y: [0, -2, 0] }}
          transition={{ duration: 1, repeat: Infinity, delay: i * 0.15 }}
        />
      ))}
    </span>
  )
}
