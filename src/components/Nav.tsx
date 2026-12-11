import { useEffect, useState } from 'react'
import { Button, Logo } from './ui'

const links = [
  { href: '#fonctionnement', label: 'Fonctionnement' },
  { href: '#erp', label: 'ERP' },
  { href: '#pour-qui', label: 'Pour qui' },
  { href: '#questions', label: 'Questions' },
]

export function Nav() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <>
      <div className="bg-acc-soft px-4 py-2 text-center text-sm text-[#1a0f0b]">
        Page de travail : « Relais » est un nom provisoire, et le projet est en phase de conception.
      </div>
      <nav
        className={`sticky top-0 z-50 border-b transition-colors duration-300 ${scrolled ? 'border-line bg-bg/85 backdrop-blur-md' : 'border-transparent bg-bg'}`}
      >
        <div className="mx-auto flex max-w-[1240px] items-center gap-5 px-[max(5vw,16px)] py-3">
          <a href="#top" aria-label="Relais, retour en haut"><Logo /></a>
          <span className="hidden rounded-full border border-line px-2.5 py-0.5 text-xs text-mute sm:inline">nom provisoire</span>
          <div className="ml-auto hidden items-center gap-7 md:flex">
            {links.map((l) => (
              <a key={l.href} href={l.href} className="text-[15px] text-mute transition hover:text-ink">{l.label}</a>
            ))}
          </div>
          <div className="hidden md:block"><Button href="#contact">Nous contacter</Button></div>
          <button
            type="button"
            className="ml-auto grid size-11 place-items-center rounded-xl border border-line md:hidden"
            aria-expanded={open}
            aria-controls="menu-mobile"
            aria-label={open ? 'Fermer le menu' : 'Ouvrir le menu'}
            onClick={() => setOpen((o) => !o)}
          >
            <svg width="20" height="20" viewBox="0 0 20 20" aria-hidden="true">
              {open ? (
                <path d="M5 5l10 10M15 5L5 15" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
              ) : (
                <path d="M3 6h14M3 10h14M3 14h14" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
              )}
            </svg>
          </button>
        </div>
        <div
          id="menu-mobile"
          className={`grid overflow-hidden transition-[grid-template-rows] duration-300 md:hidden ${open ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]'}`}
        >
          <div className="min-h-0">
            <div className="flex flex-col gap-1 px-[max(5vw,16px)] pb-4">
              {links.map((l) => (
                <a key={l.href} href={l.href} onClick={() => setOpen(false)} className="rounded-lg px-2 py-3 text-mute hover:bg-white/5 hover:text-ink">{l.label}</a>
              ))}
              <Button href="#contact" className="mt-2">Nous contacter</Button>
            </div>
          </div>
        </div>
      </nav>
    </>
  )
}
