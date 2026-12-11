import type { ReactNode } from 'react'

export function Button({ href, children, variant = 'primary', className = '' }: {
  href: string
  children: ReactNode
  variant?: 'primary' | 'ghost' | 'dark'
  className?: string
}) {
  const styles = {
    primary: 'bg-acc text-acc-ink hover:brightness-110 shadow-[0_8px_30px_-8px_rgba(255,106,61,.6)]',
    ghost: 'border border-line text-ink hover:border-mute hover:bg-white/5',
    dark: 'bg-acc-ink text-acc-soft hover:bg-black',
  }[variant]
  return (
    <a
      href={href}
      className={`inline-flex min-h-12 items-center justify-center gap-2 rounded-xl px-5 font-semibold transition duration-200 hover:-translate-y-0.5 ${styles} ${className}`}
    >
      {children}
    </a>
  )
}

export function Eyebrow({ children, light = false }: { children: ReactNode; light?: boolean }) {
  return (
    <span className={`inline-flex items-center gap-2 rounded-full border px-3 py-1 text-xs font-semibold uppercase tracking-[.14em] ${light ? 'border-black/15 text-black/60' : 'border-line text-mute'}`}>
      <span className="size-1.5 rounded-full bg-acc" />
      {children}
    </span>
  )
}

export function Panel({ title, children, className = '' }: { title: string; children: ReactNode; className?: string }) {
  return (
    <div className={`rounded-3xl border border-line bg-s1 p-5 shadow-[0_30px_80px_rgba(0,0,0,.45)] ${className}`}>
      <div className="mb-4 flex items-center gap-2 border-b border-line pb-3 text-sm text-mute">
        <span className="size-2.5 rounded-full bg-acc motion-safe:animate-pulse-dot" />
        {title}
      </div>
      {children}
    </div>
  )
}

export function Fict({ children = 'Exemple fictif, à titre d’illustration.' }: { children?: ReactNode }) {
  return <p className="mt-3 text-xs text-mute">{children}</p>
}

export function Row({ k, v, hidden = false }: { k: string; v: ReactNode; hidden?: boolean }) {
  return (
    <div className={`flex justify-between gap-3 py-1 ${hidden ? 'text-[#5d5d59]' : ''}`}>
      <span className={hidden ? '' : 'text-mute'}>{k}</span>
      {hidden ? <span>{v}</span> : <b className="font-semibold">{v}</b>}
    </div>
  )
}

export function Logo({ className = '' }: { className?: string }) {
  return (
    <span className={`flex items-center gap-2.5 text-xl font-bold ${className}`}>
      <span className="grid size-7 place-items-center rounded-lg bg-acc" aria-hidden="true">
        <svg width="16" height="16" viewBox="0 0 16 16">
          <path d="M2 11h5V5h7" fill="none" stroke="#160904" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </span>
      Relais
    </span>
  )
}

export function SectionHead({ eyebrow, title, text, light = false }: { eyebrow?: string; title: ReactNode; text?: ReactNode; light?: boolean }) {
  return (
    <div className="mx-auto max-w-3xl text-center">
      {eyebrow && <Eyebrow light={light}>{eyebrow}</Eyebrow>}
      <h2 className="mt-5 text-[clamp(30px,4vw,48px)] font-bold leading-[1.05] tracking-tight">{title}</h2>
      {text && <p className={`mt-5 text-lg ${light ? 'text-[#55554f]' : 'text-mute'}`}>{text}</p>}
    </div>
  )
}
